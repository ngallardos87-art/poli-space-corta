// =====================================================================
// POLI SPACE — Arranque del juego y cambio de pantallas
// Cada pantalla es una función que devuelve su HTML.
// Los botones llevan data-accion="..." y aquí se decide qué hacen.
// =====================================================================

let estado = estadoInicial();
const app = document.getElementById("app");

// Pantallas y acciones: cada archivo (bitacora.js, etc.) agrega las suyas.
const PANTALLAS = {};
const ACCIONES = {};

// Evita que un texto escrito por el jugador (como su apodo) rompa la página.
function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// Cambia de pantalla y guarda el avance.
function ir(pantalla) {
  estado.pantalla = pantalla;
  guardarPartida(estado);
  dibujar();
}

// Dibuja la pantalla actual. "enfocar" es opcional: qué botón dejar seleccionado.
function dibujar(enfocar) {
  // La pantalla provisional de la pieza 1 ya no existe: ahora es la Polinave.
  if (estado.pantalla === "proximamente") estado.pantalla = "polinave";
  // Pantallas que necesitan el personaje ya asignado: si aún no hay, volver a la bitácora.
  const cierre = window.PANTALLAS_CIERRE || [];
  const necesitanPersonaje = ["desempate", "resultado", "despegue", "polinave", "planeta", "minijuego", "momento", "recompensa",
    "escena", "escena-fin"]
    .concat(cierre);
  if (necesitanPersonaje.indexOf(estado.pantalla) !== -1 && !estado.resultado) {
    estado.pantalla = "mision";
  }
  if (estado.pantalla !== "desempate" && necesitanPersonaje.indexOf(estado.pantalla) !== -1 && !estado.resultado.principal) {
    estado.pantalla = "desempate";
  }
  // Pantallas de un planeta: si no hay planeta elegido (o Vitalia-7 sigue bloqueado), volver a la nave.
  const dePlaneta = ["planeta", "minijuego", "momento", "recompensa"];
  if (dePlaneta.indexOf(estado.pantalla) !== -1 && !puedeVisitar(estado.planetaActual)) {
    estado.pantalla = "polinave";
  }
  if ((estado.pantalla === "recompensa" || estado.pantalla === "momento") && !estaSalvado(estado.planetaActual)) {
    estado.pantalla = "planeta";
  }
  // En el planeta de origen, la decisión clave va antes de la recompensa.
  if (estado.pantalla === "recompensa" && estado.planetaActual === planetaDeOrigen() && !estado.decisionClave) {
    estado.pantalla = "momento";
  }
  // Escenas de la Polinave: solo si hay una pendiente (o si se acaba de responder una).
  if (estado.pantalla === "escena" && !(window.escenaPendiente && window.escenaPendiente())) estado.pantalla = "polinave";
  if (estado.pantalla === "escena-fin" && !(estado.escenas && estado.escenas.length)) estado.pantalla = "polinave";
  // El cierre de la bitácora se abre solo cuando los seis planetas están a salvo.
  if (cierre.indexOf(estado.pantalla) !== -1 && !estaSalvado(PLANETA_FINAL)) {
    estado.pantalla = "polinave";
  }
  const pintar = PANTALLAS[estado.pantalla] || PANTALLAS.portada;
  app.innerHTML = pintar();
  const elemento = enfocar ? app.querySelector(enfocar) : null;
  if (elemento) {
    elemento.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, 0);
    const titulo = app.querySelector("h1, h2");
    if (titulo) {
      titulo.setAttribute("tabindex", "-1");
      titulo.focus({ preventScroll: true });
    }
  }
}

function nombreJugador() {
  return estado.apodo ? escaparHTML(estado.apodo) : "cadete";
}

// ---------------------------------------------------------------------
// Visor de imágenes (para ver las fichas en grande)
// ---------------------------------------------------------------------
const visor = document.getElementById("visor");
const visorImagen = document.getElementById("visor-imagen");

