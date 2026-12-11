/* ==========================================================
   Contacto — lámpara interactiva + formulario
   ========================================================== */
(function () {
  'use strict';

  /* >>> CAMBIA ESTOS DATOS <<<
     El formulario abre el correo del usuario con el mensaje ya redactado.
     Si luego tienen un servicio de formularios (Formspree, Netlify, etc.)
     se puede sustituir por un envío real. */
  var CONFIG = {
    correo: 'idiftec.12@correo.setab.gob.mx'
  };

  var scene = document.getElementById('escena');
  if (!scene) return;
  var lamp = document.getElementById('lampara');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Encender / apagar ----- */
  function setOn(v) {
    scene.setAttribute('data-on', v ? 'true' : 'false');
    lamp.setAttribute('aria-pressed', v ? 'true' : 'false');
    document.getElementById('hint-txt').textContent = v ? 'Toca la lámpara para apagarla' : 'Toca la lámpara para encenderla';
    if (v) startDust();
  }
  lamp.addEventListener('click', function () { setOn(scene.getAttribute('data-on') !== 'true'); });
  // Si intentan escribir con la luz apagada, se enciende sola
  var card = document.querySelector('.login-card');
  ['pointerdown', 'focusin'].forEach(function (ev) {
    card.addEventListener(ev, function () { if (scene.getAttribute('data-on') !== 'true') setOn(true); });
  });
  // Se enciende sola al llegar a la sección (con un breve retraso)
  setTimeout(function () { if (scene.getAttribute('data-on') !== 'true' && !lamp.dataset.touched) setOn(true); }, reduce ? 0 : 1400);
  lamp.addEventListener('pointerdown', function () { lamp.dataset.touched = '1'; });

  /* ----- Partículas de polvo dentro del haz de luz ----- */
  var cv = document.getElementById('polvo'), ctx = cv.getContext('2d'), parts = [], running = false, dpr = 1;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = scene.clientWidth * dpr; cv.height = scene.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var N = Math.round(scene.clientWidth * scene.clientHeight / 14000);
    parts = [];
    for (var i = 0; i < N; i++) parts.push({
      x: Math.random() * scene.clientWidth, y: Math.random() * scene.clientHeight,
      r: Math.random() * 1.7 + .4, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .14 - .03, t: Math.random() * 6.28
    });
  }
  function head() {   // punto de donde sale la luz (en coordenadas de la escena)
    var w = document.querySelector('.lamp-wrap').getBoundingClientRect(), s = scene.getBoundingClientRect();
    return { x: w.left - s.left + w.width * .475, y: w.top - s.top + w.height * .28, h: w.height };
  }
  function frame() {
    if (scene.getAttribute('data-on') !== 'true') { running = false; ctx.clearRect(0, 0, cv.width, cv.height); return; }
    var H = head(), a = 30 * Math.PI / 180, dx = Math.sin(a), dy = Math.cos(a), L = H.h * 1.1;
    ctx.clearRect(0, 0, scene.clientWidth, scene.clientHeight);
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.t += .02;
      if (p.x < 0) p.x = scene.clientWidth; if (p.x > scene.clientWidth) p.x = 0;
      if (p.y < 0) p.y = scene.clientHeight; if (p.y > scene.clientHeight) p.y = 0;
      var rx = p.x - H.x, ry = p.y - H.y, t = rx * dx + ry * dy, s = Math.abs(rx * dy - ry * dx);
      var inCone = t > 0 && t < L && s < H.h * .06 + t * .34;
      var al = inCone ? .85 * (1 - t / L) * (.55 + .45 * Math.sin(p.t)) : .07;
      ctx.beginPath(); ctx.arc(p.x, p.y, inCone ? p.r * 1.25 : p.r * .8, 0, 6.283);
      ctx.fillStyle = 'rgba(190,215,255,' + al.toFixed(3) + ')'; ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  function startDust() { if (reduce || running) return; running = true; requestAnimationFrame(frame); }
  size(); window.addEventListener('resize', size);

  /* ----- Pestañas: Mensaje / Inscripción ----- */
  var tabs = document.querySelector('.tabs'), btns = tabs.querySelectorAll('button');
  var form = document.getElementById('formulario'), modo = 'mensaje';
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      tabs.setAttribute('data-t', i); modo = i === 0 ? 'mensaje' : 'inscripcion';
      form.querySelectorAll('.extra').forEach(function (e) { e.classList.toggle('show', modo === 'inscripcion'); });
      document.getElementById('btn-enviar-txt').textContent = modo === 'mensaje' ? 'Enviar mensaje' : 'Solicitar informes';
    });
  });

  /* ----- Validación y envío ----- */
  function mark(id, ok) { var f = document.getElementById(id).closest('.field'); f.classList.toggle('err', !ok); return ok; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nombre = form.nombre.value.trim(), correo = form.correo.value.trim(), msg = form.mensaje.value.trim();
    var ok = mark('nombre', nombre.length > 1);
    ok = mark('correo', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) && ok;
    ok = mark('mensaje', msg.length > 5) && ok;
    if (!form.privacidad.checked) { form.privacidad.focus(); ok = false; }
    if (!ok) return;
    var asunto = modo === 'mensaje' ? 'Mensaje desde la página web' : 'Solicitud de informes de inscripción';
    var cuerpo = 'Nombre: ' + nombre + '\nCorreo: ' + correo +
      (modo === 'inscripcion' ? '\nTeléfono: ' + form.telefono.value + '\nEspecialidad de interés: ' + form.programa.value : '') +
      '\n\n' + msg;
    card.classList.add('sent');
    window.location.href = 'mailto:' + CONFIG.correo + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
  });
  document.getElementById('otro').addEventListener('click', function () { card.classList.remove('sent'); form.reset(); });
  form.querySelectorAll('input,textarea').forEach(function (i) { i.addEventListener('input', function () { var f = i.closest('.field'); if (f) f.classList.remove('err'); }); });

  /* ----- Mapa de Google (cambia INFO.mapa en layout.js) ----- */
  var q = encodeURIComponent(IDI.info.mapa);
  var fr = document.getElementById('mapa-frame'); if (fr) fr.src = 'https://www.google.com/maps?q=' + q + '&output=embed';
  var ma = document.getElementById('mapa-link'); if (ma) ma.href = 'https://www.google.com/maps/search/?api=1&query=' + q;

  /* ----- Enlaces alternos ----- */
  var ml = document.getElementById('alt-mail'); if (ml) ml.href = 'mailto:' + CONFIG.correo;
})();
