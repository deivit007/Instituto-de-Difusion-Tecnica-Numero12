/* ==========================================================
   IDIFTEC No. 12 — Encabezado, pie, menú líquido y utilidades
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  if (/[?&#]guia/.test(location.search + location.hash)) document.documentElement.classList.add('guia');

  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var PAGE = body.getAttribute('data-page') || 'inicio';

  /* ---------- Datos editables de la institución ---------- */
  var INFO = {
    nombre: 'IDIFTEC',
    plantel: 'No. 12',
    nombreCompleto: 'Instituto de Difusión Técnica No. 12',
    localidad: 'Redención del Campesino',
    direccion: 'Redención del Campesino',
    directora: 'Otilia Que Martínez',          // nombre completo de la directora
    fundacion: '1994',              // año de creación (déjalo vacío para ocultarlo)
    cct: '27ECT0018M',              // Clave de centro de trabajo
    lema: 'Innovación, tecnología y educación, IDIFTEC número 12 forjando el futuro',
    correo: 'idiftec.12@correo.setab.gob.mx',
    horario: 'Lunes a viernes · 7:00 a 14:00',
    mapa: 'Instituto de Difusión Técnica 12, Redención del Campesino',   // lugar o dirección que mostrará el mapa de Google
    facebook: 'https://www.facebook.com/idiftec12?mibextid=ZbWKwL', instagram: '#'
  };

  /* ---------- Iconos (trazo, estilo Feather) ---------- */
  var P = {
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    'pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
    'phone': '<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/>',
    'mail': '<path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><path d="M22 6l-10 7L2 6"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'book': '<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>',
    'users': '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>',
    'cpu': '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    'award': '<circle cx="12" cy="8" r="7"/><path d="M8.2 13.9L7 23l5-3 5 3-1.2-9.1"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'zap': '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
    'star': '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    'check': '<path d="M20 6L9 17l-5-5"/>',
    'user': '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'lock': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
    'send': '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    'x': '<path d="M18 6L6 18M6 6l12 12"/>',
    'message': '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
    'link': '<path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/>',
    'external': '<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>',
    'eye': '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    'flask': '<path d="M9 2h6M10 2v6L4 20a1 1 0 001 1.5h14a1 1 0 001-1.5l-6-12V2"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
    'facebook': '<path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>',
    'instagram': '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4a4 4 0 11-7.9 1.2 4 4 0 017.9-1.2z"/><path d="M17.5 6.5h.01"/>',
    'leaf': '<path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.3 5-6 3-.7 6.2-2.7 7-6"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    'file': '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    'download': '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    'printer': '<path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><path d="M6 14h12v8H6z"/>',
    'bell': '<path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/>',
    'whatsapp': '<path d="M21 11.5a8.4 8.4 0 01-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1121 11.5z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 01-2-2l.8-1-1-2z"/>'
  };
  function ico(n, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>';
  }
  function hydrateIcons(scope) {
    (scope || document).querySelectorAll('i[data-i]').forEach(function (el) {
      var t = document.createElement('span');
      t.innerHTML = ico(el.getAttribute('data-i'), el.className);
      el.replaceWith(t.firstChild);
    });
  }

  /* ---------- Ranuras de imagen: data-slot="carpeta/nombre" ---------- */
  function slotCss(name) {
    var b = ['jpg', 'png', 'webp', 'gif'].map(function (e) {
      return 'url("' + new URL(ROOT + 'img/' + name + '.' + e, document.baseURI).href + '")';
    });
    return b.join(',');
  }
  function applySlots(scope) {
    (scope || document).querySelectorAll('[data-slot]').forEach(function (el) {
      el.classList.add('slot');
      el.style.setProperty('--img', slotCss(el.getAttribute('data-slot')));
    });
  }

  /* ---------- Logo animado: el punto de la "i" cae y rebota, y el logo brilla ---------- */
  function logoA(blanco, cls) {
    var src = ROOT + 'img/logo-idiftec' + (blanco ? '-blanco' : '') + '.png';
    return '<span class="logo-a ' + (cls || '') + '"><img class="lg-body" src="' + src + '" alt="Logotipo IDIFTEC">' +
      '<img class="lg-dot" src="' + src + '" alt=""></span>';
  }
  document.querySelectorAll('[data-logo]').forEach(function (el) {
    el.innerHTML = logoA(el.getAttribute('data-logo') !== 'azul', el.getAttribute('data-logo-class'));
  });
  // Datos de la institución en cualquier página: <span data-info="telefono"></span>
  document.querySelectorAll('[data-info]').forEach(function (el) { el.textContent = INFO[el.getAttribute('data-info')] || ''; });
  document.querySelectorAll('[data-if]').forEach(function (el) { if (!INFO[el.getAttribute('data-if')]) el.hidden = true; });

  /* ---------- Franja superior institucional (nombre, C.C.T., lema y logos de gobierno) ---------- */
  var header = document.getElementById('site-header');
  var topbar = null;
  if (header) {
    topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.innerHTML =
      '<div class="tb-in">' +
        '<a class="tb-id" href="' + ROOT + 'index.html" aria-label="IDIFTEC No. 12, inicio">' +
          '<img class="tb-logo" src="' + ROOT + 'img/logo-idiftec.png" alt="Logotipo IDIFTEC">' +
          '<span class="tb-txt"><strong>' + INFO.nombreCompleto.toUpperCase().replace('NO.', 'NÚM.') + '</strong>' +
            '<b>C.C.T. ' + INFO.cct + '</b><small>' + INFO.lema + '</small></span></a>' +
        '<img class="tb-gob" src="' + ROOT + 'img/logo-tabasco.png" alt="Tabasco, Gobierno del Pueblo">' +
        '<img class="tb-lema" src="' + ROOT + 'img/lema-calidad-calidez.png" alt="De Calidad y Calidez">' +
      '</div>';
    header.parentNode.insertBefore(topbar, header);
  }

  /* ---------- Encabezado ---------- */
  var NAV = [
    ['inicio', 'Inicio', 'index.html'],
    ['nosotros', 'Nosotros', 'paginas/nosotros.html'],
    ['especialidades', 'Especialidades', 'paginas/especialidades.html'],
    ['inscripciones', 'Inscripciones', 'paginas/inscripciones.html'],
    ['avisos', 'Avisos y eventos', 'paginas/avisos.html'],
    ['galeria', 'Galería', 'paginas/galeria.html'],
    ['contacto', 'Contacto', 'paginas/contacto.html']
  ];
  if (header) {
    header.className = 'site-header';
    header.innerHTML =
      '<a class="brand" href="' + ROOT + 'index.html" aria-label="IDIFTEC No. 12, inicio">' +
        logoA(true) +
        '<span class="brand-txt"><strong>' + INFO.nombre + '</strong><small>' + INFO.plantel + '</small></span>' +
        '<img class="brand-wave" src="' + ROOT + 'img/saludo.png" alt="" aria-hidden="true"></a>' +
      '<nav class="liquid-nav" aria-label="Principal">' +
        NAV.map(function (n) {
          return '<a href="' + ROOT + n[2] + '"' + (n[0] === PAGE ? ' class="active" aria-current="page"' : '') + '>' + n[1] + '</a>';
        }).join('') +
        '<span class="liquid-indicator" aria-hidden="true"></span></nav>';
    // El menú fijo queda debajo de la franja superior y sube hasta pegarse al borde al desplazarse
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 30);
      header.style.top = Math.max(0, (topbar ? topbar.offsetHeight : 0) - window.scrollY) + 'px';
    };
    window.addEventListener('resize', onScroll);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    initLiquid(header.querySelector('.liquid-nav'));
  }

  /* ---------- Menú líquido: el indicador se desliza como una gota ---------- */
  function initLiquid(nav) {
    var ind = nav.querySelector('.liquid-indicator');
    var links = [].slice.call(nav.querySelectorAll('a'));
    var active = nav.querySelector('a.active') || links[0];
    var hot = null, timer;

    function place(el, animate) {
      if (!el) return;
      if (!animate) ind.style.transition = 'none';
      ind.style.left = el.offsetLeft + 'px';
      ind.style.width = el.offsetWidth + 'px';
      if (!animate) { void ind.offsetWidth; ind.style.transition = ''; }
      else {
        ind.classList.remove('stretch'); void ind.offsetWidth; ind.classList.add('stretch');
        clearTimeout(timer); timer = setTimeout(function () { ind.classList.remove('stretch'); }, 600);
      }
      links.forEach(function (l) { l.classList.toggle('hot', l === el); });
      hot = el;
    }

    // Continuidad entre páginas: parte desde el enlace anterior y se desliza al actual
    var prev = null;
    try { prev = parseInt(sessionStorage.getItem('idiftec-nav'), 10); sessionStorage.setItem('idiftec-nav', links.indexOf(active)); } catch (e) {}
    var start = (prev >= 0 && links[prev]) ? links[prev] : active;
    place(start, false); ind.classList.add('ready');
    requestAnimationFrame(function () { requestAnimationFrame(function () { place(active, start !== active); }); });

    links.forEach(function (l) {
      l.addEventListener('mouseenter', function () { place(l, true); });
      l.addEventListener('focus', function () { place(l, true); });
    });
    nav.addEventListener('mouseleave', function () { place(active, true); });
    nav.addEventListener('focusout', function () { place(active, true); });
    // En móvil la barra se desplaza: deja visible la página actual
    if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    window.addEventListener('resize', function () { place(hot || active, false); });
    window.addEventListener('load', function () { place(hot || active, false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(hot || active, false); });
  }

  /* ---------- Pie de página ---------- */
  var footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="container"><div class="foot-grid">' +
        '<div>' + logoA(true, 'flogo') +
          '<p>' + INFO.nombreCompleto + ' (' + INFO.nombre + '), ' + INFO.localidad + '. Formando personas con visión, compromiso y preparación para el futuro.</p>' +
          '<div class="social">' +
            '<a href="' + INFO.facebook + '" aria-label="Facebook" target="_blank" rel="noopener">' + ico('facebook') + '</a>' +
            '<a href="' + INFO.instagram + '" aria-label="Instagram">' + ico('instagram') + '</a></div></div>' +
        '<div><h4>Navegación</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + ROOT + n[2] + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>' +
        '<div><h4>Contacto</h4><ul>' +
          '<li>' + ico('pin') + '<span>' + INFO.direccion + '</span></li>' +
          '<li>' + ico('mail') + '<span>' + INFO.correo + '</span></li>' +
          '<li>' + ico('clock') + '<span>' + INFO.horario + '</span></li></ul></div>' +
        '<div><h4>Inscripciones</h4><p>Inscripción, reinscripción y documentos que necesitas.</p>' +
          '<a class="btn btn-primary" href="' + ROOT + 'paginas/inscripciones.html">Ver formatos ' + ico('arrow-right') + '</a></div>' +
      '</div><div class="copy"><span>© ' + new Date().getFullYear() + ' ' + INFO.nombre + ' ' + INFO.plantel + '. Todos los derechos reservados.</span><span>Aviso de privacidad</span></div></div>';
  }

  hydrateIcons(); applySlots();

  // Avisos emergentes (próximos eventos) en todas las páginas
  if (!document.querySelector('script[src$="avisos.js"]')) {
    var sa = document.createElement('script'); sa.src = ROOT + 'js/avisos.js'; sa.defer = true; document.body.appendChild(sa);
  }

  // Chatbot en todas las páginas
  var sc = document.createElement('script'); sc.src = ROOT + 'js/chatbot.js'; sc.defer = true; document.body.appendChild(sc);

  // API pública para los demás scripts
  window.IDI = { ico: ico, hydrateIcons: hydrateIcons, applySlots: applySlots, slotCss: slotCss, root: ROOT, info: INFO };
})();