ACCIONES.verImagen = function (boton) {
  visorImagen.src = boton.dataset.valor;
  visorImagen.alt = boton.dataset.alt || "";
  visor.showModal();
};
ACCIONES.cerrarVisor = function () { visor.close(); };
visor.addEventListener("click", function (evento) {
  if (evento.target === visor) visor.close(); // clic fuera de la imagen
});

// ---------------------------------------------------------------------
// Portada
// ---------------------------------------------------------------------
PANTALLAS.portada = function () {
  const guardada = cargarPartida();
  const hayViaje = guardada && guardada.pantalla && guardada.pantalla !== "portada";
  return `
  <section class="pantalla portada">
    <h1 class="logo">POLI <span>SPACE</span></h1>
    <p class="subtitulo">Una aventura STEAM por seis planetas</p>
    <img class="portada-imagen" src="imagenes/escenas/tripulacion.png"
         alt="La tripulación de Poli Space: Izanami, Lirat, Norbertus, Onwrell, Ruskia y Zánarah">
    <div class="tarjeta portada-tarjeta">
      ${hayViaje ? `
        <p>Tienes un viaje guardado${guardada.apodo ? ", " + escaparHTML(guardada.apodo) : ""}.</p>
        <div class="botones">
          <button class="boton" data-accion="continuar">Continuar viaje</button>
          <button class="boton secundario" data-accion="mostrarNuevo">Empezar de nuevo</button>
        </div>
        <div id="nuevo-viaje" hidden>${formularioApodo()}</div>
      ` : formularioApodo()}
    </div>
    <p class="pie"><button class="enlace" data-accion="creditos">Créditos</button></p>
  </section>`;
};

function formularioApodo() {
  return `
    <label class="campo" for="apodo">¿Cómo te llamas en la tripulación?</label>
    <input id="apodo" type="text" maxlength="24" autocomplete="off" placeholder="Tu nombre o apodo">
    <button class="boton" data-accion="comenzar">Comenzar viaje</button>`;
}

ACCIONES.continuar = function () {
  const guardada = cargarPartida();
  if (guardada) estado = Object.assign(estadoInicial(), guardada);
  dibujar();
};

ACCIONES.mostrarNuevo = function () {
  const zona = document.getElementById("nuevo-viaje");
  zona.hidden = false;
  document.getElementById("apodo").focus();
};

ACCIONES.comenzar = function () {
  const guardada = cargarPartida();
  if (guardada && guardada.pantalla !== "portada") {
    const seguro = window.confirm("¿Empezar un viaje nuevo? Se borrará el viaje que tenías guardado.");
    if (!seguro) return;
  }
  borrarPartida();
  estado = estadoInicial();
  estado.apodo = document.getElementById("apodo").value.trim();
  ir("intro");
};

ACCIONES.portada = function () {
  // Volver a la portada no borra nada: el viaje sigue guardado.
  estado.pantalla = "portada";
  dibujar();
};

// ---------------------------------------------------------------------
// Introducción: el Poliema y la Estrella Superiora
// ---------------------------------------------------------------------
PANTALLAS.intro = function () {
  return `
  <section class="pantalla">
    <h2 class="titulo">El Poliema</h2>
    <button class="imagen-boton" data-accion="verImagen" data-valor="imagenes/escenas/poliema.png" data-alt="Ficha del Poliema">
      <img class="ilustracion" src="imagenes/escenas/poliema.png" alt="El Poliema, centro de formación del Poli Space">
      <span class="lupa">Ver en grande</span>
    </button>
    <div class="tarjeta texto-historia">
      <p>Te damos la bienvenida, ${nombreJugador()}. El <strong>Poliema</strong> es el centro de formación y observatorio central
      del Poli Space, en la órbita de la estrella que ilumina el sistema.</p>
      <p>Allí, la <strong>Estrella Superiora</strong> reunió a los estudiantes más destacados de cada facultad y les
      confió una misión: viajar en la <strong>Polinave</strong> para salvar seis planetas en peligro.</p>
      <p>Antes de despegar, cada cadete completa su <strong>bitácora de viaje</strong>. Tus respuestas dirán con qué
      integrante de la tripulación compartes más intereses.</p>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="portada">← Portada</button>
      <button class="boton" data-accion="abrirBitacora">Abrir mi bitácora →</button>
    </div>
  </section>`;
};

