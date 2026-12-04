// =====================================================================
// POLI SPACE — Dibujos de los acertijos de la bitácora (hechos con SVG, sin imágenes)
// Cada dibujo lleva una descripción en texto para quien no pueda verlo.
// =====================================================================

const COLOR_TINTA = "#2a2147";
const COLOR_LILA = "#8f72dc";
const COLOR_DORADO = "#d9a91c";

// Puntos de un polígono regular de "lados" lados, centrado en (cx, cy) con radio r.
function puntosPoligono(lados, cx, cy, r) {
  const pts = [];
  for (let i = 0; i < lados; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / lados;
    pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
  }
  return pts.join(" ");
}

function svg(ancho, alto, descripcion, contenido) {
  return `<svg viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="${descripcion}" xmlns="http://www.w3.org/2000/svg">
    <title>${descripcion}</title>${contenido}</svg>`;
}

function flecha(x1, y, x2) {
  return `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="${COLOR_LILA}" stroke-width="3"/>
          <polygon points="${x2},${y} ${x2 - 10},${y - 6} ${x2 - 10},${y + 6}" fill="${COLOR_LILA}"/>`;
}

function cajaPregunta(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#fff8df" stroke="${COLOR_DORADO}" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" font-size="34" font-weight="bold" fill="${COLOR_DORADO}">?</text>`;
}

