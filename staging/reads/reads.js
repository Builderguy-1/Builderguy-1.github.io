/* The reading pages need no script to be read. This adds the music, and remembers which side was read. */
(function () {
  var root = document.documentElement, side = root.dataset.side === 'hot' ? 1 : 0, slot = document.querySelector('[data-music-slot]');
  try { localStorage.setItem('builderguy.world', side ? 'metal' : 'piano'); } catch (e) { /* this visit only */ }
  if (slot) {
    var credit = document.createElement('p');                   // the credit itself stands on the home page
    var mount = function (path, base) {
      return import(path).then(function (m) {
        var made = m.mountMusic(slot, { base: base, credit: credit });
        document.dispatchEvent(new CustomEvent('world', { detail: { w: side, world: side ? 'metal' : 'piano', moving: false, source: 'reads' } }));
        return made;
      });
    };
    mount('../music.js', '../').catch(function () {});
  }

  /* how far down the page: one thread along the top */
  var line = document.createElement('i'); line.className = 'read'; line.setAttribute('aria-hidden', 'true'); document.body.append(line);
  var due = false, far = function () { due = false; var max = document.documentElement.scrollHeight - innerHeight; line.style.setProperty('--read', max > 40 ? Math.min(1, Math.max(0, scrollY / max)).toFixed(4) : 0); };
  var ask = function () { if (!due) { due = true; requestAnimationFrame(far); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); far();

  /* from the list to an essay and back, the small still becomes the large one */
  var stills = [].slice.call(document.querySelectorAll('.list li a'));
  stills.forEach(function (a) { a.addEventListener('click', function () { var im = a.querySelector('img'); if (im) im.style.viewTransitionName = 'still'; }); });
  addEventListener('pagereveal', function (e) {
    if (!e.viewTransition || !stills.length) return; var from = '';
    try { from = navigation.activation.from.url; } catch (x) { from = document.referrer; }
    stills.forEach(function (a) { var im = a.querySelector('img'); if (im && from && from.split('#')[0].split('?')[0] === a.href) { im.style.viewTransitionName = 'still'; e.viewTransition.finished.then(function () { im.style.viewTransitionName = ''; }, function () {}); } });
  });
  addEventListener('pageshow', function () { stills.forEach(function (a) { var im = a.querySelector('img'); if (im) im.style.viewTransitionName = ''; }); root.classList.remove('leaving'); });

  /* where the browser cannot carry one page into the next: go dark first, never white */
  if (!('CSSViewTransitionRule' in window)) {
    root.classList.add('no-vt');
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target || a.origin !== location.origin || (a.pathname === location.pathname && a.hash)) return;
      e.preventDefault(); root.classList.add('leaving'); setTimeout(function () { location.href = a.href; }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 190);
    });
  }
})();
