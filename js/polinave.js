// =====================================================================
// POLI SPACE — La Polinave (pantalla central) y la visita a cada planeta
// La nave empieza a media luz; cada planeta salvado ilumina y cambia una sala.
// Recorrido de un planeta: historia → minijuego → recompensa → vuelta a la nave.
// =====================================================================

// Cada minijuego terminado se registra aquí (por ejemplo, js/minijuegos/sigma.js).
// Es una función que devuelve el HTML de su pantalla.
const MINIJUEGOS = {};

// ---------- Ayudas ----------
function estaSalvado(id) {
  return estado.planetasSalvados.indexOf(id) !== -1;
}

function cuantosLibresSalvados() {
  return PLANETAS_LIBRES.filter(estaSalvado).length;
}

// Vitalia-7 se abre solo cuando los cinco primeros planetas están a salvo.
function vitaliaAbierto() {
  return cuantosLibresSalvados() === PLANETAS_LIBRES.length;
}

function puedeVisitar(id) {
  if (!PLANETAS[id]) return false;
  return id !== PLANETA_FINAL || vitaliaAbierto();
}

// Planeta de origen del personaje del jugador (por ejemplo, "aethel-mind" para Lirat).
function planetaDeOrigen() {
  const p = PERSONAJES[AREAS[estado.resultado.principal].personaje];
  return Object.keys(PLANETAS).filter(function (id) { return PLANETAS[id].nombre === p.planeta; })[0];
}

function personajeJugador() {
  return PERSONAJES[AREAS[estado.resultado.principal].personaje];
}

// ---------------------------------------------------------------------
// Pantalla central: la Polinave
// ---------------------------------------------------------------------
PANTALLAS.polinave = function () {
  const salvados = cuantosLibresSalvados();
  const todoListo = estaSalvado(PLANETA_FINAL);
  let mensaje;
  if (estado.ultimoCambio) {
    const pl = PLANETAS[estado.ultimoCambio];
    mensaje = `<p class="aviso-cambio"><strong>✨ La Polinave cambió gracias a: ${pl.recompensa}.</strong> ${pl.cambio}</p>`;
  } else if (salvados === 0) {
    mensaje = `<p>La Polinave está <strong>casi vacía y a media luz</strong>: cada planeta que salves la cambiará.</p>`;
  } else {
    mensaje = "";
  }
  let guia;
  if (todoListo) {
    guia = "¡Los seis planetas están a salvo! La Polinave brilla completa. Ya puedes cerrar tu bitácora de viaje.";
  } else if (vitaliaAbierto()) {
    guia = "¡Los cinco planetas están a salvo! Ya puedes viajar a Vitalia-7, el reto final.";
  } else {
    guia = "Elige un planeta, en el orden que quieras. Vitalia-7 se abre cuando salves los cinco.";
  }

  return `
  <section class="pantalla">
    <div class="mision-cabecera"><span></span>${botonSonido()}</div>
    <p class="antetitulo">Centro de operaciones de la tripulación</p>
    <h2 class="titulo">La Polinave</h2>
    <div class="tarjeta texto-historia">
      ${mensaje}
      <p>${guia}</p>
      ${todoListo ? `<div class="botones">
        <button class="boton" data-accion="irCierre" data-valor="${estado.cierre && estado.cierre.terminado ? "ficha" : "cierre-inicio"}">
          📓 ${estado.cierre && estado.cierre.terminado ? "Ver mi ficha de resultado" : "Cerrar la bitácora de viaje"} →</button>
      </div>` : ""}
    </div>
    ${estado.ultimoCambio
      ? dibujoNave() + `<h3 class="subtitulo-seccion">🚀 ¿A dónde vamos ahora?</h3>` + mapaPlanetas()
      : `<h3 class="subtitulo-seccion">🚀 ¿A dónde vamos?</h3>` + mapaPlanetas() +
        `<h3 class="subtitulo-seccion">Así va la Polinave</h3>` + dibujoNave()}
    <div class="navegacion">
      <button class="boton secundario" data-accion="irResultado">← Mi personaje</button>
      <button class="boton secundario" data-accion="verImagen" data-valor="imagenes/escenas/polinave.png"
              data-alt="Ficha de la Polinave: vistas, niveles y espacios">Ver ficha de la Polinave</button>
      <button class="boton secundario" data-accion="portada">Portada</button>
    </div>
  </section>`;
};

