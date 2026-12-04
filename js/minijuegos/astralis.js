// =====================================================================
// POLI SPACE — Minijuego de Astralis-0: Cultivo Cromático y Equilibrio Nutricional
// Juego por temporadas (siembra → crecimiento → cosecha) con 6 parcelas, agua y
// semillas ancestrales limitadas.
//   · Repetir el mismo cultivo en una parcela la empobrece; rotar la cuida.
//   · Las legumbres y las Semillas Prisma devuelven nutrientes; una parcela sin sembrar descansa.
//   · Combinar dos semillas distintas crea una Semilla Prisma, que da cosecha de los dos grupos.
// Se gana con una cosecha variada (todos los grupos) y equilibrada (ninguno se dispara).
// =====================================================================

(function () {
  const TEMPORADAS = 4;
  let juego = null;

  function cultivo(id) { return ASTRALIS_CULTIVOS.filter(function (c) { return c.id === id; })[0]; }

  function nuevaPartida() {
    const ayuda = ayudaDelPlaneta("astralis-0");
    const stock = porNivel({ apoyo: 5, normal: 4, reto: 3 });
    const semillas = {};
    ASTRALIS_CULTIVOS.forEach(function (c) { semillas[c.id] = stock; });
    const cosecha = {};
    ASTRALIS_CULTIVOS.forEach(function (c) { cosecha[c.id] = 0; });
    // Al llegar, todo era monocultivo de maíz y los suelos están agrietados.
    const fertilidades = mezclar([2, 2, 1, 1, 1, 0]);
    juego = {
      temporada: 1,
      fase: "siembra",            // "siembra", "cosecha" (resumen), "fin"
      parcelas: fertilidades.map(function (f) { return { fertilidad: f, antes: "cereal", sembrado: null }; }),
      semillas: semillas,
      prismas: [],                // cada Semilla Prisma: [grupoA, grupoB]
      aguaMax: porNivel({ apoyo: 6, normal: 5, reto: 4 }),
      aguaExtra: 0,
      cosecha: cosecha,
      meta: porNivel({ apoyo: 1, normal: 2, reto: 2 }),
      diferencia: porNivel({ apoyo: 4, normal: 3, reto: 2 }),
      elegida: null,              // semilla elegida: "cereal"… o "prisma-0"
      combinar: [],               // semillas marcadas para combinar
      resumen: [],
      gano: false,
      ayuda: ayuda.nombre,
      ayudas: ayuda.cantidad
    };
  }

  function aguaUsada() {
    return juego.parcelas.reduce(function (s, p) {
      if (!p.sembrado) return s;
      return s + (p.sembrado.tipo === "prisma" ? 1 : cultivo(p.sembrado.tipo).agua);
    }, 0);
  }
  function aguaTotal() { return juego.aguaMax + juego.aguaExtra; }
  function nombreSemilla(s) {
    return s.tipo === "prisma"
      ? "Semilla Prisma (" + s.grupos.map(function (g) { return cultivo(g).nombre; }).join(" + ") + ")"
      : cultivo(s.tipo).nombre;
  }
  function iconoSemilla(s) {
    return s.tipo === "prisma" ? "🌈" : cultivo(s.tipo).icono;
  }
  function puntos(f) { return "●".repeat(f) + "○".repeat(3 - f); }

  // ¿La cosecha es variada y equilibrada?
  function evaluar() {
    const valores = ASTRALIS_CULTIVOS.map(function (c) { return juego.cosecha[c.id]; });
    const faltan = ASTRALIS_CULTIVOS.filter(function (c) { return juego.cosecha[c.id] < juego.meta; });
    const max = Math.max.apply(null, valores), min = Math.min.apply(null, valores);
    return { faltan: faltan, equilibrada: max - min <= juego.diferencia, max: max, min: min };
  }

  // ---------- Dibujo ----------
  function htmlBolsa() {
    const normales = ASTRALIS_CULTIVOS.map(function (c) {
      const sel = juego.elegida === c.id;
      const marcado = juego.combinar.indexOf(c.id) !== -1;
      return `
        <div class="semilla-fila">
          <button class="semilla ${sel ? "elegida" : ""}" style="--c:${c.color}" data-accion="elegirSemilla" data-valor="${c.id}"
                  aria-pressed="${sel}" ${juego.semillas[c.id] > 0 && juego.fase === "siembra" ? "" : "disabled"}>
            <span class="semilla-icono" aria-hidden="true">${c.icono}</span>
            <span class="semilla-texto"><strong>${c.nombre}</strong><small>${c.grupo} · ${c.aporta} · 💧${c.agua}</small></span>
            <span class="semilla-stock" aria-label="Quedan ${juego.semillas[c.id]}">×${juego.semillas[c.id]}</span>
          </button>
          <label class="combinar-marca"><input type="checkbox" data-combinar="${c.id}" ${marcado ? "checked" : ""}
            ${juego.semillas[c.id] > 0 && juego.fase === "siembra" ? "" : "disabled"}> combinar</label>
        </div>`;
    }).join("");
    const prismas = juego.prismas.map(function (g, i) {
      const id = "prisma-" + i;
      const sel = juego.elegida === id;
      return `
        <button class="semilla prisma ${sel ? "elegida" : ""}" data-accion="elegirSemilla" data-valor="${id}" aria-pressed="${sel}"
                ${juego.fase === "siembra" ? "" : "disabled"}>
          <span class="semilla-icono" aria-hidden="true">🌈</span>
          <span class="semilla-texto"><strong>Semilla Prisma</strong>
          <small>${g.map(function (x) { return cultivo(x).icono + " " + cultivo(x).grupo; }).join(" + ")} · devuelve nutrientes · 💧1</small></span>
        </button>`;
    }).join("");
    return `
      <div class="tarjeta bolsa">
        <h3>🎒 Semillas ancestrales</h3>
        ${normales}
        <button class="boton secundario boton-combinar" data-accion="combinarSemillas"
                ${juego.combinar.length === 2 && juego.fase === "siembra" ? "" : "disabled"}>
          🌈 Combinar las 2 marcadas en una Semilla Prisma</button>
        ${prismas ? `<div class="prismas">${prismas}</div>` : ""}
      </div>`;
  }

  function htmlParcelas() {
    return juego.parcelas.map(function (p, i) {
      const antes = p.antes ? cultivo(p.antes) : null;
      const s = p.sembrado;
      const color = s ? (s.tipo === "prisma" ? "linear-gradient(135deg,#f2c94c,#7cc95a,#8fd3ff,#e2477f)" : cultivo(s.tipo).color) : "transparent";
      return `
        <button class="parcela fert-${p.fertilidad}" data-accion="sembrarParcela" data-valor="${i}" id="parcela-${i}"
                ${juego.fase === "siembra" ? "" : "disabled"}
                aria-label="Parcela ${i + 1}. Suelo ${ASTRALIS_SUELO[p.fertilidad].toLowerCase()}. ${antes ? "Antes: " + antes.nombre + "." : "Antes: descanso."} ${s ? "Sembrado: " + nombreSemilla(s) : "Sin sembrar: descansa"}">
          <span class="parcela-num">Parcela ${i + 1}</span>
          <span class="parcela-suelo"><span aria-hidden="true">${puntos(p.fertilidad)}</span> ${ASTRALIS_SUELO[p.fertilidad]}</span>
          <span class="parcela-centro" style="background:${color}">${s ? iconoSemilla(s) : "·"}</span>
          <span class="parcela-antes">${s ? nombreSemilla(s) : "En descanso"}</span>
          <small class="parcela-antes">Antes: ${antes ? antes.icono + " " + antes.nombre : "descanso"}</small>
        </button>`;
    }).join("");
  }

  function htmlCosecha() {
    const ev = evaluar();
    const barras = ASTRALIS_CULTIVOS.map(function (c) {
      const n = juego.cosecha[c.id];
      const ok = n >= juego.meta;
      return `
        <li class="barra-cosecha">
          <span class="barra-nombre">${c.icono} ${c.grupo}</span>
          <span class="barra-pista" aria-hidden="true"><span style="width:${Math.min(100, n * 12.5)}%;background:${c.color}"></span>
            <span class="barra-meta" style="left:${juego.meta * 12.5}%"></span></span>
          <span class="barra-num">${n} ${ok ? "✓" : ""}</span>
        </li>`;
    }).join("");
    return `
      <div class="tarjeta cosecha-total">
        <h3>🧺 Cosecha guardada</h3>
        <p class="nota">Meta: al menos ${juego.meta} de cada grupo, y que entre el grupo con más y el de menos no haya más de
        ${juego.diferencia} de diferencia. ${ev.equilibrada ? "✓ Por ahora está equilibrada." : "⚠ Ahora mismo está desequilibrada."}</p>
        <ul class="barras">${barras}</ul>
      </div>`;
  }

  function htmlZona() {
    const fases = ["Siembra", "Crecimiento", "Cosecha"].map(function (f, i) {
      const activa = (juego.fase === "siembra" && i === 0) || (juego.fase !== "siembra" && i === 2);
      return `<span class="fase-chip ${activa ? "activa" : ""}">${f}</span>`;
    }).join("<span aria-hidden=\"true\">▸</span>");
    let panel = "";
    if (juego.fase === "cosecha") {
      panel = `
        <div class="tarjeta resumen-temporada">
          <h3>Cosecha de la temporada ${juego.temporada}</h3>
          <ul>${juego.resumen.map(function (r) { return "<li>" + r + "</li>"; }).join("")}</ul>
          <button class="boton" data-accion="siguienteTemporada">${juego.temporada < TEMPORADAS ? "Empezar la temporada " + (juego.temporada + 1) + " →" : "Ver el resultado →"}</button>
        </div>`;
    } else if (juego.fase === "fin") {
      const ev = evaluar();
      panel = juego.gano ? `
        <div class="tarjeta sigma-ganaste">
          <h3>¡Astralis-0 recupera sus colores!</h3>
          <p>Tu cosecha es variada y está equilibrada: hay alimento con energía, proteína, fibra y vitaminas para todas las
          comunidades. La diversidad volvió a ser la fuerza del planeta.</p>
          <button class="boton" data-accion="ganarMinijuego">Continuar →</button>
        </div>` : `
        <div class="tarjeta aviso-sala">
          <h3>La cosecha todavía no alcanza</h3>
          <p>${ev.faltan.length ? "Faltó cosechar lo suficiente de: " + ev.faltan.map(function (c) { return c.icono + " " + c.grupo; }).join(", ") + ". " : ""}
          ${ev.equilibrada ? "" : "Un grupo quedó muy por encima de los demás: la cosecha está desequilibrada. "}
          Recuerda: rota los cultivos, deja descansar las parcelas cansadas y usa legumbres o Semillas Prisma para devolver nutrientes.</p>
          <button class="boton" data-accion="reiniciarCultivo">Sembrar de nuevo</button>
        </div>`;
    }
    return `
      <div class="al-barra">
        <span class="chip">Temporada ${Math.min(juego.temporada, TEMPORADAS)} de ${TEMPORADAS}</span>
        <span class="fases-cultivo">${fases}</span>
        <span class="agua">💧 Agua: ${aguaTotal() - aguaUsada()} de ${aguaTotal()}</span>
        <button class="boton secundario" data-accion="ayudaAstralis" ${juego.ayudas > 0 && juego.fase === "siembra" ? "" : "disabled"}>
          ✨ Usar ${juego.ayuda} (${juego.ayudas})</button>
      </div>
      ${panel}
      <div class="cultivo-juego">
        <div>
          <div class="parcelas" role="group" aria-label="Parcelas">${htmlParcelas()}</div>
          ${juego.fase === "siembra" ? `<div class="botones al-botones">
            <button class="boton" data-accion="cosechar">🌱 Dejar crecer y cosechar</button></div>` : ""}
        </div>
        ${htmlBolsa()}
      </div>
      ${htmlCosecha()}`;
  }

  function refrescar(enfocar) {
    const zona = document.getElementById("as-zona");
    if (!zona) return;
    zona.innerHTML = htmlZona();
    const el = enfocar ? zona.querySelector(enfocar) : null;
    if (el) el.focus({ preventScroll: true });
  }

  MINIJUEGOS["astralis-0"] = function () {
    nuevaPartida();
    const pl = PLANETAS["astralis-0"];
    return `
    <section class="pantalla astralis" style="--area:${pl.color}">
      <p class="antetitulo">Astralis-0 · Minijuego en solitario</p>
      <h2 class="titulo">Cultivo Cromático</h2>
      <div class="tarjeta texto-historia">
        <p>Los campos de Astralis-0 eran un solo monocultivo de maíz, y los suelos se agrietaron. Tienes
        <strong>${TEMPORADAS} temporadas</strong>, 6 parcelas, agua y semillas ancestrales limitadas para lograr una cosecha
        <strong>variada y equilibrada</strong>.</p>
        <p><strong>Cómo se juega:</strong> elige una semilla y toca una parcela para sembrarla (tócala otra vez para
        quitarla). Al cosechar, el suelo cambia:</p>
        <ul>
          <li>Repetir el mismo cultivo que antes: el suelo pierde 2 puntos. Otro cultivo: pierde 1.</li>
          <li>Legumbres 🥜 y Semillas Prisma 🌈: el suelo <strong>gana</strong> 1 punto. Sin sembrar: la parcela descansa y gana 1.</li>
          <li>En un suelo <strong>agotado</strong> solo crecen legumbres o Semillas Prisma. En un suelo <strong>fértil</strong> la cosecha es doble.</li>
          <li>Marca dos semillas distintas en «combinar» para crear una <strong>Semilla Prisma</strong>: da cosecha de los dos grupos.</li>
        </ul>
        <p class="nota">Tienes una ayuda: <strong>${juego.ayuda}</strong> encuentra un canal de riego escondido (+2 de agua en
        una temporada).${textoExtraOrigen("astralis-0")}</p>
      </div>
      <p id="as-mensaje" class="sigma-mensaje" role="status" aria-live="polite">Elige una semilla para empezar a sembrar.</p>
      <div id="as-zona">${htmlZona()}</div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Astralis-0 (la partida empieza de nuevo)</button>
      </div>
    </section>`;
  };

  // ---------- Acciones ----------
  ACCIONES.elegirSemilla = function (boton) {
    if (!juego || juego.fase !== "siembra") return;
    const v = boton.dataset.valor;
    juego.elegida = juego.elegida === v ? null : v;
    const texto = juego.elegida
      ? (v.indexOf("prisma") === 0 ? "Elegiste una Semilla Prisma." : `Elegiste ${cultivo(v).icono} ${cultivo(v).nombre}.`) + " Ahora toca una parcela."
      : "Elige una semilla.";
    avisar("as-mensaje", texto);
    refrescar('[data-accion="elegirSemilla"][data-valor="' + v + '"]');
  };

  ACCIONES.sembrarParcela = function (boton) {
    if (!juego || juego.fase !== "siembra") return;
    const i = Number(boton.dataset.valor);
    const p = juego.parcelas[i];
    // Tocar una parcela sembrada quita la semilla (se devuelve a la bolsa).
    if (p.sembrado) {
      if (p.sembrado.tipo === "prisma") juego.prismas.push(p.sembrado.grupos);
      else juego.semillas[p.sembrado.tipo]++;
      avisar("as-mensaje", `Quitaste ${nombreSemilla(p.sembrado)} de la parcela ${i + 1}: vuelve a tu bolsa.`);
      p.sembrado = null;
      refrescar("#parcela-" + i);
      return;
    }
    if (!juego.elegida) { avisar("as-mensaje", "Primero elige una semilla de tu bolsa."); return; }
    let semilla;
    if (juego.elegida.indexOf("prisma") === 0) {
      semilla = { tipo: "prisma", grupos: juego.prismas[Number(juego.elegida.split("-")[1])] };
    } else {
      semilla = { tipo: juego.elegida };
      if (p.fertilidad === 0 && semilla.tipo !== "legumbre") {
        avisar("as-mensaje", `La parcela ${i + 1} está agotada: ahí solo crecen legumbres 🥜 o Semillas Prisma 🌈. También puedes dejarla descansar.`);
        return;
      }
    }
    const gasto = semilla.tipo === "prisma" ? 1 : cultivo(semilla.tipo).agua;
    if (aguaUsada() + gasto > aguaTotal()) {
      avisar("as-mensaje", "No queda agua suficiente en esta temporada. Deja descansar las demás parcelas o quita una siembra.");
      return;
    }
    if (semilla.tipo === "prisma") {
      juego.prismas.splice(Number(juego.elegida.split("-")[1]), 1);
      juego.elegida = null;
    } else {
      juego.semillas[semilla.tipo]--;
      if (juego.semillas[semilla.tipo] === 0) juego.elegida = null;
    }
    p.sembrado = semilla;
    const aviso = semilla.tipo !== "prisma" && semilla.tipo === p.antes
      ? " ⚠ Es el mismo cultivo de antes: el suelo se empobrecerá más." : "";
    avisar("as-mensaje", `Sembraste ${nombreSemilla(semilla)} en la parcela ${i + 1}.${aviso}`);
    refrescar("#parcela-" + i);
  };

  // Marcar semillas para combinar (casillas de verificación).
  document.addEventListener("change", function (e) {
    const id = e.target.dataset && e.target.dataset.combinar;
    if (!id || !juego) return;
    if (e.target.checked) {
      if (juego.combinar.length >= 2) juego.combinar.shift();
      juego.combinar.push(id);
    } else {
      juego.combinar = juego.combinar.filter(function (x) { return x !== id; });
    }
    refrescar('[data-combinar="' + id + '"]');
  });

  ACCIONES.combinarSemillas = function () {
    if (!juego || juego.combinar.length !== 2 || juego.fase !== "siembra") return;
    const a = juego.combinar[0], b = juego.combinar[1];
    if (juego.semillas[a] < 1 || juego.semillas[b] < 1) return;
    juego.semillas[a]--; juego.semillas[b]--;
    juego.prismas.push([a, b]);
    juego.combinar = [];
    avisar("as-mensaje", `🌈 Combinaste ${cultivo(a).nombre} y ${cultivo(b).nombre}: ¡nueva Semilla Prisma! Da cosecha de los dos grupos y devuelve color al suelo.`);
    refrescar('[data-accion="elegirSemilla"][data-valor="prisma-' + (juego.prismas.length - 1) + '"]');
  };

  ACCIONES.cosechar = function () {
    if (!juego || juego.fase !== "siembra") return;
    const resumen = [];
    juego.parcelas.forEach(function (p, i) {
      const s = p.sembrado;
      const antes = p.fertilidad;
      if (!s) {
        p.fertilidad = Math.min(3, p.fertilidad + 1);
        p.antes = null;
        resumen.push(`Parcela ${i + 1}: descansó. Suelo ${ASTRALIS_SUELO[antes].toLowerCase()} → ${ASTRALIS_SUELO[p.fertilidad].toLowerCase()}.`);
        return;
      }
      const doble = antes === 3 ? 2 : 1;
      const grupos = s.tipo === "prisma" ? s.grupos : [s.tipo];
      grupos.forEach(function (g) { juego.cosecha[g] += doble; });
      if (s.tipo === "prisma" || s.tipo === "legumbre") p.fertilidad = Math.min(3, p.fertilidad + 1);
      else if (s.tipo === p.antes) p.fertilidad = Math.max(0, p.fertilidad - 2);
      else p.fertilidad = Math.max(0, p.fertilidad - 1);
      p.antes = s.tipo === "prisma" ? null : s.tipo;
      p.sembrado = null;
      const que = grupos.map(function (g) { return doble + " de " + cultivo(g).grupo.toLowerCase(); }).join(" y ");
      resumen.push(`Parcela ${i + 1}: ${iconoSemilla(s)} cosechaste ${que}${doble === 2 ? " (¡suelo fértil, cosecha doble!)" : ""}. Suelo ${ASTRALIS_SUELO[antes].toLowerCase()} → ${ASTRALIS_SUELO[p.fertilidad].toLowerCase()}.`);
    });
    juego.resumen = resumen;
    juego.fase = "cosecha";
    juego.elegida = null;
    avisar("as-mensaje", `Terminó la temporada ${juego.temporada}. Mira cómo quedaron tu cosecha y tus suelos.`);
    refrescar('[data-accion="siguienteTemporada"]');
  };

  ACCIONES.siguienteTemporada = function () {
    if (!juego || juego.fase !== "cosecha") return;
    juego.aguaExtra = 0;
    if (juego.temporada >= TEMPORADAS) {
      const ev = evaluar();
      juego.gano = ev.faltan.length === 0 && ev.equilibrada;
      juego.fase = "fin";
      avisar("as-mensaje", juego.gano ? "¡Cosecha variada y equilibrada!" : "La cosecha todavía no está variada y equilibrada.");
      refrescar(juego.gano ? '[data-accion="ganarMinijuego"]' : '[data-accion="reiniciarCultivo"]');
      return;
    }
    juego.temporada++;
    juego.fase = "siembra";
    avisar("as-mensaje", `Empieza la temporada ${juego.temporada}: el agua se renueva. ¡A sembrar!`);
    refrescar();
  };

  ACCIONES.reiniciarCultivo = function () {
    nuevaPartida();
    avisar("as-mensaje", "Los campos vuelven al comienzo. ¡Inténtalo de nuevo!");
    refrescar();
  };

  ACCIONES.ayudaAstralis = function () {
    if (!juego || juego.ayudas <= 0 || juego.fase !== "siembra") return;
    juego.ayudas--;
    juego.aguaExtra += 2;
    avisar("as-mensaje", `Usas <strong>${juego.ayuda}</strong>: encuentras un canal de riego escondido. +2 de agua en esta temporada.`);
    refrescar();
  };
})();