function dibujoAcertijo(tipo) {
  // --- Esporas que se duplican: 1 → 2 → 4 → 8 → ? ---
  if (tipo === "celulas") {
    const grupos = [1, 2, 4, 8];
    let c = "";
    grupos.forEach(function (n, k) {
      const x0 = 10 + k * 112, w = 84, h = 84;
      c += `<rect x="${x0}" y="10" width="${w}" height="${h}" rx="12" fill="#eef9e6" stroke="#7cc95a" stroke-width="2"/>`;
      const cols = n <= 2 ? n : n === 4 ? 2 : 4, filas = Math.ceil(n / cols);
      for (let i = 0; i < n; i++) {
        const cx = x0 + (w / (cols + 1)) * ((i % cols) + 1);
        const cy = 10 + (h / (filas + 1)) * (Math.floor(i / cols) + 1);
        c += `<circle cx="${cx}" cy="${cy}" r="${n === 8 ? 8 : 12}" fill="#7cc95a" stroke="#3f7a2a" stroke-width="2"/>`;
      }
      c += `<text x="${x0 + w / 2}" y="116" text-anchor="middle" font-size="16" fill="${COLOR_TINTA}">${n}</text>`;
      c += flecha(x0 + w + 4, 52, x0 + 108);
    });
    c += cajaPregunta(458, 10, 84, 84);
    return svg(552, 124, "Secuencia de esporas: 1 célula, 2 células, 4 células, 8 células y luego un signo de pregunta", c);
  }

  // --- Ángulos de los anillos: 45°, 90°, 135°, ? ---
  if (tipo === "angulos") {
    let c = "";
    [45, 90, 135].forEach(function (g, k) {
      const cx = 52 + k * 120, cy = 58, r = 40;
      const a = (g * Math.PI) / 180;
      c += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f1ebff" stroke="${COLOR_LILA}" stroke-width="2"/>
            <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#b3a6d6" stroke-width="3"/>
            <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy - r * Math.sin(a)).toFixed(1)}" stroke="${COLOR_TINTA}" stroke-width="4" stroke-linecap="round"/>
            <path d="M ${cx + 16} ${cy} A 16 16 0 0 0 ${(cx + 16 * Math.cos(a)).toFixed(1)} ${(cy - 16 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${COLOR_DORADO}" stroke-width="3"/>
            <text x="${cx}" y="${cy + 62}" text-anchor="middle" font-size="16" fill="${COLOR_TINTA}">${g}°</text>`;
      c += flecha(cx + r + 6, cy, cx + 74);
    });
    c += cajaPregunta(374, 18, 84, 80);
    return svg(470, 130, "Tres anillos: la línea gira 45 grados, luego 90 grados, luego 135 grados, y después un signo de pregunta", c);
  }

  // --- Orden del androide: SI la puerta está cerrada, gira la llave; SI NO, avanza ---
  if (tipo === "codigo") {
    const c = `
      <rect x="8" y="8" width="150" height="64" rx="10" fill="#e9fbe2" stroke="#2e7d4f" stroke-width="2"/>
      <text x="83" y="34" text-anchor="middle" font-size="15" fill="${COLOR_TINTA}">🚪 La puerta está</text>
      <text x="83" y="56" text-anchor="middle" font-size="16" font-weight="bold" fill="#2e7d4f">ABIERTA</text>
      ${flecha(160, 40, 200)}
      <polygon points="290,4 380,40 290,76 200,40" fill="#fff8df" stroke="${COLOR_DORADO}" stroke-width="2"/>
      <text x="290" y="36" text-anchor="middle" font-size="14" fill="${COLOR_TINTA}">SI la puerta</text>
      <text x="290" y="54" text-anchor="middle" font-size="14" fill="${COLOR_TINTA}">está cerrada</text>
      <line x1="380" y1="40" x2="420" y2="40" stroke="${COLOR_LILA}" stroke-width="3"/>
      <line x1="420" y1="40" x2="420" y2="92" stroke="${COLOR_LILA}" stroke-width="3"/>
      <text x="396" y="32" font-size="13" font-weight="bold" fill="${COLOR_LILA}">SÍ</text>
      <rect x="356" y="94" width="128" height="44" rx="10" fill="#f1ebff" stroke="${COLOR_LILA}" stroke-width="2"/>
      <text x="420" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${COLOR_TINTA}">ENTONCES</text>
      <text x="420" y="130" text-anchor="middle" font-size="14" fill="${COLOR_TINTA}">girar llave 90°</text>
      <line x1="290" y1="76" x2="290" y2="92" stroke="${COLOR_LILA}" stroke-width="3"/>

      <rect x="226" y="94" width="120" height="44" rx="10" fill="#f1ebff" stroke="${COLOR_LILA}" stroke-width="2"/>
      <text x="286" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${COLOR_TINTA}">SI NO</text>
      <text x="286" y="130" text-anchor="middle" font-size="14" fill="${COLOR_TINTA}">avanzar</text>`;
    return svg(500, 144, "Diagrama: la puerta está abierta. Orden: si la puerta está cerrada, entonces girar la llave 90 grados; si no, avanzar", c);
  }

  // --- Figuras: triángulo, cuadrado, pentágono, ? ---
  if (tipo === "figuras") {
    let c = "";
    [3, 4, 5].forEach(function (lados, k) {
      const cx = 50 + k * 112;
      c += `<polygon points="${puntosPoligono(lados, cx, 52, 38)}" fill="${COLOR_LILA}" stroke="${COLOR_TINTA}" stroke-width="2"/>
            <text x="${cx}" y="116" text-anchor="middle" font-size="14" fill="${COLOR_TINTA}">${lados} lados</text>`;
      c += flecha(cx + 42, 52, cx + 70);
    });
    c += cajaPregunta(348, 12, 84, 84);
    return svg(444, 124, "Figuras rellenas: triángulo de 3 lados, cuadrado de 4 lados, pentágono de 5 lados, y después un signo de pregunta", c);
  }

  // --- Palanca: 10 N con brazo de 2 m; ¿cuánta fuerza con 4 m? ---
  if (tipo === "palanca") {
    function palanca(x0, brazo, etiqueta, fuerza) {
      const largo = brazo === 2 ? 110 : 190;
      return `
        <rect x="${x0}" y="58" width="56" height="34" rx="4" fill="#9c6a3c" stroke="${COLOR_TINTA}" stroke-width="2"/>
        <text x="${x0 + 28}" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff">escombro</text>
        <line x1="${x0 + 10}" y1="56" x2="${x0 + 80 + largo}" y2="56" stroke="${COLOR_TINTA}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="${x0 + 70},58 ${x0 + 56},94 ${x0 + 84},94" fill="${COLOR_DORADO}" stroke="${COLOR_TINTA}" stroke-width="2"/>
        <line x1="${x0 + 70}" y1="108" x2="${x0 + 80 + largo}" y2="108" stroke="${COLOR_LILA}" stroke-width="2"/>
        <text x="${x0 + 75 + largo / 2}" y="126" text-anchor="middle" font-size="14" fill="${COLOR_TINTA}">brazo: ${etiqueta}</text>
        <line x1="${x0 + 78 + largo}" y1="14" x2="${x0 + 78 + largo}" y2="46" stroke="#e2477f" stroke-width="4"/>
        <polygon points="${x0 + 78 + largo},52 ${x0 + 71 + largo},40 ${x0 + 85 + largo},40" fill="#e2477f"/>
        <text x="${x0 + 92 + largo}" y="30" font-size="16" font-weight="bold" fill="#e2477f">${fuerza}</text>`;
    }
    const c = palanca(6, 2, "2 m", "10 N") + palanca(270, 4, "4 m", "? N");
    return svg(600, 134, "Dos palancas: con un brazo de 2 metros se necesitan 10 newtons; con un brazo de 4 metros, ¿cuántos newtons?", c);
  }
  return "";
}

// Figuras para las opciones del acertijo de Astralis-0.
function figuraOpcion(nombre) {
  let c = "";
  if (nombre === "cubo") {
    c = `<polygon points="30,8 52,20 30,32 8,20" fill="#d9ccfa" stroke="${COLOR_TINTA}" stroke-width="2"/>
         <polygon points="8,20 30,32 30,56 8,44" fill="${COLOR_LILA}" stroke="${COLOR_TINTA}" stroke-width="2"/>
         <polygon points="52,20 30,32 30,56 52,44" fill="#6b54b8" stroke="${COLOR_TINTA}" stroke-width="2"/>`;
  } else if (nombre === "circulo") {
    c = `<circle cx="30" cy="32" r="22" fill="#fff" stroke="${COLOR_TINTA}" stroke-width="2"/>`;
  } else if (nombre === "octagono") {
    c = `<polygon points="${puntosPoligono(8, 30, 32, 24)}" fill="${COLOR_LILA}" stroke="${COLOR_TINTA}" stroke-width="2"/>`;
  } else if (nombre === "heptagono") {
    c = `<polygon points="${puntosPoligono(7, 30, 32, 24)}" fill="none" stroke="${COLOR_TINTA}" stroke-width="2" stroke-dasharray="4 3"/>`;
  } else if (nombre === "hexagono") {
    c = `<polygon points="${puntosPoligono(6, 30, 32, 24)}" fill="${COLOR_LILA}" stroke="${COLOR_TINTA}" stroke-width="2"/>`;
  }
  return `<svg viewBox="0 0 60 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
}
