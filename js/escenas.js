// =====================================================================
// POLI SPACE — Escenas en la Polinave (entre planetas)
// Versión corta: 2 escenas, después del 2.º y del 4.º planeta salvado; el personaje del
// jugador conversa con cada uno de sus dos compañeros. Cada respuesta refleja un tipo de Holland; se guarda en
// estado.escenas, pero NUNCA cambia el personaje.
// =====================================================================

(function () {
  const CUANTAS = 2;
  const CADA = 2; // una escena cada 2 planetas salvados
  const ICONOS = { realista: "🔧", investigador: "🔬", artista: "🎨", social: "🤝", emprendedor: "🚀", detallista: "📋" };

  // Las 4 escenas del personaje: se alternan sus dos parejas (alianza o roce).
  function escenasDelJugador() {
    const yo = AREAS[estado.resultado.principal].personaje;
    const parejas = PAREJAS.filter(function (p) { return p.personajes.indexOf(yo) !== -1; });
    const lista = [];
    [0, 1].forEach(function (vuelta) {
      parejas.forEach(function (p) {
        lista.push(ESCENAS.filter(function (e) { return e.pareja === p.id; })[vuelta]);
      });
    });
    return lista.slice(0, CUANTAS);
  }

  // ¿Hay una escena esperando? (una cada 2 planetas salvados, hasta 2)
  window.escenaPendiente = function () {
    if (!estado.resultado || !estado.resultado.principal) return null;
    const vistas = (estado.escenas || []).length;
    if (vistas >= CUANTAS || cuantosLibresSalvados() < (vistas + 1) * CADA) return null;
    return escenasDelJugador()[vistas];
  };

  // Al volver de un planeta: primero la escena (si hay), después la nave.
  const verCambioOriginal = ACCIONES.verCambioNave;
  ACCIONES.verCambioNave = function () {
    estado.ultimoCambio = estado.planetaActual;
    if (estado.planetaActual !== PLANETA_FINAL && window.escenaPendiente()) { ir("escena"); return; }
    verCambioOriginal();
  };

  let elegida = null;
  let opcionesMezcladas = null;

  PANTALLAS.escena = function () {
    const esc = window.escenaPendiente();
    const yo = AREAS[estado.resultado.principal].personaje;
    const pareja = PAREJAS.filter(function (p) { return p.id === esc.pareja; })[0];
    const otro = pareja.personajes.filter(function (x) { return x !== yo; })[0];
    const p = PERSONAJES[yo], o = PERSONAJES[otro];
    if (!opcionesMezcladas || opcionesMezcladas.id !== esc.id) {
      opcionesMezcladas = { id: esc.id, tipos: mezclar(Object.keys(esc.opciones)) };
      elegida = null;
    }
    const opciones = opcionesMezcladas.tipos.map(function (tipo, i) {
      const marcada = elegida === tipo;
      return `
        <button class="carta-opcion${marcada ? " elegida" : ""}" data-accion="elegirRespuesta" data-valor="${tipo}" aria-pressed="${marcada}">
          <span class="carta-letra">${LETRAS[i] || i + 1}</span>
          <span class="carta-icono" aria-hidden="true">${ICONOS[tipo] || "✦"}</span>
          <span class="carta-texto">${esc.opciones[tipo]}</span>
        </button>`;
    }).join("");
    const numero = (estado.escenas || []).length + 1;
    return `
    <section class="pantalla escena" style="--area:${AREAS[estado.resultado.principal].color}">
      <p class="antetitulo">En la Polinave · Escena ${numero} de ${CUANTAS} · ${esc.sala}</p>
      <h2 class="titulo">${p.nombre} y ${o.nombre}</h2>
      <div class="tarjeta texto-historia">
        <p>${esc.situacion}</p>
        <div class="dialogo">
          <img src="${o.avatar}" alt="${o.nombre}">
          <p class="burbuja"><strong>${o.nombre}:</strong> «${esc.dice[otro]}»</p>
        </div>
        <div class="dialogo yo">
          <p class="burbuja"><strong>Tú (${p.nombre}) piensas:</strong> «${esc.dice[yo]}»</p>
          <img src="${p.avatar}" alt="${p.nombre}">
        </div>
      </div>
      <div class="tarjeta">
        <h3 class="pregunta">${esc.pregunta}</h3>
        <p class="nota">No hay respuestas buenas ni malas: toca lo que tú harías.</p>
        <div class="cartas-opciones" role="group" aria-label="Respuestas">${opciones}</div>
      </div>
    </section>`;
  };

  // Al tocar una respuesta: se marca, suena y la escena sigue sola.
  ACCIONES.elegirRespuesta = function (boton) {
    if (elegida) return; // ya respondió: esperando el paso a la siguiente pantalla
    elegida = boton.dataset.valor;
    sonar("elegir");
    dibujar('[data-accion="elegirRespuesta"][data-valor="' + elegida + '"]');
    const sec = app.querySelector(".pantalla");
    if (sec) sec.classList.add("quieta");
    const carta = app.querySelector('[data-accion="elegirRespuesta"][data-valor="' + elegida + '"]');
    if (carta) carta.classList.add("salta");
    setTimeout(function () { if (estado.pantalla === "escena") ACCIONES.confirmarRespuesta(); }, 750);
  };

  ACCIONES.confirmarRespuesta = function () {
    const esc = window.escenaPendiente();
    if (!esc || !elegida) return;
    if (!estado.escenas) estado.escenas = [];
    estado.escenas.push({ escena: esc.id, tipo: elegida });
    elegida = null;
    ir("escena-fin");
  };

  // Después de responder: lo que aprenden juntos.
  PANTALLAS["escena-fin"] = function () {
    const ultima = estado.escenas[estado.escenas.length - 1];
    const esc = ESCENAS.filter(function (e) { return e.id === ultima.escena; })[0];
    const pareja = PAREJAS.filter(function (p) { return p.id === esc.pareja; })[0];
    const nombres = pareja.personajes.map(function (x) { return PERSONAJES[x].nombre; });
    return `
    <section class="pantalla escena" style="--area:${AREAS[estado.resultado.principal].color}">
      <p class="antetitulo">En la Polinave · ${esc.sala}</p>
      <h2 class="titulo">Lo que aprenden juntos</h2>
      <div class="tarjeta texto-historia">
        <p>«${esc.opciones[ultima.tipo]}»</p>
        <p>${pareja.relacion === "Alianza" ? "Esta vez, los dos trabajan como aliados." : "Al principio chocan, pero terminan escuchándose."}
        <strong>${nombres[0]} y ${nombres[1]}</strong> aprenden ${pareja.aprenden}.</p>
        <p class="nota">Tu respuesta queda en la bitácora. No cambia tu personaje: muestra cómo te gusta actuar en equipo.</p>
      </div>
      <div class="navegacion">
        <button class="boton" data-accion="volverPolinave">Volver a la Polinave →</button>
      </div>
    </section>`;
  };

  // Resumen para la ficha de resultado: tipos elegidos y cuántas veces.
  window.resumenHolland = function () {
    const cuenta = {};
    (estado.escenas || []).forEach(function (e) { cuenta[e.tipo] = (cuenta[e.tipo] || 0) + 1; });
    return Object.keys(cuenta).sort(function (a, b) { return cuenta[b] - cuenta[a]; })
      .map(function (t) { return { tipo: t, veces: cuenta[t] }; });
  };
})();
