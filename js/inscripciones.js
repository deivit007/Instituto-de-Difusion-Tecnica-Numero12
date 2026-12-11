/* ==========================================================
   Inscripciones — solicitud oficial de inscripción / reinscripción
   - Pestañas Inscripción / Reinscripción (marcan la casilla correspondiente).
   - Botón de ciclo escolar: cambia SOLO el ciclo y el año de las fechas
     del formato; lo que el usuario ya escribió no se toca.
   - Imprimir / guardar PDF con el diálogo del navegador.

   DATOS QUE PUEDES EDITAR AQUÍ (se explican en LEEME.txt):
     CICLO_INICIAL  año en que empieza el ciclo vigente (2026 = 2026-2027)
     LEYENDAS       leyenda oficial de cada año ("2026, Año de ...").
                    Si un año no está aquí, la leyenda se oculta.
     FORMATO        clave C.C.T. y correo tal como aparecen en el formato oficial.
   ========================================================== */
(function () {
  'use strict';
  var CICLO_INICIAL = 2026;
  var LEYENDAS = { 2026: 'Año de Margarita Maza' };          // agrega 2027: '...' cuando se publique
  var FORMATO = { cct: '27ECT0018M', correo: 'idiftec.12@correo.setab.gob.mx' };

  var form = document.getElementById('hoja');
  if (!form) return;
  var wrap = document.getElementById('hoja-wrap');
  var KEY = 'idiftec-ciclo';

  /* ---------- Ciclo escolar ---------- */
  var anio = CICLO_INICIAL;
  try {
    var g = parseInt(localStorage.getItem(KEY), 10);
    if (g >= CICLO_INICIAL && g < CICLO_INICIAL + 20) anio = g;
  } catch (e) {}

  function cicloTxt(a) { return a + '-' + (a + 1); }
  function setAll(sel, txt) { [].forEach.call(document.querySelectorAll(sel), function (e) { e.textContent = txt; }); }

  function pintarCiclo() {
    setAll('[data-ciclo-txt]', cicloTxt(anio));
    setAll('[data-ciclo-ini]', String(anio));
    var ley = document.querySelector('[data-leyenda]');
    if (ley) {
      ley.textContent = LEYENDAS[anio] ? '"' + anio + ', ' + LEYENDAS[anio] + '".' : '';
      ley.hidden = !LEYENDAS[anio];
    }
    var b = document.getElementById('b-ciclo'), r = document.getElementById('b-ciclo-reset');
    b.textContent = 'Pasar al ciclo ' + cicloTxt(anio + 1);
    r.hidden = anio === CICLO_INICIAL;
    r.textContent = 'Volver al ciclo ' + cicloTxt(CICLO_INICIAL);
  }
  function guardar() { try { localStorage.setItem(KEY, String(anio)); } catch (e) {} }

  document.getElementById('b-ciclo').addEventListener('click', function () { anio += 1; guardar(); pintarCiclo(); });
  document.getElementById('b-ciclo-reset').addEventListener('click', function () { anio = CICLO_INICIAL; guardar(); pintarCiclo(); });

  setAll('[data-cct]', FORMATO.cct);
  setAll('[data-correo]', FORMATO.correo);
  pintarCiclo();

  /* ---------- Inscripción / Reinscripción ---------- */
  var tabs = [].slice.call(document.querySelectorAll('.seg button'));
  var cIns = document.getElementById('t-ins'), cRein = document.getElementById('t-rein'), s1 = document.getElementById('s1');
  function setTipo(t) {
    tabs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tipo') === t); });
    cIns.checked = t === 'inscripcion';
    cRein.checked = t === 'reinscripcion';
    s1.checked = t === 'inscripcion';
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { setTipo(b.getAttribute('data-tipo')); }); });
  [].forEach.call(document.querySelectorAll('a[data-tipo]'), function (a) {
    a.addEventListener('click', function () { setTipo(a.getAttribute('data-tipo')); });
  });
  if (/reinscrip/.test(location.hash + location.search)) setTipo('reinscripcion');

  /* ---------- Ajuste a pantallas pequeñas (la hoja mide 8.5 x 11 in) ---------- */
  var W = 816, H = 1056;
  function ajustar() {
    var s = Math.min(1, wrap.clientWidth / W);
    form.style.transform = s < 1 ? 'scale(' + s + ')' : '';
    wrap.style.height = Math.round(H * s) + 'px';
  }
  window.addEventListener('resize', ajustar);
  ajustar();

  /* ---------- Imprimir y borrar ---------- */
  document.getElementById('b-print').addEventListener('click', function () { window.print(); });
  document.getElementById('b-limpiar').addEventListener('click', function () {
    if (!window.confirm('¿Borrar todo lo escrito en el formato?')) return;
    form.reset();
    var activo = tabs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0];
    setTipo(activo ? activo.getAttribute('data-tipo') : 'inscripcion');
  });
})();