// ---------- Dibujo de la nave (corte lateral con dos niveles) ----------
function dibujoNave() {
  const cynibe = estaSalvado("cynibe");
  const albuca = estaSalvado("albuca");

  // Paneles solares (se encienden con Cynibe)
  const paneles = `
    <div class="paneles ${cynibe ? "encendidos" : ""}">
      <span class="panel"></span><span class="panel"></span><span class="panel"></span><span class="panel"></span>
      <span class="paneles-texto">${cynibe ? "☀️ Paneles solares encendidos" : "Paneles solares apagados"}</span>
    </div>`;

  // Pasillos: chatarra hasta salvar Cynibe; enredadera desde que se salva Albuca
  const partes = [];
  if (!cynibe) partes.push("🔌🔩⚙️ Cables y chatarra por todas partes");
  else partes.push("Pasillos despejados");
  if (albuca) partes.push("🌿 La enredadera crece por las paredes");
  const nuevoPasillo = estado.ultimoCambio === "cynibe" || estado.ultimoCambio === "albuca";
  const pasillo = `
    <div class="pasillo ${albuca ? "con-enredadera" : ""} ${nuevoPasillo ? "nueva" : ""}">
      <span class="pasillo-nombre">Pasillos</span> ${partes.join(" · ")}
    </div>`;

  function cubierta(nivel, titulo) {
    const salas = SALAS_NAVE.filter(function (s) { return s.nivel === nivel; }).map(dibujoSala).join("");
    return `
      <div class="cubierta">
        <p class="cubierta-titulo">${titulo}</p>
        <div class="salas salas-${nivel}">${salas}</div>
      </div>`;
  }

  return `
    <figure class="nave-marco">
      <div class="nave" role="group" aria-label="Corte lateral de la Polinave con sus dos niveles">
        ${paneles}
        ${cubierta(2, "Nivel 2 · Operación y convivencia")}
        ${pasillo}
        ${cubierta(1, "Nivel 1 · Soporte y descanso")}
      </div>
    </figure>`;
}

function dibujoSala(sala) {
  const encendida = estaSalvado(sala.planeta);
  const nueva = encendida && estado.ultimoCambio === sala.planeta;
  const pl = PLANETAS[sala.planeta];
  return `
    <div class="sala ${encendida ? "encendida" : "apagada"} ${nueva ? "nueva" : ""}" style="--c:${pl.color}">
      ${nueva ? `<span class="sello-nuevo">✨ ¡Cambió!</span>` : ""}
      <span class="sala-iconos" aria-hidden="true">${encendida ? sala.iconoDespues : sala.iconoAntes}</span>
      <strong class="sala-nombre">${sala.nombre}</strong>
      <span class="sala-estado">${encendida ? sala.despues : sala.antes}</span>
      ${encendida ? "" : `<span class="sala-pista">Se transforma en ${pl.nombre}</span>`}
    </div>`;
}

// ---------- Mapa de planetas ----------
function mapaPlanetas() {
  const origen = planetaDeOrigen();
  const ids = PLANETAS_LIBRES.concat([PLANETA_FINAL]);
  const tarjetas = ids.map(function (id) {
    const pl = PLANETAS[id];
    const salvado = estaSalvado(id);
    const bloqueado = !puedeVisitar(id);
    let estadoTexto;
    if (salvado) estadoTexto = pl.palabra ? `✓ Salvado · 🔑 <b class="palabra-mini">${pl.palabra}</b>` : "✓ Salvado";
    else if (bloqueado) {
      const faltan = PLANETAS_LIBRES.length - cuantosLibresSalvados();
      estadoTexto = `🔒 Bloqueado: falta${faltan === 1 ? "" : "n"} ${faltan} planeta${faltan === 1 ? "" : "s"} por salvar`;
    } else if (id === PLANETA_FINAL) estadoTexto = "★ Reto final: ¡abierto!";
    else estadoTexto = "Por salvar";
    const clase = salvado ? "salvado" : bloqueado ? "bloqueado" : "disponible";
    return `
      <button class="destino ${clase}" style="--c:${pl.color}" data-accion="visitarPlaneta" data-valor="${id}"
              ${bloqueado ? "disabled" : ""}>
        <img src="${pl.mini}" alt="" loading="lazy">
        <span class="destino-texto">
          <strong class="destino-nombre">${pl.nombre}</strong>
          <span class="destino-ods">${pl.ods}</span>
          ${id === origen ? `<span class="destino-origen">⭐ Planeta de origen de ${personajeJugador().nombre}</span>` : ""}
          <span class="destino-estado">${estadoTexto}</span>
        </span>
      </button>`;
  }).join("");
  return `<div class="mapa">${tarjetas}</div>`;
}

ACCIONES.visitarPlaneta = function (boton) {
  const id = boton.dataset.valor;
  if (!puedeVisitar(id)) return;
  estado.planetaActual = id;
  estado.ultimoCambio = null; // al salir de la nave, el aviso del último cambio ya se vio
  vinetasVistas = 1;
  sonar("avanzar");
  ir("planeta");
};

ACCIONES.volverPolinave = function () { ir("polinave"); };

