/* Verificación de edad al entrar: «¿Eres mayor de edad?».
   - «Sí, soy mayor de 18 años» -> se recuerda solo mientras la pestaña/ventana siga abierta (al volver a entrar se pregunta de nuevo).
   - «No, soy menor» -> mensaje de que hay que tener 18 años; no hay acceso mientras no se cierre el navegador. */
(function () {
  var CLAVE = 'edad_ok';
  try { localStorage.removeItem(CLAVE); } catch (e) {}   /* limpia el recuerdo antiguo de 24 h */
  function mayorRecordado() { try { return sessionStorage.getItem(CLAVE) === '1'; } catch (e) { return false; } }
  function esMenor() { try { return sessionStorage.getItem('edad_menor') === '1'; } catch (e) { return false; } }
  if (mayorRecordado() && !esMenor()) return;
  document.documentElement.classList.add('edad-pendiente');
  document.addEventListener('DOMContentLoaded', function () {
    var p = document.createElement('div');
    p.id = 'puerta-edad'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-labelledby', 'pe-t');
    function pregunta() {
      p.innerHTML = '<div class="pe-caja"><div class="pe-logo">LOTERIES <span>ST. PERE I ST. PAU</span></div>' +
        '<h2 id="pe-t">¿Eres mayor de edad?</h2>' +
        '<div class="pe-botones"><button type="button" class="pe-no">NO, SOY MENOR.</button><button type="button" class="pe-si">SÍ, SOY MAYOR DE 18 AÑOS.</button></div>' +
        '<p class="pe-nota">Esta web trata sobre juegos de azar. Solo para mayores de 18 años.</p></div>';
      p.querySelector('.pe-si').addEventListener('click', function () {
        try { sessionStorage.setItem(CLAVE, '1'); sessionStorage.removeItem('edad_menor'); } catch (e) {}
        document.documentElement.classList.remove('edad-pendiente');
        if (p.parentNode) p.parentNode.removeChild(p);
      });
      p.querySelector('.pe-no').addEventListener('click', function () { try { sessionStorage.setItem('edad_menor', '1'); sessionStorage.removeItem(CLAVE); } catch (e) {} bloqueo(); });
      setTimeout(function () { var b = p.querySelector('.pe-si'); if (b) b.focus(); }, 50);
    }
    function bloqueo() {
      p.innerHTML = '<div class="pe-caja"><div class="pe-logo">LOTERIES <span>ST. PERE I ST. PAU</span></div>' +
        '<h2 id="pe-t">Lo sentimos</h2><p class="pe-lo">Debes tener 18 años para acceder a esta web.</p>' +
        '<p class="pe-nota">El juego es un riesgo. <a href="https://www.juegoseguro.es" target="_blank" rel="noopener">www.juegoseguro.es</a></p></div>';
    }
    if (esMenor()) bloqueo(); else pregunta();
    document.body.appendChild(p);
  });
})();
