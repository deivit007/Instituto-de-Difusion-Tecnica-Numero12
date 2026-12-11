/* Galería con visor ampliado (lightbox) */
(function () {
  'use strict';

  /* ----- Pestañas ----- */
  var tabs = [].slice.call(document.querySelectorAll('.tabbar [role="tab"]'));
  function sel(t, focus) {
    tabs.forEach(function (b) {
      var on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
    try { history.replaceState(null, '', '#' + t.id.replace('t-', '')); } catch (e) {}
    document.querySelectorAll('video').forEach(function (v) {
      var visible = !v.closest('.tabpanel').hidden;
      if (!visible) v.pause();
      else if (v.hasAttribute('data-auto')) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { sel(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); sel(tabs[(i + 1) % tabs.length], true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); sel(tabs[(i - 1 + tabs.length) % tabs.length], true); }
    });
  });
  var h = location.hash.replace('#', ''), start = document.getElementById('t-' + h);
  if (tabs.length) sel(start || tabs[0]);

  /* ----- Si aún no existe el archivo de video, se ve el fondo de relleno ----- */
  document.querySelectorAll('.fig video').forEach(function (v) {
    var src = v.querySelector('source');
    if (src) src.addEventListener('error', function () { v.classList.add('vacio'); });
  });
  var items = [].slice.call(document.querySelectorAll('.gallery button'));
  var lb = document.getElementById('lightbox');
  if (!items.length || !lb) return;
  var view = lb.querySelector('.slot'), legend = lb.querySelector('.legend'), cur = 0, lastFocus = null;

  function show(i) {
    cur = (i + items.length) % items.length;
    var s = items[cur].querySelector('.slot');
    view.style.setProperty('--img', s.style.getPropertyValue('--img'));
    view.style.setProperty('--g1', getComputedStyle(s).getPropertyValue('--g1'));
    view.style.setProperty('--g2', getComputedStyle(s).getPropertyValue('--g2'));
    view.setAttribute('data-slot', s.getAttribute('data-slot'));
    legend.textContent = items[cur].getAttribute('data-cap') || '';
  }
  function open(i) { lastFocus = document.activeElement; show(i); lb.classList.add('open'); lb.querySelector('.close').focus(); document.body.style.overflow = 'hidden'; }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }

  items.forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
  lb.querySelector('.close').addEventListener('click', close);
  lb.querySelector('.prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
})();
