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
  const mkc = () => typeof document === 'undefined' ? new OffscreenCanvas(1, 1) : document.createElement('canvas');
  const TH = k => (self.RUG && RUG.dark ? N2 : T)[k];
  /* bordure : e = distance au bord, r = position le long du bord */
  function bord(k, t, e, r) {
    if (e < 1) return t.ink; if (e === E - 1) return t.ink; if (e < 2) return t.b1; const u = e - 2;
    if (k === 'kab') { const v = Math.abs(md(r, 12) - 6); return u <= 5 - v ? (u <= 2 - v ? t.b1 : t.b2) : t.b3; }
    if (k === 'souf') { const m = md(r + u, 10); return m < 5 ? t.b1 : m < 6 ? t.b3 : t.b2; }
    const q = star(md(r, 14) - 7, u - 2.6); return q < 3.1 ? (q < 1.5 ? t.b2 : t.b3) : t.b1;
  }
  function field(k, t, x, r, tm) {
    if (k === 'souf') return md(Math.round(r + 3.2 * Math.sin(x * .16 + (tm || 0) * .55)), 19) === 0 ? t.g2 : t.g;
    if (k === 'kab') return t.g;
    return Math.abs(star(md(x + 13, 26) - 13, md(r, 26) - 13) - 11) < .5 ? t.g2 : t.g;
  }
  const rot = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return star(x * c - y * s, x * s + y * c); };
  /* un motif ; tm : instant (0 = immobile) ; s : done, cur, todo ; n : numéro ; q : défi de fin d'étape. Rend null hors du motif */
  function motif(k, t, x, y, s, n, q, tm) {
    const c = t.c[md(n, t.c.length)], ax = Math.abs(x), g = -y;
    if (k === 'kab') { let d = ax * .92 + Math.abs(y); if (d >= 17.5) return null;
      if (s === 'todo') return d > 15.9 ? t.todo : q ? (d > 13.6 && d < 15 ? t.todo : d < 4 ? t.todo : t.g2) : d > 14.4 ? t.g : t.g2;
      if (s === 'cur') { if (d > 15.8) return t.ink; if (d > 14.2) return tm && md(Math.atan2(y, x) / TAU * 10 - tm * .9, 1) < .34 ? t.gi : t.b1; return yaz(x, y, .62) ? (tm && md(x + y - tm * 26, 78) < 5 ? '#fff3cf' : t.gold) : t.hot; }
      const d0 = d; { const w = tm ? .95 * Math.sin(tm * 1.7 + n * 1.3) : 0; if (d < 14.8) d = Math.max(0, d + w); }
      if (q) return d0 > 15.8 ? t.ink : d > 12.5 ? t.gold : d > 11 ? t.gi : d > 5 ? t.b2 : d > 3 ? t.gi : t.gold;
      return d0 > 15.8 ? t.ink : d > 12 ? c[0] : d > 10.4 ? t.gi : d > 6 ? c[1] : d > 4.4 ? t.gi : c[2]; }
    if (k === 'souf') { const d = Math.hypot(x * .98, y); if (d >= 17.2) return null;
      if (s === 'todo') return d > 15.7 ? t.todo : q ? (d > 12.6 && d < 14 ? t.todo : d < 4 ? t.todo : t.g2) : t.g2;
      if (d > 15.6) return t.ink; if (d > 14) return t.b2;
      if (s === 'cur') { if (tm) { const w = x - 1.5 * Math.sin(tm * 2) * Math.max(0, (g + 10) / 14) ** 2; return motif(k, t, w, y, s, n, q, 0); } if (g > -1.5 && g < 1.5 && Math.abs(ax - 2.4) < 1) return t.gold; for (const [sp, up, dr] of [[9, 4.4, .13], [8, 1, .12], [4.5, 6.4, .2]]) { const yy = up * (1 - Math.exp(-ax * .6)) - dr * ax * ax * .8; if (ax <= sp && Math.abs(g - 2 - yy) < 1.15) return t.leaf; } return ax < 1.2 && g < 3 && g > -10 ? '#5b3520' : t.hot; }
      if (q) return d < 6 ? t.gold : (md(Math.atan2(y, x) / TAU * 12 + tm * .5, 1) < .5 && d < 11) ? t.gold : t.hot;
      if (ax < 1.7 && g >= -7 && g < -2) return tm && Math.sin(tm * 1.1 + n * 2.2) > .1 ? t.gold : c[2]; if (tm && Math.abs(x - 8.5) + Math.abs(g - 8) < (Math.sin(tm * 2.3 + n) > .2 ? 1.6 : .7)) return t.wh; if ((ax < 8 && g >= -7 && g < -1) || (g >= -1 && Math.hypot(x, g + 1) < 7)) return t.wh; return g < -7 ? c[1] : c[0]; }
    const z0 = star(x, y) * 1.25; if (z0 >= 16.4) return null; const z = tm && s !== 'todo' && z0 < 9.6 ? Math.min(9.59, rot(x, y, tm * .5 * (n % 2 ? 1 : -1)) * 1.25) : z0;
    if (s === 'todo') return z > 15 ? t.todo : q ? (z > 11.8 && z < 13.2 ? t.todo : z < 4 ? t.todo : t.g2) : z > 13.6 ? t.g : t.g2;
    if (z > 15) return t.ink;
    if (s === 'cur') return z > 13.2 ? (tm && md(Math.atan2(y, x) / TAU * 8 - tm * .8, 1) < .34 ? t.wh : t.b2) : z > 9 ? t.hot : z > 7.8 ? t.b2 : z > 4 ? t.wh : t.hot;
    if (q) return z > 11.6 ? t.gold : z > 10.2 ? t.wh : z > 5 ? t.hot : z > 3.6 ? t.wh : t.gold;
    return z > 11 ? c[0] : z > 9.6 ? t.wh : z > 6 ? c[1] : z > 4.6 ? t.wh : c[2];
  }
  /* petit motif en face de chaque nœud. sd : côté (-1 gauche, 1 droite) */
  function small(k, t, x, y, n, tm, sd) {
    if (k === 'souf') return null;   // les chameaux marchent par-dessus le tapis
    if (k === 'kab') { const d = Math.abs(x) + Math.abs(y), w = tm ? Math.sin(tm * 1.7 + n * 1.3 + 2) : 0; return d < 6 ? (d > 4.4 ? t.ink : d > 2.2 + w ? '#bd4632' : t.b1) : d < 12 + w * 1.6 && d > 7 && Math.abs(Math.abs(x) - Math.abs(y)) < 1 ? '#24457a' : null; }
    const q = star(x, y); return q < 5.4 ? (q > 4.2 ? t.ink : (tm ? rot(x, y, tm * .7) : q) > 2 ? t.b2 : tm && Math.sin(tm * 2.2 + n * 1.9) > .3 ? t.wh : t.b1) : null;
  }
  /* chameau : corps tissé, pattes à l'amble (les deux d'un même côté ensemble), tête et queue qui suivent.
     cx, cy : case dans le motif (19 × 14) ; p : phase du pas ; rend 0 rien, 1 pelage, 2 patte du fond, 3 tapis de selle */
  function chameau(cx, cy, p, walk = 1) {
    if (cy < 0 || cy > 13) return 0; if (cy < 8) { const h = cx > 13 ? Math.round(.7 * Math.sin(p * 2)) * walk : 0, q = CAM[cy][cx - h]; if (cy >= 5 && cx === 0) return Math.sin(p + cy) > 0 ? 1 : 0; return q === '#' ? (cy >= 1 && cy <= 5 && cx > 2 && cx < 9 ? 3 : 1) : 0; }
    const u = (cy - 8) / 5; for (const near of [1, 0]) for (const hip of [2.6, 10.2]) { const a = p + (near ? 0 : Math.PI), sw = Math.cos(a) > .25 && walk, off = 2.7 * Math.sin(a) * walk + (near ? 0 : .9), y1 = sw ? 12 : 13, x = hip + off * u + (sw ? 1.1 * Math.sin(u * Math.PI) : 0); if (cy > y1) continue; if (Math.abs(cx - x) < (cy < 10 ? .95 : .62) || (cy === y1 && cx - x > 0 && cx - x < 1.6)) return near ? 1 : 2; }
    return 0; }
  /* planche du chameau : CF images d'un pas complet, puis une à l'arrêt. s : pixels par point. Un pas complet avance de PAS points : le pied ne glisse pas */
  const CF = 24, CW = 21, CH = 15, PAS = 10.8, PL = {};
  function planche(s, n, coat, far, sad) {
    const key = [s.toFixed(3), n, coat].join(); if (PL[key]) return PL[key]; const fw = Math.round(CW * s), fh = Math.round(CH * s), cv = mkc(); cv.width = fw * (CF + 1); cv.height = fh; const c = cv.getContext('2d'), R = rnd(31 + n), nz = Array.from({ length: CW * CH }, () => 1 + (R() - .5) * .14), sh = (h, v) => { const q = hex(h); return `rgb(${q.map(a => Math.min(255, a * v) | 0)})`; };
    for (let f = 0; f <= CF; f++) { const w = f < CF ? 1 : 0, p = w ? f / CF * TAU : 0, dy = w ? .32 * (1 - Math.cos(p * 2)) * s / 2 : 0; for (let y = 0; y < 14; y++) for (let x = 0; x < 20; x++) { const v = chameau(x, y, p, w); if (!v) continue; c.fillStyle = sh(v === 3 ? sad[(y + n) % 3] : v === 2 ? far : coat, nz[y * CW + x]); const X = Math.round((x + 1) * s), Y = Math.round((y + .5) * s + (y < 8 ? dy : 0)); c.fillRect(f * fw + X, Y, Math.round((x + 2) * s) - X, Math.round((y + 1.5) * s + (y < 8 ? dy : 0)) - Y); } }
    const tl = tile(s); c.globalCompositeOperation = 'source-atop'; c.scale(s * 4 / tl.width, s * 4 / tl.height); c.fillStyle = c.createPattern(tl, 'repeat'); c.fillRect(0, 0, cv.width * tl.width / (s * 4), cv.height * tl.height / (s * 4)); return PL[key] = { cv, fw, fh };
  }
  /* nouage : couleurs + relief en V, laine légèrement irrégulière */
  const TILE = {};
  function tile(s) { if (TILE[s]) return TILE[s]; const G = 4;  const t = mkc(), z = Math.ceil(s * G) * 2; t.width = t.height = z; const x = t.getContext('2d'); x.scale(z / G, z / G); for (let a = -1; a <= G; a++) for (let b = -1; b <= G; b++) for (const e of [-1, 1]) { x.save(); x.translate(a + .5 + e * .24, b + .5); x.rotate(-e * .42); x.fillStyle = 'rgba(255,250,235,.15)'; x.beginPath(); x.ellipse(-.05, -.05, .17, .5, 0, 0, TAU); x.fill(); x.strokeStyle = 'rgba(40,18,6,.24)'; x.lineWidth = .1; x.beginPath(); x.ellipse(0, 0, .25, .6, 0, 0, TAU); x.stroke(); x.restore(); } return TILE[s] = t; }
  function knit(cv, A, M, W, d, seed) {
    return loom(cv, M, W, d, seed, (i, r) => A[r * N + i]);
  }
  const HEX = {}; let HN = 0;
  function loom(cv, M, W, d, seed, fn) {
    const w = Math.round(W * d), h = Math.round(M * w / N); cv.width = w; cv.height = h; const c = cv.getContext('2d'), R = rnd(seed || 4), sm = mkc(); sm.width = N; sm.height = M;
    const q = sm.getContext('2d'), im = q.createImageData(N, M), D = im.data, nz = new Float32Array(N * M * 2), seen = new Int32Array(N * M); let ab = 0; for (let r = 0, j = 0; r < M; r++) { ab = ab * .86 + (R() - .5) * .045; for (let i = 0; i < N; i++) { nz[j++] = 1 + ab + (R() - .5) * .11; nz[j++] = (R() - .5) * 8; } }
    const s = w / N, G = 4, tl = tile(s);
    const ky = h / M;
    /* rangs ra à rb, à l'instant tm ; gl(i, r) : éclat de lumière de 0 à 6 */
    const paint = (tm, ra, rb, ia = 0, ib = N) => { let a = -1, z = 0, x0 = N, x1 = 0; const runs = [];
      for (let r = ra; r < rb; r++) { let hit = 0; for (let i = ia; i < ib; i++) { const k = fn(i, r, tm), p = HEX[k] || (HEX[k] = [...hex(k), ++HN]), g = 0, code = p[3], n = r * N + i; if (seen[n] === code) continue; seen[n] = code; hit = 1; if (i < x0) x0 = i; if (i > x1) x1 = i; const v = nz[n * 2], u = nz[n * 2 + 1], j = n * 4, f = g * .075; D[j] = (p[0] + (255 - p[0]) * f) * v + u; D[j + 1] = (p[1] + (244 - p[1]) * f) * v; D[j + 2] = (p[2] + (214 - p[2]) * f) * v - u; D[j + 3] = 255; }
        if (hit) { if (a < 0) a = r; z = r; } if (a >= 0 && (r - z > 4 || r === rb - 1)) { runs.push([a, z + 1, x0, x1 + 1]); a = -1; x0 = N; x1 = 0; } }
      if (!runs.length) return 0; c.imageSmoothingEnabled = false;
      for (const [p, e, l, m] of runs) { q.putImageData(im, 0, 0, l, p, m - l, e - p); const X = Math.floor(l * s), Y = Math.floor(p * ky), X2 = Math.min(w, Math.ceil(m * s)), Y2 = Math.min(h, Math.ceil(e * ky)); c.save(); c.beginPath(); c.rect(X, Y, X2 - X, Y2 - Y); c.clip(); const p1 = Math.max(0, p - 1), e1 = Math.min(M, e + 1); c.drawImage(sm, 0, p1, N, e1 - p1, 0, p1 * ky, w, (e1 - p1) * ky); c.scale(s * G / tl.width, s * G / tl.height); c.fillStyle = tl.pt || (tl.pt = c.createPattern(tl, 'repeat')); const kx = tl.width / (s * G); c.fillRect(X * kx, Y * kx, (X2 - X) * kx + 1, (Y2 - Y) * kx + 1); c.restore(); }
      return runs.length; };
    paint(0, 0, M); return cv.loom = { paint, M };
  }
  const sideX = i => i % 2 ? -17 : 17;
  /* une étape : bande du titre puis un nœud par leçon. r0 = premier rang (pour que la bordure se suive) */
  function unit(cv, k, W, d, nodes, o) {
    const t = TH(k), M = BAND + nodes.length * STEP + (o.last ? 12 : 0), r0 = o.r0 || 0, p0 = o.i0 || 0;
    return loom(cv, M, W, d, r0 + 7, (i, r, tm) => {
      const e = Math.min(i, N - 1 - i), er = o.last ? M - 1 - r : 99, x = i - F; let col;
      if (Math.min(e, er) < E) col = bord(k, t, Math.min(e, er), er < e ? x + 6 : r + r0);
      else { col = field(k, t, x, r + r0, 0);
        if (r < BAND) { const b = Math.min(r, BAND - 1 - r); if (b === 1) col = t.ink; else if (b === 2 || b === 3) col = md(x + (r < 9 ? b : -b) + 200, 6) < 3 ? t.b2 : t.b1; else if (b === 4) col = t.ink; else if (b > 4) col = t.g; }
        else { const j = Math.floor((r - BAND) / STEP), cy = BAND + j * STEP + STEP / 2 - .5;
          if (j < nodes.length) { const nd = nodes[j], ox = sideX(p0 + j), dx = x - ox, dy = r - cy, up = dy < 0 ? j - 1 : j;
            // fil d'un nœud au suivant
            const f0 = up >= 0 ? sideX(p0 + up) : null, f1 = up + 1 < nodes.length ? sideX(p0 + up + 1) : null; if (f0 != null && f1 != null) { const ty = (r - (BAND + up * STEP + STEP / 2 - .5)) / STEP, px = f0 + (f1 - f0) * ty; if (Math.abs(x - px) < 1.6) col = nodes[up].s === 'done' && nodes[up + 1].s !== 'todo' ? t.link : md(r, 4) < 2 ? t.todo : col; }
            const m = motif(k, t, dx, dy, nd.s, p0 + j, nd.q, tm || 0); if (m) col = m; else if (nd.s !== 'todo') { const z = small(k, t, dx + ox * 1.9, dy, p0 + j, tm || 0, Math.sign(ox)); if (z) col = z; } } } }
      return col;
    });
  }
  function head(cv, k, W, d, M) { const t = TH(k), A = new Array(N * M); for (let r = 0; r < M; r++) for (let i = 0; i < N; i++) { const e = Math.min(i, N - 1 - i), m = Math.min(e, r); A[r * N + i] = m < E ? bord(k, t, m, r < e ? i - F + 6 : r - M) : field(k, t, i - F, r - M); } knit(cv, A, M, W, d, 3); }
  /* tapis de prière : mihrab vert sur champ d'ivoire */
  function mihrab(cv, W, d, M) {
    const t = TH('kab'), top = 19, sp = 76, w = 41;
    return loom(cv, M, W, d, 5, (i, r, tm) => { const e = Math.min(i, N - 1 - i), m = Math.min(e, r); let col;
      if (m < E) col = bord('kab', t, m, r < e ? i - F + 6 : r); else { const x = Math.abs(i - F), hw = r > sp ? w : r < top ? -9 : w * Math.pow(1 - Math.pow(1 - (r - top) / (sp - top), 1.9), .72), z = Math.round(hw) - x;
        if (z > 4) col = md(i - F, 8) === 0 && md(r + md(Math.floor((i - F) / 8), 2) * 4, 8) === 0 ? (tm && Math.sin(tm * 1.5 + i * 1.7 + r * .9) > .82 ? '#e9b04a' : '#2b6a4e') : '#12392b'; else if (z > 3) col = '#e9b04a'; else if (z > 1) col = '#9b2a22'; else if (z > 0) col = '#e9b04a';
        else { const X = md(i - F + 8, 16) - 8, Y = md(r, 16) - 8, q0 = Math.abs(X) + Math.abs(Y), q = tm && q0 < 5.5 ? Math.max(0, q0 + .9 * Math.sin(tm * 1.6 - r * .05 - Math.abs(i - F) * .06)) : q0; col = q0 < 5.5 ? (q > 4 ? t.ink : q > 2 ? '#bd4632' : '#dd9f33') : q > 12.6 ? '#4a78ab' : t.g; } }
      return col; });
  }
  /* ---- moteur : dessine les étapes et fait vivre leurs motifs. Il tourne dans un processus à part quand le téléphone le permet : le doigt n'attend jamais le tapis ---- */
  const U = new Map(); let vis = [], run = false, tid = 0, cost = 0;
  const eng = {
    add(m) { self.RUG.dark = m.dark; let L, box = []; if (m.kind === 'mih') { L = mihrab(m.cv, m.W, m.d, m.M); box = [[0, N, 0, m.M]]; } else { L = unit(m.cv, m.k, m.W, m.d, m.nodes, m.o); const p0 = m.o.i0 || 0; m.nodes.forEach((n, j) => { if (n.s === 'todo') return; const ox = sideX(p0 + j), y = BAND + j * STEP; box.push([F + ox - 18, F + ox + 19, y, y + STEP]); if (m.k !== 'souf') { const c = Math.round(F - ox * .9); box.push([c - 14, c + 15, y + 4, y + STEP - 4]); } }); } U.set(m.id, { L, box }); },
    clear() { U.clear(); vis = []; }, vis(m) { vis = m.list; }, run(m) { if (run === m.on) return; run = m.on; clearTimeout(tid); if (run) tick(); }
  };
  function tick() { const n0 = performance.now(), tm = n0 / 1000; if (!eng.wait || !eng.wait()) for (const [id, a, z] of vis) { const u = U.get(id); if (!u) continue; for (const [x0, x1, r0, r1] of u.box) { const p = Math.max(r0, a), e = Math.min(r1, z, u.L.M); if (e > p) u.L.paint(tm, p, e, x0, x1); } } cost = cost * .8 + (performance.now() - n0) * .2; tid = setTimeout(tick, cost > 30 ? 160 : cost > 14 ? 100 : 66); }
  const size = (cv, W, d, M) => { cv.width = Math.round(W * d); cv.height = Math.round(M * cv.width / N); };
  let wk = null, seq = 0;
  /* côté écran : envoie le travail au processus, ou le fait ici si c'est impossible */
  function host() {
    let ok = false; try { ok = typeof Worker !== 'undefined' && !!HTMLCanvasElement.prototype.transferControlToOffscreen && !!new OffscreenCanvas(2, 2).getContext('2d'); if (ok) { wk = new Worker('rug.js'); wk.onerror = () => { wk = null; self.dispatchEvent(new Event('tapisko')); }; } } catch (e) { wk = null; }
    if (!wk) { let sc = 0; addEventListener('scroll', () => { sc = performance.now(); }, { passive: true }); eng.wait = () => performance.now() - sc < 140; }
    const send = (t, m = {}, tr) => { if (wk) wk.postMessage({ t, ...m }, tr || []); else eng[t](m); };
    const put = (cv, m) => { const id = ++seq, M = m.M; size(cv, m.W, m.d, M); if (wk) { const o = cv.transferControlToOffscreen(); send('add', { ...m, id, cv: o, dark: !!self.RUG.dark }, [o]); } else send('add', { ...m, id, cv, dark: !!self.RUG.dark }); return id; };
    return { unit: (cv, k, W, d, nodes, o) => put(cv, { kind: 'unit', k, W, d, o, M: BAND + nodes.length * STEP + (o.last ? 12 : 0), nodes: nodes.map(n => ({ s: n.s, q: n.q })) }), mihrab: (cv, W, d, M) => put(cv, { kind: 'mih', W, d, M }), clear: () => send('clear'), vis: list => send('vis', { list }), run: on => send('run', { on }), bg: k => TH(k).g, worker: () => !!wk };
  }
  /* un chameau vivant, posé sur l'étape : il va, s'arrête, revient. Seule la carte graphique travaille, même quand on fait défiler */
  function camel(W, d, n, ox, y) {
    const s = W / N, sd = Math.sign(ox), dk = !!self.RUG.dark, p = planche(s * d, n % 3, dk ? '#96633d' : '#5b3520', dk ? '#5d3a22' : '#3a1f12', ['#b3431f', '#e3a33c', dk ? '#3f7cab' : '#2b5f86']), url = p.url || (p.url = p.cv.toDataURL()), w = p.fw / d, h = p.fh / d;
    const L = 2 * PAS, go = 4200, st = 2400 + (n % 3) * 900, P = 2 * (go + st), o = document.createElement('i'), f = document.createElement('i'), t = document.createElement('i'); o.className = 'cam'; o.style.cssText = `width:${w}px;height:${h}px;left:${(F + .5 - ox * .9 - CW / 2) * s}px;top:${(y - 7.5) * s}px`; f.className = 'camf'; t.className = 'camt'; t.style.cssText = `width:${w * (CF + 1)}px;background-image:url(${url})`; f.appendChild(t); o.appendChild(f);
    const X = a => `translate3d(${(-sd * (a - 3) * s).toFixed(2)}px,0,0)`, hold = 'steps(1,end)', k = [], fr = (at, i) => k.push({ offset: Math.min(1, at / P), transform: `translate3d(${-i * w}px,0,0)`, easing: hold });
    for (const b of [0, go + st]) { for (let i = 0; i < CF * 2; i++) fr(b + go * i / (CF * 2), i % CF); fr(b + go, CF); } fr(P, CF);
    const opt = { duration: P, iterations: Infinity, delay: -((n * 3700) % P) };
    o.anims = [o.animate([{ offset: 0, transform: X(0) }, { offset: go / P, transform: X(L) }, { offset: (go + st) / P, transform: X(L) }, { offset: (2 * go + st) / P, transform: X(0) }, { offset: 1, transform: X(0) }], opt), f.animate([{ offset: 0, transform: `scaleX(${-sd})`, easing: hold }, { offset: (go + st) / P, transform: `scaleX(${sd})`, easing: hold }, { offset: 1, transform: `scaleX(${sd})` }], opt), t.animate(k, opt)];
    return o;
  }
  /* galon horizontal, utilisé en fond répété (CSS) */
  function strip(k) { const t = TH(k), n = k === 'kab' ? 12 : k === 'souf' ? 10 : 14, z = 7, s = 6, cv = mkc(); cv.width = n * s; cv.height = z * s; const c = cv.getContext('2d'); for (let r = 0; r < z; r++) for (let i = 0; i < n; i++) { c.fillStyle = r === 0 ? t.ink : bord(k, t, 8 - r, i); c.fillRect(i * s, r * s, s, s); c.fillStyle = 'rgba(40,18,6,.16)'; c.fillRect(i * s, r * s + s - 1, s, 1); c.fillRect(i * s + s / 2 - .5, r * s, 1, s); c.fillStyle = 'rgba(255,250,235,.14)'; c.fillRect(i * s, r * s, s, 1); } return `url(${cv.toDataURL()})`; }
  self.RUG = { bord, tile, chameau, host, camel, planche, CF, CW, CH, PAS, N, STEP, BAND, E, F, sideX, unit, head, mihrab, strip, T };
  if (typeof document === 'undefined') self.onmessage = e => { const m = e.data; if (eng[m.t]) eng[m.t](m); };
})();
