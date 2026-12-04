// =====================================================================
// POLI SPACE — Bitácora de viaje (15 misiones: MISIONES_BITACORA) y asignación del personaje
// =====================================================================

// La misión actual. Si una partida guardada quedó en una misión que ya no se juega
// (la bitácora pasó de 25 a 15 misiones), se salta a la siguiente que sí se juega.
function misionActual() {
  if (MISIONES_BITACORA.indexOf(estado.mision) === -1) {
    estado.mision = MISIONES_BITACORA.filter(function (n) { return n >= estado.mision; })[0] || MISIONES_BITACORA[0];
  }
  return MISIONES[estado.mision - 1];
}

function esUltimaDelModulo(numero) {
  return numero % 5 === 0; // los acertijos 5, 10, 15, 20 y 25 cierran cada planeta
}

function nombresDeAreas(lista) {
  const nombres = lista.map(function (a) { return AREAS[a].nombre; });
  if (nombres.length <= 1) return nombres.join("");
  return nombres.slice(0, -1).join(", ") + " y " + nombres[nombres.length - 1];
}

// ---------------------------------------------------------------------
// Presentación de la bitácora
// ---------------------------------------------------------------------
PANTALLAS["bitacora-inicio"] = function () {
  return `
  <section class="pantalla">
    <h2 class="titulo">Bitácora de viaje</h2>
    <div class="tarjeta texto-historia">
      <p>Tu bitácora tiene <strong>15 misiones</strong>: tres en cada uno de los <strong>5 planetas</strong> que vas a
      visitar. 🚀 Tu nave avanza por el mapa con cada respuesta.</p>
      <p>En casi todas las misiones <strong>no hay respuestas buenas ni malas</strong>: toca la tarjeta que más se
      parezca a lo que tú harías o disfrutarías. La última misión de cada planeta es un <strong>acertijo</strong> ✦:
      piénsalo con calma.</p>
      <p>Si quieres cambiar una respuesta, vuelve atrás con «Anterior». Puedes apagar los sonidos con el botón 🔊.</p>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="irIntro">← Atrás</button>
      <button class="boton" data-accion="empezarMisiones">¡Despegar! 🚀</button>
    </div>
  </section>`;
};

ACCIONES.abrirBitacora = function () { ir("bitacora-inicio"); };
ACCIONES.irIntro = function () { ir("intro"); };
ACCIONES.empezarMisiones = function () { posicionNave = null; sonar("avanzar"); ir("mision"); };

// ---------------------------------------------------------------------
// Mapa del viaje: la Polinave avanza de planeta en planeta mientras respondes
// ---------------------------------------------------------------------
let posicionNave = null;     // dónde estaba la nave en la pantalla anterior (para animar el vuelo)
let avanceAutomatico = null; // temporizador para pasar solo a la siguiente misión

function idPlanetaDeModulo(modulo) {
  return Object.keys(PLANETAS).filter(function (id) { return PLANETAS[id].nombre === modulo.planeta; })[0];
}

// indice: posición de la misión actual (0 a 14) o, en el fin de un módulo, la del acertijo que lo cierra.
function mapaViaje(indice) {
  const total = MISIONES_BITACORA.length;
  const destino = ((indice + 0.5) / total) * 100;
  const desde = posicionNave === null ? destino : posicionNave;
  posicionNave = destino;
  setTimeout(function () {
    const nave = document.getElementById("nave-viaje");
    if (nave) nave.style.left = destino + "%";
  }, 40);
  const puntos = MISIONES_BITACORA.map(function (n, i) {
    const hecha = !!estado.respuestas[n];
    return `<span class="punto-viaje ${hecha ? "hecho" : ""} ${i === indice ? "actual" : ""}"
                  style="left:${((i + 0.5) / total) * 100}%"></span>`;
  }).join("");
  const planetas = MODULOS.map(function (m, k) {
    const id = idPlanetaDeModulo(m);
    const misiones = MISIONES_BITACORA.filter(function (n) { return m.misiones.indexOf(n) !== -1; });
    const listo = misiones.every(function (n) { return estado.respuestas[n]; });
    const centro = ((k * 3 + 1.5) / total) * 100;
    return `
      <span class="planeta-viaje ${listo ? "visitado" : ""}" style="left:${centro}%">
        <img src="${PLANETAS[id].mini}" alt="">
        <span>${m.planeta}${listo ? " ✓" : ""}</span>
      </span>`;
  }).join("");
  const respondidas = MISIONES_BITACORA.filter(function (n) { return estado.respuestas[n]; }).length;
  return `
    <div class="mapa-viaje" role="img" aria-label="Mapa del viaje: llevas ${respondidas} de ${total} misiones">
      <div class="ruta-viaje">${puntos}</div>
      ${planetas}
      <span class="nave-viaje" id="nave-viaje" style="left:${desde}%" aria-hidden="true">🚀</span>
    </div>`;
}

