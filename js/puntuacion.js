// =====================================================================
// POLI SPACE — Clave de puntuación de la bitácora (sección 8 del documento)
// Recibe las respuestas { 1: "A", 2: "C", ... } y dice qué personaje sale.
// =====================================================================

// Busca el módulo al que pertenece una misión.
function moduloDeMision(numero) {
  return MODULOS.find(function (m) { return m.misiones.indexOf(numero) !== -1; });
}

// Calcula el resultado de la bitácora.
// Devuelve:
//   puntos, vocacion, interes  → puntos por área (para revisar)
//   ravenAciertos              → de 0 a 5 (solo ajusta la dificultad)
//   (Se cuentan las misiones de MISIONES_BITACORA: 10 de intereses y vocación y 5 acertijos.)
//   nivel                      → "apoyo", "normal" o "reto"
//   principal                  → área del personaje (o null si el jugador debe elegir)
//   candidatos                 → áreas empatadas entre las que el jugador elige (si hace falta)
//   complementarias            → área(s) complementaria(s)
//   empatadas                  → áreas que estuvieron empatadas en puntos (se usa en la misión 27)
function calcularResultado(respuestas) {
  const puntos = {}, vocacion = {}, interes = {};
  ORDEN_AREAS.forEach(function (a) { puntos[a] = 0; vocacion[a] = 0; interes[a] = 0; });

  let ravenAciertos = 0;

  // Solo cuentan las 15 misiones de la bitácora corta (MISIONES_BITACORA).
  MISIONES.forEach(function (mision) {
    if (MISIONES_BITACORA.indexOf(mision.n) === -1) return;
    const letra = respuestas[mision.n];
    if (!letra) return;

    // Misiones Raven: solo se cuentan los aciertos, no suman a ningún área.
    if (mision.tipo === "raven") {
      if (letra === mision.correcta) ravenAciertos++;
      return;
    }

    // Misiones de intereses y aptitudes: 1 punto al área de la letra (Tabla 1).
    const area = moduloDeMision(mision.n).letras[letra];
    puntos[area]++;
    if (MISIONES_VOCACION.indexOf(mision.n) !== -1) vocacion[area]++;
    if (MISIONES_INTERES.indexOf(mision.n) !== -1) interes[area]++;
  });

  // Ordenar las áreas: primero por puntos; si empatan, por vocación; si siguen, por interés.
  // (Así se aplican los criterios de desempate "en orden hasta que una quede por encima".)
  function comparar(a, b) {
    if (puntos[b] !== puntos[a]) return puntos[b] - puntos[a];
    if (vocacion[b] !== vocacion[a]) return vocacion[b] - vocacion[a];
    return interes[b] - interes[a];
  }
  function empatanEnTodo(a, b) { return comparar(a, b) === 0; }

  const ordenadas = ORDEN_AREAS.slice().sort(comparar);

  // Grupo 1: las áreas que siguen empatadas en el primer lugar después de los tres criterios.
  const primerGrupo = ordenadas.filter(function (a) { return empatanEnTodo(a, ordenadas[0]); });

  let principal = null;
  let candidatos = [];
  let complementarias = [];

  if (primerGrupo.length === 1) {
    principal = primerGrupo[0];
    // Segundo lugar: el área siguiente. Si sigue empatada con otras después de los criterios,
    // todas quedan como complementarias (propuesta anotada en CLAUDE.md).
    const resto = ordenadas.slice(1);
    complementarias = resto.filter(function (a) { return empatanEnTodo(a, resto[0]); });
  } else {
    // Empate que los criterios no resuelven: el jugador elige entre los personajes empatados.
    // Las demás áreas empatadas quedan como complementarias (se completa en elegirPersonaje).
    candidatos = primerGrupo;
  }

  // Áreas que estuvieron empatadas en puntos en el primer o en el segundo lugar.
  function conPuntaje(valor) { return ORDEN_AREAS.filter(function (a) { return puntos[a] === valor; }); }
  let empatadas = conPuntaje(puntos[ordenadas[0]]);          // empate en el primer lugar
  if (empatadas.length === 1) empatadas = conPuntaje(puntos[ordenadas[1]]); // si no, en el segundo
  if (empatadas.length === 1) empatadas = [];                // no hubo empate

  return {
    puntos: puntos,
    vocacion: vocacion,
    interes: interes,
    ravenAciertos: ravenAciertos,
    nivel: nivelDificultad(ravenAciertos),
    principal: principal,
    candidatos: candidatos,
    complementarias: complementarias,
    empatadas: empatadas
  };
}

// Cuando el jugador elige entre personajes empatados: el elegido es el principal
// y las demás áreas empatadas quedan como complementarias.
function elegirPersonaje(resultado, areaElegida) {
  const nuevo = Object.assign({}, resultado);
  nuevo.principal = areaElegida;
  nuevo.complementarias = resultado.candidatos.filter(function (a) { return a !== areaElegida; });
  nuevo.elegidoPorJugador = true;
  return nuevo;
}

// Dificultad según los aciertos Raven (propuesta anotada en CLAUDE.md).
function nivelDificultad(aciertos) {
  if (aciertos <= 2) return "apoyo";
  if (aciertos === 3) return "normal";
  return "reto";
}
