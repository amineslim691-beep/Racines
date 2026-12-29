/* Racines — cœur : utilitaires, langues, état, audio, révision espacée */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const DAY = 864e5, IV = [0, 1, 2, 4, 8, 16, 35];
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayOff = n => { const d = new Date(); d.setDate(d.getDate() + n); return today(d); };
const ORDER = ['kab', 'souf', 'msa', 'qur'];
const MSAF = l => l === 'msa' || l === 'qur';

/* ---------- Écriture kabyle : simplifiée + aide de prononciation ---------- */
const KMAP = [['čč', 'tch'], ['č', 'tch'], ['Č', 'Tch'], ['cc', 'ch'], ['c', 'ch'], ['C', 'Ch'], ['ǧ', 'dj'], ['ɣɣ', 'gh'], ['ɣ', 'gh'], ['Ɣ', 'Gh'], ['ɛɛ', '3'], ['ɛ', '3'], ['Ɛ', '3'], ['xx', 'kh'], ['x', 'kh'], ['ḥ', 'h'], ['Ḥ', 'H'], ['ḍ', 'd'], ['Ḍ', 'D'], ['ṭ', 't'], ['Ṭ', 'T'], ['ẓ', 'z'], ['Ẓ', 'Z'], ['ṣ', 's'], ['Ṣ', 'S'], ['ṛ', 'r']];
const KMM = Object.fromEntries(KMAP), KRX = new RegExp(KMAP.map(m => m[0]).join('|'), 'g');
const simp = s => String(s ?? '').normalize('NFC').replace(KRX, m => KMM[m]);
const SP = { 'ḍ': 'Dh', 'ṭ': 'T', 'ẓ': 'Z', 'ṣ': 'S', 'ṛ': 'R', 'ɣ': 'gh', 'ɛ': '3', 'ḥ': 'H', 'x': 'kh', 'c': 'ch', 'č': 'tch', 'ǧ': 'dj', 'u': 'ou' }, EMD = { 'ḍ': 'DD', 'ṭ': 'TT', 'ẓ': 'ZZ', 'ṣ': 'SS', 'ṛ': 'RR' };
const NOSP = new Set(['baba', 'setta', 'latay']);
const pron = s => String(s ?? '').normalize('NFC').toLowerCase().replace(/[^\s\-.,!?…/«»]+/g, w => {
  if (NOSP.has(w) || /^l[^aeiou]|^le/.test(w)) return [...w].map(c => SP[c] || c).join('');
  let o = ''; const a = [...w];
  for (let i = 0; i < a.length; i++) {
    const c = a[i], n = a[i + 1], p = a[i - 1];
    if (c === n) { o += c === 't' ? 'ts' : c === 'z' ? 'dz' : EMD[c] || SP[c] || c + c; i++; continue; }
    if (c === 't') o += (p === 'n' || p === 'l') ? 't' : 'th';
    else if (c === 'd') o += (p === 'n' || p === 'l') ? 'd' : 'dh';
    else if (c === 'b') o += (i === 0 || p === 'm') ? 'b' : 'v';
    else o += SP[c] || c;
  }
  return o;
});
const noHarakat = s => String(s ?? '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');