// ---------------------------------------------------------------------
// Créditos
// ---------------------------------------------------------------------
PANTALLAS.creditos = function () {
  return `
  <section class="pantalla">
    <h2 class="titulo">Créditos</h2>
    <div class="tarjeta texto-historia">
      <p>Las imágenes y la corrección de cohesión y ortografía se hicieron con IA, pero los diseños originales en los
      que se basan son de mi autoría. Los minijuegos se inspiran en juegos conocidos, adaptados a la historia de rol.</p>
      <p class="nota">La bitácora es un ejercicio de autoconocimiento y exploración de las áreas STEAM. No es una
      evaluación psicológica ni vocacional definitiva y no reemplaza un proceso de orientación profesional.</p>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="portada">← Portada</button>
      <button class="boton" data-accion="docentes">Para docentes →</button>
    </div>
  </section>`;
};
ACCIONES.creditos = function () { estado.pantalla = "creditos"; dibujar(); };

// ---------------------------------------------------------------------
// Para docentes: marco de la bitácora (sección 10 de la guía)
// ---------------------------------------------------------------------
PANTALLAS.docentes = function () {
  return `
  <section class="pantalla">
    <h2 class="titulo">Para docentes</h2>
    <div class="tarjeta texto-historia">
      <h3>¿Qué es la bitácora?</h3>
      <p>Un ejercicio de autoconocimiento que usa tres dimensiones: la <strong>personalidad</strong> (modelo de Holland,
      RIASEC), los <strong>valores</strong> y la <strong>motivación</strong> (estado de flujo, Csikszentmihalyi). Principio:
      «Conócete a ti mismo».</p>
      <p><strong>No es una evaluación psicológica ni vocacional definitiva</strong> y no reemplaza la orientación
      profesional. Si un estudiante muestra mucha ansiedad, bloqueo o malestar frente a la elección de su futuro, remítalo
      al orientador o al psicólogo del colegio.</p>
      <h3>Duración sugerida (sesiones de 45 a 60 minutos)</h3>
      <ul>
        <li><strong>Corto:</strong> 7 sesiones (bitácora, un planeta por sesión y Vitalia-7).</li>
        <li><strong>Medio:</strong> 14 sesiones (bitácora, dos sesiones por planeta, dos para Vitalia-7 y una de cierre).</li>
        <li><strong>Largo:</strong> un periodo académico (un planeta cada dos semanas).</li>
      </ul>
      <p>Vitalia-7 siempre va al final. El avance se guarda en el navegador del equipo: cada estudiante debe usar el mismo
      computador o tableta para continuar su viaje.</p>
      <h3>Referencias</h3>
      <p class="nota">Csikszentmihalyi, M. (1990). <em>Flow: The psychology of optimal experience.</em> Harper &amp; Row.<br>
      Holland, J. L. (1997). <em>Making vocational choices</em> (3.ª ed.). Psychological Assessment Resources.</p>
    </div>
    <div class="navegacion">
      <button class="boton secundario" data-accion="creditos">← Créditos</button>
      <button class="boton secundario" data-accion="portada">Portada</button>
    </div>
  </section>`;
};
ACCIONES.docentes = function () { estado.pantalla = "docentes"; dibujar(); };

// ---------------------------------------------------------------------
// Un solo "escuchador" para todos los botones con data-accion
// ---------------------------------------------------------------------
document.addEventListener("click", function (evento) {
  const boton = evento.target.closest("[data-accion]");
  if (!boton || boton.disabled) return;
  const accion = ACCIONES[boton.dataset.accion];
  if (accion) accion(boton);
});

// Arranque: siempre se empieza en la portada.
document.addEventListener("DOMContentLoaded", function () {
  estado.pantalla = "portada";
  dibujar();
});
