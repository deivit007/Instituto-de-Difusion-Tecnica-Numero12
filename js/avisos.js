/* ==========================================================
   Avisos, eventos y calendario del ciclo escolar
   Edita la lista EVENTOS:
     mes:  1-12            dia: número (opcional)
     tipo: 'evento' | 'aviso' | 'comunidad'
     lugar / hora: opcionales
   Los eventos se repiten cada ciclo, por eso se indica el mes.
   Los que no son de la lista de la dirección (Villa Navideña, expo
   de junio) son EJEMPLOS: ajústalos con tus fechas reales.
   ========================================================== */
(function () {
  'use strict';
  var EVENTOS = [
    { mes: 9,  dia: 16, tipo: 'evento', titulo: 'Fiestas patrias', texto: 'Acto cívico y actividades por el aniversario de la Independencia de México.', img: 'fiestas-patrias', detalle: 'Conmemoramos el inicio de la lucha de Independencia con un acto cívico en el plantel. Es un momento para recordar a los héroes que nos dieron patria y para convivir como comunidad escolar.', acts: ['Acto cívico con escolta y honores a la bandera', 'Participación de los grupos con números alusivos', 'Ambientación con los colores patrios'] },
    { mes: 9,  tipo: 'aviso',  titulo: 'Inicio de actividades del ciclo', texto: 'Bienvenida a estudiantes de nuevo ingreso y de reingreso.', img: null, detalle: 'Arranca un nuevo ciclo escolar. Recibimos a los estudiantes de nuevo ingreso y damos la bienvenida de regreso a quienes continúan sus estudios.', acts: ['Bienvenida a la comunidad estudiantil', 'Presentación de docentes y reglamento', 'Organización de grupos y horarios'] },
    { mes: 10, tipo: 'evento', titulo: 'Actividades culturales y deportivas', texto: 'Participación de los grupos en torneos, concursos y muestras culturales.', img: null, detalle: 'Los grupos participan en torneos, concursos y muestras culturales que fortalecen el compañerismo y el talento de nuestros estudiantes.', acts: ['Torneos deportivos entre grupos', 'Concursos y muestras culturales', 'Reconocimiento a participantes'] },
    { mes: 11, dia: 2,  tipo: 'evento', titulo: 'Día de muertos', texto: 'Altares y exposición de tradiciones elaborados por los grupos.', img: 'dia-de-muertos', detalle: 'Honramos una de las tradiciones más queridas de México. Cada grupo elabora un altar y se exponen las costumbres con las que recordamos a nuestros seres queridos.', acts: ['Elaboración de altares por grupo', 'Exposición de ofrendas y tradiciones', 'Recorrido para la comunidad escolar'] },
    { mes: 11, dia: 20, tipo: 'evento', titulo: 'Aniversario de la Revolución Mexicana', texto: 'Acto cívico y desfile conmemorativo.', img: 'revolucion', detalle: 'Recordamos el movimiento que transformó a México el 20 de noviembre de 1910, con un acto cívico y un desfile conmemorativo.', acts: ['Acto cívico conmemorativo', 'Desfile de los grupos', 'Reflexión sobre el valor de la justicia y la igualdad'] },
    { mes: 12, tipo: 'evento', titulo: 'Villa Navideña', texto: 'Ambientación, convivio y actividades navideñas organizadas por la comunidad escolar. Invita a tu familia.', lugar: 'Instalaciones del plantel', img: 'villa-navidena', detalle: 'La comunidad escolar se llena de luz con ambientación, convivio y actividades navideñas. Es una invitación para que las familias nos acompañen.', acts: ['Ambientación y decoración navideña', 'Convivio entre estudiantes, docentes y familias', 'Villancicos y actividades de temporada'] },
    { mes: 12, tipo: 'aviso',  titulo: 'Vacaciones de invierno', texto: 'Suspensión de labores. Las clases se reanudan al regreso del periodo vacacional.', img: 'vacaciones-invierno', detalle: 'Suspensión de labores por el periodo vacacional de diciembre. Las clases se reanudan al regreso, en la fecha que indique el calendario escolar.', acts: ['Suspensión de clases y de servicios administrativos', 'Consulta la fecha de regreso con tu docente', 'Descansa y regresa con energía'] },
    { mes: 2,  dia: 14, tipo: 'evento', titulo: 'Día del amor y la amistad', texto: 'Convivio y actividades de integración entre los grupos.', img: 'amor-y-amistad', detalle: 'Un día para fortalecer los lazos entre compañeros con un convivio y actividades de integración entre los grupos.', acts: ['Convivio entre grupos', 'Dinámicas de integración', 'Mensajes y detalles de amistad'] },
    { mes: 3,  dia: 8,  tipo: 'evento', titulo: 'Día internacional de la mujer', texto: 'Pláticas y actividades de reflexión.', img: 'dia-de-la-mujer', detalle: 'Conmemoramos el 8 de marzo con pláticas y actividades de reflexión sobre la igualdad y el respeto hacia las mujeres.', acts: ['Pláticas de reflexión', 'Actividades por la igualdad', 'Reconocimiento a las mujeres de la comunidad'] },
    { mes: 4,  tipo: 'aviso',  titulo: 'Periodo vacacional de Semana Santa', texto: 'Suspensión de labores. Consulta la fecha de regreso a clases.', img: 'semana-santa', detalle: 'Suspensión de labores por el periodo vacacional de Semana Santa. Consulta la fecha de regreso a clases en el calendario escolar.', acts: ['Suspensión de clases', 'Consulta la fecha de regreso', 'Aprovecha para convivir en familia'] },
    { mes: 5,  dia: 10, tipo: 'evento', titulo: 'Día de las madres', texto: 'Festejo para las mamás de la comunidad escolar.', img: 'dia-de-las-madres', detalle: 'Festejamos a las mamás de nuestra comunidad escolar con un programa especial preparado por estudiantes y docentes.', acts: ['Programa artístico y números musicales', 'Entrega de detalles a las mamás', 'Convivio con las familias'] },
    { mes: 5,  dia: 15, tipo: 'evento', titulo: 'Día del maestro', texto: 'Reconocimiento a nuestros docentes.', img: 'dia-del-maestro', detalle: 'Reconocemos con cariño la vocación y la dedicación de nuestros docentes, que día a día contribuyen a una sociedad más justa e incluyente.', acts: ['Homenaje a los docentes', 'Mensajes y agradecimientos de los grupos', 'Convivio de reconocimiento'] },
    { mes: 6,  tipo: 'evento', titulo: 'Expo de empresas y exposiciones', texto: 'Los estudiantes presentan empresas y proyectos, y cada maestro expone el trabajo de su materia, al estilo de una presentación de empresas.', lugar: 'Instalaciones del plantel', img: null, detalle: 'Los estudiantes presentan empresas y proyectos, y cada maestro expone el trabajo de su materia, al estilo de una presentación de empresas.', acts: ['Stands de empresas estudiantiles', 'Exposición de proyectos por materia', 'Visita de familias y comunidad'] },
    { mes: 6,  dia: 5,  tipo: 'comunidad', titulo: 'Día del medio ambiente', texto: 'Pláticas sobre el cuidado del medio ambiente y muestra de composta elaborada por los grupos.', img: 'medio-ambiente', detalle: 'Cuidamos nuestro entorno con pláticas sobre el medio ambiente y una muestra de la composta elaborada por los grupos.', acts: ['Pláticas de cuidado ambiental', 'Muestra de composta elaborada por los grupos', 'Acciones para el manejo de residuos'] }
  ];
  // Orden del ciclo escolar (sin enero, julio ni agosto)
  var CICLO = [9, 10, 11, 12, 2, 3, 4, 5, 6];
  var MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  var ROOT = document.body.getAttribute('data-root') || '';
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Próxima vez que ocurre el evento (este año o el siguiente)
  function proxima(e) {
    var d = new Date(hoy.getFullYear(), e.mes - 1, e.dia || 1);
    var fin = new Date(hoy.getFullYear(), e.mes, 0);          // último día del mes
    if ((e.dia ? d : fin) < hoy) d = new Date(hoy.getFullYear() + 1, e.mes - 1, e.dia || 1);
    return d;
  }
  var lista = EVENTOS.map(function (e) { e._f = proxima(e); return e; })
    .sort(function (a, b) { return a._f - b._f; });

  function tarjeta(a) {
    var tag = a.tipo === 'comunidad' ? '<span class="tag evento">Comunidad</span>'
      : a.tipo === 'evento' ? '<span class="tag evento">Evento</span>' : '<span class="tag aviso-t">Aviso</span>';
    var meta = '';
    if (a.hora) meta += '<span>' + IDI.ico('clock') + esc(a.hora) + '</span>';
    if (a.lugar) meta += '<span>' + IDI.ico('pin') + esc(a.lugar) + '</span>';
    var fecha = a.dia ? '<b>' + a.dia + '</b><span>' + MESES[a.mes - 1].slice(0, 3) + '</span>'
      : '<b style="font-size:1.3rem">' + MESES[a.mes - 1].slice(0, 3).toUpperCase() + '</b><span>' + a._f.getFullYear() + '</span>';
    var idx = EVENTOS.indexOf(a);
    return '<article class="aviso" data-tipo="' + a.tipo + '" data-idx="' + idx + '" role="button" tabindex="0" aria-label="Ver ' + esc(a.titulo) + '"><div class="fecha">' + fecha + '</div><div>' + tag +
      '<h3>' + esc(a.titulo) + '</h3><p>' + esc(a.texto) + '</p>' + (meta ? '<div class="meta">' + meta + '</div>' : '') +
      '<span class="ver-mas">Ver imagen y detalles ' + IDI.ico('arrow-right') + '</span></div>' +
      (a.img ? '<img class="aviso-th" src="' + ROOT + 'img/avisos/' + a.img + '.webp" alt="" loading="lazy">' : '') + '</article>';
  }

  /* ---- Página completa (con filtros) ---- */
  var box = document.getElementById('lista-avisos');
  if (box) {
    var botones = [].slice.call(document.querySelectorAll('.filtros button'));
    var pintar = function (f) {
      var items = lista.filter(function (a) { return f === 'todos' || a.tipo === f; });
      box.innerHTML = items.length ? items.map(tarjeta).join('') : '<p class="vacio-av">No hay publicaciones en esta categoría.</p>';
    };
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        botones.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        pintar(b.getAttribute('data-f'));
      });
    });
    pintar('todos');
  }

  /* ---- Calendario por meses ---- */
  var cal = document.getElementById('calendario');
  if (cal) {
    cal.innerHTML = CICLO.map(function (m) {
      var its = EVENTOS.filter(function (e) { return e.mes === m; })
        .sort(function (a, b) { return (a.dia || 0) - (b.dia || 0); });
      var especial = its.some(function (e) { return /Villa Navide|Expo/.test(e.titulo); });
      return '<div class="mes' + (m === hoy.getMonth() + 1 ? ' actual' : '') + (especial ? ' especial' : '') + '"><h3>' + MESES[m - 1] +
        (m === hoy.getMonth() + 1 ? '<small>ESTE MES</small>' : '') + '</h3><ul>' +
        its.map(function (e) { return '<li>' + (e.dia ? '<b>' + e.dia + ':</b> ' : '') + esc(e.titulo) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }

  /* ---- Vista previa en la portada (los 4 próximos) ---- */
  var home = document.getElementById('avisos-home');
  if (home) home.innerHTML = lista.slice(0, 4).map(tarjeta).join('');

  /* ---- Ventana emergente: imagen + descripción al presionar un aviso o evento ---- */
  var modal, ultimo, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fechaTxt(a) { return (a.dia ? a.dia + ' de ' : 'Mes de ') + MESES[a.mes - 1]; }
  function construir() {
    modal = document.createElement('div');
    modal.className = 'av-modal'; modal.hidden = true;
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'av-m-t');
    modal.innerHTML = '<div class="av-card"><button class="av-x" type="button" aria-label="Cerrar">&times;</button>' +
      '<div class="av-media"><img alt=""></div><div class="av-body"><span class="tag"></span><h3 id="av-m-t"></h3>' +
      '<p class="av-fecha"></p><p class="av-det"></p><h4>Qué se hace</h4><ul class="av-acts"></ul><div class="meta"></div></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target === modal) cerrar(); });
    modal.querySelector('.av-x').addEventListener('click', cerrar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal && !modal.hidden) cerrar(); });
  }
  function abrir(el) {
    var num = typeof el === 'number';
    var a = EVENTOS[num ? el : +el.getAttribute('data-idx')]; if (!a) return;
    if (!modal) construir();
    ultimo = num ? null : el;
    var media = modal.querySelector('.av-media'), img = media.querySelector('img');
    if (a.img) { img.src = ROOT + 'img/avisos/' + a.img + '.webp'; img.alt = a.titulo; media.hidden = false; modal.classList.remove('sin-img'); }
    else { img.removeAttribute('src'); media.hidden = true; modal.classList.add('sin-img'); }
    var tg = modal.querySelector('.tag');
    tg.textContent = a.tipo === 'comunidad' ? 'Comunidad' : a.tipo === 'evento' ? 'Evento' : 'Aviso';
    tg.className = 'tag ' + (a.tipo === 'aviso' ? 'aviso-t' : 'evento');
    modal.querySelector('h3').textContent = a.titulo;
    modal.querySelector('.av-fecha').innerHTML = IDI.ico('clock') + ' ' + esc(fechaTxt(a));
    modal.querySelector('.av-det').textContent = a.detalle || a.texto;
    modal.querySelector('.av-acts').innerHTML = (a.acts || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    modal.querySelector('h4').hidden = !(a.acts && a.acts.length);
    modal.querySelector('.meta').innerHTML = (a.hora ? '<span>' + IDI.ico('clock') + esc(a.hora) + '</span>' : '') + (a.lugar ? '<span>' + IDI.ico('pin') + esc(a.lugar) + '</span>' : '');
    modal.hidden = false; document.body.classList.add('fm-open');
    void modal.offsetWidth; modal.classList.add('on');
    modal.querySelector('.av-x').focus({ preventScroll: true });
  }
  function cerrar() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('on');
    setTimeout(function () { modal.hidden = true; document.body.classList.remove('fm-open'); if (ultimo) ultimo.focus({ preventScroll: true }); }, reduce ? 0 : 300);
  }
  document.addEventListener('click', function (e) { var c = e.target.closest && e.target.closest('.aviso[data-idx]'); if (c) abrir(c); });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.aviso[data-idx]')) { e.preventDefault(); abrir(e.target); }
  });

  /* ---- Anuncio emergente: eventos que ya se acercan ---- */
  (function () {
    var DIAS_AVISO = 7;   // con cuántos días de anticipación avisa un evento con fecha exacta
    var proximos = [];
    EVENTOS.forEach(function (e, i) {
      var txt = null, orden = 0;
      if (e.dia) {
        var d = Math.round((e._f - hoy) / 86400000);
        if (d === 0) { txt = '¡Es hoy!'; orden = 0; }
        else if (d === 1) { txt = 'Es mañana'; orden = 1; }
        else if (d > 1 && d <= DIAS_AVISO) { txt = 'En ' + d + ' días'; orden = d; }
      } else if (e.mes === hoy.getMonth() + 1) { txt = 'Este mes de ' + MESES[e.mes - 1]; orden = 50; }
      else {
        var ini = new Date(hoy.getFullYear(), e.mes - 1, 1); if (ini < hoy) ini = new Date(hoy.getFullYear() + 1, e.mes - 1, 1);
        var dm = Math.round((ini - hoy) / 86400000);
        if (dm > 0 && dm <= DIAS_AVISO) { txt = 'Empieza en ' + dm + ' día' + (dm > 1 ? 's' : ''); orden = 60 + dm; }
      }
      if (txt) proximos.push({ i: i, e: e, txt: txt, o: orden });
    });
    if (!proximos.length) return;
    proximos.sort(function (a, b) { return a.o - b.o; });
    var llave = 'idi-aviso-' + hoy.toISOString().slice(0, 10);
    try { if (sessionStorage.getItem(llave)) return; } catch (x) {}

    var box = document.createElement('aside');
    box.className = 'av-pop'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    box.innerHTML = '<button class="av-pop-x" type="button" aria-label="Cerrar aviso">&times;</button>' +
      '<div class="av-pop-h"><span class="pulso"></span><b>Ya se acerca</b></div><ul>' +
      proximos.slice(0, 3).map(function (p) {
        return '<li><div><strong>' + esc(p.e.titulo) + '</strong><small>' + esc(p.txt) + (p.e.dia ? ' · ' + esc(fechaTxt(p.e)) : '') + '</small></div>' +
          '<button type="button" data-i="' + p.i + '">Ver</button></li>';
      }).join('') + '</ul>';
    function cerrarPop() {
      box.classList.remove('on'); setTimeout(function () { box.remove(); }, 400);
      try { sessionStorage.setItem(llave, '1'); } catch (x) {}
    }
    box.querySelector('.av-pop-x').addEventListener('click', cerrarPop);
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      cerrarPop(); abrir(+b.getAttribute('data-i'));
    });
    setTimeout(function () { document.body.appendChild(box); void box.offsetWidth; box.classList.add('on'); }, 1400);
  })();
})();
