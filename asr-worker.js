/* Reconnaissance vocale dans un fil séparé : l'interface et le micro ne sont jamais bloqués.
   Décodage guidé : on connaît le verset attendu, on aide donc légèrement le modèle à reconnaître
   les mots attendus quand l'audio les rend plausibles (sans les imposer). */
let T = null, ASR = {}, MK = {}, base = '';
function rnorm(w) {
  return String(w).replace(/ىٰ/g, 'ى').replace(/وٰ/g, 'ا').replace(/\u0670/g, 'ا')
    .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640ۥۦ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ءا/g, 'ا')
    .replace(/[ىی]/g, 'ي').replace(/ة/g, 'ه').replace(/[ؤئ]/g, 'ء').replace(/[^\u0621-\u064A\uFFFD ]/g, '');
}
function makeBias(tok, ref, beta, K) {
  const R = ref.map(rnorm).filter(Boolean);
  class RefBias extends T.LogitsProcessor {
    constructor() { super(); this.init = null; this.base = 4; }
    _call(input_ids, logits) {
      for (let b = 0; b < input_ids.length; b++) {
        const all = input_ids[b].map(Number);
        if (this.init == null) this.init = all.length;
        const ids = all.slice(this.init), data = logits[b].data;
        // anti-boucle : si les 5 derniers jetons répètent les 5 précédents, on termine
        if (ids.length >= 10) { const L = ids.length; let rep = true; for (let q = 1; q <= 5; q++) if (ids[L - q] !== ids[L - q - 5]) { rep = false; break; } if (rep) { data.fill(-Infinity); data[50257] = 0; continue; } }
        if (ids.length >= 3 && ids.length % 2 === 0) { const ws = rnorm(tok.decode(all.slice(this.base), { skip_special_tokens: true })).trim().split(/\s+/).filter(Boolean); const L = ws.length; if (L >= 6) { const t3 = ws.slice(L - 4, L - 1).join(' '); for (let q = 0; q + 3 <= L - 4; q++) if (ws.slice(q, q + 3).join(' ') === t3) { data.fill(-Infinity); data[50257] = 0; break; } } }
        // meilleurs candidats
        const top = []; for (let v = 0; v < data.length; v++) { const x = data[v]; if (top.length < K) { top.push(v); if (top.length === K) top.sort((a, c) => data[c] - data[a]); } else if (x > data[top[K - 1]]) { let k = K - 1; while (k > 0 && data[top[k - 1]] < x) { top[k] = top[k - 1]; k--; } top[k] = v; } }
        // position attendue d'après les mots déjà décodés
        let first = true;
        for (const c of top) {
          if (c >= 50257) { first = false; continue; }
          const txt = rnorm(tok.decode(ids.concat([c]), { skip_special_tokens: true })).replace(/\uFFFD+$/, '');
          const ws = txt.trim().split(/\s+/).filter(Boolean); if (!ws.length) continue;
          const done = txt.endsWith(' ') ? ws : ws.slice(0, -1), part = txt.endsWith(' ') ? '' : ws[ws.length - 1];
          let p = 0; for (const w of done) { if (R[p] === w) p++; else if (R[p + 1] === w) p += 2; else if (R[p] && (R[p] + (R[p + 1] || '')).startsWith(w) && w.length > R[p].length) p += 2; else p++; }
          let ok = false;
          if (part) { for (let k = p; k < Math.min(R.length, p + 3); k++) if (R[k].startsWith(part)) { ok = true; break; } }
          else ok = done.length && R.slice(Math.max(0, p - 1), p + 1).length > 0 && (R[p - 1] === done[done.length - 1] || R[p - 2] === done[done.length - 1]);
          if (ok) { data[c] += beta; if (first) break; }
          first = false;
        }
      }
      return logits;
    }
  }
  return new RefBias();
}