// ---------------------------------------------------------------------
// Llegada a un planeta: historia y misión
// ---------------------------------------------------------------------
// La historia se cuenta en viñetas que aparecen una por una (VINETAS en datos.js).
let vinetasVistas = 1;

function quienHabla(idPlaneta) {
  const v = VINETAS[idPlaneta];
  if (v.quien === "zanarah") return { nombre: "Zánarah", avatar: VITALIA.zanarah.avatar, yo: false };
  const p = PERSONAJES[v.quien];
  return { nombre: p.nombre, avatar: p.avatar, yo: AREAS[estado.resultado.principal].personaje === v.quien };
}

PANTALLAS.planeta = function () {
  const id = estado.planetaActual;
  const pl = PLANETAS[id];
  const v = VINETAS[id];
  const salvado = estaSalvado(id);
  const esOrigen = id === planetaDeOrigen();
  const esFinal = id === PLANETA_FINAL;
  const total = v.globos.length + 1; // las viñetas de la historia y la del personaje
  if (salvado) vinetasVistas = total;
  const h = quienHabla(id);

  const vinetas = v.globos.map(function (g, i) {
    if (i >= vinetasVistas) return "";
    return `
      <div class="vineta${i === vinetasVistas - 1 ? " nueva" : ""}">
        ${i === 0 ? `<img class="vineta-fondo" src="${pl.mini}" alt="">` : ""}
        <span class="vineta-icono" aria-hidden="true">${g[0]}</span>
        <p>${g[1]}</p>
      </div>`;
  }).join("");
  const vinetaPersonaje = vinetasVistas >= total ? `
      <div class="vineta vineta-personaje${vinetasVistas === total ? " nueva" : ""}">
        <img class="vineta-avatar" src="${h.avatar}" alt="${h.nombre}">
        <p class="burbuja"><strong>${h.yo ? "Tú (" + h.nombre + ")" : h.nombre}:</strong> «${v.dice}»</p>
      </div>` : "";
  const completa = vinetasVistas >= total;

  return `
  <section class="pantalla planeta-comic" style="--area:${pl.color}">
    <p class="antetitulo">${esFinal ? "Reto final" : "Destino"}</p>
    <h2 class="titulo">${pl.nombre}</h2>
    <div class="fila-centro">
      <span class="chip">${pl.ods}</span>
      <button class="boton-mini" data-accion="verImagen" data-valor="${pl.imagen}"
              data-alt="Ficha del planeta ${pl.nombre}">🔍 Ficha del planeta</button>
    </div>
    ${esOrigen ? `<p class="aviso-origen">⭐ Es el planeta de origen de ${personajeJugador().nombre}: aquí te espera un momento clave.</p>` : ""}
    <div class="comic" aria-live="polite">${vinetas}${vinetaPersonaje}</div>
    ${completa ? `
    <div class="tarjeta mision-planeta mision-corta${salvado ? "" : " nueva"}">
      <p class="mision-etiqueta">${esFinal ? "🌟 Reto final" : "🎯 Tu misión"}: ${pl.minijuego}</p>
      <p>${v.mision}</p>
      ${salvado ? `<p class="nota">✓ Ya salvaste este planeta y ganaste: ${pl.recompensa}.</p>` : ""}
    </div>` : ""}
    <div class="navegacion">
      <button class="boton secundario" data-accion="volverPolinave">← Polinave</button>
      ${!completa
        ? `<button class="boton" data-accion="siguienteVineta">Siguiente ▸</button>`
        : salvado ? "" : `<button class="boton" data-accion="empezarMinijuego">${esFinal ? "¡Al reto final! 🚀" : "¡A la misión! 🚀"}</button>`}
    </div>
  </section>`;
};

ACCIONES.siguienteVineta = function () {
  vinetasVistas++;
  sonar("elegir");
  dibujar('[data-accion="siguienteVineta"], [data-accion="empezarMinijuego"]');
  const sec = app.querySelector(".pantalla");
  if (sec) sec.classList.add("quieta");
};

ACCIONES.empezarMinijuego = function () { ir("minijuego"); };

// ---------------------------------------------------------------------
// Minijuego (provisional): los minijuegos se construyen en las siguientes piezas.
// El botón "solo para probar" permite ver cómo cambia la nave mientras tanto.
// ---------------------------------------------------------------------
PANTALLAS.minijuego = function () {
  if (MINIJUEGOS[estado.planetaActual]) return MINIJUEGOS[estado.planetaActual]();
  const pl = PLANETAS[estado.planetaActual];
  return `
  <section class="pantalla" style="--area:${pl.color}">
    <p class="antetitulo">${pl.nombre}</p>
    <h2 class="titulo">${pl.minijuego}</h2>
    <div class="tarjeta texto-historia">
      <p>Esta misión todavía se está construyendo. 🛠️</p>
      <p class="nota">Mientras tanto, puedes marcar el planeta como salvado para ver cómo cambia la Polinave.
      Este botón es solo para probar y se quitará cuando la misión esté lista.</p>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="volverPlaneta">← Volver a ${pl.nombre}</button>
      <button class="boton boton-prueba" data-accion="salvarPlaneta">🧪 Marcar como salvado (solo para probar)</button>
    </div>
  </section>`;
};

