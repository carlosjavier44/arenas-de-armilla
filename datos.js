/* ============================================================
   ARENAS DE ARMILLA — datos del partido
   ------------------------------------------------------------
   Este es el ÚNICO archivo que tienes que tocar cuando haya
   resultados nuevos. No hay ninguna API gratuita que cubra esta
   competición, así que esto sustituye a "buscar y reemplazar"
   en los 7 archivos HTML.

   Cuando se juegue la vuelta del sábado, cambia aquí:
   - resultadoIda / resultadoVuelta
   - estadoEliminatoria
   - fechaProximoPartido (al siguiente partido que toque)
   Guarda el archivo y todas las páginas se actualizan solas.
   ============================================================ */

window.ARENAS_DATOS = {

  // Fecha y hora del próximo partido (formato ISO, con la zona horaria de España +02:00 en verano)
  fechaProximoPartido: '2026-06-20T20:00:00+02:00',

  // Texto que se muestra sobre el marcador
  estadoEliminatoria: 'VUELTA · DECIDE EL ASCENSO',

  // Resultado de la ida (ya jugada)
  resultadoIda: '1–1',

  // Si ya se ha jugado la vuelta, pon aquí el resultado y cambia mostrarVuelta a true
  mostrarVuelta: false,
  resultadoVuelta: '',

  // Lugar y hora en texto, para el pie del marcador
  lugarProximoPartido: 'Sábado 20 de junio · 20:00h · Camp Municipal de Santa Eulària des Riu',

  // Posición y puntos en liga regular
  posicionLiga: '4.º',
  puntosLiga: '54'

};
