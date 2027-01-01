/* Which room this screen gets. PC and tablet: the live one (hero.js). A phone: still pictures in the page, and the music by itself (music.js),
   so nothing is drawn while a thumb scrolls and nothing can cut into the sound. */
(function () {
  var root = document.documentElement, phone = matchMedia('(max-width:43.74em),(max-height:32.5em)').matches;
  function add(src) { var s = document.createElement('script'); s.type = 'module'; s.src = src; document.body.append(s); }
  /* the sound sign goes right after the menu in the keyboard's order */
  if (window.MutationObserver) { var mo = new MutationObserver(function () { var b = document.getElementById('bg-sound'), n = document.querySelector('.bar .nav'); if (b && n) { if (b.previousElementSibling !== n) n.after(b); mo.disconnect(); } }); mo.observe(document.body, { childList: true }); }
  /* PC and tablet: the room, and the movement of the words (motion.js brings motion.css); neither is ever asked for by a phone */
  if (!phone) { add('hero.js'); var m = document.createElement('script'); m.src = 'motion.js'; document.body.append(m); return; }
  root.classList.add('phone'); window.__ready = true;
  /* the living picture: a short silent loop of the same room lies over each still. Only the one on screen plays; the phone's own video chip does the work.
     Without it (low power mode, data saver, reduced motion, a file that is missing) the still stays, and nothing else changes */
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, c = navigator.connection;
  if (window.IntersectionObserver && !calm && !(c && (c.saveData || /2g/.test(c.effectiveType || '')))) {
    var see = new IntersectionObserver(function (es) { es.forEach(function (e) {
      var v = e.target.querySelector('video');
      if (!e.isIntersecting) { if (v) v.pause(); return; }
      if (!v) {
        v = document.createElement('video'); v.muted = v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.disableRemotePlayback = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.tabIndex = -1;
        v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true }); v.addEventListener('error', function () { v.remove(); });
        v.src = 'room/' + e.target.closest('.scene').id + '.mp4'; e.target.append(v);
      }
      var p = v.play(); if (p) p.catch(function () { /* the still stays */ });
    }); }, { rootMargin: '12% 0px' });
    addEventListener('load', function () { [].forEach.call(document.querySelectorAll('.shot'), function (x) { see.observe(x); }); });
  }
  import('./music.js').then(function (m) {
    m.mountMusic(document.getElementById('music-slot'), { base: './', credit: document.getElementById('music-credit') });
    /* the mix follows the screen that is being read: one calm change per screen, never one per frame */
    var W = { top: .5, torqwars: .9, notes: .1, skills: .5, contact: .5 }, now = '';
    if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var id = e.target.id; if (!e.isIntersecting || id === now) return; now = id; var w = W[id];
      try { localStorage.setItem('builderguy.world', w > .5 ? 'metal' : 'piano'); } catch (x) { /* this visit only */ }
      document.dispatchEvent(new CustomEvent('world', { detail: { w: w, seam: 1 - w, world: w > .5 ? 'metal' : 'piano', moving: true } })); }); }, { rootMargin: '-50% 0px -49% 0px' });
      [].forEach.call(document.querySelectorAll('.scene'), function (s) { io.observe(s); }); }
  }).catch(function () { /* the page is complete without it */ });
})();
