/* ==========================================================
   Carrusel de tarjetas animado (portada)
   Edita SLIDES para cambiar textos, enlaces e imágenes.
   Imágenes: img/carrusel/1.jpg … 5.jpg (1920×1080 recomendado)
   ========================================================== */
(function () {
  'use strict';
  var SLIDES = [
    { img: 'carrusel/1', kicker: 'Bienvenidos · No. 12', title: 'Formamos el futuro', short: 'Quiénes somos',
      text: 'Una institución comprometida con la formación integral de sus estudiantes, con calidad académica y valores.', link: 'paginas/nosotros.html', cta: 'Conócenos', g: ['#1747e0', '#030817'] },
    { img: 'carrusel/2', kicker: 'Especialidades', title: 'Informática y Agropecuario', short: 'Especialidades',
      text: 'Conoce nuestras especialidades y elige la que mejor va con tus intereses.', link: 'paginas/especialidades.html', cta: 'Ver especialidades', g: ['#0f2fb0', '#06104a'] },
    { img: 'carrusel/3', kicker: 'Instalaciones', title: 'Espacios para aprender', short: 'Instalaciones',
      text: 'Aulas, talleres y áreas pensadas para brindar la mejor experiencia de aprendizaje.', link: 'paginas/galeria.html', cta: 'Ver galería', g: ['#2f6bff', '#0a1a7a'] },
    { img: 'carrusel/4', kicker: 'Vida estudiantil', title: 'Una comunidad que suma', short: 'Comunidad',
      text: 'Eventos, actividades y proyectos que fortalecen el sentido de pertenencia y el trabajo en equipo.', link: 'paginas/galeria.html', cta: 'Ver actividades', g: ['#0a1a7a', '#02061c'] },
    { img: 'carrusel/5', kicker: 'Inscripciones', title: 'Tu lugar te espera', short: 'Inscríbete',
      text: 'Da el primer paso: contáctanos y te acompañamos durante todo el proceso de ingreso.', link: 'paginas/inscripciones.html', cta: 'Inscríbete', g: ['#38bdf8', '#06104a'] }
  ];
  var INTERVAL = 6500;

  var hero = document.getElementById('hero');
  if (!hero) return;
  var bg = hero.querySelector('.hero-bg');
  var text = hero.querySelector('.hero-text');
  var cardsBox = hero.querySelector('.cards');
  var bar = hero.querySelector('.progress i');
  var count = hero.querySelector('.counter');
  var n = SLIDES.length, active = 0, timer = null, busy = false, paused = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };

  // Capas de fondo + tarjetas
  var layers = SLIDES.map(function (s) {
    var d = document.createElement('div');
    d.className = 'bg-layer'; d.setAttribute('data-slot', s.img);
    d.style.setProperty('--g1', s.g[0]); d.style.setProperty('--g2', s.g[1]);
    bg.appendChild(d); return d;
  });
  var cards = SLIDES.map(function (s, i) {
    var c = document.createElement('div');
    c.className = 'card'; c.setAttribute('data-slot', s.img); c.setAttribute('role', 'button'); c.tabIndex = 0;
    c.setAttribute('aria-label', 'Ver: ' + s.title);
    c.style.setProperty('--g1', s.g[0]); c.style.setProperty('--g2', s.g[1]);
    c.innerHTML = '<div class="meta"><small>' + s.kicker.split(' · ')[0] + '</small><b>' + s.short + '</b></div>';
    c.addEventListener('click', function () { goTo(i); });
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(i); } });
    cardsBox.appendChild(c); return c;
  });
  IDI.applySlots(hero);

  function posOf(i, a) { return (i - a + n) % n; }

  function render(prev) {
    cards.forEach(function (c, i) {
      var np = posOf(i, active);
      var op = prev == null ? np : posOf(i, prev);
      var far = Math.abs(np - op) > 1;           // salta sin animar (da la vuelta al final de la fila)
      if (far) { c.classList.add('jump'); }
      c.style.setProperty('--pos', np);
      c.classList.toggle('p0', np === 0);
      if (far) { void c.offsetWidth; requestAnimationFrame(function () { c.classList.remove('jump'); }); }
    });
    layers.forEach(function (l, i) { l.classList.toggle('on', i === active); });
  }

  function writeText() {
    var s = SLIDES[active];
    text.classList.remove('in'); void text.offsetWidth;
    var words = s.title.split(' ').map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
    text.querySelector('.kicker').textContent = s.kicker;
    text.querySelector('h1').innerHTML = words;
    text.querySelector('.lead').textContent = s.text;
    var a = text.querySelector('.hero-actions .btn-primary');
    a.firstChild.nodeValue = s.cta + ' '; a.href = IDI.root + s.link;
    text.querySelector('.btn-round').href = IDI.root + s.link;
    count.firstChild.nodeValue = pad(active + 1) + ' ';
    text.classList.add('in');
  }

  function runBar() {
    bar.classList.remove('run'); void bar.offsetWidth;
    if (!paused && !reduce) { bar.style.setProperty('--dur', INTERVAL + 'ms'); bar.classList.add('run'); }
  }
  function schedule() {
    clearTimeout(timer);
    if (reduce || paused) return;
    timer = setTimeout(function () { goTo((active + 1) % n); }, INTERVAL);
  }

  function goTo(i) {
    if (busy || i === active) return;
    busy = true; var prev = active; active = i;
    render(prev); writeText(); runBar(); schedule();
    setTimeout(function () { busy = false; }, 650);
  }

  // Controles
  hero.querySelector('.next').addEventListener('click', function () { goTo((active + 1) % n); });
  hero.querySelector('.prev').addEventListener('click', function () { goTo((active - 1 + n) % n); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') goTo((active + 1) % n);
    if (e.key === 'ArrowLeft') goTo((active - 1 + n) % n);
  });
  // Pausa al pasar el cursor
  hero.addEventListener('mouseenter', function () { paused = true; clearTimeout(timer); bar.classList.remove('run'); });
  hero.addEventListener('mouseleave', function () { paused = false; runBar(); schedule(); });
  // Deslizar con el dedo
  var x0 = null;
  hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) goTo(dx < 0 ? (active + 1) % n : (active - 1 + n) % n);
  }, { passive: true });
  // Pausa si la pestaña no está visible
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) clearTimeout(timer); else { runBar(); schedule(); }
  });

  // Inicio
  cards.forEach(function (c) { c.classList.add('jump'); });
  render(null);
  requestAnimationFrame(function () { cards.forEach(function (c) { c.classList.remove('jump'); }); });
  writeText(); runBar(); schedule();
})();
