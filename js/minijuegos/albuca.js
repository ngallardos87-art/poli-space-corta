// =====================================================================
// POLI SPACE — Minijuego de Albuca: Laboratorio de mezclas
// Cada zona afectada llega como un pedido. El jugador mantiene presionado el botón de
// cada componente para verterlo y mira el medidor. Al entregar: puntos por precisión
// y por rapidez. Cada zona purificada vuelve a mostrar vida.
// =====================================================================

(function () {
  const VELOCIDAD = 1;        // partes por segundo mientras se mantiene presionado
  const MAXIMO = 6;           // capacidad del recipiente, en partes
  let juego = null;
  let reloj = null;           // cuenta regresiva del pedido
  let chorro = null;          // intervalo mientras se vierte

  function nuevaPartida() {
    const ayuda = ayudaDelPlaneta("albuca");
    juego = {
      pedidos: mezclar(ALBUCA_PEDIDOS.slice()).slice(0, 5),
      actual: 0,
      mezcla: { base: 0, filtro: 0, micro: 0 },
      tiempo: 0,
      puntos: 0,
      purificadas: [],
      tolerancia: porNivel({ apoyo: 0.4, normal: 0.3, reto: 0.2 }),
      ayuda: ayuda.nombre,
      ayudas: ayuda.cantidad,
      exacto: false,          // con la ayuda, el chorro se detiene solo en la medida exacta
      vertiendo: null,
      fase: "jugando"         // "jugando", "tiempo", "ganado"
    };
    empezarPedido();
  }

  function pedido() { return juego.pedidos[juego.actual]; }
  function meta(id) { return pedido().receta[id] || 0; }
  function total() { return juego.mezcla.base + juego.mezcla.filtro + juego.mezcla.micro; }
  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1).replace(".", ","); }

  function empezarPedido() {
    juego.mezcla = { base: 0, filtro: 0, micro: 0 };
    juego.tiempo = porNivel({ apoyo: 25, normal: 18, reto: 14 });
    juego.exacto = false;
    juego.fase = "jugando";
  }

  // ---------- Relojes ----------
  function arrancarReloj() {
    pararReloj();
    reloj = setInterval(function () {
      if (!juego || !document.getElementById("al-zona")) { pararReloj(); pararChorro(); return; }
      if (juego.fase !== "jugando") { pararReloj(); return; }
      juego.tiempo = Math.max(0, juego.tiempo - 1);
      actualizarIndicadores();
      if (juego.tiempo === 0) {
        pararChorro();
        juego.fase = "tiempo";
        pararReloj();
        avisar("al-mensaje", "⏱ Se acabó el tiempo para este pedido. Puedes intentarlo otra vez.");
        refrescar('[data-accion="repetirPedido"]');
      }
    }, 1000);
  }
  function pararReloj() { if (reloj) { clearInterval(reloj); reloj = null; } }

  function empezarChorro(id) {
    if (!juego || juego.fase !== "jugando" || chorro) return;
    juego.vertiendo = id;
    const paso = 0.05;
    chorro = setInterval(function () {
      if (!juego || !document.getElementById("al-zona")) { pararChorro(); return; }
      if (total() + paso > MAXIMO + 0.001) { pararChorro(); avisar("al-mensaje", "El recipiente está lleno. Vacíalo si te pasaste."); return; }
      juego.mezcla[id] = Math.round((juego.mezcla[id] + paso) * 100) / 100;
      if (juego.exacto && meta(id) > 0 && juego.mezcla[id] >= meta(id)) {
        juego.mezcla[id] = meta(id);
        pararChorro();
      }
      actualizarIndicadores();
    }, 1000 * paso / VELOCIDAD);
    actualizarIndicadores();
  }
  function pararChorro() {
    if (chorro) { clearInterval(chorro); chorro = null; }
    if (juego) { juego.vertiendo = null; actualizarIndicadores(); }
  }

  // ---------- Dibujo ----------
  function htmlRecipiente() {
    const capas = ALBUCA_COMPONENTES.map(function (k) {
      const alto = (juego.mezcla[k.id] / MAXIMO) * 100;
      return `<span class="capa" style="height:${alto}%;background:${k.color}" data-capa="${k.id}"></span>`;
    }).join("");
    const marcas = [];
    for (let i = MAXIMO; i >= 1; i--) marcas.push(`<span class="marca-medidor" style="--n:${i}">${i}</span>`);
    return `
      <div class="recipiente-marco">
        <div class="marcas" aria-hidden="true">${marcas.join("")}</div>
        <div class="recipiente" role="img" aria-label="Recipiente con medidor">
          <div class="capas">${capas}</div>
        </div>
      </div>`;
  }

  function htmlComponentes() {
    return ALBUCA_COMPONENTES.map(function (k) {
      return `
        <div class="componente" style="--c:${k.color}">
          <button class="boton-verter ${juego.vertiendo === k.id ? "vertiendo" : ""}" data-verter="${k.id}"
                  ${juego.fase !== "jugando" ? "disabled" : ""}
                  aria-label="Mantén presionado para verter ${k.nombre}">
            <span class="verter-icono" aria-hidden="true">${k.icono}</span>
            <span>${k.corto}</span>
            <small>Mantén presionado</small>
          </button>
          <p class="medida" id="medida-${k.id}">Llevas <strong>${fmt(juego.mezcla[k.id])}</strong> de ${meta(k.id)}</p>
        </div>`;
    }).join("");
  }

  function htmlZona() {
    if (juego.fase === "ganado") {
      return `
        ${htmlZonas()}
        <div class="tarjeta sigma-ganaste">
          <h3>¡Albuca vuelve a florecer!</h3>
          <p>Purificaste las cinco zonas con <strong>${juego.puntos} puntos</strong>. Sin lluvia ácida ni suelos tóxicos, las
          plantas ya no necesitan defenderse y el planeta vuelve a ser habitable.</p>
          <button class="boton" data-accion="ganarMinijuego">Continuar →</button>
        </div>`;
    }
    const p = pedido();
    const receta = ALBUCA_COMPONENTES.filter(function (k) { return meta(k.id) > 0; })
      .map(function (k) { return `<li>${k.icono} ${k.nombre}: <strong>${meta(k.id)} ${meta(k.id) === 1 ? "parte" : "partes"}</strong></li>`; })
      .join("");
    const ninguno = ALBUCA_COMPONENTES.filter(function (k) { return meta(k.id) === 0; })
      .map(function (k) { return k.corto.toLowerCase(); });
    return `
      <div class="al-barra">
        <span class="chip">Pedido ${juego.actual + 1} de 5</span>
        <span id="al-tiempo" class="cy-tiempo">⏱ ${juego.tiempo} s</span>
        <span class="al-puntos">⭐ ${juego.puntos} puntos</span>
        <button class="boton secundario" data-accion="ayudaAlbuca" ${juego.ayudas > 0 && juego.fase === "jugando" && !juego.exacto ? "" : "disabled"}>
          ✨ Usar ${juego.ayuda} (${juego.ayudas})</button>
      </div>
      <div class="al-juego">
        <div class="tarjeta pedido">
          <p class="antetitulo-oscuro">📋 Pedido · ${p.zona}</p>
          <h3>${p.problema}</h3>
          <ul>${receta}</ul>
          ${ninguno.length ? `<p class="nota">Sin ${ninguno.join(" ni ")}.</p>` : ""}
          <p class="nota">Margen permitido: ± ${fmt(juego.tolerancia)} por componente.</p>
        </div>
        ${htmlRecipiente()}
      </div>
      <div class="componentes">${htmlComponentes()}</div>
      <div class="botones al-botones">
        <button class="boton secundario" data-accion="vaciarMezcla" ${juego.fase === "jugando" ? "" : "disabled"}>↺ Vaciar el recipiente</button>
        ${juego.fase === "tiempo"
          ? `<button class="boton" data-accion="repetirPedido">Intentar el pedido otra vez</button>`
          : `<button class="boton" data-accion="entregarMezcla">Entregar la mezcla ✓</button>`}
      </div>
      ${htmlZonas()}`;
  }

  function htmlZonas() {
    return `
      <ul class="zonas-albuca" aria-label="Zonas de Albuca">
        ${juego.pedidos.map(function (p, i) {
          const ok = juego.purificadas.indexOf(i) !== -1;
          return `<li class="${ok ? "viva" : ""}"><span aria-hidden="true">${ok ? "🌿" : "🥀"}</span> ${p.zona}
            <small>${ok ? "Purificada" : "Afectada"}</small></li>`;
        }).join("")}
      </ul>`;
  }

  // Cambia solo los números y el recipiente (sin redibujar los botones que se están presionando).
  function actualizarIndicadores() {
    if (!juego || juego.fase === "ganado" || !document.getElementById("al-zona")) return;
    ALBUCA_COMPONENTES.forEach(function (k) {
      const capa = document.querySelector('[data-capa="' + k.id + '"]');
      if (capa) capa.style.height = (juego.mezcla[k.id] / MAXIMO) * 100 + "%";
      const m = document.getElementById("medida-" + k.id);
      if (m) m.innerHTML = `Llevas <strong>${fmt(juego.mezcla[k.id])}</strong> de ${meta(k.id)}`;
      const b = document.querySelector('[data-verter="' + k.id + '"]');
      if (b) b.classList.toggle("vertiendo", juego.vertiendo === k.id);
    });
    const t = document.getElementById("al-tiempo");
    if (t) { t.textContent = "⏱ " + juego.tiempo + " s"; t.classList.toggle("poco", juego.tiempo <= 5); }
  }

  function refrescar(enfocar) {
    const zona = document.getElementById("al-zona");
    if (!zona) return;
    zona.innerHTML = htmlZona();
    const el = enfocar ? zona.querySelector(enfocar) : null;
    if (el) el.focus({ preventScroll: true });
  }

  MINIJUEGOS.albuca = function () {
    pararChorro();
    nuevaPartida();
    setTimeout(arrancarReloj, 0);
    const pl = PLANETAS.albuca;
    return `
    <section class="pantalla albuca" style="--area:${pl.color}">
      <p class="antetitulo">Albuca · Minijuego</p>
      <h2 class="titulo">Laboratorio de mezclas</h2>
      <div class="tarjeta texto-historia">
        <p>Cada zona dañada de Albuca llega como un <strong>pedido</strong>. Prepara la mezcla con las proporciones
        correctas: <strong>bases neutralizantes</strong>, <strong>filtros minerales</strong> y
        <strong>microorganismos</strong> que limpian el suelo.</p>
        <p><strong>Cómo se juega:</strong> mantén presionado el botón de un componente para verterlo y suéltalo cuando el
        medidor llegue a la cantidad del pedido. Con el teclado: mantén presionada la barra espaciadora sobre el botón.
        Luego pulsa <strong>Entregar</strong>. Ganas puntos por precisión y por rapidez.</p>
        <p class="nota">Tienes una ayuda: con <strong>${juego.ayuda}</strong>, en un pedido cada componente se detiene solo
        en la medida exacta.${textoExtraOrigen("albuca")}</p>
      </div>
      <p id="al-mensaje" class="sigma-mensaje" role="status" aria-live="polite">Lee el pedido y empieza a verter.</p>
      <div id="al-zona">${htmlZona()}</div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Albuca (la partida empieza de nuevo)</button>
      </div>
    </section>`;
  };

  // ---------- Verter: mantener presionado (mouse, dedo o teclado) ----------
  document.addEventListener("pointerdown", function (e) {
    const b = e.target.closest("[data-verter]");
    if (!b || b.disabled || !juego) return;
    e.preventDefault();
    empezarChorro(b.dataset.verter);
  });
  ["pointerup", "pointercancel"].forEach(function (tipo) {
    document.addEventListener(tipo, function () { if (chorro) pararChorro(); });
  });
  document.addEventListener("pointerout", function (e) {
    if (chorro && e.target.closest && e.target.closest("[data-verter]") &&
        !(e.relatedTarget && e.target.closest("[data-verter]").contains(e.relatedTarget))) pararChorro();
  });
  document.addEventListener("keydown", function (e) {
    const b = e.target.closest && e.target.closest("[data-verter]");
    if (!b || b.disabled || (e.key !== " " && e.key !== "Enter")) return;
    e.preventDefault();
    if (!e.repeat) empezarChorro(b.dataset.verter);
  });
  document.addEventListener("keyup", function (e) {
    if (chorro && (e.key === " " || e.key === "Enter")) pararChorro();
  });
  window.addEventListener("blur", function () { if (chorro) pararChorro(); });

  // ---------- Acciones ----------
  ACCIONES.vaciarMezcla = function () {
    if (!juego || juego.fase !== "jugando") return;
    pararChorro();
    juego.mezcla = { base: 0, filtro: 0, micro: 0 };
    avisar("al-mensaje", "Vaciaste el recipiente. Empieza otra vez la mezcla.");
    actualizarIndicadores();
  };

  ACCIONES.entregarMezcla = function () {
    if (!juego || juego.fase !== "jugando") return;
    pararChorro();
    if (total() === 0) { avisar("al-mensaje", "El recipiente está vacío. Primero vierte los componentes."); return; }
    const p = pedido();
    const fallas = [];
    let error = 0;
    ALBUCA_COMPONENTES.forEach(function (k) {
      const dif = juego.mezcla[k.id] - meta(k.id);
      error += Math.abs(dif);
      if (Math.abs(dif) > juego.tolerancia + 0.001) {
        fallas.push((dif > 0 ? "sobra " : "falta ") + k.corto.toLowerCase());
      }
    });
    if (fallas.length) {
      juego.mezcla = { base: 0, filtro: 0, micro: 0 };
      avisar("al-mensaje", `✗ La zona no se purificó: ${fallas.join(" y ")}. El recipiente se vació; prepara la mezcla otra vez.`);
      actualizarIndicadores();
      return;
    }
    const precision = Math.max(0, Math.round(100 - error * 100));
    const rapidez = juego.tiempo * 3;
    juego.puntos += precision + rapidez;
    juego.purificadas.push(juego.actual);
    let texto = `✓ ¡${p.zona} purificada! +${precision} por precisión y +${rapidez} por rapidez. ${p.porque}`;
    if (juego.actual === juego.pedidos.length - 1) {
      juego.fase = "ganado";
      pararReloj();
      avisar("al-mensaje", texto);
      refrescar('[data-accion="ganarMinijuego"]');
      return;
    }
    juego.actual++;
    empezarPedido();
    avisar("al-mensaje", texto + ` Siguiente pedido: <strong>${pedido().problema}</strong>.`);
    refrescar();
    arrancarReloj();
  };

  ACCIONES.repetirPedido = function () {
    if (!juego || juego.fase !== "tiempo") return;
    empezarPedido();
    avisar("al-mensaje", "El reloj empieza de nuevo. ¡Tú puedes!");
    refrescar();
    arrancarReloj();
  };

  ACCIONES.ayudaAlbuca = function () {
    if (!juego || juego.ayudas <= 0 || juego.fase !== "jugando" || juego.exacto) return;
    juego.ayudas--;
    juego.exacto = true;
    avisar("al-mensaje", `Usas <strong>${juego.ayuda}</strong>: en este pedido cada componente se detiene solo en la medida exacta.`);
    refrescar();
  };
})();
