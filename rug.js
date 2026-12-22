/* Racines — les tapis de l'appli, noués point par point à partir de la vraie progression.
   117 points de large ; chaque étape est dessinée sur son propre canvas, seulement quand elle arrive à l'écran. */
(function () {
  const N = 117, F = 58, E = 9, STEP = 37, BAND = 27, TAU = Math.PI * 2;
  const md = (v, n) => ((v % n) + n) % n, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const rnd = a => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const star = (x, y) => { const a = Math.abs(x), b = Math.abs(y); return Math.min(Math.max(a, b), (a + b) * .7071); };
  const yaz = (x, y, k) => { const X = Math.abs(x) / k, Y = Math.abs(y) / k; if (Y > 13.4) return false; if (X < 1.45) return true; const g = 1.2 + 12.2 * (X / 8.6) ** 2.1, s = 2.98 * (X / 8.6) ** 1.1; return Math.abs(Y - g) / Math.sqrt(1 + s * s) < 1.5; };
  const CAM = ['...............###.', '....##.........####', '...####........##..', '..######......##...', '.#########...##....', '.##############....', '#.############.....', '#.###########......', '..##.....##........', '..##.....##........', '..#.#....#.#.......', '..#.#....#.#.......', '..#..#...#..#......', '.##.##..##.##......'];
  const T = {
    kab: { ink: '#3a1c14', g: '#efe5cf', g2: '#dfd0b0', link: '#9b2a22', b1: '#dd9f33', b2: '#9b2a22', b3: '#efe5cf', gold: '#e9b04a', c: [['#9b2a22', '#dd9f33', '#24457a'], ['#24457a', '#bd4632', '#dd9f33'], ['#2f7354', '#dd9f33', '#9b2a22']], hot: '#9b2a22', todo: '#8f7247' },
    souf: { ink: '#4a2413', g: '#ecd2a2', g2: '#dbb87c', link: '#b85424', b1: '#b85424', b2: '#e0a040', b3: '#ecd2a2', gold: '#e3a33c', c: [['#d98645', '#e3a33c', '#2b5f86'], ['#c9703a', '#e3a33c', '#3c6b3a']], hot: '#b3431f', todo: '#946c2f', wh: '#f8efdc', leaf: '#3c6b3a' },
    msa: { ink: '#0d3a3a', g: '#edf0e4', g2: '#cfdacb', link: '#0f6660', b1: '#0f6660', b2: '#d9a437', b3: '#edf0e4', gold: '#d9a437', c: [['#0f6660', '#23456f', '#d9a437'], ['#23456f', '#0f6660', '#d9a437']], hot: '#9b2a22', todo: '#5f877c', wh: '#f8f6ec' },
    qur: { ink: '#0c2b20', g: '#f1ead6', g2: '#dccfa8', link: '#c08a2c', b1: '#12392b', b2: '#e0ab45', b3: '#f1ead6', gold: '#e0ab45', c: [['#17503b', '#e0ab45', '#9b2a22'], ['#2f7354', '#f1ead6', '#e0ab45']], hot: '#12392b', todo: '#857748', wh: '#f8f4e6' }
  };
  /* de nuit : laine sombre, motifs un peu plus vifs. gi = filet clair à l'intérieur des motifs */
  const N2 = { kab: { ink: '#120907', g: '#2c1814', g2: '#40261f', b3: '#4a2c24', todo: '#8a674a', gi: '#e8d9b8', b2: '#ad3226', hot: '#ad3226', link: '#c04a3a', c: [['#ad3226', '#e0a83e', '#3a64a0'], ['#34609c', '#c9523c', '#e0a83e'], ['#358460', '#e0a83e', '#ad3226']] },
    souf: { ink: '#150a05', g: '#331d10', g2: '#4b2d19', b3: '#5a3820', todo: '#97703f', gi: '#f0dcb4', link: '#cf6a35' },
    msa: { ink: '#050f10', g: '#10282a', g2: '#1c3e40', b3: '#1e4547', todo: '#5f918a', gi: '#e9efe2', b1: '#17807a', link: '#2a9c92', c: [['#17807a', '#3a64a0', '#d9a437'], ['#34609c', '#17807a', '#d9a437']] },
    qur: { ink: '#040e0a', g: '#0f2a20', g2: '#1b4232', b3: '#e6d8b0', b1: '#1b6149', todo: '#7d9478', gi: '#f1ead6', c: [['#1f7355', '#e0ab45', '#ad3226'], ['#358460', '#f1ead6', '#e0ab45']], hot: '#1b6149' } };
  for (const k in T) { T[k].gi = T[k].g; N2[k] = Object.assign({}, T[k], N2[k]); }
  const TH = k => (window.RUG && RUG.dark ? N2 : T)[k];
  /* bordure : e = distance au bord, r = position le long du bord */
  function bord(k, t, e, r) {
    if (e < 1) return t.ink; if (e === E - 1) return t.ink; if (e < 2) return t.b1; const u = e - 2;
    if (k === 'kab') { const v = Math.abs(md(r, 12) - 6); return u <= 5 - v ? (u <= 2 - v ? t.b1 : t.b2) : t.b3; }
    if (k === 'souf') { const m = md(r + u, 10); return m < 5 ? t.b1 : m < 6 ? t.b3 : t.b2; }
    const q = star(md(r, 14) - 7, u - 2.6); return q < 3.1 ? (q < 1.5 ? t.b2 : t.b3) : t.b1;
  }
  function field(k, t, x, r) {
    if (k === 'souf') return md(Math.round(r + 3.2 * Math.sin(x * .16)), 19) === 0 ? t.g2 : t.g;
    if (k === 'kab') return t.g;
    return Math.abs(star(md(x + 13, 26) - 13, md(r, 26) - 13) - 11) < .5 ? t.g2 : t.g;
  }
  /* un motif ; s : done, cur, todo ; n : numéro ; q : défi de fin d'étape. Rend null hors du motif */
  function motif(k, t, x, y, s, n, q) {
    const c = t.c[md(n, t.c.length)], ax = Math.abs(x), g = -y;
    if (k === 'kab') { const d = ax * .92 + Math.abs(y); if (d >= 17.5) return null;
      if (s === 'todo') return d > 15.9 ? t.todo : q ? (d > 13.6 && d < 15 ? t.todo : d < 4 ? t.todo : t.g2) : d > 14.4 ? t.g : t.g2;
      if (s === 'cur') { if (d > 15.8) return t.ink; if (d > 14.2) return t.b1; return yaz(x, y, .62) ? t.gold : t.hot; }
      if (q) return d > 15.8 ? t.ink : d > 12.5 ? t.gold : d > 11 ? t.gi : d > 5 ? t.b2 : d > 3 ? t.gi : t.gold;
      return d > 15.8 ? t.ink : d > 12 ? c[0] : d > 10.4 ? t.gi : d > 6 ? c[1] : d > 4.4 ? t.gi : c[2]; }
    if (k === 'souf') { const d = Math.hypot(x * .98, y); if (d >= 17.2) return null;
      if (s === 'todo') return d > 15.7 ? t.todo : q ? (d > 12.6 && d < 14 ? t.todo : d < 4 ? t.todo : t.g2) : t.g2;
      if (d > 15.6) return t.ink; if (d > 14) return t.b2;
      if (s === 'cur') { if (g > -1.5 && g < 1.5 && Math.abs(ax - 2.4) < 1) return t.gold; for (const [sp, up, dr] of [[9, 4.4, .13], [8, 1, .12], [4.5, 6.4, .2]]) { const yy = up * (1 - Math.exp(-ax * .6)) - dr * ax * ax * .8; if (ax <= sp && Math.abs(g - 2 - yy) < 1.15) return t.leaf; } return ax < 1.2 && g < 3 && g > -10 ? '#5b3520' : t.hot; }
      if (q) return d < 6 ? t.gold : (md(Math.atan2(y, x) / TAU * 12, 1) < .5 && d < 11) ? t.gold : t.hot;
      if (ax < 1.7 && g >= -7 && g < -2) return c[2]; if ((ax < 8 && g >= -7 && g < -1) || (g >= -1 && Math.hypot(x, g + 1) < 7)) return t.wh; return g < -7 ? c[1] : c[0]; }
    const z = star(x, y) * 1.25; if (z >= 16.4) return null;
    if (s === 'todo') return z > 15 ? t.todo : q ? (z > 11.8 && z < 13.2 ? t.todo : z < 4 ? t.todo : t.g2) : z > 13.6 ? t.g : t.g2;
    if (z > 15) return t.ink;
    if (s === 'cur') return z > 13.2 ? t.b2 : z > 9 ? t.hot : z > 7.8 ? t.b2 : z > 4 ? t.wh : t.hot;
    if (q) return z > 11.6 ? t.gold : z > 10.2 ? t.wh : z > 5 ? t.hot : z > 3.6 ? t.wh : t.gold;
    return z > 11 ? c[0] : z > 9.6 ? t.wh : z > 6 ? c[1] : z > 4.6 ? t.wh : c[2];
  }
  function small(k, t, x, y) {   // petit motif en face de chaque nœud
    if (k === 'souf') { const cx = Math.round(x + 9), cy = Math.round(y + 7), row = CAM[cy]; return row && row[cx] === '#' ? (cy >= 1 && cy <= 5 && cx > 2 && cx < 9 ? ['#b3431f', '#e3a33c', '#2b5f86'][cy % 3] : '#5b3520') : null; }
    if (k === 'kab') { const d = Math.abs(x) + Math.abs(y); return d < 6 ? (d > 4.4 ? t.ink : d > 2.2 ? '#bd4632' : t.b1) : d < 12 && d > 7 && Math.abs(Math.abs(x) - Math.abs(y)) < 1 ? '#24457a' : null; }
    const q = star(x, y); return q < 5.4 ? (q > 4.2 ? t.ink : q > 2 ? t.b2 : t.b1) : null;
  }
  /* nouage : couleurs + relief en V, laine légèrement irrégulière */
  let TILE = {};
  function knit(cv, A, M, W, d, seed) {
    const w = Math.round(W * d), h = Math.round(M * w / N); cv.width = w; cv.height = h; const c = cv.getContext('2d'), R = rnd(seed || 4), sm = document.createElement('canvas'); sm.width = N; sm.height = M;
    const q = sm.getContext('2d'), im = q.createImageData(N, M), H = {}; let ab = 0;
    for (let r = 0; r < M; r++) { ab = ab * .86 + (R() - .5) * .045; for (let i = 0; i < N; i++) { const k = A[r * N + i], p = H[k] || (H[k] = hex(k)), v = 1 + ab + (R() - .5) * .11, u = (R() - .5) * 8, j = (r * N + i) * 4; im.data[j] = p[0] * v + u; im.data[j + 1] = p[1] * v; im.data[j + 2] = p[2] * v - u; im.data[j + 3] = 255; } }
    q.putImageData(im, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(sm, 0, 0, w, h); c.imageSmoothingEnabled = true;
    const s = w / N, G = 4, tl = TILE[w] || (TILE[w] = (() => { const t = document.createElement('canvas'), z = Math.ceil(s * G) * 2; t.width = t.height = z; const x = t.getContext('2d'); x.scale(z / G, z / G); for (let a = -1; a <= G; a++) for (let b = -1; b <= G; b++) for (const e of [-1, 1]) { x.save(); x.translate(a + .5 + e * .24, b + .5); x.rotate(-e * .42); x.fillStyle = 'rgba(255,250,235,.15)'; x.beginPath(); x.ellipse(-.05, -.05, .17, .5, 0, 0, TAU); x.fill(); x.strokeStyle = 'rgba(40,18,6,.24)'; x.lineWidth = .1; x.beginPath(); x.ellipse(0, 0, .25, .6, 0, 0, TAU); x.stroke(); x.restore(); } return t; })());
    c.save(); c.scale(s * G / tl.width, s * G / tl.height); c.fillStyle = c.createPattern(tl, 'repeat'); c.fillRect(0, 0, w * tl.width / (s * G) + 1, h * tl.height / (s * G) + 1); c.restore();
  }
  const sideX = i => i % 2 ? -17 : 17;
  /* une étape : bande du titre puis un nœud par leçon. r0 = premier rang (pour que la bordure se suive) */
  function unit(cv, k, W, d, nodes, o) {
    const t = TH(k), M = BAND + nodes.length * STEP + (o.last ? 12 : 0), A = new Array(N * M), r0 = o.r0 || 0, p0 = o.i0 || 0;
    for (let r = 0; r < M; r++) for (let i = 0; i < N; i++) {
      const e = Math.min(i, N - 1 - i), er = o.last ? M - 1 - r : 99, x = i - F; let col;
      if (Math.min(e, er) < E) col = bord(k, t, Math.min(e, er), er < e ? x + 6 : r + r0);
      else { col = field(k, t, x, r + r0);
        if (r < BAND) { const b = Math.min(r, BAND - 1 - r); if (b === 1) col = t.ink; else if (b === 2 || b === 3) col = md(x + (r < 9 ? b : -b) + 200, 6) < 3 ? t.b2 : t.b1; else if (b === 4) col = t.ink; else if (b > 4) col = t.g; }
        else { const j = Math.floor((r - BAND) / STEP), cy = BAND + j * STEP + STEP / 2 - .5;
          if (j < nodes.length) { const nd = nodes[j], ox = sideX(p0 + j), dx = x - ox, dy = r - cy, up = dy < 0 ? j - 1 : j;
            // fil d'un nœud au suivant
            const f0 = up >= 0 ? sideX(p0 + up) : null, f1 = up + 1 < nodes.length ? sideX(p0 + up + 1) : null; if (f0 != null && f1 != null) { const ty = (r - (BAND + up * STEP + STEP / 2 - .5)) / STEP, px = f0 + (f1 - f0) * ty; if (Math.abs(x - px) < 1.6) col = nodes[up].s === 'done' && nodes[up + 1].s !== 'todo' ? t.link : md(r, 4) < 2 ? t.todo : col; }
            const m = motif(k, t, dx, dy, nd.s, p0 + j, nd.q); if (m) col = m; else if (nd.s !== 'todo') { const z = small(k, t, dx + ox * 1.9, dy); if (z) col = z; } } } }
      A[r * N + i] = col;
    }
    knit(cv, A, M, W, d, r0 + 7);
  }
  function head(cv, k, W, d, M) { const t = TH(k), A = new Array(N * M); for (let r = 0; r < M; r++) for (let i = 0; i < N; i++) { const e = Math.min(i, N - 1 - i), m = Math.min(e, r); A[r * N + i] = m < E ? bord(k, t, m, r < e ? i - F + 6 : r - M) : field(k, t, i - F, r - M); } knit(cv, A, M, W, d, 3); }
  /* tapis de prière : mihrab vert sur champ d'ivoire */
  function mihrab(cv, W, d, M) {
    const t = TH('kab'), A = new Array(N * M), top = 19, sp = 76, w = 41;
    for (let r = 0; r < M; r++) for (let i = 0; i < N; i++) { const e = Math.min(i, N - 1 - i), m = Math.min(e, r); let col;
      if (m < E) col = bord('kab', t, m, r < e ? i - F + 6 : r); else { const x = Math.abs(i - F), hw = r > sp ? w : r < top ? -9 : w * Math.pow(1 - Math.pow(1 - (r - top) / (sp - top), 1.9), .72), z = Math.round(hw) - x;
        if (z > 4) col = md(i - F, 8) === 0 && md(r + md(Math.floor((i - F) / 8), 2) * 4, 8) === 0 ? '#2b6a4e' : '#12392b'; else if (z > 3) col = '#e9b04a'; else if (z > 1) col = '#9b2a22'; else if (z > 0) col = '#e9b04a';
        else { const X = md(i - F + 8, 16) - 8, Y = md(r, 16) - 8, q = Math.abs(X) + Math.abs(Y); col = q < 5.5 ? (q > 4 ? t.ink : q > 2 ? '#bd4632' : '#dd9f33') : q > 12.6 ? '#4a78ab' : t.g; } }
      A[r * N + i] = col; } knit(cv, A, M, W, d, 5);
  }
  /* galon horizontal, utilisé en fond répété (CSS) */
  function strip(k) { const t = TH(k), n = k === 'kab' ? 12 : k === 'souf' ? 10 : 14, z = 7, s = 6, cv = document.createElement('canvas'); cv.width = n * s; cv.height = z * s; const c = cv.getContext('2d'); for (let r = 0; r < z; r++) for (let i = 0; i < n; i++) { c.fillStyle = r === 0 ? t.ink : bord(k, t, 8 - r, i); c.fillRect(i * s, r * s, s, s); c.fillStyle = 'rgba(40,18,6,.16)'; c.fillRect(i * s, r * s + s - 1, s, 1); c.fillRect(i * s + s / 2 - .5, r * s, 1, s); c.fillStyle = 'rgba(255,250,235,.14)'; c.fillRect(i * s, r * s, s, 1); } return `url(${cv.toDataURL()})`; }
  window.RUG = { N, STEP, BAND, E, F, sideX, unit, head, mihrab, strip, T };
})();
