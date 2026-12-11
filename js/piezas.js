/* Vista ampliada de diseños: toca una imagen con data-ampliar para verla en grande */
(function () {
  'use strict';
  var box, ultimo;
  function construir() {
    box = document.createElement('div');
    box.className = 'lb'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button class="lb-x" type="button" aria-label="Cerrar">&times;</button><img alt="">';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) { if (e.target !== box.querySelector('img')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) cerrar(); });
  }
  function abrir(b) {
    if (!box) construir();
    ultimo = b;
    var im = box.querySelector('img'); im.src = b.getAttribute('data-ampliar'); im.alt = b.getAttribute('aria-label') || '';
    box.hidden = false; document.body.classList.add('fm-open'); void box.offsetWidth; box.classList.add('on');
    box.querySelector('.lb-x').focus({ preventScroll: true });
  }
  function cerrar() {
    box.classList.remove('on');
    setTimeout(function () { box.hidden = true; document.body.classList.remove('fm-open'); if (ultimo) ultimo.focus({ preventScroll: true }); }, 250);
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ampliar]'); if (b) abrir(b); });
})();
