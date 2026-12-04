// =====================================================================
// POLI SPACE — Guardar y cargar el viaje en el navegador (localStorage)
// Así se puede cerrar el juego y continuar después en el mismo computador.
// =====================================================================

const CLAVE_GUARDADO = "polispace-partida-corta-v1"; // distinta de la versión larga, para no mezclar avances

// Cómo empieza un viaje nuevo.
function estadoInicial() {
  return {
    apodo: "",
    pantalla: "portada",
    mision: 1,          // misión de la bitácora en la que va el jugador (1 a 25)
    respuestas: {},     // { 1: "A", 2: "D", ... }
    resultado: null,    // personaje asignado (se llena al terminar la bitácora)
    planetasSalvados: [],  // planetas salvados, en el orden en que se salvaron
    planetaActual: null,   // planeta que se está visitando
    ultimoCambio: null,    // último planeta salvado: su sala de la nave se ilumina al volver
    decisionClave: null,   // en el planeta de origen: "crecimiento" o "camino" (camino abierto)
    vitalia: null,         // avance del reto final de Vitalia-7 (fase, palabras halladas, tablero, plan)
    escenas: [],           // respuestas en las escenas de la Polinave: { escena, tipo de Holland }
    cierre: null           // cierre de la bitácora: orden de valores, planeta de la misión 27 y pregunta abierta
  };
}

function cargarPartida() {
  try {
    const texto = localStorage.getItem(CLAVE_GUARDADO);
    return texto ? JSON.parse(texto) : null;
  } catch (error) {
    return null; // si el navegador no deja guardar, el juego sigue funcionando sin guardar
  }
}

function guardarPartida(estado) {
  try {
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(estado));
  } catch (error) {
    // no se pudo guardar: no pasa nada grave
  }
}

function borrarPartida() {
  try {
    localStorage.removeItem(CLAVE_GUARDADO);
  } catch (error) {
    // nada que hacer
  }
}
