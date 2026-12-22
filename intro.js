/* Racines — animations d'entrée. Chaque scène est une fonction du temps (t en secondes) dessinée sur un canevas plein écran. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, d) => cl((t - a) / d);
  const out = x => 1 - Math.pow(1 - x, 3), io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, back = x => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  const rnd = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const ramp = (cs, x) => { const n = cs.length - 1, i = Math.min(n - 1, Math.floor(cl(x) * n)); return mix(cs[i], cs[i + 1], cl(x) * n - i); };
  const AR = '"QHafs","Geeza Pro","Noto Naskh Arabic",serif', LA = 'Inter,system-ui,-apple-system,"Segoe UI",sans-serif', TI = '"Noto Sans Tifinagh","Tifinagh",' + LA;
  const RQ = 'Ruqaa,' + AR, TF = 'Tifi,' + TI;
  // le nom de chaque langue, dans sa propre écriture
  const NOM = { kab: ['ⵜⴰⵇⴱⴰⵢⵍⵉⵜ', TF, 700, 'Taqbaylit'], souf: ['السوفية', RQ, 700, 'Souf'], msa: ['العربية', RQ, 700, 'Arabe'], qur: ['القرآن', RQ, 700, 'Coran'] };
  const fit = (c, n, z, w) => { c.save(); c.font = `${n[2]} 100px ${n[1]}`; const m = c.measureText(n[0]).width / 100; c.restore(); return Math.min(z, w / m); };
  const C = { kab: '#1f5fa8', souf: '#e08a2e', msa: '#0d7d72', qur: '#1d6b47', gold: '#f2b705', red: '#d8442b', cream: '#f6f0e2' };
  function text(c, s, x, y, size, col, font = LA, w = 800, al = 1) { c.save(); c.globalAlpha *= al; c.font = `${w} ${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.direction = /[\u0600-\u06ff]/.test(s) ? 'rtl' : 'ltr'; c.fillText(s, x, y); c.restore(); }
  /* « Racines », lettre par lettre */
  function title(c, W, y, t, t0, col, size, font = '800 @ ' + LA) {
    const s = 'Racines', S = size || Math.min(W * .17, 78); c.save(); c.font = font.replace('@', S + 'px'); c.textBaseline = 'middle'; c.textAlign = 'left'; const tw = c.measureText(s).width; let x = (W - tw) / 2;
    [...s].forEach((ch, i) => { const k = seg(t, t0 + i * .035, .32); c.globalAlpha = out(k); c.fillStyle = col; c.fillText(ch, x, y + (1 - back(k)) * S * .55); x += c.measureText(ch).width; }); c.restore();
  }
  function star8(c, x, y, r, a = 0) { c.beginPath(); for (let i = 0; i < 16; i++) { const q = a + i * TAU / 16, R = i % 2 ? r * .765 : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(q) * R, y + Math.sin(q) * R); } c.closePath(); }
  const poly = (c, p, col) => { c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fillStyle = col; c.fill(); };

  /* ---------- 1. Le voyage : du Djurdjura aux dunes du Souf, à la médina, puis à la nuit du Coran ---------- */
  function palm(c, x, y, h, col) {
    c.save(); c.translate(x, y); c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = h * .055; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(h * .1, -h * .5, 0, -h); c.stroke(); c.lineWidth = h * .035;
    for (let i = 0; i < 9; i++) { const a = -Math.PI * (.04 + i * .115), L = h * .48, ex = Math.cos(a) * L, ey = Math.sin(a) * L * .7 + h * .16; c.beginPath(); c.moveTo(0, -h); c.quadraticCurveTo(ex * .55, -h + ey - h * .3, ex, -h + ey + h * .06); c.stroke(); } c.restore();
  }
  function dome(c, x, y, r, wall, line) { c.fillStyle = wall; c.strokeStyle = line; c.lineWidth = Math.max(1.5, r * .05); c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.lineTo(x + r, y + r * 1.25); c.lineTo(x - r, y + r * 1.25); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - r, y); c.lineTo(x + r, y); c.stroke(); c.fillStyle = line; c.beginPath(); c.arc(x, y + r * .72, r * .24, Math.PI, 0); c.lineTo(x + r * .24, y + r * 1.25); c.lineTo(x - r * .24, y + r * 1.25); c.fill(); }
  function voyage(c, W, H, t) {
    const e0 = seg(t, .12, 2), p = e0 - Math.sin(e0 * TAU) / TAU * .55, P = Math.max(W, H * .5), cam = p * 3 * P, g = H * .73, R = rnd(4);
    const sky = c.createLinearGradient(0, 0, 0, H * .8); sky.addColorStop(0, ramp(['#4a97de', '#8fbbdc', '#f4b970', '#f09a4a', '#c4665a', '#3a3a6b', '#071a2c'], p)); sky.addColorStop(1, ramp(['#e2f2fc', '#fdeed2', '#ffe9bd', '#ffd796', '#f8ab86', '#6a5f8c', '#1b5046'], p)); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    // étoiles
    const st = cl(p * 3 - 1.9); if (st > 0) for (let i = 0; i < 90; i++) { c.globalAlpha = st * (.35 + .65 * Math.abs(Math.sin(t * 3 + i))); c.fillStyle = '#fff'; c.beginPath(); c.arc(R() * W, R() * H * .55, .6 + R() * 1.5, 0, TAU); c.fill(); } c.globalAlpha = 1;
    // le soleil descend et devient la lune
    const sx = W * .74, sy = H * (.12 + .05 * Math.sin(p * Math.PI)), sr = W * .1, m = cl(p * 3 - 2);
    const gl = c.createRadialGradient(sx, sy, 0, sx, sy, sr * 3.4); gl.addColorStop(0, 'rgba(255,240,190,.55)'); gl.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H * .75);
    c.save(); c.beginPath(); c.arc(sx, sy, sr, 0, TAU); c.fillStyle = ramp(['#fff3c4', '#ffd35c', '#ffb14a', '#fff6d8'], p); c.fill(); if (m > 0) { c.clip(); c.fillStyle = '#0c2734'; c.beginPath(); c.arc(sx + sr * (2.1 - 1.62 * m), sy - sr * .16, sr * .92, 0, TAU); c.fill(); } c.restore();
    // nuages, puis étoile filante
    for (const [f, y, q] of [[.1, .1, 1], [.75, .2, .7], [1.5, .13, .9], [2.1, .22, .65]]) { const x = f * P - cam * .45, a = cl(1.9 - p * 3) * .75 + .1 * cl(2.6 - p * 3); if (a <= 0) continue; c.fillStyle = `rgba(255,255,255,${a})`; for (const [dx, dy, r] of [[0, 0, 20], [24, -9, 25], [52, 0, 19], [26, 6, 21]]) { c.beginPath(); c.ellipse(x + dx * q, H * y + dy * q, r * q * 1.25, r * q * .72, 0, 0, TAU); c.fill(); } }
    const sf = seg(t, 1.95, .5); if (sf > 0 && sf < 1) { const x = W * (.62 - sf * .55), y = H * (.06 + sf * .13), q = c.createLinearGradient(x, y, x + 95, y - 40); q.addColorStop(0, `rgba(255,255,255,${Math.sin(sf * Math.PI)})`); q.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = q; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 95, y - 40); c.stroke(); }
    const X = (panel, f, k) => (panel + f) * P - cam * k + (1 - k) * 0;   // k : profondeur
    // montagnes du Djurdjura
    const mount = (x, w, h, col, snow) => { if (x + w < 0 || x - w > W) return; poly(c, [[x - w, g + 4], [x, g - h], [x + w, g + 4]], col); poly(c, [[x, g - h], [x + w * .1, g - h * .62], [x - w * .06, g - h * .4], [x + w * .12, g + 4], [x + w, g + 4]], 'rgba(20,45,90,.2)'); if (snow) poly(c, [[x, g - h], [x + w * .3, g - h * .7], [x + w * .14, g - h * .74], [x + w * .04, g - h * .63], [x - w * .1, g - h * .75], [x - w * .27, g - h * .73]], '#fff'); };
    for (const [f, w, h] of [[-.05, .5, .3], [.42, .46, .36], [.9, .5, .26]]) mount(X(0, f, .8), P * w, H * h, '#86a9cf', 1);
    for (const [f, w, h] of [[.12, .42, .23], [.62, .5, .27], [1.05, .4, .15]]) mount(X(0, f, .9), P * w, H * h, '#3f6d9e', 0);
    // dunes lointaines
    const dune = (panel, a, b, h, k, col) => { const x0 = X(panel, a, k), x1 = X(panel, b, k); c.fillStyle = col; c.beginPath(); c.moveTo(x0, H); c.lineTo(x0, g + 6); c.bezierCurveTo(x0 + (x1 - x0) * .3, g + 6, x0 + (x1 - x0) * .42, g - h, x0 + (x1 - x0) * .55, g - h); c.bezierCurveTo(x0 + (x1 - x0) * .63, g - h * .5, x0 + (x1 - x0) * .75, g + 6, x1, g + 6); c.lineTo(x1, H); c.fill(); const cx = x0 + (x1 - x0) * .55; c.fillStyle = 'rgba(120,55,10,.2)'; c.beginPath(); c.moveTo(cx, g - h); c.bezierCurveTo(x0 + (x1 - x0) * .63, g - h * .5, x0 + (x1 - x0) * .75, g + 6, x1, g + 6); c.lineTo(cx - (x1 - x0) * .06, g + 6); c.quadraticCurveTo(cx + (x1 - x0) * .07, g - h * .45, cx, g - h); c.fill(); };
    dune(1, -.95, .45, H * .13, .86, '#edb463'); dune(1, -.5, .9, H * .17, .86, '#e2a04c'); dune(1, .1, 1.35, H * .12, .86, '#d18e3f');
    // oiseaux
    c.strokeStyle = 'rgba(30,45,70,.7)'; c.lineWidth = 2; c.lineCap = 'round'; if (p < .75) for (let i = 0; i < 5; i++) { const x = W * .2 + i * 25 + t * 55 - cam * .12, y = H * .43 + Math.abs(i - 2) * 12 + Math.sin(t * 2 + i) * 4, w = 4 + Math.sin(t * 13 + i) * 4; c.beginPath(); c.moveTo(x - 9, y - w); c.quadraticCurveTo(x - 3, y - 3, x, y); c.quadraticCurveTo(x + 3, y - 3, x + 9, y - w); c.stroke(); }
    // sol
    const gr = c.createLinearGradient(-cam, 0, 4 * P - cam, 0);[[0, '#5d8f4e'], [.2, '#7a9c52'], [.3, '#e3a650'], [.46, '#d9953f'], [.56, '#0f6b66'], [.72, '#0c5753'], [.82, '#0b3a34'], [1, '#0a2f2b']].forEach(([a, b]) => gr.addColorStop(a, b)); c.fillStyle = gr; c.fillRect(0, g, W, H - g);
    // rides du sable, reflets
    c.lineWidth = 2; for (let i = 0; i < 16; i++) { const x = X(1, -.1 + (i * .37) % 1.15, 1), y = g + 34 + (i % 6) * H * .022; c.strokeStyle = 'rgba(150,80,20,.22)'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 7, x + 46, y); c.stroke(); }
    for (let i = 0; i < 14; i++) { const x = X(2, -.02 + (i * .41) % .9, 1), y = g + 34 + (i % 6) * H * .021, w = 12 + (i % 4) * 9; c.fillStyle = `rgba(255,213,138,${.16 + .14 * Math.sin(t * 5 + i * 2)})`; c.fillRect(x - w / 2, y, w, 2.6); }
    for (let i = 0; i < 26; i++) { const x = X(0, -.1 + (i * .29) % 1.1, 1), y = g + 32 + (i % 5) * H * .024; c.strokeStyle = 'rgba(40,85,40,.35)'; c.beginPath(); for (const a of [-4, 0, 4]) { c.moveTo(x, y); c.lineTo(x + a, y - 9); } c.stroke(); }
    // maisons et oliviers kabyles
    const h0 = X(0, .3, 1); poly(c, [[h0 - 34, g + 14], [h0 - 34, g - 20], [h0 + 34, g - 20], [h0 + 34, g + 14]], '#f3e6cf'); poly(c, [[h0 - 42, g - 18], [h0, g - 44], [h0 + 42, g - 18]], '#c4512f'); poly(c, [[h0 - 8, g + 14], [h0 - 8, g - 8], [h0 + 8, g - 8], [h0 + 8, g + 14]], '#1f5fa8');
    for (const f of [.08, .5, .72, .86]) { const x = X(0, f, 1), s = 15 + f * 9; c.fillStyle = '#5b4a33'; c.fillRect(x - 3, g - 6, 6, 24); c.fillStyle = '#4d7a45'; for (const [a, b, q] of [[-.7, -.3, 1], [.7, -.2, .95], [0, -.95, 1.1]]) { c.beginPath(); c.arc(x + a * s, g - 14 + b * s, s * q, 0, TAU); c.fill(); } }
    // coupoles et palmiers du Souf
    dome(c, X(1, .36, 1), g - 22, 34, '#fff6e6', '#b9682a'); dome(c, X(1, .36, 1) + 62, g - 12, 27, '#ffefd6', '#b9682a'); dome(c, X(1, .36, 1) - 56, g - 8, 24, '#ffefd6', '#b9682a'); palm(c, X(1, .1, 1), g + 26, 120, '#3b6b3a'); palm(c, X(1, .68, 1), g + 22, 150, '#2f5e35'); palm(c, X(1, .8, 1), g + 30, 105, '#3b6b3a');
    // caravane
    for (let i = 0; i < 3; i++) { const u = 1.1, x = X(1, .5 + i * .16, 1) + t * 26, y = g + H * .085, st = Math.sin(t * 9 + i * 2) * 4 * u; c.save(); c.translate(x, y); c.fillStyle = c.strokeStyle = '#6b3d1b'; c.lineCap = 'round'; c.lineWidth = 3 * u; c.beginPath(); for (const [a, b] of [[-10, st], [-6, -st], [8, -st], [12, st]]) { c.moveTo(a * u, -16 * u); c.lineTo(a * u + b, 0); } c.stroke(); c.beginPath(); c.ellipse(0, -21 * u, 15 * u, 7 * u, 0, 0, TAU); c.ellipse(-1 * u, -28 * u, 7.5 * u, 7.5 * u, 0, 0, TAU); c.fill(); c.lineWidth = 5 * u; c.beginPath(); c.moveTo(12 * u, -21 * u); c.quadraticCurveTo(23 * u, -19 * u, 22 * u, -36 * u); c.stroke(); c.beginPath(); c.ellipse(26 * u, -37 * u, 6 * u, 3 * u, .15, 0, TAU); c.fill(); c.fillStyle = ['#d8442b', '#1f5fa8', '#0d7d72'][i]; c.beginPath(); c.moveTo(-10 * u, -30 * u); c.quadraticCurveTo(-1 * u, -40 * u, 7 * u, -30 * u); c.lineTo(9 * u, -18 * u); c.lineTo(-11 * u, -18 * u); c.fill(); c.fillStyle = C.gold; c.fillRect(-11 * u, -21 * u, 20 * u, 2.4 * u); c.restore(); }
    // médina
    { const dx = X(2, .22, 1); c.fillStyle = '#e9d5a4'; c.fillRect(dx - 40, g - 118, 80, 60); c.fillStyle = '#17998c'; c.beginPath(); c.moveTo(dx - 38, g - 116); c.bezierCurveTo(dx - 50, g - 160, dx - 12, g - 168, dx, g - 190); c.bezierCurveTo(dx + 12, g - 168, dx + 50, g - 160, dx + 38, g - 116); c.fill(); c.fillStyle = '#d9b44a'; c.fillRect(dx - 1.5, g - 208, 3, 20); c.beginPath(); c.arc(dx, g - 210, 5, 0, TAU); c.fill(); }
    const arch = (x, w, h, col, hole) => { c.fillStyle = col; c.fillRect(x - w / 2, g + 16 - h, w, h); c.fillStyle = hole; c.beginPath(); c.moveTo(x - w * .28, g + 16); c.lineTo(x - w * .28, g + 16 - h * .5); c.quadraticCurveTo(x - w * .26, g + 16 - h * .74, x, g + 16 - h * .86); c.quadraticCurveTo(x + w * .26, g + 16 - h * .74, x + w * .28, g + 16 - h * .5); c.lineTo(x + w * .28, g + 16); c.fill(); };
    for (let i = 0; i < 6; i++) arch(X(2, -.02 + i * .15, 1), P * .15 + 1, 92 + (i % 2) * 20, i % 2 ? '#0f8278' : '#0c6e66', '#ffd58a');
    const mx = X(2, .5, 1); c.fillStyle = '#e9d5a4'; c.fillRect(mx - 21, g - 185, 42, 201); c.fillStyle = '#0d6b62'; for (let j = 0; j < 4; j++) { star8(c, mx, g - 160 + j * 36, 11); c.fill(); } c.fillStyle = '#e9d5a4'; c.fillRect(mx - 27, g - 197, 54, 13); c.fillRect(mx - 11, g - 226, 22, 30); c.fillStyle = '#d9b44a'; c.beginPath(); c.arc(mx, g - 227, 12, Math.PI, 0); c.fill(); c.fillRect(mx - 1.5, g - 252, 3, 16);
    // le livre ouvert
    const bx = X(3, .5, 1) - (P - W) / 2 + (P - W) * 0, k = out(seg(t, 1.6, .5)), by = g + H * .055, bw = Math.min(W * .3, 150);
    if (k > 0) { const lg = c.createRadialGradient(bx, by - 10, 0, bx, by - 10, bw * 2.6); lg.addColorStop(0, `rgba(255,224,140,${.6 * k})`); lg.addColorStop(1, 'rgba(255,224,140,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H); }
    for (const s of [-1, 1]) { c.fillStyle = '#c9a227'; c.beginPath(); c.moveTo(bx, by + 24); c.quadraticCurveTo(bx + s * bw * .5, by - 2, bx + s * bw * 1.04, by + 14); c.lineTo(bx + s * bw * 1.04, by - 40); c.quadraticCurveTo(bx + s * bw * .5, by - 58, bx, by - 30); c.fill(); c.fillStyle = '#fbf3da'; c.beginPath(); c.moveTo(bx, by + 16); c.quadraticCurveTo(bx + s * bw * .5, by - 10, bx + s * bw, by + 5); c.lineTo(bx + s * bw, by - 47); c.quadraticCurveTo(bx + s * bw * .5, by - 65, bx, by - 37); c.fill(); c.strokeStyle = 'rgba(29,75,58,.5)'; c.lineWidth = 2; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(bx + s * bw * .13, by - 27 + j * 10.5); c.quadraticCurveTo(bx + s * bw * .5, by - 49 + j * 10.5, bx + s * bw * .88, by - 38 + j * 10.5); c.stroke(); } }
    // salutations, une par pays traversé
    ['kab', 'souf', 'msa', 'qur'].forEach((q, i) => { const n = NOM[q], d = Math.abs(p * 3 - i), a = i === 3 ? cl((p * 3 - 2.55) * 4) * (1 - seg(t, 2.35, .2)) : cl(1.7 - d * 3.4) * (i ? 1 : cl(t * 5)); if (a <= 0) return;
      const x = W / 2 + (i - p * 3) * P * .22, z = fit(c, n, i ? 92 : 58, W * .84); c.save(); c.shadowColor = 'rgba(20,20,50,.45)'; c.shadowBlur = 14; text(c, n[0], x, H * .3, z, '#fff', n[1], n[2], a); c.restore(); });
    // des étincelles montent du livre
    if (k > 0) for (let i = 0; i < 34; i++) { const u = (t * .55 + i * .137) % 1, x = bx + Math.sin(i * 2.4) * bw * (.3 + u * .75) + Math.sin(t * 3 + i) * 6, y = by - 45 - u * H * .3; c.globalAlpha = k * Math.sin(u * Math.PI) * .9; c.fillStyle = i % 3 ? '#ffe9a8' : '#fff'; c.beginPath(); c.arc(x, y, 1.1 + (i % 3) * .7, 0, TAU); c.fill(); } c.globalAlpha = 1;
    // premier plan : collines sombres qui défilent plus vite
    c.fillStyle = ramp(['#3d6b3a', '#8a7a3a', '#b8752c', '#8a4f2a', '#0a4a46', '#072f2c', '#06241f'], p); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) { const q = (x + cam * 1.25) / P; c.lineTo(x, H * .9 - Math.sin(q * 5.1) * H * .02 - Math.sin(q * 2.3 + 1) * H * .03); } c.lineTo(W, H); c.fill();
    title(c, W, H * .33, t, 2.5, '#fff');
  }

  /* ---------- 2. Poussière d'étoiles : quatre saluts en particules se rejoignent en « Racines » ---------- */
  const PT = {};
  function sample(W, H, s, font, size, x, y, n, seed) {
    const o = document.createElement('canvas'), w = o.width = Math.ceil(W), h = o.height = Math.ceil(size * 2.2), c = o.getContext('2d', { willReadFrequently: true }); text(c, s, x, h / 2, size, '#000', font, font === LA ? 800 : 700);
    const d = c.getImageData(0, 0, w, h).data, L = []; for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) if (d[(j * w + i) * 4 + 3] > 120) L.push([i, j - h / 2 + y]);
    const R = rnd(seed); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return Array.from({ length: n }, (_, i) => L.length ? L[i % L.length] : [x, y]);
  }
  function stars(c, W, H, t) {
    const key = W + 'x' + H + (document.fonts && document.fonts.check('700 20px Ruqaa', NOM.msa[0]) + document.fonts.check('20px Tifi', NOM.kab[0])); if (PT.k !== key) {
      const n = 760, Q = [['kab', .5, .2], ['souf', .33, .35], ['msa', .66, .62], ['qur', .4, .77]]; PT.k = key; PT.p = [];
      const T = sample(W, H, 'Racines', LA, Math.min(W * .2, 96), W / 2, H * .48, n * 4, 9), R = rnd(5), cols = ['#5db1ff', '#ffb454', '#38d6c4', '#ffe08a'];
      Q.forEach(([k, x, y], q) => sample(W, H, NOM[k][0], NOM[k][1], fit(c, NOM[k], k === 'kab' ? 54 : 84, W * (k === 'kab' ? .84 : .56)), W * x, H * y, n, q + 1).forEach((a, i) => { const b = T[i * 4 + q], an = R() * TAU, r = Math.max(W, H) * (.35 + R() * .5); PT.p.push({ a, b, s: [W / 2 + Math.cos(an) * r, H / 2 + Math.sin(an) * r], c: cols[q], d: R() * .16, v: R(), z: .8 + R() * 1.1 }); }));
    }
    const bg = c.createRadialGradient(W / 2, H * .48, 0, W / 2, H * .48, H * .75); bg.addColorStop(0, '#16305a'); bg.addColorStop(1, '#050b1a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    for (const q of PT.p) {
      const k1 = out(seg(t, q.d * .6, .5)), k2 = io(seg(t, .82 + q.d, .62)); let x = q.s[0] + (q.a[0] - q.s[0]) * k1, y = q.s[1] + (q.a[1] - q.s[1]) * k1;
      if (k2 > 0) { const w = Math.sin(k2 * Math.PI) * 70 * (q.v - .5) * 2, dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], L = Math.hypot(dx, dy) || 1; x = q.a[0] + dx * k2 - dy / L * w; y = q.a[1] + dy * k2 + dx / L * w; }
      c.globalAlpha = .35 + .65 * k1; c.fillStyle = k2 > .6 ? mix(q.c, '#ffffff', (k2 - .6) * 1.3) : q.c; const r = q.z * (1 + Math.sin(k2 * Math.PI) * .6); c.fillRect(x - r / 2, y - r / 2, r * 1.5, r * 1.5);
    }
    const fl = Math.sin(seg(t, 1.45, .5) * Math.PI); if (fl > 0) { const g = c.createRadialGradient(W / 2, H * .48, 0, W / 2, H * .48, W * .7); g.addColorStop(0, `rgba(150,200,255,${.35 * fl})`); g.addColorStop(1, 'rgba(150,200,255,0)'); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(0, 0, W, H); }
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  }

  /* ---------- 3. Zellige : la mosaïque se pose depuis le centre, un quart par langue ---------- */
  function zellige(c, W, H, t) {
    c.fillStyle = '#10201f'; c.fillRect(0, 0, W, H); const s = Math.max(58, Math.min(W, H) / 5.4), cx = W / 2, cy = H / 2, mr = Math.hypot(W, H) / 2, R = rnd(8);
    const PAL = [['#1f5fa8', '#f2b705', '#d8442b', '#f6f0e2'], ['#d9772b', '#f6dfb4', '#2e6b3f', '#fff8ec'], ['#0d7d72', '#d9b44a', '#0a4f49', '#eaf6f2'], ['#1d6b47', '#e8c95a', '#123a2b', '#f4e7c3']];
    const nx = Math.ceil(W / s / 2) + 1, ny = Math.ceil(H / s / 2) + 1;
    for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) for (const half of [0, 1]) {
      const x = cx + (i + half / 2) * s, y = cy + (j + half / 2) * s, d = Math.hypot(x - cx, y - cy) / mr, u = R(), k = seg(t, .05 + d * .8 + u * .08, .34); if (k <= 0) continue; const e = back(k), pal = PAL[(x < cx ? 0 : 1) + (y < cy ? 0 : 2)];
      const wave = Math.max(0, 1 - Math.abs(t - 1.05 - d * .55) * 7);
      c.save(); c.translate(x, y); c.rotate((1 - out(k)) * (half ? -1.6 : 1.6)); c.scale(e, e);
      if (!half) { star8(c, 0, 0, s * .49, TAU / 16); c.fillStyle = mix(pal[0], '#ffffff', wave * .55); c.fill(); star8(c, 0, 0, s * .33, TAU / 16); c.fillStyle = pal[3]; c.fill(); star8(c, 0, 0, s * .25, TAU / 16); c.fillStyle = mix(pal[1], '#ffffff', wave * .5); c.fill(); star8(c, 0, 0, s * .12, 0); c.fillStyle = pal[2]; c.fill(); }
      else { c.fillStyle = mix(pal[2], '#ffffff', wave * .4); c.beginPath(); for (let q = 0; q < 4; q++) { const a = q * Math.PI / 2; for (const [r, b] of [[.3, -.16], [.4, 0], [.3, .16], [.15, .785]]) c.lineTo(Math.cos(a + b * 1) * s * r, Math.sin(a + b) * s * r); } c.closePath(); c.fill(); c.fillStyle = pal[3]; c.beginPath(); c.arc(0, 0, s * .05, 0, TAU); c.fill(); }
      c.restore();
    }
    const m = back(seg(t, 1.05, .4)); if (m > 0) { const r = Math.min(W * .43, 210); c.save(); c.translate(cx, cy); c.scale(m, m); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; star8(c, 0, 0, r, TAU / 16); c.fillStyle = '#d9b44a'; c.fill(); c.shadowBlur = 0; star8(c, 0, 0, r * .94, TAU / 16); c.fillStyle = '#fffaf0'; c.fill(); c.restore(); title(c, W, cy, t, 1.2, '#10302d', Math.min(W * .145, 68)); }
  }

  /* ---------- 4. Tapis berbère : tissé rang par rang, une bande par langue ---------- */
  let TP = null;
  // ⵣ (yaz), la lettre des Imazighen, en points de tapis
  const YAZ = ['X...X...X', 'X...X...X', 'X...X...X', 'XX..X..XX', '.XX.X.XX.', '..XXXXX..', '....X....', '..XXXXX..', '.XX.X.XX.', 'XX..X..XX', 'X...X...X', 'X...X...X', 'X...X...X'];
  const yaz = (x, y) => !!YAZ[y + 6] && YAZ[y + 6][x + 4] === 'X';
  const SHAHADA = ['لَا إِلَٰهَ إِلَّا ٱللَّهُ', 'مُحَمَّدٌ رَسُولُ ٱللَّهِ'];
  /* la shahada brodée au fil d'or : une seule taille pour les deux lignes, centrée dans la bande [y0, y1] */
  function shahada(c, x0, x1, y0, y1, d) {
    const w = x1 - x0, h = y1 - y0, o = document.createElement('canvas'); o.width = Math.ceil(w * d); o.height = Math.ceil(h * d); const q = o.getContext('2d'); q.scale(d, d); q.direction = 'rtl'; q.textAlign = 'center'; q.textBaseline = 'alphabetic';
    const F = z => { q.font = `700 ${z}px Ruqaa,${AR}`; }; F(100); const m = SHAHADA.map(s => q.measureText(s)), tall = m.map(k => k.actualBoundingBoxAscent + k.actualBoundingBoxDescent), gap = 14;
    const z = Math.min(w * .94 / Math.max(...m.map(k => k.actualBoundingBoxLeft + k.actualBoundingBoxRight)), h * .94 / (tall[0] + tall[1] + gap)), k = z; F(100 * z);
    let y = (h - (tall[0] + tall[1] + gap) * k) / 2; const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffeeb0'); g.addColorStop(1, '#f0c84a'); q.fillStyle = g;
    SHAHADA.forEach((s, i) => { q.fillText(s, w / 2, y + m[i].actualBoundingBoxAscent * k); y += (tall[i] + gap) * k; });
    q.globalCompositeOperation = 'source-atop'; q.strokeStyle = 'rgba(120,70,0,.16)'; q.lineWidth = .7; for (let a = -h; a < w; a += 2.4) { q.beginPath(); q.moveTo(a, h); q.lineTo(a + h, 0); q.stroke(); }   // fil torsadé
    c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 2 * d; c.shadowOffsetY = d; c.drawImage(o, x0, y0, w, h); c.restore();
  }
  function carpet(W, H, d) {
    const N = 45, s = W / N, M = Math.ceil(H / s) + 1, mid = Math.floor(M / 2), hb = 6, f = N >> 1, o = document.createElement('canvas'); o.width = Math.ceil(W * d); o.height = Math.ceil(M * s * d); const c = o.getContext('2d'); c.scale(d, d);
    const pal = [['#1b4f8c', C.gold, C.red, C.cream], ['#c0602a', '#f6dfb4', '#3f7d3c', '#fff1d6'], ['#0b645c', '#e3bd53', '#083f3a', '#e9f5f1'], ['#1a5a3e', '#f0d777', '#0f3324', '#f4e7c3']];
    const t1 = mid - hb, b0 = mid + hb + 1, B = [[0, t1 >> 1], [t1 >> 1, t1], [b0, b0 + Math.round((M - b0) * .42)], [b0 + Math.round((M - b0) * .42), M]];
    for (let r = 0; r < M; r++) { const band = B.findIndex(([a, b]) => r >= a && r < b), p = pal[Math.max(0, band)], [a0, a1] = B[Math.max(0, band)], L = a1 - a0, y = r - a0;
      for (let i = 0; i < N; i++) { const e = Math.min(i, N - 1 - i), m = ((i - f) % 14 + 21) % 14 - 7, au = Math.abs(m), q = y - (L - 1) / 2, aq = Math.abs(q), h = L / 2 - 3; let col;
        if (band < 0) { const z = Math.abs(r - mid); col = z === hb ? C.gold : z === hb - 1 ? C.red : '#fbf4e4'; }
        else if (e < 1) col = C.cream; else if (e < 4) col = (r + e) % 4 < 2 ? C.red : C.gold;
        else if (y === 0 || y === L - 1) col = p[3]; else if (y === 1 || y === L - 2) col = i % 2 ? p[1] : p[2];
        else if (band === 0) { const v = Math.round(q - .1), mm = m === -7 ? 7 : m, z = Math.abs(Math.abs(mm) - 7) + Math.abs(v); col = yaz(mm, v) ? '#ffd23f' : z < 1 ? p[3] : z < 2 ? C.red : p[0]; }   // yaz
        else if (band === 1) col = aq > h - 2 ? (q > 0 ? p[1] : p[0]) : au < 1 && q > -2 ? '#7a3f1c' : q < 1 && au <= 5 && Math.abs(q + 3 - Math.abs(au - 2.5) * .9) < 1.6 ? p[2] : au === 2 && Math.abs(q - 1.5) < 1 ? '#f0c27a' : p[0];
        else if (band === 2) { const w = Math.min(Math.max(au, aq), (au + aq) * .72) * 5 / Math.min(5, (L - 5) / 2 * .72 + .4); col = w < 1.2 ? p[2] : w < 2.4 ? p[3] : w < 4.1 ? p[1] : w < 5 ? p[3] : p[0]; }
        else col = p[0];
        c.fillStyle = (i + r) % 2 ? mix(col, '#000000', .1) : col; c.fillRect(i * s, r * s, s + .6, s + .6); c.fillStyle = 'rgba(255,255,255,.09)'; c.fillRect(i * s, r * s, s, s * .28); } }
    const [a0, a1] = B[3], vis = Math.min(a1, H / s); shahada(c, 5 * s, W - 5 * s, (a0 + 2.6) * s, (vis - 2.6) * s, d);
    return { o, s, M, mid };
  }
  function tapis(c, W, H, t) {
    const d = Math.min(2, devicePixelRatio || 1), key = W + 'x' + H + document.fonts.check('700 20px Ruqaa', SHAHADA[0]); if (!TP || TP.k !== key) TP = Object.assign(carpet(W, H, d), { k: key }); const { o, s, M, mid } = TP;
    c.fillStyle = '#3a1410'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,220,170,.13)'; c.lineWidth = 1; for (let x = s / 2; x < W; x += s) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }   // fils de chaîne
    const e = seg(t, .02, 1.3), n = (e - Math.sin(e * TAU) / TAU * .5) * (M + 4), rows = [];
    for (let r = M - 1; r >= 0; r--) { const a = cl((n - (M - 1 - r)) / 4); if (a <= 0) break; if (a < 1) rows.push([r, a]); const w = W * a, x = r % 2 ? W - w : 0; c.drawImage(o, x * d, r * s * d, Math.max(1, w * d), s * d, x, r * s, w, s + .5); }
    for (const [r, a] of rows) { const x = r % 2 ? W * (1 - a) : W * a, g = c.createRadialGradient(x, r * s, 0, x, r * s, 60); g.addColorStop(0, 'rgba(255,240,190,.45)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(x - 60, r * s - 60, 120, 120); }
    title(c, W, (mid + 1.15) * s, t, 1.1, '#8c2417', Math.min(s * 8.6, 96), '700 @ AlmendraB,Georgia,serif');
  }

  function yazV(c, x, y, r, col) { c.save(); c.strokeStyle = col; c.lineWidth = r * .24; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - r); c.lineTo(x, y + r); for (const e of [-1, 1]) { c.moveTo(x - r * .8, y + e * r); c.bezierCurveTo(x - r * .8, y + e * r * .05, x + r * .8, y + e * r * .05, x + r * .8, y + e * r); } c.stroke(); c.restore(); }
  /* ---------- 5. Quatre langues : une couleur par langue, plein écran, au rythme d'un battement ---------- */
  function saluts(c, W, H, t, E) {
    const S = [['kab', '#1f5fa8', '#ffffff'], ['souf', '#e08a2e', '#3a1c06'], ['msa', '#0d7d72', '#ffffff'], ['qur', '#123d2c', '#f0d777']].map(([k, a, b]) => [NOM[k][0], NOM[k][1], a, b, k, NOM[k][3]]), D = .37, mr = Math.hypot(W, H);
    c.fillStyle = S[0][2]; c.fillRect(0, 0, W, H); const from = [[.5, .5], [1, .8], [0, .75], [.5, 1.05], [.5, .5]];
    const scene = i => { const q = S[i], k = seg(t, i * D + (i ? .06 : 0), .28), nx = seg(t, (i + 1) * D, .3), y = H * .5 - nx * 50, e = back(k), z = fit(c, NOM[q[4]], 130, W * (i ? .7 : .84)), dy = i ? z * .8 : 62;
      c.save(); c.globalAlpha = .1; c.fillStyle = q[3]; for (let j = 0; j < 7; j++) { const a = j * TAU / 7 + t * .5; if (i === 0) yazV(c, W / 2 + Math.cos(a) * W * .6, y + Math.sin(a) * W * .75, 34, q[3]); else if (i === 1) { c.beginPath(); c.arc(W / 2 + Math.cos(a) * W * .6, y + Math.sin(a) * W * .75, 34, Math.PI, 0); c.fill(); } else { star8(c, W / 2 + Math.cos(a) * W * .6, y + Math.sin(a) * W * .75, i === 2 ? 40 : 20, a); c.fill(); } } c.restore();
      if (E && E[q[4]] && E[q[4]].complete) { const r = 34 * e; c.save(); c.globalAlpha = cl(k * 2); c.beginPath(); c.arc(W / 2, y - dy - 26, r + 3, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(W / 2, y - dy - 26, Math.max(.1, r), 0, TAU); c.clip(); if (i === 0) { c.fillStyle = '#fff'; c.fillRect(W / 2 - r, y - dy - 26 - r, r * 2, r * 2); yazV(c, W / 2, y - dy - 26, r * .56, '#d8442b'); } else try { c.drawImage(E[q[4]], W / 2 - r, y - dy - 26 - r, r * 2, r * 2); } catch (x) { } c.restore(); }
      c.save(); c.translate(W / 2, y); c.scale(.6 + .4 * e, .6 + .4 * e); text(c, q[0], 0, 0, z, q[3], q[1], 700, cl(k * 2)); c.restore(); text(c, q[5], W / 2, y + dy + 14 + (1 - out(k)) * 20, 19, q[3], LA, 600, .8 * k); };
    scene(0);
    for (let i = 1; i <= 4; i++) { const k = io(seg(t, i * D - .04, .4)); if (k <= 0) break; c.save(); c.beginPath(); c.arc(W * from[i][0], H * from[i][1], Math.max(.1, k * mr * 1.02), 0, TAU); c.clip(); c.fillStyle = i < 4 ? S[i][2] : '#fffaf0'; c.fillRect(0, 0, W, H); if (i < 4) scene(i); else { const cs = [C.kab, C.souf, C.msa, C.gold]; cs.forEach((col, j) => { const e = back(seg(t, 1.72 + j * .05, .3)), w = Math.min(W * .15, 66); c.fillStyle = col; c.beginPath(); c.roundRect ? c.roundRect(W / 2 + (j - 1.5) * (w + 8) - w * e / 2, H * .5 + 52, Math.max(.1, w * e), 9, 5) : c.rect(W / 2 + (j - 1.5) * (w + 8) - w * e / 2, H * .5 + 52, w * e, 9); c.fill(); }); title(c, W, H * .5, t, 1.55, '#1b2a3a', Math.min(W * .2, 96)); } c.restore(); }
  }

  const SC = { voyage: [voyage, 3.35], etoiles: [stars, 2.1], zellige: [zellige, 2.05], tapis: [tapis, 2.0], saluts: [saluts, 2.3] };
  const LIST = [['hasard', 'Au hasard', 'Une différente à chaque ouverture'], ['voyage', 'Le voyage', 'Du Djurdjura aux dunes du Souf, à la médina, puis à la nuit étoilée'], ['etoiles', 'Poussière d’étoiles', 'Les quatre langues en étoiles se rejoignent en « Racines »'], ['zellige', 'Zellige', 'Une mosaïque se pose, un quart par langue'], ['tapis', 'Tapis berbère', 'Il se tisse rang par rang : yaz, palmiers du Souf, étoiles, shahada'], ['saluts', 'Quatre langues', 'Une couleur et un nom par langue, plein écran'], ['arbre', 'L’arbre', 'L’ancienne animation, hors tirage au hasard'], ['non', 'Aucune', 'L’appli s’ouvre directement']];
  function setup(cv) { const W = innerWidth, H = innerHeight, d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, W, H]; }
  function icons(EMB) { const E = {}; for (const k in EMB) { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(EMB[k].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" ')); E[k] = im; } return E; }
  function play(kind, EMB) {
    const old = document.getElementById('intro'); if (old) old.remove(); const [fn, D] = SC[kind], el = document.createElement('div'); el.id = 'intro'; el.className = 'cv'; const cv = document.createElement('canvas'); el.appendChild(cv); document.body.appendChild(el);
    const [c, W, H] = setup(cv), E = icons(EMB); let t0 = 0, dead = false, bye = false; const end = () => { if (bye) return; bye = true; el.classList.add('out'); setTimeout(() => { dead = true; el.remove(); }, 380); };
    el.addEventListener('click', end); fn(c, W, H, 0, E);
    const tick = n => { if (dead) return; if (!t0) t0 = n; const t = (n - t0) / 1000; c.clearRect(0, 0, W, H); try { fn(c, W, H, t, E); } catch (e) { console.error(e); end(); return; } if (t > D) end(); requestAnimationFrame(tick); };
    const go = () => { if (!t0) requestAnimationFrame(tick); }; let started = false; const once = () => { if (!started) { started = true; go(); } };
    try { Promise.all([['700 40px Ruqaa', SHAHADA[0]], ['40px Tifi', NOM.kab[0]], ['700 40px AlmendraB', 'Racines']].map(a => document.fonts.load(...a))).then(once, once); } catch (e) { once(); } setTimeout(once, 700); setTimeout(end, D * 1000 + 1500);   // filet de sécurité
  }
  window.INTRO = { list: LIST, play, has: k => !!SC[k], kinds: Object.keys(SC), frame: (kind, t, EMB, E) => { let cv = document.getElementById('fr'); if (!cv) { cv = document.createElement('canvas'); cv.id = 'fr'; cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:99999'; document.body.appendChild(cv); } const [c, W, H] = setup(cv); SC[kind][0](c, W, H, t, E); }, icons };
})();
