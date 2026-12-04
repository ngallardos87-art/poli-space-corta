// =====================================================================
// POLI SPACE — Minijuego de Aethel-Mind: Biblioteca viva
// Los libros-memoria están revueltos. El jugador los ubica en la estantería según su
// TEMA (columna) y su NIVEL (fila). Se arrastran con el mouse o el dedo, o se toca el
// libro y después el hueco. Si un libro queda mal, esa estantería se inclina.
// Cada estantería completa recupera un fragmento de la memoria del planeta.
// =====================================================================

(function () {
  let juego = null;

  function nuevaPartida() {
    const nivel = nivelJuego();
    // Apoyo: solo básico y avanzado, con estrellas de nivel. Reto: solo el título.
    const niveles = nivel === "apoyo" ? [0, 2] : [0, 1, 2];
    const libros = [];
    BIBLIOTECA_TEMAS.forEach(function (t) {
      niveles.forEach(function (n) {
        libros.push({ id: t.id + "-" + n, tema: t.id, nivel: n, titulo: t.libros[n].titulo, resumen: t.libros[n].resumen });
      });
    });
    const ayuda = ayudaDelPlaneta("aethel-mind");
    juego = {
      niveles: niveles,
      libros: mezclar(libros),
      lugar: {},               // id del libro → "tema|nivel" del hueco donde está (o nada si está en la pila)
      elegido: null,           // libro tocado, esperando un hueco
      movimientos: 0,
      completas: [],           // temas con la estantería completa
      verEstrellas: nivel === "apoyo",
      verResumen: nivel !== "reto",
      ayuda: ayuda.nombre,
      ayudas: ayuda.cantidad,
      pista: null,             // hueco resaltado por la ayuda
      terminado: false
    };
  }

  function libroPorId(id) { return juego.libros.filter(function (l) { return l.id === id; })[0]; }
  function claveHueco(tema, nivel) { return tema + "|" + nivel; }
  function libroEn(clave) {
    return juego.libros.filter(function (l) { return juego.lugar[l.id] === clave; })[0] || null;
  }
  function estaBien(libro) { return juego.lugar[libro.id] === claveHueco(libro.tema, libro.nivel); }
  function nombreTema(id) { return BIBLIOTECA_TEMAS.filter(function (t) { return t.id === id; })[0].nombre; }

  // ---------- Dibujo ----------
  function htmlLibro(libro) {
    const bien = estaBien(libro);
    const enEstante = !!juego.lugar[libro.id];
    const estrellas = juego.verEstrellas ? `<span class="libro-estrellas" aria-hidden="true">${"★".repeat(libro.nivel + 1)}</span>` : "";
    const marca = enEstante ? (bien ? "✓" : "⚠") : "";
    const estadoTexto = enEstante ? (bien ? ", bien ubicado" : ", mal ubicado") : "";
    return `
      <button class="libro ${juego.elegido === libro.id ? "elegido" : ""} ${enEstante ? (bien ? "bien" : "mal") : ""}"
              id="libro-${libro.id}" data-accion="elegirLibro" data-valor="${libro.id}" ${bien ? "disabled" : ""}
              aria-label="${libro.titulo}${juego.verResumen ? ". " + libro.resumen : ""}${estadoTexto}"
              aria-pressed="${juego.elegido === libro.id}">
        ${marca ? `<span class="libro-marca" aria-hidden="true">${marca}</span>` : ""}
        <strong>${libro.titulo}</strong>
        ${juego.verResumen ? `<span class="libro-resumen">${libro.resumen}</span>` : ""}
        ${estrellas}
      </button>`;
  }

  function htmlZona() {
    const malTema = {};
    juego.libros.forEach(function (l) {
      const clave = juego.lugar[l.id];
      if (clave && !estaBien(l)) malTema[clave.split("|")[0]] = true;
    });
    const columnas = BIBLIOTECA_TEMAS.map(function (t) {
      const huecos = juego.niveles.map(function (n) {
        const clave = claveHueco(t.id, n);
        const libro = libroEn(clave);
        const pista = juego.pista === clave ? "pista" : "";
        return `
          <div class="hueco ${pista}" data-hueco="${clave}">
            <span class="hueco-nivel">${BIBLIOTECA_NIVELES[n]}</span>
            ${libro ? htmlLibro(libro) : `<button class="hueco-vacio" data-accion="ponerLibro" data-valor="${clave}"
                aria-label="Hueco vacío: ${t.nombre}, nivel ${BIBLIOTECA_NIVELES[n].toLowerCase()}">＋</button>`}
          </div>`;
      }).join("");
      const completa = juego.completas.indexOf(t.id) !== -1;
      return `
        <div class="estante ${malTema[t.id] ? "inclinada" : ""} ${completa ? "completa" : ""}" role="group"
             aria-label="Estantería de ${t.nombre}${malTema[t.id] ? ", inclinada" : ""}${completa ? ", completa" : ""}">
          <p class="estante-tema"><span aria-hidden="true">${t.simbolo}</span> ${t.nombre}</p>
          ${huecos}
          <p class="estante-estado">${completa ? "✓ Memoria recuperada" : malTema[t.id] ? "⚠ Se inclina" : ""}</p>
        </div>`;
    }).join("");
    const pila = juego.libros.filter(function (l) { return !juego.lugar[l.id]; });
    const bienUbicados = juego.libros.filter(estaBien).length;
    return `
      <div class="bib-barra">
        <span>Libros en su lugar: ${bienUbicados} de ${juego.libros.length} · Movimientos: ${juego.movimientos}</span>
        <button class="boton secundario" id="bib-ayuda" data-accion="ayudaBiblioteca" ${juego.ayudas > 0 && !juego.terminado ? "" : "disabled"}>
          ✨ Usar ${juego.ayuda} (${juego.ayudas})</button>
      </div>
      <div class="estanteria">${columnas}</div>
      <div class="pila" data-hueco="pila" role="group" aria-label="Libros revueltos">
        <p class="pila-titulo">📚 Libros revueltos por la tormenta ${pila.length ? "(" + pila.length + ")" : ""}</p>
        <div class="pila-libros">${pila.map(htmlLibro).join("") || '<p class="nota">¡Ya no quedan libros en la pila!</p>'}</div>
        ${juego.elegido && juego.lugar[juego.elegido] ? `<button class="boton secundario" data-accion="ponerLibro" data-valor="pila">Devolver el libro a la pila</button>` : ""}
      </div>
      <div class="fragmentos">${juego.completas.map(function (id) {
        const t = BIBLIOTECA_TEMAS.filter(function (x) { return x.id === id; })[0];
        return `<p class="fragmento"><span aria-hidden="true">${t.simbolo}</span> <strong>Fragmento recuperado:</strong> ${t.fragmento}</p>`;
      }).join("")}</div>
      ${juego.terminado ? `
        <div class="tarjeta sigma-ganaste">
          <h3>¡La biblioteca viva despierta!</h3>
          <p>Ordenaste los ${juego.libros.length} libros-memoria en ${juego.movimientos} movimientos. El conocimiento vuelve a
          estar abierto para todos los habitantes de Aethel-Mind.</p>
          <button class="boton" data-accion="ganarMinijuego">Continuar →</button>
        </div>` : ""}`;
  }

  function refrescar(enfocar) {
    const zona = document.getElementById("bib-zona");
    if (!zona) return;
    zona.innerHTML = htmlZona();
    const el = enfocar ? zona.querySelector(enfocar) : null;
    if (el) el.focus({ preventScroll: true });
  }

  MINIJUEGOS["aethel-mind"] = function () {
    nuevaPartida();
    const pl = PLANETAS["aethel-mind"];
    return `
    <section class="pantalla biblioteca" style="--area:${pl.color}">
      <p class="antetitulo">Aethel-Mind · Minijuego</p>
      <h2 class="titulo">Biblioteca viva</h2>
      <div class="tarjeta texto-historia">
        <p>Las tormentas electromagnéticas revolvieron los libros-memoria. Ubica cada libro en su estantería según su
        <strong>tema</strong> (las columnas) y su <strong>nivel</strong> (de básico a avanzado).</p>
        <p><strong>Cómo se juega:</strong> arrastra un libro hasta su hueco, o tócalo y luego toca el hueco. Si un libro
        queda mal, la estantería <strong>se inclina ⚠</strong> y hay que corregirla.</p>
        <p class="nota">Tienes una ayuda: <strong>${juego.ayuda}</strong> te muestra el lugar de un libro.${textoExtraOrigen("aethel-mind")}</p>
      </div>
      <p id="bib-mensaje" class="sigma-mensaje" role="status" aria-live="polite">Elige un libro para empezar.</p>
      <div id="bib-zona">${htmlZona()}</div>
      <div class="navegacion">
        <button class="boton secundario" data-accion="volverPlaneta">← Volver a Aethel-Mind (la partida empieza de nuevo)</button>
      </div>
    </section>`;
  };

  // ---------- Acciones ----------
  ACCIONES.elegirLibro = function (boton) {
    if (!juego || juego.terminado) return;
    const id = boton.dataset.valor;
    // Si ya había un libro elegido y se toca otro que está en un hueco, el elegido va a ese hueco.
    if (juego.elegido && juego.elegido !== id && juego.lugar[id]) {
      ponerEn(juego.elegido, juego.lugar[id]);
      return;
    }
    juego.elegido = juego.elegido === id ? null : id;
    juego.pista = null;
    const libro = libroPorId(id);
    avisar("bib-mensaje", juego.elegido
      ? `Elegiste <strong>${libro.titulo}</strong>. Ahora toca el hueco donde va.`
      : "Elige un libro.");
    refrescar("#libro-" + id);
  };

  ACCIONES.ponerLibro = function (boton) {
    if (!juego || !juego.elegido) {
      avisar("bib-mensaje", "Primero elige un libro.");
      return;
    }
    ponerEn(juego.elegido, boton.dataset.valor);
  };

  // Ubica un libro en un hueco ("tema|nivel") o lo devuelve a la pila ("pila").
  function ponerEn(idLibro, destino) {
    const libro = libroPorId(idLibro);
    if (!libro || estaBien(libro) || juego.terminado) return;
    juego.elegido = null;
    juego.pista = null;
    if (destino === "pila") {
      delete juego.lugar[idLibro];
      avisar("bib-mensaje", `<strong>${libro.titulo}</strong> volvió a la pila.`);
      refrescar("#libro-" + idLibro);
      return;
    }
    const ocupante = libroEn(destino);
    if (ocupante && estaBien(ocupante)) {
      avisar("bib-mensaje", "Ese hueco ya tiene su libro correcto. Elige otro.");
      refrescar();
      return;
    }
    if (ocupante) delete juego.lugar[ocupante.id]; // el libro mal ubicado vuelve a la pila
    juego.lugar[idLibro] = destino;
    juego.movimientos++;
    const partes = destino.split("|");
    if (estaBien(libro)) {
      let texto = `✓ <strong>${libro.titulo}</strong> encaja en ${nombreTema(libro.tema)}, nivel ${BIBLIOTECA_NIVELES[libro.nivel].toLowerCase()}.`;
      const delTema = juego.libros.filter(function (l) { return l.tema === libro.tema; });
      if (delTema.every(estaBien) && juego.completas.indexOf(libro.tema) === -1) {
        juego.completas.push(libro.tema);
        texto += ` ¡La estantería de ${nombreTema(libro.tema)} está completa y recupera un fragmento de memoria!`;
      }
      if (juego.libros.every(estaBien)) {
        juego.terminado = true;
        texto = "¡Todos los libros-memoria están en su lugar!";
      }
      avisar("bib-mensaje", texto);
      refrescar(juego.terminado ? '[data-accion="ganarMinijuego"]' : null);
    } else {
      const temaMal = libro.tema !== partes[0];
      avisar("bib-mensaje", `⚠ La estantería de ${nombreTema(partes[0])} se inclina: <strong>${libro.titulo}</strong> no va ahí.
        Revisa ${temaMal ? "el <strong>tema</strong>" : "el <strong>nivel</strong>"}.`);
      refrescar("#libro-" + idLibro);
    }
  }

  // Arrastrar: los libros que no están bien ubicados se pueden llevar a un hueco o a la pila.
  activarArrastre({
    pieza: ".biblioteca .libro",
    destino: ".biblioteca [data-hueco]",
    soltar: function (pieza, destino) { if (juego) ponerEn(pieza.dataset.valor, destino.dataset.hueco); }
  });

  // Ayuda: muestra el hueco correcto del libro elegido (o de uno de la pila) por 4 segundos.
  ACCIONES.ayudaBiblioteca = function () {
    if (!juego || juego.ayudas <= 0 || juego.terminado) return;
    let libro = juego.elegido ? libroPorId(juego.elegido) : null;
    if (!libro || estaBien(libro)) libro = juego.libros.filter(function (l) { return !estaBien(l); })[0];
    if (!libro) return;
    juego.ayudas--;
    juego.elegido = libro.id;
    juego.pista = claveHueco(libro.tema, libro.nivel);
    avisar("bib-mensaje", `Usas <strong>${juego.ayuda}</strong>: el hueco que brilla es el lugar de <strong>${libro.titulo}</strong>.`);
    refrescar("#libro-" + libro.id);
    const pista = juego.pista;
    setTimeout(function () {
      if (juego && juego.pista === pista) { juego.pista = null; refrescar(); }
    }, 4000);
  };
})();