// ---------------------------------------------------------------------
// Una misión
// ---------------------------------------------------------------------
function iconoOpcion(icono, texto, esAcertijo) {
  if (icono.indexOf("fig:") === 0) return `<span class="carta-icono">${figuraOpcion(icono.slice(4))}</span>`;
  if (!icono) return ""; // acertijos de números: la respuesta se muestra grande, sin ícono
  return `<span class="carta-icono" aria-hidden="true">${icono}</span>`;
}

PANTALLAS.mision = function () {
  const mision = misionActual();
  const modulo = moduloDeMision(mision.n);
  const corta = BITACORA_CORTA[mision.n];
  const elegida = estado.respuestas[mision.n];
  const indice = MISIONES_BITACORA.indexOf(mision.n);
  const esAcertijo = mision.tipo === "raven";

  const opciones = corta.opciones.map(function (op, i) {
    const letra = LETRAS[i];
    const marcada = elegida === letra;
    return `
      <button class="carta-opcion${marcada ? " elegida" : ""}${op[0] ? "" : " carta-solo-texto"}" data-accion="elegir" data-valor="${letra}" aria-pressed="${marcada}">
        <span class="carta-letra">${letra}</span>
        ${iconoOpcion(op[0], op[1], esAcertijo)}
        <span class="carta-texto">${escaparHTML(op[1])}</span>
      </button>`;
  }).join("");

  const textoSiguiente = esUltimaDelModulo(mision.n) ? "Terminar planeta →" : "Siguiente →";

  return `
  <section class="pantalla mision mision-corta">
    <div class="mision-cabecera">
      <span class="chip">${modulo.planeta}</span>
      <span class="contador">Misión ${indice + 1} de ${MISIONES_BITACORA.length}</span>
      ${botonSonido()}
    </div>
    ${mapaViaje(indice)}
    <div class="tarjeta tarjeta-mision">
      ${esAcertijo ? '<p class="etiqueta-acertijo">✦ Acertijo: piénsalo con calma</p>' : ""}
      <h2 class="pregunta">${escaparHTML(corta.texto)}</h2>
      ${corta.dibujo ? `<div class="dibujo-acertijo">${dibujoAcertijo(corta.dibujo)}</div>` : ""}
      <div class="cartas-opciones" role="group" aria-label="Opciones de respuesta">${opciones}</div>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="anterior">← Anterior</button>
      <button class="boton" data-accion="siguiente" ${elegida ? "" : "disabled"}>${textoSiguiente}</button>
    </div>
  </section>`;
};

function cancelarAvance() {
  if (avanceAutomatico) { clearTimeout(avanceAutomatico); avanceAutomatico = null; }
}

ACCIONES.elegir = function (boton) {
  const n = estado.mision;
  estado.respuestas[n] = boton.dataset.valor;
  estado.resultado = null; // si cambia una respuesta, el resultado se vuelve a calcular
  guardarPartida(estado);
  sonar("elegir");
  dibujar('[data-accion="elegir"][data-valor="' + boton.dataset.valor + '"]');
  const sec = app.querySelector(".pantalla");
  if (sec) sec.classList.add("quieta");
  const marcada = app.querySelector(".carta-opcion.elegida");
  if (marcada) marcada.classList.add("salta");
  // Pasa sola a la siguiente misión después de un momento (se puede volver con "Anterior").
  cancelarAvance();
  avanceAutomatico = setTimeout(function () {
    avanceAutomatico = null;
    if (estado.pantalla === "mision" && estado.mision === n) ACCIONES.siguiente();
  }, 750);
};

