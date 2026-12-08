/* Aviso obligatorio de juego seguro (al pie de todas las páginas).
   Resolución de 18 de septiembre de 2026 de la Dirección General de Ordenación del Juego (BOE núm. 248, 6/10/2026, BOE-A-2026-20745),
   aplicable desde el 5 de diciembre de 2026, y nota informativa de SELAE a la Red de Ventas de 6/11/2026. Sustituye al antiguo «Juega con responsabilidad».
   Formato web (anexo I de la resolución): línea 1 = mensaje de riesgo (uno de los tres, alternados), línea 2 = «Solo para mayores de 18 años»,
   última línea = www.juegoseguro.es (enlace). Fondo blanco, texto negro Helvetica bold, marco negro de 18 px + borde blanco de 2 px.
   La versión abreviada «El juego es un riesgo» solo está permitida en soportes físicos pequeños, por eso aquí no se usa. */
(function () {
  var MENSAJES = [
    'La ludopatía es un riesgo del juego',
    'La probabilidad de ser un jugador que pierde dinero es del 75\u00a0%',
    'Las pérdidas del total de jugadores superan en 4 veces sus ganancias'
  ];
  var n;
  try { n = (parseInt(localStorage.getItem('aviso_juego_n') || '-1', 10) + 1) % 3; localStorage.setItem('aviso_juego_n', n); }
  catch (e) { n = Math.floor(Math.random() * 3); }          // alterna los tres mensajes de forma equitativa
  function html() {
    return '<a class="aviso-juego" href="https://www.juegoseguro.es" target="_blank" rel="noopener" title="Juego seguro · Dirección General de Ordenación del Juego">' +
      '<span class="aj-1">' + MENSAJES[n] + '</span>' +
      '<span class="aj-2">Solo para mayores de 18 años</span>' +
      '<span class="aj-3">www.juegoseguro.es</span></a>';
  }
  // Ventana emergente de bienvenida: solo al entrar en la web (una vez por visita), 5 segundos, con cruz para cerrarla.
  function emergente() {
    var raiz = document.documentElement;
    if (raiz.classList.contains('edad-pendiente')) {          // primero la pregunta de edad; el aviso sale al aceptarla
      var mo = new MutationObserver(function () { if (!raiz.classList.contains('edad-pendiente')) { mo.disconnect(); emergente(); } });
      mo.observe(raiz, { attributes: true, attributeFilter: ['class'] });
      return;
    }
    try { if (sessionStorage.getItem('aviso_inicio_visto')) return; sessionStorage.setItem('aviso_inicio_visto', '1'); } catch (e) {}
    var o = document.createElement('div');
    o.id = 'aviso-inicio';
    o.innerHTML = '<div class="ai-caja">' + html() + '<button type="button" class="ai-cerrar" aria-label="Cerrar">\u00d7</button></div>';
    document.body.appendChild(o);
    function cerrar() { o.classList.add('oculto'); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 450); }
    o.querySelector('.ai-cerrar').addEventListener('click', cerrar);
    setTimeout(cerrar, 5000);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var pie = document.getElementById('aviso-pie');
    if (pie) pie.innerHTML = html();
    emergente();
  });
})();
