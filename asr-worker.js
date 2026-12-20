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
self.onmessage = async e => {
  const d = e.data;
  try {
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
