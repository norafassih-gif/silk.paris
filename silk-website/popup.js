(function () {
  var d = document, box = d.getElementById('nye');
  if (!box) return;
  /* visible jusqu'au 31 décembre 2026 inclus, une fois par visite */
  if (new Date() >= new Date('2027-01-01T00:00:00+01:00')) { box.parentNode.removeChild(box); return; }
  var seen = false;
  try { seen = sessionStorage.getItem('silkNye') === '1'; } catch (e) {}
  if (seen) { box.parentNode.removeChild(box); return; }
  var shown = false, last = null;
  function open() {
    if (shown) return; shown = true;
    last = d.activeElement;
    box.classList.add('show');
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('in'); }); });
    var x = box.querySelector('.nye-x'); if (x) x.focus();
    try { sessionStorage.setItem('silkNye', '1'); } catch (e) {}
  }
  function close() {
    box.classList.remove('in');
    setTimeout(function () { box.classList.remove('show'); if (last && last.focus) last.focus(); }, 450);
    d.removeEventListener('keydown', onKey);
  }
  function onKey(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'Tab') {
      var f = box.querySelectorAll('a[href],button'); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }
  box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.nye-x')) close(); });
  d.addEventListener('keydown', onKey);
  /* s'ouvre une fois l'animation d'accueil terminée */
  d.addEventListener('silk-intro-done', function () { setTimeout(open, 400); });
  setTimeout(open, 9000);
})();
