/* Racines — mise à jour au lancement : cherche, installe, montre la progression, puis relance l'appli */
(function () {
  if (!('serviceWorker' in navigator)) return;
  const N = navigator.serviceWorker, had = !!N.controller, t0 = performance.now(); let el = null, busy = false, hideT = 0, ended = false;
  const intro = () => !!document.getElementById('intro'), ver = () => (window.RACINES && RACINES.version) || '';
  const free = () => !window.RACINES || (!RACINES.SES && document.getElementById('sheet').hidden);
  const calm = fn => { const f = () => intro() ? setTimeout(f, 250) : fn(); f(); };   // jamais par-dessus l'animation d'entrée
  function bar(txt, pc) {
    if (ended) return; clearTimeout(hideT);
    if (!el) { if (intro()) return; el = document.createElement('div'); el.id = 'maj'; el.setAttribute('role', 'status'); el.innerHTML = '<p><span></span><span></span></p><div class="mb"><i></i></div>'; document.body.appendChild(el); void el.offsetWidth; }
    const s = el.querySelectorAll('span'); s[0].textContent = txt; s[1].textContent = pc == null ? '' : Math.round(pc) + ' %'; el.querySelector('i').style.width = Math.max(4, pc == null ? 12 : pc) + '%';
  }
  function hide(ms) { clearTimeout(hideT); hideT = setTimeout(() => { ended = true; if (el) { const x = el; el = null; x.classList.add('out'); setTimeout(() => x.remove(), 380); } }, ms); }
  const status = () => new Promise(r => { if (!N.controller) return r(null); const c = new MessageChannel(), t = setTimeout(() => r(null), 2500); c.port1.onmessage = e => { clearTimeout(t); r(e.data); }; N.controller.postMessage({ t: 'status' }, [c.port2]); });
  const fill = () => { const k = navigator.connection; if (N.controller && !(k && k.saveData)) N.controller.postMessage({ t: 'fill' }); };
  /* messages envoyés par le service worker pendant l'installation */
  let last = 0;
  N.addEventListener('message', e => { const d = e.data || {}; if (d.t !== 'prog') return; busy = true; last = d.b ? d.a / d.b * 100 : 0; bar(had ? 'Mise à jour en cours' : 'Préparation du mode hors connexion', last); });
  async function check() {
    bar('Recherche d’une mise à jour', 12); let r = null, off = false;
    try { r = await N.register('sw.js', { updateViaCache: 'none' }); await r.update(); } catch (e) { off = true; }
    if (r && (r.installing || (r.waiting && had))) { busy = true; bar(had ? 'Mise à jour en cours' : 'Préparation du mode hors connexion', last); const w = r.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'redundant') { busy = false; bar('Mise à jour reportée : connexion instable', 0); hide(3000); } if (w.state === 'activated' && !had) { bar('Racines est prête hors connexion', 100); hide(1800); } }); return; }
    if (busy) return;
    if (off) { bar(navigator.onLine === false ? 'Hors connexion : tout est sur ton téléphone' : 'Racines ' + ver(), 100); hide(1600); return; }
    // rien de neuf : reste-t-il des contenus à télécharger ?
    fill(); let s = await status(), n = 0;
    while (s && s.have < s.all && n++ < 14) { bar('Téléchargement des contenus', s.have / s.all * 100); await new Promise(z => setTimeout(z, 500)); s = await status(); }
    if (s && s.have < s.all) { bar('La suite se télécharge en arrière-plan', s.have / s.all * 100); hide(1800); } else { bar(`Racines ${ver()} est à jour`, 100); hide(1500); }
  }
  addEventListener('load', () => calm(check)); if (document.readyState === 'complete') calm(check);
  setTimeout(fill, 5000); let nf = 0; const tf = setInterval(() => { if (!document.hidden) fill(); if (++nf > 40) clearInterval(tf); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(fill, 2000); });
  N.addEventListener('controllerchange', () => {
    setTimeout(fill, 4000); if (!had || window.__rl) return; window.__rl = 1; ended = false;
    const go = () => { try { sessionStorage.setItem('noIntro', '1'); } catch (e) { } location.reload(); };
    calm(() => { if (free() && performance.now() - t0 < 90000) { bar('Mise à jour installée', 100); setTimeout(go, 700); } else { bar('Nouvelle version prête : touche ici', 100); if (el) { el.style.cssText = 'cursor:pointer'; el.onclick = go; } hide(9000); } });
  });
})();
