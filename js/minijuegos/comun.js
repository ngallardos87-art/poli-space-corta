// =====================================================================
// POLI SPACE — Herramientas que comparten los minijuegos
// (mezclar al azar, nivel de dificultad, ayudas y arrastrar con mouse o con el dedo)
// =====================================================================

// Mezcla una lista al azar (método de Fisher-Yates). Cambia la lista y la devuelve.
function mezclar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = lista[i]; lista[i] = lista[j]; lista[j] = t;
  }
  return lista;
}

// Nivel de dificultad según los acertijos de la bitácora: "apoyo", "normal" o "reto".
function nivelJuego() {
  return (estado.resultado && estado.resultado.nivel) || "normal";
}

// Elige un valor según el nivel: porNivel({ apoyo: 120, normal: 90, reto: 70 }).
function porNivel(valores) {
  const n = nivelJuego();
  return valores[n] !== undefined ? valores[n] : valores.normal;
}

// Nombre de la ayuda (habilidad pasiva del personaje) y cuántas hay en este planeta:
// una, y una más en el planeta de origen (ventaja de territorio).
function ayudaDelPlaneta(idPlaneta) {
  return {
    nombre: AYUDAS[AREAS[estado.resultado.principal].personaje],
    cantidad: planetaDeOrigen() === idPlaneta ? 2 : 1
  };
}

function textoExtraOrigen(idPlaneta) {
  return planetaDeOrigen() === idPlaneta
    ? ` Como ${PLANETAS[idPlaneta].nombre} es tu planeta de origen, tienes una ayuda más.` : "";
}

// Presentación corta de un minijuego: una frase y un botón "¿Cómo se juega?" que se abre si hace falta.
function introJuego(resumen, detalle, ayuda) {
  return `
    <div class="intro-juego">
      <p class="intro-resumen">${resumen}</p>
      <details class="como-se-juega">
        <summary>❓ ¿Cómo se juega?</summary>
        ${detalle}
        <p class="nota">✨ ${ayuda}</p>
      </details>
    </div>`;
}

// Escribe un mensaje en una zona "status" si todavía existe (el jugador pudo haber salido).
function avisar(idZona, html) {
  const zona = document.getElementById(idZona);
  if (zona) zona.innerHTML = html;
}

// ---------------------------------------------------------------------
// Arrastrar y soltar con eventos "pointer" (sirve con mouse, lápiz y dedo).
// Cada minijuego registra qué se arrastra (pieza) y dónde se suelta (destino).
// Tocar sin mover sigue funcionando como un clic normal (tocar y luego tocar el destino).
// ---------------------------------------------------------------------
const ARRASTRES = [];
let ignorarClicHasta = 0;

function activarArrastre(config) {
  ARRASTRES.push(config); // config: { pieza: "selector", destino: "selector", soltar: function (piezaEl, destinoEl) {} }
}

(function () {
  let actual = null; // { config, pieza, x, y, fantasma, sobre }

  function limpiar() {
    if (!actual) return;
    if (actual.fantasma) actual.fantasma.remove();
    if (actual.pieza) actual.pieza.classList.remove("arrastrando");
    if (actual.sobre) actual.sobre.classList.remove("destino-activo");
    actual = null;
  }

  document.addEventListener("pointerdown", function (e) {
    if (e.button > 0) return;
    for (const config of ARRASTRES) {
      const pieza = e.target.closest(config.pieza);
      if (pieza && !pieza.disabled) {
        actual = { config: config, pieza: pieza, x: e.clientX, y: e.clientY, fantasma: null, sobre: null };
        return;
      }
    }
  });

  document.addEventListener("pointermove", function (e) {
    if (!actual) return;
    if (!actual.fantasma) {
      if (Math.hypot(e.clientX - actual.x, e.clientY - actual.y) < 10) return; // todavía es un toque
      const f = actual.pieza.cloneNode(true);
      f.removeAttribute("id");
      f.classList.add("fantasma");
      f.setAttribute("aria-hidden", "true");
      const r = actual.pieza.getBoundingClientRect();
      f.style.width = r.width + "px";
      document.body.appendChild(f);
      actual.fantasma = f;
      actual.pieza.classList.add("arrastrando");
    }
    actual.fantasma.style.left = e.clientX + "px";
    actual.fantasma.style.top = e.clientY + "px";
    const debajo = document.elementFromPoint(e.clientX, e.clientY);
    const destino = debajo && debajo.closest(actual.config.destino);
    if (destino !== actual.sobre) {
      if (actual.sobre) actual.sobre.classList.remove("destino-activo");
      if (destino) destino.classList.add("destino-activo");
      actual.sobre = destino;
    }
  });

  document.addEventListener("pointerup", function (e) {
    if (!actual) return;
    if (actual.fantasma) {
      const debajo = document.elementFromPoint(e.clientX, e.clientY);
      const destino = debajo && debajo.closest(actual.config.destino);
      const config = actual.config, pieza = actual.pieza;
      ignorarClicHasta = Date.now() + 350; // el arrastre no cuenta como clic
      limpiar();
      if (destino) config.soltar(pieza, destino);
      return;
    }
    actual = null;
  });

  document.addEventListener("pointercancel", limpiar);

  // Después de arrastrar, el navegador a veces "hace clic": se ignora.
  window.addEventListener("click", function (e) {
    if (Date.now() < ignorarClicHasta) { e.stopPropagation(); e.preventDefault(); }
  }, true);
})();
