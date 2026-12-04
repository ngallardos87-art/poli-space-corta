// =====================================================================
// POLI SPACE — Reglas de Vitalia-7 (sin pantallas)
// Las usan el juego (vitalia.js) y la página de comprobación (prueba-vitalia.html),
// así las dos revisan con exactamente las mismas reglas.
// =====================================================================

// ---------- Sopa de letras ----------
// Las 8 direcciones posibles: derecha, abajo, diagonales y sus contrarias.
const DIRECCIONES_SOPA = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];

// La sopa como cuadrícula de letras (Array.from respeta la Ñ como una sola letra).
function letrasSopa() {
  return VITALIA.sopa.map(function (fila) { return Array.from(fila); });
}

// Devuelve todas las veces que aparece una palabra: cada una es la lista de sus casillas [fila, columna].
function buscarEnSopa(palabra) {
  const g = letrasSopa();
  const letras = Array.from(palabra);
  const halladas = [];
  for (let f = 0; f < g.length; f++) {
    for (let c = 0; c < g[f].length; c++) {
      DIRECCIONES_SOPA.forEach(function (d) {
        const casillas = [];
        for (let i = 0; i < letras.length; i++) {
          const ff = f + d[0] * i, cc = c + d[1] * i;
          if (ff < 0 || ff >= g.length || cc < 0 || cc >= g[ff].length || g[ff][cc] !== letras[i]) return;
          casillas.push([ff, cc]);
        }
        halladas.push(casillas);
      });
    }
  }
  return halladas;
}

// Las 11 palabras que hay que encontrar: 5 palabras clave y 6 nombres.
function palabrasDeLaSopa() {
  return VITALIA.palabrasClave.map(function (p) { return p.palabra; })
    .concat(VITALIA.personas.map(function (p) { return p.sopa; }));
}

// Letras que no pertenecen a ninguna palabra, en orden de lectura.
function letrasSobrantes() {
  const g = letrasSopa();
  const usada = {};
  palabrasDeLaSopa().forEach(function (palabra) {
    buscarEnSopa(palabra).forEach(function (casillas) {
      casillas.forEach(function (k) { usada[k[0] + "," + k[1]] = true; });
    });
  });
  const sobran = [];
  g.forEach(function (fila, f) {
    fila.forEach(function (letra, c) { if (!usada[f + "," + c]) sobran.push({ f: f, c: c, letra: letra }); });
  });
  return sobran;
}

// ---------- Mapa del santuario ----------
function zonaDe(f, c) {
  return VITALIA.zonasMapa[f - 1][c - 1];
}

function objetoEn(f, c) {
  return VITALIA.objetos.filter(function (o) { return o.f === f && o.c === c; })[0] || null;
}

// «Junto a» = casilla de al lado (arriba, abajo, izquierda o derecha) y dentro de la misma zona.
function estanJuntos(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1 && zonaDe(a[0], a[1]) === zonaDe(b[0], b[1]);
}

function nombrePersona(id) {
  return VITALIA.personas.filter(function (p) { return p.id === id; })[0].nombre;
}

// Revisa una ubicación { lua: [f, c], ... } y devuelve la lista de problemas (vacía si todo se cumple).
// Los mensajes dicen qué regla o pista falla, sin revelar la solución.
function revisarTablero(pos) {
  const problemas = [];
  const ids = VITALIA.personas.map(function (p) { return p.id; });
  const faltan = ids.filter(function (id) { return !pos[id]; });
  if (faltan.length) {
    problemas.push("Faltan personas por ubicar: " + faltan.map(nombrePersona).join(", ") + ".");
    return problemas;
  }
  // Regla 2: nadie en una casilla con objeto, salvo el puente.
  ids.forEach(function (id) {
    const o = objetoEn(pos[id][0], pos[id][1]);
    if (o && !o.sePisa) {
      problemas.push("Regla 2: " + nombrePersona(id) + " está en una casilla con objeto (" + o.nombre.toLowerCase() +
        "). Nadie puede estar ahí, salvo en el puente.");
    }
  });
  // Regla 1: exactamente una persona por fila y por columna.
  for (let n = 1; n <= 6; n++) {
    const enFila = ids.filter(function (id) { return pos[id][0] === n; });
    const enColumna = ids.filter(function (id) { return pos[id][1] === n; });
    if (enFila.length > 1) problemas.push("Regla 1: en la fila " + n + " hay " + enFila.length + " personas (" + enFila.map(nombrePersona).join(" y ") + ").");
    if (enColumna.length > 1) problemas.push("Regla 1: en la columna " + n + " hay " + enColumna.length + " personas (" + enColumna.map(nombrePersona).join(" y ") + ").");
  }
  // Las cinco pistas.
  if (!estanJuntos(pos.murra, [5, 3])) problemas.push("La pista de Ciencia no se cumple: Murra tiene que estar junto a la fuente de savia (recuerda: junto a = al lado y en la misma zona).");
  if (pos.talix[0] !== 3 * pos.lua[0]) problemas.push("La pista de Matemáticas no se cumple: la fila de Tálix tiene que ser el triple de la fila de Lúa.");
  const quenEnLab = zonaDe(pos.quen[0], pos.quen[1]) === "L";
  if ((quenEnLab && pos.lua[1] !== 6) || (!quenEnLab && pos.lua[1] !== 1)) {
    problemas.push("La pista de Tecnología no se cumple: revisa el registro de la red (dónde está Quen y en qué columna está Lúa).");
  }
  if (!estanJuntos(pos.vex, [6, 1])) problemas.push("La pista de Artes no se cumple: Vex tiene que estar junto a la flor amarilla (al lado y en la misma zona).");
  if (pos.doro[0] !== 4 || pos.doro[1] !== 2) problemas.push("La pista de Ingeniería no se cumple: las huellas de Doro terminan sobre el puente.");
  return problemas;
}

// Busca TODAS las soluciones probando cada forma de repartir filas y columnas (720 × 720 casos).
// Sirve para comprobar que el tablero tiene una sola solución.
function resolverTablero(fijas) {
  const ids = VITALIA.personas.map(function (p) { return p.id; });
  function permutaciones(lista) {
    if (lista.length <= 1) return [lista];
    const todas = [];
    lista.forEach(function (x, i) {
      const resto = lista.slice(0, i).concat(lista.slice(i + 1));
      permutaciones(resto).forEach(function (p) { todas.push([x].concat(p)); });
    });
    return todas;
  }
  const perms = permutaciones([1, 2, 3, 4, 5, 6]);
  const soluciones = [];
  perms.forEach(function (filas) {
    perms.forEach(function (cols) {
      const pos = {};
      ids.forEach(function (id, i) { pos[id] = [filas[i], cols[i]]; });
      if (fijas) {
        for (const id in fijas) { if (pos[id][0] !== fijas[id][0] || pos[id][1] !== fijas[id][1]) return; }
      }
      if (revisarTablero(pos).length === 0) soluciones.push(pos);
    });
  });
  return soluciones;
}

// Quién quedó a solas con Lúa en la misma zona (regla 4).
function acompanantesDeLua(pos) {
  const zona = zonaDe(pos.lua[0], pos.lua[1]);
  return VITALIA.personas.map(function (p) { return p.id; }).filter(function (id) {
    return id !== "lua" && zonaDe(pos[id][0], pos[id][1]) === zona;
  });
}