ACCIONES.volverPlaneta = function () { ir("planeta"); };

// Se llama cuando el jugador gana el minijuego (o con el botón de prueba).
// En el planeta de origen del personaje, primero viene el momento clave.
ACCIONES.salvarPlaneta = function () {
  const id = estado.planetaActual;
  if (!estaSalvado(id)) estado.planetasSalvados.push(id);
  if (id === planetaDeOrigen() && !estado.decisionClave) ir("momento");
  else ir("recompensa");
};
ACCIONES.ganarMinijuego = ACCIONES.salvarPlaneta;

// ---------------------------------------------------------------------
// Momento clave y decisión clave (solo en el planeta de origen del personaje)
// Las dos opciones llevan a finales distintos; ninguna es un fracaso.
// ---------------------------------------------------------------------
let decisionElegida = null; // opción marcada antes de confirmar

PANTALLAS.momento = function () {
  const pl = PLANETAS[estado.planetaActual];
  const idPersonaje = AREAS[estado.resultado.principal].personaje;
  const p = PERSONAJES[idPersonaje];
  const ruta = RUTAS[idPersonaje];
  function opcion(valor, letra, texto) {
    const marcada = decisionElegida === valor;
    return `
      <button class="opcion ${marcada ? "elegida" : ""}" data-accion="marcarDecision" data-valor="${valor}"
              aria-pressed="${marcada}">
        <span class="letra">${letra}</span><span>${texto}</span>
      </button>`;
  }
  return `
  <section class="pantalla" style="--area:${pl.color}">
    <p class="antetitulo">Momento clave en ${pl.nombre}</p>
    <h2 class="titulo">${p.nombre} se detiene</h2>
    <div class="resultado-cuerpo">
      <img class="avatar-mediano" src="${p.avatar}" alt="${p.nombre}">
      <div class="tarjeta texto-historia">
        <p>${ruta.momento}</p>
        <p class="pregunta">¿Qué decides, como ${p.nombre}?</p>
        <div class="opciones">
          ${opcion("crecimiento", "A", ruta.crecimiento)}
          ${opcion("camino", "B", ruta.camino)}
        </div>
        <p class="nota">No hay respuesta correcta ni incorrecta: cada decisión lleva a un final distinto y ninguno es un fracaso.</p>
      </div>
    </div>
    <div class="navegacion">
      <span></span>
      <button class="boton" data-accion="confirmarDecision" ${decisionElegida ? "" : "disabled"}>Confirmar mi decisión →</button>
    </div>
  </section>`;
};

ACCIONES.marcarDecision = function (boton) {
  decisionElegida = boton.dataset.valor;
  dibujar('[data-valor="' + decisionElegida + '"]');
};

ACCIONES.confirmarDecision = function () {
  if (!decisionElegida) return;
  estado.decisionClave = decisionElegida;
  decisionElegida = null;
  ir("recompensa");
};

// ---------------------------------------------------------------------
// Recompensa y palabra clave
// ---------------------------------------------------------------------
PANTALLAS.recompensa = function () {
  const pl = PLANETAS[estado.planetaActual];
  setTimeout(function () { sonar("ganar"); festejo(); }, 200);
  return `
  <section class="pantalla" style="--area:${pl.color}">
    <p class="antetitulo">${pl.nombre} está a salvo</p>
    <h2 class="titulo llegada">¡Misión cumplida!</h2>
    <div class="tarjeta recompensa">
      <p class="recompensa-etiqueta">🎁 Recompensa</p>
      <h3 class="recompensa-nombre">${pl.recompensa}</h3>
      <p>${pl.recompensaTexto}</p>
      ${pl.palabra ? `
        <p class="recompensa-etiqueta">🔑 Palabra clave para el reto final</p>
        <p class="palabra-clave">${pl.palabra}</p>` : ""}
      <p class="nota">🚀 En la Polinave: ${pl.cambio}</p>
    </div>
    ${estado.planetaActual === planetaDeOrigen() && estado.decisionClave ? `
    <p class="aviso-origen">📓 Tu decisión en ${pl.nombre} quedó escrita en tu bitácora. La recordarás al final del viaje.</p>` : ""}
    <div class="navegacion">
      <span></span>
      <button class="boton" data-accion="verCambioNave">Volver a la Polinave →</button>
    </div>
  </section>`;
};

ACCIONES.verCambioNave = function () {
  estado.ultimoCambio = estado.planetaActual;
  ir("polinave");
};