/* ---------- Normalisation pour vérifier les réponses écrites ---------- */
const norm = s => simp(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')
  .replace(/[’'`´ʿʾ.,;:!?¿؟،«»…"()\-\s]/g, '');
function lev(a, b) {
  if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return m || n;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
function checkTyped(input, answers) {
  const x = norm(input); if (!x) return { ok: false };
  // « a / b » : chaque variante est une bonne réponse ; la tolérance dépend de la longueur du mot visé
  let near = false;
  for (const a of answers.flatMap(a => /\//.test(a) ? [a, ...a.split('/')] : [a])) {
    const y = norm(a); if (!y) continue; const d = lev(x, y); if (d === 0) return { ok: true, exact: true };
    if (d <= (y.length >= 12 ? 2 : y.length >= 5 ? 1 : 0)) near = true;
  }
  return near ? { ok: true, exact: false } : { ok: false };
}

/* ---------- État ---------- */
const KEY = 'racines-v1';
const blankLang = () => ({ done: {}, srs: {}, games: {}, dlg: {}, mine: [], set: {}, lvlMax: 1, lvlView: 1 });
const LVL = ['', 'Survie', 'Quotidien', 'Conversation'];
let ST = { lang: 'kab', goal: 30, sfx: true, xp: {}, streak: { last: '', n: 0, best: 0 }, badges: {}, per: { kab: blankLang(), souf: blankLang(), msa: blankLang(), qur: blankLang() }, welcomed: false };
try {
  const r = localStorage.getItem(KEY);
  if (r) { const o = JSON.parse(r); ST = Object.assign(ST, o); for (const k of ORDER) ST.per[k] = Object.assign(blankLang(), ST.per[k] || {}); }
  else {
    const old = localStorage.getItem('taqbaylit-v1');
    if (old) { const o = JSON.parse(old); (o.mine || []).forEach(m => ST.per.kab.mine.push({ id: m.id, t: m.kab, f: m.fr, n: m.nt || '' })); }
  }
} catch (e) { try { localStorage.setItem(KEY + '-abime', localStorage.getItem(KEY) || ''); } catch (x) { } }
/* Sauvegarde : tout de suite dans le navigateur, avec une deuxième copie (IndexedDB) reprise si la première disparaît */
let saveT = 0, mirT = 0;
const FRESH = !(() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })();
const saveNow = () => { clearTimeout(saveT); saveT = 0; try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } };
const save = () => { clearTimeout(saveT); saveT = setTimeout(saveNow, 120); if (!mirT) mirT = setTimeout(() => { mirT = 0; mirror(); }, 3000); };
function mirDB() { return new Promise((res, rej) => { const r = indexedDB.open('racines-copie', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function mirror() { try { const d = await mirDB(), t = d.transaction('k', 'readwrite'); t.objectStore('k').put(JSON.stringify(ST), 'st'); t.oncomplete = () => d.close(); } catch (e) { } }
async function mirrorRead() { try { const d = await mirDB(); return await new Promise(res => { const q = d.transaction('k').objectStore('k').get('st'); q.onsuccess = () => { res(q.result || null); d.close(); }; q.onerror = () => res(null); }); } catch (e) { return null; } }
function restoreST(o) { if (!o || !o.per) throw new Error('format'); ST = Object.assign(ST, o); for (const k of ORDER) ST.per[k] = Object.assign(blankLang(), ST.per[k] || {}); if (!ORDER.includes(ST.lang)) ST.lang = 'kab'; }
if (typeof window !== 'undefined' && window.addEventListener) {
  // l'appli peut être fermée d'un geste : on enregistre avant de disparaître
  window.addEventListener('pagehide', () => { if (saveT) saveNow(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && saveT) { saveNow(); mirror(); } });
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { }); } catch (e) { }
}
const P = (lang = ST.lang) => ST.per[lang];
const SET = (lang = ST.lang) => Object.assign({ std: false, pron: true, ar: true, tr: true, harakat: true }, P(lang).set);

/* ---------- Langues : préparation des items ---------- */
const DB = {};
function prepLang(id) {
  const L = LANGS[id];
  const mk = (arr, u, i) => {
    let it;
    if (id === 'kab') it = { t: arr[0], f: arr[1], n: arr[2] || '' };
    else if (id === 'souf') it = { t: arr[0], ar: arr[1], f: arr[2], n: arr[3] || '' };
    else it = { t: arr[0], tr: arr[1], f: arr[2], n: arr[3] || '' };
    it.id = u.id + ':' + i; it.u = u.id; it.lang = id; it.letter = u.kind === 'letters'; it.lvl = u.lvl || 1;
    it.sent = !it.letter && mainTok(it).length >= 2;
    return it;
  };
  const units = L.units.map(u => ({ ...u, items: u.items.map((a, i) => mk(a, u, i)) }));
  const items = units.flatMap(u => u.items);
  DB[id] = { L, units, items, byId: Object.fromEntries(items.map(i => [i.id, i])) };
}
function mineItems(id) {
  return P(id).mine.map(m => ({ id: m.id, t: m.t, ar: id === 'souf' ? m.s || '' : undefined, tr: MSAF(id) ? m.s || '' : undefined, f: m.f, n: m.n || '', u: 'mine', lang: id, letter: false, sent: String(m.t).trim().split(/\s+/).length >= 2 }));
}
function allItems(id = ST.lang) { return DB[id].items.concat(mineItems(id)); }
function itemById(id, lang = ST.lang) { return DB[lang].byId[id] || mineItems(lang).find(m => m.id === id); }

/* Texte principal, secondaire, tokens, réponses acceptées */
function mainText(it) {
  const s = SET(it.lang);
  if (it.lang === 'kab') return s.std ? it.t : simp(it.t);
  if (MSAF(it.lang)) return s.harakat ? it.t : noHarakat(it.t);
  return it.t;
}
function subText(it) {
  const s = SET(it.lang);
  if (it.lang === 'kab') return s.pron ? pron(it.t) : '';
  if (it.lang === 'souf') return s.ar ? (it.ar || '') : '';
  return s.tr ? (it.tr || '') : '';
}
function mainTok(it) {
  const raw = String(it.lang === 'kab' ? (SET('kab').std ? it.t : simp(it.t)) : MSAF(it.lang) ? mainText(it) : it.t).trim().split(/\s+/).filter(Boolean), out = [];
  for (const w of raw) { if (!/[\p{L}\p{N}]/u.test(w) && out.length) out[out.length - 1] += ' ' + w; else out.push(w); }
  return out;
}
function answers(it) { return [it.t, it.lang === 'kab' ? simp(it.t) : '', it.ar || '', it.tr || ''].filter(Boolean); }
const isAr = it => MSAF(it.lang);
function M(it, cls = '') {
  const ar = isAr(it);
  return `<span class="tm ${ar ? 'ar' : /[a-z]\d|\d[a-z]|[^\u0000-\u00ff\u2010-\u2026]/i.test(mainText(it)) ? 'fx' : ''} ${cls}" ${ar ? 'dir="rtl" lang="ar"' : it.lang === 'kab' ? 'lang="kab"' : ''}>${esc(mainText(it))}</span>`;
}
function Sx(it, cls = '') {
  const s = subText(it); if (!s) return '';
  const ar = it.lang === 'souf';
  return `<span class="ts ${ar ? 'ar' : ''} ${cls}" ${ar ? 'dir="rtl" lang="ar"' : ''}>${it.lang === 'kab' ? 'se dit ' : ''}${esc(s)}</span>`;
}
/* Mise en forme des {{mots}} dans les astuces */
function fmtTip(html, lang) {
  return String(html).replace(/\{\{(.+?)\}\}/g, (_, w) => {
    if (lang === 'kab') { const s = SET('kab'); return `<b class="kw">${esc(s.std ? w : simp(w))}</b>`; }
    return `<b class="kw">${esc(w)}</b>`;
  });
}

/* ---------- Audio : enregistrements perso (IndexedDB) + voix de synthèse ---------- */
let ADB = null; const AU = {};
function audioInit(cb) {
  try {
    const r = indexedDB.open('racines-audio', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('a');
    r.onsuccess = () => {
      ADB = r.result;
      const c = ADB.transaction('a').objectStore('a').openCursor();
      c.onsuccess = () => { const k = c.result; if (k) { AU[k.key] = URL.createObjectURL(k.value); k.continue(); } else cb && cb(); };
    };
  } catch (e) { }
}
function audioPut(key, blob, cb) {
  try {
    const t = ADB.transaction('a', 'readwrite'); t.objectStore('a').put(blob, key);
    t.oncomplete = () => { if (AU[key]) URL.revokeObjectURL(AU[key]); AU[key] = URL.createObjectURL(blob); cb && cb(); };
  } catch (e) { }
}
/* sauvegarde complète : la progression et tous les enregistrements de voix */
const audioAll = () => new Promise(res => { const o = []; if (!ADB) return res(o); try { const c = ADB.transaction('a').objectStore('a').openCursor(); c.onsuccess = () => { const k = c.result; if (k) { o.push([k.key, k.value]); k.continue(); } else res(o); }; c.onerror = () => res(null); } catch (e) { res(null); } });
const b64 = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
async function fullBackup() { const all = await audioAll(); if (!all) throw new Error('voix'); const v = {}; for (const [k, b] of all) v[k] = [b.type || 'audio/mp4', await b64(b)]; return { json: JSON.stringify(Object.assign({}, ST, { _voix: v })), n: all.length }; }
/* remet les voix qui manquent ; celles déjà sur ce téléphone ne sont jamais remplacées */
async function restoreVoices(v) {
  const ks = Object.keys(v || {}).filter(k => !AU[k] && Array.isArray(v[k])); if (!ks.length) return 0; if (!ADB) throw new Error('voix');
  const bl = ks.map(k => { const s = atob(v[k][1]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Blob([u], { type: v[k][0] }); });
  await new Promise((res, rej) => { const t = ADB.transaction('a', 'readwrite'), s = t.objectStore('a'); ks.forEach((k, i) => s.put(bl[i], k)); t.oncomplete = res; t.onerror = t.onabort = () => rej(t.error || new Error('voix')); });
  ks.forEach((k, i) => { AU[k] = URL.createObjectURL(bl[i]); }); return ks.length;
}
const akey = it => it.lang + '|' + it.id;
let VOICE = null;
const HAS_TTS = typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
function findVoice() {
  if (!HAS_TTS) return;
  try { const v = speechSynthesis.getVoices(); VOICE = v.find(x => /^ar(-|_)SA/i.test(x.lang)) || v.find(x => /^ar/i.test(x.lang)) || null; } catch (e) { }
}
if (HAS_TTS) { findVoice(); try { speechSynthesis.onvoiceschanged = findVoice; } catch (e) { } }
function ttsText(it) { return MSAF(it.lang) ? it.t : it.lang === 'souf' ? it.ar : ''; }
const knorm = s => String(s).normalize('NFC').toLowerCase().replace(/ε/g, 'ɛ').replace(/ţ/g, 'tt').replace(/[’'`]/g, '').replace(/[.,!?;:«»"…()\u00a0]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
/* Voix réelles de locuteurs kabyles (Tatoeba) */
const anorm = s => String(s).normalize('NFC').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[؟?!.,،؛:«»"'()\-…]/g, ' ').replace(/\s+/g, ' ').trim();
function arKey(it) { return anorm(it.lang === 'souf' ? it.ar || '' : it.t || ''); }
/* voix de synthèse arabe fournie avec l'appli : ne dépend plus de la voix du téléphone */
const ttKey = it => it.lang + '|' + (it.letter ? 'L|' : '') + String(ttsText(it) || '').normalize('NFC').replace(/[.!…\u0640]/g, ' ').replace(/\s+/g, ' ').trim();
function natAudio(it) {
  if (!it) return null;
  if (it.lang === 'qur' && window.QAUDIO && QAUDIO.lex[it.t]) { const q = QAUDIO.lex[it.t]; return { f: q.f, rec: true, form: q.form, ref: q.ref }; }
  if (it.lang !== 'kab') { const A = (window.ARAUDIO || {})[it.lang === 'qur' ? 'msa' : it.lang], r = !it.letter && A && A[arKey(it)]; if (r) return r; const f = it.lang !== 'qur' && (window.ARTTS || {})[ttKey(it)]; return f ? { f: 'audio/ar/tts/' + f + '.mp3', tts: true } : null; }
  if (it.au) return it.au;
  const A = window.KABAUDIO; if (!A) return null;
  if (it._na !== undefined) return it._na;
  let r = null; for (const v of String(it.t || '').split(' / ')) { const a = A[knorm(v)]; if (a) { r = a; break; } }
  if (!r && window.KABTTS) for (const v of String(it.t || '').split(' / ')) { const f = KABTTS[knorm(v)]; if (f) { r = { f, tts: true }; break; } }
  try { it._na = r; } catch (e) { } return r;
}
function audioSrc(it) { return AU[akey(it)] || (natAudio(it) ? natAudio(it).f : null); }
function voiceCredit(it) { const a = !AU[akey(it)] && natAudio(it); if (a && a.rec) return `Récitation : ${a.form} (sourate ${a.ref}) · quran.com`; if (a && a.tts) return it.lang === 'kab' ? 'Voix de synthèse (Meta MMS) : prononciation approximative' : 'Voix de synthèse : prononciation approximative'; return a ? `Voix : ${a.u} · ${a.src || 'Tatoeba'} · ${a.lic}` : ''; }
function ctxAudio(it) {
  if (!it || AU[akey(it)] || (natAudio(it) && !natAudio(it).tts)) return null;
  if (it.lang !== 'kab') { if (it.letter) return null; const A = (window.ARCTX || {})[it.lang === 'qur' ? 'msa' : it.lang]; return A ? A[arKey(it)] || null : null; }
  if (!window.KABCTX) return null;
  for (const v of String(it.t || '').split(' / ')) { const a = KABCTX[knorm(v)]; if (a) return a; }
  return null;
}
function hearCtx(a) { try { if (HAS_TTS && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); curAudio = mkAudio(a.f); curAudio.play().catch(() => { }); } catch (e) { } }
function canHear(it) { return !!audioSrc(it) || (HAS_TTS && !!LANGS[it.lang].tts && !!ttsText(it)); }
function canListen(it) { return !!audioSrc(it) || (HAS_TTS && !!LANGS[it.lang].tts && !!ttsText(it)); }
let curAudio = null, PLAYER = null;
/* Son solide : sort même quand l'iPhone est en silencieux (si le système le permet), et si la lecture directe échoue ou traîne,
   le fichier est chargé en entier puis relancé. En dernier recours, un message dit pourquoi. */
let MICS = [];
function audioMode(t) { try { if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch (e) { } }
if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) try { const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async c => { audioMode('play-and-record'); const s = await g(c); MICS.push(s); return s; }; } catch (e) { }
const micLive = () => { MICS = MICS.filter(s => s.getTracks().some(t => t.readyState === 'live')); return MICS.length > 0; };
function solidPlayer(a) {
  const native = a.play.bind(a), blobs = new Map(); let turn = 0; const hush = a.pause.bind(a); a.pause = () => { turn++; hush(); }; a.preload = 'auto'; a.setAttribute('playsinline', '');
  a.play = () => { const my = ++turn, src = a._want || a.src, mine = () => my === turn && (a._want || a.src) === src; if (!micLive()) audioMode('playback'); const own = !/^(https?:|blob:|data:)/.test(src);
    return new Promise((res, rej) => {
      let done = false, tried = !own; const ok = () => { if (!done) { done = true; clear(); res(); } }, ko = e => { if (!done) { done = true; clear(); rej(e); } };
      const clear = () => { clearTimeout(w); a.removeEventListener('playing', ok); a.removeEventListener('error', bad); };
      const again = async why => { if (done) return; if (!mine()) { ko(new DOMException('remplacé', 'AbortError')); return; } if (tried) { if (why === 'lent') return; ko(why); if (own && typeof soundFail === 'function') soundFail(why); return; } tried = true;
        try { let u = blobs.get(src); if (!u) { const f = await fetch(src); if (!f.ok) throw new Error('fichier ' + f.status); const b = await f.blob(); u = URL.createObjectURL(new Blob([b], { type: /\.wav$/.test(src) ? 'audio/wav' : 'audio/mpeg' })); if (blobs.size > 30) { const [k, v] = blobs.entries().next().value; URL.revokeObjectURL(v); blobs.delete(k); } blobs.set(src, u); }
          if (done || !mine()) { ko(new DOMException('remplacé', 'AbortError')); return; } const rt = a.playbackRate; a.src = u; a.playbackRate = rt; await native(); ok(); } catch (e) { if (e && e.name === 'AbortError' && !mine()) { ko(e); return; } again(e); } };
      const bad = () => again(a.error || new Error('lecture')), w = setTimeout(() => { if (!done && !a.paused && a.readyState < 3) again('lent'); }, 900);
      a.addEventListener('playing', ok); if (own) a.addEventListener('error', bad);
      native().then(ok, e => { if (e && e.name === 'AbortError') { if (!tried && mine() && !a.paused) return; if (!mine() || a.paused) ko(e); return; } again(e); });
    }); };
  return a;
}
/* Un seul lecteur réutilisé : l'iPhone n'autorise l'enchaînement automatique (verset après verset) que sur un lecteur déjà lancé par un toucher */
function mkAudio(src) {
  const a = PLAYER || (PLAYER = solidPlayer(new Audio())); a.onended = a.onloadedmetadata = a.onerror = null; try { a.pause(); } catch (e) { }
  a._want = src; a.src = src; a.playbackRate = 1;
  a.onerror = () => { if (/^https?:/.test(src) && typeof toastAudio === 'function') toastAudio(); };
  return a;
}
function hear(it, slow) {
  try {
    if (curAudio) { curAudio.pause(); curAudio = null; }
    if (audioSrc(it)) { curAudio = mkAudio(audioSrc(it)); curAudio.playbackRate = slow ? 0.7 : 1; curAudio.play().catch(() => { }); return true; }
    if (HAS_TTS && LANGS[it.lang].tts && ttsText(it)) {
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); if (!micLive()) audioMode('playback');
      const u = window.__utt = new SpeechSynthesisUtterance(ttsText(it).replace(/…/g, ' '));   // gardé en mémoire : sinon l'iPhone peut couper la voix
      u.lang = VOICE ? VOICE.lang : 'ar-SA'; if (VOICE) u.voice = VOICE; u.rate = slow ? 0.55 : 0.85;
      let st = false; u.onstart = () => { st = true; }; u.onend = u.onerror = () => { st = true; document.dispatchEvent(new Event('sonfini')); };
      setTimeout(() => { if (!st && window.__utt === u && !speechSynthesis.speaking) { document.dispatchEvent(new Event('sonfini')); if (typeof soundFail === 'function') soundFail('voix'); } }, 2500);
      speechSynthesis.resume(); speechSynthesis.speak(u); return true;
    }
  } catch (e) { }
  return false;
}

/* ---------- Effets sonores ---------- */
let AC = null;
function sfx(kind) {
  if (!ST.sfx) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const seq = { ok: [[660, 0], [990, .09]], ko: [[220, 0], [180, .1]], win: [[523, 0], [659, .1], [784, .2], [1047, .3]], tap: [[880, 0]] }[kind] || [];
    seq.forEach(([f, t]) => {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = kind === 'ko' ? 'triangle' : 'sine'; o.frequency.value = f;
      const s = AC.currentTime + t; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(kind === 'tap' ? .05 : .16, s + .015); g.gain.exponentialRampToValueAtTime(0.0001, s + (kind === 'win' ? .35 : .22));
      o.connect(g).connect(AC.destination); o.start(s); o.stop(s + .4);
    });
  } catch (e) { }
}

/* ---------- XP, série, révision espacée ---------- */
function addXP(n) {
  if (n <= 0) return;
  const d = today(); ST.xp[d] = (ST.xp[d] || 0) + n;
  const s = ST.streak;
  if (s.last !== d) { s.n = (s.last === dayOff(-1) || streakAlive()) ? s.n + 1 : 1; s.last = d; s.best = Math.max(s.best || 0, s.n); }
  save();
}
const xpToday = () => ST.xp[today()] || 0;
const xpTotal = () => Object.values(ST.xp).reduce((a, b) => a + b, 0);
/* Mode vacances : les jours gelés ne cassent pas la série */
function frozen(d) { const f = ST.freeze; return !!(f && f.from <= d && d <= f.to); }
function streakAlive() { const s = ST.streak; if (!s.last) return false; for (let k = -1; k > -400; k--) { const d = dayOff(k); if (d <= s.last) return true; if (!frozen(d)) return false; } return false; }
function streakNow() { const s = ST.streak; return (s.last === today() || s.last === dayOff(-1) || streakAlive()) ? s.n : 0; }
function srsGet(it) { return P(it.lang).srs[it.id]; }
/* Révisions espacées : algorithme FSRS (Free Spaced Repetition Scheduler, celui d'Anki), rétention visée 90 % */
const FW = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const FDEC = -0.5, FFAC = 19 / 81, FRET = 0.9;
const fClampD = d => Math.min(10, Math.max(1, d));
const fD0 = g => fClampD(FW[4] - (g - 3) * FW[5]);
const fR = (t, s) => Math.pow(1 + FFAC * t / s, FDEC);
const fIvl = s => Math.max(1, Math.round(s / FFAC * (Math.pow(FRET, 1 / FDEC) - 1)));
const fLevel = s => s < 1.5 ? 1 : s < 4 ? 2 : s < 10 ? 3 : s < 25 ? 4 : s < 70 ? 5 : 6;
function fsrsFix(e) { if (e.s == null) { const iv = IV[e.b || 1] || 1; e.s = Math.max(0.5, iv); e.d = 5; e.last = (e.due || Date.now()) - iv * DAY; } return e; }
function fsrsReview(e, g) {
  fsrsFix(e); const now = Date.now(), t = Math.max(0, (now - (e.last || now)) / DAY), R = fR(t, e.s);
  if (g === 1) { e.s = Math.max(0.1, Math.min(e.s, FW[11] * Math.pow(e.d, -FW[12]) * (Math.pow(e.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - R)))); }
  else { const hard = g === 2 ? FW[15] : 1, easy = g === 4 ? FW[16] : 1; e.s = e.s * (1 + Math.exp(FW[8]) * (11 - e.d) * Math.pow(e.s, -FW[9]) * (Math.exp(FW[10] * (1 - R)) - 1) * hard * easy); }
  e.d = fClampD(FW[7] * fD0(3) + (1 - FW[7]) * (e.d - FW[6] * (g - 3)));
  e.last = now; e.b = fLevel(e.s);
  e.due = g === 1 ? now + 10 * 6e4 : now + fIvl(e.s) * DAY;
}
function srsLearn(it) { const r = P(it.lang).srs; if (!r[it.id]) r[it.id] = { b: 1, s: FW[2], d: fD0(3), last: Date.now(), due: Date.now() + DAY, ok: 0, ko: 0 }; }
function srsAnswer(it, ok, strong) {
  const r = P(it.lang).srs; const e = r[it.id] || (r[it.id] = { b: 0, s: FW[2], d: fD0(3), last: Date.now(), due: 0, ok: 0, ko: 0 });
  fsrsFix(e);
  if (ok) { e.ok++; if (strong && e.due <= Date.now() + DAY / 2) fsrsReview(e, 3); else if (!e.b) e.b = 1; }
  else { e.ko++; fsrsReview(e, 1); }
  logDay(ok ? 1 : 0);
  save();
}
/* Journal d'activité (carte de régularité) */
function logDay(n) { const k = today(); ST.days = ST.days || {}; ST.days[k] = (ST.days[k] || 0) + 1; }
function learned(lang = ST.lang) { return allItems(lang).filter(it => P(lang).srs[it.id]); }
function dueItems(lang = ST.lang) { const now = Date.now(); return learned(lang).filter(it => P(lang).srs[it.id].due <= now); }
function mastered(lang = ST.lang) { return learned(lang).filter(it => P(lang).srs[it.id].b >= 4).length; }

/* ---------- Badges ---------- */
const BADGES = [
  ['first', 'Premier pas', 'Finir une première leçon'], ['perfect', 'Sans faute', 'Une leçon sans aucune erreur'],
  ['combo10', 'En feu', '10 bonnes réponses d’affilée'], ['streak3', 'Trois jours', '3 jours de suite'],
  ['streak7', 'Une semaine', '7 jours de suite'], ['streak30', 'Un mois', '30 jours de suite'],
  ['w50', '50 mots', '50 mots et phrases appris'], ['w150', '150 mots', '150 mots et phrases appris'],
  ['w300', '300 mots', '300 mots et phrases appris'], ['tri', 'Trilingue', 'Une leçon dans chaque langue'],
  ['dialog', 'Bavard', 'Finir une première situation'], ['eclair', 'Éclair', '20 points au jeu Éclair'],
  ['alpha', 'Calligraphe', 'Finir les 4 unités de lettres arabes'], ['night', 'Oiseau de nuit', 'Apprendre après 22 h'],
  ['story', 'Conteur', 'Comprendre une première histoire'], ['gram', 'Grammairien', 'Finir 3 ateliers de grammaire'], ['plume', 'Plume', 'Tracer 10 lettres arabes']
];
function unlock(id) { if (ST.badges[id]) return null; ST.badges[id] = today(); save(); return BADGES.find(b => b[0] === id); }
function checkBadges(ctx = {}) {
  const got = [];
  const u = id => { const b = unlock(id); if (b) got.push(b); };
  const anyDone = l => Object.keys(P(l).done).length > 0;
  if (ORDER.some(anyDone)) u('first');
  if (ctx.perfect) u('perfect');
  if ((ctx.combo || 0) >= 10) u('combo10');
  const s = streakNow(); if (s >= 3) u('streak3'); if (s >= 7) u('streak7'); if (s >= 30) u('streak30');
  const w = ORDER.reduce((a, l) => a + learned(l).length, 0); if (w >= 50) u('w50'); if (w >= 150) u('w150'); if (w >= 300) u('w300');
  if (['kab', 'souf', 'msa'].every(anyDone)) u('tri');
  if (ORDER.some(l => Object.keys(P(l).dlg).length)) u('dialog');
  if ((P('kab').games.eclair || 0) >= 20 || (P('souf').games.eclair || 0) >= 20 || (P('msa').games.eclair || 0) >= 20) u('eclair');
  const letterUnits = DB.msa.units.filter(x => x.kind === 'letters');
  if (letterUnits.every(un => lessonsOf(un).every((_, i) => P('msa').done[un.id + ':' + i]))) u('alpha');
  if (ctx.lesson && new Date().getHours() >= 22) u('night');
  if (ctx.story) u('story'); if ((ST.gramN || 0) >= 3) u('gram'); if ((ST.traced || 0) >= 10) u('plume');
  return got;
}

/* ---------- Découpage des unités en leçons ---------- */
function lessonsOf(u) {
  const n = u.items.length, k = Math.max(1, Math.round(n / 5)), out = [];
  for (let i = 0; i < k; i++) out.push(u.items.slice(Math.round(i * n / k), Math.round((i + 1) * n / k)));
  return out;
}
function unitProgress(lang, u) {
  const ls = lessonsOf(u); const d = ls.filter((_, i) => P(lang).done[u.id + ':' + i]).length;
  return { n: ls.length, d, crown: !!P(lang).done[u.id + ':defi'] };
}
function nextLesson(lang = ST.lang, lv) {
  const p = P(lang), max = p.lvlMax || 1; lv = Math.min(lv || p.lvlView || 1, max);
  const scan = f => { for (const u of DB[lang].units) { if (!f(u.lvl || 1)) continue; const ls = lessonsOf(u); for (let i = 0; i < ls.length; i++) if (!p.done[u.id + ':' + i]) return { u, i }; } return null; };
  return scan(l => l === lv) || scan(l => l <= max);
}
function levelPct(lang, lv) {
  let n = 0, d = 0;
  DB[lang].units.filter(u => (u.lvl || 1) === lv).forEach(u => lessonsOf(u).forEach((_, i) => { n++; if (P(lang).done[u.id + ':' + i]) d++; }));
  return n ? d / n : 0;
}
function checkUnlock(lang = ST.lang) {
  const p = P(lang); p.lvlMax = p.lvlMax || 1;
  if (p.lvlMax < 3 && levelPct(lang, p.lvlMax) >= 0.7) { p.lvlMax++; save(); return p.lvlMax; }
  return 0;
}
const CTX = {};
function ctxOf(it) {
  if (!it || it.sent || it.letter || it.pseudo) return [];
  const k = it.lang + '|' + it.id; if (CTX[k]) return CTX[k];
  const raw = String(it.t).split(/[\s\/]/)[0], w = norm(raw); if (w.length < 2) return (CTX[k] = []);
  const amb = allItems(it.lang).filter(x => !x.sent && x.id !== it.id && norm(String(x.t).split(/[\s\/]/)[0]) === w).length > 0;
  const exact = t => String(t).replace(/[.,!?؟،«»…]/g, '').replace(/\u064Bا$/, '').replace(/[\u064B-\u064D\u0651]+$/, '');
  const out = [];
  for (const x of allItems(it.lang)) {
    if (!x.sent || x.id === it.id) continue;
    const rt = String(x.t).split(/[\s\-]+/);
    const hit = (amb || MSAF(it.lang)) ? rt.some(t => exact(t) === exact(raw)) : rt.map(norm).some(t => t === w || t === 'ال' + w);
    if (hit) { out.push(x); if (out.length >= 2) break; }
  }
  return (CTX[k] = out);
}
