/* Récitation vérifiée : reconnaissance vocale hors ligne (modèle Whisper « tiny » entraîné sur le Coran par Tarteel, Apache 2.0). */
(function () {
  const W = window;
  function rnorm(w) {
    return String(w).replace(/ىٰ/g, 'ى').replace(/وٰ/g, 'ا').replace(/\u0670/g, 'ا')
      .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640ۥۦ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ءا/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ؤئ]/g, 'ء').replace(/[^\u0621-\u064A]/g, '');
  }
  function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  const sim = (a, b) => { if (!a && !b) return 1; return 1 - lev(a, b) / Math.max(a.length, b.length); };
  const okSim = (a, b) => sim(a, b) >= (Math.max(a.length, b.length) <= 3 ? 0.66 : 0.72);
  /* Aligne les mots attendus (ref) et entendus (hyp). Renvoie pour chaque mot attendu : ok | wrong | missing, et les mots en trop. */
  function align(refW, hypW) {
    const R = refW.map(rnorm), H = hypW.map(rnorm), n = R.length, m = H.length, INF = 1e9;
    const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(INF)), B = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
    D[0][0] = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const d = D[i][j]; if (d >= INF) continue;
      const tr = (ii, jj, c, op) => { if (ii <= n && jj <= m && d + c < D[ii][jj]) { D[ii][jj] = d + c; B[ii][jj] = [i, j, op]; } };
      if (i < n && j < m) tr(i + 1, j + 1, okSim(R[i], H[j]) ? 0 : 1.1, okSim(R[i], H[j]) ? 'ok' : 'sub');
      if (i < n && j + 1 < m && okSim(R[i], H[j] + H[j + 1])) tr(i + 1, j + 2, 0, 'ok2');
      if (i + 1 < n && j < m && okSim(R[i] + R[i + 1], H[j])) tr(i + 2, j + 1, 0, 'ok12');
      if (i < n) tr(i + 1, j, 1, 'del');
      if (j < m) tr(i, j + 1, 1, 'ins');
    }
    const st = Array(n).fill('missing'), heard = Array(n).fill(''), extra = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      const b = B[i][j]; if (!b) break; const [pi, pj, op] = b;
      if (op === 'ok') { st[pi] = 'ok'; } else if (op === 'ok2') { st[pi] = 'ok'; } else if (op === 'ok12') { st[pi] = st[pi + 1] = 'ok'; }
      else if (op === 'sub') { st[pi] = 'wrong'; heard[pi] = hypW[pj]; } else if (op === 'ins') extra.push(hypW[pj]);
      i = pi; j = pj;
    }
    return { st, heard, extra: extra.reverse(), score: st.filter(x => x === 'ok').length / Math.max(1, n) };
  }
  const ASRS = {}, LOADING = {};
  async function getASR(onProgress, model = 'tiny') {
    if (ASRS[model]) return ASRS[model];
    if (LOADING[model]) return LOADING[model];
    LOADING[model] = (async () => {
      const T = await import(new URL('lib/transformers.min.js', location.href).href);
      T.env.allowRemoteModels = false; T.env.allowLocalModels = true; T.env.localModelPath = new URL('models/', location.href).href;
      T.env.backends.onnx.wasm.wasmPaths = new URL('lib/', location.href).href; T.env.backends.onnx.wasm.numThreads = 1;
      const files = {};
      ASRS[model] = await T.pipeline('automatic-speech-recognition', model, { dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' }, device: 'wasm',
        progress_callback: p => { if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } onProgress && onProgress(a / b); } } });
      return ASRS[model];
    })();
    try { return await LOADING[model]; } finally { delete LOADING[model]; }
  }
  async function toPCM(blob) {
    const buf = await blob.arrayBuffer(), AC = W.AudioContext || W.webkitAudioContext, ctx = new AC();
    const ab = await new Promise((res, rej) => ctx.decodeAudioData(buf, res, rej)); try { ctx.close(); } catch (e) { }
    const oc = new OfflineAudioContext(1, Math.max(1, Math.ceil(ab.duration * 16000)), 16000);
    const s = oc.createBufferSource(); s.buffer = ab; s.connect(oc.destination); s.start(); const r = await oc.startRendering();
    return r.getChannelData(0);
  }
  async function transcribe(pcm, model = 'tiny', language = 'arabic') {
    const asr = await getASR(null, model);
    const o = { task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 }; if (language) o.language = language;
    const r = await asr(pcm, o);
    return String(r.text || '').trim();
  }
  W.RECITE = { rnorm, align, getASR, toPCM, transcribe, ready: (m = 'tiny') => !!ASRS[m] };
})();
