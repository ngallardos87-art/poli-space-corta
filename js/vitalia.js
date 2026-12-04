// =====================================================================
// POLI SPACE — Vitalia-7 · Reto final «El caso de la onda silenciosa»
// Zánarah guía a la tripulación por tres fases:
//   Fase 1 · Sopa de pistas   → palabras clave, nombres y objeto (letras sobrantes)
//   Fase 2 · Mapa del santuario → ubicar a las seis personas y hallar quién llevaba la fuente
//   Fase 3 · Plan de cura     → ordenar las cinco recompensas
// El avance se guarda en estado.vitalia, así se puede cerrar y continuar.
// Las reglas (sopa y tablero) están en vitalia-reglas.js.
// =====================================================================

(function () {
  // Cosas de este momento que no hace falta guardar
  let inicioSeleccion = null; // primera letra tocada en la sopa: [fila, columna]
  let personaElegida = null;  // persona tocada en la Fase 2, lista para ubicar
  let mensaje = "";           // aviso para el jugador (se borra al cambiar de fase)
  let problemas = null;       // resultado del botón "Comprobar"
  let pistaObjeto = false;    // se muestran las letras sobrantes en fila después de un intento fallido
  let quieto = false;         // true = redibujar sin la animación de entrada

  function barajar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = lista[i]; lista[i] = lista[j]; lista[j] = t;
    }
    return lista;
  }

  // Avance guardado del reto (se crea la primera vez).
  function v() {
    if (!estado.vitalia) {
      const correcto = VITALIA.plan.map(function (p) { return p.planeta; });
      let plan;
      do { plan = barajar(correcto.slice()); } while (plan.join() === correcto.join());
      estado.vitalia = {
        fase: 0, encontradas: {}, objeto: false, tablero: {}, resuelto: false,
        portador: false, plan: plan, intentosPlan: 0
      };
    }
    return estado.vitalia;
  }

  function esApoyo() {
    return estado.resultado && estado.resultado.nivel === "apoyo";
  }

  function redibujar(enfocar) {
    guardarPartida(estado);
    quieto = true;
    dibujar(enfocar);
  }

  function cambiarFase(n) {
    v().fase = n;
    mensaje = "";
    sonar(n === 4 ? "planeta" : "avanzar");
    problemas = null;
    inicioSeleccion = null;
    personaElegida = null;
    if (n === 2 && esApoyo()) {
      const a = VITALIA.ayudaApoyo;
      v().tablero[a.persona] = [a.f, a.c]; // ayuda del nivel Apoyo: Murra ya está ubicada
    }
    ir("minijuego");
  }

  // ---------- Piezas comunes ----------
  function burbujaZanarah(parrafos) {
    const z = VITALIA.zanarah;
    return `
      <div class="zanarah">
        <img src="${z.avatar}" alt="Zánarah, la sanadora bio-resonante de Vitalia-7">
        <div class="burbuja">
          <strong>Zánarah</strong>
          ${parrafos.map(function (p) { return `<p>${p}</p>`; }).join("")}
        </div>
      </div>`;
  }

  function indicadorFases(actual) {
    const nombres = ["Sopa de pistas", "Mapa del santuario", "Plan de cura"];
    return `<ol class="fases">${nombres.map(function (n, i) {
      const estadoFase = i + 1 < actual ? "hecha" : i + 1 === actual ? "actual" : "";
      const marca = i + 1 < actual ? "✓ " : "";
      return `<li class="${estadoFase}">${marca}Fase ${i + 1} · ${n}</li>`;
    }).join("")}</ol>`;
  }

  function avisoMensaje() {
    return `<p class="aviso-vitalia" role="status" aria-live="polite">${mensaje || "&nbsp;"}</p>`;
  }

  function pista(planetaId) {
    const pl = PLANETAS[planetaId];
    const p = PERSONAJES[AREAS[pl.area].personaje];
    return `
      <div class="pista" style="--c:${pl.color}">
        <p class="pista-titulo">${AREAS[pl.area].nombre} · ${pl.nombre} · ${p.nombre}</p>
        <p>${VITALIA.pistas[planetaId]}</p>
      </div>`;
  }

  function seccion(contenido) {
    const clase = quieto ? "pantalla quieta" : "pantalla";
    quieto = false;
    return `<section class="${clase} vitalia" style="--area:${PLANETAS["vitalia-7"].color}">${contenido}</section>`;
  }

  // =====================================================================
  // Pantalla del reto: muestra la fase en la que va el jugador
  // =====================================================================
  MINIJUEGOS["vitalia-7"] = function () {
    const fase = v().fase;
    if (fase === 0) return faseBienvenida();
    if (fase === 1) return faseSopa();
    if (fase === 2) return faseTablero();
    if (fase === 3) return fasePlan();
    return faseFinal();
  };

  // ---------- Bienvenida de Zánarah ----------
  function faseBienvenida() {
    const z = VITALIA.zanarah;
    return seccion(`
      <p class="antetitulo">Vitalia-7 · Reto final</p>
      <h2 class="titulo">El caso de la onda silenciosa</h2>
      ${burbujaZanarah([z.bienvenida, z.equipo])}
      <p class="instruccion">Tres fases, y cada una usa algo que ganaste en los planetas:</p>
      ${indicadorFases(0)}
      <div class="navegacion">
        <button class="boton secundario" data-accion="verImagen" data-valor="${z.kit}"
                data-alt="Kit de Zánarah: sus herramientas de sanadora">Ver más de Zánarah</button>
        <button class="boton" data-accion="vitaliaFase" data-valor="1">Empezar la Fase 1 →</button>
      </div>`);
  }

  ACCIONES.vitaliaFase = function (boton) { cambiarFase(Number(boton.dataset.valor)); };

  // =====================================================================
  // Fase 1 · Sopa de pistas
  // =====================================================================
  function faseSopa() {
    const est = v();
    const g = letrasSopa();
    const todas = palabrasDeLaSopa();
    const completa = todas.every(function (w) { return est.encontradas[w]; });

    // Qué casillas pertenecen a palabras encontradas
    const marca = {};
    VITALIA.palabrasClave.forEach(function (p) {
      (est.encontradas[p.palabra] || []).forEach(function (k) { marca[k] = (marca[k] || "") + " de-clave"; });
    });
    VITALIA.personas.forEach(function (p) {
      (est.encontradas[p.sopa] || []).forEach(function (k) { marca[k] = (marca[k] || "") + " de-nombre"; });
    });
    const sobrantes = {};
    if (completa) letrasSobrantes().forEach(function (x) { sobrantes[x.f + "," + x.c] = true; });

    const celdas = g.map(function (fila, f) {
      return fila.map(function (letra, c) {
        const k = f + "," + c;
        let clase = "letra-sopa" + (marca[k] || "");
        if (inicioSeleccion && inicioSeleccion[0] === f && inicioSeleccion[1] === c) clase += " inicio";
        if (sobrantes[k]) clase += " sobrante";
        return `<button class="${clase}" data-accion="letraSopa" data-valor="${k}"
                  aria-label="Fila ${f + 1}, columna ${c + 1}: ${letra}">${letra}</button>`;
      }).join("");
    }).join("");

    const listaClave = VITALIA.palabrasClave.map(function (p) {
      const ok = !!est.encontradas[p.palabra];
      return `<li class="${ok ? "hallada" : ""}">${ok ? "✓" : "○"} ${p.palabra}
                <span class="de-planeta">(${PLANETAS[p.planeta].nombre})</span></li>`;
    }).join("");

    const posibles = VITALIA.personas.map(function (p) { return { nombre: p.nombre, sopa: p.sopa, real: true }; })
      .concat(VITALIA.senuelos.map(function (p) { return { nombre: p.nombre, sopa: p.sopa, real: false }; }))
      .sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });
    const listaNombres = posibles.map(function (p) {
      let texto = "?", clase = "";
      if (p.real && est.encontradas[p.sopa]) { texto = "✓ está en la sopa"; clase = "hallada"; }
      else if (!p.real && completa) { texto = "✗ no aparece"; clase = "descartada"; }
      return `<li class="${clase}"><strong>${p.nombre}</strong> <span>${texto}</span></li>`;
    }).join("");

    const pistasAbiertas = VITALIA.palabrasClave.filter(function (p) { return est.encontradas[p.palabra]; });

    let objeto = "";
    if (completa && !est.objeto) {
      objeto = `
        <div class="tarjeta objeto-onda">
          <h3>¿Qué objeto emite la onda?</h3>
          <p>Las letras iluminadas son las que sobran. Léelas fila por fila, de izquierda a derecha.</p>
          ${pistaObjeto ? `<p class="letras-en-fila">${letrasSobrantes().map(function (x) { return x.letra; }).join(" ")}</p>` : ""}
          <div class="fila-objeto">
            <input id="objeto-onda" type="text" maxlength="30" autocomplete="off" placeholder="Escribe el nombre del objeto">
            <button class="boton" data-accion="comprobarObjeto">Comprobar</button>
          </div>
        </div>`;
    } else if (est.objeto) {
      objeto = `
        <div class="tarjeta objeto-onda resuelto">
          <h3>El objeto que emite la onda: ${VITALIA.objetoNombre.toUpperCase()}</h3>
          <p>Ya sabes qué buscar y a quién investigar: las seis personas que aparecen en la sopa.</p>
          <button class="boton" data-accion="vitaliaFase" data-valor="2">Ir a la Fase 2 →</button>
        </div>`;
    }

    return seccion(`
      <p class="antetitulo">Vitalia-7 · Reto final</p>
      <h2 class="titulo">Sopa de pistas</h2>
      ${indicadorFases(1)}
      ${burbujaZanarah(completa ? [VITALIA.zanarah.sobrantes] : [VITALIA.zanarah.fase1])}
      <p class="instruccion">Toca la <strong>primera letra</strong> de una palabra y después la <strong>última</strong>.
        Las palabras van en línea recta: hacia la derecha, hacia abajo o en diagonal.</p>
      ${avisoMensaje()}
      <div class="sopa-zona">
        <div class="sopa" style="--columnas:${g[0].length}">${celdas}</div>
        <div class="sopa-listas">
          <div class="tarjeta">
            <h3>Palabras clave</h3>
            <ul class="lista-sopa">${listaClave}</ul>
          </div>
          <div class="tarjeta">
            <h3>¿Quién estuvo en el santuario?</h3>
            <p class="nota">Sus nombres están escondidos en la sopa (sin tilde). Algunos de esta lista no estaban.</p>
            <ul class="lista-sopa">${listaNombres}</ul>
          </div>
        </div>
      </div>
      ${objeto}
      ${pistasAbiertas.length ? `
        <h3 class="subtitulo-seccion">Pistas desbloqueadas</h3>
        <div class="pistas">${pistasAbiertas.map(function (p) { return pista(p.planeta); }).join("")}</div>` : ""}
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Vitalia-7 (tu avance queda guardado)</button>
      </div>`);
  }

  ACCIONES.letraSopa = function (boton) {
    const est = v();
    const k = boton.dataset.valor.split(",").map(Number);
    const f = k[0], c = k[1];
    if (!inicioSeleccion) {
      inicioSeleccion = [f, c];
      mensaje = "Ahora toca la última letra de la palabra (o la misma letra para cancelar).";
      redibujar('[data-valor="' + f + "," + c + '"]');
      return;
    }
    const ini = inicioSeleccion;
    inicioSeleccion = null;
    if (ini[0] === f && ini[1] === c) {
      mensaje = "Selección cancelada.";
      redibujar('[data-valor="' + f + "," + c + '"]');
      return;
    }
    const df = f - ini[0], dc = c - ini[1];
    if (!(df === 0 || dc === 0 || Math.abs(df) === Math.abs(dc))) {
      mensaje = "Esas dos letras no están en línea recta. Prueba de nuevo.";
      redibujar('[data-valor="' + f + "," + c + '"]');
      return;
    }
    const pasos = Math.max(Math.abs(df), Math.abs(dc));
    const sf = Math.sign(df), sc = Math.sign(dc);
    const g = letrasSopa();
    const casillas = [];
    let texto = "";
    for (let i = 0; i <= pasos; i++) {
      casillas.push(ini[0] + sf * i + "," + (ini[1] + sc * i));
      texto += g[ini[0] + sf * i][ini[1] + sc * i];
    }
    const alReves = Array.from(texto).reverse().join("");
    const palabra = palabrasDeLaSopa().filter(function (w) { return w === texto || w === alReves; })[0];
    if (!palabra) {
      mensaje = `Esa línea dice «${texto}»: no es ninguna de las palabras que buscas.`;
    } else if (est.encontradas[palabra]) {
      mensaje = `Ya habías encontrado ${palabra}.`;
    } else {
      est.encontradas[palabra] = casillas;
      sonar("elegir");
      const clave = VITALIA.palabrasClave.filter(function (p) { return p.palabra === palabra; })[0];
      if (clave) {
        const pl = PLANETAS[clave.planeta];
        mensaje = `¡Encontraste ${palabra}! Se abre la pista de ${AREAS[pl.area].nombre} (${pl.nombre}).`;
      } else {
        const persona = VITALIA.personas.filter(function (p) { return p.sopa === palabra; })[0];
        mensaje = `¡Encontraste un nombre: ${persona.nombre}! Estuvo en el santuario el día en que empezó todo.`;
      }
      const faltan = palabrasDeLaSopa().filter(function (w) { return !est.encontradas[w]; }).length;
      if (faltan === 0) mensaje += " ¡Ya encontraste todo! Mira las letras que sobran.";
    }
    redibujar('[data-valor="' + f + "," + c + '"]');
  };

  // Convierte el texto a mayúsculas sin espacios ni tildes (la Ñ se respeta; también se acepta N).
  function normalizar(texto) {
    return texto.toUpperCase().replace(/Ñ/g, "#").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/#/g, "Ñ").replace(/[^A-ZÑ]/g, "");
  }

  ACCIONES.comprobarObjeto = function () {
    const campo = document.getElementById("objeto-onda");
    const escrito = normalizar(campo.value);
    const correcto = VITALIA.objeto;
    if (escrito === correcto || escrito === correcto.replace("Ñ", "N")) {
      v().objeto = true;
      sonar("planeta");
      mensaje = "¡Correcto! Es un repetidor de señal.";
    } else {
      pistaObjeto = true;
      mensaje = "Todavía no. Te dejo las letras que sobran en una sola fila: busca las palabras escondidas en ellas.";
    }
    redibujar(v().objeto ? '[data-valor="2"]' : "#objeto-onda");
  };

  // =====================================================================
  // Fase 2 · Mapa del santuario
  // =====================================================================
  function quienEsta(f, c) {
    const t = v().tablero;
    return Object.keys(t).filter(function (id) { return t[id][0] === f && t[id][1] === c; })[0] || null;
  }

  function esFija(id) {
    return esApoyo() && id === VITALIA.ayudaApoyo.persona;
  }

  function personaPorId(id) {
    return VITALIA.personas.filter(function (p) { return p.id === id; })[0];
  }

  function faseTablero() {
    const est = v();
    const z = VITALIA.zanarah;

    // Fichas de las personas
    const fichas = VITALIA.personas.map(function (p) {
      const lugar = est.tablero[p.id];
      const elegida = personaElegida === p.id;
      return `
        <button class="persona-v ${elegida ? "elegida" : ""} ${lugar ? "ubicada" : ""}" data-accion="elegirPersonaV"
                data-valor="${p.id}" aria-pressed="${elegida}" ${est.resuelto || esFija(p.id) ? "disabled" : ""}>
          <span class="ficha-inicial" aria-hidden="true">${p.inicial}</span>
          <span class="persona-texto">
            <strong>${p.nombre}${esFija(p.id) ? " 🔒" : ""}</strong>
            <span class="persona-rol">${p.rol}</span>
            <span class="persona-lugar">${lugar ? "En (" + lugar[0] + ", " + lugar[1] + ")" : "Sin ubicar"}</span>
          </span>
        </button>`;
    }).join("");

    // Tablero 6 × 6 con números de fila y columna
    let tablero = `<div class="esquina" aria-hidden="true"></div>`;
    for (let c = 1; c <= 6; c++) tablero += `<div class="rotulo" aria-hidden="true">${c}</div>`;
    for (let f = 1; f <= 6; f++) {
      tablero += `<div class="rotulo" aria-hidden="true">${f}</div>`;
      for (let c = 1; c <= 6; c++) {
        const zona = zonaDe(f, c);
        const infoZona = VITALIA.zonas[zona];
        const o = objetoEn(f, c);
        const quien = quienEsta(f, c);
        const p = quien ? personaPorId(quien) : null;
        // bordes gruesos donde cambia la zona
        const bordes = [];
        if (f === 1 || zonaDe(f - 1, c) !== zona) bordes.push("b-arriba");
        if (f === 6 || zonaDe(f + 1, c) !== zona) bordes.push("b-abajo");
        if (c === 1 || zonaDe(f, c - 1) !== zona) bordes.push("b-izq");
        if (c === 6 || zonaDe(f, c + 1) !== zona) bordes.push("b-der");
        const etiqueta = `Fila ${f}, columna ${c}. Zona: ${infoZona.nombre}.` +
          (o ? ` Objeto: ${o.nombre}${o.sePisa ? " (se puede pisar)" : ""}.` : "") +
          (p ? ` Aquí está ${p.nombre}.` : " Vacía.");
        tablero += `
          <button class="casilla-v ${bordes.join(" ")}" style="--z:${infoZona.color}" data-accion="casillaV"
                  data-valor="${f},${c}" aria-label="${etiqueta}" ${est.resuelto ? "disabled" : ""}>
            <span class="zona-icono" aria-hidden="true">${infoZona.icono}</span>
            ${o ? `<span class="objeto-v" aria-hidden="true">${o.icono}<small>${o.nombre}</small></span>` : ""}
            ${p ? `<span class="ficha-inicial en-tablero ${esFija(p.id) ? "fija" : ""}" aria-hidden="true">${p.inicial}</span>` : ""}
          </button>`;
      }
    }

    const leyenda = Object.keys(VITALIA.zonas).map(function (k) {
      const zz = VITALIA.zonas[k];
      return `<li><span class="muestra" style="background:${zz.color}">${zz.icono}</span> ${zz.nombre}</li>`;
    }).join("");

    // Resultado de "Comprobar"
    let resultado = "";
    if (problemas && problemas.length) {
      resultado = `
        <div class="tarjeta revision">
          <h3>Algo no encaja todavía</h3>
          <ul>${problemas.map(function (t) { return `<li>${t}</li>`; }).join("")}</ul>
        </div>`;
    }

    // Pregunta final de la fase: ¿quién llevaba la fuente?
    let pregunta = "";
    if (est.resuelto && !est.portador) {
      pregunta = `
        <div class="tarjeta pregunta-portador">
          <h3>¡Todo encaja! Ahora, la regla 4:</h3>
          <p>Quien quedó <strong>a solas con Lúa en la misma zona</strong> es quien llevaba la fuente de la onda.
          ¿Quién fue?</p>
          <div class="botones">${VITALIA.personas.filter(function (p) { return p.id !== "lua"; }).map(function (p) {
            return `<button class="boton secundario" data-accion="elegirPortador" data-valor="${p.id}">${p.nombre}</button>`;
          }).join("")}</div>
        </div>`;
    } else if (est.portador) {
      pregunta = `
        ${burbujaZanarah([z.portador, z.rastreo])}
        <div class="navegacion"><span></span>
          <button class="boton" data-accion="vitaliaFase" data-valor="3">Ir a la Fase 3 →</button>
        </div>`;
    }

    const reglas = [
      "Cada fila y cada columna tiene exactamente una persona.",
      "Nadie puede estar en una casilla con objeto, salvo el puente, que sí se puede pisar.",
      "«Junto a» = en la casilla de al lado (arriba, abajo, izquierda o derecha) y dentro de la misma zona.",
      "Quien quede a solas con Lúa en la misma zona es quien llevaba la fuente de la onda."
    ];

    return seccion(`
      <p class="antetitulo">Vitalia-7 · Reto final</p>
      <h2 class="titulo">Mapa del santuario</h2>
      ${indicadorFases(2)}
      ${burbujaZanarah(esApoyo() ? [z.fase2, z.apoyo] : [z.fase2])}
      <p class="instruccion">Toca una persona y después la casilla donde crees que estaba. Para moverla, tócala en el
        tablero y elige otra casilla. Las casillas se nombran así: (fila, columna).</p>
      ${avisoMensaje()}
      <div class="mapa-zona">
        <div>
          <div class="personas-v">${fichas}</div>
          <div class="tablero-v">${tablero}</div>
          <ul class="leyenda-v">${leyenda}</ul>
          ${est.resuelto ? "" : `
          <div class="botones">
            <button class="boton secundario" data-accion="vaciarTablero">Vaciar el tablero</button>
            <button class="boton" data-accion="comprobarTablero">Comprobar</button>
          </div>`}
          ${resultado}
          ${pregunta}
        </div>
        <div class="reglas-pistas">
          <div class="tarjeta">
            <h3>Reglas</h3>
            <ol class="reglas-v">${reglas.map(function (r) { return `<li>${r}</li>`; }).join("")}</ol>
          </div>
          <h3 class="subtitulo-seccion">Las cinco pistas</h3>
          <div class="pistas">${VITALIA.ordenPistas.map(pista).join("")}</div>
        </div>
      </div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Vitalia-7 (tu avance queda guardado)</button>
      </div>`);
  }

  ACCIONES.elegirPersonaV = function (boton) {
    const id = boton.dataset.valor;
    personaElegida = personaElegida === id ? null : id;
    mensaje = personaElegida
      ? `Elegiste a ${personaPorId(id).nombre}. Ahora toca una casilla del tablero.`
      : "Ya no hay nadie elegido.";
    redibujar('[data-accion="elegirPersonaV"][data-valor="' + id + '"]');
  };

  ACCIONES.casillaV = function (boton) {
    const est = v();
    if (est.resuelto) return;
    const k = boton.dataset.valor.split(",").map(Number);
    const ocupante = quienEsta(k[0], k[1]);
    problemas = null;
    if (personaElegida) {
      if (ocupante && ocupante !== personaElegida) {
        if (esFija(ocupante)) {
          mensaje = `${personaPorId(ocupante).nombre} ya está ubicada con la ayuda de Zánarah. Elige otra casilla.`;
          redibujar('[data-valor="' + boton.dataset.valor + '"]');
          return;
        }
        delete est.tablero[ocupante]; // la persona que estaba ahí vuelve a la lista
      }
      est.tablero[personaElegida] = k;
      mensaje = `${personaPorId(personaElegida).nombre} quedó en (${k[0]}, ${k[1]}).`;
      personaElegida = null;
    } else if (ocupante && !esFija(ocupante)) {
      personaElegida = ocupante;
      delete est.tablero[ocupante];
      mensaje = `Levantaste a ${personaPorId(ocupante).nombre}. Toca otra casilla para ubicarla.`;
    } else if (ocupante) {
      mensaje = `${personaPorId(ocupante).nombre} ya está ubicada con la ayuda de Zánarah.`;
    } else {
      mensaje = "Primero toca a una persona de la lista.";
    }
    redibujar('[data-valor="' + boton.dataset.valor + '"]');
  };

  ACCIONES.vaciarTablero = function () {
    const est = v();
    Object.keys(est.tablero).forEach(function (id) { if (!esFija(id)) delete est.tablero[id]; });
    personaElegida = null;
    problemas = null;
    mensaje = "Tablero vacío. ¡A empezar de nuevo!";
    redibujar('[data-accion="vaciarTablero"]');
  };

  ACCIONES.comprobarTablero = function () {
    const est = v();
    problemas = revisarTablero(est.tablero);
    if (problemas.length === 0) {
      est.resuelto = true; // el tablero tiene una sola solución, así que esta es la correcta
      sonar("planeta");
      mensaje = "¡Todas las reglas y pistas se cumplen!";
      redibujar('[data-accion="elegirPortador"]');
    } else {
      mensaje = "Revisa lo que no encaja (abajo del tablero).";
      redibujar('[data-accion="comprobarTablero"]');
    }
  };

  ACCIONES.elegirPortador = function (boton) {
    const est = v();
    const id = boton.dataset.valor;
    if (id === VITALIA.portador) {
      est.portador = true;
      sonar("ganar");
      mensaje = `¡Sí! ${personaPorId(id).nombre} era la única persona con Lúa en el laboratorio.`;
      redibujar('[data-accion="vitaliaFase"]');
    } else {
      const zLua = VITALIA.zonas[zonaDe(est.tablero.lua[0], est.tablero.lua[1])].nombre;
      const zOtra = VITALIA.zonas[zonaDe(est.tablero[id][0], est.tablero[id][1])].nombre;
      mensaje = `${personaPorId(id).nombre} estaba en: ${zOtra}. Lúa estaba en: ${zLua}. Busca a quien compartía la zona con Lúa.`;
      redibujar('[data-accion="elegirPortador"][data-valor="' + id + '"]');
    }
  };

  // =====================================================================
  // Fase 3 · Plan de cura
  // =====================================================================
  function fasePlan() {
    const est = v();
    const items = est.plan.map(function (id, i) {
      const pl = PLANETAS[id];
      const paso = VITALIA.plan.filter(function (p) { return p.planeta === id; })[0].paso;
      const fallo = est.falloPlan === i;
      return `
        <li class="paso-plan ${fallo ? "fallo" : ""}" style="--c:${pl.color}">
          <span class="paso-numero">${i + 1}</span>
          <span class="paso-texto">
            <strong>${pl.recompensa}</strong>
            <span>${paso}</span>
            ${fallo ? `<span class="paso-fallo">✗ Aquí falló el plan</span>` : ""}
          </span>
          <span class="paso-flechas">
            <button class="boton-flecha" data-accion="moverPaso" data-valor="${i},-1" aria-label="Subir ${pl.recompensa}"
                    ${i === 0 ? "disabled" : ""}>▲</button>
            <button class="boton-flecha" data-accion="moverPaso" data-valor="${i},1" aria-label="Bajar ${pl.recompensa}"
                    ${i === est.plan.length - 1 ? "disabled" : ""}>▼</button>
          </span>
        </li>`;
    }).join("");
    return seccion(`
      <p class="antetitulo">Vitalia-7 · Reto final</p>
      <h2 class="titulo">Plan de cura</h2>
      ${indicadorFases(3)}
      ${burbujaZanarah([VITALIA.zanarah.fase3])}
      <p class="instruccion">Usa las flechas ▲ ▼ para ordenar las cinco recompensas: la de arriba es el primer paso.</p>
      ${avisoMensaje()}
      <ol class="plan-lista">${items}</ol>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Vitalia-7</button>
        <button class="boton" data-accion="aplicarPlan">Aplicar el plan</button>
      </div>`);
  }

  ACCIONES.moverPaso = function (boton) {
    const est = v();
    const partes = boton.dataset.valor.split(",").map(Number);
    const i = partes[0], j = partes[0] + partes[1];
    if (j < 0 || j >= est.plan.length) return;
    const t = est.plan[i]; est.plan[i] = est.plan[j]; est.plan[j] = t;
    est.falloPlan = null;
    mensaje = `${PLANETAS[est.plan[j]].recompensa} ahora es el paso ${j + 1}.`;
    // dejar el foco en la misma flecha de la recompensa que se movió (o en la otra si esa quedó desactivada)
    const d = partes[1];
    const tope = (d === 1 && j === est.plan.length - 1) || (d === -1 && j === 0);
    redibujar('[data-valor="' + j + "," + (tope ? -d : d) + '"]');
  };

  ACCIONES.aplicarPlan = function () {
    const est = v();
    const fallo = VITALIA.plan.findIndex(function (p, i) { return est.plan[i] !== p.planeta; });
    if (fallo === -1) {
      cambiarFase(4);
      return;
    }
    est.intentosPlan++;
    est.falloPlan = fallo;
    mensaje = `<strong>${VITALIA.zanarah.sintomas}</strong> El paso ${fallo + 1} no funciona ahí. ${VITALIA.plan[fallo].error}`;
    redibujar('[data-accion="aplicarPlan"]');
  };

  // =====================================================================
  // Final: mensaje del nivel y el Elixir de Bio-Resonancia
  // =====================================================================
  function faseFinal() {
    return seccion(`
      <p class="antetitulo">Vitalia-7 · Reto final</p>
      <h2 class="titulo">¡El santuario vuelve a latir!</h2>
      ${indicadorFases(4)}
      ${burbujaZanarah(VITALIA.zanarah.mensaje)}
      <p class="instruccion">🌿 Los bosques despiertan, la savia vuelve a correr y los habitantes recuperan sus fuerzas.
        Lo lograron entre todos: cada área aportó su pista.</p>
      <div class="navegacion">
        <span></span>
        <button class="boton" data-accion="ganarMinijuego">Recibir el Elixir de Bio-Resonancia →</button>
      </div>`);
  }
})();