ACCIONES.anterior = function () {
  cancelarAvance();
  const i = MISIONES_BITACORA.indexOf(estado.mision);
  if (i <= 0) {
    ir("bitacora-inicio");
  } else {
    estado.mision = MISIONES_BITACORA[i - 1];
    ir("mision");
  }
};

ACCIONES.siguiente = function () {
  cancelarAvance();
  if (!estado.respuestas[estado.mision]) return;
  if (esUltimaDelModulo(estado.mision)) {
    ir("fin-modulo");
  } else {
    estado.mision = MISIONES_BITACORA[MISIONES_BITACORA.indexOf(estado.mision) + 1];
    sonar("avanzar");
    ir("mision");
  }
};

// Teclado: las letras A a E también eligen una opción.
document.addEventListener("keydown", function (evento) {
  if (estado.pantalla !== "mision") return;
  if (evento.ctrlKey || evento.altKey || evento.metaKey) return;
  if (evento.target.tagName === "INPUT" || evento.target.tagName === "TEXTAREA") return;
  const letra = evento.key.toUpperCase();
  if (LETRAS.indexOf(letra) !== -1) {
    ACCIONES.elegir({ dataset: { valor: letra } });
  }
});

// ---------------------------------------------------------------------
// Fin de un planeta: llegada y tarjeta del planeta
// ---------------------------------------------------------------------
PANTALLAS["fin-modulo"] = function () {
  misionActual(); // por si una partida guardada quedó en una misión que ya no se juega
  const modulo = moduloDeMision(estado.mision);
  const ultimo = estado.mision === MISIONES_BITACORA[MISIONES_BITACORA.length - 1];
  const k = MODULOS.indexOf(modulo);
  setTimeout(function () { sonar("planeta"); }, 250);
  return `
  <section class="pantalla fin-modulo" style="--area:${AREAS[modulo.area].color}">
    <div class="mision-cabecera">
      <span class="chip">Planeta ${k + 1} de 5</span>
      ${botonSonido()}
    </div>
    ${mapaViaje(MISIONES_BITACORA.indexOf(estado.mision))}
    <p class="antetitulo">¡Planeta registrado en tu bitácora!</p>
    <h2 class="titulo llegada">${modulo.planeta}</h2>
    <p class="chip chip-centro">${modulo.ods}</p>
    <div class="llegada-cuerpo">
      <button class="imagen-boton" data-accion="verImagen" data-valor="${modulo.imagen}" data-alt="Ficha del planeta ${modulo.planeta}">
        <img class="ilustracion" src="${PLANETAS[idPlanetaDeModulo(modulo)].mini}" alt="Paisaje de ${modulo.planeta}">
        <span class="lupa">Ver la ficha</span>
      </button>
      <div class="tarjeta texto-historia">
        <p>${modulo.adelanto}</p>
        <p class="nota">Pronto visitarás este planeta con tu tripulación.</p>
      </div>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="volverAMision">← Revisar mis respuestas</button>
      ${ultimo
        ? '<button class="boton" data-accion="verResultado">Ver mi personaje →</button>'
        : `<button class="boton" data-accion="siguienteModulo">Viajar a ${MODULOS[k + 1].planeta} →</button>`}
    </div>
  </section>`;
};

ACCIONES.volverAMision = function () { ir("mision"); };
ACCIONES.siguienteModulo = function () {
  estado.mision = MISIONES_BITACORA[MISIONES_BITACORA.indexOf(estado.mision) + 1];
  sonar("avanzar");
  ir("mision");
};

// ---------------------------------------------------------------------
// Resultado: qué personaje asignó la bitácora
// ---------------------------------------------------------------------
ACCIONES.verResultado = function () {
  // Si por alguna razón falta una respuesta, volver a esa misión.
  const faltante = MISIONES_BITACORA.find(function (n) { return !estado.respuestas[n]; });
  if (faltante) {
    estado.mision = faltante;
    ir("mision");
    return;
  }
  estado.resultado = calcularResultado(estado.respuestas);
  ir(estado.resultado.principal ? "resultado" : "desempate");
};

ACCIONES.irResultado = function () {
  ir(estado.resultado && estado.resultado.principal ? "resultado" : "desempate");
};

