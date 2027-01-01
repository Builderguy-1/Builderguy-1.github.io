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
})();
