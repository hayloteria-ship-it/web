/* Enlaces a los resultados oficiales de Loterías y Apuestas del Estado (SELAE).
   La web calcula sola la fecha del último sorteo de cada juego y abre la página oficial con ese resultado.
   No consulta nada por programa: lo abre el navegador de quien visita la web.
   dias: 0=domingo … 6=sábado · h: hora a partir de la cual se da por publicado el resultado del mismo día */
var OFICIAL = {
  BASE: 'https://www.loteriasyapuestas.es/f/loterias/resultados/',
  JUEGOS: {
    EMIL:     {f: 'euromillones', id: 'EMIL', dias: [2, 5], h: 23},
    PRIM:     {f: 'primitiva',    id: 'LAPR', dias: [1, 4, 6], h: 23},
    BONO:     {f: 'bonoloto',     id: 'BONO', dias: [1, 2, 3, 4, 5, 6], h: 23},
    ELGR:     {f: 'gordo',        id: 'ELGR', dias: [0], h: 23},
    EDREAMS:  {f: 'eurodreams',   id: 'EDMS', dias: [1, 4], h: 23},
    LNAL:     {f: 'lnac',         id: 'LNAC', dias: [4, 6], h: 23, hSabado: 14,
               especiales: {'22/12': 15, '06/01': 15}},          // Navidad y Niño
    LOTO:     {f: 'lototurf',     id: 'LOTU', dias: [0], h: 23},
    QPLUS:    {f: 'quintuple',    id: 'QUPL', dias: [0], h: 23},
    QUINIELA: {f: 'quiniela',     id: 'LAQU', dias: [0], h: 23},
    QUINIGOL: {f: 'quinigol',     id: 'QGOL', dias: [0], h: 23}
  },
  /* Cambios de calendario de un año concreto (aaaammdd): sorteos que no se celebran y sorteos extraordinarios.
     Ej.: el 5/12/2026 (sábado) no hubo Lotería Nacional; se celebró el domingo 6/12 a las 21:00 (Día de la Constitución). */
  CAMBIOS: {
    LNAL: {quitar: ['20261205'], anadir: {'20261206': 23}}
  },
  dosCifras: function (n) { return (n < 10 ? '0' : '') + n; },
  clave8: function (d) { return '' + d.getFullYear() + OFICIAL.dosCifras(d.getMonth() + 1) + OFICIAL.dosCifras(d.getDate()); },
  /* Fecha (Date) del último sorteo ya celebrado y publicado */
  ultimaFecha: function (juego, ahora) {
    var g = OFICIAL.JUEGOS[juego]; if (!g) return null;
    ahora = ahora || new Date();
    for (var i = 0; i < 15; i++) {
      var d = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() - i);
      var clave = OFICIAL.dosCifras(d.getDate()) + '/' + OFICIAL.dosCifras(d.getMonth() + 1);
      var hora = null, c = OFICIAL.CAMBIOS[juego] || {}, k8 = OFICIAL.clave8(d);
      if (c.anadir && c.anadir[k8] != null) hora = c.anadir[k8];
      else if (c.quitar && c.quitar.indexOf(k8) >= 0) continue;
      else if (g.especiales && g.especiales[clave] != null) hora = g.especiales[clave];
      else if (g.dias.indexOf(d.getDay()) >= 0) hora = (d.getDay() === 6 && g.hSabado) ? g.hSabado : g.h;
      if (hora == null) continue;
      if (i > 0 || ahora.getHours() >= hora) return d;
    }
    return null;
  },
  /* Sorteo anterior al último (por si el último sale vacío por un cambio de calendario) */
  anteriorFecha: function (juego, ahora) {
    var u = OFICIAL.ultimaFecha(juego, ahora);
    return u ? OFICIAL.ultimaFecha(juego, new Date(u.getFullYear(), u.getMonth(), u.getDate() - 1, 23, 59)) : null;
  },
  urlFecha: function (juego, d) {
    var g = OFICIAL.JUEGOS[juego];
    if (!g || !d) return 'https://www.loteriasyapuestas.es/';
    return OFICIAL.BASE + g.f + '.html?game_id=' + g.id + '&fecha_sorteo=' + OFICIAL.clave8(d);
  },
  url: function (juego, ahora) { return OFICIAL.urlFecha(juego, OFICIAL.ultimaFecha(juego, ahora)); },
  texto: function (d) {
    var dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    return d ? dias[d.getDay()] + ' ' + OFICIAL.dosCifras(d.getDate()) + '/' + OFICIAL.dosCifras(d.getMonth() + 1) + '/' + d.getFullYear() : '';
  },
  /* "Jueves, 3 de diciembre de 2026" o "03/12/2026" -> Date */
  leerFecha: function (t) {
    if (!t) return null;
    var m = String(t).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    var meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    m = String(t).toLowerCase().match(/(\d{1,2}) de ([a-záéíóú]+) de (\d{4})/);
    if (m && meses.indexOf(m[2]) >= 0) return new Date(+m[3], meses.indexOf(m[2]), +m[1]);
    return null;
  },
  /* true si el resultado guardado es el del último sorteo */
  alDia: function (juego, fechaGuardada, ahora) {
    var g = OFICIAL.leerFecha(fechaGuardada), u = OFICIAL.ultimaFecha(juego, ahora);
    return !!(g && u && g.getTime() >= u.getTime());
  },
  /* true si el bote guardado es de un sorteo que aún no se ha celebrado */
  boteVigente: function (fechaSorteo, ahora) {
    var d = OFICIAL.leerFecha(fechaSorteo); ahora = ahora || new Date();
    if (!d) return false;
    var hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    return d.getTime() > hoy.getTime() || (d.getTime() === hoy.getTime() && ahora.getHours() < 21);
  },
  boton: function (juego, texto) {
    var a = OFICIAL.anteriorFecha(juego);
    return '<a class="btn-oficial" href="' + OFICIAL.url(juego) + '" target="_blank" rel="noopener">' + (texto || 'Ver resultado oficial') + ' ↗</a>' +
      (a ? '<a class="oficial-anterior" href="' + OFICIAL.urlFecha(juego, a) + '" target="_blank" rel="noopener">¿Sale vacío? Ver sorteo del ' +
        OFICIAL.texto(a) + '</a>' : '');
  }
};