/* ---------- Moteur CTC « Tilawi » (FastConformer entraîné aussi sur des récitations d'amateurs) ---------- */
let CTC = null;
async function ctcInit() {
  if (CTC) return CTC;
  if (!T) T = await import(base + 'lib/transformers.min.js');
  T.env.allowRemoteModels = false; T.env.allowLocalModels = true; T.env.localModelPath = base + 'models/';
  T.env.backends.onnx.wasm.wasmPaths = base + 'lib/'; T.env.backends.onnx.wasm.numThreads = 1;
  const files = {};
  const model = await T.AutoModelForCTC.from_pretrained('ctc', { dtype: 'q8', device: 'wasm', use_external_data_format: 2,
    progress_callback: p => { if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } self.postMessage({ type: 'progress', model: 'ctc', p: a / b }); } } });
  const mb = new Float32Array(await (await fetch(base + 'models/ctc/mel.bin')).arrayBuffer());
  const vocab = await (await fetch(base + 'models/ctc/vocab.json')).json();
  CTC = { model, mb, vocab };
  return CTC;
}
// spectrogramme mel identique au prétraitement NeMo : pré-accentuation, TFD 512, fenêtre de Hann 400, 80 bandes, log, normalisation par bande
const NFFT = 512, HOP = 160, WIN = 400;
const HANN = (() => { const w = new Float32Array(NFFT), o = (NFFT - WIN) >> 1; for (let i = 0; i < WIN; i++) w[o + i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / WIN); return w; })();
const BITREV = (() => { const r = new Uint16Array(NFFT); for (let i = 0; i < NFFT; i++) { let x = i, y = 0; for (let b = 0; b < 9; b++) { y = (y << 1) | (x & 1); x >>= 1; } r[i] = y; } return r; })();
const TW = (() => { const c = new Float32Array(NFFT / 2), s = new Float32Array(NFFT / 2); for (let i = 0; i < NFFT / 2; i++) { c[i] = Math.cos(-2 * Math.PI * i / NFFT); s[i] = Math.sin(-2 * Math.PI * i / NFFT); } return [c, s]; })();
function fft(re, im) {
  for (let i = 0; i < NFFT; i++) { const j = BITREV[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let size = 2; size <= NFFT; size <<= 1) { const half = size >> 1, step = NFFT / size;
    for (let i = 0; i < NFFT; i += size) for (let j = 0; j < half; j++) { const k = j * step, wr = TW[0][k], wi = TW[1][k], a = i + j, b = a + half; const tr = re[b] * wr - im[b] * wi, ti = re[b] * wi + im[b] * wr; re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti; } }
}
function melSpec(x, mb) {
  const n = x.length, pe = new Float32Array(n); pe[0] = x[0]; for (let i = 1; i < n; i++) pe[i] = x[i] - 0.97 * x[i - 1];
  const pad = NFFT >> 1, Tn = 1 + Math.floor(n / HOP), out = new Float32Array(80 * Tn), re = new Float32Array(NFFT), im = new Float32Array(NFFT), pw = new Float32Array(257);
  for (let t = 0; t < Tn; t++) {
    const st = t * HOP - pad;
    for (let i = 0; i < NFFT; i++) { const k = st + i; re[i] = (k >= 0 && k < n ? pe[k] : 0) * HANN[i]; im[i] = 0; }
    fft(re, im); for (let f = 0; f < 257; f++) pw[f] = re[f] * re[f] + im[f] * im[f];
    for (let m = 0; m < 80; m++) { let s = 0; const o = m * 257; for (let f = 0; f < 257; f++) s += mb[o + f] * pw[f]; out[m * Tn + t] = Math.log(s + 5.960464477539063e-08); }
  }
  for (let m = 0; m < 80; m++) { let mu = 0; const o = m * Tn; for (let t = 0; t < Tn; t++) mu += out[o + t]; mu /= Tn; let v = 0; for (let t = 0; t < Tn; t++) { const d = out[o + t] - mu; v += d * d; } const sd = Math.sqrt(v / Math.max(1, Tn - 1)) + 1e-5; for (let t = 0; t < Tn; t++) out[o + t] = (out[o + t] - mu) / sd; }
  return { data: out, T: Tn };
}
async function ctcRun(pcm) {
  const C = await ctcInit(), M = melSpec(pcm, C.mb);
  const sess = C.model.sessions.model;
  const feeds = { audio_signal: new T.Tensor('float32', M.data, [1, 80, M.T]).ort_tensor, length: new T.Tensor('int64', BigInt64Array.from([BigInt(M.T)]), [1]).ort_tensor };
  const out = await sess.run(feeds), lp = out.logprobs || out[Object.keys(out)[0]], [, Tq, V] = lp.dims, d = lp.data;
  // décodage glouton + instant de fin de chaque mot (pour ne valider un mot qu'une fois vraiment prononcé)
  let prev = -1; const words = [], fs = pcm.length / 16000 / Tq;
  for (let t = 0; t < Tq; t++) { let b = 0, bv = -1e9; const o = t * V; for (let v = 0; v < V; v++) if (d[o + v] > bv) { bv = d[o + v]; b = v; }
    if (b !== prev && b !== 1024) { const p = C.vocab[b] || ''; if (p.startsWith('▁') || !words.length) words.push({ w: p.replace(/▁/g, ''), s: t * fs, e: (t + 1) * fs }); else { const W = words[words.length - 1]; W.w += p; W.e = (t + 1) * fs; } }
    else if (b === prev && b !== 1024 && words.length) words[words.length - 1].e = (t + 1) * fs;
    prev = b; }
  const ws = words.filter(x => x.w);
  return { text: ws.map(x => x.w).join(' '), words: ws, dur: pcm.length / 16000 };
}
self.onmessage = async e => {
  const d = e.data;
  try {
    if (d.type === 'init' && d.model === 'ctc') { base = d.base; await ctcInit(); self.postMessage({ type: 'ready', model: 'ctc' }); return; }
    if (d.type === 'run' && d.model === 'ctc') { const t0 = performance.now(); const r = await ctcRun(d.pcm); self.postMessage({ type: 'result', id: d.id, text: r.text, words: r.words, dur: r.dur, ms: performance.now() - t0 }); return; }
    if (d.type === 'init') {
      base = d.base;
      if (!T) T = await import(base + 'lib/transformers.min.js');
      T.env.allowRemoteModels = false; T.env.allowLocalModels = true; T.env.localModelPath = base + 'models/';
      T.env.backends.onnx.wasm.wasmPaths = base + 'lib/'; T.env.backends.onnx.wasm.numThreads = 1;
      const files = {};
      const key = d.key || d.model;
      // L'encodeur va sur la puce graphique (WebGPU) quand le téléphone le permet ; sinon processeur.
      let dev = 'wasm';
      if (!d.device && self.navigator && navigator.gpu) { try { const ad = await navigator.gpu.requestAdapter(); if (ad) dev = 'webgpu'; } catch (e) { } }
      const mk = dv => T.pipeline('automatic-speech-recognition', d.model, {
        dtype: d.dtype || { encoder_model: 'fp32', decoder_model_merged: 'q8' }, device: d.device || (dv === 'webgpu' ? { encoder_model: 'webgpu', decoder_model_merged: 'wasm' } : 'wasm'),
        progress_callback: p => { if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } self.postMessage({ type: 'progress', model: d.model, p: a / b }); } }
      });
      MK[key] = mk;
      if (!ASR[key]) {
        let P = null;
        if (dev === 'webgpu') { try { P = await mk('webgpu'); const fe = await P.processor.feature_extractor(new Float32Array(16000), { max_length: 50000 }); await P.model.generate({ inputs: fe.input_features, max_new_tokens: 2 }); P.gpu = true; } catch (e) { P = null; } }
        if (!P) P = await mk('wasm');
        ASR[key] = P;
      }
      self.postMessage({ type: 'ready', model: key });
    } else if (d.type === 'run') {
      const P = ASR[d.key || d.model];
      if ((d.ref && d.ref.length && d.beta > 0) || d.short) {
        // Fenêtre courte : spectrogramme et encodeur limités à la durée utile (bien plus rapide que 30 s)
        const step = P.gpu ? 500 : 100, tA = performance.now(), F = d.short ? Math.min(3000, Math.max(300, Math.ceil((d.pcm.length / 160 + 40) / step) * step)) : 3000;
        const { input_features } = await P.processor.feature_extractor(d.pcm, { max_length: F * 160 }); const tF = performance.now() - tA;
        const t0 = performance.now();
        const lp = new T.LogitsProcessorList(); if (d.ref && d.ref.length && d.beta > 0) lp.push(makeBias(P.tokenizer, d.ref, d.beta, 12));
        const gc = P.model.generation_config, init = [gc.decoder_start_token_id, gc.lang_to_id['<|ar|>'], gc.task_to_id['transcribe'], gc.no_timestamps_token_id];
        // Les mots déjà validés sont donnés d'avance au décodeur : il ne décode que la suite (bien plus rapide)
        const pre = d.prefix ? Array.from(P.tokenizer.encode(' ' + d.prefix.trim(), { add_special_tokens: false })) : [];
        const out = await P.model.generate({ inputs: input_features, decoder_input_ids: init.concat(pre), logits_processor: lp, max_new_tokens: Math.max(6, Math.min(200, Math.ceil(d.pcm.length / 16000 * 5) + 6 - pre.length)) });
        const text = P.tokenizer.batch_decode(out, { skip_special_tokens: true })[0];
        if (P.gpu && d.short) { // si la puce graphique s'avère plus lente que le processeur, on bascule
          (P.times = P.times || []).push(performance.now() - t0);
          if (P.times.length === 4 && !P.swapping) { const md = P.times.slice().sort((x, y) => x - y)[1]; if (md > 650) { P.swapping = true; MK[d.key || d.model]('wasm').then(Q => { ASR[d.key || d.model] = Q; }).catch(() => { }); } }
        }
        self.postMessage({ type: 'result', id: d.id, text: String(text || '').trim(), ms: performance.now() - t0, tf: tF, gpu: !!P.gpu, nt: out.dims ? out.dims[1] : 0, np: pre.length });
      } else {
        const o = { task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 }; if (d.language) o.language = d.language;
        const r = await P(d.pcm, o);
        self.postMessage({ type: 'result', id: d.id, text: String(r.text || '').trim() });
      }
    }
  } catch (err) { self.postMessage({ type: 'error', id: d.id, model: d.model, msg: String(err && err.message || err) }); }
};
