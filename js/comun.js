/* Configuración común. Cambia aquí el número de WhatsApp (prefijo país + número, sin espacios). */
var WA_NUMERO = '34977201775';
var WA_PATH = 'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.405.003 11.95.003c3.172.001 6.155 1.234 8.397 3.477 2.243 2.243 3.473 5.228 3.472 8.401-.004 6.602-5.349 11.947-11.896 11.947-1.996-.001-3.957-.502-5.709-1.458L0 24zm6.59-4.846c1.66.986 3.488 1.505 5.352 1.506 5.489 0 9.954-4.466 9.957-9.959.002-2.661-1.034-5.163-2.917-7.047C17.158 1.83 14.654.793 11.95.793c-5.49 0-9.954 4.465-9.957 9.958-.001 1.92.501 3.791 1.454 5.452L2.44 21.808l5.807-1.522zm9.362-7.143c-.22-.11-1.299-.641-1.501-.714-.201-.073-.349-.11-.496.11-.147.221-.567.714-.696.862-.128.147-.257.165-.477.055-.22-.11-.93-.343-1.771-1.093-.654-.583-1.095-1.304-1.223-1.524-.128-.22-.014-.339.096-.448.099-.099.221-.257.332-.385.11-.128.147-.22.221-.367.073-.147.037-.275-.018-.385-.055-.11-.496-1.196-.68-1.642-.18-.432-.362-.373-.496-.38l-.422-.008c-.147 0-.385.055-.587.275-.201.221-.77.752-.77 1.834 0 1.082.788 2.128.898 2.275.11.147 1.55 2.366 3.754 3.316.524.226.934.361 1.254.463.526.167 1.004.143 1.381.086.42-.063 1.299-.532 1.482-1.046.183-.514.183-.954.128-1.046-.055-.092-.201-.147-.421-.257z';
var WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + WA_PATH + '"/></svg>';
function abrirWhatsApp(msg) {
  window.open('https://wa.me/' + WA_NUMERO + '?text=' + encodeURIComponent(msg), '_blank');
}
document.addEventListener('DOMContentLoaded', function () {
  var f = document.querySelector('.wa-float');
  if (f) { f.href = 'https://wa.me/' + WA_NUMERO; f.target = '_blank'; f.rel = 'noopener'; f.innerHTML = WA_SVG; }
  var ic = document.getElementById('ws-ico'); if (ic) ic.innerHTML = '<path d="' + WA_PATH + '"/>';
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + WA_NUMERO; a.target = '_blank'; a.rel = 'noopener'; });
  var b = document.querySelector('.menu-btn'), n = document.querySelector('.site-nav');
  if (b && n) {
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') { n.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  }
});