// Empate que los criterios no resuelven: el jugador elige.
PANTALLAS.desempate = function () {
  const tarjetas = estado.resultado.candidatos.map(function (area) {
    const p = PERSONAJES[AREAS[area].personaje];
    return `
      <article class="tarjeta candidato" style="--area:${AREAS[area].color}">
        <img class="avatar" src="${p.avatar}" alt="${p.nombre}">
        <h3>${p.nombre}</h3>
        <p class="chip">${AREAS[area].nombre}</p>
        <p class="concepto">${p.concepto}</p>
        <div class="botones-columna">
          <button class="boton secundario" data-accion="verImagen" data-valor="${p.ficha}" data-alt="Ficha de ${p.nombre}">Ver su ficha</button>
          <button class="boton" data-accion="elegirPersonaje" data-valor="${area}">Viajar con ${p.nombre}</button>
        </div>
      </article>`;
  }).join("");

  return `
  <section class="pantalla">
    <h2 class="titulo">¡Empate en tu bitácora!</h2>
    <div class="tarjeta texto-historia">
      <p>Tus respuestas se parecen por igual a varios integrantes de la tripulación. Lee sus fichas y elige con quién
      quieres viajar. Las otras áreas quedarán como tus <strong>áreas complementarias</strong>.</p>
    </div>
    <div class="candidatos">${tarjetas}</div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="volverAMision">← Revisar mis respuestas</button>
    </div>
  </section>`;
};

ACCIONES.elegirPersonaje = function (boton) {
  estado.resultado = elegirPersonaje(estado.resultado, boton.dataset.valor);
  ir("resultado");
};

PANTALLAS.resultado = function () {
  const r = estado.resultado;
  const area = AREAS[r.principal];
  const p = PERSONAJES[area.personaje];
  const complementarias = r.complementarias.length
    ? `<p><strong>${r.complementarias.length > 1 ? "Áreas complementarias" : "Área complementaria"}:</strong>
         ${nombresDeAreas(r.complementarias)}</p>`
    : "";

  return `
  <section class="pantalla resultado" style="--area:${area.color}">
    <p class="antetitulo">Tu bitácora eligió a</p>
    <h2 class="titulo grande">${p.nombre}</h2>
    <div class="resultado-cuerpo">
      <button class="imagen-boton avatar-grande" data-accion="verImagen" data-valor="${p.ficha}" data-alt="Ficha de ${p.nombre}">
        <img src="${p.avatar}" alt="${p.nombre}">
        <span class="lupa">Ver ficha completa</span>
      </button>
      <div class="tarjeta">
        <p class="chip">${p.areaLarga}</p>
        <dl class="datos">
          <dt>Especie</dt><dd>${p.especie}</dd>
          <dt>Planeta de origen</dt><dd>${p.planeta}</dd>
        </dl>
        <p>${p.concepto}</p>
        <blockquote>«${p.frase}»</blockquote>
        ${complementarias}
      </div>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="volverAMision">← Revisar mis respuestas</button>
      <button class="boton" data-accion="despegar">Despegar →</button>
    </div>
  </section>`;
};

ACCIONES.despegar = function () { ir("despegue"); };

// ---------------------------------------------------------------------
// Despegue: el personaje, su meta y su punto débil (sección 5)
// ---------------------------------------------------------------------
PANTALLAS.despegue = function () {
  const area = AREAS[estado.resultado.principal];
  const p = PERSONAJES[area.personaje];
  return `
  <section class="pantalla" style="--area:${area.color}">
    <p class="antetitulo">Despegue desde el Poliema</p>
    <h2 class="titulo">${p.nombre} se prepara</h2>
    <div class="resultado-cuerpo">
      <img class="avatar-mediano" src="${p.avatar}" alt="${p.nombre}">
      <div class="tarjeta texto-historia">
        <p>${p.despegue}</p>
        <p><strong>Su fortaleza:</strong> ${p.fortaleza}</p>
        <p><strong>Lo que tendrá que aprender a equilibrar:</strong> ${p.puntoDebil}</p>
        <p class="nota">En este viaje, ${p.nombre} eres tú, ${nombreJugador()}.</p>
      </div>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="irResultado">← Atrás</button>
      <button class="boton" data-accion="subirPolinave">Subir a la Polinave →</button>
    </div>
  </section>`;
};

ACCIONES.subirPolinave = function () { ir("polinave"); };
