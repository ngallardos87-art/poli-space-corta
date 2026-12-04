// =====================================================================
// POLI SPACE — Minijuego de Cynibe: Búsqueda de lo que sobra
// Tres salas cerradas que cambian en cada partida (sala, objetos y posiciones al azar).
// Con la lista en mano, el jugador encuentra lo que sobra, lo recoge y lo lleva a la
// caneca correcta (reutilizar, reparar, reciclar o desechar) antes de que se acabe el tiempo.
// =====================================================================

(function () {
  const COLUMNAS = 6, FILAS = 4;
  let juego = null;
  let reloj = null; // el temporizador de la sala

  function nuevaPartida() {
    const ayuda = ayudaDelPlaneta("cynibe");
    juego = {
      salas: mezclar(CYNIBE_SALAS.slice()).slice(0, 3),
      sobranLibres: mezclar(CYNIBE_SOBRAN.slice()), // se van sacando para no repetir objetos entre salas
      numSala: 0,
      sala: null,
      enMano: null,       // posición del objeto recogido
      tiempo: 0,
      ayuda: ayuda.nombre,
      ayudas: ayuda.cantidad,
      aciertos: 0,
      errores: 0,
      resaltado: null,
      estadoSala: "jugando" // "jugando", "lista" (sala limpia), "tiempo" (se acabó el tiempo), "ganado"
    };
    prepararSala();
  }

  // Arma una sala: objetos que sobran + objetos que se usan, en casillas al azar.
  function prepararSala() {
    const cuantos = porNivel({ apoyo: 3, normal: 4, reto: 5 });
    if (juego.sobranLibres.length < cuantos) juego.sobranLibres = mezclar(CYNIBE_SOBRAN.slice());
    const sobran = juego.sobranLibres.splice(0, cuantos);
    const usan = mezclar(CYNIBE_SE_USAN.slice()).slice(0, porNivel({ apoyo: 3, normal: 4, reto: 5 }));
    const casillas = mezclar(Array.from({ length: COLUMNAS * FILAS }, function (_, i) { return i; }));
    const objetos = [];
    sobran.forEach(function (o) { objetos.push({ dato: o, sobra: true, casilla: casillas.pop(), listo: false }); });
    usan.forEach(function (o) { objetos.push({ dato: o, sobra: false, casilla: casillas.pop(), listo: false }); });
    juego.sala = { info: juego.salas[juego.numSala], objetos: objetos };
    juego.enMano = null;
    juego.resaltado = null;
    juego.tiempo = porNivel({ apoyo: 100, normal: 75, reto: 60 });
    juego.estadoSala = "jugando";
  }

  function objetoEnCasilla(c) {
    return juego.sala.objetos.filter(function (o) { return o.casilla === c && !o.listo; })[0] || null;
  }
  function faltan() { return juego.sala.objetos.filter(function (o) { return o.sobra && !o.listo; }).length; }

  // ---------- Reloj ----------
  function arrancarReloj() {
    pararReloj();
    reloj = setInterval(function () {
      if (!juego || !document.getElementById("cy-zona")) { pararReloj(); return; } // el jugador salió
      if (juego.estadoSala !== "jugando") { pararReloj(); return; }
      juego.tiempo = Math.max(0, juego.tiempo - 1);
      const t = document.getElementById("cy-tiempo");
      if (t) {
        t.textContent = textoTiempo();
        t.classList.toggle("poco", juego.tiempo <= 15);
      }
      if (juego.tiempo === 0) {
        juego.estadoSala = "tiempo";
        juego.enMano = null;
        pararReloj();
        refrescar('[data-accion="repetirSala"]');
      }
    }, 1000);
  }
  function pararReloj() { if (reloj) { clearInterval(reloj); reloj = null; } }
  function textoTiempo() { return "⏱ " + juego.tiempo + " s"; }

  // ---------- Dibujo ----------
  function htmlZona() {
    const s = juego.sala;
    const celdas = [];
    for (let c = 0; c < COLUMNAS * FILAS; c++) {
      const o = objetoEnCasilla(c);
      if (!o) { celdas.push(`<span class="celda-sala" aria-hidden="true"></span>`); continue; }
      const i = s.objetos.indexOf(o);
      const enMano = juego.enMano === i;
      celdas.push(`
        <button class="celda-sala objeto-sala ${enMano ? "en-mano" : ""} ${juego.resaltado === i ? "resaltado" : ""}"
                data-accion="tomarObjeto" data-valor="${i}" id="obj-${i}" aria-pressed="${enMano}"
                ${juego.estadoSala !== "jugando" ? "disabled" : ""} aria-label="${o.dato.nombre}">
          <span class="objeto-icono" aria-hidden="true">${o.dato.icono}</span>
          <span class="objeto-nombre">${o.dato.nombre}</span>
        </button>`);
    }
    const lista = s.objetos.filter(function (o) { return o.sobra; }).map(function (o) {
      return `<li class="${o.listo ? "hecho" : ""}">${o.listo ? "✓" : "☐"} ${o.dato.nombre}</li>`;
    }).join("");
    const canecas = CYNIBE_CANECAS.map(function (k) {
      return `
        <button class="caneca" data-accion="usarCaneca" data-valor="${k.id}" data-caneca="${k.id}"
                ${juego.estadoSala !== "jugando" ? "disabled" : ""}>
          <span class="caneca-icono" aria-hidden="true">${k.icono}</span>
          <strong>${k.nombre}</strong>
          <span class="caneca-ayuda">${k.ayuda}</span>
        </button>`;
    }).join("");
    const mano = juego.enMano !== null ? s.objetos[juego.enMano].dato : null;

    let final = "";
    if (juego.estadoSala === "tiempo") {
      final = `
        <div class="tarjeta aviso-sala">
          <h3>⏱ Se acabó el tiempo en esta sala</h3>
          <p>No pasa nada: la sala se vuelve a ordenar con otros objetos y puedes intentarlo de nuevo.</p>
          <button class="boton" data-accion="repetirSala">Intentar otra vez</button>
        </div>`;
    } else if (juego.estadoSala === "lista") {
      final = `
        <div class="tarjeta aviso-sala">
          <h3>✓ ¡${s.info.nombre} quedó en orden!</h3>
          <p>Todo lo que sobraba está en su lugar. Te sobraron ${juego.tiempo} segundos.</p>
          <button class="boton" data-accion="siguienteSala">Ir a la siguiente sala →</button>
        </div>`;
    } else if (juego.estadoSala === "ganado") {
      final = `
        <div class="tarjeta sigma-ganaste">
          <h3>¡Cynibe vuelve a respirar!</h3>
          <p>Limpiaste las tres salas: lo que sirve se reutiliza o se repara, y lo demás se recicla o se desecha bien.
          Los centros de datos ya no gastan energía, agua ni minerales de más.</p>
          <button class="boton" data-accion="ganarMinijuego">Continuar →</button>
        </div>`;
    }

    return `
      <div class="cy-barra">
        <span class="chip">${s.info.icono} Sala ${juego.numSala + 1} de 3: ${s.info.nombre}</span>
        <span id="cy-tiempo" class="cy-tiempo ${juego.tiempo <= 15 ? "poco" : ""}" aria-label="Tiempo restante">${textoTiempo()}</span>
        <button class="boton secundario" data-accion="ayudaCynibe" ${juego.ayudas > 0 && juego.estadoSala === "jugando" ? "" : "disabled"}>
          ✨ Usar ${juego.ayuda} (${juego.ayudas})</button>
      </div>
      <div class="cy-juego">
        <div class="sala-grilla" style="--piso:${s.info.piso}" role="group" aria-label="Objetos de la sala">${celdas.join("")}</div>
        <div class="cy-lado">
          <div class="tarjeta lista-mano">
            <h3>📋 Lista: lo que sobra (${faltan()})</h3>
            <ul>${lista}</ul>
          </div>
          <p class="en-mano-texto">${mano ? `Llevas: <strong>${mano.icono} ${mano.nombre}</strong>. ¿A qué caneca va?` : "No llevas nada en la mano."}</p>
        </div>
      </div>
      <div class="canecas" role="group" aria-label="Canecas">${canecas}</div>
      ${final}`;
  }

  function refrescar(enfocar) {
    const zona = document.getElementById("cy-zona");
    if (!zona) return;
    zona.innerHTML = htmlZona();
    const el = enfocar ? zona.querySelector(enfocar) : null;
    if (el) el.focus({ preventScroll: true });
  }

  MINIJUEGOS.cynibe = function () {
    nuevaPartida();
    setTimeout(arrancarReloj, 0);
    const pl = PLANETAS.cynibe;
    return `
    <section class="pantalla cynibe" style="--area:${pl.color}">
      <p class="antetitulo">Cynibe · Minijuego</p>
      <h2 class="titulo">Búsqueda de lo que sobra</h2>
      <div class="tarjeta texto-historia">
        <p>Las bodegas y talleres de Cynibe están llenos de cosas que ya no se usan. Con la <strong>lista</strong> en
        mano, encuentra lo que sobra en cada sala, recógelo y llévalo a la caneca correcta antes de que se acabe el tiempo.</p>
        <p><strong>Cómo se juega:</strong> toca un objeto y después la caneca (o arrástralo hasta ella). Cuidado: algunos
        objetos <strong>sí se usan</strong> y deben quedarse. Una caneca equivocada te quita 5 segundos.</p>
        <p class="nota">Tienes una ayuda: <strong>${juego.ayuda}</strong> te da 20 segundos más y señala un objeto de la lista.${textoExtraOrigen("cynibe")}</p>
      </div>
      <p id="cy-mensaje" class="sigma-mensaje" role="status" aria-live="polite">Busca en la sala los objetos de la lista.</p>
      <div id="cy-zona">${htmlZona()}</div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Cynibe (la partida empieza de nuevo)</button>
      </div>
    </section>`;
  };

  // ---------- Acciones ----------
  ACCIONES.tomarObjeto = function (boton) {
    if (!juego || juego.estadoSala !== "jugando") return;
    const i = Number(boton.dataset.valor);
    const o = juego.sala.objetos[i];
    if (!o.sobra) {
      juego.tiempo = Math.max(1, juego.tiempo - 3);
      avisar("cy-mensaje", `${o.dato.icono} <strong>${o.dato.nombre}</strong> no está en la lista: sí se usa. ${o.dato.porque}`);
      boton.classList.remove("tiembla"); void boton.offsetWidth; boton.classList.add("tiembla");
      const t = document.getElementById("cy-tiempo"); if (t) t.textContent = textoTiempo();
      return;
    }
    juego.enMano = juego.enMano === i ? null : i;
    juego.resaltado = null;
    avisar("cy-mensaje", juego.enMano !== null
      ? `Recogiste <strong>${o.dato.nombre}</strong>. Ahora elige la caneca.`
      : "Dejaste el objeto en su sitio.");
    refrescar("#obj-" + i);
  };

  ACCIONES.usarCaneca = function (boton) {
    if (!juego || juego.estadoSala !== "jugando") return;
    if (juego.enMano === null) { avisar("cy-mensaje", "Primero recoge un objeto de la lista."); return; }
    clasificar(juego.enMano, boton.dataset.valor);
  };

  function clasificar(i, idCaneca) {
    const o = juego.sala.objetos[i];
    const caneca = CYNIBE_CANECAS.filter(function (k) { return k.id === idCaneca; })[0];
    if (o.dato.caneca === idCaneca) {
      o.listo = true;
      juego.aciertos++;
      juego.enMano = null;
      let texto = `✓ ${caneca.icono} <strong>${o.dato.nombre}</strong> → ${caneca.nombre}. ${o.dato.porque}`;
      if (faltan() === 0) {
        pararReloj();
        if (juego.numSala === 2) { juego.estadoSala = "ganado"; texto += " ¡Las tres salas están en orden!"; }
        else juego.estadoSala = "lista";
      }
      avisar("cy-mensaje", texto);
      refrescar(juego.estadoSala === "lista" ? '[data-accion="siguienteSala"]'
        : juego.estadoSala === "ganado" ? '[data-accion="ganarMinijuego"]' : null);
    } else {
      juego.errores++;
      juego.tiempo = Math.max(1, juego.tiempo - 5);
      avisar("cy-mensaje", `✗ <strong>${o.dato.nombre}</strong> no va en ${caneca.nombre} (−5 s). Piensa: ¿todavía sirve tal como
        está, se puede arreglar, su material se aprovecha o ya no tiene ningún uso?`);
      refrescar();
    }
  }

  activarArrastre({
    pieza: ".cynibe .objeto-sala",
    destino: ".cynibe .caneca",
    soltar: function (pieza, destino) {
      if (!juego || juego.estadoSala !== "jugando") return;
      const i = Number(pieza.dataset.valor);
      if (!juego.sala.objetos[i].sobra) { ACCIONES.tomarObjeto(pieza); return; }
      juego.enMano = i;
      clasificar(i, destino.dataset.caneca);
    }
  });

  ACCIONES.siguienteSala = function () {
    if (!juego || juego.estadoSala !== "lista") return;
    juego.numSala++;
    prepararSala();
    avisar("cy-mensaje", `Entras a: <strong>${juego.sala.info.nombre}</strong>. Busca los objetos de la lista.`);
    refrescar();
    arrancarReloj();
  };

  ACCIONES.repetirSala = function () {
    if (!juego || juego.estadoSala !== "tiempo") return;
    // los objetos de la sala vuelven al montón para poder salir otra vez
    juego.sala.objetos.forEach(function (o) { if (o.sobra) juego.sobranLibres.push(o.dato); });
    mezclar(juego.sobranLibres);
    prepararSala();
    avisar("cy-mensaje", "La sala se reorganizó. ¡Inténtalo de nuevo!");
    refrescar();
    arrancarReloj();
  };

  ACCIONES.ayudaCynibe = function () {
    if (!juego || juego.ayudas <= 0 || juego.estadoSala !== "jugando") return;
    juego.ayudas--;
    juego.tiempo += 20;
    const pendiente = juego.sala.objetos.filter(function (o) { return o.sobra && !o.listo; })[0];
    juego.resaltado = juego.sala.objetos.indexOf(pendiente);
    avisar("cy-mensaje", `Usas <strong>${juego.ayuda}</strong>: +20 segundos, y el objeto que brilla es <strong>${pendiente.dato.nombre}</strong>.`);
    refrescar();
    const marcado = juego.resaltado;
    setTimeout(function () {
      if (juego && juego.resaltado === marcado) { juego.resaltado = null; refrescar(); }
    }, 3000);
  };
})();
