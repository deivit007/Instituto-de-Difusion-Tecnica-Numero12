/* Slider de imágenes (portada) */
(function () {
  'use strict';
  var sl = document.getElementById('slider');
  if (!sl) return;
  var track = sl.querySelector('.track'), slides = sl.querySelectorAll('.slide'), dotsBox = sl.querySelector('.dots');
  var n = slides.length, cur = 0, timer, paused = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (var i = 0; i < n; i++) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1));
    (function (k) { b.addEventListener('click', function () { go(k); }); })(i); dotsBox.appendChild(b);
  }
  function go(k) {
    cur = (k + n) % n; track.style.transform = 'translateX(' + (-100 * cur) + '%)';
    [].forEach.call(dotsBox.children, function (d, j) { d.setAttribute('aria-current', j === cur ? 'true' : 'false'); });
    auto();
  }
  function auto() { clearTimeout(timer); if (!reduce && !paused) timer = setTimeout(function () { go(cur + 1); }, 5000); }
  sl.querySelector('.s-prev').addEventListener('click', function () { go(cur - 1); });
  sl.querySelector('.s-next').addEventListener('click', function () { go(cur + 1); });
  sl.addEventListener('mouseenter', function () { paused = true; clearTimeout(timer); });
  sl.addEventListener('mouseleave', function () { paused = false; auto(); });
  var x0 = null;
  sl.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  sl.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  go(0);
})();
