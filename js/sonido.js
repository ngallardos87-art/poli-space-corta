// =====================================================================
// POLI SPACE — Sonidos suaves (hechos con código: no necesitan archivos ni internet)
// sonar("elegir"), sonar("avanzar"), sonar("planeta") o sonar("ganar"). Se pueden silenciar con un botón;
// la preferencia se guarda en este navegador.
// =====================================================================

(function () {
  const CLAVE = "polispace-sonido";
  let contexto = null;

  function activo() {
    try { return localStorage.getItem(CLAVE) !== "no"; } catch (e) { return true; }
  }

  window.sonidoActivo = activo;

  window.cambiarSonido = function () {
    try { localStorage.setItem(CLAVE, activo() ? "no" : "si"); } catch (e) { /* sin guardado: no pasa nada */ }
  };

  // Una nota corta: frecuencia (Hz), cuándo empieza (s), duración (s), volumen y forma de onda.
  function nota(f, inicio, dur, vol, onda) {
    const t = contexto.currentTime + inicio;
    const osc = contexto.createOscillator();
    const gan = contexto.createGain();
    osc.type = onda || "sine";
    osc.frequency.setValueAtTime(f, t);
    gan.gain.setValueAtTime(0.0001, t);
    gan.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    gan.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gan).connect(contexto.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  window.sonar = function (tipo) {
    if (!activo()) return;
    try {
      if (!contexto) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        contexto = new Ctx();
      }
      if (contexto.state === "suspended") contexto.resume();
      if (tipo === "elegir") {
        nota(660, 0, 0.12, 0.08, "triangle");
        nota(990, 0.06, 0.14, 0.06, "triangle");
      } else if (tipo === "avanzar") {
        // un "zumbido" que sube, como la nave acelerando
        const t = contexto.currentTime;
        const osc = contexto.createOscillator();
        const gan = contexto.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, t);
        osc.frequency.exponentialRampToValueAtTime(520, t + 0.35);
        gan.gain.setValueAtTime(0.0001, t);
        gan.gain.exponentialRampToValueAtTime(0.05, t + 0.05);
        gan.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        osc.connect(gan).connect(contexto.destination);
        osc.start(t); osc.stop(t + 0.45);
      } else if (tipo === "planeta") {
        [523, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.11, 0.35, 0.07, "triangle"); });
      } else if (tipo === "ganar") {
        // pequeña fanfarria y unos destellos
        [523, 659, 784, 659, 1047].forEach(function (f, i) { nota(f, i * 0.12, 0.4, 0.07, "triangle"); });
        [1568, 2093, 1760].forEach(function (f, i) { nota(f, 0.7 + i * 0.09, 0.25, 0.03, "sine"); });
      }
    } catch (e) { /* si el navegador no permite sonido, el juego sigue en silencio */ }
  };

  // Lluvia de estrellas para festejar (se borra sola; no aparece si el sistema pide menos movimiento).
  window.festejo = function () {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    } catch (e) { /* sigue */ }
    const capa = document.createElement("div");
    capa.className = "festejo";
    capa.setAttribute("aria-hidden", "true");
    const figuras = ["⭐", "✨", "🌟", "💫"];
    for (let i = 0; i < 28; i++) {
      const e = document.createElement("span");
      e.textContent = figuras[i % figuras.length];
      e.style.left = Math.random() * 100 + "%";
      e.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
      e.style.fontSize = (1 + Math.random() * 1.4).toFixed(2) + "rem";
      capa.appendChild(e);
    }
    document.body.appendChild(capa);
    setTimeout(function () { capa.remove(); }, 3400);
  };

  // Botón para silenciar (se puede poner en cualquier pantalla).
  window.botonSonido = function () {
    const on = activo();
    return `<button class="boton-sonido" data-accion="alternarSonido" aria-pressed="${on}"
              aria-label="${on ? "Sonido activado. Pulsa para silenciar" : "Sonido silenciado. Pulsa para activar"}">
              ${on ? "🔊 Sonido" : "🔇 Sin sonido"}</button>`;
  };

  ACCIONES.alternarSonido = function (boton) {
    window.cambiarSonido();
    const on = activo();
    boton.innerHTML = on ? "🔊 Sonido" : "🔇 Sin sonido";
    boton.setAttribute("aria-pressed", on);
    boton.setAttribute("aria-label", on ? "Sonido activado. Pulsa para silenciar" : "Sonido silenciado. Pulsa para activar");
    if (on) window.sonar("elegir");
  };
})();
