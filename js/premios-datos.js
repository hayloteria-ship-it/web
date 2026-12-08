/* TABLÓN DE PREMIOS · un bloque {…} por premio, separados por comas.
   La web los ordena sola por fecha (el más reciente primero), da igual en qué orden los escribas.
   Campos: sorteo (obligatorio), premio, detalle, fecha (texto que se ve), fechaISO (AAAA-MM-DD, para ordenar), imagen.
   La imagen del cartel se guarda en la carpeta  premios/  */
const tablonPremios = [
  { sorteo: "Lotería Nacional · Sorteo del Jueves", premio: "1.er premio · 69836", detalle: "Sorteo 61", fecha: "Jueves 5 de agosto de 2010", fechaISO: "2010-08-05", imagen: "premios/2010-08-05-nacional.png" },
  { sorteo: "Lotería Nacional · Sorteo del Jueves", premio: "2.º premio · 37.635 · 60.000 €", detalle: "", fecha: "Jueves 31 de octubre de 2024", fechaISO: "2024-10-31", imagen: "premios/2024-10-31-nacional.png" },
  { sorteo: "La Quiniela", premio: "44.994 €", detalle: "14 aciertos · Jornada 01/26", fecha: "Domingo 16 de agosto de 2026", fechaISO: "2026-08-16", imagen: "premios/2026-08-16-quiniela.png" },
  { sorteo: "La Quiniela", premio: "138.286 €", detalle: "Pleno al 15 · Jornada 26/09", fecha: "Domingo 6 de diciembre de 2009", fechaISO: "2009-12-06", imagen: "premios/2009-12-06-quiniela.png" },
  { sorteo: "El Quinigol", premio: "41.075 €", detalle: "6 aciertos · Jornada 45/23", fecha: "Domingo 12 de noviembre de 2023", fechaISO: "2023-11-12", imagen: "premios/2023-11-12-quinigol.png" },
  { sorteo: "Euromillones", premio: "58.439 €", detalle: "4 + 2 estrellas", fecha: "23 de diciembre de 2005", fechaISO: "2005-12-23", imagen: "premios/2005-12-23-euromillones.png" },
  { sorteo: "El Millón", premio: "1.000.000 €", detalle: "Semana 11/22", fecha: "Martes 15 de marzo de 2022", fechaISO: "2022-03-15", imagen: "premios/2022-03-15-elmillon.png" }
];
