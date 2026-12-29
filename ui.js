/* Racines — interface : écrans, séances d'exercices, jeux, situations, guides */
'use strict';
{
const IC = {
  speak: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  slow: '<path d="M3 15c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M19 13h2.5M6 15l-1 3M16 15l1 3M11 8V6"/>',
  check: '<path d="M5 12.5 10 17 19 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>', flame: '<path d="M12 22c4.4 0 7-2.9 7-6.6 0-3.8-3-6.2-4.6-9.4-.6 2-1.6 3.3-3 4C11 7 9.6 4.6 9.4 2 6.3 5 5 9.3 5 15.4 5 19.1 7.6 22 12 22z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', guide: '<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2z"/><path d="M8 8h6M8 12h4"/>',
  play: '<path d="M7 4v16l13-8z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  cards: '<rect x="3" y="5" width="8" height="14" rx="2"/><rect x="13" y="5" width="8" height="14" rx="2"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  scale: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>', chev: '<path d="m9 6 6 6-6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  abc: '<path d="M4 18 8 6l4 12M5.5 14h5M15 6v12h3a3 3 0 0 0 0-6h-3m0 0h2.5a3 3 0 0 0 0-6H15"/>', gram: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>', ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 10a2 2 0 0 1 4 0"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 14v4M8 20h8"/>', sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200 19 19M19 5l-1.800 1.800M6.800 17.200 5 19"/>', moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  repeat: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4.5h4.5"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',
  stop: '<rect x="6" y="6" width="12" height="12"/>',
  book: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
};
const I = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const BADGE_IC = { story: 'book', gram: 'gram', plume: 'abc', first: 'star', perfect: 'check', combo10: 'flame', streak3: 'flame', streak7: 'flame', streak30: 'crown', w50: 'book', w150: 'book', w300: 'trophy', tri: 'chat', dialog: 'chat', eclair: 'bolt', alpha: 'abc', night: 'moon' };

/* ---------- Emblèmes et frises ---------- */
const EMB = {
  qur: `<svg viewBox="0 0 56 56"><rect width="56" height="56" fill="#1d4b3a"/><path transform="translate(5 5) scale(.046)" fill="#f5dc8a" fill-rule="evenodd" d="${window.SHPATH || ''}"/></svg>`,
  kab: `<svg viewBox="0 0 56 56"><rect width="56" height="56" fill="#1f5fa8"/><path d="M28 11v34M15 11c0 20.5 26 20.5 26 0M15 45c0-20.5 26-20.5 26 0" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`,
  souf: `<svg viewBox="0 0 56 56"><rect width="56" height="56" fill="#f6dfb4"/><circle cx="42" cy="14" r="6" fill="#f2b705"/><path d="M0 44c10-8 22-8 30-3s18 5 26-2v17H0z" fill="#d99a4e"/><path d="M8 44a12 12 0 0 1 24 0z" fill="#fff8ec" stroke="#b85c1c" stroke-width="2"/><rect x="8" y="43" width="24" height="9" fill="#fff8ec" stroke="#b85c1c" stroke-width="2"/><path d="M44 52V30" stroke="#6b4423" stroke-width="2.5"/><path d="M44 30c-6-4-11-2-13 1M44 30c6-4 11-2 13 1M44 30c-3-6-8-8-11-7M44 30c3-6 8-8 11-7" stroke="#2e6b3f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  msa: `<svg viewBox="0 0 56 56"><rect width="56" height="56" fill="#0d6b62"/><g transform="translate(28 28)"><rect x="-15" y="-15" width="30" height="30" fill="#d9b44a"/><rect x="-15" y="-15" width="30" height="30" fill="#d9b44a" transform="rotate(45)"/><circle r="9" fill="#0d6b62"/><circle r="4" fill="#d9b44a"/></g></svg>`
};
/* ---------- Petits outils d'interface ---------- */
const L = () => LANGS[ST.lang];
const D = () => DB[ST.lang];
function toast(html, ms = 2600) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
let _ta = 0;
function toastAudio() { const t = Date.now(); if (t - _ta < 4000) return; _ta = t; toast(navigator.onLine === false ? 'Pas de connexion : la récitation de cette sourate se lit en ligne' : 'Cette récitation n’a pas pu être chargée', 3200); }
window.toastAudio = toastAudio;
function playA(fail) { curAudio.play().catch(e => { if (!e || e.name !== 'AbortError') fail && fail(); }); }
/* Garde l'écran allumé (récitation, écoute mains libres, lecture en boucle) */
let WL = null, WLon = false;
async function wake(on) { WLon = on; try { if (on && !WL && navigator.wakeLock && !document.hidden) { WL = await navigator.wakeLock.request('screen'); WL.addEventListener('release', () => { WL = null; }); if (!WLon) wake(false); } else if (!on && WL) { const w = WL; WL = null; await w.release(); } } catch (e) { WL = null; } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && WLon) wake(true); });
function badgeToasts(list) { list.forEach((b, i) => setTimeout(() => toast(`${I(BADGE_IC[b[0]] || 'star')} Badge débloqué : <b>${esc(b[1])}</b>`, 3200), 400 + i * 1400)); }
function openSheet(html, bind) {
  const s = $('#sheet'), old = $('#sheet-in'), fresh = old.cloneNode(false); old.replaceWith(fresh); $('#sheet-in').innerHTML = `<button class="close" data-close aria-label="Fermer">${I('x')}</button><div class="grab"></div>` + html; s.hidden = false;
  s.querySelector('.pane').scrollTop = 0; bind && bind($('#sheet-in'));
}
function closeSheet() { try { if (typeof qStop === 'function' && QSEQ !== undefined) qStop(); } catch (e) { } $('#sheet').hidden = true; }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet' || e.target.closest('[data-close]')) closeSheet(); });
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const W = c.width = innerWidth * devicePixelRatio, H = c.height = innerHeight * devicePixelRatio, x = c.getContext('2d');
  const cols = [getComputedStyle(document.documentElement).getPropertyValue('--p').trim() || '#8a211c', '#dd9f33', '#24457a', '#23704c'];
  const ps = Array.from({ length: 90 }, () => ({ x: W / 2, y: H * .35, vx: (Math.random() - .5) * 22 * devicePixelRatio, vy: (-Math.random() * 18 - 6) * devicePixelRatio, r: (4 + Math.random() * 5) * devicePixelRatio, c: pick(cols), a: Math.random() * 6 }));
  let f = 0; const tick = () => { x.clearRect(0, 0, W, H); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .7 * devicePixelRatio; p.a += .2; x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); }); if (++f < 90) requestAnimationFrame(tick); else c.remove(); };
  tick();
}
const ctxBtn = (it, cls = '') => `<button class="spk ctxb ${cls}" data-ctxit="${esc(it.id)}" data-lang="${it.lang}" aria-label="Écouter dans une phrase">${I('ear')}</button>`;
const spkBtn = (it, cls = '', slow = false) => !canHear(it) && !slow && ctxAudio(it) ? ctxBtn(it, cls) : canHear(it) ? `<button class="spk ${cls} ${slow ? 'slow' : ''}" data-hear="${esc(it.id)}" data-lang="${it.lang}" ${slow ? 'data-slow="1"' : ''} aria-label="${slow ? 'Écouter lentement' : 'Écouter'}">${I(slow ? 'slow' : 'speak')}</button>` : '';
/* le bouton bat tant que le son joue : on voit que l'appli l'a bien lancé */
const quiet = () => $$('.playing').forEach(x => x.classList.remove('playing'));
let _sq = 0;
function sounding(b) { quiet(); b.classList.add('playing'); const my = ++_sq, a = curAudio; if (a) { const end = () => { if (my === _sq) quiet(); a.removeEventListener('ended', end); }; a.addEventListener('ended', end); } setTimeout(() => { if (my === _sq) quiet(); }, 12000); }
document.addEventListener('sonfini', quiet);
let _sf = 0;
function soundFail(why) { quiet(); const t = Date.now(); if (t - _sf < 5000) return; _sf = t; toast(why === 'voix' ? 'La voix arabe de ton téléphone ne répond pas. Vérifie le bouton silencieux et le volume.' : navigator.onLine === false ? 'Ce son n’est pas encore téléchargé. Il sera là à la prochaine connexion.' : `Le son n’a pas pu se lancer (${esc((why && (why.name || why.message)) || 'inconnu')}${why && why.code ? ' ' + why.code : ''}).`, 5200); }
window.soundFail = soundFail; window.toastAudio = toastAudio;   // appelé par le lecteur (core.js)
let TMP = {}; // items temporaires (dialogues) adressables par data-hear
function findIt(id, lang) { return TMP[id] || XT[id] || itemById(id, lang); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-hear]'); if (!b) return;
  const it = findIt(b.dataset.hear, b.dataset.lang); if (!it) return; if (hear(it, !!b.dataset.slow)) sounding(b); else soundFail('voix');
});
document.addEventListener('click', e => { const b = e.target.closest('[data-ctxit]'); if (!b) return; const it = findIt(b.dataset.ctxit, b.dataset.lang); const a = it && ctxAudio(it); if (a) { hearCtx(a); sounding(b); } });
document.addEventListener('change', e => {
  const i = e.target.closest('input[data-up]'); if (!i || !i.files[0]) return;
  const it = findIt(i.dataset.up, i.dataset.lang); if (!it) return;
  audioPut(akey(it), i.files[0], () => { toast(`${I('check')} Audio ajouté`); if (i.dataset.rer === 'unit') unitGuide(DB[it.lang].units.find(u => u.id === it.u) || null); render(); });
});
const upBtn = (it, rer = '') => `<label class="mini">${I('upload')}${AU[akey(it)] ? 'Remplacer' : 'Mon audio'}<input type="file" accept="audio/*" data-up="${esc(it.id)}" data-lang="${it.lang}" data-rer="${rer}" hidden></label>`;
const extLinks = it => {
  if (it.lang !== 'kab' || it.letter) return '';
  const q = encodeURIComponent(String(it.t).split(' / ')[0].replace(/[?!.…«»]/g, '').trim());
  return `${!it.sent ? `<a class="mini" href="https://forvo.com/word/${q}/#kab" target="_blank" rel="noopener">${I('link')}Forvo</a>` : ''}<a class="mini" href="https://tatoeba.org/fr/sentences/search?from=kab&to=fra&has_audio=yes&query=${q}" target="_blank" rel="noopener">${I('link')}Tatoeba</a>`;
};

/* ---------- Mode clair / sombre ---------- */
const DARKQ = matchMedia('(prefers-color-scheme: dark)'), themeOf = () => ST.theme === 'clair' || ST.theme === 'sombre' ? ST.theme : DARKQ.matches ? 'sombre' : 'clair';
function applyTheme(redraw) {
  const d = themeOf() === 'sombre'; document.documentElement.dataset.theme = d ? 'dark' : 'light'; RUG.dark = d; renderTop.k = null; try { localStorage.setItem('racines-theme', ST.theme || 'auto'); } catch (e) { }
  const m = $('meta[name=theme-color]'); if (m) m.content = d ? '#1b0f0c' : '#f3ebda'; if (redraw) { const y = scrollY; render(); scrollTo(0, y); }
}
function setTheme(t) { ST.theme = t; save(); document.documentElement.classList.add('fondu'); applyTheme(true); setTimeout(() => document.documentElement.classList.remove('fondu'), 400); }
DARKQ.addEventListener && DARKQ.addEventListener('change', () => { if (ST.theme !== 'clair' && ST.theme !== 'sombre') applyTheme(true); });
$('#thbtn').onclick = () => { setTheme(themeOf() === 'sombre' ? 'clair' : 'sombre'); toast(themeOf() === 'sombre' ? 'Mode sombre' : 'Mode clair', 1200); };

/* ---------- En-tête ---------- */
function renderTop() {
  document.documentElement.dataset.lang = ST.lang;
  const Lg = L();
  $('#langbtn').innerHTML = `${esc(Lg.name)}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  { const k = themeOf() === 'sombre'; $('#thbtn').innerHTML = I(k ? 'sun' : 'moon'); $('#thbtn').setAttribute('aria-label', k ? 'Passer en mode clair' : 'Passer en mode sombre'); }
  const s = streakNow();
  $('#st-fire').className = 'stat fire' + (s ? '' : ' off'); $('#st-fire').innerHTML = I('flame') + `${s} jour${s > 1 ? 's' : ''}`;
  const g = Math.min(1, xpToday() / ST.goal), C = 2 * Math.PI * 16;
  $('#st-ring').innerHTML = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="var(--card2)" stroke-width="5"/><circle cx="20" cy="20" r="16" fill="none" stroke="${g >= 1 ? 'var(--gold)' : 'var(--p)'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C * g} ${C}"/></svg><b>${xpToday()}</b>`;
  { const k = ST.lang; if (renderTop.k !== k) { renderTop.k = k; document.documentElement.style.setProperty('--zig', RUG.strip(k)); document.documentElement.style.setProperty('--qz', RUG.strip('qur')); } }
  { const q = ST.lang === 'qur'; $('#tab-work').hidden = q; $('#tab-quran').hidden = !q; }
  const n = dueItems().length, dot = $('#due-dot'); dot.hidden = !n; dot.textContent = n > 99 ? '99+' : n;
}
$('#langbtn').onclick = () => langPicker();
function goTo(h) { renderTop(); if (location.hash === '#' + h) render(); else location.hash = h; }
function langPicker() {
  openSheet(`<h2>Quelle langue ?</h2>${ORDER.map(k => {
    const Lg = LANGS[k], tot = allItems(k).length, lr = learned(k).length;
    return `<button class="lchoice ${k === ST.lang ? 'on' : ''}" data-l="${k}"><span class="em">${EMB[k]}</span><span><b>${esc(Lg.name)}</b><span>${esc(Lg.place)} · ${lr} / ${tot} appris</span></span><span class="pc">${Math.round(lr / tot * 100)} %</span></button>`;
  }).join('')}`, r => r.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; const was = ST.lang; ST.lang = b.dataset.l; save(); closeSheet(); if (ST.lang === 'qur' && was !== 'qur') goTo('coran'); else if (ST.lang !== 'qur' && location.hash === '#coran') goTo('apprendre'); else render(); sfx('tap'); }));
}

/* ---------- Écran Apprendre ---------- */
/* les titres gardent la belle écriture, sauf avec des chiffres-lettres (3, 7, 9) ou des signes absents de la police */
const tt = t => { t = String(t); return /[a-zà-ÿ]\d|\d[a-zà-ÿ]|[^\u0000-\u00ff\u2010-\u2026œŒ]/i.test(t) ? `<span class="fx">${esc(t)}</span>` : esc(t); };
try { history.scrollRestoration = 'manual'; } catch (e) { }
let RUGV = null, SELN = null, rugObs = null, rugKey = '';
const rugW = () => Math.min(560, document.documentElement.clientWidth);
/* étapes du niveau affiché, avec l'état de chaque nœud */
function rugUnits() {
  const lv = P().lvlView || 1, nx = nextLesson(), done = P().done, us = D().units.filter(u => (u.lvl || 1) === lv).map(u => ({ u, nodes: [...lessonsOf(u).map((_, i) => { const k = u.id + ':' + i; return { k, i, s: nx && nx.u.id === u.id && nx.i === i ? 'cur' : done[k] ? 'done' : 'todo' }; }), { k: u.id + ':defi', q: 1, s: done[u.id + ':defi'] ? 'done' : 'todo' }] }));
  if (P().mine.length) us.push({ u: { id: 'mine', title: 'Mes mots', sub: 'Ajoutés par toi', mine: true }, nodes: [{ k: 'mine', s: 'done' }] });
  return us;
}
/* bulle d'une étape : ouverte seulement quand on touche l'étape, posée sur le tapis */
function bubHTML(n) {
  const guide = `<button class="ts-g" data-guide="${n.u.id}" aria-label="Guide de l’étape">${I('guide')}</button>`, box = (s, t, b) => `<small>${s}</small><h2>${t}</h2><div class="bubb">${b}${guide}</div>`;
  if (n.k === 'mine') return box('Ajoutés par toi', 'Mes mots', `<button class="btn" data-act="mine">${I('play')}M’entraîner</button>`);
  if (n.q) return box(`Défi de l’étape${n.s === 'done' ? ', réussi' : ''}`, tt(n.u.title), `<button class="btn" data-defi="${n.u.id}">${I('crown')}${n.s === 'done' ? 'Refaire' : 'Relever'}</button>`);
  return box(`Leçon ${n.i + 1} sur ${lessonsOf(n.u).length}${n.s === 'done' ? ', finie' : ''}`, tt(n.u.title), `<button class="btn" data-go="${n.k}">${I('play')}${n.s === 'done' ? 'Refaire' : 'Commencer'}</button>`);
}
function selNode(k) {
  SELN = k; $$('#v-learn .knot').forEach(b => b.classList.toggle('sel', b.dataset.k === k)); const old = $('#v-learn .bub'); if (old) old.remove(); if (!k) return;
  let n = null; for (const x of rugUnits()) { const f = x.nodes.find(z => z.k === k); if (f) n = { ...f, u: x.u }; } const kb = $$('#v-learn .knot').find(b => b.dataset.k === k), rug = $('#v-learn .rug'); if (!n || !kb || !rug) { SELN = null; return; }
  const W = rug.offsetWidth, m = RUG.E * W / RUG.N + 6, w = Math.min(290, W - 2 * m), cx = kb.offsetLeft + kb.offsetWidth / 2, x = Math.max(m, Math.min(W - m - w, cx - w / 2)), b = document.createElement('div'); b.className = 'bub'; b.style.cssText = `left:${x}px;width:${w}px;top:${kb.parentElement.offsetTop + kb.offsetTop + kb.offsetHeight + 12}px;--nx:${cx - x}px`; b.innerHTML = bubHTML(n); rug.appendChild(b);
  const o = b.getBoundingClientRect().bottom - ($('nav.tabs').getBoundingClientRect().top - 30); if (o > 0) scrollBy({ top: o, behavior: 'smooth' });
}
/* « Ma leçon » : ramène à l'étape en cours quand elle est hors de l'écran */
let backObs = null;
function rugBack() {
  if (backObs) backObs.disconnect(); const c = $('#v-learn .knot.cur'), b = $('#v-learn .backl'); if (!c || !b || !window.IntersectionObserver) return;
  backObs = new IntersectionObserver(es => { const e = es.at(-1); b.classList.toggle('on', !e.isIntersecting); b.classList.toggle('up', e.boundingClientRect.top < 200); }, { rootMargin: '-60px 0px -90px 0px' }); backObs.observe(c);
}
function renderLearn() {
  const p = P(), lv = p.lvlView || 1, lmax = p.lvlMax || 1, V = $('#v-learn'), W = rugW(), s = W / RUG.N, locked = lv > lmax;
  const hr = Math.ceil(88 / s);
  const lvls = `<div class="lvls">${[1, 2, 3].map(l => { const pc = Math.round(levelPct(ST.lang, l) * 100), lk = l > lmax; return `<button class="lvl ${l === lv ? 'on' : ''} ${lk ? 'lock' : ''}" data-lv="${l}"><b>${lk ? I('lock') : ''}Niveau ${l}</b><small>${LVL[l]} · ${pc} %</small></button>`; }).join('')}</div>`;
  let h = `<div class="rug" style="width:${W}px"><div class="rughead" style="height:${hr * s}px"><canvas data-head="${hr}"></canvas>${lvls}</div>`;
  if (locked) {
    h += `</div><div class="lockcard"><h3>Niveau ${lv} · ${LVL[lv]}</h3><p class="mut">Il s'ouvre quand tu as fini 70 % du niveau ${lv - 1} (${Math.round(levelPct(ST.lang, lv - 1) * 100)} % pour l'instant). Tu peux aussi passer le test de niveau.</p>
      <div class="row"><button class="btn" data-act="place">${I('target')}Passer le test de niveau</button><button class="btn ghost" data-act="unlock">Ouvrir quand même</button></div></div>`;
    V.innerHTML = h; RUGV = null; rugDraw(); return;
  }
  const us = rugUnits(); let r0 = 0, i0 = 0; RUGV = [];
  us.forEach((x, ui) => {
    const last = ui === us.length - 1, M = RUG.BAND + x.nodes.length * RUG.STEP + (last ? 12 : 0), pr = x.u.mine ? null : unitProgress(ST.lang, x.u);
    RUGV.push({ nodes: x.nodes, o: { r0, i0, last } });
    h += `<section class="rugu" style="height:${M * s}px" data-ru="${ui}"><canvas aria-hidden="true"></canvas><div class="rugt" style="height:${RUG.BAND * s}px;padding:0 ${(RUG.E + 3) * s}px"><h3>${tt(x.u.title)}</h3><p><bdi>${esc(x.u.sub || '')}</bdi>${pr ? ` · ${pr.d}/${pr.n}` : ''}</p>${x.u.mine ? '' : `<button class="rgd" data-guide="${x.u.id}" aria-label="Guide : ${esc(x.u.title)}" style="right:${(RUG.E + 1.5) * s}px">${I('guide')}</button>`}</div>`;
    x.nodes.forEach((n, j) => { const cx = (RUG.F + .5 + RUG.sideX(i0 + j)) * s, cy = (RUG.BAND + j * RUG.STEP + RUG.STEP / 2) * s, z = 36 * s;
      h += `<button class="knot ${n.s}" data-k="${n.k}" style="left:${cx - z / 2}px;top:${cy - z / 2}px;width:${z}px;height:${z}px" aria-label="${n.q ? `Défi : ${esc(x.u.title)}` : n.k === 'mine' ? 'Réviser mes mots' : `Leçon ${n.i + 1} : ${esc(x.u.title)}${n.s === 'done' ? ', finie' : ''}`}">${n.s === 'cur' ? '<span class="kl">Commencer</span>' : n.s === 'done' ? `<span class="kc">${I('check')}</span>` : `<span class="kn">${n.q ? I('crown') : n.i + 1}</span>`}</button>`; });
    h += `</section>`; r0 += M; i0 += x.nodes.length;
  });
  const due = dueItems().length;
  h += `</div>${nextLesson() ? '' : `<div class="lockcard"><h3>Tout est tissé, bravo !</h3><div class="row"><button class="btn" data-act="review">${due ? `Réviser ${due} mots` : 'Réviser'}</button></div></div>`}${lmax < 3 ? `<button class="placel" data-act="place">${I('target')}Passer le test de niveau</button>` : ''}
    <p class="mut rugn">Contenu préparé par Claude. Fais vérifier les tournures par un proche qui parle la langue, et ajoute tes propres mots dans « Moi ».</p><button class="backl" data-act="cur">${I('chev')}Ma leçon</button>`;
  V.innerHTML = h; rugDraw();
  const nx = nextLesson(), key = ST.lang + ':' + lv + ':' + (nx ? nx.u.id + nx.i : '-') + ':' + W;
  if (SELN && !us.some(x => x.nodes.some(n => n.k === SELN))) SELN = null;
  selNode(SELN); rugBack(); if (key !== rugKey) { rugKey = key; rugGo(); requestAnimationFrame(rugGo); }
}
/* ne dessine que les étapes proches de l'écran, dans un processus à part ; chameaux et lumières sont animés par la carte graphique */
const LOOM = RUG.host(), CALM = matchMedia('(prefers-reduced-motion: reduce)'); let rugVis = null, rugOn = null; addEventListener('tapisko', () => { rugKey = ''; render(); });
const vifOk = () => ST.vif !== false && !CALM.matches && !document.hidden && /^(learn|quran)$/.test(document.documentElement.dataset.v || '') && !SES && !$('#intro') && !document.body.classList.contains('pgon');
function vifSync(force) { const on = vifOk(); if (on === rugOn && !force) return; rugOn = on; LOOM.run(on); document.documentElement.classList.toggle('vif', on); $$('#v-learn .cam').forEach(c => camPlay(c)); const f = $('#v-learn .fil'); if (f && f.anim) on ? f.anim.play() : f.anim.pause(); }
const camPlay = c => { const on = rugOn && c.parentElement.dataset.vu === '1'; c.anims.forEach(a => on ? a.play() : a.pause()); };
setInterval(vifSync, 350); document.addEventListener('visibilitychange', () => vifSync());
function rugDraw() {
  if (rugObs) rugObs.disconnect(); if (rugVis) rugVis.disconnect(); LOOM.clear(); const k = ST.lang, d = Math.min(2, devicePixelRatio || 1), W = rugW(), s = W / RUG.N, hd = $('#v-learn [data-head]'); if (hd) RUG.head(hd, k, W, d, +hd.dataset.head);
  if (!RUGV) return; const all = $$('#v-learn .rugu'), seen = new Set();
  const mk = el => { if (el.dataset.ok) return; el.dataset.ok = 1; const v = RUGV[+el.dataset.ru]; if (!v) return; el.style.background = LOOM.bg(k); el.lid = LOOM.unit(el.firstElementChild, k, W, d, v.nodes, v.o);
    if (k === 'souf' && el.animate) v.nodes.forEach((n, j) => { if (n.s === 'todo') return; const c = RUG.camel(W, d, v.o.i0 + j, RUG.sideX(v.o.i0 + j), RUG.BAND + j * RUG.STEP + RUG.STEP / 2 - .5); el.appendChild(c); camPlay(c); }); };
  const tell = () => LOOM.vis([...seen].filter(e => e.lid).map(e => [e.lid, 0, 1e4]));
  if (!window.IntersectionObserver) { all.forEach(mk); return; }
  rugObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { mk(e.target); rugObs.unobserve(e.target); if (seen.has(e.target)) tell(); } }), { rootMargin: '1600px 0px' }); all.forEach(e => rugObs.observe(e));
  rugVis = new IntersectionObserver(es => { for (const e of es) { e.target.dataset.vu = e.isIntersecting ? 1 : 0; if (e.isIntersecting) { mk(e.target); seen.add(e.target); } else seen.delete(e.target); $$('.cam', e.target).forEach(camPlay); } tell(); }, { rootMargin: '-50px 0px' }); all.forEach(e => rugVis.observe(e));
  rugFil(s); vifSync(true);
}
/* une lumière court le long du fil, des dernières leçons finies jusqu'à la tienne */
function rugFil(s) {
  const rug = $('#v-learn .rug'), pts = []; let last = -1; if (!rug || !rug.animate) return; RUGV.forEach(v => v.nodes.forEach((n, j) => { pts.push([RUG.F + .5 + RUG.sideX(v.o.i0 + j), v.o.r0 + RUG.BAND + j * RUG.STEP + RUG.STEP / 2, v]); if (n.s === 'cur') last = pts.length - 1; }));
  if (last < 1) return; const seg = []; for (let i = Math.max(1, last - 5); i <= last; i++) if (pts[i][2] === pts[i - 1][2]) seg.push([pts[i - 1], pts[i]]); if (!seg.length) return;
  const hh = $('.rughead', rug).offsetHeight, T = seg.length * 900 + 1500, k = [{ offset: 0, opacity: 0 }], at = (a, b, u) => `translate3d(${((a[0] + (b[0] - a[0]) * u) * s).toFixed(1)}px,${(hh + (a[1] + (b[1] - a[1]) * u) * s).toFixed(1)}px,0) rotate(45deg)`;
  seg.forEach(([a, b], i) => { const t = i * 900; k.push({ offset: (t + 1) / T, opacity: 0, transform: at(a, b, .36) }, { offset: (t + 130) / T, opacity: 1, transform: at(a, b, .42) }, { offset: (t + 560) / T, opacity: 1, transform: at(a, b, .6) }, { offset: (t + 700) / T, opacity: 0, transform: at(a, b, .66) }); }); k.push({ offset: 1, opacity: 0, transform: at(...seg.at(-1), .66) }); k[0].transform = at(...seg[0], .36);
  const f = document.createElement('i'); f.className = 'fil'; rug.appendChild(f); f.anim = f.animate(k, { duration: T, iterations: Infinity });
}
/* place la leçon en cours au milieu de la partie visible */
function rugGo(smooth) { const c = $('#v-learn .knot.cur'); if (!c) { scrollTo(0, 0); return; } const b = c.getBoundingClientRect(), tp = $('.top').offsetHeight, vis = $('nav.tabs').getBoundingClientRect().top - 18, hd = $('.rughead'), hh = hd ? hd.offsetHeight : 0, y = scrollY + b.top; let to = y + b.height / 2 - (tp + (vis - tp) * .52); if (to < hh) to = y + b.height < vis - 8 ? 0 : Math.max(hh, to); scrollTo({ top: Math.max(0, to), behavior: smooth === true ? 'smooth' : 'auto' }); }
let _rz = 0; addEventListener('resize', () => { clearTimeout(_rz); _rz = setTimeout(() => { const v = document.documentElement.dataset.v; if (v === 'learn' && rugKey && !rugKey.endsWith(':' + rugW())) renderLearn(); if (v === 'quran') renderQuran(); }, 200); });
function learnClick(e) {
  const kn = e.target.closest('.knot'); if (kn) { if (kn.classList.contains('cur')) { const [u, i] = kn.dataset.k.split(':'), U = D().units.find(x => x.id === u); if (U && /^\d+$/.test(i)) { selNode(null); startLesson(U, +i); return; } } selNode(SELN === kn.dataset.k ? null : kn.dataset.k); return; }
  if (SELN && !e.target.closest('.bub')) selNode(null);
  const tl = e.target.closest('[data-tool]'); if (tl) { openTool(tl.dataset.tool); return; }
  const g = e.target.closest('[data-go]'), gd = e.target.closest('[data-guide]'), df = e.target.closest('[data-defi]'), a = e.target.closest('[data-act]');
  if (g) { const [u, i] = g.dataset.go.split(':'); startLesson(D().units.find(x => x.id === u), +i); }
  else if (gd) unitGuide(gd.dataset.guide === 'mine' ? null : D().units.find(x => x.id === gd.dataset.guide));
  else if (df) startDefi(D().units.find(x => x.id === df.dataset.defi));
  else if (a && a.dataset.act === 'cur') rugGo(true);
  else if (a && a.dataset.act === 'review') startReview();
  else if (a && a.dataset.act === 'mine') startPractice(mineItems(ST.lang), 'Mes mots');
  else if (a && a.dataset.act === 'place') startPlacement();
  else if (a && a.dataset.act === 'today') startToday();
  else if (a && a.dataset.act === 'quran') quranHub();
  else if (a && a.dataset.act === 'tajwid') tjHub();
  else if (a && a.dataset.act === 'fam') { const p = P(); p.fam = p.fam || {}; if (!p.fam[today()]) { p.fam[today()] = 1; addXP(10); save(); toast(`${I('check')} +10 XP, bravo !`); confetti(); } render(); }
  else if (a && a.dataset.act === 'unlock') { P().lvlMax = Math.max(P().lvlMax || 1, P().lvlView); save(); render(); }
  const lb = e.target.closest('[data-lv]'); if (lb) { P().lvlView = +lb.dataset.lv; SELN = null; save(); renderLearn(); }
}
$('#v-learn').addEventListener('click', learnClick); $('#v-review').addEventListener('click', learnClick);
function unitGuide(u) {
  const items = u ? u.items : mineItems(ST.lang);
  openSheet(`<h2>${u ? tt(u.title) : 'Mes mots'}</h2>${u && u.tip ? `<div class="tip">${fmtTip(u.tip, ST.lang)}</div>` : ''}
    ${ST.lang === 'souf' && HAS_TTS ? `<p class="mut" style="font-size:13px">${esc(L().ttsNote)}</p>` : ''}
    <ul class="wl">${items.map(it => `<li><span>${M(it)}${it.letter ? '' : Sx(it)}<div class="fr">${esc(it.f)}</div>${it.n ? `<div class="nt">${esc(it.n)}</div>` : ''}${ctxOf(it)[0] ? `<div class="ctxl">ex. ${esc(mainText(ctxOf(it)[0]))} — ${esc(ctxOf(it)[0].f)}</div>` : ''}<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${upBtn(it, 'unit')}${extLinks(it)}</div></span><span class="acts">${spkBtn(it, 'sm')}</span></li>`).join('')}</ul>
    <button class="btn wide" style="margin-top:16px" id="ug-go">${I('target')}S'entraîner sur ces mots</button>`,
  r => { $('#ug-go', r).onclick = () => { closeSheet(); startPractice(items, u ? u.title : 'Mes mots'); }; });
}

/* ---------- Écran Réviser ---------- */
function renderReview() {
  const lr = learned(), due = dueItems(), ms = mastered();
  const weak = lr.slice().sort((a, b) => { const A = srsGet(a), B = srsGet(b); return (A.b - B.b) || (B.ko - A.ko); }).slice(0, 12);
  const g = P().games, few = lr.length < 4, noS = lr.filter(i => !i.letter).length < 4, ears = lr.filter(canHear).length;
  const show = (due.length ? due : lr.slice().sort((a, b) => srsGet(a).b - srsGet(b).b)).slice(0, 4), mins = Math.max(1, Math.round(due.length / 6));
  const dia = n => `<span class="dias" role="img" aria-label="Mémoire ${n} sur 3">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  const lz = (k, n, c, best, a = `data-g="${k}"`) => `<button class="lz" ${a}><svg viewBox="0 0 74 74" aria-hidden="true"><path d="M37 0l37 37-37 37L0 37z" fill="#3a1c14"/><path d="M37 5l32 32-32 32L5 37z" fill="${c}"/><path d="M37 14l23 23-23 23-23-23z" fill="#f3ebda"/><path d="M37 19l18 18-18 18-18-18z" fill="#dd9f33"/><path d="M37 28l9 9-9 9-9-9z" fill="${c}"/></svg><b>${n}</b>${best ? `<small>${best}</small>` : ''}</button>`;
  $('#v-review').innerHTML = `<div class="vh"><h2>Réviser</h2><span>${due.length ? `<b>${due.length}</b> mot${due.length > 1 ? 's' : ''}, ${mins} min` : 'Tout est à jour'}</span></div>
  ${show.length ? `<ul class="wl rl">${show.map(it => `<li><span><span class="wm">${M(it)}</span><span class="fr">${esc(it.f)}</span></span>${dia(Math.ceil(srsGet(it).b / 2))}<span class="acts">${spkBtn(it, 'sm')}</span></li>`).join('')}</ul>` : `<p class="empty">Fais ta première leçon sur le tapis : les mots arriveront ici, et reviendront juste avant que tu les oublies.</p>`}
  <button class="btn wide" data-r="due" ${due.length ? '' : 'disabled'}>${due.length ? `${I('play')}Réviser ${due.length} mot${due.length > 1 ? 's' : ''}` : 'Rien à revoir pour l’instant'}</button>
  <h3 class="sec-t">Aujourd’hui</h3>${todayHTML()}${quranCard()}${questsHTML()}${famHTML()}
  <h3 class="sec-t" id="jeux">Jouer</h3>
  <div class="lzs">${lz('eclair', 'Éclair', '#8a211c', g.eclair ? g.eclair + ' pts' : '')}${lz('paires', 'Paires', '#24457a', g.paires ? g.paires.toFixed(1) + ' s' : '')}${lz('vf', 'Vrai-faux', '#23704c', g.vf ? g.vf + ' pts' : '')}${lz('qvg', 'Quiz', '#a34a1c', g.qvg != null ? g.qvg + '/12' : '')}${lz('cj', 'Verbes', '#24457a', g.cj ? g.cj + ' pts' : '')}${lz('ms', 'Mémo', '#23704c', g.ms ? g.ms.toFixed(1) + ' s' : '')}${lz('memo', 'Mot du jour', '#a34a1c', '')}${lz('talk', ST.lang === 'qur' ? 'Réciter' : 'Parler', '#8a211c', '')}</div>
  <h3 class="sec-t">S’entraîner</h3>
  <div class="menu">
    <button data-r="weak" ${few ? 'disabled' : ''}>${I('target')}Points faibles<span class="go">${few ? 'après 4 mots' : `${Math.min(12, lr.length)} mots`}</span>${I('chev')}</button>
    <button data-r="listen" ${ears < 4 ? 'disabled' : ''}>${I('ear')}Écoute<span class="go">${ears < 4 ? 'après 4 mots' : 'à l’oreille'}</span>${I('chev')}</button>
    <button data-r="speak" ${noS ? 'disabled' : ''}>${I('mic')}Parler<span class="go">à voix haute</span>${I('chev')}</button>
    <button data-r="write" ${noS ? 'disabled' : ''}>${I('gram')}Écrire<span class="go">de mémoire</span>${I('chev')}</button>
    <button data-r="book" ${lr.length ? '' : 'disabled'}>${I('book')}Mon carnet<span class="go">${lr.length} mots, ${ms} ancrés</span>${I('chev')}</button>
  </div>
  `;
  $('#v-review').onclick = e => {
    const gm = e.target.closest('[data-g]'); if (gm) { ({ eclair: gameEclair, paires: gamePairs, vf: gameVF, memo: wordOfDay, qvg: gameQVG, cj: gameConj, ms: gameMemoSons, talk: () => { location.hash = 'parler'; } })[gm.dataset.g](); return; }
    const b = e.target.closest('[data-r]'); if (!b || b.disabled) return; const k = b.dataset.r;
    if (k === 'due') startReview();
    else if (k === 'weak') startPractice(weak, 'Points faibles');
    else if (k === 'listen') startPractice(shuf(lr.filter(canHear)).slice(0, 12), 'Écoute', ['listen']);
    else if (k === 'speak') startPractice(shuf(lr.filter(i => !i.letter)).slice(0, 10), 'Parler', ['speak']);
    else if (k === 'write') startPractice(shuf(lr.filter(i => !i.letter)).slice(0, 10), 'Écrire', ['write']);
    else if (k === 'book') bookSheet();
  };
}
function bookSheet() {
  const lr = learned().sort((a, b) => srsGet(b).b - srsGet(a).b);
  openSheet(`<h2>Mes mots appris</h2><ul class="wl">${lr.map(it => { const b = srsGet(it).b; return `<li><span>${M(it)}<div class="fr">${esc(it.f)}</div><div class="prog" style="height:6px;margin-top:6px;max-width:160px"><i style="width:${b / 6 * 100}%"></i></div></span><span class="acts">${spkBtn(it, 'sm')}</span></li>`; }).join('')}</ul>`);
}

/* ---------- Écran Ateliers ---------- */
function renderWork() {
  const V = $('#v-work'), dn = Object.keys(P().sitDone || {}).length, nb = sitList().length + L().dialogues.length;
  V.innerHTML = `<div class="vh"><h2>Ateliers</h2></div>
  <a class="today" href="#parler"><span class="ic">${I('chat')}</span><span><b>Parler</b><small>${nb} scènes de la vie : choisis la réplique et dis-la à voix haute</small></span>${I('chev')}</a>
  ${toolsHTML()}
  <h3 class="sec-t">Dictionnaire</h3>
  <div class="dico"><input class="inp" id="dico-q" type="search" aria-label="Chercher un mot" placeholder="Un mot, en français ou en ${esc(langName())}" autocomplete="off" autocapitalize="off" spellcheck="false"><ul class="wl" id="dico-r"></ul></div>
  <h3 class="sec-t">Guides</h3><div class="menu"><button data-w="sounds">${I('speak')}Prononciation${I('chev')}</button>${ST.lang !== 'kab' ? `<button data-w="alpha">${I('abc')}L’alphabet arabe${I('chev')}</button>` : ''}<button data-w="mine">${I('plus')}Mes mots (${P().mine.length})${I('chev')}</button></div>`;
  const dq = $('#dico-q'); dq.oninput = () => dicoSearch(dq.value);
  V.onclick = e => { const w = e.target.closest('[data-w]'), t = e.target.closest('[data-tool]'); if (w) ({ sounds: soundsGuide, alpha: alphaGuide, mine: mineGuide })[w.dataset.w](); else if (t) openTool(t.dataset.tool); };
}

/* ---------- Écran Jouer ---------- */
function gamePool() {
  let p = learned().filter(i => !i.letter);
  if (p.length < 8) p = learned();
  if (p.length < 8) p = allItems().filter(i => !i.letter).slice(0, 24);
  return p;
}
function wordOfDay() {
  const pool = allItems().filter(i => !i.letter), d = today(); let h = 0; for (const c of d + ST.lang) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const it = pool[h % pool.length];
  openSheet(`<div class="intro"><span class="new">Mot du jour</span>${M(it)}${Sx(it)}<div class="fr">${esc(it.f)}</div>${it.n ? `<div class="nt">${esc(it.n)}</div>` : ''}<div class="acts">${spkBtn(it)}${spkBtn(it, '', true)}</div></div><p class="mut" style="text-align:center">Défi : utilise-le trois fois aujourd'hui, à voix haute ou dans un message.</p>`);
}

/* ---------- Écran Parler (situations) ---------- */
function renderTalk() {
  if (ST.lang === 'qur' && window.QURAN) { $('#v-talk').innerHTML = `<div class="vh"><h2>Réciter</h2><a class="mini" href="#ateliers">${I('chev','bk')}Retour</a></div><p class="mut" style="margin:4px 0 14px">Les sourates courtes, mot à mot : lis, écoute, puis fais le quiz de chaque sourate.</p><div class="qsbar" style="position:static"><button class="btn" data-rchub>${I('mic')}Me vérifier</button><button class="btn ghost" data-tjhub>${I('star')}Tajwid</button><button class="btn ghost" data-mush>${I('book')}Coran</button></div><div class="qsur">${QURAN.suras.map((x, i) => `<button data-qs="${i}"><span lang="ar" dir="rtl">${x.ar}</span><b>${esc(x.name)}</b><small>${esc(x.fr)} · ${x.v.length} versets</small></button>`).join('')}</div>`; $('#v-talk').onclick = e => { if (e.target.closest('[data-rchub]')) { reciteIndex(); return; } if (e.target.closest('[data-tjhub]')) { tjHub(); return; } if (e.target.closest('[data-mush]')) { mushafIndex(); return; } const b = e.target.closest('[data-qs]'); if (b) suraSheet(+b.dataset.qs); }; return; }
  const dl = L().dialogues;
  $('#v-talk').innerHTML = `<div class="vh"><h2>Parler</h2><a class="mini" href="#ateliers">${I('chev','bk')}Retour</a></div><p class="mut" style="margin:4px 0 18px">Des petites scènes de la vie : à toi de choisir la bonne réplique, puis de la dire à voix haute.</p>
  ${(() => { const sd = P().sitDone || {}; const ss = sitList(); return ss.length ? `<div class="lhead">Situations réelles</div><div class="sitg">${ss.map(s => `<button class="sitc" data-sit="${s.id}"><span class="ic">${I(s.ic)}</span><b>${esc(s.title)}</b><small>${esc(s.sub)}</small>${sd[s.id] ? `<span class="ok">${I('check')}</span>` : ''}</button>`).join('')}</div><h3 class="sec-t" style="margin-top:22px">Dialogues</h3>` : ''; })()}
  ${[1, 2, 3].map(l => { const g = dl.filter(d => (d.lvl || 1) === l); return g.length ? `<div class="lhead">Niveau ${l} · ${LVL[l]}</div>` + g.map(d => `<button class="dlg" data-d="${d.id}"><span class="av">${I('chat')}</span><span><b>${esc(d.title)}</b><span>${esc(d.sub)} · ${d.lines.filter(x => x.me).length} répliques</span></span>${P().dlg[d.id] ? `<span class="ok">${I('check')}</span>` : ''}</button>`).join('') : ''; }).join('')}`;
  $('#v-talk').onclick = e => { const s = e.target.closest('[data-sit]'); if (s) { sitSheet(s.dataset.sit); return; } const b = e.target.closest('[data-d]'); if (b) startDialogue(dl.find(d => d.id === b.dataset.d)); };
}

/* Taille du texte coranique (réglage commun à toutes les lectures et récitations) */
function qSizeApply() { const s = (P('qur').set || {}).qs || 1; document.documentElement.style.setProperty('--qs', s); }
function qSizeHTML() { return `<span class="qsz" title="Taille du texte"><button type="button" data-qsz="-1" aria-label="Réduire le texte">A−</button><button type="button" data-qsz="1" aria-label="Agrandir le texte">A+</button></span>`; }
document.addEventListener('click', e => { const b = e.target.closest('[data-qsz]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const p = P('qur'); p.set = p.set || {}; p.set.qs = Math.round(Math.min(2.2, Math.max(0.7, (p.set.qs || 1) + 0.15 * +b.dataset.qsz)) * 100) / 100; save(); if (RD && RD.keep) RD.keep(qSizeApply); else qSizeApply(); const z = $('#afz'); if (z) z.textContent = Math.round(p.set.qs * 100) + ' %'; else toast(`Taille du texte : ${Math.round(p.set.qs * 100)} %`, 1200); }, true);
setTimeout(qSizeApply, 0);

/* Numéro de version affiché dans Moi (à augmenter à chaque mise à jour) */
const APP_VERSION = { v: 'V66', d: '29 décembre 2026' };
/* Nouveautés affichées une fois après chaque mise à jour (à réécrire avec le numéro de version) */
const NEWS = [
  ['Nouvelle voix dans les épisodes', 'Une voix française plus naturelle raconte maintenant toutes les histoires. La récitation ne change pas.'],
  ['L’homme savant : image corrigée', 'La balle a été retirée : elle ne vient ni du Coran ni du tafsir.'],
  ['Trois nouveaux épisodes', 'Hoûd et le vent, Moûssa et l’homme savant, et Dhoul-Qarnayn et le barrage de fer.'],
  ['Le son dans les leçons', 'Chaque mot du Souf et de l’arabe littéraire a maintenant son fichier audio.']
];
function newsSheet() { ST.seenV = APP_VERSION.v; save(); openSheet(`<h2>Nouveautés</h2><p class="mut" style="margin:-6px 0 16px">Racines ${APP_VERSION.v}, ${APP_VERSION.d}</p><ul class="news">${NEWS.map(([t, d]) => `<li><span><b>${t}</b>${d}</span></li>`).join('')}</ul><button class="btn wide" data-close>C’est parti</button>`); }
function newsAuto() { if (!ST.welcomed) return; if (ST.seenV === APP_VERSION.v) return; const f = () => { if (window.__rl) return; if ($('#intro') || $('#maj') || SES || !$('#sheet').hidden) { setTimeout(f, 400); return; } newsSheet(); }; setTimeout(f, 900); }

/* ---------- Onglet Coran ---------- */
function renderQuran() {
  const V = $('#v-quran');
  if (!window.TAJWEED) { V.innerHTML = '<h2>Coran</h2><p class="mut">Chargement…</p>'; return; }
  const pq = P('qur'), H = pq.hifz || {}, t = today(), due = Object.keys(H).filter(s => H[s].next <= t).length, mem = Object.keys(H).length;
  const last = pq.lastRead, S = TAJWEED.suras;
  const W = rugW(), HH = Math.round(Math.max(500, Math.min(640, (innerHeight - 78) * .86))), Mr = Math.ceil(HH / (W / RUG.N)), sh = Math.round(Math.min(W * .42, HH * .25)), cs = last ? S[last.s - 1] : S[0], nm = t => t.normalize('NFD').replace(/[\u0323\u0331]/g, '').normalize('NFC');
  const sr = n => { const [ar, tr, fr, k] = S[n - 1]; return `<button data-ms="${n}"><span class="mn">${n}</span><span><b>${esc(tr)}</b><small>${esc(fr)} · ${k} versets</small></span><span class="ar qf" dir="rtl" lang="ar">${ar}</span></button>`; };
  const tl = (k, ic, t, d) => `<button class="tool" data-q="${k}"><span class="ic">${I(ic)}</span><span><b>${t}</b><small>${d}</small></span></button>`, quick = [...new Set([last ? last.s : 1, 1, 18, 36, 67, 112])].slice(0, 5);
  V.innerHTML = `<div class="mih" style="width:${W}px;height:${HH}px"><canvas aria-hidden="true"></canvas><div class="mihin" style="top:${Math.round(HH * .17)}px;left:${Math.round(W * .19)}px;right:${Math.round(W * .19)}px">
      <svg viewBox="0 0 1000 1000" width="${sh}" height="${sh}" role="img" aria-label="Shahada calligraphiée"><path fill="#e9bd55" fill-rule="evenodd" d="${window.SHPATH || ''}"/></svg>
      <div class="mihs"><h2>${esc(nm(cs[1]))}</h2><p>${last ? `Tu en es au verset ${last.a || 1}` : 'La première sourate'}</p></div>
      <div class="mihb"><button class="btn" data-q="${last ? 'cont' : 'first'}">${I('play')}${last ? 'Reprendre' : 'Lire'}</button><button class="btn iv" data-q="read">${I('book')}Les 114 sourates</button><button class="btn iv" data-q="rc">${I('mic')}Réciter</button></div></div></div>
    <div class="wrap qmore"><div class="card pgb1"><b>Comment veux-tu lire ?</b><div class="seg">${[['page', 'Pages'], ['defile', 'Texte'], ['brique', 'Versets']].map(([k, t]) => `<button class="chip ${(SET('qur').mode || 'defile') === k ? 'on' : ''}" data-q="md-${k}">${t}</button>`).join('')}</div><p class="mut" style="margin:10px 0 0">Pages : comme un moushaf. Texte : en continu. Versets : avec la phonétique et le français.</p></div><button class="btn wide" data-q="fat" style="margin:0 0 4px">${I('star')}Le Coran en images</button><h3 class="sec-t">Choisir une sourate</h3>
    <input class="mfind" id="qs-f" type="search" aria-label="Chercher une sourate" placeholder="Nom ou numéro de sourate" autocomplete="off">
    <div class="mlist" id="qs-l">${quick.map(sr).join('')}</div>
    <button class="btn wide" data-q="read" style="margin-top:12px">${I('book')}Voir les 114 sourates</button>
    <h3 class="sec-t">Apprendre et mémoriser</h3><div class="tools">
      ${tl('taf', 'book', 'Tafsir', 'Comprendre les versets')}${tl('tj', 'star', 'Tajwid', 'Règles et couleurs')}${tl('map', 'target', 'Ma carte', due ? `${due} à réviser` : `${mem} sourate${mem > 1 ? 's' : ''} mémorisée${mem > 1 ? 's' : ''}`)}
      ${tl('find', 'ear', 'Trouver un verset', 'Récite, l’appli cherche')}${tl('quiz', 'trophy', 'Quiz', 'La suite du verset')}
      ${tl('vocab', 'cards', 'Vocabulaire', 'Les mots fréquents')}${tl('roots', 'gram', 'Les racines', 'Familles de mots')}${tl('t:audio', 'ear', 'Mains libres', 'Réviser à l’oreille')}${tl('t:sons', 'speak', 'Sons difficiles', 'ع ء, ح ه, ق ك…')}${tl('t:trace', 'abc', 'Tracer', 'Écrire les lettres')}${tl('t:rec', 'mic', 'Ta voix', 'Enregistre-toi')}</div>
    ${window.QURAN ? `<h3 class="sec-t">Sourates mot à mot</h3><div class="qsur">${QURAN.suras.map((x, i) => `<button data-qs="${i}"><span lang="ar" dir="rtl">${x.ar}</span><b>${esc(x.name)}</b><small>${esc(x.fr)} · ${x.v.length} versets</small></button>`).join('')}</div>` : ''}</div>`;
  readerWarm(last ? last.s : 1);
  LOOM.clear(); LOOM.vis([[LOOM.mihrab($('.mih canvas', V), W, Math.min(2, devicePixelRatio || 1), Mr), 0, 1e4]]); vifSync(true);
  $('#qs-f').oninput = e => { const q = norm(e.target.value); $('#qs-l').innerHTML = (q ? S.map((x, i) => i + 1).filter(n => norm([n, S[n - 1][1], S[n - 1][2], S[n - 1][0]].join(' ')).includes(q)) : quick).map(sr).join('') || '<p class="mut">Aucune sourate trouvée.</p>'; };
  V.onclick = e => {
    const s = e.target.closest('[data-qs]'); if (s) { suraSheet(+s.dataset.qs); return; }
    const m = e.target.closest('[data-ms]'); if (m) { mushafRead(+m.dataset.ms); return; }
    const b = e.target.closest('[data-q]'); if (!b) return; if (b.dataset.q.startsWith('md-')) { pq.set = pq.set || {}; pq.set.mode = b.dataset.q.slice(3); save(); mushafRead(last ? last.s : 1, last && last.a ? last.a - 1 : 0); return; } if (b.dataset.q.startsWith('t:')) { openTool(b.dataset.q.slice(2)); return; }
    ({ cont: () => mushafRead(last.s, last.a ? last.a - 1 : undefined), first: () => mushafRead(1), read: mushafIndex, rc: reciteIndex, fat: imagesSheet, taf: () => tafsirSheet(last ? last.s : 1, last && last.a ? last.a : 1), tj: tjHub, map: hifzMap, find: verseFinder, roots: rootsSheet,
       vocab: () => { if (ST.lang !== 'qur') { ST.lang = 'qur'; save(); } location.hash = 'apprendre'; render(); toast('Vocabulaire du Coran'); },
       quiz: () => { reciteIndex(); setTimeout(() => { const q = $('#rc-quiz'); q && q.click(); }, 50); } })[b.dataset.q]();
  };
}

/* ---------- Écran Moi ---------- */
/* Carte de régularité (12 semaines) */
function heatHTML() {
  const W = 15, cells = [], t0 = new Date(); const dow = (t0.getDay() + 6) % 7;
  for (let k = -((W - 1) * 7 + dow); k <= 0; k++) { const d = dayOff(k); const v = ST.xp[d] || 0; const lv = v === 0 ? (frozen(d) ? 'f' : 0) : v < ST.goal / 2 ? 1 : v < ST.goal ? 2 : v < ST.goal * 2 ? 3 : 4; cells.push(`<i class="h${lv}" title="${d} : ${v} XP"></i>`); }
  const active = Object.keys(ST.xp).filter(d => ST.xp[d] > 0).length;
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>Ma régularité</b><span class="mut" style="font-size:13px">${active} jour${active > 1 ? 's' : ''} d’étude</span></div><div class="heat">${cells.join('')}</div>
    <div class="heatleg"><span class="mut">moins</span><i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><span class="mut">plus</span><i class="hf"></i><span class="mut">vacances</span></div>
    <div style="display:flex;gap:8px;margin-top:10px">${ST.freeze && ST.freeze.to >= today() ? `<button class="mini" id="vac-off">${I('x')}Fin des vacances (jusqu’au ${ST.freeze.to.split('-').reverse().join('/')})</button>` : `<button class="mini" id="vac-on">${I('flame')}Mode vacances</button>`}</div></div>`;
}
const GOALDEF = { xp: ['XP dans la semaine', 'xp'], days: ['Jours d’étude dans la semaine', 'days'], sura: ['Sourate à réciter chaque semaine', 'sura'] };
function weekKeys() { const t = new Date(), dow = (t.getDay() + 6) % 7; return Array.from({ length: dow + 1 }, (_, i) => dayOff(i - dow)); }
function goalProgress(g) {
  const wk = weekKeys();
  if (g.t === 'xp') return wk.reduce((a, d) => a + (ST.xp[d] || 0), 0);
  if (g.t === 'days') return wk.filter(d => (ST.xp[d] || 0) > 0).length;
  if (g.t === 'sura') { const h = (P('qur').rcLog || {})[g.s] || []; return h.filter(d => wk.includes(d)).length; }
  return 0;
}
function goalsHTML() {
  const G = ST.goals || [];
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>Mes objectifs de la semaine</b><button class="mini" id="goal-add">${I('target')}Ajouter</button></div>
    ${G.length ? G.map((g, i) => { const p = goalProgress(g), pc = Math.min(100, Math.round(p / g.n * 100)); return `<div class="goal"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${g.t === 'sura' ? `Réciter ${esc(TAJWEED.suras[g.s - 1][1])} ${g.n} fois` : g.t === 'xp' ? `${g.n} XP` : `${g.n} jours d’étude`}</span><span>${p}/${g.n} <button class="gx" data-gx="${i}">${I('x')}</button></span></div><div class="prog"><i style="width:${pc}%"></i></div></div>`; }).join('') : `<p class="mut" style="font-size:13.5px;margin:6px 0 0">Par exemple : « Al-Kahf chaque vendredi » ou « 5 jours d’étude par semaine ».</p>`}</div>`;
}
function goalSheet() {
  openSheet(`<h2>Nouvel objectif</h2><div class="gform">
    <label>Type <select id="g-t"><option value="days">Jours d’étude par semaine</option><option value="xp">XP par semaine</option>${window.TAJWEED ? '<option value="sura">Réciter une sourate</option>' : ''}</select></label>
    <label id="g-sl" hidden>Sourate <select id="g-s">${(window.TAJWEED ? TAJWEED.suras : []).map(([a, t], i) => `<option value="${i + 1}" ${i + 1 === 18 ? 'selected' : ''}>${i + 1}. ${esc(t)}</option>`).join('')}</select></label>
    <label>Nombre <input id="g-n" type="number" min="1" value="5"></label>
    <button class="btn wide" id="g-ok">${I('check')}Créer l’objectif</button></div>`, r => {
    $('#g-t', r).onchange = e => { $('#g-sl', r).hidden = e.target.value !== 'sura'; $('#g-n', r).value = e.target.value === 'xp' ? 300 : e.target.value === 'sura' ? 1 : 5; };
    $('#g-ok', r).onclick = () => { const t = $('#g-t', r).value, n = Math.max(1, +$('#g-n', r).value || 1), g = { t, n }; if (t === 'sura') g.s = +$('#g-s', r).value; ST.goals = ST.goals || []; ST.goals.push(g); save(); closeSheet(); render(); };
  });
}
function vacSheet() {
  openSheet(`<h2>Mode vacances</h2><p class="mut">Pendant ces jours, ta série de jours ne sera pas cassée si tu n’étudies pas.</p><div class="gform"><label>Jusqu’au <input type="date" id="v-to" value="${dayOff(7)}" min="${today()}"></label><button class="btn wide" id="v-ok">${I('check')}Activer</button></div>`, r => {
    $('#v-ok', r).onclick = () => { ST.freeze = { from: today(), to: $('#v-to', r).value || dayOff(7) }; save(); closeSheet(); render(); toast('Mode vacances activé'); };
  });
}
function renderMe() {
  const days = Array.from({ length: 7 }, (_, i) => dayOff(i - 6)), mx = Math.max(ST.goal, ...days.map(d => ST.xp[d] || 0));
  const wd = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
  const s = SET(), Lg = L();
  const togs = ST.lang === 'kab' ? [['std', 'Orthographe standard (ɣ, ɛ, č…) au lieu de la simplifiée'], ['pron', 'Afficher l’aide « se dit »']]
    : ST.lang === 'souf' ? [['ar', 'Afficher l’écriture arabe']] : [['tr', 'Afficher la translittération'], ['harakat', 'Afficher les voyelles (harakat)']];
  const knots = ORDER.reduce((a, k) => a + Object.keys(P(k).done || {}).length, 0), words = ORDER.reduce((a, k) => a + learned(k).length, 0);
  $('#v-me').innerHTML = `<div class="vh"><h2>Mon tapis</h2><span>${xpTotal()} XP</span></div>
  <div class="trio"><div><b>${streakNow()}</b><span>jour${streakNow() > 1 ? 's' : ''} de suite</span></div><div><b>${knots}</b><span>motif${knots > 1 ? 's' : ''} tissé${knots > 1 ? 's' : ''}</span></div><div><b>${words}</b><span>mot${words > 1 ? 's' : ''} appris</span></div></div>
  ${heatHTML()}
  ${goalsHTML()}
  <div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>Cette semaine</b><span class="mut" style="font-size:14px">objectif ${ST.goal} XP / jour</span></div>
    <div class="bars">${days.map(d => { const v = ST.xp[d] || 0; return `<div><span>${v || ''}</span><i class="${v >= ST.goal ? 'goal' : ''}" style="height:${Math.max(3, v / mx * 100)}%"></i>${wd[new Date(d + 'T12:00').getDay()]}</div>`; }).join('')}</div>
    <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">${[10, 30, 50, 100].map(g => `<button class="chip ${ST.goal === g ? 'on' : ''}" data-goal="${g}">${g} XP</button>`).join('')}</div></div>
  <h3 class="sec-t">Mes langues</h3>
  <div class="card">${ORDER.map(k => { const t = allItems(k).length, lr = learned(k).length; return `<div class="lrow"><span style="width:40px;height:40px;border-radius:12px;overflow:hidden;display:block">${EMB[k]}</span><span><b>${esc(LANGS[k].name)}</b><div class="prog" style="margin-top:6px"><i style="width:${lr / t * 100}%"></i></div></span><span class="mut" style="font-size:14px">${lr}/${t}</span></div>`; }).join('')}</div>
  <h3 class="sec-t">Badges</h3>
  <div class="badges">${BADGES.map(([id, n, d]) => `<div class="badge ${ST.badges[id] ? 'got' : ''}" title="${esc(d)}"><span class="md">${I(BADGE_IC[id] || 'star')}</span><b>${esc(n)}</b>${esc(d)}</div>`).join('')}</div>
  <h3 class="sec-t">Guides · ${esc(Lg.name)}</h3>
  <div class="menu">
    <button data-m="sounds">${I('speak')}Prononciation<span class="go">${I('chev')}</span></button>
    ${ST.lang !== 'kab' ? `<button data-m="alpha">${I('abc')}L'alphabet arabe<span class="go">${I('chev')}</span></button>` : ''}
    <button data-m="gram">${I('gram')}Grammaire<span class="go">${I('chev')}</span></button>
    <button data-m="mine">${I('plus')}Mes mots (${P().mine.length})<span class="go">${I('chev')}</span></button>
    <button data-m="relire">${I('chat')}Faire relire par un proche<span class="go">${I('chev')}</span></button>
  </div>
  <h3 class="sec-t">Réglages</h3>
  <div class="card"><b>Apparence</b><div class="seg">${[['clair', 'sun', 'Clair'], ['sombre', 'moon', 'Sombre'], ['auto', 'clock', 'Auto']].map(([k, ic, n]) => `<button class="chip ${(ST.theme || 'auto') === k ? 'on' : ''}" data-th="${k}">${I(ic)}${n}</button>`).join('')}</div><p class="mut" style="margin:10px 0 0">Auto suit le réglage de ton téléphone.</p></div>
  <div class="card" style="padding-block:6px">
    ${togs.map(([k, l]) => `<label class="tog">${esc(l)}<input type="checkbox" class="sw" data-set="${k}" ${s[k] ? 'checked' : ''}></label>`).join('')}
    <label class="tog">Tapis vivant<input type="checkbox" class="sw" id="vif" ${ST.vif !== false ? 'checked' : ''}></label>
    <label class="tog">Effets sonores<input type="checkbox" class="sw" id="sfx" ${ST.sfx ? 'checked' : ''}></label>
  </div>
  <div class="menu" style="margin-top:14px"><button data-m="intro">${I('star')}Animation d’entrée<span class="go">${I('chev')}</span></button><button data-m="backup">${I('save')}Sauvegarder ma progression<span class="go">${I('chev')}</span></button><button data-m="news">${I('star')}Nouveautés<span class="go">${APP_VERSION.v}</span>${I('chev')}</button><button data-m="old">${I('clock')}Revoir l’ancien design<span class="go">V18</span>${I('chev')}</button></div>
  <h3 class="sec-t">Hors connexion</h3><div class="card" id="offl"></div>
  <p class="mut" style="font-size:13px;margin-top:16px">Ta progression reste sur ce téléphone. Fais une sauvegarde de temps en temps.</p>`;
  offlineCard();
  const v = $('#v-me');
  v.insertAdjacentHTML('beforeend', '<p class="mut" id="app-ver" style="text-align:center;font-size:12px;margin:18px 0 4px">Version …</p>');
  $('#app-ver').textContent = `Racines ${APP_VERSION.v} · ${APP_VERSION.d}`;
  v.onclick = e => {
    const g = e.target.closest('[data-goal]'), m = e.target.closest('[data-m]');
    const th = e.target.closest('[data-th]'); if (th) { setTheme(th.dataset.th); return; }
    if (e.target.closest('#goal-add')) { goalSheet(); return; }
    if (e.target.closest('#vac-on')) { vacSheet(); return; }
    if (e.target.closest('#vac-off')) { ST.freeze = null; save(); render(); return; }
    const gx = e.target.closest('[data-gx]'); if (gx) { ST.goals.splice(+gx.dataset.gx, 1); save(); render(); return; }
    if (g) { ST.goal = +g.dataset.goal; save(); render(); }
    if (m) ({ sounds: soundsGuide, alpha: alphaGuide, gram: gramGuide, mine: mineGuide, intro: introSheet, news: newsSheet, old: () => { location.href = 'ancien/index.html'; }, backup: backupGuide, relire: reviewExport })[m.dataset.m]();
  };
  v.onchange = e => {
    const t = e.target;
    if (t.dataset.set) { P().set[t.dataset.set] = t.checked; save(); render(); }
    if (t.id === 'vif') { ST.vif = t.checked; save(); vifSync(); }
    if (t.id === 'sfx') { ST.sfx = t.checked; save(); }
  };
}
function soundsGuide() {
  const Lg = L();
  openSheet(`<h2>Prononciation</h2><div class="tip">${Lg.soundsNote}</div><table class="g"><tr><th>Écrit</th><th>Son</th><th>Comment le faire</th></tr>${Lg.sounds.map(([a, b, c]) => `<tr><td class="t">${esc(a)}</td><td class="${/[؀-ۿ]/.test(b) ? 'ar' : ''}" style="${/[؀-ۿ]/.test(b) ? 'font-size:20px' : ''}">${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</table>
  ${ST.lang === 'kab' ? `<p class="mut" style="font-size:14px">Sous chaque mot, l'aide « se dit » applique ces règles automatiquement : c'est une approximation. Pour une vraie voix, ajoute l'audio d'un proche sur chaque mot (bouton « Mon audio » dans les guides d'unité), ou écoute des natifs sur Forvo et Tatoeba.</p>` : ''}`);
}
function alphaGuide() {
  const letters = DB.msa.units.filter(u => u.kind === 'letters').flatMap(u => u.items).filter(i => [...i.t].length === 1);
  openSheet(`<h2>L'alphabet arabe</h2><p class="mut" style="font-size:14px;margin-top:-4px">Touche une lettre pour voir ses formes et l'entendre. On lit de droite à gauche.</p><div class="alpha">${letters.map(it => `<button data-al="${esc(it.id)}"><span class="ar" lang="ar">${esc(it.t)}</span><small>${esc(it.tr.split(' · ')[1] || '')}</small></button>`).join('')}</div><div id="al-d"></div>`,
  r => r.querySelector('.alpha').addEventListener('click', e => {
    const b = e.target.closest('[data-al]'); if (!b) return; const it = DB.msa.byId[b.dataset.al]; hear(it);
    $('#al-d', r).innerHTML = `<div class="card" style="margin-top:14px;text-align:center"><b style="font-size:18px">${esc(it.tr)}</b><div class="mut">${esc(it.f)}</div>${letterForms(it.t)}<div style="margin-top:12px">${spkBtn(it, 'sm')}</div></div>`;
    $('#al-d', r).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
}
const NOJOIN = new Set(['ا', 'د', 'ذ', 'ر', 'ز', 'و']);
function letterForms(ch) {
  const z = '‍', nj = NOJOIN.has(ch);
  const f = nj ? [['isolée', ch], ['attachée', z + ch]] : [['isolée', ch], ['début', ch + z], ['milieu', z + ch + z], ['fin', z + ch]];
  return `<div class="forms" dir="rtl">${f.map(([n, c]) => `<div><span class="ar" lang="ar">${c}</span>${n}</div>`).join('')}</div>`;
}
function gramGuide() {
  const Lg = L();
  let h = `<h2>Grammaire</h2>` + Lg.grammar.map(g => `<h3 style="font-size:17px;margin:18px 0 6px">${esc(g.t)}</h3><table class="g">${g.rows.map(([a, b]) => `<tr><td class="t ${/[؀-ۿ]/.test(a) ? 'ar' : ''}" ${/[؀-ۿ]/.test(a) ? 'style="font-size:19px"' : ''}>${esc(ST.lang === 'kab' && !SET().std ? simp(a) : a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>`).join('');
  const C = Lg.conj || (Lg.drills && Lg.drills.conj);
  if (C) {
    const vs = Object.keys(C.verbs);
    h += `<h3 style="font-size:17px;margin:22px 0 8px">Conjugaison</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><select class="inp" id="cj-v" style="min-height:48px;font-size:16px">${vs.map(v => `<option>${esc(ST.lang === 'kab' ? simp(v) : v)}</option>`).join('')}</select><select class="inp" id="cj-t" style="min-height:48px;font-size:16px"></select></div><div id="cj-tab"></div>`;
  }
  openSheet(h, r => {
    if (!C) return;
    const vs = Object.keys(C.verbs), sv = $('#cj-v', r), st = $('#cj-t', r);
    const draw = () => {
      const v = vs[sv.selectedIndex], ts = Object.keys(C.tenses).filter(t => C.verbs[v][t]); const keep = st.value;
      st.innerHTML = ts.map(t => `<option value="${t}">${esc(C.tenses[t])}</option>`).join(''); if (ts.includes(keep)) st.value = keep;
      $('#cj-tab', r).innerHTML = conjTable(C, v, st.value, -1, ST.lang);
    };
    sv.onchange = draw; st.onchange = draw; draw();
  });
}
function mineGuide() {
  const lbl = ST.lang === 'kab' ? 'En kabyle' : ST.lang === 'souf' ? 'En lettres latines (ex. wech7alek)' : 'En arabe ou en translittération';
  const sl = ST.lang === 'souf' ? 'En écriture arabe (facultatif)' : MSAF(ST.lang) ? 'Translittération (facultatif)' : '';
  const list = () => P().mine.map(m => `<li><span><b class="tm">${esc(m.t)}</b>${m.s ? `<span class="ts">${esc(m.s)}</span>` : ''}<div class="fr">${esc(m.f)}</div>${m.n ? `<div class="nt">${esc(m.n)}</div>` : ''}</span><span class="acts"><button class="mini" data-del="${esc(m.id)}">${I('trash')}</button></span></li>`).join('') || '<li class="mut">Aucun mot pour l’instant.</li>';
  openSheet(`<h2>Mes mots · ${esc(L().name)}</h2><p class="mut" style="font-size:14px;margin-top:-4px">Les mots entendus en famille, ou une correction d'un proche. Ils entrent tout de suite dans tes révisions et tes jeux.</p>
  <form id="mf"><label class="field">En français<input id="m-f" required></label><label class="field">${esc(lbl)}<input id="m-t" required autocapitalize="off" spellcheck="false" ${MSAF(ST.lang) ? 'dir="auto"' : ''}></label>
  ${sl ? `<label class="field">${esc(sl)}<input id="m-s" autocapitalize="off" spellcheck="false" ${ST.lang === 'souf' ? 'dir="rtl"' : ''}></label>` : ''}<label class="field">Note (facultatif)<input id="m-n"></label>
  <button class="btn wide">${I('plus')}Ajouter</button></form><ul class="wl" id="m-l" style="margin-top:14px">${list()}</ul>`,
  r => {
    $('#mf', r).onsubmit = e => {
      e.preventDefault(); const m = { id: 'm' + Date.now(), t: $('#m-t', r).value.trim(), f: $('#m-f', r).value.trim(), n: $('#m-n', r).value.trim(), s: ($('#m-s', r) || { value: '' }).value.trim() };
      if (MSAF(ST.lang) && !/[؀-ۿ]/.test(m.t) && !m.s) { m.s = m.t; }
      P().mine.unshift(m); P().srs[m.id] = { b: 1, due: Date.now(), ok: 0, ko: 0 }; save(); e.target.reset(); $('#m-l', r).innerHTML = list(); toast(`${I('check')} Ajouté`); renderTop();
    };
    $('#m-l', r).onclick = e => { const b = e.target.closest('[data-del]'); if (!b) return; if (b.dataset.sure) { P().mine = P().mine.filter(x => x.id !== b.dataset.del); delete P().srs[b.dataset.del]; save(); $('#m-l', r).innerHTML = list(); } else { b.dataset.sure = 1; b.textContent = 'Supprimer ?'; b.classList.add('f'); } };
  });
}
async function shareFiles(files, title) {
  if (/iPhone|iPad|Android/i.test(navigator.userAgent)) try { if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, title }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  files.forEach(f => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); });
}
/* État du mode hors connexion, demandé au service worker */
function swAsk(m) { return new Promise(res => { const c = navigator.serviceWorker && navigator.serviceWorker.controller; if (!c) return res(null); const ch = new MessageChannel(); ch.port1.onmessage = e => res(e.data); c.postMessage(m, [ch.port2]); setTimeout(() => res(null), 4000); }); }
const introSel = () => window.INTRO && INTRO.list.some(l => l[0] === ST.introA) ? ST.introA : 'tapis';
function introSheet() {
  const row = ([k, n, d]) => { const on = introSel() === k; return `<div class="inrow ${on ? 'on' : ''}"><button class="see" data-in="${k}"><span class="ic">${I(k === 'non' ? 'x' : 'play')}</span><span><b>${n}</b><small>${d}</small></span></button><button class="kp" data-kp="${k}" aria-pressed="${on}">${on ? 'Choisie' : 'Choisir'}</button></div>`; };
  openSheet(`<h2>Animation d’entrée</h2><p class="mut" style="margin-top:-4px;font-size:14px">Touche le tapis pour le revoir.</p><div id="in-l">${INTRO.list.map(row).join('')}</div>`, r => {
    $('#in-l', r).onclick = e => { const k = e.target.closest('[data-kp]'), b = e.target.closest('[data-in]'); if (k) { ST.introA = k.dataset.kp; save(); $('#in-l', r).innerHTML = INTRO.list.map(row).join(''); } else if (b) playIntro(b.dataset.in); };
  });
}
let OFFT = 0;
async function offlineCard() {
  clearTimeout(OFFT); const s = await swAsk({ t: 'status' }), el = $('#offl'); if (!el) return;
  if (!s || !s.all) { el.innerHTML = '<p class="mut" style="margin:0;font-size:14px">Le mode hors connexion se prépare à la prochaine ouverture.</p>'; return; }
  const mo = x => Math.round(x / 1e6), a = s.have + s.mhave, b = s.all + s.mall, ok = a >= b;
  el.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px"><span>${ok ? 'Tout est gardé sur le téléphone' : s.have >= s.all ? 'Leçons et Coran prêts sans internet' : 'Préparation des leçons et du Coran'}</span><span class="mut">${mo(a)} / ${mo(b)} Mo</span></div><div class="prog"><i style="width:${a / b * 100}%"></i></div>${ok ? '' : `<button class="btn ghost wide" id="offl-b" style="margin-top:12px" ${s.busy ? 'disabled' : ''}>${s.busy ? 'Téléchargement en cours…' : 'Tout télécharger, récitation comprise (Wi-Fi conseillé)'}</button>`}<p class="mut" style="font-size:12.5px;margin:8px 0 0">La récitation audio des sourates longues reste en ligne.</p>`;
  const bt = $('#offl-b'); if (bt) bt.onclick = () => { navigator.serviceWorker.controller.postMessage({ t: 'fill', big: true }); bt.disabled = true; bt.textContent = 'Téléchargement en cours…'; OFFT = setTimeout(offlineCard, 1500); };
  if (s.busy) OFFT = setTimeout(offlineCard, 2000);
}
function backupGuide() {
  openSheet(`<h2>Sauvegarde</h2><p class="mut" style="font-size:14px">Garde un fichier de sauvegarde (Fichiers, Drive, message à toi-même…) : il contient ta progression et tes voix enregistrées. Il sert aussi à tout passer sur un autre téléphone.</p>
  <div style="display:grid;gap:10px;margin:10px 0 16px"><button class="btn wide" id="bk-f" disabled>Préparation…</button><label class="btn ghost wide">${I('upload')}Restaurer un fichier<input type="file" id="bk-i" accept=".json,.txt,application/json,text/plain" hidden></label></div>
  <p class="mut" style="font-size:14px">Ou en texte à copier-coller (progression seule, sans les voix) :</p>
  <textarea class="inp" id="bk" rows="5" style="font-size:13px;font-family:ui-monospace,monospace" spellcheck="false"></textarea>
  <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap"><button class="btn" id="bk-c">Copier</button><button class="btn ghost" id="bk-r">Restaurer</button></div><p class="mut" id="bk-m" style="font-size:14px"></p>`,
  r => {
    $('#bk', r).value = JSON.stringify(ST);
    $('#bk-c', r).onclick = async () => { try { await navigator.clipboard.writeText($('#bk', r).value); $('#bk-m', r).textContent = 'Copié dans le presse-papiers.'; } catch (e) { $('#bk', r).select(); $('#bk-m', r).textContent = 'Texte sélectionné : copie-le à la main.'; } };
    const say = t => { $('#bk-m', r).textContent = t; toast(t); };
    const back = async txt => {
      let o; try { o = JSON.parse(txt); const v = o._voix; delete o._voix; restoreST(o); o = v; saveNow(); mirror(); render(); } catch (e) { say('Ce contenu ne ressemble pas à une sauvegarde.'); return; }
      try { const n = await restoreVoices(o); say(n ? `Progression et ${n} voix restaurées.` : 'Progression restaurée.'); } catch (e) { say('Progression restaurée, mais pas les voix. Garde bien ton fichier et réessaie.'); }
    };
    $('#bk-r', r).onclick = () => back($('#bk', r).value);
    $('#bk-i', r).onchange = async e => { const f = e.target.files[0]; if (f) back(await f.text()); };
    const bf = $('#bk-f', r); let file = null;   // préparé d'avance : le partage doit partir tout de suite quand on touche le bouton
    fullBackup().then(b => { file = new File([b.json], `racines-sauvegarde-${today()}.json`, { type: 'application/json' }); bf.disabled = false; bf.innerHTML = `${I('save')}Enregistrer le fichier${b.n ? ` (avec ${b.n} voix)` : ''}`; }).catch(() => { file = new File([JSON.stringify(ST)], `racines-sauvegarde-${today()}.json`, { type: 'application/json' }); bf.disabled = false; bf.innerHTML = `${I('save')}Enregistrer sans les voix`; $('#bk-m', r).textContent = 'Les voix n’ont pas pu être lues : ce fichier contient seulement la progression.'; });
    bf.onclick = () => file && shareFiles([file], 'Sauvegarde Racines');
  });
}

/* ======================================================================
   SÉANCES D'EXERCICES
   ====================================================================== */
let SES = null;
const ses = $('#ses'), sBody = $('#ses-body'), sFoot = $('#ses-foot'), sFin = $('#ses-fin');
function openSes() { ses.hidden = false; document.body.style.overflow = 'hidden'; }
let REC_STOP = null;
function closeSes() { if (REC_STOP) { REC_STOP(); REC_STOP = null; } try { vrecStop(true); } catch (e) { } if (SES && SES.timer) clearInterval(SES.timer); SES = null; ses.hidden = true; sFin.innerHTML = ''; sBody.innerHTML = ''; sBody.onclick = null; sFin.onclick = null; wake(false); document.body.style.overflow = ''; try { speechSynthesis.cancel(); } catch (e) { } render(); }
$('#ses-x').onclick = () => {
  if (SES && SES.kind === 'rc' && SES.stopAsk && SES.stopAsk()) return;   // récitation en cours : on montre d'abord le résultat
  if (SES && ['lesson', 'defi', 'review', 'practice', 'gram', 'dialog', 'place', 'nat', 'sit', 'today', 'sons', 'prov', 'sura', 'tj', 'pron', 'hq'].includes(SES.kind) && SES.i > 1 && !SES.ended) {
    openSheet(`<h2>Quitter la séance ?</h2><p class="mut">Ce que tu as fait dans cette séance ne sera pas compté.</p><div style="display:grid;gap:10px;margin-top:16px"><button class="btn wide" data-close>Continuer la séance</button><button class="btn ghost wide" id="q-y">Quitter</button></div>`, r => { $('#q-y', r).onclick = () => { closeSheet(); closeSes(); }; });
  } else closeSes();
};
const langName = () => L().name.toLowerCase().replace('arabe littéraire', 'arabe');
function distract(it, n, key) {
  const same = it.letter ? allItems().filter(x => x.letter) : allItems().filter(x => !x.letter);
  const seen = new Set([key(it)]), out = [], nf = norm(it.f), nt = norm(it.t);
  const pref = shuf(same.filter(x => x.u === it.u && x.sent === it.sent)).concat(shuf(same.filter(x => x.sent === it.sent)), shuf(same));
  for (const x of pref) { if (out.length >= n) break; const k = key(x); if (!seen.has(k) && x.id !== it.id && norm(x.f) !== nf && (it.letter || mainText(x) !== mainText(it)) && !(norm(x.t) === nt && x.f === it.f)) { seen.add(k); out.push(x); } }
  return out;
}
/* n éléments sans doublon de mot ni de traduction (sinon une paire juste serait refusée) */
function distinct(list, n) { const a = new Set(), b = new Set(), o = []; for (const x of list) { const t = mainText(x), f = norm(it2f(x)); if (o.length >= n) break; if (a.has(t) || b.has(f)) continue; a.add(t); b.add(f); o.push(x); } return o; }
function exTypes(it, allow) {
  let t = ['t2f', 'f2t'];
  if (canHear(it)) t.push('listen');
  if (!it.letter) { t.push('speak'); if (String(it.t).length <= 40) t.push('write'); if (it.sent && mainTok(it).length >= 2) t.push('build', 'build'); }
  if ((it.lvl || 1) >= 2 && !it.letter) { if (String(it.t).length <= 40) t.push('write'); if (it.sent && mainTok(it).length >= 2) t.push('build'); t.push('f2t'); }
  if (imgOf(it)) t.push('imot', 'moti', 'moti');
  if (allow) t = t.filter(x => allow.includes(x));
  return t.length ? t : ['t2f'];
}
/* ---------- un mot, une image (images.js) ---------- */
const imgOf = it => window.IMAGES && it && !it.pseudo ? IMAGES.pour(it) : null;
const vig = (it, petit) => { const k = imgOf(it); return k ? IMAGES.html(k, petit) : ''; };
/* d'autres mots dont l'image est différente */
function distractImg(it, n) { const k = new Set([imgOf(it)]), w = new Set([mainText(it)]), out = [], G = IMAGES.jumelles, gr = G.has(imgOf(it)), all = allItems().filter(x => x.id !== it.id && imgOf(x)); for (const x of shuf(all.filter(x => x.u === it.u)).concat(shuf(all.filter(x => x.sent === it.sent)), shuf(all))) { if (out.length >= n) break; const i = imgOf(x), t = mainText(x); if (k.has(i) || w.has(t) || (gr && G.has(i))) continue; k.add(i); w.add(t); out.push(x); } return out; }
function mkSteps(items, mode) {
  const st = [];
  if (mode === 'lesson') {
    items.forEach((it, i) => {
      st.push({ type: 'intro', it });
      st.push({ type: pick(exTypes(it).filter(t => imgOf(it) ? t === 'moti' || t === 'imot' : t === 't2f' || t === 'listen')) || 't2f', it });
      if (i % 2 === 1) st.push({ type: 'f2t', it: items[i - 1] });
    });
    if (items.length >= 3) st.push({ type: 'pairs', items: distinct(shuf(items), 5) });
    const tail = items.map(it => ({ type: pick(exTypes(it).filter(t => t !== 't2f')), it }));
    const old = shuf(learned().filter(x => !items.includes(x) && x.letter === items[0].letter)).slice(0, 2).map(it => ({ type: pick(exTypes(it)), it }));
    st.push(...shuf(tail.concat(old)));
  } else {
    const allow = mode === 'review' ? null : mode;
    items.forEach(it => st.push({ type: pick(exTypes(it, allow)), it }));
    if (!allow && items.length >= 5) st.splice(Math.min(4, st.length), 0, { type: 'pairs', items: distinct(shuf(items), 5) });
  }
  return st;
}
function startSes(kind, steps, meta = {}) {
  if (!steps.length) { toast('Pas encore assez de mots pour cet exercice'); return; }
  SES = Object.assign({ kind, steps, i: 0, ok: 0, ko: 0, xp: 0, combo: 0, best: 0, t0: Date.now(), retried: new Set(), wrong: [], strong: kind !== 'lesson' }, meta);
  openSes(); renderStep();
}
function startLesson(u, i) {
  const items = lessonsOf(u)[i];
  startSes('lesson', mkSteps(items, 'lesson'), { key: u.id + ':' + i, items, title: u.title, unit: u, li: i });
}
function startDefi(u) {
  const items = shuf(u.items);
  const steps = items.map(it => ({ type: pick(exTypes(it).filter(t => t !== 'speak')), it }));
  steps.splice(5, 0, { type: 'pairs', items: distinct(items, 5) });
  startSes('defi', steps, { key: u.id + ':defi', title: 'Défi : ' + u.title, unit: u });
}
function startReview() {
  let items = dueItems().sort((a, b) => srsGet(a).due - srsGet(b).due).slice(0, 15);
  if (!items.length) { toast('Rien à revoir pour le moment : bravo !'); return; }
  startSes('review', mkSteps(shuf(items), 'review'), { title: 'Révision' });
}
function startPractice(items, title, allow) {
  if (!items.length) return;
  startSes('practice', allow ? items.map(it => ({ type: pick(exTypes(it, allow)), it })) : mkSteps(shuf(items).slice(0, 15), 'review'), { title });
}
function startPlacement() {
  const steps = [];
  [1, 2, 3].forEach(l => {
    const pool = shuf(D().units.filter(u => (u.lvl || 1) === l && u.kind !== 'letters').flatMap(u => u.items));
    pool.slice(0, 5).forEach((it, k) => steps.push({ type: l === 1 ? (k % 2 ? 'f2t' : 't2f') : (it.sent && k % 2 ? 'build' : k % 2 ? 'f2t' : 't2f'), it, lvl: l }));
  });
  startSes('place', steps, { title: 'Test de niveau', noRetry: true, strong: false });
}
function setProg() {
  $('#ses-prog').style.width = (SES.i / SES.steps.length * 100) + '%';
  $('#ses-combo').innerHTML = SES.combo >= 3 ? I('flame') + SES.combo : '';
}
function footBtn(label, cls = '', id = 'fb-go', dis = false) { return `<button class="btn wide ${cls}" id="${id}" ${dis ? 'disabled' : ''}>${label}</button>`; }
function setFoot(html, state = '') { sFoot.className = 'sfoot ' + state; sFin.innerHTML = html; }
function renderStep() {
  const s = SES.steps[SES.i]; setProg(); sBody.parentElement.scrollTop = 0;
  SES.answered = false;
  ({ imot: rImot, moti: rMoti, intro: rIntro, t2f: rT2F, f2t: rF2T, listen: rListen, pairs: rPairs, write: rWrite, build: rBuild, speak: rSpeak, gq: rGQ, gtype: rGQ })[s.type](s);
}
function nextStep() { if (!SES) return; SES.i++; if (SES.i >= SES.steps.length) finish(); else renderStep(); }
const GOOD = { qur: ['مَا شَاءَ اللّٰه !', 'Bravo !', 'Excellent !', 'بَارَكَ اللّٰهُ فِيكَ !', 'Parfait !'], kab: ['Ayuz !', 'Bravo !', 'Excellent !', 'Parfait !', 'Tu gères !'], souf: ['Sa77a !', 'Bravo !', 'Excellent !', 'Parfait !', 'Bel7ag, bravo !'], msa: ['أَحْسَنْتَ ! Bravo !', 'Excellent !', 'Parfait !', 'Bravo !', 'Tu gères !'] };
function answer(ok, it, extra = '') {
  if (SES.answered) return; SES.answered = true;
  const s = SES.steps[SES.i]; if (s.res == null) s.res = ok;
  if (ok) { SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); SES.xp += SES.retried.has(s) ? 1 : 2; sfx('ok'); }
  else {
    SES.ko++; SES.combo = 0; sfx('ko');
    if (it && !SES.wrong.includes(it)) SES.wrong.push(it);
    if (it && !s.retry && !SES.noRetry && s.type !== 'pairs') { const r = s.type === 'speak' && !it.pseudo ? { type: 't2f', it, retry: true } : Object.assign({}, s, { retry: true }); SES.retried.add(r); SES.steps.push(r); }
  }
  if (it && !it.pseudo && SES.kind !== 'lesson' && SES.kind !== 'place') srsAnswer(it, ok, SES.strong);
  setProg();
  const sol = it && !ok ? `<p>${M(it)} ${it.letter ? '' : `<span class="ts" style="display:inline">${esc(subText(it))}</span>`}<br><span class="mut">${esc(it.f)}</span></p>` : '';
  setFoot(`<div class="fbt"><span class="ic">${I(ok ? 'check' : 'x')}</span><div><h3>${ok ? esc(pick(GOOD[ST.lang])) : 'Pas tout à fait'}</h3>${extra}${sol}</div>${it ? `<span style="margin-left:auto">${spkBtn(it, 'sm')}</span>` : ''}</div>${footBtn('Continuer', ok ? 'okc' : 'koc')}`, ok ? 'good' : 'bad');
  $('#fb-go').onclick = nextStep; $('#fb-go').focus({ preventScroll: true });
}

/* --- Types d'exercices --- */
function rIntro(s) {
  const it = s.it, kind = it.letter ? 'Nouvelle lettre' : it.sent ? 'Nouvelle phrase' : 'Nouveau mot';
  sBody.innerHTML = `<div class="intro ${it.letter ? 'letter' : ''}">${vig(it) || `<span class="new">${kind}</span>`}${M(it)}${it.letter ? `<span class="ts">${esc(it.tr)}</span>` : Sx(it)}
    <div class="fr">${esc(it.f)}</div>${it.n ? `<div class="nt">${esc(it.n)}</div>` : ''}
    ${it.letter && [...it.t].length === 1 ? letterForms(it.t) : ''}
    ${ctxOf(it).length ? `<div class="ctx"><b>Dans une phrase</b>${ctxOf(it).map(c => `<p>${M(c)}<span class="mut">${esc(c.f)}</span></p>`).join('')}</div>` : ''}
    <div class="acts">${spkBtn(it)}${canHear(it) ? spkBtn(it, '', true) : ''}</div>
    ${voiceCredit(it) ? `<p class="credit">${esc(voiceCredit(it))}</p>` : ''}
    ${ctxAudio(it) ? `<div class="ctx ctxa"><b>${ctxBtn(it, 'sm')} Entends-le dans une phrase</b><p><span ${it.lang === 'kab' ? 'lang="kab"' : 'lang="ar" dir="rtl" class="ar"'}>${esc(it.lang === 'kab' && !SET().std ? simp(ctxAudio(it).s) : ctxAudio(it).s)}</span>${ctxAudio(it).fr ? `<span class="mut">${esc(ctxAudio(it).fr)}</span>` : ''}</p><span class="credit">Voix : ${esc(ctxAudio(it).u)} · ${esc(ctxAudio(it).src || 'Tatoeba')} · ${esc(ctxAudio(it).lic)}</span></div>` : ''}
    ${!canHear(it) && !ctxAudio(it) && it.lang === 'kab' ? `<p class="mut" style="font-size:13px;margin-top:14px">Lis l'aide « se dit » à voix haute. Tu peux ajouter l'audio d'un proche depuis le guide de l'unité.</p>` : ''}</div>`;
  if (window.IMAGES) IMAGES.lance(sBody);
  setFoot(footBtn('Continuer'));
  $('#fb-go').onclick = () => { sfx('tap'); nextStep(); };
  if (!hear(it) && ctxAudio(it)) hearCtx(ctxAudio(it));
}
function optsHTML(list, fn) { return `<div class="opts">${list.map((x, i) => `<button class="opt" data-o="${i}"><span class="k">${i + 1}</span>${fn(x)}</button>`).join('')}</div>`; }
function mcq(s, head, q, list, fn, correctIdx, after) {
  sBody.innerHTML = `<div class="qh">${head}</div>${q}${optsHTML(list, fn)}`;
  setFoot(`<p class="mut" style="text-align:center;margin:6px 0">Touche la bonne réponse</p>`);
  sBody.querySelector('.opts').onclick = e => {
    const b = e.target.closest('.opt'); if (!b || SES.answered) return; const i = +b.dataset.o, ok = i === correctIdx;
    $$('.opt', sBody).forEach((o, j) => { if (j === correctIdx) o.classList.add('ok'); else if (j === i) o.classList.add('ko'); else o.classList.add('dim'); });
    answer(ok, s.it); after && after();
  };
}
function rT2F(s) {
  const it = s.it, ds = distract(it, 3, x => x.f), list = shuf([it, ...ds]);
  mcq(s, it.letter ? 'Quel son fait cette lettre ?' : 'Que veut dire…', `<div class="qbig">${spkBtn(it)}<span>${M(it)}${it.letter || (it.lvl || 1) > 1 ? '' : Sx(it)}</span></div>`, list, x => `<span>${esc(x.f)}</span>`, list.indexOf(it));
  hear(it);
}
function rF2T(s) {
  const it = s.it, ds = distract(it, 3, x => mainText(x)), list = shuf([it, ...ds]);
  mcq(s, it.letter ? 'Quelle lettre fait ce son ?' : `Comment dit-on en ${langName()}…`, `<div class="qbig"><span class="fr">${esc(it.f)}</span></div>`, list, x => `<span>${M(x)}${x.letter || (it.lvl || 1) > 2 ? '' : Sx(x)}</span>`, list.indexOf(it), () => hear(it));
}
/* l'image, sans un mot de français : trouve comment ça se dit */
function rImot(s) {
  const it = s.it, list = shuf([it, ...distractImg(it, 3)]); if (list.length < 3) { s.type = 'f2t'; return rF2T(s); }
  mcq(s, `Comment dit-on en ${langName()} ?`, `<div class="qimg">${vig(it)}</div>`, list, x => `<span>${M(x)}${(it.lvl || 1) > 2 ? '' : Sx(x)}</span>`, list.indexOf(it), () => hear(it)); IMAGES.lance(sBody);
}
/* le mot dit et écrit : touche la bonne image */
function rMoti(s) {
  const it = s.it, list = shuf([it, ...distractImg(it, 3)]); if (list.length < 4) { s.type = 't2f'; return rT2F(s); }
  sBody.innerHTML = `<div class="qh">Touche la bonne image</div><div class="qbig qmi">${spkBtn(it)}<span>${M(it)}${(it.lvl || 1) > 1 ? '' : Sx(it)}</span></div><div class="oimg">${list.map((x, i) => `<button class="oi" data-o="${i}" aria-label="Image ${i + 1}">${vig(x, 1)}<span class="oil"></span></button>`).join('')}</div>`;
  setFoot(`<p class="mut" style="text-align:center;margin:6px 0">Touche la bonne réponse</p>`); IMAGES.lance(sBody);
  sBody.querySelector('.oimg').onclick = e => { const b = e.target.closest('.oi'); if (!b || SES.answered) return; const j = +b.dataset.o, c = list.indexOf(it); $$('.oi', sBody).forEach((o, i) => { o.classList.add(i === c ? 'ok' : i === j ? 'ko' : 'dim'); if (i === c || i === j) $('.oil', o).textContent = it2f(list[i]); }); answer(j === c, it); };
  hear(it);
}
function rListen(s) {
  const it = s.it, ds = distract(it, 3, x => mainText(x)), list = shuf([it, ...ds]);
  mcq(s, 'Qu’entends-tu ?', `<div class="qbig" style="justify-content:center">${spkBtn(it)}${spkBtn(it, '', true)}</div>`, list, x => `<span>${M(x)}</span>`, list.indexOf(it));
  hear(it);
}
function rPairs(s) {
  const its = s.items, L1 = shuf(its), R1 = shuf(its);
  sBody.innerHTML = `<div class="qh">Associe les paires</div><div class="pairs"><div class="opts">${L1.map(x => `<button class="opt" data-p="${esc(x.id)}" data-s="l">${M(x)}</button>`).join('')}</div><div class="opts">${R1.map(x => `<button class="opt" data-p="${esc(x.id)}" data-s="r">${esc(it2f(x))}</button>`).join('')}</div></div>`;
  setFoot(`<p class="mut" style="text-align:center;margin:6px 0">Touche un mot à gauche, puis sa traduction à droite</p>`);
  let sel = null, left = its.length, err = 0;
  sBody.querySelector('.pairs').onclick = e => {
    const b = e.target.closest('.opt'); if (!b || b.classList.contains('gone')) return;
    if (b.dataset.s === 'l') { const it = findIt(b.dataset.p, ST.lang); if (it) hear(it); }
    if (!sel || sel.dataset.s === b.dataset.s) { $$('.opt.sel', sBody).forEach(o => o.classList.remove('sel')); sel = b; b.classList.add('sel'); sfx('tap'); return; }
    if (sel.dataset.p === b.dataset.p) { [sel, b].forEach(o => { o.classList.remove('sel'); o.classList.add('ok'); setTimeout(() => { o.classList.remove('ok'); o.classList.add('gone'); }, 250); }); sfx('ok'); left--; SES.combo++; SES.best = Math.max(SES.best, SES.combo); setProg(); }
    else { [sel, b].forEach(o => { o.classList.remove('sel'); o.classList.add('ko'); setTimeout(() => o.classList.remove('ko'), 400); }); sfx('ko'); err++; SES.combo = 0; setProg(); }
    sel = null;
    if (!left) setTimeout(() => { if (!SES) return; SES.answered = false; SES.xp += Math.max(1, 5 - err); err ? (SES.ko++, SES.ok++) : SES.ok++; SES.answered = true; setFoot(`<div class="fbt"><span class="ic">${I('check')}</span><div><h3>${err ? 'Toutes les paires !' : 'Sans faute !'}</h3><p>${err ? `${err} erreur${err > 1 ? 's' : ''} en route` : 'Bien joué'}</p></div></div>${footBtn('Continuer', 'okc')}`, 'good'); $('#fb-go').onclick = nextStep; sfx('win'); }, 300);
  };
}
const it2f = x => x.letter ? x.f.split(' (')[0] : x.f;
function rWrite(s) {
  const it = s.it, hint = it.lang === 'kab' ? 'Écriture simplifiée ou standard, les deux sont acceptées.' : it.lang === 'souf' ? 'En lettres latines (3, 7, gh…) ou en arabe.' : 'En translittération (ex. choukran) ou en arabe.';
  sBody.innerHTML = `<div class="qh">Écris en ${langName()}</div><div class="qbig"><span class="fr">${esc(it.f)}</span></div><input class="inp" id="w-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" dir="auto" placeholder="Ta réponse"><p class="mut" style="font-size:13px;margin-top:8px">${esc(hint)}</p>`;
  setFoot(footBtn('Vérifier', '', 'fb-go', true));
  const inp = $('#w-in'), go = $('#fb-go');
  inp.oninput = () => go.disabled = !inp.value.trim();
  const check = () => { if (!inp.value.trim() || SES.answered) return; const r = checkTyped(inp.value, answers(it)); inp.blur(); answer(r.ok, it, r.ok && !r.exact ? `<p>Presque parfait : ${M(it)}</p>` : ''); if (r.ok) hear(it); };
  go.onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
  setTimeout(() => inp.focus(), 60);
}
function rBuild(s) {
  const it = s.it, toks = mainTok(it), ar = isAr(it);
  const others = shuf(allItems().filter(x => x.sent && x.id !== it.id)).flatMap(x => mainTok(x)).filter(w => !toks.includes(w));
  const bank = shuf(toks.map((w, i) => ({ w, i })).concat([...new Set(others)].slice(0, Math.min(3, Math.max(2, 6 - toks.length))).map((w, i) => ({ w, i: 100 + i }))));
  sBody.innerHTML = `<div class="qh">${esc(s.head || 'Traduis cette phrase')}</div><div class="qbig">${s.pre ? `<span>${s.pre}</span>` : `<span class="fr">${esc(it.f)}</span>`}</div><div class="build" id="b-out" ${ar ? 'dir="rtl"' : ''}></div><div class="bank" id="b-bank" ${ar ? 'dir="rtl"' : ''}>${bank.map((b, k) => `<button class="wt ${ar ? 'ar' : ''}" data-k="${k}">${esc(b.w)}</button>`).join('')}</div>`;
  setFoot(footBtn('Vérifier', '', 'fb-go', true));
  const out = [], go = $('#fb-go');
  const draw = () => { $('#b-out').innerHTML = out.map(k => `<button class="wt ${ar ? 'ar' : ''}" data-r="${k}">${esc(bank[k].w)}</button>`).join(''); $$('#b-bank .wt').forEach(b => b.classList.toggle('used', out.includes(+b.dataset.k))); go.disabled = !out.length; };
  $('#b-bank').onclick = e => { const b = e.target.closest('.wt'); if (!b || SES.answered || b.classList.contains('used')) return; out.push(+b.dataset.k); sfx('tap'); draw(); };
  $('#b-out').onclick = e => { const b = e.target.closest('.wt'); if (!b || SES.answered) return; out.splice(out.indexOf(+b.dataset.r), 1); draw(); };
  go.onclick = () => { const ok = out.map(k => bank[k].w).join(' ') === toks.join(' '); answer(ok, it, s.why ? `<p>${esc(s.why)}</p>` : ''); if (!it.pseudo) hear(it); };
}
/* Enregistreur simple pour « compare ta voix » */
const VREC = { rec: null, stream: null, url: null };
async function vrecStart() {
  vrecStop(true);
  VREC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const ch = []; VREC.rec = new MediaRecorder(VREC.stream);
  VREC.rec.ondataavailable = e => e.data.size && ch.push(e.data);
  return new Promise(res => { VREC.rec.onstop = () => { try { VREC.stream.getTracks().forEach(t => t.stop()); } catch (e) { } VREC.stream = null; const b = new Blob(ch, { type: VREC.rec.mimeType || 'audio/mp4' }); if (VREC.url) URL.revokeObjectURL(VREC.url); VREC.url = URL.createObjectURL(b); VREC.blob = b; res(b); }; VREC.rec.start(); });
}
function vrecStop(silent) { try { if (VREC.rec && VREC.rec.state === 'recording') { if (silent) VREC.rec.onstop = null; VREC.rec.stop(); } } catch (e) { } if (silent) { try { VREC.stream && VREC.stream.getTracks().forEach(t => t.stop()); } catch (e) { } VREC.stream = null; } }
function vrecPlayMine(onend) { if (!VREC.url) return; try { if (curAudio) { curAudio.onended = null; curAudio.pause(); } curAudio = mkAudio(VREC.url); curAudio.onended = onend || null; curAudio.play().catch(() => { }); } catch (e) { } }
function hearThen(it, cb) {
  const src = audioSrc(it);
  if (src) { qStop(); curAudio = mkAudio(src); curAudio.onended = cb; playA(cb); return; }
  if (HAS_TTS && LANGS[it.lang].tts && ttsText(it)) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(ttsText(it)); if (VOICE) { u.voice = VOICE; u.lang = VOICE.lang; } u.rate = .85; u.onend = () => setTimeout(cb, 250); speechSynthesis.speak(u); return; } catch (e) { } }
  cb && cb();
}
function compareVoices(it) { hearThen(it, () => setTimeout(() => vrecPlayMine(), 350)); }
const MIC_OK = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function rSpeak(s) {
  const it = s.it; let recording = false; VREC.url = null; VREC.blob = null;
  sBody.innerHTML = `<div class="qh">Dis-le à voix haute en ${langName()}</div><div class="qbig"><span class="fr">${esc(it.f)}</span></div><div class="spkbox">${MIC_OK() ? `<button class="recb" id="sp-mic" aria-label="M’enregistrer">${I('mic')}</button><p class="mut" id="sp-msg">Touche le micro, dis la phrase, puis touche à nouveau. Tu pourras comparer ta voix avec le modèle.</p>` : `<div class="mic">${I('mic')}</div><p class="mut">Prononce la phrase, puis compare avec la réponse.</p>`}<div id="sp-rev"></div><div id="sp-cmp"></div></div>`;
  const showCmp = () => { const c = $('#sp-cmp'); if (!c || !VREC.url) return; c.innerHTML = `<div class="cmpbar"><button class="mini f" id="sp-c">${I('scale')}Comparer (modèle puis toi)</button><button class="mini" id="sp-me">${I('play')}Ma voix</button></div>`; $('#sp-c').onclick = () => compareVoices(it); $('#sp-me').onclick = () => vrecPlayMine(); };
  if ($('#sp-mic')) $('#sp-mic').onclick = async () => {
    if (recording) { recording = false; vrecStop(); return; }
    try { recording = true; $('#sp-mic').classList.add('on'); $('#sp-mic').innerHTML = I('x'); $('#sp-msg').textContent = 'J’écoute… touche pour arrêter';
      await vrecStart(); $('#sp-mic').classList.remove('on'); $('#sp-mic').innerHTML = I('mic'); $('#sp-msg').textContent = 'Enregistré ! Touche « Voir la réponse » puis compare.'; showCmp(); if ($('#sp-rev').innerHTML) compareVoices(it);
    } catch (e) { recording = false; toast('Micro refusé : autorise-le dans les réglages du téléphone'); }
  };
  setFoot(footBtn('Voir la réponse', '', 'fb-go'));
  $('#fb-go').onclick = () => {
    if (recording) { recording = false; vrecStop(); }
    $('#sp-rev').innerHTML = `<div class="reveal">${M(it)}${Sx(it)}<div style="display:flex;gap:10px;justify-content:center;margin-top:12px">${spkBtn(it)}${canHear(it) ? spkBtn(it, '', true) : ''}</div></div>`;
    if (VREC.url) { showCmp(); compareVoices(it); } else hear(it);
    setFoot(`<p style="text-align:center;margin:0 0 10px;font-weight:500">Tu l'as bien dit ?</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${footBtn('Pas encore', 'ghost', 'sp-n')}${footBtn('Oui !', '', 'sp-y')}</div>`);
    $('#sp-y').onclick = () => { vrecStop(true); answer(true, it); }; $('#sp-n').onclick = () => { vrecStop(true); answer(false, it); };
  };
}

/* --- Atelier de prononciation : compare ta voix, mot par mot --- */
function pronWorkshop() {
  let pool = learned().filter(i => !i.letter && canHear(i));
  if (pool.length < 5) pool = allItems().filter(i => !i.letter && canHear(i) && (i.lvl || 1) === 1);
  const steps = shuf(pool).slice(0, 8).map(it => ({ type: 'speak', it }));
  if (!steps.length) { toast('Pas encore de mots à travailler'); return; }
  startSes('pron', steps, { title: 'Atelier prononciation', strong: false, noRetry: true });
}

/* --- Fin de séance --- */
function finish() {
  SES.ended = true;
  const acc = Math.round(SES.ok / Math.max(1, SES.ok + SES.ko) * 100), secs = Math.round((Date.now() - SES.t0) / 1000);
  const perfect = SES.ko === 0;
  let title = 'Bien joué !', sub = '', bonus = 0;
  if (SES.kind === 'lesson') {
    P().done[SES.key] = today(); SES.items.forEach(srsLearn); bonus = 10 + (perfect ? 5 : 0);
    title = perfect ? 'Sans faute !' : 'Leçon terminée !'; sub = `${SES.items.length} ${SES.items[0].letter ? 'lettres' : 'mots'} ajoutés à tes révisions`;
  } else if (SES.kind === 'defi') {
    if (acc >= 80) { P().done[SES.key] = today(); bonus = 20; title = 'Couronne gagnée !'; sub = 'Cette unité est maîtrisée.'; }
    else { bonus = 5; title = 'Presque !'; sub = 'Il faut 80 % de bonnes réponses pour la couronne. Retente quand tu veux.'; }
  } else if (SES.kind === 'gram') { bonus = 5; ST.gramN = (ST.gramN || 0) + 1; title = acc >= 80 ? 'Atelier réussi !' : 'Atelier terminé !'; sub = SES.title; }
  else if (SES.kind === 'place') {
    const sc = [0, 1, 2, 3].map(l => SES.steps.filter(x => x.lvl === l && !x.retry).reduce((a, x) => a + (x.res ? 1 : 0), 0));
    let reach = 1; if (sc[1] >= 4) reach = 2; if (reach === 2 && sc[2] >= 4) reach = 3;
    const p = P(); p.lvlMax = Math.max(p.lvlMax || 1, reach); p.lvlView = reach;
    if (reach > 1) D().units.filter(u => (u.lvl || 1) < reach && u.kind !== 'letters').forEach(u => { lessonsOf(u).forEach((ls, i) => { p.done[u.id + ':' + i] = p.done[u.id + ':' + i] || today(); ls.forEach(it => { if (!p.srs[it.id]) p.srs[it.id] = { b: 3, due: Date.now() + (2 + Math.random() * 8) * DAY, ok: 1, ko: 0 }; }); }); });
    bonus = 10; title = `Niveau conseillé : ${reach}`; sub = `Niveau 1 : ${sc[1]}/5 · niveau 2 : ${sc[2]}/5 · niveau 3 : ${sc[3]}/5. ${reach > 1 ? 'Les niveaux d\u2019avant sont validés et passent en révision.' : 'On commence par les bases.'}`;
  }
  else if (SES.kind === 'sit') { bonus = 10; const p = P(); p.sitDone = p.sitDone || {}; if (acc >= 70) p.sitDone[SES.sit.id] = today(); title = acc >= 70 ? 'Situation maîtrisée !' : 'Bien essayé !'; sub = acc >= 70 ? SES.title : 'Refais le jeu de rôle pour la valider (70 %).'; }
  else if (SES.kind === 'hq') { bonus = 5; title = acc >= 80 ? 'Ma châ’ Allâh !' : 'Continue la révision !'; sub = `${SES.ok} bonnes réponses sur ${SES.steps.length} · ${SES.title}`; }
  else if (SES.kind === 'pron') { bonus = 5; title = 'Bel entraînement !'; sub = 'Réécoute-toi souvent : c’est en comparant qu’on progresse.'; }
  else if (SES.kind === 'tj') { bonus = 5; title = acc >= 80 ? 'Ma châ’ Allâh !' : 'Bon entraînement !'; sub = `${SES.ok} bonnes réponses sur ${SES.steps.length} · ${SES.title}`; }
  else if (SES.kind === 'sura') { bonus = 5; if (acc >= 80) qBump('dialog'); title = acc >= 80 ? 'Ma châ’ Allâh !' : 'Sourate travaillée !'; sub = `${SES.ok} mots compris sur ${SES.steps.length} · ${SES.title}`; }
  else if (SES.kind === 'today') { bonus = 15; P().todayDone = today(); title = 'Séance du jour terminée !'; sub = 'À demain pour la suivante.'; }
  else if (SES.kind === 'sons') { bonus = 5; title = acc >= 80 ? 'Belle oreille !' : 'Ça viendra !'; sub = `${SES.ok} sons reconnus sur ${SES.steps.length}`; }
  else if (SES.kind === 'prov') { bonus = 5; title = acc >= 80 ? 'Tu parles comme les anciens !' : 'Quiz terminé !'; sub = SES.title; }
  else if (SES.kind === 'nat') { bonus = 5; const p = P(); p.natSeen = p.natSeen || {}; SES.steps.forEach(x => { if (x.res && x.nat) p.natSeen[x.nat.id] = 1; }); title = acc >= 80 ? 'Oreille kabyle !' : 'Bien écouté !'; sub = `${SES.ok} phrase${SES.ok > 1 ? 's' : ''} comprise${SES.ok > 1 ? 's' : ''} sur ${SES.steps.length}`; }
  else if (SES.kind === 'story') { bonus = 10; P().dlg['story:' + SES.story.id] = today(); title = acc >= 75 ? 'Histoire comprise !' : 'Histoire lue !'; sub = SES.story.sub; }
  else { bonus = 5; title = 'Révision terminée !'; sub = 'Tes mots sont reprogrammés.'; }
  const xp = SES.xp + bonus; addXP(xp);
  qBump({ lesson: 'lesson', defi: 'lesson', review: 'review', practice: 'review', gram: 'gram', story: 'story', nat: 'review', sit: 'dialog', today: 'review', sons: 'review', prov: 'review', sura: 'gram', tj: 'gram', pron: 'review', hq: 'gram' }[SES.kind] || 'other');
  const newL = SES.kind === 'lesson' || SES.kind === 'defi' ? checkUnlock() : 0; if (newL) { P().lvlView = newL; setTimeout(() => toast(`${I('crown')} Niveau ${newL} débloqué : ${LVL[newL]} !`, 3500), 600); }
  save();
  const got = checkBadges({ perfect: perfect && SES.kind === 'lesson', combo: SES.best, lesson: SES.kind === 'lesson', story: SES.kind === 'story' });
  sfx('win'); if (acc >= 60) confetti();
  const nx = SES.kind === 'lesson' ? nextLesson() : null;
  $('#ses-prog').style.width = '100%';
  sBody.innerHTML = `<div class="end"><div style="width:110px;height:110px;margin:0 auto;border-radius:30px;overflow:hidden;box-shadow:0 8px 0 var(--line)">${EMB[ST.lang]}</div><h2>${esc(title)}</h2><p class="mut">${esc(sub)}</p>
    <div class="kpis"><div class="x1"><b>+${xp}</b><span>XP</span></div><div class="x2"><b>${acc} %</b><span>précision</span></div><div class="x3"><b>${secs >= 60 ? Math.floor(secs / 60) + ' min' : secs + ' s'}</b><span>durée</span></div></div>
    ${SES.best >= 5 ? `<p style="font-weight:700;color:var(--pd)">${I('flame')} Meilleure série : ${SES.best}</p>` : ''}
    ${SES.wrong.length ? `<div class="card" style="text-align:left"><b>À retravailler</b><ul class="wl">${SES.wrong.slice(0, 6).map(it => `<li><span>${M(it)}<div class="fr">${esc(it.f)}</div></span><span class="acts">${spkBtn(it, 'sm')}</span></li>`).join('')}</ul></div>` : ''}</div>`;
  setFoot(nx ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${footBtn('Retour', 'ghost', 'e-back')}${footBtn('Leçon suivante', '', 'e-next')}</div>` : footBtn('Continuer', '', 'e-back'));
  $('#e-back').onclick = closeSes;
  if (nx) $('#e-next').onclick = () => { SES = null; startLesson(nx.u, nx.i); };
  badgeToasts(got); renderTop();
}

/* ======================================================================
   JEUX
   ====================================================================== */
function gameShell(title) { SES = { kind: 'game', i: 0, steps: [1], ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now() }; openSes(); $('#ses-prog').style.width = '0'; $('#ses-combo').innerHTML = ''; setFoot(''); }
function gameEnd(key, score, label, better, xp) {
  clearInterval(SES.timer); SES.ended = true;
  const g = P().games, prev = g[key], rec = prev == null || better(score, prev);
  if (rec) g[key] = score; addXP(xp); save(); qBump('game');
  const got = checkBadges({ combo: SES.best }); sfx('win'); if (rec) confetti();
  sBody.innerHTML = `<div class="end"><div class="big" style="font-size:64px">${esc(label)}</div><h2>${rec ? 'Nouveau record !' : 'Partie terminée'}</h2><p class="mut">${prev != null && !rec ? `Record à battre : ${key === 'paires' || key === 'ms' ? prev.toFixed(1) + ' s' : key === 'qvg' ? prev + '/12' : prev + ' pts'}` : ''}</p><div class="kpis"><div class="x1"><b>+${xp}</b><span>XP</span></div><div class="x2"><b>${SES.ok}</b><span>bonnes</span></div><div class="x3"><b>${SES.best}</b><span>meilleure série</span></div></div></div>`;
  setFoot(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${footBtn('Retour', 'ghost', 'g-b')}${footBtn('Rejouer', '', 'g-r')}</div>`);
  $('#g-b').onclick = closeSes; $('#g-r').onclick = () => ({ eclair: gameEclair, paires: gamePairs, vf: gameVF, qvg: gameQVG, cj: gameConj, ms: gameMemoSons })[key]();
  badgeToasts(got); renderTop();
}
function gameQVG() {
  gameShell(); const N = 12; let k = 0, joker = true;
  const byL = l => { const p = allItems().filter(i => !i.letter && (i.lvl || 1) === l); return p.length >= 6 ? p : allItems().filter(i => !i.letter); };
  const q = () => {
    if (!SES || SES.ended) return;
    if (k >= N) return gameEnd('qvg', k, `${k}/${N}`, (a, b) => a > b, 40);
    const lv = k < 4 ? 1 : k < 8 ? 2 : 3, it = pick(byL(lv)), dir = Math.random() < .5;
    const list = shuf([it, ...distract(it, 3, x => dir ? x.f : mainText(x))]);
    $('#ses-prog').style.width = (k / N * 100) + '%';
    sBody.innerHTML = `<div class="qh">Question ${k + 1} sur ${N} · niveau ${lv}</div><div class="ladder">${Array.from({ length: N }, (_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join('')}</div>
      <div class="qbig">${dir ? `${spkBtn(it)}<span>${M(it)}</span>` : `<span class="fr">${esc(it.f)}</span>`}</div>${optsHTML(list, x => dir ? `<span>${esc(x.f)}</span>` : `<span>${M(x)}</span>`)}`;
    setFoot(joker ? `<button class="btn ghost wide" id="g-j">${I('scale')}Joker 50/50</button>` : `<p class="mut" style="text-align:center;margin:6px 0">Une erreur et la partie s’arrête</p>`);
    if (joker) $('#g-j').onclick = () => { joker = false; shuf(list.filter(x => x !== it)).slice(0, 2).forEach(x => $$('.opt', sBody)[list.indexOf(x)].classList.add('gone')); setFoot(`<p class="mut" style="text-align:center;margin:6px 0">Joker utilisé</p>`); };
    sBody.querySelector('.opts').onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.dataset.lock || b.classList.contains('gone')) return; $$('.opt', sBody).forEach(o => o.dataset.lock = 1);
      if (list[+b.dataset.o] === it) { SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); k++; b.classList.add('ok'); sfx('ok'); setTimeout(q, 500); }
      else { b.classList.add('ko'); $$('.opt', sBody)[list.indexOf(it)].classList.add('ok'); sfx('ko'); setTimeout(() => gameEnd('qvg', k, `${k}/${N}`, (a, c) => a > c, k * 3), 1100); }
    };
  };
  q();
}
function gameConj() {
  gameShell(); const T = 60, lang = ST.lang; let score = 0, left = T, pool = [];
  const q = () => {
    if (!SES || SES.ended) return;
    if (!pool.length) pool = gramSteps('conj', lang, 30).filter(s => s.type === 'gq');
    const s = pool.pop(), ci = s.opts.indexOf(s.ans);
    sBody.innerHTML = `<div class="timer"><i id="g-t" style="width:${left / T * 100}%"></i></div><div class="gscore"><span class="big">${score}</span><span class="combo">${SES.combo >= 3 ? I('flame') + SES.combo : ''}</span></div>${s.q}${optsHTML(s.opts, x => `<span>${M(x)}${MSAF(x.lang) && x.tr ? `<span class="ts">${esc(x.tr)}</span>` : ''}</span>`)}`;
    sBody.querySelector('.opts').onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.dataset.lock) return; $$('.opt', sBody).forEach(o => o.dataset.lock = 1);
      if (+b.dataset.o === ci) { score++; SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); b.classList.add('ok'); sfx('ok'); setTimeout(q, 200); }
      else { SES.ko++; SES.combo = 0; b.classList.add('ko'); $$('.opt', sBody)[ci].classList.add('ok'); sfx('ko'); left = Math.max(0, left - 3); setTimeout(q, 1100); }
    };
  };
  q();
  SES.timer = setInterval(() => { left -= .25; const t = $('#g-t'); if (t) t.style.width = Math.max(0, left / T * 100) + '%'; $('#ses-prog').style.width = ((T - left) / T * 100) + '%'; if (left <= 0) gameEnd('cj', score, score + ' pts', (a, b) => a > b, Math.min(30, score * 2)); }, 250);
}
function gameMemoSons() {
  let pool = learned().filter(i => !i.letter && canHear(i));
  if (pool.length < 6) pool = soundPool().filter(i => (i.lvl || 1) === 1);
  if (pool.length < 6) pool = soundPool();
  const seen = new Set(), its = [];
  for (const it of shuf(pool)) { if (its.length >= 6) break; if (seen.has(it.f) || seen.has(mainText(it))) continue; seen.add(it.f); seen.add(mainText(it)); its.push(it); }
  if (its.length < 6) { toast('Pas encore assez de mots avec une voix'); return; }
  gameShell(); const t0 = Date.now(); let left = 6, sel = null, err = 0;
  const cards = shuf(its.flatMap((it, i) => [{ i, au: true, it }, { i, au: false, it }]));
  sBody.innerHTML = `<div class="qh">Retrouve le mot qui correspond à chaque son</div><p class="mut" style="font-size:14px;margin:0">Touche une carte son pour l’écouter, puis la carte texte qui va avec.</p>
    <div class="mgrid">${cards.map((c, k) => `<button class="mcard ${c.au ? 'au' : ''}" data-k="${k}">${c.au ? I('speak') : M(c.it)}</button>`).join('')}</div>`;
  SES.timer = setInterval(() => { $('#ses-prog').style.width = Math.min(100, (Date.now() - t0) / 900) + '%'; }, 500);
  sBody.querySelector('.mgrid').onclick = e => {
    const b = e.target.closest('.mcard'); if (!b || b.classList.contains('gone') || SES.ended) return; const c = cards[+b.dataset.k];
    if (c.au) hear(c.it); else sfx('tap');
    if (!sel || sel.c.au === c.au) { $$('.mcard.sel', sBody).forEach(x => x.classList.remove('sel')); sel = { b, c }; b.classList.add('sel'); return; }
    if (sel.c.i === c.i) { [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('gone'); }); SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); sfx('ok'); left--; }
    else { const a = sel.b; [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ko'); }); setTimeout(() => [a, b].forEach(x => x.classList.remove('ko')), 450); err++; SES.ko++; SES.combo = 0; sfx('ko'); }
    sel = null;
    if (!left) { const secs = Math.round((Date.now() - t0) / 100) / 10 + err * 3; setTimeout(() => gameEnd('ms', secs, secs.toFixed(1) + ' s', (a, b2) => a < b2, Math.max(5, 20 - err * 2)), 400); }
  };
}
function gameEclair() {
  gameShell(); const pool = gamePool(), T = 60; let score = 0, left = T, mult = 1;
  const q = () => {
    if (!SES || SES.ended) return;
    const it = pick(pool), dir = Math.random() < .5, list = shuf([it, ...distract(it, 3, x => dir ? x.f : mainText(x))]);
    sBody.innerHTML = `<div class="timer"><i id="g-t" style="width:${left / T * 100}%"></i></div><div class="gscore"><span class="big">${score}</span><span class="combo">${mult > 1 ? '×' + mult : ''} ${SES.combo >= 3 ? I('flame') + SES.combo : ''}</span></div>
      <div class="qbig">${dir ? `<span>${M(it)}</span>` : `<span class="fr">${esc(it.f)}</span>`}</div>${optsHTML(list, x => dir ? `<span>${esc(x.f)}</span>` : `<span>${M(x)}</span>`)}`;
    sBody.querySelector('.opts').onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.dataset.lock) return; $$('.opt', sBody).forEach(o => o.dataset.lock = 1);
      const ok = list[+b.dataset.o] === it;
      if (ok) { SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); mult = SES.combo >= 10 ? 3 : SES.combo >= 5 ? 2 : 1; score += mult; b.classList.add('ok'); sfx('ok'); srsAnswer(it, true, false); setTimeout(q, 180); }
      else { SES.ko++; SES.combo = 0; mult = 1; b.classList.add('ko'); $$('.opt', sBody)[list.indexOf(it)].classList.add('ok'); sfx('ko'); left = Math.max(0, left - 2); setTimeout(q, 750); }
    };
  };
  q();
  SES.timer = setInterval(() => { left -= .25; const t = $('#g-t'); if (t) t.style.width = Math.max(0, left / T * 100) + '%'; $('#ses-prog').style.width = ((T - left) / T * 100) + '%'; if (left <= 0) gameEnd('eclair', score, score + ' pts', (a, b) => a > b, Math.min(30, Math.ceil(score / 2))); }, 250);
}
function gamePairs() {
  gameShell(); const pool = gamePool(); let round = 0, pen = 0; const t0 = Date.now();
  const R = () => {
    if (!SES || SES.ended) return;
    const its = distinct(shuf(pool), 5), L1 = shuf(its), R1 = shuf(its); let sel = null, left = its.length;
    sBody.innerHTML = `<div class="gscore"><span>Manche ${round + 1}/3</span><span class="big" id="g-c">0.0 s</span></div><div class="pairs"><div class="opts">${L1.map(x => `<button class="opt" data-p="${esc(x.id)}" data-s="l">${M(x)}</button>`).join('')}</div><div class="opts">${R1.map(x => `<button class="opt" data-p="${esc(x.id)}" data-s="r">${esc(it2f(x))}</button>`).join('')}</div></div>`;
    sBody.querySelector('.pairs').onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.classList.contains('gone')) return;
      if (!sel || sel.dataset.s === b.dataset.s) { $$('.opt.sel', sBody).forEach(o => o.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.p === b.dataset.p) { [sel, b].forEach(o => { o.classList.remove('sel'); o.classList.add('gone'); }); sfx('ok'); left--; SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); }
      else { [sel, b].forEach(o => { o.classList.remove('sel'); o.classList.add('ko'); setTimeout(() => o.classList.remove('ko'), 400); }); sfx('ko'); pen += 2; SES.ko++; SES.combo = 0; }
      sel = null;
      if (!left) { round++; $('#ses-prog').style.width = (round / 3 * 100) + '%'; if (round < 3) setTimeout(R, 250); else { const t = (Date.now() - t0) / 1000 + pen; gameEnd('paires', +t.toFixed(1), t.toFixed(1) + ' s', (a, b) => a < b, Math.max(5, Math.round(30 - t / 3))); } }
    };
  };
  R();
  SES.timer = setInterval(() => { const c = $('#g-c'); if (c) c.textContent = ((Date.now() - t0) / 1000 + pen).toFixed(1) + ' s'; }, 100);
}
function gameVF() {
  gameShell(); const pool = gamePool(), T = 45; let score = 0, left = T;
  const q = () => {
    if (!SES || SES.ended) return;
    const it = pick(pool), truth = Math.random() < .5, shown = truth ? it : distract(it, 1, x => x.f)[0] || it, real = shown === it;
    sBody.innerHTML = `<div class="timer"><i id="g-t" style="width:${left / T * 100}%"></i></div><div class="gscore"><span class="big">${score}</span><span class="combo">${SES.combo >= 3 ? I('flame') + SES.combo : ''}</span></div>
      <div class="vfcard">${M(it)}${it.letter ? '' : Sx(it)}<div class="eq">veut dire</div><div class="fr">${esc(it2f(shown))}</div></div><div class="vf"><button class="btn no" data-v="0">${I('x')}Faux</button><button class="btn yes" data-v="1">${I('check')}Vrai</button></div>`;
    sBody.querySelector('.vf').onclick = e => {
      const b = e.target.closest('[data-v]'); if (!b || b.disabled) return; $$('.vf .btn', sBody).forEach(x => x.disabled = true);
      const ok = (b.dataset.v === '1') === real;
      if (ok) { score++; SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo); sfx('ok'); setTimeout(q, 150); }
      else { SES.ko++; SES.combo = 0; sfx('ko'); sBody.querySelector('.vfcard').insertAdjacentHTML('beforeend', `<p style="color:var(--ko);font-weight:700;margin:12px 0 0">${real ? 'C’était vrai !' : `Non : « ${esc(it2f(it))} »`}</p>`); setTimeout(q, 1100); }
    };
  };
  q();
  SES.timer = setInterval(() => { left -= .25; const t = $('#g-t'); if (t) t.style.width = Math.max(0, left / T * 100) + '%'; $('#ses-prog').style.width = ((T - left) / T * 100) + '%'; if (left <= 0) gameEnd('vf', score, score + ' pts', (a, b) => a > b, Math.min(25, Math.ceil(score / 2))); }, 250);
}

/* ======================================================================
   SITUATIONS (dialogues)
   ====================================================================== */
function dItem(lang, o, id) {
  const it = lang === 'kab' ? { t: o[0], f: o[1] } : lang === 'souf' ? { t: o[0], ar: o[1], f: o[2] } : { t: o[0], tr: o[1], f: o[2] };
  it.id = id; it.lang = lang; it.n = ''; it.u = 'dlg'; it.letter = false; it.sent = true; TMP[id] = it; return it;
}
function startDialogue(d) {
  TMP = {}; const lang = ST.lang;
  SES = { kind: 'dialog', i: 0, steps: d.lines, ok: 0, ko: 0, xp: 0, combo: 0, best: 0, t0: Date.now(), d };
  openSes(); sBody.innerHTML = `<h2 style="font-size:20px;margin:4px 0 4px">${esc(d.title)}</h2><p class="mut" style="margin:0 0 16px;font-size:14px">${esc(d.sub)}</p><div class="chat" id="chat"></div>`;
  const chat = $('#chat'), nMe = d.lines.filter(l => l.me).length; let done = 0;
  const scroll = () => sBody.parentElement.scrollTo({ top: 1e6, behavior: 'smooth' });
  const step = () => {
    $('#ses-prog').style.width = (SES.i / d.lines.length * 100) + '%';
    if (SES.i >= d.lines.length) return end();
    const ln = d.lines[SES.i];
    if (ln.b) {
      const it = dItem(lang, lang === 'kab' ? [ln.b, ln.f] : lang === 'souf' ? [ln.b, ln.ar, ln.f] : [ln.b, ln.tr, ln.f], 'dl' + SES.i);
      chat.insertAdjacentHTML('beforeend', `<div class="bub them">${M(it)}${Sx(it)}<div class="tr" hidden>${esc(it.f)}</div><div class="bt">${spkBtn(it, 'sm')}<button class="mini" data-tr>Traduire</button></div></div>`);
      hear(it); scroll(); SES.i++;
      if (d.lines[SES.i] && d.lines[SES.i].me) step();
      else { setFoot(footBtn(SES.i >= d.lines.length ? 'Terminer' : 'Suite')); $('#fb-go').onclick = step; }
    } else {
      const opts = shuf(ln.me.map((o, k) => ({ it: dItem(lang, o, 'dm' + SES.i + '_' + k), ok: !!o[lang === 'kab' ? 2 : 3] })));
      let tries = 0;
      setFoot(`<p class="qh" style="margin:0 0 10px">Ta réponse :</p><div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span>${M(o.it)}${Sx(o.it)}</span></button>`).join('')}</div><p class="mut" id="d-h" style="font-size:14px;margin:10px 0 0"></p>`);
      sFin.querySelector('.opts').onclick = e => {
        const b = e.target.closest('.opt'); if (!b || b.disabled) return; const o = opts[+b.dataset.k];
        if (o.ok) {
          tries ? SES.ko++ : SES.ok++; SES.xp += tries ? 1 : 3; sfx('ok'); done++;
          chat.insertAdjacentHTML('beforeend', `<div class="bub me">${M(o.it)}${Sx(o.it)}<div class="tr">${esc(o.it.f)}</div><div class="bt">${spkBtn(o.it, 'sm')}</div></div>`);
          hear(o.it); scroll(); SES.i++;
          setFoot(`<p style="text-align:center;margin:0 0 10px;font-weight:500">Répète-la à voix haute, puis continue.</p>${footBtn(SES.i >= d.lines.length ? 'Terminer' : 'Suite', 'okc')}`, 'good'); $('#fb-go').onclick = step;
        } else {
          tries++; sfx('ko'); b.classList.add('ko'); b.disabled = true;
          $('#d-h').innerHTML = `Cette réplique veut dire « ${esc(o.it.f)} ». Essaie une autre.`;
        }
      };
    }
  };
  chat.addEventListener('click', e => { const b = e.target.closest('[data-tr]'); if (b) { const t = b.closest('.bub').querySelector('.tr'); t.hidden = !t.hidden; b.textContent = t.hidden ? 'Traduire' : 'Masquer'; } });
  const end = () => {
    SES.ended = true; P().dlg[d.id] = today(); const xp = SES.xp + 10; addXP(xp); save(); qBump('dialog'); const got = checkBadges({}); sfx('win'); confetti();
    chat.insertAdjacentHTML('beforeend', `<div class="end" style="padding-top:10px"><h2>Conversation réussie !</h2><div class="kpis"><div class="x1"><b>+${xp}</b><span>XP</span></div><div class="x2"><b>${SES.ok}/${nMe}</b><span>du premier coup</span></div><div class="x3"><b>${done}</b><span>répliques</span></div></div></div>`);
    scroll(); setFoot(footBtn('Terminer')); $('#fb-go').onclick = closeSes; badgeToasts(got); renderTop();
  };
  step();
}


/* ======================================================================
   OUTILS : grammaire, histoires, tracé, écoute mains libres, 3 langues, relecture
   ====================================================================== */
/* ---------- Défis du jour ---------- */
const QPOOL = [['lesson', 1, 'Finir une leçon'], ['lesson', 2, 'Finir 2 leçons'], ['review', 1, 'Faire une révision'], ['game', 1, 'Jouer à un jeu'],
  ['dialog', 1, 'Réussir une situation'], ['story', 1, 'Lire une histoire'], ['gram', 1, 'Faire un atelier de grammaire'], ['xp', 0, 'Atteindre ton objectif d\u2019XP']];
function questsToday() {
  let h = 0; for (const c of today()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const out = [], seen = new Set();
  for (let i = 0; out.length < 3 && i < 40; i++) { const q = QPOOL[(h + i * 7) % QPOOL.length]; if (!seen.has(q[0])) { seen.add(q[0]); out.push(q); } h = (h * 1103515245 + 12345) >>> 0; }
  return out;
}
function qState() { if (!ST.q || ST.q.d !== today()) ST.q = { d: today(), c: {}, done: false }; return ST.q; }
function qProg(q) { const s = qState(); if (q[0] === 'xp') return [Math.min(xpToday(), ST.goal), ST.goal]; return [Math.min(s.c[q[0]] || 0, q[1]), q[1]]; }
function qBump(k) {
  const s = qState(); s.c[k] = (s.c[k] || 0) + 1;
  if (!s.done && questsToday().every(q => { const [a, b] = qProg(q); return a >= b; })) { s.done = true; addXP(15); setTimeout(() => { toast(`${I('trophy')} Défis du jour réussis : +15 XP !`, 3500); sfx('win'); }, 1200); }
  save();
}
const QLAB_QUR = { gram: 'Faire un quiz de sourate', story: 'Lire une sourate', dialog: 'Réussir un quiz de sourate (80 %)' };
function questsHTML() {
  const qs = questsToday().map(q => ST.lang === 'qur' && QLAB_QUR[q[0]] ? [q[0], q[1], QLAB_QUR[q[0]]] : q), s = qState();
  return `<div class="quests"><div class="qt"><b>${I('trophy')}Défis du jour</b><span class="mut">${s.done ? 'Réussis !' : '+15 XP en bonus'}</span></div>${qs.map(q => { const [a, b] = qProg(q), ok = a >= b; return `<div class="qr ${ok ? 'ok' : ''}"><span class="qc">${ok ? I('check') : ''}</span><span>${esc(q[2])}</span><span class="qn">${q[0] === 'xp' ? `${a}/${b} XP` : `${a}/${b}`}</span></div>`; }).join('')}</div>`;
}

/* ---------- Dictionnaire ---------- */
function dicoSearch(q) {
  const r = $('#dico-r'); if (!r) return; const n = norm(q);
  if (n.length < 2) { r.innerHTML = ''; return; }
  const uname = {}; D().units.forEach(u => uname[u.id] = u);
  const hits = allItems().filter(it => [it.f, it.t, it.ar, it.tr, it.lang === 'kab' ? simp(it.t) : ''].some(x => x && norm(x).includes(n))).slice(0, 30);
  r.innerHTML = hits.length ? hits.map(it => { const u = uname[it.u]; return `<li><span>${M(it)}${it.letter ? '' : Sx(it)}<div class="fr">${esc(it.f)}</div><div class="nt">${u ? `Niveau ${u.lvl || 1} · ${esc(u.title)}` : 'Mes mots'}${srsGet(it) ? ' · appris' : ''}</div></span><span class="acts">${spkBtn(it, 'sm')}</span></li>`; }).join('')
    : `<li class="mut">Aucun mot trouvé. Tu peux l'ajouter dans Moi → Mes mots.</li>`;
}

function toolsHTML() {
  const Lg = L(), ns = (Lg.stories || []).length, sd = (Lg.stories || []).filter(s => P().dlg['story:' + s.id]).length;
  if (ST.lang === 'qur') { const tq = [['rc', 'mic', 'Réciter et vérifier', 'L’appli t’écoute et te corrige'], ['hmap', 'target', 'Ma carte du Coran', 'Sourates mémorisées et à réviser'], ['tj', 'star', 'Tajwid', 'Règles, couleurs, prolongations'], ['mus', 'book', 'Tout le Coran', '114 sourates en couleurs'], ['sur', 'book', 'Sourates', '12 sourates courtes mot à mot'], ['roots', 'scale', 'Racines', 'Les familles de mots'], ['audio', 'ear', 'Mains libres', 'Réviser à l’oreille'], ['sons', 'ear', 'Sons difficiles', 'ع ء, ح ه, ق ك…'], ['trace', 'abc', 'Tracer', 'Écrire les lettres au doigt'], ['rec', 'mic', 'Ta voix', 'Enregistre une récitation']]; return `<div class="tools">${tq.map(([k, ic, n, d]) => `<button class="tool" data-tool="${k}"><span class="ic">${I(ic)}</span><span><b>${n}</b><small>${esc(d)}</small></span></button>`).join('')}</div>`; }
  const t = [
    ['gram', 'gram', 'Grammaire', 'Conjugaison, féminin, pluriel, phrases'],
    ['story', 'book', 'Histoires', `${sd}/${ns} lues`],
    ['audio', 'ear', 'Mains libres', 'Réviser à l’oreille'],
    ST.lang === 'kab' && (window.KABNAT || []).length ? ['nat', 'ear', 'Vraies voix', `${KABNAT.length} phrases dites par des Kabyles`] : null,
    ST.lang !== 'kab' ? ['trace', 'abc', 'Tracer', 'Écrire les lettres au doigt'] : null,
    ['shadow', 'speak', 'Shadowing', 'Écoute et répète comme un interprète'],
    ['pron', 'mic', 'Ma prononciation', 'Enregistre-toi et compare avec le modèle'],
    ['rec', 'mic', 'Voix de la famille', 'Un proche enregistre les mots'],
    ['sons', 'ear', 'Sons difficiles', 'Entraîner l’oreille aux sons pièges'],
    ['prov', 'star', 'Expressions', 'Formules et proverbes de famille'],
    ['comp', 'chat', '3 langues', 'Les mots côte à côte']
  ].filter(Boolean);
  return `<div class="tools">${t.map(([k, ic, n, d]) => `<button class="tool" data-tool="${k}"><span class="ic">${I(ic)}</span><span><b>${n}</b><small>${esc(d)}</small></span></button>`).join('')}</div>`;
}
function openTool(k) { ({ gram: gramHub, story: storyList, audio: audioMode, trace: traceMode, comp: compareSheet, nat: natSheet, sons: soundsSheet, prov: provSheet, rec: recSheet, pron: pronWorkshop, shadow: shadowSheet, hmap: hifzMap, sur: quranHub, roots: rootsSheet, tj: tjHub, mus: mushafIndex, rc: reciteIndex })[k](); }


/* ======================================================================
   NOUVEAUTÉS : situations, expressions, sons difficiles, séance du jour,
   phrase en famille
   ====================================================================== */
const XT = {}, XC = {};
function xItem(lang, a, id, u) {
  let it;
  if (lang === 'kab') it = { t: a[0], f: a[1], n: a[2] || '' };
  else if (lang === 'souf') it = { t: a[0], ar: a[1], f: a[2], n: a[3] || '' };
  else it = { t: a[0], tr: a[1], f: a[2], n: a[3] || '' };
  Object.assign(it, { id: 'x' + lang + ':' + id, u, lang, lvl: 1, letter: false, pseudo: true });
  it.sent = mainTok(it).length >= 2; XT[it.id] = it; return it;
}
function sitList(lang = ST.lang) {
  return XC['s' + lang] = XC['s' + lang] || ((window.SIT || {})[lang] || []).map(s => Object.assign({}, s, { items: s.items.map((a, i) => xItem(lang, a, `sit:${s.id}:${i}`, 'sit:' + s.id)) }));
}
function provList(lang = ST.lang) {
  return XC['p' + lang] = XC['p' + lang] || ((window.PROV || {})[lang] || []).map((a, i) => { const it = xItem(lang, a, 'prov:' + i, 'prov'); it.kind = a[lang === 'kab' ? 3 : 4]; return it; });
}
const CHECKNOTE = `<p class="credit" style="margin-top:12px">Phrases préparées par Claude : fais-les vérifier par un proche, il y a peut-être des tournures différentes chez toi.</p>`;
function rowHTML(it) { return `<div class="natr">${spkBtn(it, 'sm')}<div><div>${M(it)}${Sx(it)}</div><div class="mut">${esc(it.f)}</div>${it.n ? `<div class="credit">${esc(it.n)}</div>` : ''}</div></div>`; }
function choiceStep(it, pool, head) {
  const o = shuf([it, ...shuf(pool.filter(x => x !== it && mainText(x) !== mainText(it))).slice(0, 3)]);
  return { type: 'gq', head: head || 'Comment dit-on…', q: `<div class="qbig"><span class="fr">${esc(it.f)}</span></div>`, ans: it, opts: o, sayAfter: true };
}
function meanStep(it, pool) {
  const o = shuf([it, ...shuf(pool.filter(x => x !== it && x.f !== it.f)).slice(0, 3)]).map(x => ({ txt: x.f, it: x }));
  return { type: 'gq', head: 'Que veut dire…', play: canHear(it) ? it : null, q: `<div class="qbig">${spkBtn(it)}<span>${M(it)}${Sx(it)}</span></div>`, ans: o.find(x => x.it === it), opts: o, why: it.n ? `<p>${esc(it.n)}</p>` : '' };
}

/* --- Situations réelles --- */
function sitSheet(id) {
  const s = sitList().find(x => x.id === id); if (!s) return;
  openSheet(`<h2>${esc(s.title)}</h2><p class="mut" style="margin-top:-4px;font-size:14px">${esc(s.sub)}. Écoute et lis les phrases, puis fais le jeu de rôle : tu dois les retrouver et les dire à voix haute.</p>
    <button class="btn wide" id="sit-go" style="margin:6px 0 14px">${I('chat')}Jeu de rôle</button>
    <div class="natd" style="padding-bottom:4px">${s.items.map(rowHTML).join('')}</div>${CHECKNOTE}`,
    r => { $('#sit-go', r).onclick = () => { closeSheet(); startSit(id); }; });
}
function startSit(id) {
  const s = sitList().find(x => x.id === id); if (!s) return;
  const steps = s.items.map(it => choiceStep(it, s.items, 'Que dis-tu ?'));
  shuf(s.items).slice(0, 5).forEach(it => steps.push({ type: it.sent && mainTok(it).length >= 2 && mainTok(it).length <= 7 && Math.random() < .5 ? 'build' : 'speak', it }));
  startSes('sit', steps, { title: s.title, sit: s, strong: false });
}

/* --- Expressions et proverbes --- */
function provSheet() {
  const all = provList(), ex = all.filter(x => x.kind === 'expr'), pr = all.filter(x => x.kind === 'prov');
  openSheet(`<h2>Expressions et proverbes</h2><p class="mut" style="margin-top:-4px;font-size:14px">Les formules toutes faites qu’on entend en famille. C’est ce qui fait parler « comme là-bas ».</p>
    <button class="btn wide" id="pv-go" style="margin:6px 0 14px">${I('target')}Quiz</button>
    <details class="natd" open><summary>Expressions · ${ex.length}</summary>${ex.map(rowHTML).join('')}</details>
    <details class="natd" open><summary>Proverbes · ${pr.length}</summary>${pr.map(rowHTML).join('')}</details>${CHECKNOTE}`,
    r => { $('#pv-go', r).onclick = () => { closeSheet(); startSes('prov', shuf(all).map(it => meanStep(it, all)), { title: 'Expressions et proverbes', strong: false, noRetry: true }); }; });
}

/* --- Sons difficiles --- */
function soundTxt(it) {
  if (it.lang === 'kab') return String(it.t).toLowerCase().normalize('NFC');
  return String(it.lang === 'souf' ? it.ar : it.t).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/[أإآؤئ]/g, 'ء');
}
function soundPool(lang = ST.lang) {
  let p = allItems(lang).filter(i => !i.letter);
  if (lang === 'kab') p = p.concat(natItems());
  p = p.concat(sitList(lang).flatMap(s => s.items), provList(lang)).filter(canHear).filter(i => !(natAudio(i) && natAudio(i).tts) && !(i.lang === 'kab' && !audioSrc(i))).filter(i => mainTok(i).length <= 4);
  return p;
}
function soundPairs(lang = ST.lang) {
  const pool = soundPool(lang), has = (it, c) => soundTxt(it).includes(c);
  return ((window.SOUNDPAIRS || {})[lang === 'kab' ? 'kab' : 'ar'] || []).map(([a, b, ex]) => {
    const A = pool.filter(i => has(i, a) && !has(i, b)), B = pool.filter(i => has(i, b) && !has(i, a));
    const byLen = x => x.slice().sort((u, v) => String(mainText(u)).length - String(mainText(v)).length);
    return { a, b, ex, A: byLen(A), B: byLen(B) };
  }).filter(p => p.A.length >= 2 && p.B.length >= 2);
}
function soundSteps(pairs, n) {
  const st = [];
  for (let k = 0; k < n && pairs.length; k++) {
    const p = pairs[k % pairs.length], side = Math.random() < .5, list = side ? p.A : p.B, it = pick(list.slice(0, Math.max(6, Math.ceil(list.length / 2))));
    const o = [{ txt: p.a }, { txt: p.b }], ans = side ? o[0] : o[1];
    st.push({ type: 'gq', head: `Tu entends « ${p.a} » ou « ${p.b} » ?`, play: it, big: true, q: `<div class="qbig" style="justify-content:center">${spkBtn(it)}${spkBtn(it, '', true)}</div>`, ans, opts: o, why: `<p>${stdM(it)} · <span class="mut">${esc(it.f)}</span></p>` });
  }
  return shuf(st);
}
const stdM = it => it.lang === 'kab' ? `<span class="tm" lang="kab">${esc(it.t)}</span>` : M(it);
const SNDLAB = { 'ɣ': 'gh', 'ɛ': '3', 'x': 'kh' };
const sndLab = c => ST.lang === 'kab' && SNDLAB[c] ? ` <small class="mut" style="font-size:14px;font-weight:600">(${SNDLAB[c]})</small>` : '';
function soundsSheet() {
  const ps = soundPairs();
  if (!ps.length) { openSheet(`<h2>Sons difficiles</h2><p class="mut">Il n’y a pas encore assez de mots avec une voix pour cet exercice.</p>`); return; }
  openSheet(`<h2>Sons difficiles</h2><p class="mut" style="margin-top:-4px;font-size:14px">Les sons qui se confondent quand on n’a pas l’habitude. Écoute les exemples, puis entraîne ton oreille : c’est en les entendant bien qu’on arrive à les dire.${ST.lang === 'kab' ? ' Les exemples utilisent les vraies voix kabyles et sont écrits en orthographe standard, pour bien voir le son.' : ' Les exemples sont lus par la voix arabe de ton téléphone.'}</p>
    <button class="btn wide" data-snd="all" style="margin:6px 0 14px">${I('ear')}Tout mélanger</button>
    ${ps.map((p, i) => `<div class="sndc"><div class="sndh"><span class="sndl" ${ST.lang !== 'kab' ? 'lang="ar"' : ''}>${esc(p.a)}${sndLab(p.a)}</span><span class="mut">ou</span><span class="sndl" ${ST.lang !== 'kab' ? 'lang="ar"' : ''}>${esc(p.b)}${sndLab(p.b)}</span><button class="mini f" data-snd="${i}">${I('play')}S’entraîner</button></div>
      <p style="font-size:14px;margin:6px 0 8px">${esc(p.ex)}</p>${ST.lang === 'kab' ? '' : ''}
      <div class="sndx">${[[p.a, p.A], [p.b, p.B]].map(([c, L]) => `<div><b ${ST.lang !== 'kab' ? 'lang="ar"' : ''}>${esc(c)}</b>${L.slice(0, 2).map(it => `<div class="sndw">${spkBtn(it, 'sm')}<span>${stdM(it)}<small class="mut">${esc(it.f)}</small></span></div>`).join('')}</div>`).join('')}</div></div>`).join('')}`,
    r => r.addEventListener('click', e => { const b = e.target.closest('[data-snd]'); if (!b) return; closeSheet(); const k = b.dataset.snd; startSes('sons', soundSteps(k === 'all' ? shuf(ps) : [ps[+k]], 12), { title: 'Sons difficiles', strong: false, noRetry: true }); }));
}

/* --- Phrase à tester en famille --- */
function famItem() {
  const pool = sitList().flatMap(s => s.items).concat(provList().filter(x => x.kind === 'expr'));
  if (!pool.length) return null; let h = 7; for (const c of today() + ST.lang) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
function famHTML() {
  const it = famItem(); if (!it) return '';
  const fam = P().fam || {}, done = fam[today()], n = Object.keys(fam).length;
  return `<div class="fam ${done ? 'ok' : ''}"><div class="qt"><b>${I('chat')}Phrase à placer en famille</b><span class="mut">${n} placée${n > 1 ? 's' : ''} en vrai</span></div>
    <div class="famp">${spkBtn(it, 'sm')}<div>${M(it)}${Sx(it)}<div class="mut">${esc(it.f)}</div></div></div>
    ${done ? `<p class="famok">${I('check')} Bravo, tu l’as dite aujourd’hui !</p>` : `<button class="btn wide" data-act="fam">${I('check')}Je l’ai dite à un proche</button>`}</div>`;
}

/* --- Séance du jour --- */
function todayHTML() {
  const done = P().todayDone === today();
  return `<button class="today ${done ? 'ok' : ''}" data-act="today"><span class="ic">${I(done ? 'check' : 'target')}</span><span><b>Ma séance du jour</b><small>${done ? 'Faite aujourd’hui. Tu peux la refaire.' : (ST.lang === 'qur' ? '7 minutes : révisions, sons et écoute' : '7 minutes : révisions, situation, sons et oral')}</small></span>${I('chev')}</button>`;
}
function startToday() {
  const lr = learned().filter(i => !i.letter), due = shuf(dueItems().filter(i => !i.letter)).slice(0, 5);
  const rev = due.concat(shuf(lr.filter(x => !due.includes(x))).slice(0, 5 - due.length));
  const steps = rev.length ? mkSteps(rev, 'review') : [];
  const sits = sitList(), done = P().sitDone || {}, s = sits.find(x => !done[x.id]) || pick(sits);
  if (s) { shuf(s.items).slice(0, 3).forEach(it => steps.push(choiceStep(it, s.items, 'Que dis-tu ?'))); }
  steps.push(...soundSteps(shuf(soundPairs()), 2));
  if (ST.lang === 'kab' && natItems().length) { const all = natItems(), lv = Math.min(3, P().lvlMax || 1); shuf(all.filter(x => x.lvl <= lv)).slice(0, 2).forEach(it => steps.push(natStep(it, all))); }
  else shuf(lr.filter(canHear)).slice(0, 2).forEach(it => steps.push({ type: 'listen', it }));
  const pv = pick(provList()); if (pv) steps.push(meanStep(pv, provList()));
  if (s) steps.push({ type: 'speak', it: pick(s.items) });
  if (!steps.length) return;
  startSes('today', steps, { title: 'Séance du jour', strong: true });
}


/* --- Mode enregistrement (voix de la famille) --- */
function recList(onlyMissing) {
  const L0 = allItems().filter(i => !i.letter).concat(sitList().flatMap(s => s.items), provList());
  return onlyMissing ? L0.filter(i => !AU[akey(i)] && !(i.lang === 'kab' && natAudio(i))).sort((x, y) => (ctxAudio(x) ? 1 : 0) - (ctxAudio(y) ? 1 : 0)) : L0.filter(i => !AU[akey(i)]);
}
function recSheet() {
  const miss = recList(true), all = recList(false), mine = Object.keys(AU).filter(k => k.startsWith(ST.lang + '|')).length;
  const ok = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  openSheet(`<h2>Voix de la famille</h2><p class="mut" style="margin-top:-4px;font-size:14px">Donne ton téléphone à un proche : il lit chaque mot à voix haute, l’appli l’enregistre et passe au suivant. Ensuite, ce sont ces voix que tu entendras partout dans l’appli.</p>
    <div class="card" style="margin:10px 0"><b>${mine}</b> mots déjà enregistrés · <b>${miss.length}</b> ${ST.lang === 'kab' ? 'sans aucune voix' : 'sans voix de la famille'}</div>
    ${ok ? `<div style="display:grid;gap:10px"><button class="btn wide" data-rec="miss" ${miss.length ? '' : 'disabled'}>${I('mic')}${ST.lang === 'kab' ? 'Enregistrer les mots sans voix' : 'Commencer'} (${miss.length})</button>${ST.lang === 'kab' ? `<button class="btn ghost wide" data-rec="all">Tout le reste (${all.length})</button>` : ''}</div>`
      : `<p class="mut">Le micro n’est pas disponible ici. Ouvre Racines depuis l’icône de ton écran d’accueil (la version GitHub) pour enregistrer.</p>`}
    <p class="credit" style="margin-top:12px">Les enregistrements restent sur ton téléphone. Ils ne partent nulle part et sont aussi dans le fichier de sauvegarde (Moi).</p>`,
    r => r.addEventListener('click', e => { const b = e.target.closest('[data-rec]'); if (!b) return; closeSheet(); recMode(b.dataset.rec === 'miss' ? miss : all); }));
}
function recMode(list) {
  if (!list.length) return;
  SES = { kind: 'rec', i: 0, steps: list, ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now() }; openSes(); $('#ses-combo').innerHTML = '';
  let rec = null, chunks = [], stream = null;
  const stopStream = () => { try { stream && stream.getTracks().forEach(t => t.stop()); } catch (e) { } stream = null; };
  REC_STOP = () => { try { if (rec && rec.state === 'recording') { rec.onstop = null; rec.stop(); } } catch (e) { } stopStream(); };
  const draw = (state) => {
    if (!SES || SES.kind !== 'rec') { stopStream(); return; }
    const it = list[SES.i]; $('#ses-prog').style.width = (SES.i / list.length * 100) + '%';
    const has = !!AU[akey(it)];
    sBody.innerHTML = `<div class="qh">Mot ${SES.i + 1} sur ${list.length} · ${SES.ok} enregistré${SES.ok > 1 ? 's' : ''}</div>
      <div class="intro"><span class="new">À dire à voix haute</span>${M(it)}${Sx(it)}<div class="fr">${esc(it.f)}</div>${it.n ? `<div class="nt">${esc(it.n)}</div>` : ''}</div>
      <div style="display:grid;place-items:center;margin:18px 0 6px"><button class="recb ${state === 'rec' ? 'on' : ''}" id="r-b" aria-label="Enregistrer">${I(state === 'rec' ? 'x' : 'mic')}</button>
      <p class="mut" style="margin-top:10px;text-align:center">${state === 'rec' ? 'Ça enregistre… touche pour arrêter' : has ? 'Enregistré ! Réécoute ou refais si besoin.' : 'Touche le micro, dis le mot, puis touche à nouveau'}</p>
      ${has && state !== 'rec' ? `<button class="mini f" id="r-p">${I('play')}Réécouter</button>` : ''}</div>`;
    setFoot(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${footBtn(SES.i ? 'Précédent' : 'Passer', 'ghost', 'r-prev')}${footBtn(has ? 'Suivant' : 'Passer', '', 'r-next')}</div>`);
    $('#r-prev').onclick = () => { SES.i = SES.i ? SES.i - 1 : Math.min(list.length - 1, SES.i + 1); draw(); };
    $('#r-next').onclick = () => { if (SES.i >= list.length - 1) { stopStream(); closeSes(); toast(`${I('check')} ${SES ? '' : ''}Enregistrements gardés`); return; } SES.i++; draw(); };
    if ($('#r-p')) $('#r-p').onclick = () => hear(it);
    $('#r-b').onclick = async () => {
      if (rec && rec.state === 'recording') { rec.stop(); return; }
      try {
        stream = stream || await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = e => e.data.size && chunks.push(e.data);
        rec.onstop = () => { const blob = new Blob(chunks, { type: rec.mimeType || 'audio/mp4' }); if (blob.size < 800) { draw(); return; } audioPut(akey(it), blob, () => { SES.ok++; sfx('ok'); addXP(1); hear(it); setTimeout(() => { if (SES && SES.kind === 'rec' && SES.i < list.length - 1 && list[SES.i] === it) { SES.i++; } draw(); }, 1400); }); };
        rec.start(); draw('rec');
      } catch (e) { toast('Micro refusé : autorise-le dans les réglages du téléphone'); }
    };
  };
  draw();
}


/* ======================= Section Coran (arabe littéraire) ======================= */
const QCLEAN = s => String(s).replace(/ٱ/g, 'ا').replace(/[ۖ-ٰۭۥۦ]/g, '').replace(/ۥ|ۦ/g, '');
const QPAD = (n, k = 3) => String(n).padStart(k, '0');
let QSEQ = 0;
function qStop() { QSEQ++; if (!SES || SES.kind === 'game') wake(false); try { if (curAudio) { curAudio.onended = null; curAudio.pause(); } } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } $$('.qv.play').forEach(el => el.classList.remove('play')); }
function qPlay(f, onend) { try { if (curAudio) { curAudio.onended = null; curAudio.pause(); } speechSynthesis && speechSynthesis.cancel(); curAudio = mkAudio(f); curAudio.onended = onend || null; curAudio.play().catch(() => { }); } catch (e) { } }
function qWordFile(s, a, w) { return window.QAUDIO ? `audio/qur/h/${QPAD(s)}_${QPAD(a)}_${QPAD(w)}.mp3` : null; } /* mots découpés dans la récitation d'Al-Husary */
function qVerseFile(s, a) { return window.QAUDIO ? `audio/qur/v/${QPAD(s)}${QPAD(a)}.mp3` : null; }
function qSay(text) { try { if (!HAS_TTS) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(QCLEAN(text)); u.lang = VOICE ? VOICE.lang : 'ar-SA'; if (VOICE) u.voice = VOICE; u.rate = .8; speechSynthesis.speak(u); } catch (e) { } }
function qStats() {
  const Q = window.QURAN; if (!Q) return { n: 0, pct: 0 };
  const srs = P('qur').srs, fq = {}; Q.words.forEach(w => fq[w.ar] = w.n);
  const its = DB.qur.units.flatMap(u => u.items).filter(i => srs[i.id]);
  return { n: its.length, pct: Math.round(its.reduce((a, i) => a + (fq[i.t] || 0), 0) / Q.total * 100) };
}
function quranCard() {
  if (ST.lang !== 'qur' || !window.QURAN) return '';
  const s = qStats();
  return (window.TAJWEED ? `<button class="today tjcard" data-act="tajwid"><span class="ic">${I('star')}</span><span><b>Tajwid</b><small>Les règles de récitation, leurs couleurs et les durées des prolongations</small></span>${I('chev')}</button>` : '') + `<button class="today qcard" data-act="quran"><span class="ic">${I('book')}</span><span><b>${s.pct} % des mots du Coran</b><small>${s.n ? `Tu reconnais ${s.n} des 220 mots les plus fréquents. Touche pour les sourates.` : 'Apprends les mots les plus fréquents, puis lis les sourates courtes mot à mot.'}</small></span>${I('chev')}</button>`;
}
function quranHub() {
  const Q = window.QURAN, s = qStats();
  const pc = Math.round(Q.words.reduce((a, w) => a + w.n, 0) / Q.total * 100);
  openSheet(`<h2>Sourates et racines</h2>
    <p class="mut" style="margin-top:-4px;font-size:14px">Les 220 mots les plus fréquents représentent à eux seuls environ ${pc} % des mots du Coran. Tu les apprends dans le parcours (onglet Apprendre) ; ici, lis les sourates courtes mot à mot.</p>
    <div class="qstat"><div><b>${s.n}</b><span>mots appris sur 220</span></div><div><b>${s.pct} %</b><span>des mots du Coran que tu reconnais</span></div></div>
    <div class="bar" style="margin:4px 0 16px"><i style="width:${Math.min(100, s.pct / pc * 100)}%"></i></div>
    <h3 class="sec-t">Sourates courtes</h3>
    <div class="qsur">${Q.suras.map((x, i) => `<button data-qs="${i}"><span class="qf" lang="ar" dir="rtl">${x.ar}</span><b>${esc(x.name)}</b><small>${esc(x.fr)} · ${x.v.length} versets</small></button>`).join('')}</div>
    <h3 class="sec-t" style="margin-top:18px">Les racines</h3>
    <button class="btn ghost wide" id="q-roots">${I('scale')}Comprendre les racines (ك ت ب, ع ل م…)</button>
    <p class="credit" style="margin-top:14px">Texte et analyse mot à mot : Quranic Arabic Corpus. Les sens en français sont des aides à la compréhension, pas une traduction officielle. Récitation verset par verset : Mahmoud Khalil Al-Ḥuṣarî (everyayah.com) ; mot par mot : quran.com.</p>`,
    r => r.addEventListener('click', e => {
      const a = e.target.closest('[data-qs]'), b = e.target.closest('[data-qu]'), g = e.target.closest('[data-qg]');
      if (a) { suraSheet(+a.dataset.qs); return; }
      if (b) { closeSheet(); startLesson(DB.msa.units.find(u => u.id === b.dataset.qu), +b.dataset.qi); return; }
      if (g) { unitGuide(DB.msa.units.find(u => u.id === g.dataset.qg)); return; }
      if (e.target.closest('#q-roots')) rootsSheet();
    }));
}
function suraSheet(k) {
  const x = QURAN.suras[k]; qBump('story');
  openSheet(`<h2><span class="qf" lang="ar" dir="rtl">${x.ar}</span> · ${esc(x.name)}</h2><p class="mut" style="margin-top:-4px">${esc(x.fr)} · sourate ${x.n}. Touche un mot pour l’entendre récité, ou le haut-parleur pour tout le verset.</p>
    <div class="qsbar"><button class="btn" id="qs-rc">${I('mic')}Me vérifier</button><button class="btn ghost" id="qs-quiz">${I('target')}Quiz</button><button class="btn ghost" id="qs-all">${I('speak')}Écouter</button><button class="btn ghost" id="qs-stop" aria-label="Arrêter">${I('x')}Stop</button></div>
    ${x.v.map((v, i) => `<div class="qv"><div class="qvh"><span class="qn">${i + 1}</span><button class="mini" data-qv="${i}">${I('speak')}</button></div>
      <div class="qwords" dir="rtl">${v.w.map((w, j) => `<button class="qword" data-qw="${i}:${j}"><span class="qf" lang="ar">${w}</span><small dir="ltr">${esc(v.g[j])}</small></button>`).join('')}</div>
      <p class="qtr">${esc(v.tr)}</p><p class="qsens">${esc(v.s)}</p></div>`).join('')}
    <p class="credit">Sens rédigé pour t’aider à comprendre, pas une traduction officielle.</p>`,
    r => {
      r.addEventListener('click', e => {
        const w = e.target.closest('[data-qw]'), v = e.target.closest('[data-qv]');
        if (w) { const [i, j] = w.dataset.qw.split(':').map(Number); const f = qWordFile(x.n, i + 1, j + 1); f ? qPlay(f) : qSay(x.v[i].w[j]); }
        else if (v) { const i = +v.dataset.qv, f = qVerseFile(x.n, i + 1); f ? qPlay(f) : qSay(x.v[i].w.join(' ')); }
      });
      $('#qs-all', r).onclick = () => { if (!window.QAUDIO) { qSay(x.v.map(v => v.w.join(' ')).join('، ')); return; } qStop(); const tk = QSEQ; const go = i => { if (tk !== QSEQ || i >= x.v.length || $('#sheet').hidden) { if (i >= x.v.length) $$('.qv.play', r).forEach(el => el.classList.remove('play')); return; } $$('.qv', r).forEach((el, k) => el.classList.toggle('play', k === i)); qPlay(qVerseFile(x.n, i + 1), () => go(i + 1)); }; go(0); };
      $('#qs-quiz', r).onclick = () => { qStop(); closeSheet(); startSuraQuiz(k); };
      $('#qs-stop', r).onclick = () => qStop();
      $('#qs-rc', r).onclick = () => { qStop(); closeSheet(); reciteMode(x.n, 0); };
      if (window.TAJWEED && tjOn()) loadSura(x.n).then(m => { if (!r.isConnected) return; x.v.forEach((v, i) => { const ws = tjWords(m.v[i], m.t[i]); if (ws.length !== v.w.length) return; v.w.forEach((_, j) => { const el = $(`[data-qw="${i}:${j}"] [lang=ar]`, r); if (el) el.innerHTML = ws[j]; }); }); }).catch(() => { });
    });
}
function startSuraQuiz(k) {
  const x = QURAN.suras[k], pairs = [];
  x.v.forEach((v, i) => v.w.forEach((w, j) => pairs.push({ w, g: v.g[j], i, j })));
  const uniq = [], seen = new Set(); for (const p of pairs) { if (seen.has(p.g)) continue; seen.add(p.g); uniq.push(p); }
  const pool = uniq.length >= 4 ? uniq : pairs;
  const steps = shuf(uniq).slice(0, 12).map(p => {
    const o = shuf([p, ...shuf(pool.filter(q => q.g !== p.g)).slice(0, 3)]).map(q => ({ txt: q.g }));
    const v = x.v[p.i], ctx = v.w.map((w, j) => j === p.j ? `<mark>${w}</mark>` : w).join(' ');
    return { type: 'gq', head: `Que veut dire ce mot ? (verset ${p.i + 1})`, q: `<div class="qbig" style="flex-direction:column"><span class="ar qf qbw" lang="ar" dir="rtl">${p.w}</span><span class="ar qf qctx" lang="ar" dir="rtl">${ctx}</span></div>`, ans: o.find(q => q.txt === p.g), opts: o, why: `<p class="mut">${esc(v.s)}</p>`, qsay: p.w, qfile: qWordFile(x.n, p.i + 1, p.j + 1) };
  });
  startSes('sura', steps, { title: x.name, strong: false, noRetry: true, sura: k });
}
function rootsSheet() {
  openSheet(`<h2>Les racines</h2><p class="mut" style="margin-top:-4px;font-size:14px">En arabe, la plupart des mots sont construits sur une racine de trois consonnes qui porte une idée. Par exemple ع ل م (savoir) donne ‘alima (il a su), ‘ilm (la science), ‘alîm (Omniscient). Reconnaître la racine aide à deviner le sens d’un mot nouveau.</p>
    ${QURAN.roots.map(r => `<div class="qroot"><div class="qrh"><span class="qf" lang="ar" dir="rtl">${r.r}</span><small>${r.n} fois dans le Coran</small></div>${r.w.map(s => { const [ar, tr, fr] = s.split('|'); return `<div class="qrw"><button class="mini" data-qsay="${esc(ar)}">${I('speak')}</button><span class="qf" lang="ar" dir="rtl">${ar}</span><span><b>${esc(tr)}</b> · ${esc(fr)}</span></div>`; }).join('')}</div>`).join('')}`,
    r => r.addEventListener('click', e => { const b = e.target.closest('[data-qsay]'); if (b) qSay(b.dataset.qsay); }));
}


/* ======================= Tajwid ======================= */
const TJC = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const TJJ = /[\u0626-\u064A\u0671\u06A9\u06AF\u06CC\u0640]/; // lettres qui peuvent se lier
const ZWJ = '\u200D';
function tjColor(text, anns, only) {
  const t = String(text); if (!anns || !anns.length || !tjOn()) return esc(t);
  const sp = [];
  for (const [r, s0, e0] of anns) {
    if (only != null && r !== only) continue;
    let s = s0, e = e0;
    while (s > 0 && TJC.test(t[s])) s--;
    while (e < t.length && TJC.test(t[e])) e++;
    if (sp.length && s < sp[sp.length - 1][2]) continue;
    sp.push([r, s, e]);
  }
  let out = '', p = 0;
  const joinL = i => i > 0 && t[i - 1] !== ' ' && t[i] !== ' ' && i < t.length;
  for (const [r, s, e] of sp) {
    out += esc(t.slice(p, s));
    const a = '', b = '';
    if (a) out += ZWJ;
    out += `<span class="tj tj${r}">${a}${esc(t.slice(s, e))}${b}</span>`;
    if (b) out += ZWJ;
    p = e;
  }
  return out + esc(t.slice(p));
}
function tjWords(text, anns) {
  const t = String(text), words = t.split(' '), out = []; let p = 0;
  for (const w of words) { const s = p, e = p + w.length; out.push(tjColor(w, (anns || []).filter(a => a[1] < e && a[2] > s).map(([r, a1, a2]) => [r, Math.max(0, a1 - s), Math.min(w.length, a2 - s)]))); p = e + 1; }
  return out;
}
const tjOn = () => SET('qur').tj !== false;
const MUSH = {};
function loadSura(n) { if (MUSH[n]) return Promise.resolve(MUSH[n]); return fetch(`mushaf/s${QPAD(n)}.json`).then(r => r.json()).then(j => MUSH[n] = j); }
const TJGROUPS = [['Les prolongations (madd)', ['madd_2', 'madd_246', 'madd_munfasil', 'madd_muttasil', 'madd_6']], ['Le n et le m nasalisés', ['ghunnah', 'ikhfa', 'ikhfa_shafawi', 'idghaam_ghunnah', 'idghaam_shafawi', 'iqlab']], ['Le rebond', ['qalqalah']], ['Les lettres lourdes', ['tafkhim']], ['Ce qui ne se prononce pas', ['hamzat_wasl', 'lam_shamsiyyah', 'silent', 'idghaam_no_ghunnah', 'idghaam_mutajanisayn', 'idghaam_mutaqaribayn']]];
const tjIdx = id => TAJWEED.rules.findIndex(r => r.id === id);
function tjRow(i) { const r = TAJWEED.rules[i]; return `<button class="tjrow" data-tjr="${i}"><span class="tjsw tj${i}bg"></span><span><b>${esc(r.fr)}</b> <span class="ar qf" dir="rtl" lang="ar">${r.ar}</span><small>${esc(r.short)}</small></span>${I('chev')}</button>`; }
/* Exemple de tajwid : on fait entendre le verset ENTIER récité d’une traite par al-Ḥuṣarî.
   (Les mots isolés ne montrent pas les règles entre deux mots : iqlab, idgham, ikhfa…) */
function tjExFile(e) { return `audio/qur/tj/${QPAD(e.loc[0])}${QPAD(e.loc[1])}.mp3`; }
function tjExPlay(e, box) {
  const [s, a, w0, w1] = e.loc; qStop();
  if (box) { box.hidden = false; box.innerHTML = `<p class="mut" style="font-size:13px;margin:0 0 6px">${I('speak')} Verset entier récité par al-Ḥuṣarî (sourate ${s}, verset ${a}). L’exemple est encadré.</p><div class="ar qf tjvv" dir="rtl" lang="ar">…</div>`;
    loadSura(s).then(m => { const ws = tjWords(m.v[a - 1], m.t[a - 1]); const el = $('.tjvv', box); if (el) el.innerHTML = ws.map((w, k) => k + 1 >= w0 && k + 1 <= w1 ? `<mark class="tjmk">${w}</mark>` : w).join(' '); }).catch(() => { }); }
  qPlay(tjExFile(e), () => { if (box) $$('.tjvv', box).forEach(x => x.classList.remove('on')); });
  if (box) setTimeout(() => $$('.tjvv', box).forEach(x => x.classList.add('on')), 50);
}
function tjExHTML(e, i) { return `<button class="tjex" data-tje="${i}"><span class="ar qf" dir="rtl" lang="ar">${tjColor(e.t, e.sp)}</span><small>${I('speak')} sourate ${e.loc[0]}:${e.loc[1]}</small></button>`; }
function tjHub() {
  const T = window.TAJWEED; if (!T) return;
  openSheet(`<h2>Tajwid</h2><p class="mut" style="margin-top:-4px;font-size:14px">Les règles pour réciter le Coran correctement (lecture de Ḥafs ‘an ‘Âṣim). Chaque règle a sa couleur, selon le code des moushafs de tajwid Dar al-Ma‘rifah : rouge pour les prolongations (plus c’est foncé, plus c’est long), vert pour les nasalisations, bleu ciel pour la qalqala, bleu marine pour les lettres lourdes, gris pour ce qui ne se prononce pas.</p>
    <div class="qsbar"><button class="btn" id="tj-quiz">${I('target')}Quiz des règles</button><button class="btn ghost" id="tj-madd">${I('ear')}Quiz des madd</button></div>
    <button class="today qcard" id="tj-read" style="margin:4px 0 14px"><span class="ic">${I('book')}</span><span><b>Lire tout le Coran en couleurs</b><small>Les 114 sourates avec le tajwid colorié et la récitation d’Al-Ḥuṣarî</small></span>${I('chev')}</button>
    <label class="tjtog"><input type="checkbox" id="tj-on" ${tjOn() ? 'checked' : ''}> Afficher les couleurs du tajwid dans les sourates</label>
    ${TJGROUPS.map(([g, ids]) => `<h3 class="sec-t" style="margin-top:16px">${esc(g)}</h3><div class="tjlist">${ids.map(id => tjRow(tjIdx(id))).join('')}</div>`).join('')}
    <h3 class="sec-t" style="margin-top:16px">Les bases</h3><div class="tjlist">${T.bases.map((b, i) => `<button class="tjrow" data-tjb="${i}"><span class="tjsw" style="background:var(--pt)"></span><span><b>${esc(b.t)}</b></span>${I('chev')}</button>`).join('')}</div>
    <p class="credit" style="margin-top:14px">Annotations du tajwid : projet quran-tajweed (CC BY 4.0). Explications rédigées pour t’aider : pour une récitation parfaite, rien ne remplace un professeur qui t’écoute.</p>`,
    r => {
      r.addEventListener('click', e => { const a = e.target.closest('[data-tjr]'), b = e.target.closest('[data-tjb]'); if (a) tjRule(+a.dataset.tjr); else if (b) tjBase(+b.dataset.tjb); });
      $('#tj-quiz', r).onclick = () => { closeSheet(); tjQuiz(null); };
      $('#tj-madd', r).onclick = () => { closeSheet(); tjQuiz('madd'); };
      $('#tj-read', r).onclick = () => mushafIndex();
      $('#tj-on', r).onchange = e => { const pq = P('qur'); pq.set = pq.set || {}; pq.set.tj = e.target.checked; save(); };
    });
}
function tjRule(i) {
  const r = TAJWEED.rules[i];
  openSheet(`<button class="mini" id="tj-back">${I('chev','bk')}Toutes les règles</button><h2 style="margin-top:10px"><span class="tjsw tj${i}bg" style="display:inline-block;vertical-align:middle;margin-right:8px"></span>${esc(r.fr)}</h2><p class="ar qf" dir="rtl" lang="ar" style="font-size:22px;margin:-4px 0 6px">${r.ar}</p><p class="tjdur">${esc(r.short)}</p>
    <div class="tjbody">${r.html}</div>
    ${r.ex.length ? `<h3 class="sec-t">Exemples dans le Coran</h3><p class="mut" style="font-size:13px;margin:-4px 0 8px">Touche un exemple : tu entends le verset entier récité par al-Ḥuṣarî, pour que la règle s’applique comme dans une vraie récitation.</p><div class="tjexs">${r.ex.map(tjExHTML).join('')}</div><div class="tjvbox" id="tj-vbox" hidden></div>` : ''}
    ${r.ex.length >= 2 ? `<button class="btn wide" id="tj-rq" style="margin-top:14px">${I('target')}S’entraîner sur toutes les règles</button>` : ''}`,
    rt => {
      $('#tj-back', rt).onclick = () => tjHub();
      rt.addEventListener('click', e => { const b = e.target.closest('[data-tje]'); if (b) { $$('.tjex', rt).forEach(x => x.classList.toggle('on', x === b)); tjExPlay(r.ex[+b.dataset.tje], $('#tj-vbox', rt)); } });
      if ($('#tj-rq', rt)) $('#tj-rq', rt).onclick = () => { closeSheet(); tjQuiz(null); };
    });
}
function tjBase(i) { const b = TAJWEED.bases[i]; openSheet(`<button class="mini" id="tj-back">${I('chev','bk')}Tajwid</button><h2 style="margin-top:10px">${esc(b.t)}</h2><div class="tjbody">${b.h}</div>`, r => { $('#tj-back', r).onclick = () => tjHub(); }); }
const MADD_D = { madd_2: '2 temps', madd_246: '2, 4 ou 6 temps', madd_munfasil: '4 ou 5 temps', madd_muttasil: '4 ou 5 temps', madd_6: '6 temps', ghunnah: '2 temps' };
function tjQuiz(mode) {
  const R0 = TAJWEED.rules, steps = [];
  const usable = R0.map((r, i) => i).filter(i => R0[i].ex.length && (mode !== 'madd' || MADD_D[R0[i].id]));
  for (let k = 0; k < 12; k++) {
    const i = usable[k % usable.length], r = R0[i], e = pick(r.ex), tgt = e.k;
    const word = `<span class="ar qf qbw" dir="rtl" lang="ar">${tjColor(e.t, [[tgt[0], tgt[1], tgt[2]]])}</span>`;
    if (mode === 'madd') {
      const ds = [...new Set(Object.values(MADD_D))], o = ds.map(txt => ({ txt })), ans = o.find(x => x.txt === MADD_D[r.id]);
      steps.push({ type: 'gq', head: 'Combien de temps faut-il tenir la partie colorée ?', q: `<div class="qbig" style="flex-direction:column">${word}<small class="mut">${esc(r.fr)}</small></div>`, ans, opts: shuf(o), why: `<p>${esc(r.fr)} : ${esc(r.short)}.</p>`, tjex: e });
    } else {
      const others = shuf(usable.filter(j => j !== i && R0[j].c !== r.c)).slice(0, 3), o = shuf([i, ...others]).map(j => ({ txt: R0[j].fr, j }));
      steps.push({ type: 'gq', head: 'Quelle règle s’applique sur la partie colorée ?', q: `<div class="qbig" style="flex-direction:column">${word}</div>`, ans: o.find(x => x.j === i), opts: o, why: `<p><b>${esc(r.fr)}</b> : ${esc(r.short)}.</p>`, tjex: e });
    }
  }
  startSes('tj', shuf(steps), { title: mode === 'madd' ? 'Quiz des madd' : 'Quiz du tajwid', strong: false, noRetry: true });
}
function mushafIndex() {
  const S = TAJWEED.suras;
  openSheet(`<h2>Les 114 sourates</h2><p class="mut" style="margin-top:-4px">Touche une sourate pour la lire et l’écouter. Les longues récitations demandent internet.</p>
    <input class="mfind" id="mf-q" placeholder="Nom ou numéro de sourate">
    <div class="mlist">${S.map(([ar, tr, fr, n], i) => `<button data-ms="${i + 1}" data-k="${esc((i + 1) + ' ' + tr + ' ' + fr + ' ' + ar).toLowerCase()}"><span class="mn">${i + 1}</span><span><b>${esc(tr)}</b><small>${esc(fr)} · ${n} versets</small></span><span class="ar qf" dir="rtl" lang="ar">${ar}</span></button>`).join('')}</div><button class="mini" id="tj-back" style="margin-top:16px">${I('star')}Les couleurs du tajwid</button>`,
    r => {
      $('#tj-back', r).onclick = () => tjHub();
      $('#mf-q', r).oninput = e => { const q = norm(e.target.value); $$('[data-ms]', r).forEach(b => b.hidden = q && !norm(b.dataset.k).includes(q)); };
      r.addEventListener('click', e => { const b = e.target.closest('[data-ms]'); if (b) mushafRead(+b.dataset.ms); });
    });
}
function verseSrc(s, a) { return QURAN && QURAN.suras.some(x => x.n === s) ? qVerseFile(s, a) : `https://everyayah.com/data/Husary_64kbps/${QPAD(s)}${QPAD(a)}.mp3`; }
/* ======================= Mode pages : le moushaf de Médine (604 pages, 15 lignes) ======================= */
/* mushaf/pages.json : p = lignes de chaque page (bandeau ['h',sourate], basmala ['b'], ou premier mot [sourate, verset, n° du mot, 1 si centrée]), j = débuts des juz, d = ۞, s = ۩.
   Le texte vient toujours des fichiers de sourates : ici, seulement la mise en page. */
const FRS = {};
function loadFr(n) { if (FRS[n]) return Promise.resolve(FRS[n]); return fetch(`mushaf/fr/s${QPAD(n)}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => FRS[n] = j); }
/* ---------- la Fatiha en images (anim.js) ---------- */
/* passages d'une sourate : « fin~scène~titre~image » */
const PASC = {}, passages = s => PASC[s] = PASC[s] || (window.PASSAGES && PASSAGES[s] ? PASSAGES[s].split(/;(?=[\d.]+~)/).map(x => { const [e, id, t, im] = x.split('~'), r = FATIHA.RE[id], g = FATIHA.SG[id]; return { e: +e, id, sc: r ? r[0] : id, t: (t || '').trim() || (r ? r[1] : g[0]), im: im || (r ? r[2] : g[1]) }; }) : null);
async function fatihaShow(v, s = 1) {
  if (!window.FATIHA || !window.QURAN) return; let GN = null; if (!FATIHA.MOTS[s]) { try { await Promise.all([loadSura(s), loadFr(s), loadTaf(s)]); } catch (e) { toast('Ouvre cette sourate une fois avec internet.'); return; } GN = MUSH[s].v.map(t => ({ w: t.split(' ') })); if (!navigator.onLine && /^http/.test(verseSrc(s, v))) toast('Sans internet, pas de son pour cette sourate : l’image et le texte avancent tout seuls.'); } if (RD) RD.halt(); if (PG && PG.halt) PG.halt(); tfPill(); closeSheet();
  const N3 = TAJWEED.suras; let pre = null; FATIHA.open({ S: GN, pas: GN && passages(s), taf: GN && TAFS[s], nom: k => N3[k - 1][1], duree: () => curAudio && isFinite(curAudio.duration) && curAudio.duration > .3 ? curAudio.duration : 0, avance: n => { try { pre = new Audio(verseSrc(s, n)); pre.preload = 'auto'; } catch (e) { } }, pos: (a, b) => { const p = P('qur'); p.set = p.set || {}; p.set.anPos = [a, b]; save(); }, I, esc, wake, stop: qStop, suite: k => fatihaShow(1, k), verse: (n, cb) => qPlay(verseSrc(s, n), cb), temps: () => curAudio && !curAudio.paused ? curAudio.currentTime : null, pause: () => { try { curAudio && curAudio.pause(); } catch (e) { } }, reprise: () => { try { curAudio && curAudio.play().catch(() => { }); } catch (e) { } },
    aller: z => { const x = curAudio; if (!x) return; const f = () => { try { x.currentTime = z; } catch (e) { } }; x.readyState > 0 ? f() : x.addEventListener('loadedmetadata', f, { once: true }); }, trad: () => loadFr(s).then(() => FRS[s].f), un: v => { const p = P('qur'); p.set = p.set || {}; if (v != null) { p.set.anUn = v; save(); } return !!p.set.anUn; },
    tafsir: n => tafsirSheet(s, n),
    son: v => { const p = P('qur'); p.set = p.set || {}; if (v != null) { p.set.anSon = v; save(); } return p.set.anSon !== false; } }, v, s);
}
/* épisode animé d'une sourate */
async function episodeShow(k) {
  const E = window.EPISODES && EPISODES[k], s = E && E.s || k; if (!E || !window.FATIHA) return; const ar = [], fr = []; try { await Promise.all([loadSura(s), loadFr(s)]); MUSH[s].v.forEach((x, i) => { ar[i] = x; fr[i] = FRS[s].f[i]; }); /* verset d'une autre sourate : numéro sourate × 1000 + verset */ for (const [, , q] of E.textes) if (q > 999) { const z = Math.floor(q / 1000), n = q % 1000; await Promise.all([loadSura(z), loadFr(z)]); ar[q - 1] = MUSH[z].v[n - 1]; fr[q - 1] = FRS[z].f[n - 1]; } } catch (e) { toast('Ouvre cet épisode une fois avec internet.'); return; }
  if (RD) RD.halt(); if (PG && PG.halt) PG.halt(); tfPill(); qStop(); closeSheet(); FATIHA.film({ num: k, ep: { ...E, textes: E.textes.flatMap(x => x[3] ? x[3].map((c, i, L) => [c[0], i + 1 < L.length ? L[i + 1][0] - .15 : x[1], x[2], c, i]) : [x]), /* un long verset : un sous-titre par respiration du récitateur */ audio: `audio/ep/${k}.mp3` }, ar, fr, ou: q => `Sourate ${TAJWEED.suras[(q > 999 ? Math.floor(q / 1000) : s) - 1][1]} (${q > 999 ? Math.floor(q / 1000) : s}), verset ${q % 1000}`, I, esc, wake, dire: toast, versets: () => fatihaShow(E.v || 1, s) });
}
/* choix de la sourate en images : les 114, avec une vignette dessinée quand elle arrive à l'écran */
const ORDE = [2000, 111, 462, 701, 211, 121, 122, 123, 124, 125, 381, 281, 282, 283, 284, 186, 2001, 271, 371, 192, 191, 181, 187, 105]; /* épisodes dans l'ordre des récits, d'Âdam à l'Éléphant */
const VIGE = { 462: [68.6, 40], 186: [97, 60], 187: [122, 56], 2000: [92.3, 60], 701: [31.1, 50], 192: [143.8, 50], 105: [3.5, 56], 111: [69, 60], 211: [102, 60], 371: [97, 40], 271: [62, 30], 2001: [14, 40], 381: [86, 60], 121: [14, 12], 122: [2, 50], 123: [71.6, 60], 124: [85.3, 60], 125: [70.9, 40], 181: [103, 60], 191: [112, 30], 281: [70, 60], 282: [66, 60], 283: [80, 60], 284: [91, 60] }; /* vignette des épisodes : instant, première ligne */
const VIG1 = { 1: 0, 112: 15, 113: 19, 114: 26 };
const vigSura = s => { if (VIG1[s] != null) return VIG1[s]; const i = window.VIGS && VIGS[s], r = FATIHA.RE[i]; return r ? r[0] : i || 'neutre'; };
function imagesSheet() {
  const N3 = TAJWEED.suras, p = P('qur'), pos = p.set && p.set.anPos, ligne = i => { const x = N3[i], n = i + 1; return `<button class="btn ghost wide" data-im="${n}"><span class="vig" aria-hidden="true"><canvas width="234" height="224" data-sc="${n}"></canvas></span><span><b>${n}. ${esc(x[1])}</b><small>${esc(x[2])} · ${x[3]} versets</small></span></button>`; };
  openSheet(`<h2>Le Coran en images</h2><p>Le récitateur récite, l’image change avec le passage. «\u00a0Comprendre\u00a0» explique l’image et donne le tafsir.</p>${pos ? `<button class="btn wide" id="im-re" style="margin:0 0 12px">${I('play')}Reprendre : ${esc(N3[pos[0] - 1][1])}, verset ${pos[1]}</button>` : ''}${window.EPISODES ? `<h3 style="margin:4px 0 8px">Épisodes</h3><div class="imsu">${Object.keys(EPISODES).sort((a, b) => (ORDE.indexOf(+a) + 99) % 99 - (ORDE.indexOf(+b) + 99) % 99).map(k => `<button class="btn ghost wide epb" data-ep="${k}"><span class="vig" aria-hidden="true"><canvas width="234" height="224" data-sc="e${k}"></canvas></span><span><b>${esc(EPISODES[k].titre)}</b><small>${esc(EPISODES[k].nom)} · ${Math.round(EPISODES[k].dur / 60)} min</small></span></button>`).join('')}</div><h3 style="margin:18px 0 8px">Verset par verset</h3>` : ''}<input class="imq" id="im-q" type="search" placeholder="Chercher une sourate (nom ou numéro)" aria-label="Chercher une sourate"><div class="imsu">${N3.map((_, i) => ligne(i)).join('')}</div><p class="mut" style="margin-top:16px">Les prophètes, les anges et les compagnons ne sont jamais dessinés : on montre les lieux et les événements. Les titres et les images sont faits pour l’appli ; le tafsir est Al-Mukhtasar.</p>`, r => {
    r.onclick = e => { const z = e.target.closest('[data-ep]'); if (z) { episodeShow(+z.dataset.ep); return; } const b = e.target.closest('[data-im]'); if (b) fatihaShow(1, +b.dataset.im); }; const re = $('#im-re', r); if (re) re.onclick = () => fatihaShow(pos[1], pos[0]);
    $('#im-q', r).oninput = e => { const k = norm(e.target.value); $$('[data-im]', r).forEach(b => { const x = N3[b.dataset.im - 1]; b.hidden = !!k && !(b.dataset.im === k || norm(x[1] + ' ' + x[2]).includes(k)); }); };
    const file = []; let act = false; const suite = () => { const c = file.shift(); if (!c || !c.isConnected) { act = false; return; } act = true; const ek = c.dataset.sc[0] === 'e' && +c.dataset.sc.slice(1); if (ek && window.FILM) { c.width = FILM.W; c.height = 207; } const x = c.getContext('2d'), m = x.createImageData(c.width, c.height), s = +c.dataset.sc; new Uint32Array(m.data.buffer).set(ek ? FILM.image(ek, EPISODES[ek].plans, VIGE[ek] ? VIGE[ek][0] : 2).slice((VIGE[ek] ? VIGE[ek][1] : 40) * FILM.W, ((VIGE[ek] ? VIGE[ek][1] : 40) + 207) * FILM.W) : FATIHA.frame(vigSura(s), s === 114 ? 6 : 8)); x.putImageData(m, 0, 0); setTimeout(suite, 16); };
    const io = new IntersectionObserver(L => { L.forEach(z => { if (z.isIntersecting) { io.unobserve(z.target); file.push(z.target); } }); if (!act) suite(); }, { rootMargin: '300px' }); $$('[data-sc]', r).forEach(c => io.observe(c)); });
}
/* ---------- Tafsir : Al-Mukhtasar (français, hors ligne) et lien vers Ibn Kathir en français ---------- */
const TAFS = {}, loadTaf = n => TAFS[n] ? Promise.resolve(TAFS[n]) : fetch(`mushaf/taf/s${QPAD(n)}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => TAFS[n] = j);
const IKS = 'al-fatihah al-baqarah aal-e-imran an-nisa al-maidah al-anam al-araf al-anfal at-tawbah yunus hud yusuf ar-rad ibrahim al-hijr an-nahl al-isra al-kahf maryam ta-ha al-anbiya al-hajj al-muminun an-nur al-furqan ash-shuara an-naml al-qasas al-ankabut ar-rum luqman as-sajdah al-ahzab saba fatir ya-sin as-saffat sad az-zumar ghafir fussilat ash-shuraa az-zukhruf ad-dukhan al-jathiyah al-ahqaf muhammad al-fath al-hujurat qaf adh-dhariyat at-tur an-najm al-qamar ar-rahman al-waqiah al-hadid al-mujadilah al-hashr al-mumtahanah as-saff al-jumuah al-munafiqun at-taghabun at-talaq at-tahrim al-mulk al-qalam al-haqqah al-maarij nuh al-jinn al-muzzammil al-muddaththir al-qiyamah al-insan al-mursalat an-naba an-naziat abasa at-takwir al-infitar al-mutaffifin al-inshiqaq al-buruj at-tariq al-ala al-ghashiyah al-fajr al-balad ash-shams al-layl ad-duhaa ash-sharh at-tin al-alaq al-qadr al-bayyinah az-zalzalah al-adiyat al-qariah at-takathur al-asr al-humazah al-fil quraysh al-maun al-kawthar al-kafirun an-nasr al-masad al-ikhlas al-falaq an-naas'.split(' '), ikUrl = (s, a) => `https://tafsir.be/sourate/${s}-${IKS[s - 1]}/?ayah=${a}#tafsir-${a}`;
function tafsirSheet(s, a) {
  tfPill(); const S = TAJWEED.suras; let live = false, turn = 0;
  const go = async (ns, na) => { const my = ++turn; if (live) qStop(); live = false; s = ns; a = na; let ok = true;
    try { await Promise.all([loadSura(s), loadFr(s), loadTaf(s)]); } catch (e) { ok = false; } if (my !== turn) return;
    const N = S[s - 1][3], first = s === 1 && a === 1, end = s === 114 && a === N;
    openSheet(`<div class="tfx"><h2>Tafsir</h2><div class="tfs"><select id="tf-s" aria-label="Sourate">${S.map((x, i) => `<option value="${i + 1}" ${i + 1 === s ? 'selected' : ''}>${i + 1}. ${esc(x[1])}</option>`).join('')}</select><select id="tf-a" aria-label="Verset">${Array.from({ length: N }, (_, i) => `<option value="${i + 1}" ${i + 1 === a ? 'selected' : ''}>Verset ${i + 1}</option>`).join('')}</select></div>
      ${ok ? `<div class="tfv"><p class="bka qf" dir="rtl" lang="ar">${tjColor(MUSH[s].v[a - 1], MUSH[s].t[a - 1])}</p><p class="bkf">${esc(FRS[s].f[a - 1])}</p><button class="chip tfc" id="tf-p">${I('play')}Écouter</button></div>${window.FATIHA && window.PASSAGES ? `<button class="btn wide" id="tf-an" style="margin:0 0 16px">${I('play')}Voir l’explication animée</button>` : ''}<h3>Explication</h3><p class="tft">${esc(TAFS[s][a - 1])}</p>` : '<p class="mut">Impossible de charger cette sourate. Ouvre-la une fois avec une connexion internet.</p>'}
      <p class="mut tfn">Explication : « Al-Mukhtasar », le résumé de l’exégèse du Coran, du Centre d’Exégèse pour les Études Coraniques. Traduction française V1.0.0, QuranEnc.com. Ibn Kathir s’ouvre sur le site tafsir.be, avec internet.</p>
      <div class="tfb"><button class="btn ghost" data-tn="-1" ${first ? 'disabled' : ''} aria-label="Verset précédent">${I('chev', 'bk')}</button><a class="btn" id="tf-ik" href="${ikUrl(s, a)}" target="_blank" rel="noopener">${I('book')}Ibn Kathir</a><button class="btn ghost" data-tn="1" ${end ? 'disabled' : ''} aria-label="Verset suivant">${I('chev')}</button></div></div>`, r => {
      $('#tf-s', r).onchange = e => go(+e.target.value, 1); $('#tf-a', r).onchange = e => go(s, +e.target.value);
      $$('[data-tn]', r).forEach(b => b.onclick = () => { const k = +b.dataset.tn; if (k > 0) a < N ? go(s, a + 1) : go(s + 1, 1); else a > 1 ? go(s, a - 1) : go(s - 1, S[s - 2][3]); });
      const an = $('#tf-an', r); if (an) an.onclick = () => fatihaShow(a, s);
      const pb = $('#tf-p', r), set = v => { live = v; pb.innerHTML = v ? `${I('stop')}Arrêter` : `${I('play')}Écouter`; }; if (pb) pb.onclick = () => { if (live) { qStop(); set(false); return; } set(true); qPlay(verseSrc(s, a), () => { if (pb.isConnected) set(false); }); }; }); };
  go(s, a);
}
/* petit bouton « Tafsir » qui apparaît quand on touche un verset */
let tfT = 0;
function tfPill(s, a) {
  clearTimeout(tfT); let b = $('#tfp'); if (!s) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('button'); b.id = 'tfp'; b.className = 'btn'; document.body.appendChild(b); } b.classList.toggle('low', !!(RD && !RD.el.classList.contains('off'))); b.innerHTML = `${I('book')}Tafsir du verset ${a}`;
  b.onclick = () => { if (RD) RD.halt(); if (PG && PG.halt) PG.halt(); tafsirSheet(s, a); }; tfT = setTimeout(() => b.remove(), 12000);
}
let PGS = null;
function loadPages() {
  if (PGS) return Promise.resolve(PGS);
  return fetch('mushaf/pages.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => {
    const T = []; j.at = j.p.map(L => { const i = T.length; L.forEach(x => { if (typeof x[0] === 'number') T.push(x); }); return i; }); j.T = T; j.div = new Set(j.d.map(x => x[0] + ':' + x[1])); j.saj = new Set(j.s.map(x => x[0] + ':' + x[1])); return PGS = j; });
}
const pgCmp = (a, b) => a[0] - b[0] || a[1] - b[1];
const pageOf = (s, a) => { let lo = 0, hi = 603; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (pgCmp(PGS.T[PGS.at[m]], [s, a]) <= 0) lo = m; else hi = m - 1; } return lo + 1; };
const juzOf = p => { const f = PGS.T[PGS.at[p - 1]]; let k = 0; while (k < 29 && pgCmp(PGS.j[k + 1], f) <= 0) k++; return k + 1; };
const pgSuras = p => { const f = PGS.T[PGS.at[p - 1]], n = PGS.at[p] !== undefined ? PGS.T[PGS.at[p]] : [115, 1], o = []; for (let s = f[0]; s < n[0] || (s === n[0] && n[1] > 1); s++) o.push(s); return o; };
const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
async function pageLeaf(p) {
  await Promise.all(pgSuras(p).concat(1).map(loadSura)); const el = document.createElement('div'); el.className = 'leaf'; el.dataset.p = p;
  let ti = PGS.at[p - 1]; const memo = {}, words = (s, a) => memo[s + ':' + a] || (memo[s + ':' + a] = tjWords(MUSH[s].v[a - 1], MUSH[s].t[a - 1]));
  const line = x => {
    const e = PGS.T[++ti] || [115, 1, 0]; let [s, a, k] = x, out = '';
    while (s < e[0] || (s === e[0] && (a < e[1] || (a === e[1] && k < e[2])))) {
      const w = words(s, a), same = s === e[0] && a === e[1], to = same ? e[2] : w.length, key = s + ':' + a;
      out += `<span class="pv" data-pv="${key}">${k === 0 && PGS.div.has(key) ? '<span class="pgm">۞</span> ' : ''}${w.slice(k, to).join(' ')}${to === w.length ? `${PGS.saj.has(key) ? ' <span class="pgm">۩</span>' : ''} <span class="pn">${arNum(a)}</span>` : ''}</span> `;
      if (same) break; k = 0; a++; if (a > MUSH[s].v.length) { s++; a = 1; }
    }
    return `<div class="pl${x[3] ? ' c' : ''}"><span>${out.trimEnd()}</span></div>`;
  };
  const f = PGS.T[ti], S = TAJWEED.suras;
  el.innerHTML = `<div class="pgh"><span class="qf" lang="ar">${S[f[0] - 1][0]}</span><button class="pgg" dir="ltr">${esc(S[f[0] - 1][1])} · page ${p}${I('chev')}</button><span dir="ltr">Juz ${juzOf(p)}</span></div><div class="pgb" lang="ar" dir="rtl">${PGS.p[p - 1].map(x => x[0] === 'h' ? `<div class="pl hd"><b>${S[x[1] - 1][0]}</b></div>` : x[0] === 'b' ? `<div class="pl c bs"><span>${MUSH[1].v[0]}</span></div>` : line(x)).join('')}</div><div class="pgf" dir="ltr">${p}</div>`;
  return el;
}
/* chaque ligne est ajustée à la largeur de la page, comme sur le papier : on n'écarte que les mots */
const plain = s => { s.position = s.left = s.top = s.margin = s.width = s.zoom = ''; };
function fitLeaf(el) {
  const b = $('.pgb', el); plain(b.style); const W = b.clientWidth - 16, H = b.parentNode.parentNode.clientHeight - 100, gt = SET('qur').pgQ || 1, big = gt > 1.01, n = b.children.length;
  el.classList.toggle('gros', big); el.classList.toggle('few', n < 10); b.style.transition = 'none'; b.style.transform = ''; b.style.fontSize = '20px'; const L = $$('.pl:not(.hd)>span', b); L.forEach(x => { x.style.wordSpacing = x.style.fontSize = ''; });
  const nat = L.map(x => x.getBoundingClientRect().width || x.offsetWidth), wide = Math.max(...nat), sorted = [...nat].sort((x, y) => y - x);
  let F = Math.min(20 * W / wide * 1.05, 20 * W / (sorted[Math.min(2, sorted.length - 1)] || wide)); if (n < 10) F = Math.min(20 * W / wide, W / 11);
  const lh = Math.max(F * 1.72, Math.min(F * 2.5, H / Math.max(15, n))); if (H / 15 < F * 1.72 && innerHeight > innerWidth) F = Math.max(F * .86, H / 15 / 1.72);
  b.style.setProperty('--lh', Math.round(Math.max(F * 1.72, Math.min(lh, F * 2.5))) + 'px');
  if (big) { b.style.fontSize = F * gt + 'px'; return; }
  b.style.fontSize = F + 'px';
  L.forEach((x, i) => { let w = nat[i] * F / 20; if (w > W) { x.style.fontSize = (W / w * .998) + 'em'; return; } if (x.parentNode.classList.contains('c')) return; const g = (x.textContent.match(/ /g) || []).length; if (g) x.style.wordSpacing = (W - w) / g + 'px'; });
}
let PG = null, PZ = 1;
const STOPI = '<svg class="i" viewBox="0 0 24 24"><path fill="currentColor" d="M6 6h12v12H6z"/></svg>';
/* le bouton de lecture suit tout ce qui joue : un verset touché ou une lecture enchaînée */
const playBtn = (b, v) => { b.innerHTML = v ? STOPI : I('play'); b.classList.toggle('live', v); b.setAttribute('aria-pressed', v); b.setAttribute('aria-label', v ? 'Arrêter' : 'Écouter'); };
const LOUPE = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21M10.500 7.800v5.400M7.800 10.500h5.400"/></svg>';
function pageClose() { if (!PG) return; const g = PG; PG = null; qStop(); wake(false); if (g.ro) g.ro.disconnect(); removeEventListener('keydown', g.key); g.el.remove(); if (!RD || RD.el.classList.contains('off')) document.body.classList.remove('pgon'); }
async function pageRead(n, focus, warm) {
  if (!warm) closeSheet(); if (PG && PG.tj === tjOn()) { if (warm) return; if (PG.show) { PG.show(n, focus); return; } PG.want = [n, focus]; PG.el.classList.remove('off'); document.body.classList.add('pgon'); if (RD) RD.hide(); return; }
  pageClose(); PZ = 1; const pq = P('qur'), S = TAJWEED.suras, off = () => el.classList.contains('off'), mark = (s, a) => { if (off()) return; const l = pq.lastRead; if (!l || l.s !== s || l.a !== a) { pq.lastRead = { s, a }; save(); } };
  pq.set = pq.set || {}; if (!warm) { pq.set.mode = 'page'; save(); }
  const el = document.createElement('div'); el.id = 'pg'; if (warm) el.className = 'off'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lecture par pages');
  el.innerHTML = `<div class="pgt"><button class="btn ghost" id="pg-x" aria-label="Fermer">${I('x')}</button><button class="chip on">Pages</button><button class="chip" data-md="defile">Texte</button><button class="chip" data-md="brique">Versets</button><button class="btn ghost" id="pg-s" aria-label="Options">Aa</button></div><div class="stage"><p class="mut">Chargement…</p></div>
    <div class="pgc"><button class="btn ghost" id="pg-n">${I('chev', 'bk')}Suivante</button><button class="btn sq" id="pg-p" aria-label="Écouter">${I('play')}</button><button class="btn ghost sq" id="pg-z" aria-label="Zoomer">${LOUPE}</button><button class="btn ghost" id="pg-b">Précédente${I('chev')}</button></div>`;
  document.body.appendChild(el); if (!warm) { document.body.classList.add('pgon'); if (RD) RD.hide(); } const st = $('.stage', el), me = PG = { el, tj: tjOn() }; let cur = 0, busy = false, play = null, sel = null, live = false, pinch = null; const cache = new Map();
  try { await Promise.all([loadPages(), document.fonts.load('20px QHafs', 'ا').catch(() => { })]); await document.fonts.ready; } catch (e) { st.innerHTML = '<p class="mut">Impossible de charger les pages. Ouvre-les une fois avec une connexion internet.</p>'; $('#pg-x', el).onclick = () => { pageClose(); readerClose(); }; if (warm && off()) pageClose(); return; }
  if (PG !== me) return;
  const leaf = async p => { if (p < 1 || p > 604) return null; if (!cache.has(p)) { const q = pageLeaf(p); cache.set(p, q); q.catch(() => cache.delete(p)); } return cache.get(p); };
  const hl = () => { $$('.pv.play', el).forEach(x => x.classList.remove('play')); if (sel) $$(`[data-pv="${sel}"]`, el).forEach(x => x.classList.add('play')); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ZMAX = 3.5, top = () => $(`.leaf[data-p="${cur}"]`, st), two = e => { const [a, b] = e.touches, q = st.getBoundingClientRect(), o = $('.leaf', st).offsetLeft; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2 - q.left - o, y: (a.clientY + b.clientY) / 2 - q.top }; };
  let glide = 0, pan = null, raf = 0;
  const paint1 = L => { const g = L.z, k = g.b || 1, s = $('.pgb', L).style; s.transform = k > 1 ? `translate(${((g.ox + g.x) / k).toFixed(3)}px,${((g.oy + g.y) / k).toFixed(3)}px)${g.z === k ? '' : ` scale(${(g.z / k).toFixed(5)})`}` : g.z === 1 && !g.x && !g.y ? '' : `translate(${g.x.toFixed(2)}px,${g.y.toFixed(2)}px) scale(${g.z.toFixed(4)})`; };
  /* « crisp » : la page posée passe d'une image agrandie à du vrai texte à cette taille, exactement au même endroit */
  const crisp = L => { const g = L.z, s = $('.pgb', L).style; s.transition = 'none'; s.willChange = ''; if (g.z > 1) { if (g.b !== g.z) { g.b = g.z; s.position = 'absolute'; s.left = s.top = '0'; s.margin = '0'; s.width = g.w + 'px'; s.zoom = g.z; } } else if (g.b) { g.b = 0; plain(s); } paint1(L); };
  const draw = L => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; paint1(L); }); };
  /* limites : la page couvre toujours l'écran, on ne peut pas la perdre */
  const bound = (g, x, y) => { const w = g.w * g.z, h = g.h * g.z, ax = (a, lo, hi) => Math.max(lo, Math.min(hi, a)); const X = w > g.W - 12 ? ax(x, g.W - 8 - w - g.ox, 8 - g.ox) : (g.W - w) / 2 - g.ox, Y = h > g.H - 60 ? ax(y, g.H - 10 - h - g.oy, 56 - g.oy) : 48 + (g.H - 48 - h) / 2 - g.oy; return { x: X, y: Y, ex: x - X, ey: y - Y }; };
  /* pendant le geste la page est une image (fluide) ; au repos elle est redessinée nette */
  const soft = L => { clearTimeout(L.zt); const b = $('.pgb', L); b.style.transition = 'none'; b.style.willChange = 'transform'; }, sharp = L => { clearTimeout(L.zt); L.zt = setTimeout(() => crisp(L), 60); };
  const ease = (L, ms) => { const g = L.z, b = $('.pgb', L), q = g.z === 1 ? { x: 0, y: 0 } : bound(g, g.x, g.y); g.x = q.x; g.y = q.y; cancelAnimationFrame(raf); raf = 0; void b.offsetWidth; b.style.transition = calm ? 'none' : `transform ${ms}ms cubic-bezier(.2,.7,.2,1)`; paint1(L); L.zt && clearTimeout(L.zt); L.zt = setTimeout(() => { if (!pinch && !(pan && pan.on)) crisp(L); }, ms + 20); };
  /* mesure la page posée, et la place en haut à droite si on est zoomé */
  const home = L => { const b = $('.pgb', L); clearTimeout(L.zt); plain(b.style); b.style.transition = 'none'; b.style.transform = ''; const g = L.z = { z: PZ, x: 0, y: 0, ox: b.offsetLeft, oy: b.offsetTop - (PZ > 1 ? 0 : L.scrollTop), w: b.offsetWidth, h: b.offsetHeight, W: L.clientWidth, H: L.clientHeight }; L.classList.toggle('zm', PZ > 1); if (PZ > 1) { L.scrollTop = 0; const q = bound(g, -1e6, 1e6); g.x = q.x; g.y = q.y; crisp(L); } else paint1(L); return g; };
  const level = z => { PZ = z; st.classList.toggle('z', z > 1); const L = top(); L.classList.toggle('zm', z > 1); const B = $('#pg-z', el); B.innerHTML = z > 1 ? `<b>×${z.toFixed(1).replace('.', ',').replace(',0', '')}</b>` : LOUPE; B.setAttribute('aria-label', z > 1 ? 'Changer le zoom' : 'Zoomer'); setTimeout(() => { if (PG === me && !pinch) $$('.leaf', st).forEach(x => { if (x !== top()) home(x); }); }, 420); };
  const put = (l, z) => { l.style.cssText = `z-index:${z}`; l.classList.remove('turn'); if (l.parentNode !== st) { st.appendChild(l); fitLeaf(l); home(l); } };
  /* feuilles posées : la page en cours dessus, les voisines prêtes dessous */
  const settle = async (p, s, a) => {
    const l = await leaf(p).catch(() => null); if (PG !== me) return; if (!l) { if (!off()) toast('Cette page n’est pas encore téléchargée', 2600); return false; }
    cur = p; st.querySelectorAll('.stage>p').forEach(x => x.remove()); put(l, 3); if (!l.z || l.z.z !== PZ) home(l); if (PZ === 1) l.scrollTop = 0; $$('.leaf', st).forEach(x => { if (x !== l) { x.style.cssText = 'z-index:1;visibility:hidden'; if (Math.abs(+x.dataset.p - p) > 1) { x.remove(); cache.delete(+x.dataset.p); } } });
    const f = PGS.T[PGS.at[p - 1]], v = s ? [s, a] : (([...l.querySelectorAll('.pv')].map(x => x.dataset.pv.split(':').map(Number)))[0] || f); mark(v[0], v[1]); readyRest();
    $('#pg-n', el).disabled = p >= 604; $('#pg-b', el).disabled = p <= 1; hl();
    for (const q of [p + 1, p - 1]) leaf(q).then(x => { if (x && PG === me && Math.abs(q - cur) === 1 && x.parentNode !== st) { put(x, 1); x.style.visibility = 'hidden'; } }).catch(() => { }); return true;
  };
  /* la feuille tourne autour de la reliure, à droite ; t = 0 posée, 1 tournée */
  const pose = (l, t) => { l.classList.add('turn'); l.style.transform = `rotateY(${(t * 100).toFixed(2)}deg)`; l.style.setProperty('--sh', (Math.sin(Math.min(1, t) * Math.PI) * .5 + t * .15).toFixed(3)); l.style.visibility = t > .9 ? 'hidden' : 'visible'; };
  const start = d => { const top = cache.get(cur), oth = cache.get(cur + d); return Promise.all([top, oth]).then(([a, b]) => { if (!a || !b || PG !== me) return null; if (b.parentNode !== st) put(b, 1); b.style.visibility = 'visible'; b.scrollTop = 0; if (d > 0) { a.style.zIndex = 4; b.style.zIndex = 2; return { l: a, d, t: 0 }; } b.style.zIndex = 4; pose(b, 1); return { l: b, d, t: 1 }; }); };
  const finish = (T, done) => new Promise(res => { const goal = T.d > 0 ? (done ? 1 : 0) : (done ? 0 : 1), a = T.t, D = calm ? 1 : 140 + 300 * Math.abs(goal - a); let t0 = 0; const tick = n => { if (PG !== me) return res(); if (!t0) t0 = n; const k = Math.min(1, (n - t0) / D), e = 1 - (1 - k) ** 2.4; T.t = a + (goal - a) * e; pose(T.l, T.t); if (k < 1) requestAnimationFrame(tick); else { settle(done ? cur + T.d : cur).then(res); } }; requestAnimationFrame(tick); });
  const turn = async d => { if (busy || cur + d < 1 || cur + d > 604) return; busy = true; try { await leaf(cur + d); const T = await start(d); if (T) await finish(T, true); } catch (e) { toast('Cette page n’est pas encore téléchargée', 2600); } busy = false; };
  const go = async (s, a) => { const p = pageOf(s, a); if (p !== cur) { if (p === cur + 1 && !busy) await turn(1); else await settle(p, s, a); } mark(s, a); };
  /* écoute : verset après verset, la page tourne toute seule */
  const btn = () => { playBtn($('#pg-p', el), live); };
  const stop = () => { live = false; play = null; sel = null; qStop(); wake(false); btn(); hl(); };
  const say = async (s, a, chain) => { qStop(); live = true; const tk = QSEQ; play = chain || null; wake(!!chain); btn(); await go(s, a); if (PG !== me || tk !== QSEQ) return; sel = s + ':' + a; hl(); const v = $('.pv.play', el); if (v && PZ > 1) { const L = v.closest('.leaf'), g = L.z, B = $('.pgb', L), kk = g.w * g.z / B.getBoundingClientRect().width, q0 = v.getClientRects()[0], q = { right: q0.right * kk, top: q0.top * kk }, k = L.getBoundingClientRect(); if (!pinch && !pan) { cancelAnimationFrame(glide); g.x -= q.right - k.right + 24; g.y -= q.top - k.top - k.height * .3; soft(L); ease(L, 420); } } else if (v && cache.has(cur)) { const L = v.closest('.leaf'); if (L.scrollHeight > L.clientHeight + 4) v.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    qPlay(verseSrc(s, a), () => { if (PG !== me || tk !== QSEQ) return; if (!chain) { live = false; sel = null; btn(); hl(); return; } if (a < S[s - 1][3]) say(s, a + 1, true); else if (s < 114) say(s + 1, 1, true); else stop(); });
    if (a < S[s - 1][3]) { const nx = verseSrc(s, a + 1); if (chain && !/^http/.test(nx)) fetch(nx).catch(() => { }); } };
  /* le doigt : on tire la page vers la droite pour avancer, vers la gauche pour revenir, comme un moushaf */
  let d0 = null, T = null, swiped = 0;
  /* zoom : seule l'échelle de la page change, jamais sa mise en page. Deux doigts, ou la loupe ; un doigt déplace la page agrandie */
  st.addEventListener('touchstart', e => {
    const L = top(); if (!L || (d0 && d0.on)) return; const n = e.touches.length;
    if (n === 2) { if (busy) return; e.preventDefault(); d0 = null; pan = null; cancelAnimationFrame(glide); const m = two(e), g = L.z || home(L); soft(L); pinch = { L, g, d: m.d, z: g.z, px: (m.x - g.ox - g.x) / g.z, py: (m.y - g.oy - g.y) / g.z }; swiped = performance.now(); }
    else if (n === 1 && PZ > 1) { const t = e.touches[0], g = L.z; cancelAnimationFrame(glide); pan = { L, g, x0: t.clientX, y0: t.clientY, x: g.x, y: g.y, lx: t.clientX, ly: t.clientY, t: performance.now(), vx: 0, vy: 0, on: false }; }
  }, { passive: false });
  st.addEventListener('touchmove', e => {
    if (pinch) { if (e.cancelable) e.preventDefault(); if (e.touches.length < 2) return; const m = two(e), { L, g } = pinch; let z = pinch.z * m.d / pinch.d; if (z < 1) z = 1 - (1 - z) * .35; if (z > ZMAX) z = ZMAX + (z - ZMAX) * .25; g.z = z; g.x = m.x - g.ox - pinch.px * z; g.y = m.y - g.oy - pinch.py * z; draw(L); return; }
    if (!pan) return; const t = e.touches[0], dx = t.clientX - pan.x0, dy = t.clientY - pan.y0; if (!pan.on) { if (Math.hypot(dx, dy) < 7) return; pan.on = true; soft(pan.L); pan.x0 += dx; pan.y0 += dy; pan.lx = t.clientX; pan.ly = t.clientY; pan.t = performance.now(); return; }
    if (e.cancelable) e.preventDefault(); const n = performance.now(), dt = Math.max(4, n - pan.t); pan.vx = pan.vx * .6 + (t.clientX - pan.lx) / dt * .4; pan.vy = pan.vy * .6 + (t.clientY - pan.ly) / dt * .4; pan.lx = t.clientX; pan.ly = t.clientY; pan.t = n;
    const q = bound(pan.g, pan.x + t.clientX - pan.x0, pan.y + t.clientY - pan.y0); pan.g.x = q.x + q.ex * .3; pan.g.y = q.y + q.ey * .3; draw(pan.L);
  }, { passive: false });
  const lift = e => {
    if (pinch) { if (e.touches.length > 1) return; const { L, g } = pinch; pinch = null; swiped = performance.now(); level(g.z < 1.06 ? 1 : Math.min(ZMAX, g.z)); if (g.z !== PZ) { const cx = st.clientWidth / 2, cy = st.clientHeight / 2, k = PZ / g.z; g.x = cx - (cx - g.ox - g.x) * k - g.ox; g.y = cy - (cy - g.oy - g.y) * k - g.oy; g.z = PZ; } ease(L, 200);
      if (e.touches.length === 1 && PZ > 1) { const t = e.touches[0]; pan = { L, g, x0: t.clientX, y0: t.clientY, x: g.x, y: g.y, lx: t.clientX, ly: t.clientY, t: performance.now(), vx: 0, vy: 0, on: false }; } return; }
    if (!pan || e.touches.length) return; const o = pan; pan = null; if (!o.on) return; swiped = performance.now(); let vx = o.vx, vy = o.vy, n0 = performance.now(); if (n0 - o.t > 80) vx = vy = 0;
    const run = n => { const dt = Math.min(32, Math.max(0, n - n0)); n0 = n; const k = Math.pow(.996, dt); vx *= k; vy *= k; const q = bound(o.g, o.g.x + vx * dt, o.g.y + vy * dt); if (q.ex) vx = 0; if (q.ey) vy = 0; o.g.x = q.x; o.g.y = q.y; draw(o.L); if (Math.hypot(vx, vy) > .02 && PG === me) glide = requestAnimationFrame(run); else sharp(o.L); };
    const q = bound(o.g, o.g.x, o.g.y); if (q.ex || q.ey) ease(o.L, 200); else glide = requestAnimationFrame(run);
  };
  st.addEventListener('touchend', lift); st.addEventListener('touchcancel', lift);
  $('#pg-z', el).onclick = () => { const L = top(); if (!L || busy) return; const g = L.z || home(L), z = PZ < 1.3 ? 1.5 : PZ < 1.9 ? 2.2 : 1, fx = PZ > 1 ? st.clientWidth / 2 : st.clientWidth - 16, fy = PZ > 1 ? st.clientHeight / 2 : 60, px = (fx - g.ox - g.x) / g.z, py = (fy - g.oy - g.y) / g.z; cancelAnimationFrame(glide); g.z = z; g.x = fx - g.ox - px * z; g.y = fy - g.oy - py * z; level(z); soft(L); ease(L, 280); };
  st.addEventListener('gesturestart', e => e.preventDefault());
  st.addEventListener('pointerdown', e => { if (busy || pinch || PZ > 1 || !e.isPrimary || (e.pointerType === 'mouse' && e.button)) return; d0 = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, on: false }; });
  st.addEventListener('pointermove', e => { if (!d0 || pinch || e.pointerId !== d0.id) return; const dx = e.clientX - d0.x, dy = e.clientY - d0.y;
    if (!d0.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) { if (Math.abs(dy) > 24) d0 = null; return; } const d = dx > 0 ? 1 : -1; if (cur + d < 1 || cur + d > 604) { d0 = null; return; } d0.on = true; d0.d = d; busy = true; try { st.setPointerCapture(e.pointerId); } catch (x) { } const o = d0; start(d).then(q => { T = q; o.T = q; if (!q) { busy = false; if (d0 === o) d0 = null; } else if (o.up) o.up(); }).catch(() => { busy = false; d0 = null; }); }
    if (d0 && T) { const k = Math.max(0, Math.min(1, dx * d0.d / (st.clientWidth * .85))); T.t = T.d > 0 ? k : 1 - k; pose(T.l, T.t); } });
  const up = e => { const o = d0; if (!o || e.pointerId !== o.id) return; d0 = null; if (!o.on) return; swiped = performance.now(); const dx = (e.clientX - o.x) * o.d, v = dx / (performance.now() - o.t), done = e.type !== 'pointercancel' && (dx > st.clientWidth * .3 || (v > .35 && dx > 24)); const f = () => { const q = o.T; T = null; finish(q, done).then(() => { busy = false; }); }; if (done && live) stop(); if (o.T) f(); else o.up = f; };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  st.addEventListener('click', e => { if (performance.now() - swiped < 350) return; if (e.target.closest('.pgg')) { goSheet(); return; } const v = e.target.closest('[data-pv]'); if (!v) return; if (live) { stop(); return; } const [s, a] = v.dataset.pv.split(':').map(Number); say(s, a, false); tfPill(s, a); });
  $('#pg-n', el).onclick = () => { if (live) stop(); turn(1); }; $('#pg-b', el).onclick = () => { if (live) stop(); turn(-1); }; $('#pg-x', el).onclick = readerClose;
  $('#pg-p', el).onclick = () => { if (live) { stop(); return; } const l = pq.lastRead, f = $$(`.leaf[data-p="${cur}"] .pv`, st)[0].dataset.pv.split(':').map(Number); const v = l && pageOf(l.s, l.a) === cur ? [l.s, l.a] : f; say(v[0], v[1], true); };
  const refit = () => { $$('.leaf', st).forEach(l => { fitLeaf(l); home(l); }); }; let rt = 0; me.rs = () => { clearTimeout(rt); rt = setTimeout(refit, 120); }; me.ro = new ResizeObserver(me.rs); me.ro.observe(st);
  me.key = e => { if (off() || !$('#sheet').hidden) return; if (e.key === 'ArrowLeft') turn(1); else if (e.key === 'ArrowRight') turn(-1); else if (e.key === 'Escape') readerClose(); }; addEventListener('keydown', me.key);
  const redo = async () => { const l = pq.lastRead; $$('.leaf', st).forEach(x => x.remove()); cache.clear(); await settle(cur, l.s, l.a); };
  const opt = (a, f, on) => a.map((x, i) => `<option value="${i + 1}" ${i + 1 === on ? 'selected' : ''}>${esc(f(x, i))}</option>`).join('');
  const goSheet = () => { stop(); const l = pq.lastRead; openSheet(`<h2>Aller à…</h2><div class="pgo"><label>Sourate<select id="go-s">${opt(S, (x, i) => `${i + 1}. ${x[1]}`, l.s)}</select></label><label>Juz<select id="go-j">${opt(PGS.j, (x, i) => `Juz ${i + 1}`, juzOf(cur))}</select></label><label>Page (1 à 604)<input id="go-p" type="number" inputmode="numeric" min="1" max="604" value="${cur}"></label><button class="btn wide" id="go-ok">Aller à la page</button></div>`, r => {
    const to = (s, a) => { closeSheet(); settle(pageOf(s, a), s, a); }; $('#go-s', r).onchange = e => to(+e.target.value, 1); $('#go-j', r).onchange = e => to(...PGS.j[+e.target.value - 1]);
    $('#go-ok', r).onclick = () => { const p = Math.max(1, Math.min(604, Math.round(+$('#go-p', r).value) || cur)); closeSheet(); settle(p); }; $('#go-p', r).onkeydown = e => { if (e.key === 'Enter') $('#go-ok', r).click(); }; }); };
  $('.pgt', el).addEventListener('click', e => { const b = e.target.closest('[data-md]'); if (!b) return; const l = pq.lastRead; stop(); pq.set.mode = b.dataset.md; save(); mushafRead(l.s, l.a - 1); });
  $('#pg-s', el).onclick = () => { const paint = () => { const big = (SET('qur').pgQ || 1) > 1.01; openSheet(`<h2>Affichage</h2><div class="card"><b>Taille du texte</b><div class="seg two"><button class="chip ${big ? '' : 'on'}" data-z="1">Page entière</button><button class="chip ${big ? 'on' : ''}" data-z="1.45">Grand texte</button></div><p class="mut" style="margin:10px 0 0">Page entière : les mêmes lignes que le moushaf de Médine. Grand texte : les mêmes pages, à faire défiler. Plan des pages : KFGQPC, via quran.ws (CC BY 4.0).</p></div>
      <div class="card"><b>Couleurs du tajwid</b><div class="seg two"><button class="chip ${tjOn() ? 'on' : ''}" data-c="1">Avec</button><button class="chip ${tjOn() ? '' : 'on'}" data-c="0">Sans</button></div></div>
      <div class="card"><b>Mode de lecture</b><div class="seg"><button class="chip on">Pages</button><button class="chip" data-sc="defile">Texte</button><button class="chip" data-sc="brique">Versets</button></div><p class="mut" style="margin:10px 0 0">Versets : une carte par verset, avec la phonétique et la traduction.</p></div><button class="btn wide" id="pg-tf" style="margin-bottom:10px">${I('book')}Tafsir</button><button class="btn wide" id="pg-rc">${I('mic')}Réciter cette sourate et me vérifier</button>`, r => {
      r.onclick = async e => { const z = e.target.closest('[data-z]'), k = e.target.closest('[data-c]'), l = pq.lastRead; if (z) { pq.set.pgQ = +z.dataset.z; save(); refit(); paint(); } else if (k) { pq.set.tj = k.dataset.c === '1'; save(); me.tj = tjOn(); await redo(); paint(); } else if (e.target.closest('[data-sc]')) { pq.set.mode = e.target.closest('[data-sc]').dataset.sc; save(); closeSheet(); mushafRead(l.s, l.a - 1); } else if (e.target.closest('#pg-tf')) tafsirSheet(l.s, l.a || 1); else if (e.target.closest('#pg-rc')) { closeSheet(); readerClose(); reciteMode(l.s, l.a - 1); } }; }); }; stop(); paint(); };
  const flash = (s, a) => { sel = s + ':' + a; hl(); setTimeout(() => { if (sel === s + ':' + a && !live) { sel = null; hl(); } }, 1800); };
  /* après chaque page, prépare Texte et Versets de la sourate en cours */
  let rr = 0; function readyRest() { clearTimeout(rr); rr = setTimeout(() => later(() => { if (PG !== me || off() || busy || live || pinch || pan) return; const l = pq.lastRead; if (l) readerFor(l.s).prep(l.a - 1); }), 700); }
  const open = async (n, focus) => { const l = pq.lastRead, s = n || (l ? l.s : 1), a = n ? (focus || 0) + 1 : l ? l.a || 1 : 1, p = pageOf(s, a); if (PZ > 1) { level(1); home(top()); } if (p === cur) { mark(s, a); readyRest(); } else await settle(p, s, a); if (focus && PG === me && !off()) flash(s, a);
    if (!off() && !pq.set.pgTip) { pq.set.pgTip = 1; save(); toast('Glisse vers la droite pour tourner la page. Touche un verset pour l’écouter, retouche pour arrêter. Écarte deux doigts pour zoomer.', 5200); } };
  me.halt = () => { if (live) stop(); };
  me.hide = () => { tfPill(); if (live) stop(); el.classList.add('off'); el.setAttribute('aria-hidden', 'true'); if (!RD || RD.el.classList.contains('off')) document.body.classList.remove('pgon'); };
  me.show = (n, focus) => { pq.set.mode = 'page'; save(); el.classList.remove('off'); el.removeAttribute('aria-hidden'); document.body.classList.add('pgon'); if (RD) RD.hide(); open(n, focus); };
  me.prep = (s, a) => { if (!off() || busy) return; const p = pageOf(s, a); if (p !== cur) settle(p, s, a); };
  await open(n, focus); if (PG === me && me.want) { const w = me.want; me.want = null; me.show(...w); }
}
/* Texte et Versets : les deux vues d'une sourate restent construites côte à côte, changer de mode ne fait que montrer l'autre.
   Chaque vue est bâtie par morceaux, en commençant par le verset voulu ; le reste se remplit entre deux images. */
let RD = null;
const later = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 900 }) : setTimeout(f, 120);
function readerDrop() { if (RD) { const g = RD; RD = null; g.dead = true; g.hide(); g.el.remove(); } if (PG) pageClose(); }
function readerClose() { if (RD) RD.hide(); if (PG && PG.hide) PG.hide(); else pageClose(); if (/coran/.test(location.hash)) setTimeout(render, 60); }
/* prépare en arrière-plan ce que l'on va sans doute ouvrir */
function readerWarm(s) { if (!window.TAJWEED) return; later(() => { Promise.all([loadPages(), loadSura(s), loadSura(1), loadFr(s), document.fonts.load('20px QHafs', 'ا')]).catch(() => { }); }); }
addEventListener('hashchange', () => { if (!/coran/.test(location.hash) && (RD || PG)) readerDrop(); });
function readerMake(n) {
  const [ar, tr, fr] = TAJWEED.suras[n - 1], el = document.createElement('div'), me = { el, n, tj: tjOn() }; el.id = 'rd'; el.className = 'off'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lecture');
  const head = k => `<button class="mini" data-x="back">${I('chev', 'bk')}Toutes les sourates</button><h2><span class="ar qf" dir="rtl" lang="ar">${ar}</span> · ${esc(tr)}</h2><p class="mut">${esc(fr)} · sourate ${n}</p>
    <button class="btn wide" data-x="rc">${I('mic')}Réciter et me vérifier</button>`;
  el.innerHTML = `<div class="mbar"><button class="btn ghost sq" data-x="close" aria-label="Fermer">${I('x')}</button><button class="chip" data-md="page">Pages</button><button class="chip" data-md="defile">Texte</button><button class="chip" data-md="brique">Versets</button><button class="btn sq" id="mr-all" aria-label="Écouter">${I('play')}</button><button class="btn ghost sq" data-x="aff" aria-label="Affichage et réglages">Aa</button></div>
    <div class="rds">${['defile', 'brique'].map(k => `<div class="rdp" data-v="${k}">${head(k)}<div class="rdt ${k === 'brique' ? 'briques' : 'mushaf'}"><p class="mut">Chargement…</p></div></div>`).join('')}</div>`;
  document.body.appendChild(el);
  let mode = '', on = false, one = false; const N = TAJWEED.suras[n - 1][3], shown = () => !el.classList.contains('off'), pq = () => { const p = P('qur'); p.set = p.set || {}; return p; };
  const mark = i => { const p = pq(); if (p.lastRead && p.lastRead.s === n && p.lastRead.a === i + 1) return; p.lastRead = { s: n, a: i + 1 }; save(); };
  const at = () => { const l = P('qur').lastRead; return l && l.s === n && l.a <= N ? l.a - 1 : 0; };
  const V = {}; for (const pane of $$('.rdp', el)) V[pane.dataset.v] = { k: pane.dataset.v, pane, txt: $('.rdt', pane), lo: 0, hi: 0, ch: null, busy: 0, touch: 0 };
  /* ---- fabrication ---- */
  const data = k => Promise.all([loadSura(n), loadPages().catch(() => null), k === 'brique' ? loadFr(n) : null]);
  const html = (v, x) => { const m = MUSH[n]; let o = '';
    if (x.a === 0 && n !== 1 && n !== 9) o += `<div class="mbas" dir="rtl" lang="ar">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>`;
    for (let i = x.a; i < x.b; i++) o += v.k === 'brique' ? `<article class="vcd mv" data-mv="${i}"><p class="bka qf" dir="rtl" lang="ar">${tjColor(m.v[i], m.t[i])} <span class="bkn" dir="ltr">${i + 1}</span></p><p class="bkp">${esc(FRS[n].t[i])}</p><p class="bkf">${esc(FRS[n].f[i])}</p><button class="chip tfc" data-tf="${i}">${I('book')}Tafsir</button></article>` : `<span class="mv" data-mv="${i}">${tjColor(m.v[i], m.t[i])} <span class="mvn">${arNum(i + 1)}</span></span> `;
    if (v.k !== 'brique' && x.p) o += `<span class="pgn" dir="ltr">page ${x.p}</span>`;
    if (v.k === 'brique' && x.b === N) o += '<p class="mut bks">Traduction : Muhammad Hamidullah (QuranEnc.com). La phonétique aide à lire, elle ne remplace pas l’écoute ni un professeur.</p>';
    return o; };
  const block = (v, x) => { const d = document.createElement('div'); d.className = 'rdk'; if (v.k !== 'brique') { d.dir = 'rtl'; d.lang = 'ar'; } d.innerHTML = html(v, x); x.el = d; return d; };
  const cut = v => { const o = []; if (v.k === 'brique' || !PGS) for (let a = 0; a < N; a += 5) o.push({ a, b: Math.min(N, a + 5) }); else for (let a = 0; a < N;) { const p = pageOf(n, a + 1); let b = a + 1; while (b < N && pageOf(n, b + 1) === p) b++; o.push({ a, b, p }); a = b; } return o; };
  const chOf = (v, i) => v.ch.findIndex(x => i < x.b);
  const node = (v, i) => { if (!v.ch) return null; const x = v.ch[chOf(v, i)]; return x && x.el ? $(`[data-mv="${i}"]`, x.el) : null; };
  const spot = (v, i, smooth) => { const t = node(v, i); if (!t) return; if (!i && !smooth) { v.pane.scrollTop = 0; return; } const q = t.getBoundingClientRect(), p = v.pane.getBoundingClientRect(), y = v.pane.scrollTop + q.top - p.top - (q.height > p.height * .55 ? 14 : (p.height - q.height) / 2); if (smooth) v.pane.scrollTo({ top: y, behavior: 'smooth' }); else v.pane.scrollTop = y; };
  const start = (v, i) => { v.ch = cut(v); v.txt.textContent = ''; v.lo = v.hi = chOf(v, i); const H = innerHeight * 1.3; let h = 0; while (v.hi < v.ch.length && h < H) { const d = block(v, v.ch[v.hi++]); v.txt.appendChild(d); h += d.offsetHeight; } spot(v, i); grow(v); };
  const grow = v => { if (v.busy) return; v.busy = 1; const step = () => { v.busy = 0; if (me.dead || (v.lo <= 0 && v.hi >= v.ch.length)) return done(v); v.busy = 1; const t0 = performance.now(), vis = shown() && mode === v.k;
      while (v.hi < v.ch.length && performance.now() - t0 < 6) { v.txt.appendChild(block(v, v.ch[v.hi++])); if (vis) break; }
      if (v.hi >= v.ch.length || !vis || v.pane.scrollTop < innerHeight * 1.5) if (v.lo > 0 && (!vis || performance.now() - v.touch > 160 || v.pane.scrollTop < innerHeight * .6)) { const d = block(v, v.ch[--v.lo]), h0 = v.pane.scrollHeight, y = v.pane.scrollTop; v.txt.insertBefore(d, v.txt.firstChild); v.pane.scrollTop = y + v.pane.scrollHeight - h0; v.own = v.pane.scrollTop; }
      if (vis) requestAnimationFrame(() => setTimeout(step, 0)); else setTimeout(step, 12); }; setTimeout(step, 30); };
  const done = v => { if (me.dead || !shown() || v.k !== mode) return; next(); };
  let nx = 0; const next = () => { clearTimeout(nx); nx = setTimeout(() => later(() => { if (me.dead || RD !== me || !shown() || on || one) return; const o = V[mode === 'defile' ? 'brique' : 'defile']; if (!o.ch) { prep(o, at()).then(() => next()); return; } const i = at(); if (!PG) pageRead(n, i, true); else if (PG.prep) PG.prep(n, i + 1); }), 260); };
  const prep = (v, i) => data(v.k).then(() => { if (!me.dead && !v.ch) start(v, i); });
  /* ---- écoute ---- */
  const setP = (v, w) => { on = v; one = !!w; playBtn($('#mr-all', el), on || one); }, clr = () => $$('.mv.play', el).forEach(x => x.classList.remove('play')), halt = () => { if (on || one) { qStop(); wake(false); } setP(false); clr(); };
  const lit = (i, smooth) => { clr(); const v = V[mode]; if (!node(v, i)) { if (!v.ch) return; start(v, i); } const t = node(v, i); if (t) { t.classList.add('play'); if (smooth) spot(v, i, true); } };
  const chain = seq => { qStop(); wake(true); setP(true); const tk = QSEQ, go = q => { if (tk !== QSEQ) return; if (q >= seq.length || !shown()) { halt(); return; } const i = seq[q]; mark(i); lit(i, true); qPlay(verseSrc(n, i + 1), () => setTimeout(() => go(q + 1), seq.loop ? 600 : 0)); }; go(0); };
  $('#mr-all', el).onclick = () => { if (on || one) { halt(); return; } if (!V[mode].ch) return; chain(Array.from({ length: N - at() }, (_, k) => at() + k)); };
  const loopSheet = () => { const opt = sel => Array.from({ length: N }, (_, k) => `<option ${k + 1 === sel ? 'selected' : ''}>${k + 1}</option>`).join(''), i = at() + 1; openSheet(`<h2>Boucle</h2><div class="loopf"><label>Du verset<select id="lp-a">${opt(i)}</select></label><label>Au verset<select id="lp-b">${opt(Math.min(N, i + 2))}</select></label><label>Chaque verset<select id="lp-v"><option value="1">1 fois</option><option value="3" selected>3 fois</option><option value="5">5 fois</option><option value="10">10 fois</option></select></label><label>Le passage entier<select id="lp-p"><option value="1">1 fois</option><option value="3" selected>3 fois</option><option value="5">5 fois</option><option value="99">en continu</option></select></label><button class="btn" id="lp-go">${I('play')}Lancer la boucle</button></div>`, r => {
    $('#lp-go', r).onclick = () => { let A = +$('#lp-a', r).value - 1, B = +$('#lp-b', r).value - 1; if (B < A) [A, B] = [B, A]; const nv = +$('#lp-v', r).value, np = +$('#lp-p', r).value, seq = []; seq.loop = true; for (let p = 0; p < np; p++) for (let q = A; q <= B; q++) for (let k = 0; k < nv; k++) seq.push(q); closeSheet(); chain(seq); toast(`Boucle : ${seq.length} lectures`); }; }); };
  /* ---- réglages, accessibles partout dans la sourate ---- */
  /* garde sous les yeux le verset en cours de lecture quand la hauteur du texte change */
  me.keep = f => { const v = V[mode]; if (!shown() || !v || !v.ch) { f(); return; } const y = v.pane.getBoundingClientRect().top, t = v.pane.scrollTop < 40 ? null : $$('[data-mv]', v.txt).find(q => q.getBoundingClientRect().bottom > y + 60); if (!t) { f(); return; }
    const b = t.getBoundingClientRect(), k = b.top < y ? (y - b.top) / b.height : 0, o = b.top - y; f(); const a = t.getBoundingClientRect(); v.quiet = performance.now() + 400; v.pane.scrollTop += k ? a.top + k * a.height - y : a.top - y - o; };
  const affSheet = () => { const bk = mode === 'brique', two = (k, a, b, on) => `<div class="seg two"><button class="chip ${on ? 'on' : ''}" data-s="${k}" data-w="1">${a}</button><button class="chip ${on ? '' : 'on'}" data-s="${k}" data-w="0">${b}</button></div>`, row = (t, x) => `<div class="afr"><b>${t}</b>${x}</div>`;
    const paint = () => openSheet(`<div class="afx"><h2>Affichage</h2>${row('Taille du texte', `<div class="afs"><button class="btn ghost" data-qsz="-1" aria-label="Réduire le texte">A−</button><span id="afz">${Math.round((SET('qur').qs || 1) * 100)} %</span><button class="btn ghost" data-qsz="1" aria-label="Agrandir le texte">A+</button></div>`)}${bk ? row('Phonétique', two('bkT', 'Avec', 'Sans', SET('qur').bkT !== false)) + row('Traduction', two('bkF', 'Avec', 'Sans', SET('qur').bkF !== false)) : ''}${row('Couleurs du tajwid', two('tj', 'Avec', 'Sans', tjOn()))}
      <button class="btn wide" data-x="tf" style="margin-bottom:10px">${I('book')}Tafsir</button><div class="rdb"><button class="btn ghost" data-x="leg">${I('star')}Légende</button><button class="btn ghost" data-x="loop">${I('ear')}Boucle</button><button class="btn ghost" data-x="rc">${I('mic')}Réciter</button><button class="btn ghost" data-x="back">${I('book')}Sourates</button></div></div>`, r => { r.onclick = e => { const s = e.target.closest('[data-s]'), x = e.target.closest('[data-x]');
        if (s) { const k = s.dataset.s, w = s.dataset.w === '1'; pq().set[k] = w; save(); if (k === 'tj') { const i = at(), m = mode; if (w !== me.tj) { readerFor(n).show(m, i); RD.aff(); return; } } else me.keep(() => V.brique.txt.classList.toggle('no-' + k, !w)); paint(); }
        else if (x) { closeSheet(); act(x.dataset.x); } }; });
    paint(); };
  me.aff = affSheet; me.halt = halt;
  const act = k => { halt(); if (k === 'close') readerClose(); else if (k === 'aff') affSheet(); else if (k === 'back') mushafIndex(); else if (k === 'loop') loopSheet(); else if (k === 'tf') tafsirSheet(n, at() + 1); else if (k === 'rc') { readerClose(); reciteMode(n, 0); } else if (k === 'leg') openSheet(`<h2>Couleurs du tajwid</h2><div class="tjleg">${TAJWEED.rules.filter(q => q.ex.length).map(q => `<span><i class="tjsw tj${tjIdx(q.id)}bg"></i>${esc(q.fr)}</span>`).join('')}</div>`); };
  /* ---- gestes ---- */
  el.addEventListener('click', e => {
    const m = e.target.closest('[data-md]'); if (m) { if (m.dataset.md === mode) return; halt(); const p = pq(), i = at(); p.set.mode = m.dataset.md; save(); if (m.dataset.md === 'page') pageRead(n, i); else me.show(m.dataset.md, i); return; }
    const x = e.target.closest('[data-x]'); if (x) { act(x.dataset.x); return; }
    const tf = e.target.closest('[data-tf]'); if (tf) { halt(); mark(+tf.dataset.tf); tafsirSheet(n, +tf.dataset.tf + 1); return; }
    const t = e.target.closest('[data-mv]'); if (!t) return; const i = +t.dataset.mv, was = on || one; halt(); if (was) return; mark(i); if (mode !== 'brique') tfPill(n, i + 1); setP(false, true); t.classList.add('play'); qPlay(verseSrc(n, i + 1), () => { setP(false); clr(); });
  });
  for (const v of Object.values(V)) { let st = 0; v.pane.addEventListener('scroll', () => { if (v.own != null && Math.abs(v.pane.scrollTop - v.own) < 1) { v.own = null; return; } v.own = null; v.touch = performance.now(); if (v.quiet && v.quiet > v.touch) return; clearTimeout(st); st = setTimeout(() => { if (me.dead || !shown() || v.k !== mode || on || one || !v.ch) return; const y = v.pane.getBoundingClientRect().top + 60; for (let k = v.lo; k < v.hi; k++) { const d = v.ch[k].el; if (d.getBoundingClientRect().bottom <= y) continue; const t = $$('[data-mv]', d).find(q => q.getBoundingClientRect().bottom > y); if (t) mark(v.pane.scrollTop < 40 ? 0 : +t.dataset.mv); break; } next(); }, 220); }, { passive: true }); }
  for (const k of ['bkT', 'bkF']) V.brique.txt.classList.toggle('no-' + k, SET('qur')[k] === false);
  me.show = (k, i, flash) => {
    mode = k; for (const v of Object.values(V)) v.pane.classList.toggle('on', v.k === k); $$('.mbar [data-md]', el).forEach(b => b.classList.toggle('on', b.dataset.md === k)); el.classList.remove('off'); el.removeAttribute('aria-hidden'); document.body.classList.add('pgon'); mark(i);
    const v = V[k], seen = () => { v.quiet = performance.now() + 400; if (i) { const t = node(v, i); if (t) { clr(); t.classList.add('play'); setTimeout(() => { if (!on && !one) t.classList.remove('play'); }, 1600); } } next(); };
    if (v.ch) { if (node(v, i)) { v.quiet = performance.now() + 400; spot(v, i); } else start(v, i); seen(); return; }
    data(k).then(() => { if (me.dead) return; if (!v.ch) start(v, i); if (mode === k) seen(); }).catch(() => { v.txt.innerHTML = '<p class="mut">Impossible de charger cette sourate. Ouvre-la une fois avec une connexion internet.</p>'; });
  };
  me.prep = i => { for (const k of ['defile', 'brique']) if (!V[k].ch) { prep(V[k], i).then(() => later(() => { if (RD === me && !me.dead) me.prep(i); })).catch(() => { }); return; } };
  me.hide = () => { halt(); tfPill(); el.classList.add('off'); el.setAttribute('aria-hidden', 'true'); if (!PG || PG.el.classList.contains('off')) document.body.classList.remove('pgon'); };
  return me;
}
const readerFor = n => { if (!RD || RD.n !== n || RD.tj !== tjOn()) { if (RD) { const g = RD; RD = null; g.dead = true; g.hide(); g.el.remove(); } RD = readerMake(n); } return RD; };
function mushafRead(n, focus) {
  const k = SET('qur').mode; if (k === 'page') { pageRead(n, focus); return; }
  closeSheet(); const g = readerFor(n); g.show(k === 'brique' ? 'brique' : 'defile', focus || 0); if (PG && PG.hide) PG.hide();
}

/* ======================= Récitation vérifiée ======================= */
let QUIZPICK = false;
function rcTop() {
  const pq = P('qur'), H = pq.hifz || {}, due = Object.keys(H).filter(s => H[s].next <= today()).map(Number), mist = Object.entries(pq.mist || {}).filter(([k, v]) => !v.fixed).slice(-12);
  return `<div class="qsbar" style="position:static"><button class="btn ghost" id="rc-find">${I('ear')}Trouver un verset</button><button class="btn ghost" id="rc-quiz">${I('target')}Quiz de mémo</button><button class="btn ghost" id="rc-map">${I('star')}Ma carte</button></div>
    ${due.length ? `<h3 class="sec-t">Révision du jour</h3><div class="rcchips">${due.map(s => `<button data-rs="${s}">${esc(TAJWEED.suras[s - 1][1])}</button>`).join('')}</div>` : ''}
    ${mist.length ? `<h3 class="sec-t">Versets à revoir</h3><div class="rcchips">${mist.map(([k]) => { const [s, a] = k.split(':'); return `<button data-rs="${s}" data-ra="${a}">${esc(TAJWEED.suras[s - 1][1])} ${a}</button>`; }).join('')}</div>` : ''}
    ${Object.keys(H).length ? `<p class="mut" style="font-size:13px">Sourates mémorisées : ${Object.keys(H).map(s => esc(TAJWEED.suras[s - 1][1])).join(', ')}</p>` : ''}
    <h3 class="sec-t">Choisis une sourate</h3>`;
}
function reciteIndex() {
  const S = TAJWEED.suras;
  openSheet(`<h2>Réciter et vérifier</h2><p class="mut" style="margin-top:-4px;font-size:14px">Récite un verset : l’appli t’écoute et te montre les mots justes, faux ou oubliés. Elle vérifie les mots, pas les voyelles ni le tajwid (durées, ghounna…), et peut laisser passer une erreur : elle ne remplace pas un professeur. Tout se fait sur ton téléphone, sans internet, après un premier téléchargement d’environ 150 Mo.</p>
    ${rcTop()}
    <input class="mfind" id="rc-q" placeholder="Nom ou numéro de sourate">
    <div class="mlist">${S.map(([ar, tr, fr, n], i) => `<button data-rs="${i + 1}" data-k="${esc((i + 1) + ' ' + tr + ' ' + fr + ' ' + ar).toLowerCase()}"><span class="mn">${i + 1}</span><span><b>${esc(tr)}</b><small>${esc(fr)} · ${n} versets${(P('qur').rc || {})[i + 1] ? ` · ${(P('qur').rc)[i + 1]} validés` : ''}</small></span><span class="ar qf" dir="rtl" lang="ar">${ar}</span></button>`).join('')}</div>`,
    r => {
      $('#rc-q', r).oninput = e => { const q = norm(e.target.value); $$('[data-rs]', r).forEach(b => b.hidden = q && !norm(b.dataset.k).includes(q)); };
      r.addEventListener('click', e => { const b = e.target.closest('[data-rs]'); if (b) { closeSheet(); if (QUIZPICK) { QUIZPICK = false; hifzQuiz(+b.dataset.rs); } else reciteMode(+b.dataset.rs, b.dataset.ra ? +b.dataset.ra - 1 : 0); } });
      $('#rc-find', r).onclick = () => { closeSheet(); verseFinder(); };
      $('#rc-map', r).onclick = () => hifzMap();
      $('#rc-quiz', r).onclick = () => { QUIZPICK = true; toast('Choisis la sourate du quiz'); $('#rc-q', r).focus(); };
    });
}
const RC_GOP = -2.0, RC_X = 0.24, RC_WIN = 7;
// ce qu'on dit souvent avant de réciter : l'isti'âdha, et la basmala avant une sourate (sauf al-Fâtiḥa, où elle est le 1er verset)
const RC_ISTI = 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ'.split(' '), RC_BASM = 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ'.split(' ');
function reciteMode(n, i0) {
  if (!window.RECITE) return;
  const okMic = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const [ar, tr] = TAJWEED.suras[n - 1], pq = P('qur'); pq.set = pq.set || {};
  SES = { kind: 'rc', i: i0 || 0, steps: [], ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), title: tr }; openSes(); $('#ses-combo').innerHTML = '';
  let RECBUF = new Float32Array(0), RCLOG = [], pauseDone = false, tW = [], tWs = [], vS = [], vS0 = [], vE = [], M0 = null, V = [], NW = [], TJW = [], tjc = pq.set.rcTj !== false, G = [], VB = [], hide = !!pq.set.rcHide, strict = !!pq.set.rcStrict, showHeard = !!pq.set.rcHeard, mic = null, running = false, busy = false, prog = RECITE.ready('ctc') ? 1 : 0;
  let gp = 0, cur = i0 || 0, lastLen = 0, done = false, peeks = 0, level = 0, blockedAt = null, checking = false, sess0 = 0, anc = 0, aw = 0, pref = '', pe = 0, tAdv = 0, held = false, ending = false;
  const S = [], H = [], vT0 = [], vT1 = [], fin = [], CHK = [], BLK = [], me = SES;
  const gone = () => SES !== me;
  const onHide = () => { if (document.hidden && running) { stopRec(); toast('Récitation mise en pause'); } };
  document.addEventListener('visibilitychange', onHide);
  REC_STOP = () => { running = false; document.removeEventListener('visibilitychange', onHide); try { mic && mic.stop(); } catch (e) { } mic = null; wake(false); qStop(); };
  SES.stopAsk = () => { if (!running || ending) return false; endAll(); return true; };
  RECITE.getASR(p => { prog = p; paintStatus(); }, 'ctc').then(() => { prog = 1; paintStatus(); }).catch(() => { prog = -1; paintStatus(); });
  const gOf = (i, k) => VB[i] + k;
  function paint() {
    if (gone()) return;
    if (!M0) { sBody.innerHTML = `<p class="mut">Chargement de la sourate…</p>`; return; }
    sBody.innerHTML = `<div class="rchead"><b>${esc(tr)}</b> <span class="ar qf" dir="rtl" lang="ar">${ar}</span></div>
      <div class="rcopts"><label><input type="checkbox" id="rc-hide" ${hide ? 'checked' : ''}> Cacher le texte</label><label><input type="checkbox" id="rc-strict" ${strict ? 'checked' : ''}> Bloquer sur les erreurs</label><label><input type="checkbox" id="rc-heard" ${showHeard ? 'checked' : ''}> Voir ce que l’appli entend</label><label><input type="checkbox" id="rc-tj" ${tjc ? 'checked' : ''}> Couleurs du tajwid</label>${qSizeHTML()}</div>
      <div class="rcpage ${tjc ? 'tjon' : ''}" id="rc-page" dir="rtl" lang="ar">${V.map((ws, i) => `<span class="${vCls(i)}" data-v="${i}">${verseInner(i)}</span> `).join('')}</div>
      <div id="rc-status" class="rcstatus"></div><div id="rc-heard-txt" class="rcheard" dir="rtl" lang="ar" ${showHeard ? '' : 'hidden'}></div>`;
    $('#rc-hide').onchange = e => { hide = e.target.checked; pq.set.rcHide = hide; save(); paint(); };
    $('#rc-strict').onchange = e => { strict = e.target.checked; pq.set.rcStrict = strict; save(); };
    $('#rc-tj').onchange = e => { tjc = e.target.checked; pq.set.rcTj = tjc; save(); paint(); };
    $('#rc-heard').onchange = e => { showHeard = e.target.checked; pq.set.rcHeard = showHeard; save(); $('#rc-heard-txt').hidden = !showHeard; };
    $('#rc-page').onclick = e => {
      const w = e.target.closest('[data-w]'), v = e.target.closest('[data-v]');
      if (w) { const [i, k] = w.dataset.w.split(':').map(Number), s0 = S[i][k] || 'pend'; if (gOf(i, k) < gp && (s0 === 'pend' || s0 === 'wrong' || s0 === 'missing')) { S[i][k] = 'self'; H[i][k] = ''; paintVerse(i); toast('Mot validé par toi'); return; } }
      if (w && hide) { const [i, k] = w.dataset.w.split(':').map(Number); if ((S[i][k] || 'pend') === 'pend' && gOf(i, k) >= gp) { S[i][k] = 'peek'; peeks++; paintVerse(i); return; } }
      if (v) jumpTo(+v.dataset.v);
    };
    paintStatus(); scrollCur();
    setFoot(`<div class="rcfoot">${footBtn('Écouter', 'ghost', 'rc-l')}<button class="recb ${running ? 'on' : ''}" id="rc-b" ${okMic ? '' : 'disabled'}>${I(running ? 'x' : 'mic')}</button>${footBtn('Terminer', 'ghost', 'rc-end')}</div>`);
    $('#rc-l').onclick = () => { if (running) return; qStop(); qPlay(verseSrc(n, cur + 1)); };
    $('#rc-b').onclick = () => running ? stopRec() : startRec();
    $('#rc-end').onclick = endAll;
  }
  async function endAll() {
    if (ending) return; ending = true; const m = mic; running = false; mic = null; wake(false); paintStatus();
    if (m) { m.stop(); try { await finish(m, true); } catch (e) { } keep(m); }
    ending = false; if (!gone()) summary();
  }
  const vCls = i => `rcvs ${i === cur ? 'cur' : ''} ${i < cur ? 'past' : ''}`;
  function verseInner(i) { return `${V[i].map((w, k) => wordHTML(i, k)).join(' ')} <span class="mvn">﴿${(i + 1).toLocaleString('ar-EG')}﴾</span>`; }
  function wordHTML(i, k) {
    const s = S[i][k] || 'pend', w = V[i][k], g = gOf(i, k), show = !hide || s !== 'pend' || g < gp;
    const isNext = running && g === gp, chk = s === 'pend' && g < gp;
    return `<span class="rcw rc-${s} ${isNext ? 'nxt' : ''} ${chk ? 'rc-chk' : ''}" data-w="${i}:${k}" ${H[i][k] ? `title="${esc(H[i][k])}"` : ''}>${show ? (tjc && TJW[i] ? TJW[i][k] : esc(w)) : '<span class="rcdots">' + '•'.repeat(Math.min(4, Math.max(2, Math.round(w.length / 3)))) + '</span>'}</span>`;
  }
  function paintVerse(i) { const el = $(`#rc-page [data-v="${i}"]`); if (!el) return; el.className = vCls(i); el.innerHTML = verseInner(i); }
  function scrollCur() { const el = $(`#rc-page [data-v="${cur}"]`); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function paintStatus() {
    const el = $('#rc-status'); if (!el) return;
    if (!okMic) { el.innerHTML = `<p class="mut">Le micro n’est pas disponible ici. Ouvre Racines depuis l’icône de ton écran d’accueil.</p>`; return; }
    if (prog < 0) { el.innerHTML = `<p style="color:var(--ko)">Le module de reconnaissance n’a pas pu se charger. Vérifie ta connexion et rouvre cet écran.</p>`; return; }
    if (prog < 1) { el.innerHTML = `<p class="mut">Préparation du module de reconnaissance (une seule fois, ~150 Mo, de préférence en Wi-Fi) : <b>${Math.round(prog * 100)} %</b></p><div class="bar"><i style="width:${Math.round(prog * 100)}%"></i></div>`; return; }
    if (ending) { el.innerHTML = '<p class="mut">Analyse de la fin de ta récitation…</p>'; return; }
    if (blockedAt) { el.innerHTML = `<p class="rcblock">Erreur sur « <span dir="rtl" lang="ar">${esc(V[blockedAt[0]][blockedAt[1]])}</span> » : reprends à partir de ce mot.</p>`; return; }
    el.innerHTML = running ? `<div class="rclive"><span class="rcmeter"><i></i><i></i><i></i></span> J’écoute… verset ${cur + 1}${checking ? ' · vérification' : ''}</div>`
      : `<p class="mut">${done ? 'Sourate terminée.' : `Touche le micro et récite à partir du verset ${cur + 1}. Touche un verset pour y sauter, et un mot en pointillés ou en rouge si tu l’as bien dit mais que l’appli ne l’a pas reconnu.${hide ? ' Touche un mot caché pour le révéler.' : ''}`}</p>`;
  }
  function reanchor(at) { anc = at; aw = Math.max(0, gp - 1); pref = ''; pe = gp; }
  function jumpTo(i) { gp = VB[i]; reanchor(mic ? mic.length : 0); vS[i] = mic ? mic.length : 0; vS0[i] = null; vE[i] = null; if (i > 0) vE[i - 1] = null; for (let j = i; j < V.length; j++) { fin[j] = 0; if (j > i) { vS[j] = vS0[j] = vE[j] = null; } } for (let g = VB[i]; g < G.length; g++) tW[g] = tWs[g] = null; S[i] = S[i].map(s => s === 'wrong' || s === 'missing' ? 'pend' : s); H[i] = H[i].map(() => ''); for (let q = CHK.length - 1; q >= 0; q--) if (CHK[q].i >= i) CHK.splice(q, 1); setCur(); blockedAt = null; V.forEach((_, j) => paintVerse(j)); scrollCur(); paintStatus(); }
  function setCur() { let c = 0; while (c + 1 < V.length && VB[c + 1] <= gp) c++; if (gp >= G.length) { c = V.length; } const changed = c !== cur; cur = c; return changed; }
  async function startRec() {
    if (prog < 1) { toast('Le module de reconnaissance se prépare encore'); return; }
    if (ending || running) return;
    qStop();
    try { mic = await RECITE.liveMic(l => { level = l; const m = $('.rcmeter'); if (m) [...m.children].forEach((b, q) => b.style.transform = `scaleY(${Math.min(1, l * [12, 9, 15][q]).toFixed(2)})`); }, () => { if (running) { stopRec(); toast('Le micro a été coupé : touche-le pour reprendre'); } }); }
    catch (e) { toast('Micro refusé : autorise-le dans les réglages du navigateur'); return; }
    if (gone()) { mic.stop(); mic = null; return; }
    if (cur >= V.length) jumpTo(0);
    running = true; wake(true); lastLen = 0; sess0 = 0; blockedAt = null; vT0[cur] = 0; tW = []; tWs = []; vS = []; vS0 = []; vE = []; vS[cur] = 0; reanchor(0); paint(); loop();
  }
  function keep(m) { try { const x = m.slice(0, m.length); const o = new Float32Array(RECBUF.length + x.length); o.set(RECBUF); o.set(x, RECBUF.length); RECBUF = o.length > 16000 * 600 ? o.slice(-16000 * 600) : o; } catch (e) { } }
  async function stopRec() {   // simple pause : le verset commencé n'est pas jugé, on pourra le continuer
    if (ending) return; ending = true; running = false; const m = mic; mic = null; wake(false); paintStatus();
    if (m) { m.stop(); try { await finish(m, false); } catch (e) { } keep(m); }
    ending = false; paint();
  }
  async function loop() {
    while (running && mic) {
      const L = mic.length, sil = mic.silentFor();
      if (gone()) return;
      if (strict && CHK.length && !busy) { while (CHK.length && running) await checkStep(mic); continue; }
      if (sil < 300) pauseDone = false;
      if (!busy && sil > 650 && !pauseDone && gp < G.length && L - anc > 16000 * 0.8) { pauseDone = true; try { await pass(mic, 'pause'); } catch (e) { console.error('RC pass error', e && e.stack || e); } }
      // silence : un mot entendu mais pas encore « fini » (son dernier son était trop près de la fin) → on réécoute un peu plus tard
      else if (!busy && sil > 650 && pauseDone && held && gp < G.length && L - lastLen > 16000 * 0.5) { try { await pass(mic, 'pause'); } catch (e) { console.error('RC pass error', e && e.stack || e); } }
      else if (!busy && sil > 650 && pauseDone) { if (!held) lastLen = L; if (CHK.length) await checkStep(mic); else await new Promise(r => setTimeout(r, 50)); }
      else if (!busy && L - anc > 16000 * 0.8 && L - lastLen > 16000 * 0.2) { try { await pass(mic); } catch (e) { console.error('RC pass error', e && e.stack || e); } }
      else if (!busy && CHK.length && L - lastLen <= 16000 * 0.25) await checkStep(mic);
      else await new Promise(r => setTimeout(r, 60));
      if (running && mic && gp >= G.length) { await endAll(); return; }
    }
  }
  /* Une passe : l'audio depuis le début du verset en cours (le modèle, entraîné sur des versets entiers, ne reconnaît
     bien qu'un verset à la fois), au plus RC_WIN s pendant la récitation (25 s en pause ou à la fin) */
  async function pass(m, mode = 'live') {
    const final = mode === 'final', long = mode !== 'live';
    busy = true;
    try {
    const L = m.length; lastLen = L;
    const lim = L - 16000 * (long ? 25 : RC_WIN), vs0 = cur < V.length && vS[cur] != null ? vS[cur] : anc;
    let a = Math.max(anc, vs0 - 3200, lim);
    // rien de reconnu dans ce verset depuis un moment : son début a peut-être été placé trop tard, on repart de la fin du verset précédent
    if (cur > 0 && cur < V.length && vE[cur - 1] != null && !S[cur].some(s => s === 'ok') && L - vs0 > 16000 * 2.5) a = Math.max(anc, lim, Math.min(a, vE[cur - 1] + 1600));
    a = Math.max(0, Math.floor(a));
    if (L - a < 16000 * 0.5) return;
    // mots attendus : ceux déjà validés dont le son est dans la fenêtre (repères), puis la suite
    let lo = gp; while (lo > 0 && gp - lo < 40 && (tW[lo - 1] != null ? tW[lo - 1] > a - 4800 : lo - 1 >= (VB[cur] || 0))) lo--;
    lo = Math.max(0, Math.min(lo, gp - 1));
    const hi = Math.min(G.length, gp + 14), ref = G.slice(lo, hi).map(x => x.w);
    let text = '';
    try { text = await RECITE.transcribe(m.slice(a, L), 'ctc'); } catch (e) { return; }
    if (gone() || (!running && mode !== 'final')) return;
    const LR = window.RC_LAST || {}, hyp = text.split(/\s+/).filter(Boolean), HW = LR.words && LR.words.length === hyp.length ? LR.words : [];
    // un mot entendu n'est « fini » que si son dernier son est au moins RC_X s avant la fin de l'audio : ce que le modèle devine
    // (la fin d'un mot commencé, le mot suivant) tombe dans le silence ajouté après l'audio, jamais assez tôt
    const real = (L - a) / 16000, X = final ? 0.08 : RC_X, doneJ = j => j >= 0 && !!HW[j] && HW[j].te <= real - X + 1e-6;
    const res = RECITE.alignLocal(ref, hyp, gp - lo), viaNext = new Set();
    // repêchage par alignement forcé des mots attendus non reconnus tels quels (accent, lettre voisine…)
    if (HW.length) {
      let qLast = -1; for (let q = 0; q < ref.length; q++) if (res.st[q] === 'ok' || res.st[q] === 'wrong') qLast = q;
      const items = [];
      for (let q = Math.max(0, gp - lo); q <= qLast; q++) {
        const tk = G[lo + q].tk; if (!tk) continue;
        if (res.st[q] === 'wrong' && res.hs[q] >= 0) items.push({ q, toks: tk, j: res.hs[q] });
        else if (res.st[q] === 'missing') { let jp = -1, jn = -1; for (let x = q - 1; x >= 0; x--) { const h = res.hj[x] >= 0 ? res.hj[x] : res.hs[x]; if (h >= 0) { jp = h; break; } } for (let x = q + 1; x < ref.length; x++) { const h = res.hj[x] >= 0 ? res.hj[x] : res.hs[x]; if (h >= 0) { jn = h; break; } } if (jn >= 0) items.push({ q, toks: tk, jPrev: jp >= 0 ? jp : null, jNext: jn }); }
      }
      if (items.length) { try { const okq = await RECITE.rescue(items, HW, RC_GOP); items.forEach(it => { if (okq.has(it.q)) { res.st[it.q] = 'ok'; if (it.j != null) res.hj[it.q] = it.j; else { res.hj[it.q] = it.jNext; viaNext.add(it.q); } } }); } catch (e) { } }
    }
    const isDone = q => viaNext.has(q) ? (res.hj[q] >= 0 && !!HW[res.hj[q]] && HW[res.hj[q]].ts <= real - X + 1e-6) : doneJ(res.hj[q]);
    const absE = q => { const j = res.hj[q]; return j >= 0 && HW[j] ? a + Math.round((viaNext.has(q) ? HW[j].ts - 0.1 : HW[j].te) * 16000) : L; };
    const absS = q => { const j = res.hj[q]; return j >= 0 && HW[j] ? a + Math.round((viaNext.has(q) ? HW[j].ts - 0.3 : HW[j].ts) * 16000) : L; };
    if (window.RC_DEBUG) console.log('RC', real.toFixed(1), (L / 16000).toFixed(1), 'a=' + (a / 16000).toFixed(2), 'vS=' + (vS[cur] != null ? (vS[cur] / 16000).toFixed(2) : '-'), 'gp', gp, mode, '|', HW.length ? HW.map(w => `${w.w}@${(a / 16000 + w.te).toFixed(2)}`).join(' ') : text, '|', res.st.slice(0, 8).join(','));
    RCLOG.push(`${(L / 16000).toFixed(1)}s fen=${real.toFixed(1)}s v${cur + 1} mot=${gp}${mode !== 'live' ? ' ' + mode : ''} | ${text}`); if (RCLOG.length > 3000) RCLOG.shift();
    if (showHeard) { const ht = $('#rc-heard-txt'); if (ht) ht.textContent = 'Entendu : ' + text; }
    const touched = new Set(); let ngp = gp; held = false;
    // position (dans ce qui a été entendu) du dernier mot déjà validé : un mot nouveau doit venir APRÈS
    let hMin = -1; for (let q = 0; q < ref.length; q++) if (lo + q < gp && res.st[q] === 'ok' && res.hj[q] >= 0) hMin = Math.max(hMin, res.hj[q]);
    for (let q = 0; q < ref.length; q++) {
      if (res.st[q] !== 'ok') continue;
      const g = lo + q, { i, k } = G[g];
      if (g < ngp) { if (S[i][k] === 'pend' && g >= gp - 3 && isDone(q)) { S[i][k] = 'ok'; touched.add(i); } continue; }
      if (res.hj[q] >= 0 && res.hj[q] < hMin) continue;                       // mot entendu avant un mot déjà validé : pas une progression
      if (!isDone(q)) { held = g === ngp; break; }                            // mot pas encore fini (ou deviné par le modèle) : on attend
      let run = 1; while (q + run < ref.length && res.st[q + run] === 'ok') run++;   // mots justes consécutifs à partir d'ici
      const jump = g - ngp;
      if (jump === 0 || (jump <= 3 && run >= 2) || (jump <= 8 && run >= 3) || (final && jump <= 3)) {
        for (let x = ngp; x <= g; x++) { const y = G[x], qx = x - lo; if (res.st[qx] === 'ok' && isDone(qx) && S[y.i][y.k] !== 'peek') { S[y.i][y.k] = 'ok'; touched.add(y.i); tW[x] = absE(qx); tWs[x] = absS(qx); if (window.RC_DEBUG) console.log('RCV', x, (L / 16000).toFixed(2), (tW[x] / 16000).toFixed(2), mode); } }
        if (vT0[i] == null) vT0[i] = a;
        ngp = g + 1;
      }
    }
    // resynchronisation : si tu as sauté un passage, on retrouve où tu en es (3 mots finis d'affilée plus loin dans la sourate)
    if (ngp === gp && hyp.length >= 3) {
      let lastF = -1; for (let j = hyp.length - 1; j >= 0; j--) if (doneJ(j)) { lastF = j; break; }
      const off = hMin + 1, tail = hyp.slice(off, lastF + 1);
      let best = null;
      for (let o = 0; o + 3 <= tail.length && !best; o++) for (let p = gp + 1; p + 3 <= Math.min(G.length, gp + 60); p++) {
        if (RECITE.same(G[p].w, tail[o]) && RECITE.same(G[p + 1].w, tail[o + 1]) && RECITE.same(G[p + 2].w, tail[o + 2])) { best = [p, o]; break; }
      }
      if (best) {
        let [p, o] = best, n2 = 3; while (o + n2 < tail.length && p + n2 < G.length && RECITE.same(G[p + n2].w, tail[o + n2])) n2++;
        for (let x = p; x < p + n2; x++) { const y = G[x], j = off + o + (x - p); if (S[y.i][y.k] !== 'peek') { S[y.i][y.k] = 'ok'; touched.add(y.i); } tW[x] = HW[j] ? a + Math.round(HW[j].te * 16000) : L; tWs[x] = HW[j] ? a + Math.round(HW[j].ts * 16000) : L; if (vT0[y.i] == null) vT0[y.i] = a; }
        const vi = G[p].i; if (G[p].k === 0 && HW[off + o]) vS[vi] = Math.max(a, a + Math.round((HW[off + o].ts - 0.3) * 16000)); else if (vS[vi] == null) vS[vi] = a;
        for (let x = gp; x < p; x++) touched.add(G[x].i);
        if (window.RC_DEBUG) console.log('RC resync', gp, '->', p + n2);
        ngp = p + n2;
      }
    }
    // rien du verset en cours n'est encore reconnu : ce qui a été dit avant (isti'âdha, basmala, autre chose suivi d'une pause)
    // ne doit pas rester dans la fenêtre, sinon le modèle, qui n'entend qu'un « verset » à la fois, n'entend que lui
    if (ngp === gp && cur < V.length && HW.length && !S[cur].some(s => s === 'ok') && vS[cur] != null) {
      const pre = n === 1 || n === 9 ? [RC_ISTI] : [RC_ISTI, RC_BASM];
      let jP = -1;
      // au moins 3 mots d'affilée de l'isti'âdha ou de la basmala, entendus en entier et pas reconnus comme mots du verset
      for (const P of pre) for (let j0 = 0; j0 < hyp.length; j0++) for (let p0 = 0; p0 < P.length; p0++) {
        let r = 0; while (j0 + r < hyp.length && p0 + r < P.length && doneJ(j0 + r) && res.hl[j0 + r] !== 'ok' && RECITE.same(P[p0 + r], hyp[j0 + r])) r++;
        if (r >= 3 && j0 + r - 1 > jP) jP = j0 + r - 1;
      }
      let t = -1;
      if (jP >= 0) t = a + Math.round((HW[jP].te + 0.15) * 16000);
      else if (L - vS[cur] > 16000 * 3.5) {
        // autre chose a été dit puis une pause : on repart de cette pause (le début d'origine reste essayé à la vérification)
        const okRun = res.st.some((s, q) => s === 'ok' && res.st[q + 1] === 'ok' && lo + q >= VB[cur]);
        const fin2 = hyp.filter((w, j) => doneJ(j)).length;
        if (!okRun && fin2 >= 2) { const pz = m.lastPause(vS[cur] + 16000, L - 16000 * 0.6, 300); if (pz > 0) t = pz; }
      }
      if (t > vS[cur] + 4800 && t < L - 3200) { if (vS0[cur] == null) vS0[cur] = vS[cur]; vS[cur] = t; if (window.RC_DEBUG) console.log('RC restart', cur, jP >= 0 ? 'prefix' : 'pause', (t / 16000).toFixed(2)); }
    }
    // la fenêtre commence encore dans le verset précédent et le modèle n'entend que lui : on avance le début du verset en cours
    if (ngp === gp && cur > 0 && cur < V.length && HW.length) {
      let jl = -1; for (let q = 0; q < ref.length; q++) if (lo + q < VB[cur] && res.st[q] === 'ok' && res.hj[q] >= 0 && doneJ(res.hj[q])) jl = Math.max(jl, res.hj[q]);
      const anyCur = res.st.some((s, q) => lo + q >= VB[cur] && s === 'ok');
      if (jl >= 0 && !anyCur) { const t = a + Math.round((HW[jl].te + 0.15) * 16000); if (t > (vS[cur] || 0) + 1600 && t < L - 8000) { vS[cur] = t; if (window.RC_DEBUG) console.log('RC vS+', cur, (t / 16000).toFixed(2)); } }
    }
    if (ngp !== gp) {
      const old = cur; gp = ngp; tAdv = L;
      for (let i = old; i < V.length && VB[i] + V[i].length <= gp; i++) {
        if (!fin[i]) { vT1[i] = L; closeVerse(i); }
        // fin du verset = dernier son de son dernier mot (à défaut : juste avant le premier mot du verset suivant) ;
        // début du verset suivant = première pause qui suit
        const lw = VB[i] + V[i].length - 1, nf = i + 1 < V.length ? tWs[VB[i + 1]] : null;
        if (vE[i] == null) vE[i] = tW[lw] != null ? tW[lw] : (nf != null ? nf - 4800 : L - 8000);
        if (i + 1 < V.length && vS[i + 1] == null) {
          const pz = m.firstPause(vE[i], Math.min(L, vE[i] + 16000 * 1.5), 120);
          let s = pz > 0 ? pz : vE[i] + 4000; if (nf != null) s = Math.min(s, nf - 2400);
          vS[i + 1] = Math.max(vE[i] + 800, s);
          if (window.RC_DEBUG) console.log('RC verse', i, 'end', (vE[i] / 16000).toFixed(2), 'next start', (vS[i + 1] / 16000).toFixed(2));
        }
      }
      for (let i = old; i <= Math.min(V.length - 1, cur + 1); i++) touched.add(i);
      if (setCur()) { touched.add(cur); scrollCur(); }
      if (cur < V.length) touched.add(cur);
    }
    touched.forEach(i => paintVerse(i)); paintStatus();
    } finally { busy = false; }
  }
  /* Verset terminé : validé tout de suite s'il est entièrement juste, sinon relu en arrière-plan */
  function closeVerse(i) {
    if (S[i].every(s => s === 'ok' || s === 'peek' || s === 'self')) { fin[i] = 1; record(i); return; }
    fin[i] = 1; CHK.push({ i });
  }
  function record(i) {
    const bad = S[i].filter(s => s === 'wrong' || s === 'missing').length, key = n + ':' + (i + 1);
    pq.mist = pq.mist || {};
    if (bad) { pq.mist[key] = { n: ((pq.mist[key] || {}).n || 0) + 1, d: today() }; SES.ko++; sfx('ko'); }
    else { SES.ok++; addXP(1); sfx('ok'); if (pq.mist[key]) pq.mist[key].fixed = today(); }
    save();
  }
  /* Vérification d'un verset, une fenêtre à la fois : le suivi en direct reprend la main entre deux fenêtres.
     c.lim : ne juger que les premiers mots (pause au milieu d'un verset) ; c.tail : verset peut-être inachevé */
  async function checkStep(m) {
    const c = CHK[0]; if (!c) return; const i = c.i, ws = NW[i]; let end = false;
    busy = true; checking = true; paintStatus();
    const need = k => (c.lim == null || k < c.lim) && !['ok', 'peek', 'self'].includes(S[i][k]);
    try {
      if (!c.wins) { if (window.RC_DEBUG) console.log('RC check start', i); c.wins = checkWins(i, m.length); c.wi = 0; c.ok = new Set(); c.last = {}; }
      if (c.wi < c.wins.length && ws.some((w, k) => need(k) && !c.ok.has(k))) await checkWin(c, m, ...c.wins[c.wi++]);
      end = c.wi >= c.wins.length || !ws.some((w, k) => need(k) && !c.ok.has(k));
    } catch (e) { c.err = (c.err || 0) + 1; end = c.err > 2; }
    busy = false; checking = false;
    if (gone()) { CHK.length = 0; return; }
    if (end) { if (CHK[0] === c) CHK.shift(); conclude(c, m); }
    paintStatus();
  }
  function checkWins(i, N) {
      const ws = NW[i];
      // le verset seul : de son début (ou de la fin du verset précédent) jusqu'au début du verset suivant
      const sA = Math.max(0, vS[i] != null ? vS[i] - 4000 : (vT0[i] != null ? vT0[i] : 0));
      const sB = i > 0 && vE[i - 1] != null ? Math.max(0, vE[i - 1] + 1600) : sA;
      const nf = i + 1 < V.length ? tWs[VB[i + 1]] : null;
      let b = vS[i + 1] != null ? vS[i + 1] + 3200 : (vE[i] != null ? vE[i] + 16000 * 0.9 : N);
      if (nf != null) b = Math.min(b, Math.max(nf - 1600, sA + 16000));
      b = Math.min(N, Math.max(b, sA + 16000 * 0.8));
      const wins = [[sA, b]]; if (sB < sA - 4800) wins.push([sB, b]);
      if (vS0[i] != null && vS0[i] < sA - 4800) wins.push([Math.max(0, vS0[i] - 4000), b]);
      if (vE[i] != null && b - vE[i] > 16000 * 1.6) wins.push([sA, vE[i] + 16000 * 0.9]);
      // en dernier recours : fenêtres glissantes de la durée probable du verset
      const est = Math.min(16000 * 12, Math.max(16000 * 2, 16000 * (0.45 * ws.length + 1.2)));
      for (let s0 = Math.min(sA, sB); s0 + est <= b && wins.length < 10; s0 += 16000 * 0.6) wins.push([s0, s0 + est]);
      return wins;
  }
  async function checkWin(c, m, wa, wb) {
        const i = c.i, ws = NW[i], okAll = c.ok, lastR = c.last;
        const pcm = m.slice(Math.max(wa, wb - 16000 * 29), wb);
        const hyp = (await RECITE.transcribe(pcm, 'ctc')).split(/\s+/).filter(Boolean), r = RECITE.align(ws, hyp), HWc = (window.RC_LAST && window.RC_LAST.words && window.RC_LAST.words.length === hyp.length) ? window.RC_LAST.words : [];
        if (HWc.length && M0.k && M0.k[i]) {   // repêchage par alignement forcé
          const items = [];
          ws.forEach((w, k) => { if (r.st[k] === 'ok' || S[i][k] === 'ok' || S[i][k] === 'peek' || S[i][k] === 'self') return; const tk = M0.k[i][k];
            if (r.st[k] === 'wrong' && r.hj[k] >= 0) items.push({ q: k, toks: tk, j: r.hj[k] });
            else { let jp = -1, jn = -1; for (let x = k - 1; x >= 0; x--) if (r.hj[x] >= 0) { jp = r.hj[x]; break; } for (let x = k + 1; x < ws.length; x++) if (r.hj[x] >= 0) { jn = r.hj[x]; break; } if (jp >= 0 || jn >= 0) items.push({ q: k, toks: tk, jPrev: jp >= 0 ? jp : null, jNext: jn >= 0 ? jn : null }); } });
          if (items.length) { const okq = await RECITE.rescue(items, HWc, RC_GOP); okq.forEach(k => { r.st[k] = 'ok'; }); }
        }
        // un mot n'est accepté que s'il a été prononcé dans l'audio réel (pas deviné dans le silence ajouté)
        const realD = pcm.length / 16000; r.st.forEach((s, k) => { if (s === 'ok' && r.hj[k] >= 0 && HWc[r.hj[k]] && HWc[r.hj[k]].te > realD - 0.04) r.st[k] = 'missing'; });
        if (window.RC_DEBUG) console.log('RC checkwin', i, (wa / 16000).toFixed(2), (wb / 16000).toFixed(2), hyp.join(' '), r.st.join(','));
        r.st.forEach((s, k) => { if (s === 'ok') okAll.add(k); else if (!lastR[k] || s === 'wrong') lastR[k] = { s, h: r.heard[k] || '' }; });
  }
  function conclude(c, m) {
    const i = c.i, n0 = NW[i].length;
    NW[i].forEach((w, k) => { if ((c.lim != null && k >= c.lim) || ['ok', 'peek', 'self'].includes(S[i][k])) return; if (c.ok.has(k)) { S[i][k] = 'ok'; H[i][k] = ''; } else { const x = c.last[k] || { s: 'missing', h: '' }; S[i][k] = x.s === 'wrong' ? 'wrong' : 'missing'; H[i][k] = x.h; } });
    if (window.RC_DEBUG) console.log('RC check end', i, JSON.stringify(S[i]));
    if (c.lim != null) { paintVerse(i); return; }
    if (c.tail) {   // arrêt volontaire au milieu d'un verset : ce qui n'a pas été récité n'est pas une faute
      let q = n0; while (q > 0 && S[i][q - 1] === 'missing') q--;
      if (n0 - q > 2) { for (let k = q; k < n0; k++) S[i][k] = 'pend'; fin[i] = 0; paintVerse(i); if (!S[i].some(s => s === 'wrong' || s === 'missing')) return; }
    }
    record(i); paintVerse(i);
    if (strict && !ending) { const k = S[i].findIndex(s => s === 'wrong' || s === 'missing'); if (k >= 0) { S[i].forEach((s, q) => { if (s === 'wrong' || s === 'missing') BLK.push([i, q, s, H[i][q]]); }); blockedAt = [i, k]; gp = gOf(i, k); for (let g = gp; g < G.length; g++) { const x = G[g]; if (S[x.i][x.k] !== 'peek') S[x.i][x.k] = 'pend'; H[x.i][x.k] = ''; } for (let j = i; j < V.length; j++) { fin[j] = 0; vS0[j] = null; if (j > i) { vS[j] = null; vE[j] = null; } } vE[i] = null; vS[i] = m.length; CHK.length = 0; setCur(); V.forEach((_, j) => paintVerse(j)); reanchor(m.length); scrollCur(); } }
  }
  /* Fin de récitation : dernière analyse sans attente (tout ce qui a été dit est fini), puis le verset en cours est jugé */
  async function finish(m, judge) {
    while (busy && !gone()) await new Promise(r => setTimeout(r, 50));
    if (gp < G.length && m.length - anc > 16000 * 0.4) await pass(m, 'final');
    if (cur < V.length && !fin[cur] && gp > VB[cur]) {
      if (vT0[cur] == null) vT0[cur] = anc; if (vE[cur] == null) vE[cur] = m.length;
      if (judge) { vT1[cur] = m.length; fin[cur] = 1; CHK.push({ i: cur, tail: true }); }
      else if (S[cur].some((s, k) => s === 'pend' && k < gp - VB[cur])) CHK.push({ i: cur, lim: gp - VB[cur] });
    }
    while (CHK.length && !gone()) await checkStep(m);
  }
  async function exportRec() {
    if (!RECBUF.length) { toast('Aucun enregistrement'); return; }
    const n16 = RECBUF.length, buf = new ArrayBuffer(44 + n16 * 2), dv = new DataView(buf), ws = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n16 * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 16000, true); dv.setUint32(28, 32000, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n16 * 2, true);
    for (let i = 0; i < n16; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, RECBUF[i])) * 32767, true);
    const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, ''), base = `recitation-s${n}-${stamp}`;
    const states = V.map((ws2, i) => `v${i + 1}: ` + ws2.map((w, k) => `${w}=${S[i][k]}${H[i][k] ? '(' + H[i][k] + ')' : ''}`).join(' ')).join('\n');
    const bnd = V.map((_, i) => `v${i + 1}: début ${vS[i] != null ? (vS[i] / 16000).toFixed(2) : '-'} s, fin ${vE[i] != null ? (vE[i] / 16000).toFixed(2) : '-'} s`).join('\n');
    const log = `Racines ${APP_VERSION.v} · sourate ${n} · ${navigator.userAgent}\n\n${states}\n\n${bnd}\n\n${RCLOG.join('\n')}`;
    shareFiles([new File([buf], base + '.wav', { type: 'audio/wav' }), new File([log], base + '.txt', { type: 'text/plain' })], 'Récitation Racines');
  }
  function summary() {
    // seuls les versets vraiment récités comptent (on peut commencer au milieu ou s'arrêter en route)
    const N = V.length, all = [...Array(N).keys()], good = s => s === 'ok' || s === 'self', bad = s => s === 'wrong' || s === 'missing';
    const seenV = all.filter(i => S[i].some(s => good(s) || bad(s))), part = seenV.filter(i => S[i].includes('pend') && !S[i].some(bad)), done2 = seenV.filter(i => !part.includes(i));
    const perfect = done2.filter(i => S[i].every(good)).length, full = done2.length === N;
    const errs = []; seenV.forEach(i => S[i].forEach((s, k) => { if (bad(s)) errs.push([i, k, s, H[i][k]]); }));
    BLK.forEach(b => { if (!errs.some(e => e[0] === b[0] && e[1] === b[1])) errs.push(b); }); errs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const pq2 = P('qur'); pq2.rc = pq2.rc || {}; pq2.rc[n] = Math.max(pq2.rc[n] || 0, perfect);
    if (full) { pq2.rcLog = pq2.rcLog || {}; (pq2.rcLog[n] = pq2.rcLog[n] || []).push(today()); pq2.rcLog[n] = pq2.rcLog[n].slice(-60); }
    // la révision s'espace d'un cran par jour au maximum, même si la sourate est récitée plusieurs fois
    if (full && perfect === N && !BLK.length) { pq2.hifz = pq2.hifz || {}; const h = pq2.hifz[n] || { lv: 0 }; if (h.last !== today()) { h.lv = Math.min(6, (h.lv || 0) + 1); h.last = today(); h.next = addDays(today(), [1, 3, 7, 14, 30, 60, 120][h.lv]); } pq2.hifz[n] = h; }
    save();
    sBody.innerHTML = `<div class="end"><h2>${full && !errs.length ? (perfect === N ? 'Ma châ’ Allâh, sans faute !' : 'Sourate terminée !') : 'Récitation terminée'}</h2><p class="big">${perfect} / ${done2.length}</p><p class="mut">versets sans erreur · ${esc(tr)}${peeks ? ` · ${peeks} mot${peeks > 1 ? 's' : ''} révélé${peeks > 1 ? 's' : ''}` : ''}</p>${part.length ? `<p class="mut">Tu t’es arrêté au milieu du verset ${part[part.length - 1] + 1} : il n’est pas compté.</p>` : ''}</div>
      ${errs.length ? `<h3 class="sec-t">À retravailler</h3><div class="rcerrs">${errs.map(([i, k, s, h]) => `<button class="rcerr" data-ev="${i}"><span class="ar qf" dir="rtl" lang="ar">${esc(V[i][k])}</span><small>verset ${i + 1} · ${s === 'missing' ? 'pas entendu' : `entendu : <span dir="rtl" lang="ar">${esc(h || '?')}</span>`}</small></button>`).join('')}</div>` : ''}`;
    sBody.insertAdjacentHTML('beforeend', `<button class="btn ghost wide" id="rc-exp" style="margin-top:14px">${I('save')}Envoyer l’enregistrement à Claude (pour corriger la reconnaissance)</button>`);
    $('#rc-exp').onclick = () => exportRec();
    setFoot(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${footBtn('Recommencer', 'ghost', 'rc-again')}${footBtn('Fermer', '', 'rc-x')}</div>`);
    sBody.onclick = e => { const b = e.target.closest('[data-ev]'); if (b) { qStop(); qPlay(verseSrc(n, +b.dataset.ev + 1)); } };
    $('#rc-again').onclick = () => { sBody.onclick = null; if (REC_STOP) REC_STOP(); reciteMode(n, 0); };
    $('#rc-x').onclick = () => { sBody.onclick = null; closeSes(); render(); };
  }
  paint();
  loadSura(n).then(m => { M0 = m; V = m.v.map(v => v.split(' ')); TJW = m.v.map((v, i) => { try { const t = tjWords(v, m.t[i]); return t.length === V[i].length ? t : null; } catch (e) { return null; } }); NW = V.map((ws, i) => (m.n && m.n[i]) ? m.n[i].split(' ') : ws); let g = 0; V.forEach((ws, i) => { VB[i] = g; S[i] = ws.map(() => 'pend'); H[i] = ws.map(() => ''); ws.forEach((w, k) => G.push({ i, k, w: NW[i][k] || w, tk: m.k && m.k[i] ? m.k[i][k] : null })); g += ws.length; }); gp = VB[cur] || 0; paint(); }).catch(() => { sBody.innerHTML = '<p class="mut">Impossible de charger la sourate. Ouvre-la une fois avec internet.</p>'; });
}
function addDays(d, k) { const t = new Date(d + 'T12:00:00'); t.setDate(t.getDate() + k); return t.toISOString().slice(0, 10); }

/* --- Trouver un verset en le récitant --- */
let QIDX = null;
async function quranIndex(onP) {
  if (QIDX) return QIDX; const out = [];
  for (let s = 1; s <= 114; s++) { const m = await loadSura(s); m.v.forEach((v, i) => out.push({ s, a: i + 1, w: ((m.n && m.n[i]) || v).split(' ').map(RECITE.rnorm) })); onP && onP(s / 114); }
  return QIDX = out;
}
function qSearch(idx, words) {
  const q = words.map(RECITE.rnorm).filter(Boolean); if (!q.length) return [];
  const big = new Set(); for (let i = 0; i < q.length - 1; i++) big.add(q[i] + ' ' + q[i + 1]);
  const res = [];
  for (const v of idx) {
    let sc = 0; const ws = new Set(v.w);
    for (const w of q) if (ws.has(w)) sc += 1;
    for (let i = 0; i < v.w.length - 1; i++) if (big.has(v.w[i] + ' ' + v.w[i + 1])) sc += 2;
    if (sc > 0) res.push([sc / (q.length * 3 - 2 || 1), v]);
  }
  return res.sort((a, b) => b[0] - a[0]).slice(0, 5);
}
function verseFinder() {
  SES = { kind: 'vf', i: 0, steps: [], ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), title: 'Trouver un verset' }; openSes(); $('#ses-combo').innerHTML = '';
  let mic = null, state = 'idle', results = null, heard = '', auto = 0; const me = SES;
  REC_STOP = () => { clearTimeout(auto); state = 'off'; try { mic && mic.stop(); } catch (e) { } mic = null; };
  const draw = (msg) => {
    if (SES !== me) return;
    sBody.innerHTML = `<div class="qh">Trouver un verset</div><p class="mut">Récite quelques mots d’un verset (5 à 10 secondes) : l’appli cherche dans tout le Coran, sans internet.</p>
      <div class="rcmic">${state === 'rec' ? `<button class="recb on" id="vf-b">${I('x')}</button><p class="mut">J’écoute… touche pour chercher</p>` : state === 'work' ? `<div class="rcspin"></div><p class="mut">${msg || 'Recherche…'}</p>` : `<button class="recb" id="vf-b">${I('mic')}</button><p class="mut">Touche le micro</p>`}</div>
      ${heard ? `<p class="mut" style="font-size:13px">Entendu : <span dir="rtl" lang="ar">${esc(heard)}</span></p>` : ''}
      ${results ? (results.length ? `<div class="vfres">${results.map(([sc, v]) => `<button data-vs="${v.s}" data-va="${v.a}"><b>${esc(TAJWEED.suras[v.s - 1][1])} ${v.s}:${v.a}</b><span class="ar qf" dir="rtl" lang="ar">${esc(MUSH[v.s].v[v.a - 1])}</span></button>`).join('')}</div>` : `<p>Aucun verset trouvé, réessaie en récitant plus de mots.</p>`) : ''}`;
    setFoot(footBtn('Fermer', 'ghost', 'vf-x')); $('#vf-x').onclick = () => closeSes();
    if ($('#vf-b')) $('#vf-b').onclick = async () => {
      if (state === 'rec') { clearTimeout(auto); const m = mic; mic = null; state = 'work'; draw('Analyse…'); const pcm = m.slice(0, m.length); m.stop();
        try { await RECITE.getASR(p => { const el = $('.rcmic .mut'); if (el) el.textContent = `Préparation du module (une seule fois) : ${Math.round(p * 100)} %`; }, 'ctc'); heard = await RECITE.transcribe(pcm, 'ctc'); draw('Recherche dans les 114 sourates…'); const idx = await quranIndex(p => { const el = $('.rcmic .mut'); if (el) el.textContent = `Chargement du Coran : ${Math.round(p * 100)} %`; }); results = qSearch(idx, heard.split(/\s+/)); } catch (e) { results = []; }
        state = 'idle'; draw(); return; }
      try { mic = await RECITE.liveMic(); if (SES !== me) { mic.stop(); return; } state = 'rec'; results = null; heard = ''; draw(); auto = setTimeout(() => { if (state === 'rec' && $('#vf-b')) $('#vf-b').click(); }, 12000); } catch (e) { toast('Micro refusé'); }
    };
    sBody.onclick = e => { const b = e.target.closest('[data-vs]'); if (b) { sBody.onclick = null; closeSes(); mushafRead(+b.dataset.vs, +b.dataset.va - 1); } };
  };
  draw();
}

/* --- Quiz de mémorisation : la suite, le mot manquant, l'ordre --- */
async function hifzQuiz(n) {
  const m = await loadSura(n), V = m.v, steps = [];
  if (V.length < 2) { toast('Sourate trop courte pour ce quiz'); return; }
  const idx = shuf([...Array(V.length).keys()]);
  for (const i of idx.slice(0, 10)) {
    const r = Math.random();
    if (r < 0.4 && i < V.length - 1) {
      const o = shuf([i + 1, ...shuf([...new Set(V)].filter(t => t !== V[i + 1] && t !== V[i]).map(t => V.indexOf(t))).slice(0, 3)]).map(j => ({ txt: V[j], j }));
      steps.push({ type: 'gq', head: `Quelle est la suite du verset ${i + 1} ?`, q: `<div class="qbig" dir="rtl"><span class="ar qf qctx" lang="ar">${esc(V[i])}</span></div>`, ans: o.find(x => x.j === i + 1), opts: o, arOpts: true, play: null, qfile: verseSrc(n, i + 2) });
    } else {
      const ws = V[i].split(' '); if (ws.length < 3) continue;
      const k = 1 + Math.floor(Math.random() * (ws.length - 1)), pool = [...new Set(V.join(' ').split(' '))].filter(w => RECITE.rnorm(w) !== RECITE.rnorm(ws[k]));
      const o = shuf([ws[k], ...shuf(pool).slice(0, 3)]).map(txt => ({ txt }));
      steps.push({ type: 'gq', head: `Quel mot manque ? (verset ${i + 1})`, q: `<div class="qbig" dir="rtl"><span class="ar qf qctx" lang="ar">${ws.map((w, j) => j === k ? '<mark>…</mark>' : esc(w)).join(' ')}</span></div>`, ans: o.find(x => x.txt === ws[k]), opts: o, arOpts: true, qfile: verseSrc(n, i + 1) });
    }
  }
  startSes('hq', shuf(steps), { title: TAJWEED.suras[n - 1][1], strong: false, noRetry: true });
}


/* ======================= Shadowing (écoute et répète en même temps) ======================= */
function shadowPool(lang = ST.lang) {
  let p = [];
  if (lang === 'kab') p = natItems().concat(allItems('kab').filter(i => i.sent && natAudio(i) && !natAudio(i).tts));
  else p = allItems(lang).filter(i => i.sent && !i.letter && canHear(i));
  p = p.concat(sitList(lang).flatMap(s => s.items).filter(canHear), provList(lang).filter(canHear));
  const seen = new Set(); return p.filter(i => { const k = mainText(i); if (seen.has(k)) return false; seen.add(k); return mainTok(i).length >= 2; });
}
function shadowSheet() {
  const P0 = shadowPool(), short = P0.filter(i => mainTok(i).length <= 4), long = P0.filter(i => mainTok(i).length > 4);
  openSheet(`<h2>Shadowing</h2><p class="mut" style="margin-top:-4px;font-size:14px">La technique des interprètes : écoute une phrase, répète-la tout de suite en imitant le rythme et la mélodie, puis compare ta voix avec le modèle. 10 minutes par jour suffisent pour gagner en aisance.</p>
    <div style="display:grid;gap:10px;margin:12px 0"><button class="btn" data-sh="s" ${short.length < 3 ? 'disabled' : ''}>${I('speak')}Phrases courtes · ${short.length}</button><button class="btn ghost" data-sh="l" ${long.length < 3 ? 'disabled' : ''}>${I('speak')}Phrases longues · ${long.length}</button></div>
    <label class="tjtog"><input type="checkbox" id="sh-auto" ${SET().shAuto !== false ? 'checked' : ''}> Mains libres : enchaîner automatiquement</label>
    ${ST.lang === 'kab' ? '<p class="credit">Voix kabyles réelles (Tatoeba, Common Voice) quand elles existent.</p>' : ''}`,
    r => {
      $('#sh-auto', r).onchange = e => { const p = P(); p.set = p.set || {}; p.set.shAuto = e.target.checked; save(); };
      r.addEventListener('click', e => { const b = e.target.closest('[data-sh]'); if (!b) return; closeSheet(); startShadow(shuf(b.dataset.sh === 's' ? short : long).slice(0, 10)); });
    });
}
function startShadow(list) {
  if (!list.length) return;
  SES = { kind: 'sh', i: 0, steps: list, ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), title: 'Shadowing' }; openSes(); $('#ses-combo').innerHTML = '';
  const auto = SET().shAuto !== false, micOK = MIC_OK(); let tk = 0;
  REC_STOP = () => { tk++; try { vrecStop(true); } catch (e) { } qStop(); };
  const toks = it => String(mainText(it)).split(/\s+/);
  function karaoke(it, dur) {
    const ws = toks(it), tot = ws.reduce((a, w) => a + w.length + 1, 0), my = tk; let acc = 0;
    ws.forEach((w, k) => { const at = acc / tot * dur * 1000; acc += w.length + 1; setTimeout(() => { if (my !== tk) return; $$('.shw').forEach((el, q) => el.classList.toggle('on', q === k)); }, at); });
    setTimeout(() => { if (my === tk) $$('.shw').forEach(el => el.classList.remove('on')); }, dur * 1000 + 200);
  }
  function playModel(it, cb) {
    const src = audioSrc(it), my = tk;
    if (src) { qStop(); curAudio = mkAudio(src); curAudio.onloadedmetadata = () => karaoke(it, isFinite(curAudio.duration) ? curAudio.duration : 2); curAudio.onended = () => { if (my === tk) cb && cb(curAudio.duration || 2); }; playA(() => cb && cb(2)); return; }
    const t0 = Date.now(); hearThen(it, () => { if (my === tk) cb && cb((Date.now() - t0) / 1000); }); karaoke(it, Math.max(1.2, String(mainText(it)).length * 0.075));
  }
  function show() {
    if (!SES || SES.kind !== 'sh') return;
    const it = SES.steps[SES.i]; $('#ses-prog').style.width = (SES.i / SES.steps.length * 100) + '%';
    sBody.innerHTML = `<div class="qh">Phrase ${SES.i + 1} sur ${SES.steps.length}</div>
      <div class="shbox"><div class="shtxt" ${MSAF(it.lang) || it.lang === 'souf' ? '' : ''}>${toks(it).map(w => `<span class="shw">${esc(w)}</span>`).join(' ')}</div>${Sx(it)}<div class="fr">${esc(it.f)}</div>${voiceCredit(it) ? `<p class="credit">${esc(voiceCredit(it))}</p>` : ''}</div>
      <div class="shstep" id="sh-st"></div>`;
    setFoot(`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">${footBtn('Réécouter', 'ghost', 'sh-r')}${footBtn('Comparer', 'ghost', 'sh-c')}${footBtn(SES.i >= SES.steps.length - 1 ? 'Terminer' : 'Suivante', '', 'sh-n')}</div>`);
    $('#sh-r').onclick = () => cycle(it);
    $('#sh-c').onclick = () => { if (VREC.url) compareVoices(it); else toast('Enregistre-toi d’abord'); };
    $('#sh-n').onclick = next;
    cycle(it);
  }
  function step(t) { const el = $('#sh-st'); if (el) el.innerHTML = t; }
  function cycle(it) {
    tk++; const my = tk; VREC.url = null;
    step(`${I('ear')} Écoute…`);
    playModel(it, dur => {
      if (my !== tk) return;
      if (!micOK) { step('Répète à voix haute, puis passe à la suivante.'); return; }
      const win = Math.min(15, dur * 1.4 + 1.2);
      step(`<div class="shrec">${I('mic')} À toi ! <div class="prog" style="width:100%"><i id="sh-bar" style="width:0%"></i></div></div>`);
      vrecStart().then(() => { if (my !== tk) return; step(`${I('scale')} Le modèle, puis toi…`); compareVoices(it); SES.ok++; if (auto) setTimeout(() => { if (my === tk) { const a = curAudio; const go = () => { if (my === tk) setTimeout(() => my === tk && next(), 900); }; if (a && !a.ended) a.onended = go; else go(); } }, (dur + 0.6) * 1000 + 400); }).catch(() => step('Micro refusé : répète à voix haute.'));
      const t0 = Date.now(), iv = setInterval(() => { const b = $('#sh-bar'); if (my !== tk || !b) { clearInterval(iv); return; } const p = (Date.now() - t0) / (win * 1000); b.style.width = Math.min(100, p * 100) + '%'; if (p >= 1) { clearInterval(iv); vrecStop(); } }, 100);
    });
  }
  function next() { tk++; qStop(); vrecStop(true); if (SES.i >= SES.steps.length - 1) { addXP(5); sBody.innerHTML = `<div class="end"><h2>Bravo, belle séance !</h2><p class="big">${SES.steps.length}</p><p class="mut">phrases répétées · +5 XP</p></div>`; setFoot(footBtn('Fermer', '', 'sh-x')); $('#sh-x').onclick = () => { closeSes(); render(); }; qBump('review'); return; } SES.i++; show(); }
  show();
}

/* ======================= Carte du hifz ======================= */
function hifzMap() {
  const pq = P('qur'), H = pq.hifz || {}, RC = pq.rc || {}, M2 = pq.mist || {}, t = today();
  const st = s => H[s] ? (H[s].next <= t ? 'due' : 'mem') : Object.keys(M2).some(k => k.startsWith(s + ':') && !M2[k].fixed) ? 'err' : RC[s] ? 'part' : 'none';
  const cnt = { mem: 0, due: 0, err: 0, part: 0, none: 0 }; for (let s = 1; s <= 114; s++) cnt[st(s)]++;
  openSheet(`<h2>Ma carte du Coran</h2><p class="mut" style="margin-top:-4px;font-size:14px">Chaque case est une sourate. Elle devient verte quand tu la récites en entier sans faute, puis orange quand c’est le moment de la réviser.</p>
    <div class="hleg"><span><i class="hm-mem"></i>Mémorisée · ${cnt.mem}</span><span><i class="hm-due"></i>À réviser · ${cnt.due}</span><span><i class="hm-err"></i>Erreurs à corriger · ${cnt.err}</span><span><i class="hm-part"></i>Commencée · ${cnt.part}</span></div>
    <div class="hmap">${Array.from({ length: 114 }, (_, i) => i + 1).map(s => `<button class="hm-${st(s)}" data-hs="${s}" title="${esc(TAJWEED.suras[s - 1][1])}">${s}</button>`).join('')}</div>`,
    r => r.addEventListener('click', e => { const b = e.target.closest('[data-hs]'); if (b) { closeSheet(); reciteMode(+b.dataset.hs, 0); } }));
}

/* ---------- Vraies voix (enregistrements Tatoeba) ---------- */
function natItems() {
  return (window.KABNAT || []).map(([sid, t, f, u, lic, lv]) => { const id = 'nat' + sid; return TMP[id] = TMP[id] || { t, f, lang: 'kab', id, u: 'nat', lvl: lv, sent: true, letter: false, n: '', pseudo: true, au: { f: 'audio/kab/' + sid + '.mp3', u, lic } }; });
}
function natSheet() {
  const all = natItems(), heard = P().natSeen || {};
  const lvN = l => all.filter(x => x.lvl === l);
  const LBL = { 1: 'Phrases courtes', 2: 'Phrases moyennes', 3: 'Phrases longues' };
  openSheet(`<h2>Vraies voix</h2><p class="mut" style="margin-top:-4px;font-size:14px">Des phrases enregistrées par des Kabyles sur Tatoeba. Écoute, devine le sens, puis compare avec le texte. Les accents peuvent venir de différentes régions de Kabylie.</p>
    <div class="natq">${[1, 2, 3].map(l => `<button class="btn ${l > 1 ? 'ghost' : ''}" data-natq="${l}">${I('ear')}Quiz ${LBL[l].toLowerCase()}<small>${lvN(l).filter(x => heard[x.id]).length}/${lvN(l).length} réussies</small></button>`).join('')}</div>
    ${[1, 2, 3].map(l => `<details class="natd" ${l === 1 ? 'open' : ''}><summary>${LBL[l]} · ${lvN(l).length}</summary>${lvN(l).map(it => `<div class="natr">${spkBtn(it, 'sm')}<div><div>${M(it)}</div><div class="mut">${esc(it.f)}</div><div class="credit">${esc(voiceCredit(it))}</div></div>${heard[it.id] ? `<span class="ok">${I('check')}</span>` : ''}</div>`).join('')}</details>`).join('')}
    <p class="credit" style="margin-top:14px">Enregistrements et traductions : tatoeba.org, licences Creative Commons indiquées sous chaque phrase. D’autres voix viennent de Mozilla Common Voice (domaine public).</p>`,
    r => r.addEventListener('click', e => { const b = e.target.closest('[data-natq]'); if (!b) return; closeSheet(); startNat(+b.dataset.natq); }));
}
function natStep(it, all) {
  const ds = shuf(all.filter(x => x !== it && x.f !== it.f && Math.abs(x.lvl - it.lvl) <= 1)).slice(0, 3);
  const o = shuf([it, ...ds]).map(x => ({ txt: x.f, it: x }));
  return { type: 'gq', head: 'Écoute : que dit-il ?', play: it, nat: it, q: `<div class="qbig" style="justify-content:center">${spkBtn(it)}${spkBtn(it, '', true)}</div>`, ans: o.find(x => x.it === it), opts: o, why: `<p>${M(it)}</p><p class="credit">${esc(voiceCredit(it))}</p>` };
}
function startNat(lv) {
  const all = natItems(), pool = all.filter(x => x.lvl === lv), heard = P().natSeen || {};
  const fresh = shuf(pool.filter(x => !heard[x.id])), old = shuf(pool.filter(x => heard[x.id]));
  const its = fresh.concat(old).slice(0, 10);
  const steps = its.map(it => natStep(it, all));
  startSes('nat', steps, { title: 'Vraies voix', noRetry: true, strong: false });
}

/* ---------- Éléments de grammaire ---------- */
function gi(lang, str, f = '') {
  const [t, tr] = String(str).split('|');
  return { t: t.replace(/·/g, ' '), tr: tr || '', lang, f, id: 'g' + Math.random().toString(36).slice(2), u: 'gram', letter: false, sent: /\s/.test(t.trim()), n: '', pseudo: true };
}
function conjForms(C, v, t) { const x = C.verbs[v][t]; return Array.isArray(x) ? x : x.split(' '); }
function conjTable(C, v, t, hi, lang) {
  const f = conjForms(C, v, t);
  return `<table class="g" style="margin-top:8px">${C.persons.map((p, i) => { const it = gi(lang, f[i]); return `<tr ${i === hi ? 'style="background:var(--okb)"' : ''}><td>${esc(lang === 'kab' ? simp(p) : p)}</td><td class="t">${M(it)}${MSAF(lang) ? `<span class="ts">${esc(it.tr)}</span>` : ''}</td></tr>`; }).join('')}</table>`;
}
function gramSteps(kind, lang, n = 12) {
  const D0 = LANGS[lang].drills, st = [];
  if (kind === 'conj') {
    const C = D0.conj, vs = Object.keys(C.verbs);
    for (let k = 0; k < n; k++) {
      const v = pick(vs), t = pick(Object.keys(C.tenses).filter(x => C.verbs[v][x])), f = conjForms(C, v, t), pi = Math.floor(Math.random() * f.length);
      const ans = gi(lang, f[pi], `${C.persons[pi]} · ${v} · ${C.tenses[t]}`);
      const ds = shuf([...new Set(f.filter(x => x !== f[pi]))]).slice(0, 3).map(x => gi(lang, x));
      const [vn, vf] = v.split(' – ');
      st.push({ type: k % 3 === 2 && !MSAF(lang) ? 'gtype' : 'gq', head: 'Conjugue', q: `<div class="qbig"><span class="fr"><span>${MSAF(lang) ? `<span class="ar" lang="ar">${esc(C.persons[pi].split(' ')[0])}</span> (${esc(C.persons[pi].split(' ')[1])})` : esc(lang === 'kab' ? simp(C.persons[pi]) : C.persons[pi])}</span> + ${esc(lang === 'kab' ? simp(vn) : vn)} <span class="mut" style="font-weight:400;font-size:17px">(${esc(vf)}) · ${esc(C.tenses[t].split(' (')[0].toLowerCase())}</span></span></div>`, ans, opts: shuf([ans, ...ds]), why: conjTable(C, v, t, pi, lang) });
    }
  } else if (kind === 'gender' || kind === 'plural') {
    const list = D0[kind], rule = D0[kind + 'Rule'], lab = kind === 'gender' ? ['masculin', 'féminin'] : ['singulier', 'pluriel'];
    shuf(list).slice(0, n).forEach((p, k) => {
      const rev = kind === 'gender' && k % 4 === 3, from = gi(lang, p[rev ? 1 : 0]), ans = gi(lang, p[rev ? 0 : 1], p[2]);
      const ds = shuf(list.filter(x => x !== p)).slice(0, 3).map(x => gi(lang, x[rev ? 0 : 1]));
      st.push({ type: k % 3 === 2 && !MSAF(lang) ? 'gtype' : 'gq', head: `Mets au ${rev ? lab[0] : lab[1]}`, q: `<div class="qbig"><span>${M(from)}${MSAF(lang) ? `<span class="ts">${esc(from.tr)}</span>` : ''}<span class="ts">${esc(p[2].split(' / ')[rev ? 1 : 0])}</span></span></div>`, ans, opts: shuf([ans, ...ds]), why: `<p>${esc(rule)}</p>` });
    });
  } else if (kind === 'neg') {
    shuf(D0.neg).slice(0, n).forEach((p, k) => {
      const from = gi(lang, p[0]), ans = gi(lang, p[1], p[2]);
      if (k % 2 === 1 && ans.sent) st.push({ type: 'build', it: ans, head: 'Mets à la forme négative', pre: `${M(from)} <span class="mut">(${esc(p[2])})</span>`, why: D0.negRule });
      else { const ds = shuf(D0.neg.filter(x => x !== p)).slice(0, 3).map(x => gi(lang, x[1])); st.push({ type: 'gq', head: 'Mets à la forme négative', q: `<div class="qbig"><span>${M(from)}${MSAF(lang) ? `<span class="ts">${esc(from.tr)}</span>` : ''}<span class="ts">${esc(p[2])}</span></span></div>`, ans, opts: shuf([ans, ...ds]), why: `<p>${esc(D0.negRule)}</p>` }); }
    });
  } else if (kind === 'order') {
    shuf(D0.order).slice(0, n).forEach(p => { const it = gi(lang, p[0], p[1]); st.push({ type: 'build', it, head: 'Construis la phrase', why: p[2] }); });
  }
  return st;
}
function gramHub() {
  const D0 = L().drills, Lg = L();
  const cards = [['conj', 'gram', 'Conjugaison', `${Object.keys(D0.conj.verbs).length} verbes, ${Object.keys(D0.conj.tenses).length} temps`], ['order', 'chat', 'Construire des phrases', 'L’ordre des mots, expliqué'],
    ['gender', 'scale', 'Masculin → féminin', `${D0.gender.length} mots`], ['plural', 'cards', 'Singulier → pluriel', `${D0.plural.length} mots`], ['neg', 'x', 'La négation', `${D0.neg.length} phrases`]];
  openSheet(`<h2>Atelier grammaire</h2><p class="mut" style="margin-top:-4px;font-size:14px">Des séries de 10 à 12 questions, avec l'explication après chaque réponse.</p>
    ${cards.map(([k, ic, n, d]) => `<button class="dlg" data-gk="${k}"><span class="av">${I(ic)}</span><span><b>${n}</b><span>${esc(d)}</span></span><span class="go" style="margin-left:auto;color:var(--mut)">${I('chev')}</span></button>`).join('')}
    <button class="btn ghost wide" id="gh-tab">${I('book')}Tableaux de grammaire</button>`,
  r => { r.addEventListener('click', e => { const b = e.target.closest('[data-gk]'); if (!b) return; closeSheet(); const steps = gramSteps(b.dataset.gk, ST.lang); startSes('gram', steps, { title: b.querySelector('b').textContent }); }); $('#gh-tab', r).onclick = () => gramGuide(); });
}
function rGQ(s) {
  const typed = s.type === 'gtype';
  if (typed) {
    sBody.innerHTML = `<div class="qh">${esc(s.head)}</div>${s.q}<input class="inp" id="w-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" dir="auto" placeholder="Ta réponse"><p class="mut" style="font-size:13px;margin-top:8px">${s.ans.lang === 'kab' ? 'Écriture simplifiée ou standard acceptée.' : 'En lettres latines.'}</p>`;
    setFoot(footBtn('Vérifier', '', 'fb-go', true));
    const inp = $('#w-in'), go = $('#fb-go'); inp.oninput = () => go.disabled = !inp.value.trim();
    const check = () => { if (!inp.value.trim() || SES.answered) return; const r = checkTyped(inp.value, answers(s.ans)); inp.blur(); answer(r.ok, s.ans, s.why || ''); };
    go.onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
    setTimeout(() => inp.focus(), 60); return;
  }
  const ci = s.opts.indexOf(s.ans);
  if (s.play) setTimeout(() => { if (SES && SES.steps[SES.i] === s) hear(s.play); }, 250);
  if (s.tjex) setTimeout(() => { if (SES && SES.steps[SES.i] === s) tjExPlay(s.tjex); }, 250);
  if (s.qsay) setTimeout(() => { if (SES && SES.steps[SES.i] === s) { s.qfile ? qPlay(s.qfile) : qSay(s.qsay); } }, 250);
  sBody.innerHTML = `<div class="qh">${esc(s.head)}</div>${s.q}${optsHTML(s.opts, x => x.txt ? (s.arOpts ? `<span class="ar arop" dir="rtl" lang="ar">${esc(x.txt)}</span>` : `<span ${s.big ? 'class="sndo"' : ''}>${esc(x.txt)}</span>`) : `<span>${M(x)}${MSAF(x.lang) && x.tr ? `<span class="ts">${esc(x.tr)}</span>` : ''}</span>`)}`;
  setFoot(`<p class="mut" style="text-align:center;margin:6px 0">Touche la bonne réponse</p>`);
  sBody.querySelector('.opts').onclick = e => {
    const b = e.target.closest('.opt'); if (!b || SES.answered) return; const i = +b.dataset.o, ok = i === ci;
    $$('.opt', sBody).forEach((o, j) => { if (j === ci) o.classList.add('ok'); else if (j === i) o.classList.add('ko'); else o.classList.add('dim'); });
    answer(ok, s.ans.txt ? null : s.ans, s.why || ''); if (s.sayAfter) hear(s.ans); if (s.arOpts && s.qfile) { qStop(); qPlay(s.qfile); }
    if (s.ans.txt && !ok) { $('.fbt div', sFoot).insertAdjacentHTML('beforeend', `<p>Réponse : <b>${esc(s.ans.txt)}</b></p>`); }
  };
}

/* ---------- Histoires ---------- */
function storyList() {
  const st = L().stories || [];
  openSheet(`<h2>Histoires</h2><p class="mut" style="margin-top:-4px;font-size:14px">Lis, écoute, touche une phrase pour voir sa traduction, puis réponds aux questions.</p>
    ${st.slice().sort((a, b) => (a.lvl || 1) - (b.lvl || 1)).map(s => `<button class="dlg" data-st="${s.id}"><span class="av">${I('book')}</span><span><b ${MSAF(ST.lang) ? 'class="ar" dir="rtl" style="font-size:20px"' : ''}>${esc(s.title)}</b><span>Niveau ${s.lvl || 1} · ${esc(s.sub)} · ${s.lines.length} phrases</span></span>${P().dlg['story:' + s.id] ? `<span class="ok">${I('check')}</span>` : ''}</button>`).join('')}`,
  r => r.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; closeSheet(); startStory(st.find(x => x.id === b.dataset.st)); }));
}
function startStory(story) {
  TMP = {}; const lang = ST.lang;
  const its = story.lines.map((l, i) => dItem(lang, l, 'st' + i));
  SES = { kind: 'story', i: 0, steps: [1], ok: 0, ko: 0, xp: 0, combo: 0, best: 0, t0: Date.now(), story, retried: new Set(), wrong: [], strong: false };
  openSes(); $('#ses-prog').style.width = '0'; $('#ses-combo').innerHTML = '';
  sBody.innerHTML = `<h2 style="font-size:22px;margin:4px 0 2px" ${MSAF(lang) ? 'class="ar" dir="rtl"' : ''}>${esc(story.title)}</h2><p class="mut" style="margin:0 0 14px;font-size:14px">${esc(story.sub)}</p>
    ${canHear(its[0]) ? `<button class="mini f" id="st-all" style="margin-bottom:12px">${I('play')}Tout écouter</button>` : ''}
    <div class="story">${its.map((it, i) => `<div class="sl" data-i="${i}"><div class="slt">${M(it)}${Sx(it)}</div><div class="tr" hidden>${esc(it.f)}</div><span class="sla">${spkBtn(it, 'sm')}</span></div>`).join('')}</div>
    <p class="mut" style="font-size:13px">Touche une phrase pour afficher sa traduction.</p>`;
  sBody.querySelector('.story').onclick = e => { if (e.target.closest('[data-hear]')) return; const l = e.target.closest('.sl'); if (l) { const t = l.querySelector('.tr'); t.hidden = !t.hidden; } };
  const all = $('#st-all'); if (all) all.onclick = async () => { for (let i = 0; i < its.length; i++) { if (!SES || SES.kind !== 'story' || SES.qs) return; $$('.sl').forEach((x, j) => x.classList.toggle('on', j === i)); await hearP(its[i]); await wait(500); } $$('.sl').forEach(x => x.classList.remove('on')); };
  setFoot(footBtn(`${I('target')}Répondre aux questions`));
  $('#fb-go').onclick = () => {
    SES.qs = true; SES.steps = story.qs.map(([q, opts, c]) => { const o = opts.map(t => ({ txt: t })); return { type: 'gq', head: 'Compréhension', q: `<div class="qbig"><span class="fr">${esc(q)}</span></div>`, ans: o[c], opts: o }; });
    SES.i = 0; renderStep();
  };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
function hearP(it, slow) {
  return new Promise(res => {
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    const est = 1200 + String(ttsText(it) || it.t).length * 110;
    try {
      if (audioSrc(it)) { curAudio = mkAudio(audioSrc(it)); if (slow) curAudio.playbackRate = .7; curAudio.onended = fin; curAudio.play().catch(fin); setTimeout(fin, 15000); return; }
      if (HAS_TTS && LANGS[it.lang].tts && ttsText(it)) {
        speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(ttsText(it)); u.lang = VOICE ? VOICE.lang : 'ar-SA'; if (VOICE) u.voice = VOICE; u.rate = slow ? .55 : .85;
        u.onend = fin; u.onerror = fin; speechSynthesis.speak(u); setTimeout(fin, est * 1.6); return;
      }
    } catch (e) { }
    setTimeout(fin, 300);
  });
}
let FRV = null;
function sayFR(text) {
  return new Promise(res => {
    if (!HAS_TTS) return setTimeout(res, 1500);
    try {
      if (!FRV) { const v = speechSynthesis.getVoices(); FRV = v.find(x => /^fr(-|_)FR/i.test(x.lang)) || v.find(x => /^fr/i.test(x.lang)) || null; }
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = FRV ? FRV.lang : 'fr-FR'; if (FRV) u.voice = FRV; u.rate = 1;
      let d = false; const fin = () => { if (!d) { d = true; res(); } }; u.onend = fin; u.onerror = fin; speechSynthesis.speak(u); setTimeout(fin, 1500 + text.length * 90);
    } catch (e) { res(); }
  });
}

/* ---------- Écoute mains libres ---------- */
function audioMode() {
  const lr = learned().filter(i => !i.letter);
  const src = lr.length >= 5 ? lr : allItems().filter(i => !i.letter).slice(0, 30);
  const items = shuf(src).slice(0, 25);
  const silentKab = ST.lang === 'kab' && !items.some(it => audioSrc(it));
  SES = { kind: 'audio', i: 0, steps: items, ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), run: false, pauseS: 5, tok: 0 };
  openSes(); $('#ses-combo').innerHTML = '';
  const draw = (phase, it, n) => {
    sBody.innerHTML = `<div class="qh">Écoute mains libres · ${SES.i + 1}/${items.length}</div>
      <div class="am"><div class="amf">${esc(it.f)}</div><div class="amc" id="am-c">${phase === 'wait' ? `<span class="big">${n}</span><span class="mut">Dis-le à voix haute…</span>` : phase === 'show' ? `${M(it)}${Sx(it)}` : '<span class="mut">Comment dit-on…</span>'}</div></div>
      ${silentKab ? `<p class="mut" style="font-size:13px">Pas de voix pour le kabyle : l'appli lit la question en français, puis affiche la réponse. Ajoute tes audios pour l'entendre.</p>` : ''}`;
    $('#ses-prog').style.width = (SES.i / items.length * 100) + '%';
  };
  const ctrl = () => setFoot(`<div style="display:flex;gap:8px;justify-content:center;margin-bottom:10px">${[3, 5, 8].map(s => `<button class="chip ${SES.pauseS === s ? 'on' : ''}" data-ps="${s}">pause ${s} s</button>`).join('')}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${footBtn(SES.run ? 'Pause' : (SES.i ? 'Reprendre' : `${I('play')}Démarrer`), '', 'am-p')}${footBtn('Suivant', 'ghost', 'am-n')}</div>`);
  const loop = async tok => {
    while (SES && SES.kind === 'audio' && SES.run && tok === SES.tok && SES.i < items.length) {
      const it = items[SES.i];
      draw('ask', it); await sayFR(it.f); if (tok !== SES.tok) return;
      for (let s = SES.pauseS; s > 0; s--) { draw('wait', it, s); await wait(1000); if (!SES || tok !== SES.tok) return; }
      draw('show', it); await hearP(it); await wait(700); if (!SES || tok !== SES.tok) return;
      await hearP(it); await wait(1200); if (!SES || tok !== SES.tok) return;
      SES.i++;
    }
    if (SES && SES.kind === 'audio' && SES.i >= items.length) { SES.run = false; addXP(10); qBump('review'); renderTop(); sBody.innerHTML = `<div class="end"><h2>Écoute terminée !</h2><p class="mut">${items.length} mots et phrases révisés à l'oreille.</p><div class="kpis"><div class="x1"><b>+10</b><span>XP</span></div><div class="x2"><b>${items.length}</b><span>mots</span></div><div class="x3"><b>${Math.round((Date.now() - SES.t0) / 60000)} min</b><span>durée</span></div></div></div>`; setFoot(footBtn('Terminer')); $('#fb-go').onclick = closeSes; sfx('win'); }
  };
  draw('ask', items[0]); ctrl();
  sFin.onclick = e => {
    const ps = e.target.closest('[data-ps]'); if (ps) { SES.pauseS = +ps.dataset.ps; ctrl(); return; }
    const b = e.target.closest('button'); if (!b || !SES) return;
    if (b.id === 'am-p') { SES.run = !SES.run; wake(SES.run); SES.tok++; try { speechSynthesis.cancel(); } catch (x) { } if (SES.run) loop(SES.tok); ctrl(); }
    if (b.id === 'am-n') { SES.tok++; try { speechSynthesis.cancel(); } catch (x) { } SES.i = Math.min(items.length - 1, SES.i + 1); draw('ask', items[SES.i]); if (SES.run) loop(SES.tok); }
  };
}

/* ---------- Tracer les lettres ---------- */
function traceMode() {
  const letters = DB.msa.units.filter(u => u.kind === 'letters').flatMap(u => u.items).filter(i => [...i.t].length === 1);
  SES = { kind: 'trace', i: 0, steps: letters, ok: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), form: 0, guide: true, done: new Set() };
  openSes(); $('#ses-combo').innerHTML = '';
  sBody.innerHTML = `<div class="qh">Trace la lettre au doigt, en suivant le modèle</div>
    <div class="lpick" id="tr-l" dir="rtl">${letters.map((it, i) => `<button data-li="${i}" class="ar">${esc(it.t)}</button>`).join('')}</div>
    <div class="trrow"><div id="tr-forms" style="display:flex;gap:6px;flex-wrap:wrap"></div><label class="tog" style="border:0;min-height:40px;gap:8px;font-size:14px">Modèle<input type="checkbox" class="sw" id="tr-g" checked></label></div>
    <div class="trwrap"><canvas id="tr-c"></canvas></div><div id="tr-info" class="mut" style="text-align:center;min-height:48px;margin-top:8px"></div>`;
  const cv = $('#tr-c'), wrap = cv.parentElement, ctx = cv.getContext('2d');
  let W = Math.min(wrap.clientWidth, 360), dpr = devicePixelRatio || 1, strokes = [], cur = null;
  cv.style.width = cv.style.height = W + 'px'; cv.width = cv.height = W * dpr; ctx.scale(dpr, dpr);
  const FORMS = ['isolée', 'début', 'milieu', 'fin'];
  const glyph = () => { const ch = letters[SES.i].t, z = '‍', nj = NOJOIN.has(ch), f = SES.form; if (nj && (f === 1)) return ch; if (nj && f === 2) return z + ch; return [ch, ch + z, z + ch + z, z + ch][f]; };
  const font = () => `${Math.round(W * .55)}px "Noto Naskh Arabic","Geeza Pro",serif`;
  const probe = document.createElement('i'); probe.style.display = 'none'; document.body.appendChild(probe);
  const css = n => { probe.style.color = `var(${n})`; return getComputedStyle(probe).color; };
  const drawText = (c, fill, stroke, lw) => { c.font = font(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; if (fill) { c.fillStyle = fill; c.fillText(glyph(), W / 2, W * .52); } if (stroke) { c.lineWidth = lw; c.lineJoin = 'round'; c.strokeStyle = stroke; c.strokeText(glyph(), W / 2, W * .52); } };
  const drawStrokes = (c, color, lw) => { c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; strokes.concat(cur ? [cur] : []).forEach(s => { c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (s.length === 1) c.lineTo(s[0][0] + .1, s[0][1]); c.stroke(); }); };
  const redraw = () => {
    ctx.clearRect(0, 0, W, W); ctx.fillStyle = css('--card') || '#f2f5f9'; ctx.fillRect(0, 0, W, W);
    ctx.strokeStyle = css('--line'); ctx.lineWidth = 1; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(0, W * .52); ctx.lineTo(W, W * .52); ctx.stroke(); ctx.setLineDash([]);
    if (SES.guide) { ctx.globalAlpha = .28; drawText(ctx, css('--ink')); ctx.globalAlpha = 1; }
    drawStrokes(ctx, css('--p') || '#0d6b62', Math.max(10, W * .035));
  };
  const forms = () => { const nj = NOJOIN.has(letters[SES.i].t); $('#tr-forms').innerHTML = FORMS.map((n, i) => (nj && (i === 1 || i === 2)) ? '' : `<button class="chip ${SES.form === i ? 'on' : ''}" data-f="${i}">${n}</button>`).join(''); };
  const pickL = i => { SES.i = i; SES.form = 0; strokes = []; $$('#tr-l button').forEach((b, j) => b.classList.toggle('on', j === i)); forms(); redraw(); const it = letters[i]; $('#tr-info').innerHTML = `<b>${esc(it.tr)}</b> · ${esc(it.f)}`; hear(it); $('#ses-prog').style.width = (SES.done.size / letters.length * 100) + '%'; const b = $$('#tr-l button')[i]; if (b) b.scrollIntoView({ inline: 'center', block: 'nearest' }); };
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); cur = [pos(e)]; redraw(); };
  cv.onpointermove = e => { if (!cur) return; cur.push(pos(e)); redraw(); };
  cv.onpointerup = cv.onpointercancel = () => { if (cur) { strokes.push(cur); cur = null; } redraw(); };
  const score = () => {
    const mk = () => { const c = document.createElement('canvas'); c.width = c.height = W; return c.getContext('2d'); };
    const Lm = mk(); drawText(Lm, '#000');
    const Ld = mk(); drawText(Ld, '#000', '#000', W * .07);
    const U = mk(); drawStrokes(U, '#000', W * .09);
    const Ut = mk(); drawStrokes(Ut, '#000', 6);
    const a = Lm.getImageData(0, 0, W, W).data, b = Ld.getImageData(0, 0, W, W).data, u = U.getImageData(0, 0, W, W).data, t = Ut.getImageData(0, 0, W, W).data;
    let L1 = 0, cov = 0, T1 = 0, pre = 0;
    for (let i = 3; i < a.length; i += 4) { if (a[i] > 100) { L1++; if (u[i] > 100) cov++; } if (t[i] > 100) { T1++; if (b[i] > 100) pre++; } }
    if (!L1 || !T1) return 0; const c = cov / L1, p = pre / T1; return 2 * c * p / (c + p || 1);
  };
  const foot = () => setFoot(`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">${footBtn('Effacer', 'ghost', 'tr-x')}${footBtn('Vérifier', '', 'tr-v')}${footBtn('Suivante', 'ghost', 'tr-n')}</div>`);
  foot();
  sFin.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'tr-x') { strokes = []; redraw(); }
    if (b.id === 'tr-n') pickL((SES.i + 1) % letters.length);
    if (b.id === 'tr-v') {
      if (!strokes.length) { $('#tr-info').textContent = 'Trace d’abord la lettre avec ton doigt.'; return; }
      const sc = score(), stars = sc >= .62 ? 3 : sc >= .45 ? 2 : sc >= .28 ? 1 : 0;
      if (!SES.guide) { drawText(ctx, null, css('--ok') || '#178a50', 2); }
      $('#tr-info').innerHTML = `<span class="stars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}">${I('star')}</span>`).join('')}</span><br>${stars === 3 ? 'Magnifique !' : stars === 2 ? 'Très bien !' : stars === 1 ? 'Pas mal, encore un essai ?' : 'Suis bien le modèle gris.'}`;
      if (stars >= 2) { sfx('ok'); const k = SES.i + ':' + SES.form; if (!SES.done.has(k)) { SES.done.add(k); addXP(2); ST.traced = (ST.traced || 0) + 1; save(); badgeToasts(checkBadges({})); renderTop(); } $('#ses-prog').style.width = Math.min(100, SES.done.size / letters.length * 100) + '%'; } else sfx('ko');
    }
  };
  $('#tr-forms').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; SES.form = +b.dataset.f; strokes = []; forms(); redraw(); };
  $('#tr-l').onclick = e => { const b = e.target.closest('[data-li]'); if (b) pickL(+b.dataset.li); };
  $('#tr-g').onchange = e => { SES.guide = e.target.checked; redraw(); };
  const go = () => pickL(0);
  if (document.fonts && document.fonts.load) document.fonts.load(font()).then(go, go); else go();
}

/* ---------- Les trois langues côte à côte ---------- */
function compareSheet() {
  TMP = {};
  const rows = COMPARE.map((r, i) => {
    const k = dItem('kab', [r[1], r[0]], 'ck' + i), s = dItem('souf', [r[2], r[3], r[0]], 'cs' + i), m = dItem('msa', [r[4], r[5], r[0]], 'cm' + i);
    return { r, k, s, m };
  });
  const card = ({ r, k, s, m }) => `<div class="cmp" data-q="${esc((r.join(' ') + ' ' + simp(r[1])).toLowerCase())}"><b class="cf">${esc(r[0])}</b>
    <div class="cl"><span class="em">${EMB.kab}</span><span>${M(k)}<span class="ts">se dit ${esc(pron(k.t))}</span></span></div>
    <div class="cl"><span class="em">${EMB.souf}</span><span>${M(s)}<span class="ts ar" dir="rtl">${esc(s.ar)}</span></span>${spkBtn(s, 'sm')}</div>
    <div class="cl"><span class="em">${EMB.msa}</span><span>${M(m)}<span class="ts">${esc(m.tr)}</span></span>${spkBtn(m, 'sm')}</div>
    ${r[6] ? `<p class="cn">${esc(r[6])}</p>` : ''}</div>`;
  openSheet(`<h2>Les 3 langues côte à côte</h2><p class="mut" style="margin-top:-4px;font-size:14px">Le kabyle a emprunté beaucoup de mots à l'arabe, et le parler du Souf reste très proche de l'arabe littéraire : repère les ressemblances.</p>
    <input class="inp" id="cmp-q" placeholder="Chercher un mot…" style="min-height:48px;font-size:16px;margin-bottom:12px"><div id="cmp-l">${rows.map(card).join('')}</div>`,
  r => { $('#cmp-q', r).oninput = e => { const q = e.target.value.trim().toLowerCase(); $$('.cmp', r).forEach(c => c.hidden = q && !c.dataset.q.includes(q)); }; });
}

/* ---------- Liste à faire relire ---------- */
function reviewExport() {
  const Lg = L(), lines = [`Racines — ${Lg.name} (${Lg.place})`, 'Merci de corriger ce qui ne se dit pas comme ça chez toi :', ''];
  D().units.forEach(u => {
    if (u.kind === 'letters') return;
    lines.push(`■ ${u.title} — ${u.sub}`);
    u.items.forEach((it, i) => lines.push(`${i + 1}. ${it.f} → ${ST.lang === 'kab' ? it.t : it.t}${it.ar ? '  (' + it.ar + ')' : ''}${it.tr ? '  (' + it.tr + ')' : ''}`));
    lines.push('');
  });
  const txt = lines.join('\n');
  openSheet(`<h2>Faire relire par un proche</h2><p class="mut" style="font-size:14px;margin-top:-4px">Copie la liste et envoie-la par message à quelqu'un qui parle ${esc(Lg.name.toLowerCase())}. Reporte ensuite ses corrections dans « Mes mots ».</p>
    <textarea class="inp" id="rx" rows="10" style="font-size:13px" readonly></textarea><div style="display:flex;gap:10px;margin-top:10px;align-items:center;flex-wrap:wrap"><button class="btn" id="rx-c">${I('save')}Copier la liste</button><span class="mut" id="rx-m" style="font-size:14px"></span></div>`,
  r => { $('#rx', r).value = txt; $('#rx-c', r).onclick = async () => { try { await navigator.clipboard.writeText(txt); $('#rx-m', r).textContent = 'Copié ! Colle-le dans un message.'; } catch (e) { $('#rx', r).select(); $('#rx-m', r).textContent = 'Texte sélectionné : copie-le à la main.'; } }; });
}

/* ======================================================================
   ROUTAGE, ACCUEIL, DÉMARRAGE
   ====================================================================== */
const VIEWS = { apprendre: 'learn', reviser: 'review', jouer: 'review', parler: 'talk', ateliers: 'work', coran: 'quran', moi: 'me' };
function route() {
  const h = location.hash.slice(1); let v = VIEWS[h] || 'learn'; if (v === 'quran' && ST.lang !== 'qur') { ST.lang = 'qur'; save(); renderTop(); } else if (v === 'work' && ST.lang === 'qur') v = 'quran';
  document.documentElement.dataset.v = v; if (v !== 'learn') SELN = null;
  $$('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  $$('nav.tabs a').forEach(a => a.classList.toggle('on', a.dataset.v === (v === 'talk' ? (ST.lang === 'qur' ? 'quran' : 'work') : v)));
  ({ learn: renderLearn, review: renderReview, work: renderWork, talk: renderTalk, quran: renderQuran, me: renderMe })[v]();
}
function render() { renderTop(); route(); }
window.addEventListener('hashchange', () => { rugKey = ''; route(); const h = location.hash; if (h === '#jouer') { const g = $('#jeux'); if (g) g.scrollIntoView(); } else if (document.documentElement.dataset.v !== 'learn') scrollTo(0, 0); });
function welcome() {
  openSheet(`<div style="text-align:center"><div style="display:flex;justify-content:center;gap:10px;margin:6px 0 16px">${ORDER.map(k => `<span style="width:64px;height:64px;border-radius:20px;overflow:hidden;display:block">${EMB[k]}</span>`).join('')}</div>
    <h2>Bienvenue dans Racines</h2><p class="mut">Quatre parcours, un seul carnet : le kabyle de Tizi Ouzou, le parler du Souf, l'arabe littéraire et le Coran. Des leçons de 3 minutes, des jeux, des situations à jouer.</p></div>
    <h3 style="font-size:17px;margin:18px 0 10px">Par quoi commencer ?</h3>${ORDER.map(k => `<button class="lchoice" data-l="${k}"><span class="em">${EMB[k]}</span><span><b>${esc(LANGS[k].name)}</b><span>${esc(LANGS[k].place)}</span></span><span class="pc">${I('chev')}</span></button>`).join('')}
    <p class="mut" style="font-size:13px;text-align:center">Tu peux changer de langue à tout moment en touchant le badge en haut à gauche.</p>`,
  r => r.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; ST.lang = b.dataset.l; ST.welcomed = true; ST.seenV = APP_VERSION.v; save(); closeSheet(); if (ST.lang === 'qur') goTo('coran'); else render(); }));
}
document.addEventListener('keydown', e => {
  if (!SES || ses.hidden) return;
  if (/^[1-4]$/.test(e.key) && document.activeElement.tagName !== 'INPUT') { const o = $$('#ses .opt')[+e.key - 1]; if (o) o.click(); }
});
ORDER.forEach(prepLang);
if (!LANGS[ST.lang]) ST.lang = 'kab';
applyTheme(false);
render();
audioInit(render);
if (FRESH) mirrorRead().then(t => { if (!t || ST.welcomed || xpTotal()) return; try { restoreST(JSON.parse(t)); saveNow(); closeSheet(); render(); toast('Ta progression a été récupérée'); } catch (e) { } });
window.RACINES = { episodeShow, imagesSheet, fatihaShow, verseSrc, tafsirSheet, ikUrl, version: APP_VERSION.v, newsSheet, EMB, playIntro, render, tjRule, tjIdx, shadowSheet, shadowPool, hifzMap, mushafRead, pageRead, pageLeaf, pageClose, pageOf, get PGS() { return PGS; }, closeSes, closeSheet, get SES() { return SES; }, get audio() { return curAudio; } };
/* ---------- Boutons qui s'enfoncent ----------
   La classe « press » est posée dès que le doigt touche (l'état :active d'iOS arrive trop tard) et reste au moins le temps d'être vue. */
(function press() {
  const Q = 'button,a.mini,a.today,nav.tabs a,label.mini,.sw', MIN = 120; let el = null, t0 = 0, pid = -1;
  /* un motif du tapis est découpé dans le tissage pour pouvoir s'enfoncer lui aussi */
  function dip(k) {
    if (k.querySelector('.kd')) return; const c = k.parentElement.querySelector('canvas'); if (!c || !c.width) return; const s = c.width / c.clientWidth, w = k.offsetWidth, h = k.offsetHeight, d = document.createElement('span'), q = document.createElement('canvas');
    q.width = Math.round(w * s); q.height = Math.round(h * s); q.getContext('2d').drawImage(c, Math.round(k.offsetLeft * s), Math.round(k.offsetTop * s), q.width, q.height, 0, 0, q.width, q.height); d.className = 'kd'; d.appendChild(q); k.prepend(d); void d.offsetWidth;
  }
  const up = (x, now) => { const f = () => { x.classList.remove('press'); if (x.classList.contains('knot')) setTimeout(() => { if (!x.classList.contains('press')) { const d = x.querySelector('.kd'); if (d) d.remove(); } }, 260); }; const w = now ? 0 : MIN - (performance.now() - t0); w > 0 ? setTimeout(f, w) : f(); };
  document.addEventListener('pointerdown', e => {
    if (e.button) return; const x = e.target.closest(Q); if (el) up(el, true); el = null; if (!x || x.disabled) return;
    el = x; pid = e.pointerId; t0 = performance.now(); if (x.classList.contains('knot')) dip(x); x.classList.add('press');
  }, { passive: true, capture: true });
  const end = now => e => { if (!el || e.pointerId !== pid) return; const x = el; el = null; up(x, now); };
  document.addEventListener('pointerup', end(false), true); document.addEventListener('pointercancel', end(true), true);
  /* le doigt glisse hors du bouton : il remonte */
  document.addEventListener('pointermove', e => { if (!el || e.pointerId !== pid) return; const b = el.getBoundingClientRect(); if (e.clientX < b.left - 12 || e.clientX > b.right + 12 || e.clientY < b.top - 12 || e.clientY > b.bottom + 18) { const x = el; el = null; up(x, true); } }, { passive: true, capture: true });
  /* changement d'écran : on laisse voir l'enfoncement avant de partir (jamais pour le son ni le micro, qui doivent suivre le doigt) */
  const WAIT = 'nav.tabs a,a[href^="#"],.langbtn,.lchoice,.menu button,.mlist button,.qsur button,.tool,.sitc,.dlg,.lvl,.ts-g,.close,.mihb [data-q=read],.qmore [data-q=read]'; let pass = false;
  document.addEventListener('click', e => {
    if (navigator.vibrate && e.detail && e.target.closest(Q)) try { navigator.vibrate(9); } catch (x) { }
    if (pass || !e.isTrusted || !e.detail) return; const x = e.target.closest(WAIT); if (!x || x.disabled) return; const w = MIN - (performance.now() - t0); if (w < 15) return;
    e.preventDefault(); e.stopImmediatePropagation(); const tg = e.target; setTimeout(() => { if (!tg.isConnected) return; pass = true; try { tg.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); } finally { pass = false; } }, w);
  }, true);
})();
/* ---------- Animation d’entrée (voir intro.js) ---------- */
(function intro() {
  // joue à chaque ouverture de l'app (sur iPhone, la session peut survivre entre deux ouvertures)
  if (window.__introDone) return; window.__introDone = 1; let no = 0; try { no = sessionStorage.getItem('noIntro'); sessionStorage.removeItem('noIntro'); } catch (e) { } if (!no) playIntro(introSel());
})();
function playIntro(kind) {
  if (kind === 'non' || !window.INTRO) return;
  INTRO.play('tapis', EMB);
}
if (!ST.welcomed) welcome(); newsAuto();
}
