// =====================================================================
// POLI SPACE — Minijuego de Sigma-9: Parejas en Equilibrio
// Juego de memoria: las cartas están boca abajo. El jugador voltea dos.
// Si las dos personas comparten el mismo cargo del Consejo (una de cada núcleo),
// forman una pareja de mando equilibrada y su anillo se enciende.
// Si no, el anillo tiembla y las cartas regresan al tablero.
// =====================================================================

(function () {
  let juego = null; // la partida en curso (no se guarda: si se sale, empieza de nuevo)

  // Mezcla una lista al azar (método de Fisher-Yates).
  function barajar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = lista[i]; lista[i] = lista[j]; lista[j] = t;
    }
    return lista;
  }

  function nuevaPartida() {
    const nivel = (estado.resultado && estado.resultado.nivel) || "normal";
    const cuantas = SIGMA_PAREJAS_POR_NIVEL[nivel] || 6;
    const cargos = barajar(SIGMA_CARGOS.slice()).slice(0, cuantas);
    const cartas = [];
    cargos.forEach(function (c) {
      cartas.push({ cargo: c, persona: c.dorado, nucleo: "dorado", emparejada: false });
      cartas.push({ cargo: c, persona: c.violeta, nucleo: "violeta", emparejada: false });
    });
    const personaje = AREAS[estado.resultado.principal].personaje;
    juego = {
      cargos: cargos,
      cartas: barajar(cartas),
      abiertas: [],      // posiciones de las cartas volteadas en este turno
      parejas: 0,
      intentos: 0,
      bloqueado: false,  // mientras las cartas regresan, no se puede voltear otra
      ayuda: AYUDAS[personaje],
      // una ayuda; dos si Sigma-9 es el planeta de origen (Onwrell)
      ayudas: planetaDeOrigen() === "sigma-9" ? 2 : 1
    };
  }

  function descripcionCarta(carta) {
    const p = carta.persona;
    return `${p.nombre}, ${SIGMA_NUCLEOS[carta.nucleo].nombre}. Cargo: ${carta.cargo.cargo}. ` +
           `Habilidad: ${p.habilidad}. Valor: ${p.valor}.`;
  }

  function htmlCarta(carta, i) {
    const p = carta.persona;
    const n = SIGMA_NUCLEOS[carta.nucleo];
    return `
      <button class="carta-sigma" data-accion="voltearCarta" data-valor="${i}" id="carta-${i}"
              aria-label="Carta ${i + 1}, boca abajo">
        <span class="carta-interior">
          <span class="carta-dorso" aria-hidden="true"><span>Σ</span></span>
          <span class="carta-frente nucleo-${carta.nucleo}" aria-hidden="true">
            <span class="carta-nucleo">${n.simbolo} ${n.nombre}</span>
            <span class="carta-icono-cargo">${carta.cargo.icono}</span>
            <strong class="carta-cargo">${carta.cargo.cargo}</strong>
            <span class="carta-nombre">${p.forma} ${p.nombre}</span>
            <span class="carta-detalle">${p.habilidad} · ${p.valor}</span>
          </span>
        </span>
      </button>`;
  }

  function htmlAnillo(c) {
    return `
      <li class="anillo" id="anillo-${c.id}">
        <span class="anillo-marco" aria-hidden="true">
          <span class="anillo-circulo"><span class="nucleo-a">☀</span><span class="nucleo-b">☾</span></span>
          <span class="anillo-icono">${c.icono}</span>
        </span>
        <span class="anillo-nombre" title="${c.cargo}">${c.anillo}</span>
        <span class="anillo-estado">Apagado</span>
        <span class="anillo-pareja"></span>
      </li>`;
  }

  function textoAyuda() {
    return `✨ Usar ${juego.ayuda} (${juego.ayudas})`;
  }

  MINIJUEGOS["sigma-9"] = function () {
    nuevaPartida();
    const pl = PLANETAS["sigma-9"];
    const extra = planetaDeOrigen() === "sigma-9"
      ? " Como Sigma-9 es tu planeta de origen, tienes una ayuda más." : "";
    return `
    <section class="pantalla sigma" style="--area:${pl.color}">
      <p class="antetitulo">Sigma-9 · Minijuego</p>
      <h2 class="titulo">Parejas en Equilibrio</h2>
      ${introJuego(
        "Voltea las cartas y forma <strong>parejas de mando</strong> con el mismo cargo: una ☀ dorada y una ☾ violeta.",
        `<p>Voltea las cartas de dos en dos. Una pareja equilibrada son dos habitantes, uno de cada núcleo, que comparten
        <strong>el mismo cargo del Consejo</strong>, con las mismas oportunidades y responsabilidades. Cada pareja
        equilibrada vuelve a encender su anillo; si no, las cartas regresan al tablero.</p>`,
        `Tu ayuda <strong>${juego.ayuda}</strong> te deja ver todas las cartas por 3 segundos.${extra}`)}
      <ul class="anillos" aria-label="Anillos de Sigma-9">${juego.cargos.map(htmlAnillo).join("")}</ul>
      <div class="sigma-barra">
        <span id="sigma-cuenta">Parejas: 0 de ${juego.cargos.length} · Intentos: 0</span>
        <button class="boton secundario" id="sigma-ayuda" data-accion="ayudaSigma">${textoAyuda()}</button>
      </div>
      <p id="sigma-mensaje" class="sigma-mensaje" role="status" aria-live="polite">Elige una carta para empezar.</p>
      <div class="cartas-sigma">${juego.cartas.map(htmlCarta).join("")}</div>
      <div id="sigma-final"></div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Sigma-9 (la partida empieza de nuevo)</button>
      </div>
    </section>`;
  };

  // ---------- Dibujo de una carta según su estado ----------
  function mostrarCarta(i, bocaArriba) {
    const boton = document.getElementById("carta-" + i);
    if (!boton) return;
    const carta = juego.cartas[i];
    boton.classList.toggle("volteada", bocaArriba);
    boton.setAttribute("aria-label", bocaArriba
      ? `Carta ${i + 1}: ${descripcionCarta(carta)}`
      : `Carta ${i + 1}, boca abajo`);
  }

  function mensaje(texto) {
    const zona = document.getElementById("sigma-mensaje");
    if (zona) zona.innerHTML = texto; // si el jugador ya salió del minijuego, no hay nada que mostrar
  }

  function actualizarCuenta() {
    document.getElementById("sigma-cuenta").textContent =
      `Parejas: ${juego.parejas} de ${juego.cargos.length} · Intentos: ${juego.intentos}`;
  }

  function temblar(idCargo) {
    const anillo = document.getElementById("anillo-" + idCargo);
    if (!anillo) return;
    anillo.classList.remove("tiembla");
    void anillo.offsetWidth; // reinicia la animación
    anillo.classList.add("tiembla");
    setTimeout(function () { anillo.classList.remove("tiembla"); }, 1100);
  }

  // ---------- Voltear una carta ----------
  ACCIONES.voltearCarta = function (boton) {
    if (!juego || juego.bloqueado) return;
    const i = Number(boton.dataset.valor);
    const carta = juego.cartas[i];
    if (carta.emparejada || juego.abiertas.indexOf(i) !== -1) return;

    mostrarCarta(i, true);
    juego.abiertas.push(i);
    if (juego.abiertas.length === 1) {
      mensaje(`Volteaste a <strong>${carta.persona.nombre}</strong> (${carta.cargo.cargo}). Busca a su pareja de mando.`);
      return;
    }

    // Dos cartas abiertas: ¿comparten el mismo cargo?
    juego.intentos++;
    const a = juego.cartas[juego.abiertas[0]];
    const b = carta;
    if (a.cargo.id === b.cargo.id) {
      a.emparejada = true;
      b.emparejada = true;
      juego.parejas++;
      juego.abiertas.forEach(function (pos) {
        const el = document.getElementById("carta-" + pos);
        el.classList.add("emparejada");
        el.disabled = true;
      });
      const anillo = document.getElementById("anillo-" + a.cargo.id);
      anillo.classList.add("encendido");
      anillo.querySelector(".anillo-estado").textContent = "✓ Encendido";
      // la pareja queda junta bajo su anillo encendido
      anillo.querySelector(".anillo-pareja").textContent =
        `☀ ${a.nucleo === "dorado" ? a.persona.nombre : b.persona.nombre} + ☾ ${a.nucleo === "dorado" ? b.persona.nombre : a.persona.nombre}`;
      mensaje(`¡Anillo de ${a.cargo.cargo} encendido! <strong>${a.persona.nombre}</strong> y
        <strong>${b.persona.nombre}</strong> comparten el cargo con las mismas oportunidades y responsabilidades.
        ${a.cargo.tarea}`);
      juego.abiertas = [];
      actualizarCuenta();
      if (juego.parejas === juego.cargos.length) ganar();
    } else {
      juego.bloqueado = true;
      temblar(a.cargo.id);
      temblar(b.cargo.id);
      mensaje(`El anillo tiembla: <strong>${a.persona.nombre}</strong> tiene el cargo de ${a.cargo.cargo} y
        <strong>${b.persona.nombre}</strong> el de ${b.cargo.cargo}. No comparten las mismas responsabilidades,
        así que las cartas regresan al tablero.`);
      actualizarCuenta();
      const abiertas = juego.abiertas.slice();
      setTimeout(function () {
        if (!juego) return;
        abiertas.forEach(function (pos) { mostrarCarta(pos, false); });
        juego.abiertas = [];
        juego.bloqueado = false;
      }, 1800);
    }
  };

  // ---------- Ayuda: ver todas las cartas por 3 segundos ----------
  ACCIONES.ayudaSigma = function (boton) {
    if (!juego || juego.bloqueado || juego.ayudas <= 0) return;
    juego.ayudas--;
    juego.bloqueado = true;
    boton.textContent = textoAyuda();
    boton.disabled = true;
    const ocultas = [];
    juego.cartas.forEach(function (carta, i) {
      if (!carta.emparejada && juego.abiertas.indexOf(i) === -1) {
        ocultas.push(i);
        mostrarCarta(i, true);
      }
    });
    mensaje(`Usas <strong>${juego.ayuda}</strong>: mira bien dónde está cada cargo…`);
    setTimeout(function () {
      if (!juego) return;
      if (!document.getElementById("sigma-ayuda")) return; // el jugador ya salió del minijuego
      ocultas.forEach(function (i) { mostrarCarta(i, false); });
      juego.bloqueado = false;
      boton.disabled = juego.ayudas <= 0;
      mensaje("Las cartas regresan al tablero. ¡Sigue formando parejas!");
    }, 3000);
  };

  // ---------- Fin de la partida ----------
  function ganar() {
    document.getElementById("sigma-ayuda").disabled = true;
    mensaje("¡Todos los anillos de Sigma-9 giran en equilibrio!");
    const final = document.getElementById("sigma-final");
    final.innerHTML = `
      <div class="tarjeta sigma-ganaste">
        <h3>¡Los anillos vuelven a brillar!</h3>
        <p>Formaste ${juego.cargos.length} parejas de mando en ${juego.intentos} intentos. Con los dos núcleos girando,
        vuelven la energía limpia, las rutas de navegación y las comunicaciones del sistema.</p>
        <button class="boton" data-accion="ganarMinijuego">Continuar →</button>
      </div>`;
    final.querySelector("button").focus();
  }
})();
