/* ==========================================================
   IdiBot — asistente virtual (respuestas por palabras clave)
   Edita la lista RESPUESTAS para cambiar o agregar respuestas.
   ========================================================== */
(function () {
  'use strict';
  if (!window.IDI) return;
  var I = IDI.info, R = IDI.root;
  var L = function (txt, href) { return '<a href="' + R + href + '">' + txt + '</a>'; };

  var RESPUESTAS = [
    { k: ['hola', 'buenas', 'buenos', 'hey', 'saludos'], a: '¡Hola! 👋 Soy IdiBot, el asistente de ' + I.nombre + ' ' + I.plantel + '. ¿En qué te puedo ayudar?' },
    { k: ['directora', 'director', 'otilia'], a: 'La directora de ' + I.nombre + ' ' + I.plantel + ' es <b>' + I.directora + '</b>. Más en ' + L('Nosotros', 'paginas/nosotros.html') + '.' },
    { k: ['composta', 'ambiente', 'ecolog', 'reciclaje'], a: 'Elaboramos composta y damos pláticas sobre el cuidado del medio ambiente como proyecto comunitario. Mira ' + L('Nosotros', 'paginas/nosotros.html#comunidad') + '.' },
    { k: ['salud', 'centro de salud', 'platica'], a: 'En colaboración con el centro de salud se imparten pláticas de prevención y bienestar. Más en ' + L('Nosotros', 'paginas/nosotros.html#comunidad') + '.' },
    { k: ['navide', 'villa', 'expo', 'empresas', 'calendario'], a: 'En diciembre hacemos la <b>Villa Navideña</b> y en junio la <b>expo de empresas y exposiciones</b> de cada maestro. Consulta el ' + L('calendario del ciclo', 'paginas/avisos.html#ciclo') + '.' },
    { k: ['word', 'excel', 'powerpoint', 'ofimatica', 'emprender', 'negocio', 'mantenimiento'], a: 'En <b>Informática</b> se ven Word, Excel y PowerPoint, mantenimiento de equipos y cómo emprender un negocio. Detalles en ' + L('Especialidades', 'paginas/especialidades.html#informatica') + '.' },
    { k: ['informatica', 'computacion', 'programacion', 'sistemas'], a: 'La especialidad de <b>Informática</b> incluye ofimática (Word, Excel, PowerPoint), mantenimiento de equipos, desarrollo web y emprendimiento. Detalles en ' + L('Especialidades', 'paginas/especialidades.html#informatica') + '.' },
    { k: ['agropecuario', 'agricola', 'ganaderia', 'campo', 'agro'], a: 'La especialidad <b>Agropecuaria</b> incluye producción agrícola y pecuaria, sanidad, riego y agronegocios. Detalles en ' + L('Especialidades', 'paginas/especialidades.html#agropecuario') + '.' },
    { k: ['especialidad', 'oferta', 'programa', 'carrera', 'estudiar', 'curso'], a: 'Contamos con dos especialidades: <b>Informática</b> y <b>Agropecuario</b>. Conócelas en ' + L('Especialidades', 'paginas/especialidades.html') + '.' },
    { k: ['reinscrip', 'reinscribir'], a: 'Para reinscribirte necesitas tu boleta, comprobante de pago, constancia de no adeudo y el formato de reinscripción. Descárgalo o llénalo en ' + L('Inscripciones', 'paginas/inscripciones.html#formato') + '.' },
    { k: ['inscrip', 'ingreso', 'admision', 'registro'], a: 'Para inscribirte elige tu especialidad, reúne tus documentos y llena el formato en ' + L('Inscripciones', 'paginas/inscripciones.html') + '. También puedes descargarlo en PDF.' },
    { k: ['requisito', 'document', 'papeles', 'papel', 'acta', 'curp', 'formato'], a: 'La lista de documentos (acta de nacimiento, CURP, certificado de secundaria, comprobante de domicilio, fotografías y más) está en ' + L('Inscripciones', 'paginas/inscripciones.html#documentos') + '.' },
    { k: ['aviso', 'evento', 'fecha', 'calendario', 'noticia', 'actividad'], a: 'Los avisos y próximos eventos están en ' + L('Avisos y eventos', 'paginas/avisos.html') + '.' },
    { k: ['ubicacion', 'direccion', 'donde', 'mapa', 'llegar', 'domicilio'], a: 'Nos encuentras en: <b>' + I.direccion + '</b>. El mapa está en ' + L('Contacto', 'paginas/contacto.html#mapa') + '.' },
    { k: ['horario', 'hora', 'abierto', 'atienden', 'abren'], a: 'Nuestro horario de atención es: <b>' + I.horario + '</b>.' },
    { k: ['telefono', 'llamar', 'numero', 'whatsapp', 'correo', 'email', 'contacto', 'mensaje'], a: 'Puedes escribirnos a <b>' + I.correo + '</b> o usar el ' + L('formulario de contacto', 'paginas/contacto.html') + '.' },
    { k: ['costo', 'precio', 'colegiatura', 'cuota', 'beca', 'pago'], a: 'Para informes de costos y apoyos, por favor contáctanos: ' + L('pedir informes', 'paginas/contacto.html') + '.' },
    { k: ['nosotros', 'historia', 'mision', 'vision', 'quienes', 'valores'], a: 'Conoce nuestra historia, misión y visión en ' + L('Nosotros', 'paginas/nosotros.html') + '.' },
    { k: ['foto', 'galeria', 'imagen'], a: 'Las fotos están en la ' + L('Galería', 'paginas/galeria.html') + '.' },
    { k: ['gracias', 'adios', 'bye', 'hasta luego'], a: '¡Con gusto! Aquí estaré si necesitas algo más. 😊' }
  ];
  var CHIPS = [['Especialidades', 'especialidad'], ['Inscripción', 'inscripcion'], ['Reinscripción', 'reinscripcion'], ['Documentos', 'documentos'], ['Avisos y eventos', 'avisos'], ['Ubicación', 'ubicacion']];
  var FALLBACK = 'No estoy seguro de haber entendido 🤔. Prueba con alguno de los temas de abajo o escríbenos en ' + L('Contacto', 'paginas/contacto.html') + '.';

  function norm(t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function responder(txt) {
    var t = norm(txt);
    for (var i = 0; i < RESPUESTAS.length; i++)
      for (var j = 0; j < RESPUESTAS[i].k.length; j++) if (t.indexOf(RESPUESTAS[i].k[j]) > -1) return RESPUESTAS[i].a;
    return FALLBACK;
  }

  /* ---- Voz en español de México (síntesis y reconocimiento del navegador) ---- */
  var SVG_VOZ = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path class="on" d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/><path class="off" d="m17 9 5 6m0-6-5 6"/></svg>';
  var SVG_MIC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>';
  var TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var vozOn = true;
  try { if (localStorage.getItem('idi-bot-voz') === 'off') vozOn = false; } catch (e) {}
  var voces = [];
  function cargarVoces() { voces = TTS ? speechSynthesis.getVoices() : []; }
  if (TTS) { cargarVoces(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', cargarVoces); }
  function elegirVoz() {
    var pref = ['es-MX', 'es_MX'];
    var v = voces.filter(function (x) { return pref.indexOf(x.lang) > -1 || /es[-_]MX/i.test(x.lang); });
    // prioriza voces de mayor calidad (online / naturales) y femeninas conocidas
    v.sort(function (a, b) { return score(b) - score(a); });
    if (v.length) return v[0];
    var es = voces.filter(function (x) { return /^es/i.test(x.lang); });
    es.sort(function (a, b) { return (/US|419/i.test(b.lang) ? 1 : 0) - (/US|419/i.test(a.lang) ? 1 : 0); });
    return es[0] || null;
  }
  function score(x) { var n = x.name || ''; return (/natural|online/i.test(n) ? 4 : 0) + (/google/i.test(n) ? 2 : 0) + (/dalia|sabina|paulina|monica|mónica|angelica|angélica|juan|jorge|raul|raúl/i.test(n) ? 1 : 0); }
  function limpiar(html) {
    var d = document.createElement('div'); d.innerHTML = html;
    var t = (d.textContent || '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').replace(/IDIFTEC/g, 'Idiftec').replace(/No\./g, 'número').replace(/\s+/g, ' ').trim();
    return t;
  }
  var hablando = null;
  function callar() { if (TTS) { speechSynthesis.cancel(); } if (hablando) { hablando = null; } panelAv && panelAv.classList.remove('habla'); }
  function hablar(html) {
    if (!TTS || !vozOn) return;
    var txt = limpiar(html); if (!txt) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    var v = elegirVoz(); try { if (v) u.voice = v; } catch (e) {}
    u.lang = (v && v.lang) || 'es-MX'; u.rate = 1.02; u.pitch = 1;
    u.onstart = function () { panelAv && panelAv.classList.add('habla'); };
    u.onend = u.onerror = function () { panelAv && panelAv.classList.remove('habla'); };
    hablando = u; speechSynthesis.speak(u);
  }
  var panelAv = null;

  var fab = document.createElement('button');
  fab.className = 'bot-fab'; fab.setAttribute('aria-label', 'Abrir asistente virtual'); fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = IDI.ico('message');
  var panel = document.createElement('div');
  panel.className = 'bot-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Asistente virtual IdiBot');
  panel.innerHTML =
    '<div class="bot-head"><div class="bot-av">' + IDI.ico('message') + '</div><div><b>IdiBot</b><small>En línea · ' + I.nombre + ' ' + I.plantel + '</small></div>' +
    '<button class="bot-voz" type="button" aria-label="Activar o desactivar la voz" aria-pressed="true" title="Voz del asistente">' + SVG_VOZ + '</button>' +
    '<button class="bot-x" aria-label="Cerrar">' + IDI.ico('x') + '</button></div>' +
    '<div class="bot-msgs" aria-live="polite"></div>' +
    '<div class="bot-chips">' + CHIPS.map(function (c) { return '<button type="button" data-q="' + c[1] + '">' + c[0] + '</button>'; }).join('') + '</div>' +
    '<form class="bot-form"><button type="button" class="bot-mic" aria-label="Hablar con el asistente" title="Habla y te escucho" hidden>' + SVG_MIC + '</button><input type="text" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" autocomplete="off"><button type="submit" aria-label="Enviar">' + IDI.ico('send') + '</button></form>';
  document.body.appendChild(panel); document.body.appendChild(fab);

  panelAv = panel.querySelector('.bot-av');
  var btnVoz = panel.querySelector('.bot-voz'), btnMic = panel.querySelector('.bot-mic');
  function pintarVoz() { btnVoz.setAttribute('aria-pressed', vozOn); btnVoz.classList.toggle('apagada', !vozOn); }
  if (!TTS) btnVoz.hidden = true; else pintarVoz();
  btnVoz.addEventListener('click', function () {
    vozOn = !vozOn; pintarVoz(); try { localStorage.setItem('idi-bot-voz', vozOn ? 'on' : 'off'); } catch (e) {}
    if (!vozOn) callar(); else hablar('Voz activada. Te escucho.');
  });
  var box = panel.querySelector('.bot-msgs'), input = panel.querySelector('input'), started = false;
  function add(cls, html) { var d = document.createElement('div'); d.className = cls; d.innerHTML = html; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }
  function bot(html) {
    var t = add('msg-b', '<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(function () { t.innerHTML = html; box.scrollTop = box.scrollHeight; hablar(html); }, 550);
  }
  function ask(q) { add('msg-u', q.replace(/</g, '&lt;')); bot(responder(q)); }

  function toggle(open) {
    if (!open) { callar(); parar(); }
    panel.classList.toggle('open', open); fab.setAttribute('aria-expanded', open);
    if (open) { if (!started) { started = true; bot(RESPUESTAS[0].a); } setTimeout(function () { input.focus(); }, 300); }
  }
  fab.addEventListener('click', function () { toggle(!panel.classList.contains('open')); });
  panel.querySelector('.bot-x').addEventListener('click', function () { toggle(false); fab.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) toggle(false); });
  panel.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value.trim(); if (v) { ask(v); input.value = ''; } });
  panel.querySelectorAll('.bot-chips button').forEach(function (b) { b.addEventListener('click', function () { ask(b.textContent); }); });

  /* ---- Preguntar hablando (micrófono) ---- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, escuchando = false;
  function parar() { if (rec && escuchando) { try { rec.stop(); } catch (e) {} } }
  if (SR) {
    btnMic.hidden = false;
    btnMic.addEventListener('click', function () {
      if (escuchando) { parar(); return; }
      callar();
      rec = new SR(); rec.lang = 'es-MX'; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onstart = function () { escuchando = true; btnMic.classList.add('grabando'); input.placeholder = 'Te escucho…'; };
      rec.onresult = function (e) { var q = e.results[0][0].transcript.trim(); if (q) ask(q); };
      rec.onerror = function (e) {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') add('msg-b', 'Necesito permiso para usar el micrófono. Actívalo en tu navegador o escribe tu pregunta.');
      };
      rec.onend = function () { escuchando = false; btnMic.classList.remove('grabando'); input.placeholder = 'Escribe tu pregunta…'; };
      try { rec.start(); } catch (e) {}
    });
  }
})();
