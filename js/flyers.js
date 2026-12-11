/* Flyers de especialidades: al presionar uno se anima (rebote) y se abre en grande
   volando desde su posición (efecto FLIP con giro 3D). Esc, clic fuera o la X lo cierran. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var modal, last;

  function build() {
    modal = document.createElement('div');
    modal.className = 'flyer-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.hidden = true;
    modal.innerHTML = '<button class="fm-close" aria-label="Cerrar">&times;</button>' +
      '<figure><img class="fm-img" alt=""><div class="fm-bar"><a class="btn btn-primary" href="#">Ver detalles <i data-i="arrow-right"></i></a>' +
      '<a class="btn btn-white" href="#">Inscríbete hoy</a></div></figure>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    modal.querySelector('.fm-close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  }

  function pageRoot() { return (document.body.getAttribute('data-root') || ''); }

  function open(btn) {
    if (!modal) build();
    last = btn;
    var img = modal.querySelector('.fm-img'), src = btn.getAttribute('data-flyer'), title = btn.getAttribute('data-title') || 'Especialidad';
    var slug = title.toLowerCase().replace('á', 'a').replace('í', 'i');
    var root = pageRoot();
    var links = modal.querySelectorAll('.fm-bar a');
    links[0].href = (root ? '' : 'paginas/') + 'especialidades.html#' + (slug.indexOf('inform') === 0 ? 'informatica' : 'agropecuario');
    links[1].href = (root ? '' : 'paginas/') + 'inscripciones.html';
    img.alt = 'Flyer de ' + title;
    modal.hidden = false;
    document.body.classList.add('fm-open');
    if (window.IDI) IDI.hydrateIcons(modal);

    function go() {
      var from = btn.getBoundingClientRect(), to = img.getBoundingClientRect();
      if (!reduce && to.width) {
        var dx = (from.left + from.width / 2) - (to.left + to.width / 2),
            dy = (from.top + from.height / 2) - (to.top + to.height / 2),
            s = from.width / to.width;
        img.style.transition = 'none';
        img.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ') rotateY(-90deg)';
        img.getBoundingClientRect();
        requestAnimationFrame(function () {
          img.style.transition = '';
          img.style.transform = 'none';
        });
      }
      modal.classList.add('on');
      modal.querySelector('.fm-close').focus({ preventScroll: true });
    }
    img.onload = go;
    img.src = src;
    if (img.complete && img.naturalWidth) go();
  }

  function close() {
    if (!modal || modal.hidden) return;
    var img = modal.querySelector('.fm-img');
    modal.classList.remove('on');
    if (!reduce && last) {
      var from = last.getBoundingClientRect(), to = img.getBoundingClientRect();
      var dx = (from.left + from.width / 2) - (to.left + to.width / 2),
          dy = (from.top + from.height / 2) - (to.top + to.height / 2);
      img.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + (from.width / to.width) + ') rotateY(90deg)';
    }
    setTimeout(function () {
      modal.hidden = true; img.style.transform = ''; document.body.classList.remove('fm-open');
      if (last) last.focus({ preventScroll: true });
    }, reduce ? 0 : 560);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.flyer[data-flyer]');
    if (!b) return;
    if (reduce) return open(b);
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    setTimeout(function () { open(b); }, 260);
  });
})();
