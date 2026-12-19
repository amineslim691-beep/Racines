/* Reconnaissance vocale dans un fil séparé : l'interface et le micro ne sont jamais bloqués. */
let T = null, ASR = {}, base = '';
self.onmessage = async e => {
  const d = e.data;
  try {
    if (d.type === 'init') {
      base = d.base;
      if (!T) T = await import(base + 'lib/transformers.min.js');
      T.env.allowRemoteModels = false; T.env.allowLocalModels = true; T.env.localModelPath = base + 'models/';
      T.env.backends.onnx.wasm.wasmPaths = base + 'lib/'; T.env.backends.onnx.wasm.numThreads = 1;
      const files = {};
      if (!ASR[d.model]) ASR[d.model] = await T.pipeline('automatic-speech-recognition', d.model, {
        dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' }, device: 'wasm',
        progress_callback: p => { if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } self.postMessage({ type: 'progress', model: d.model, p: a / b }); } }
      });
      self.postMessage({ type: 'ready', model: d.model });
    } else if (d.type === 'run') {
      const o = { task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 }; if (d.language) o.language = d.language;
      const r = await ASR[d.model](d.pcm, o);
      self.postMessage({ type: 'result', id: d.id, text: String(r.text || '').trim() });
    }
  } catch (err) { self.postMessage({ type: 'error', id: d.id, model: d.model, msg: String(err && err.message || err) }); }
};
