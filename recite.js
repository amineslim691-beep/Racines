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
  function align(refW, hypW, strict = true) {
    const eq = strict ? (a, b) => okStrict(a, b) : okSim;
    const R = refW.map(rnorm), H = hypW.map(rnorm), n = R.length, m = H.length, INF = 1e9;
    const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(INF)), B = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
    D[0][0] = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const d = D[i][j]; if (d >= INF) continue;
      const tr = (ii, jj, c, op) => { if (ii <= n && jj <= m && d + c < D[ii][jj]) { D[ii][jj] = d + c; B[ii][jj] = [i, j, op]; } };
      if (i < n && j < m) tr(i + 1, j + 1, eq(R[i], H[j]) ? 0 : 1.1, eq(R[i], H[j]) ? 'ok' : 'sub');
      if (i < n && j + 1 < m && eq(R[i], H[j] + H[j + 1])) tr(i + 1, j + 2, 0, 'ok2');
      if (i + 1 < n && j < m && eq(R[i] + R[i + 1], H[j])) tr(i + 2, j + 1, 0, 'ok12');
      if (i < n) tr(i + 1, j, 1, 'del');
      if (j < m) tr(i, j + 1, 1, 'ins');
    }
    const st = Array(n).fill('missing'), heard = Array(n).fill(''), extra = [], hj = Array(n).fill(-1);
    let i = n, j = m;
    while (i > 0 || j > 0) {
      const b = B[i][j]; if (!b) break; const [pi, pj, op] = b;
      if (op === 'ok') { st[pi] = 'ok'; hj[pi] = pj; } else if (op === 'ok2') { st[pi] = 'ok'; hj[pi] = pj + 1; } else if (op === 'ok12') { st[pi] = st[pi + 1] = 'ok'; hj[pi] = hj[pi + 1] = pj; }
      else if (op === 'sub') { st[pi] = 'wrong'; heard[pi] = hypW[pj]; hj[pi] = pj; } else if (op === 'ins') extra.push(hypW[pj]);
      i = pi; j = pj;
    }
    return { st, heard, hj, extra: extra.reverse(), score: st.filter(x => x === 'ok').length / Math.max(1, n) };
  }

  /* Alignement « préfixe » pour le suivi en direct : la fin du verset n'est peut-être pas encore récitée.
     Renvoie st (ok | wrong | missing | pend), heard, extra et p = nombre de mots attestés (jusqu'au dernier mot juste). */
  function alignPrefix(refW, hypW) {
    const R = refW.map(rnorm), H = hypW.map(rnorm), n = R.length, m = H.length, INF = 1e9;
    const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(INF)), B = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
    D[0][0] = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const d = D[i][j]; if (d >= INF) continue;
      const tr = (ii, jj, c, op) => { if (ii <= n && jj <= m && d + c < D[ii][jj]) { D[ii][jj] = d + c; B[ii][jj] = [i, j, op]; } };
      if (i < n && j < m) { const ok = okSim(R[i], H[j]); tr(i + 1, j + 1, ok ? 0 : 1.1, ok ? 'ok' : 'sub'); }
      if (i < n && j + 1 < m && okSim(R[i], H[j] + H[j + 1])) tr(i + 1, j + 2, 0, 'ok2');
      if (i + 1 < n && j < m && okSim(R[i] + R[i + 1], H[j])) tr(i + 2, j + 1, 0, 'ok12');
      if (i < n) tr(i + 1, j, 1, 'del');
      if (j < m) tr(i, j + 1, 1, 'ins');
    }
    let bi = 0, bc = INF;
    for (let i = 0; i <= n; i++) { const c = D[i][m] - i * 0.01; if (c <= bc) { bc = c; bi = i; } }
    const st = Array(n).fill('pend'), heard = Array(n).fill(''), extra = [];
    let i = bi, j = m;
    while (i > 0 || j > 0) {
      const b = B[i][j]; if (!b) break; const [pi, pj, op] = b;
      if (op === 'ok' || op === 'ok2') st[pi] = 'ok'; else if (op === 'ok12') st[pi] = st[pi + 1] = 'ok';
      else if (op === 'sub') { st[pi] = 'wrong'; heard[pi] = hypW[pj]; } else if (op === 'del') st[pi] = 'missing'; else if (op === 'ins') extra.push(hypW[pj]);
      i = pi; j = pj;
    }
    let p = 0; for (let k = 0; k < n; k++) if (st[k] === 'ok') p = k + 1;
    for (let k = p; k < n; k++) { st[k] = 'pend'; heard[k] = ''; }
    return { st, heard, extra: extra.reverse(), p };
  }
  /* Alignement « local » pour le suivi en flux : l'audio peut commencer au milieu de la fenêtre de mots
     (début de référence sauté gratuitement) et s'arrêter n'importe où (fin non récitée = en attente). */
  /* Même mot, écrit autrement (ce ne sont pas des fautes) : alif de prolongation écrit ou non (ٱلْعَٰلَمِينَ / العالمين),
     hamza et son support (رَءَيْتَ / رأيت), voyelle longue de la ṣila (لَّهُۥ s'écrit لهو dans le texte du modèle).
     Tout le reste doit être identique : une lettre remplacée, ajoutée ou oubliée est une faute. */
  const skel = w => { let s = w.replace(/ء/g, 'ا'); s = s[0] + s.slice(1).replace(/ا/g, ''); if (s.length >= 3) s = s.replace(/ه[وي]$/, 'ه'); return s; };
  const okStrict = (a, b) => a === b || (!!a && !!b && skel(a) === skel(b));
  function alignLocal(refW, hypW, freeTo = 1e9) {
    const okSim = okStrict;
    const R = refW.map(rnorm), Hh = hypW.map(rnorm), n = R.length, m = Hh.length, INF = 1e9;
    const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(INF)), B = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
    // sauter gratuitement le début de la fenêtre n'est permis que pour les mots déjà validés
    for (let i = 0; i <= n; i++) { D[i][0] = Math.max(0, i - freeTo) * 1.2; B[i][0] = i ? [i - 1, 0, 'skip'] : null; }
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const d = D[i][j]; if (d >= INF) continue;
      const tr = (ii, jj, c, op) => { if (ii <= n && jj <= m && d + c < D[ii][jj]) { D[ii][jj] = d + c; B[ii][jj] = [i, j, op]; } };
      if (i < n && j < m) { const ok = okSim(R[i], Hh[j]); tr(i + 1, j + 1, ok ? -0.6 : 1.1, ok ? 'ok' : 'sub'); }
      if (i < n && j + 1 < m && okSim(R[i], Hh[j] + Hh[j + 1])) tr(i + 1, j + 2, -0.6, 'ok2');
      if (i + 1 < n && j < m && okSim(R[i] + R[i + 1], Hh[j])) tr(i + 2, j + 1, -1.2, 'ok12');
      if (i < n) tr(i + 1, j, 1, 'del');
      if (j < m) tr(i, j + 1, i === 0 ? 0.4 : 1, 'ins');
    }
    let bi = 0, bc = INF; for (let i = 0; i <= n; i++) { const c = D[i][m] - i * 0.001; if (c <= bc) { bc = c; bi = i; } }
    const st = Array(n).fill('pend'), heard = Array(n).fill(''), hj = Array(n).fill(-1), hs = Array(n).fill(-1), hl = Array(m).fill('ins');
    let i = bi, j = m;
    while (i > 0 || j > 0) { const b = B[i][j]; if (!b) break; const [pi, pj, op] = b;
      if (op === 'ins') hl[pj] = pi === 0 ? 'lead' : 'ins'; else if (op === 'sub') hl[pj] = 'sub'; else if (op === 'ok' || op === 'ok12') hl[pj] = 'ok'; else if (op === 'ok2') hl[pj] = hl[pj + 1] = 'ok';
      if (op === 'ok' || op === 'ok2') { st[pi] = 'ok'; hj[pi] = j - 1; } else if (op === 'ok12') { st[pi] = st[pi + 1] = 'ok'; hj[pi] = hj[pi + 1] = j - 1; } else if (op === 'sub') { st[pi] = 'wrong'; heard[pi] = hypW[pj]; hs[pi] = pj; } else if (op === 'del') st[pi] = 'missing'; else if (op === 'skip') st[pi] = 'none';
      i = pi; j = pj; }
    return { st, heard, hj, hl, hs };
  }
  /* Capture micro en continu, échantillonnée à 16 kHz, avec détection des silences */
  async function liveMic(onLevel) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true, channelCount: 1 } });
    const AC = W.AudioContext || W.webkitAudioContext, ctx = new AC(); try { await ctx.resume(); } catch (e) { }
    const src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(2048, 1, 1), ratio = ctx.sampleRate / 16000;
    let buf = new Float32Array(16000 * 60), len = 0;
    const frames = []; // énergie par tranche de 20 ms
    let fAcc = 0, fN = 0;
    let pos = 0;
    proc.onaudioprocess = e => {
      const x = e.inputBuffer.getChannelData(0), N = x.length;
      while (pos < N) {
        const s0 = Math.floor(pos), s1 = Math.min(N, Math.floor(pos + ratio)); let acc = 0, c = 0;
        for (let q = s0; q < Math.max(s1, s0 + 1); q++) { acc += x[q]; c++; }
        const v = acc / c;
        if (len >= buf.length) { const nb = new Float32Array(buf.length * 2); nb.set(buf); buf = nb; }
        buf[len++] = v; fAcc += v * v; fN++;
        if (fN === 320) { frames.push(Math.sqrt(fAcc / fN)); fAcc = 0; fN = 0; }
        pos += ratio;
      }
      pos -= N;
      if (onLevel && frames.length) onLevel(frames[frames.length - 1]);
    };
    src.connect(proc); proc.connect(ctx.destination);
    const floor = () => { const r = frames.slice(-500).slice().sort((a, b) => a - b); return r.length ? r[Math.floor(r.length * 0.1)] : 0.005; };
    return {
      get length() { return len; },
      slice: (a, b) => buf.slice(a, b),
      /* dernier silence d'au moins minMs entre les échantillons a et b ; renvoie la position du milieu du silence, ou -1 */
      lastPause(a, b, minMs = 350) { const th = Math.max(0.006, floor() * 2.2), need = Math.ceil(minMs / 20); let run = 0; for (let f = Math.floor(b / 320) - 1; f >= Math.floor(a / 320); f--) { if (frames[f] < th) { run++; if (run >= need) { let g = f; while (g > 0 && frames[g - 1] < th) g--; return Math.floor((f + run / 2) * 320); } } else run = 0; } return -1; },
      firstPause(a, b, minMs = 220) { const th = Math.max(0.006, floor() * 2.2), need = Math.ceil(minMs / 20); let run = 0; for (let f = Math.max(0, Math.floor(a / 320)); f < Math.min(frames.length, Math.floor(b / 320)); f++) { if (frames[f] < th) { run++; if (run >= need) { let g = f; while (g + 1 < frames.length && frames[g + 1] < th) g++; return Math.floor(((f - run + 1) + g) / 2 * 320); } } else run = 0; } return -1; },
      silentFor() { const th = Math.max(0.006, floor() * 2.2); let k = 0; for (let f = frames.length - 1; f >= 0 && frames[f] < th; f--) k++; return k * 20; },
      stop() { try { proc.disconnect(); src.disconnect(); } catch (e) { } try { stream.getTracks().forEach(t => t.stop()); } catch (e) { } try { ctx.close(); } catch (e) { } }
    };
  }

  /* Le modèle tourne dans asr-worker.js ; repli dans la page si les workers ne sont pas disponibles */
  let WK = null, wid = 0; const PEND = {}, READY = {}, LOADING = {}, PROG = {};
  function worker() {
    if (WK) return WK;
    WK = new Worker(new URL('asr-worker.js', location.href), { type: 'module' });
    WK.onmessage = e => {
      const d = e.data;
      if (d.type === 'progress') { (PROG[d.model] || []).forEach(f => f && f(d.p)); }
      else if (d.type === 'ready') { READY[d.model] = true; const L = LOADING[d.model]; if (L) { L.res(); delete LOADING[d.model]; } }
      else if (d.type === 'result') { if (!d.scores) W.RC_LAST = d; const P = PEND[d.id]; if (P) { delete PEND[d.id]; P.res(d.scores || d.text); } }
      else if (d.type === 'error') { if (d.id != null && PEND[d.id]) { PEND[d.id].rej(new Error(d.msg)); delete PEND[d.id]; } else if (LOADING[d.model]) { LOADING[d.model].rej(new Error(d.msg)); delete LOADING[d.model]; } }
    };
    return WK;
  }
  function getASR(onProgress, model = 'tiny') {
    if (READY[model]) return Promise.resolve(true);
    (PROG[model] = PROG[model] || []).push(onProgress);
    if (!LOADING[model]) { let res, rej; const pr = new Promise((a, b) => { res = a; rej = b; }); LOADING[model] = { pr, res, rej }; worker().postMessage({ type: 'init', model, base: new URL('./', location.href).href }); }
    return LOADING[model].pr;
  }
  async function toPCM(blob) {
    const buf = await blob.arrayBuffer(), AC = W.AudioContext || W.webkitAudioContext, ctx = new AC();
    const ab = await new Promise((res, rej) => ctx.decodeAudioData(buf, res, rej)); try { ctx.close(); } catch (e) { }
    const oc = new OfflineAudioContext(1, Math.max(1, Math.ceil(ab.duration * 16000)), 16000);
    const s = oc.createBufferSource(); s.buffer = ab; s.connect(oc.destination); s.start(); const r = await oc.startRendering();
    return r.getChannelData(0);
  }
  /* Repêchage : pour chaque mot attendu non reconnu tel quel, on mesure par alignement forcé si l'audio
     correspond quand même à ce mot (accent, lettre proche, mot collé au suivant…). items: {q, toks, j (mot entendu) | jPrev/jNext} */
  async function rescue(items, words, th = -2.0) {
    const req = [];
    for (const it of items) {
      let f0, f1;
      if (it.j != null && words[it.j]) { f0 = words[it.j].fs - 1; f1 = words[it.j].fe; }
      else { const p = words[it.jPrev], nx = words[it.jNext]; f0 = p ? p.fe - 1 : (nx ? nx.fs - 8 : -1); f1 = nx ? nx.fs : (p ? p.fe + 8 : -1); }
      if (f0 == null || f1 == null || f1 - f0 + 1 < it.toks.length) continue;
      req.push({ q: it.q, toks: it.toks, f0, f1 });
    }
    if (!req.length) return new Set();
    const sc = await gop(req.map(x => ({ toks: x.toks, f0: x.f0, f1: x.f1 })));
    // accepté si le mot attendu colle presque aussi bien que ce que le modèle préfère (moyenne par trame)
    // ET si aucun de ses sons n'est franchement contredit (une lettre remplacée ou oubliée suffit à refuser)
    if (W.RC_DEBUG) console.log('RC gop', JSON.stringify(req.map((x, i) => [x.q, +sc[i].avg.toFixed(2), +sc[i].worst.toFixed(2)])));
    return new Set(req.filter((x, i) => sc[i].avg >= th && sc[i].worst >= (W.RC_WORST != null ? W.RC_WORST : -4)).map(x => x.q));
  }
  // scores GOP des mots attendus sur les trames de la dernière analyse
  function gop(items) { const id = ++wid; return new Promise((res, rej) => { PEND[id] = { res, rej }; worker().postMessage({ type: 'gop', id, items }); }); }
  async function transcribe(pcm, model = 'tiny', language = 'arabic', ref = null, beta = 0, short = false, prefix = '', pad = null) {
    await getASR(null, model);
    const id = ++wid, copy = new Float32Array(pcm);
    return new Promise((res, rej) => { PEND[id] = { res, rej }; worker().postMessage({ type: 'run', id, model, language, pcm: copy, ref, beta, short, prefix, pad }, [copy.buffer]); });
  }
  W.RC_SLOW = k => worker().postMessage({ type: 'cfg', slow: k });
  W.RECITE = { same: (a, b) => okStrict(rnorm(a), rnorm(b)), rnorm, align, alignPrefix, alignLocal, gop, rescue, liveMic, getASR, toPCM, transcribe, ready: (m = 'tiny') => !!READY[m] };
})();
