// =====================================================================
// POLI SPACE — Cierre de la bitácora (al volver a la nave con los seis planetas a salvo)
// Recorrido (versión corta): final del personaje → misión 26 (valores) → misión 27 (planeta)
//            con la pregunta abierta en la misma pantalla → ficha de resultado (imprimible).
// Las pantallas "pregunta-abierta" y "final" siguen existiendo solo para partidas guardadas antes.
// Nada de esto tiene respuestas correctas ni incorrectas.
// =====================================================================

(function () {
  const PANTALLAS_CIERRE = ["cierre-inicio", "mision26", "mision27", "pregunta-abierta", "final", "ficha"];

  // El avance del cierre se guarda en estado.cierre.
  function c() {
    if (!estado.cierre) {
      estado.cierre = {
        valores: CIERRE.valores.map(function (v) { return v.letra; }), // orden actual: el primero es el más importante
        valoresListos: false,
        planeta27: null,
        respuestaAbierta: "",
        terminado: false
      };
    }
    return estado.cierre;
  }

  function valorPorLetra(letra) {
    return CIERRE.valores.filter(function (v) { return v.letra === letra; })[0];
  }

  function opcion27() {
    const letra = c().planeta27;
    return CIERRE.planetas27.filter(function (o) { return o.letra === letra; })[0] || null;
  }

  // Si por algún motivo no hay decisión clave guardada, se muestra el final "camino abierto".
  function tipoFinal() {
    return estado.decisionClave === "crecimiento" ? "crecimiento" : "camino";
  }

  // Lectura de la misión 27 (sección 8, paso 5). Nunca es un error.
  function lectura27() {
    const o = opcion27();
    if (!o) return "";
    const r = estado.resultado;
    if (!o.area) {
      return "Elegiste el reto final: muestra interés por el <strong>trabajo en equipo y el cuidado de la salud</strong>. " +
        "Vale la pena explorar carreras como medicina, enfermería, psicología o fisioterapia.";
    }
    const nombre = AREAS[o.area].nombre;
    if (o.area === r.principal) {
      return `Coincide con tu área principal (<strong>${nombre}</strong>): <strong>confirma tu resultado</strong>.`;
    }
    const comp = r.complementarias.indexOf(o.area) !== -1;
    const empatada = (r.empatadas || []).indexOf(o.area) !== -1;
    if (comp || empatada) {
      return `Coincide con ${comp ? "tu área complementaria" : "un área que estuvo empatada con otras"}
        (<strong>${nombre}</strong>): es una <strong>pista para explorar esa área</strong>.`;
    }
    return `Es un área distinta a la de tu personaje: <strong>${nombre}</strong>. No es un error: es una
      <strong>pista para explorar las dos áreas</strong>, ${AREAS[r.principal].nombre} y ${nombre}.`;
  }

  function seccion(contenido, extraClase) {
    const area = AREAS[estado.resultado.principal];
    return `<section class="pantalla cierre ${extraClase || ""}" style="--area:${area.color}">${contenido}</section>`;
  }

  function cabecera(paso, titulo) {
    return `
      <p class="antetitulo">Cierre de la bitácora${paso ? " · " + paso : ""}</p>
      <h2 class="titulo">${titulo}</h2>`;
  }

  // ---------------------------------------------------------------------
  // Bienvenida al cierre
  // ---------------------------------------------------------------------
  PANTALLAS["cierre-inicio"] = function () {
    // Versión corta: la bienvenida al cierre muestra de una vez el final del personaje.
    const p = personajeJugador();
    const idPersonaje = AREAS[estado.resultado.principal].personaje;
    const f = CIERRE.finales[idPersonaje];
    const tipo = tipoFinal();
    const nombreFinal = tipo === "crecimiento" ? "Final de crecimiento" : "Final de camino abierto";
    const explicacion = tipo === "crecimiento"
      ? `${p.nombre} logró equilibrar su punto débil.`
      : `${p.nombre} reconoce su punto débil y sabe qué le falta aprender. El camino sigue abierto.`;
    setTimeout(function () { sonar("planeta"); }, 250);
    return seccion(`
      ${cabecera("", "El final de " + p.nombre)}
      <p class="instruccion">Los seis planetas están a salvo, ${nombreJugador()}. La Polinave brilla completa. ✨</p>
      <div class="resultado-cuerpo">
        <button class="imagen-boton avatar-grande" data-accion="verImagen" data-valor="${p.ficha}" data-alt="Ficha de ${p.nombre}">
          <img src="${p.avatar}" alt="${p.nombre}">
          <span class="lupa">Ver ficha completa</span>
        </button>
        <div class="tarjeta texto-historia">
          <p class="chip">${tipo === "crecimiento" ? "🌱" : "🧭"} ${nombreFinal}</p>
          <p><strong>${explicacion}</strong></p>
          <p>${f[tipo]}</p>
          <p class="arco"><strong>Su viaje:</strong> ${f.arco}</p>
          <p class="nota">Ningún final es un fracaso: los dos muestran a alguien que aprendió algo de sí.</p>
        </div>
      </div>
      <p class="instruccion">Antes de volver al Poliema, tu bitácora tiene <strong>dos preguntas</strong> para ti.
        No hay respuestas correctas ni incorrectas.</p>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPolinave">← Polinave</button>
        <button class="boton" data-accion="irCierre" data-valor="mision26">Abrir la bitácora 📓</button>
      </div>`);
  };

  ACCIONES.irCierre = function (boton) {
    c();
    ir(boton.dataset.valor);
  };

  // ---------------------------------------------------------------------
  // Misión 26 · Ordenar los valores
  // ---------------------------------------------------------------------
  PANTALLAS.mision26 = function () {
    const est = c();
    const items = est.valores.map(function (letra, i) {
      const v = valorPorLetra(letra);
      return `
        <li class="paso-plan" style="--c:var(--lila)">
          <span class="paso-numero">${i + 1}</span>
          <span class="paso-texto"><span>${v.texto}</span></span>
          <span class="paso-flechas">
            <button class="boton-flecha" data-accion="moverValor" data-valor="${i},-1" aria-label="Subir: ${v.texto}"
                    ${i === 0 ? "disabled" : ""}>▲</button>
            <button class="boton-flecha" data-accion="moverValor" data-valor="${i},1" aria-label="Bajar: ${v.texto}"
                    ${i === est.valores.length - 1 ? "disabled" : ""}>▼</button>
          </span>
        </li>`;
    }).join("");
    return seccion(`
      ${cabecera("Pregunta 1 de 2", "Lo que más te importa")}
      <div class="tarjeta">
        <h3 class="pregunta">${CIERRE.textoMision26}</h3>
        <p class="instruccion-oscura">Usa las flechas ▲ ▼. Arriba (1) queda lo más importante para ti; abajo (4), lo menos importante.</p>
        <ol class="plan-lista">${items}</ol>
        <p id="cierre-mensaje" class="nota" role="status" aria-live="polite"></p>
      </div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="irCierre" data-valor="cierre-inicio">← Atrás</button>
        <button class="boton" data-accion="confirmarValores">Este es mi orden →</button>
      </div>`);
  };

  ACCIONES.moverValor = function (boton) {
    const est = c();
    const partes = boton.dataset.valor.split(",").map(Number);
    const i = partes[0], d = partes[1], j = i + d;
    if (j < 0 || j >= est.valores.length) return;
    const t = est.valores[i]; est.valores[i] = est.valores[j]; est.valores[j] = t;
    guardarPartida(estado);
    // dejar el foco en la flecha de la opción que se movió (o en la otra si esa quedó desactivada)
    const tope = (d === 1 && j === est.valores.length - 1) || (d === -1 && j === 0);
    dibujarQuieto('[data-valor="' + j + "," + (tope ? -d : d) + '"]');
    const zona = document.getElementById("cierre-mensaje");
    if (zona) zona.textContent = "«" + valorPorLetra(est.valores[j]).texto + "» ahora está en el lugar " + (j + 1) + ".";
  };

  ACCIONES.confirmarValores = function () {
    c().valoresListos = true;
    ir("mision27");
  };

  // Redibuja sin la animación de entrada (para que la lista no "salte" con cada flecha).
  function dibujarQuieto(enfocar) {
    dibujar(enfocar);
    const sec = app.querySelector(".pantalla");
    if (sec) sec.classList.add("quieta");
  }

  // ---------------------------------------------------------------------
  // Misión 27 · El planeta donde se te pasó el tiempo
  // ---------------------------------------------------------------------
  PANTALLAS.mision27 = function () {
    const est = c();
    const opciones = CIERRE.planetas27.map(function (o) {
      const marcada = est.planeta27 === o.letra;
      const pl = PLANETAS[o.planeta];
      return `
        <button class="carta-opcion carta-planeta${marcada ? " elegida" : ""}" data-accion="elegir27" data-valor="${o.letra}"
                aria-pressed="${marcada}">
          <span class="carta-letra">${o.letra}</span>
          <img class="opcion-mini" src="${pl.mini}" alt="">
          <span class="carta-texto">${o.texto}</span>
        </button>`;
    }).join("");
    return seccion(`
      ${cabecera("Pregunta 2 de 2", "El planeta que no se te olvida")}
      <div class="tarjeta">
        <h3 class="pregunta">${CIERRE.textoMision27}</h3>
        <div class="cartas-opciones" role="group" aria-label="Planetas">${opciones}</div>
      </div>
      <div class="tarjeta">
        <label class="pregunta" for="respuesta-abierta">✍️ ${CIERRE.preguntaAbierta}</label>
        <textarea id="respuesta-abierta" class="cuadro-texto" rows="4" maxlength="1200"
                  placeholder="Escribe con tus palabras (puedes dejarlo en blanco).">${escaparHTML(est.respuestaAbierta)}</textarea>
        <p class="nota">Se guarda solo en este navegador y aparecerá en tu ficha.</p>
      </div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="irCierre" data-valor="mision26">← Atrás</button>
        <button class="boton" data-accion="verFicha" ${est.planeta27 ? "" : "disabled"}>Ver mi ficha de resultado →</button>
      </div>`);
  };

  ACCIONES.elegir27 = function (boton) {
    c().planeta27 = boton.dataset.valor;
    sonar("elegir");
    guardarPartida(estado);
    dibujarQuieto('[data-accion="elegir27"][data-valor="' + boton.dataset.valor + '"]');
  };

  // ---------------------------------------------------------------------
  // Pregunta abierta
  // ---------------------------------------------------------------------
  PANTALLAS["pregunta-abierta"] = function () {
    const est = c();
    return seccion(`
      ${cabecera("Para pensar", "Una pregunta para ti")}
      <div class="tarjeta">
        <label class="pregunta" for="respuesta-abierta">${CIERRE.preguntaAbierta}</label>
        <textarea id="respuesta-abierta" class="cuadro-texto" rows="6" maxlength="1200"
                  placeholder="Escribe con tus palabras. No hay respuestas correctas ni incorrectas.">${escaparHTML(est.respuestaAbierta)}</textarea>
        <p class="nota">Tu respuesta se guarda solo en este navegador y aparecerá en tu ficha de resultado. Si prefieres,
        puedes dejarla en blanco.</p>
      </div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="irCierre" data-valor="mision27">← Atrás</button>
        <button class="boton" data-accion="irCierre" data-valor="final">Ver el final de mi personaje →</button>
      </div>`);
  };

  // Guardar mientras se escribe (el escuchador general solo atiende clics).
  document.addEventListener("input", function (evento) {
    if (evento.target.id !== "respuesta-abierta") return;
    c().respuestaAbierta = evento.target.value;
    guardarPartida(estado);
  });

  // ---------------------------------------------------------------------
  // Final del personaje: "crecimiento" o "camino abierto" (ninguno es un fracaso)
  // ---------------------------------------------------------------------
  PANTALLAS.final = function () {
    const p = personajeJugador();
    const idPersonaje = AREAS[estado.resultado.principal].personaje;
    const f = CIERRE.finales[idPersonaje];
    const tipo = tipoFinal();
    const nombreFinal = tipo === "crecimiento" ? "Final de crecimiento" : "Final de camino abierto";
    const explicacion = tipo === "crecimiento"
      ? `${p.nombre} logró equilibrar su punto débil.`
      : `${p.nombre} reconoce su punto débil y sabe qué le falta aprender. El camino sigue abierto.`;
    return seccion(`
      ${cabecera("", "El final de " + p.nombre)}
      <div class="resultado-cuerpo">
        <button class="imagen-boton avatar-grande" data-accion="verImagen" data-valor="${p.ficha}" data-alt="Ficha de ${p.nombre}">
          <img src="${p.avatar}" alt="${p.nombre}">
          <span class="lupa">Ver ficha completa</span>
        </button>
        <div class="tarjeta texto-historia">
          <p class="chip">${tipo === "crecimiento" ? "🌱" : "🧭"} ${nombreFinal}</p>
          <p><strong>${explicacion}</strong></p>
          <p>${f[tipo]}</p>
          <p class="arco"><strong>Su viaje:</strong> ${f.arco}</p>
          <p class="nota">Ningún final es un fracaso: los dos muestran a alguien que aprendió algo de sí. ${p.nombre}
          eras tú, ${nombreJugador()}.</p>
        </div>
      </div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="irCierre" data-valor="pregunta-abierta">← Atrás</button>
        <button class="boton" data-accion="verFicha">Ver mi ficha de resultado →</button>
      </div>`);
  };

  ACCIONES.verFicha = function () {
    c().terminado = true;
    ir("ficha");
  };

  // ---------------------------------------------------------------------
  // Ficha de resultado (imprimible)
  // ---------------------------------------------------------------------
  PANTALLAS.ficha = function () {
    const est = c();
    const r = estado.resultado;
    const area = AREAS[r.principal];
    const p = personajeJugador();
    const idPersonaje = area.personaje;
    const tipo = tipoFinal();
    const o = opcion27();

    // Áreas complementarias (y las que estuvieron empatadas, si hubo empate)
    const extraEmpate = (r.empatadas || []).filter(function (a) {
      return a !== r.principal && r.complementarias.indexOf(a) === -1;
    });
    const complementarias = r.complementarias.length ? nombresDeAreas(r.complementarias) : "—";

    const valores = est.valores.map(function (letra) {
      const v = valorPorLetra(letra);
      return `<li>${v.texto} <span class="etiqueta-valor">(${v.etiqueta})</span></li>`;
    }).join("");

    const carreras = CIERRE.carreras[r.principal];
    const filaSalud = o && !o.area ? `
      <tr><th scope="row">Salud y trabajo en equipo (misión 27)</th><td>${CIERRE.carreras.salud.carreras}</td>
          <td>${CIERRE.carreras.salud.lugar}</td></tr>` : "";
    const filaOtra = o && o.area && o.area !== r.principal ? `
      <tr><th scope="row">${AREAS[o.area].nombre} (misión 27)</th><td>${CIERRE.carreras[o.area].carreras}</td>
          <td>${CIERRE.carreras[o.area].lugar}</td></tr>` : "";

    const actividades = CIERRE.actividades[r.principal].map(function (a) { return `<li>${a}</li>`; }).join("");
    const respuesta = est.respuestaAbierta.trim()
      ? `<p class="respuesta-libre">${escaparHTML(est.respuestaAbierta.trim()).replace(/\n/g, "<br>")}</p>`
      : `<p class="nota">(Sin respuesta escrita.)</p>`;

    return seccion(`
      <div class="ficha-cabecera">
        <p class="antetitulo">Bitácora de viaje · Ficha de resultado</p>
        <h2 class="titulo">POLI SPACE</h2>
        <p class="ficha-quien">Cadete: <strong>${nombreJugador()}</strong></p>
      </div>

      <div class="tarjeta ficha-bloque ficha-personaje">
        <img class="ficha-avatar" src="${p.avatar}" alt="${p.nombre}">
        <div>
          <h3>Tu personaje: ${p.nombre}</h3>
          <p><strong>Área principal:</strong> ${p.areaLarga}</p>
          <p><strong>${r.complementarias.length > 1 ? "Áreas complementarias" : "Área complementaria"}:</strong> ${complementarias}</p>
          ${extraEmpate.length ? `<p><strong>También estuvieron empatadas:</strong> ${nombresDeAreas(extraEmpate)}</p>` : ""}
          <p><strong>${tipo === "crecimiento" ? "🌱 Final de crecimiento" : "🧭 Final de camino abierto"}:</strong> ${CIERRE.finales[idPersonaje].arco}</p>
        </div>
      </div>

      <div class="ficha-columnas">
        <div class="tarjeta ficha-bloque">
          <h3>Lo que más te importa (misión 26)</h3>
          <ol class="lista-valores">${valores}</ol>
        </div>
        <div class="tarjeta ficha-bloque">
          <h3>El planeta que no se te olvida (misión 27)</h3>
          <p><strong>${o ? o.texto : "—"}</strong></p>
          <p>${lectura27()}</p>
        </div>
      </div>

      <div class="tarjeta ficha-bloque">
        <h3>Tu respuesta</h3>
        <p class="nota">${CIERRE.preguntaAbierta}</p>
        ${respuesta}
      </div>

      ${bloqueHolland()}

      <div class="tarjeta ficha-bloque">
        <h3>Carreras de ejemplo para explorar</h3>
        <table class="tabla-carreras">
          <thead><tr><th scope="col">Área</th><th scope="col">Carreras de ejemplo</th><th scope="col">Lugar para visitar</th></tr></thead>
          <tbody>
            <tr><th scope="row">${area.nombre}</th><td>${carreras.carreras}</td><td>${carreras.lugar}</td></tr>
            ${filaOtra}
            ${filaSalud}
          </tbody>
        </table>
      </div>

      <div class="tarjeta ficha-bloque">
        <h3>Tres actividades para explorar ${area.nombre} fuera del juego</h3>
        <ol>${actividades}</ol>
        <p class="nota">${CIERRE.avisoActividades}</p>
      </div>

      <p class="aviso-ficha">⭐ ${CIERRE.avisoFicha}</p>

      <div class="navegacion no-imprimir">
        <button class="boton secundario" data-accion="irCierre" data-valor="mision27">← Atrás</button>
        <button class="boton secundario" data-accion="volverPolinave">Ir a la Polinave</button>
        <button class="boton" data-accion="imprimirFicha">🖨️ Imprimir / guardar en PDF</button>
      </div>`, "ficha");
  };

  // Respuestas en las escenas de la Polinave (tipos de Holland). No cambian el personaje.
  function bloqueHolland() {
    const resumen = window.resumenHolland ? window.resumenHolland() : [];
    if (!resumen.length) return "";
    const items = resumen.map(function (r) {
      return `<li><strong>${HOLLAND[r.tipo].nombre}</strong> (${r.veces} ${r.veces === 1 ? "vez" : "veces"}): ${HOLLAND[r.tipo].texto}</li>`;
    }).join("");
    return `
      <div class="tarjeta ficha-bloque">
        <h3>Cómo actuaste con la tripulación</h3>
        <p class="nota">Tus respuestas en las escenas de la Polinave muestran cómo te gusta actuar en equipo. No cambian tu personaje.</p>
        <ul>${items}</ul>
      </div>`;
  }

  ACCIONES.imprimirFicha = function () { window.print(); };

  // Para que juego.js sepa cuáles pantallas son del cierre.
  window.PANTALLAS_CIERRE = PANTALLAS_CIERRE;
})();
