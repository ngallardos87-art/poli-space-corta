// =====================================================================
// POLI SPACE — Datos del juego
// Todo el contenido sale del documento "Poli_Space_Historia_STEAM.docx".
// Si hay que cambiar un texto, se cambia aquí.
// =====================================================================

// ---------- Las cinco áreas STEAM ----------
const AREAS = {
  ciencia:     { nombre: "Ciencia",     personaje: "lirat",     color: "#7cc95a" },
  matematicas: { nombre: "Matemáticas", personaje: "onwrell",   color: "#a98be8" },
  tecnologia:  { nombre: "Tecnología",  personaje: "norbertus", color: "#e2477f" },
  artes:       { nombre: "Artes",       personaje: "izanami",   color: "#f39bc8" },
  ingenieria:  { nombre: "Ingeniería",  personaje: "ruskia",    color: "#e3a03a" }
};

// Orden fijo de las áreas (se usa para mostrar listas siempre igual).
const ORDEN_AREAS = ["ciencia", "matematicas", "tecnologia", "artes", "ingenieria"];

// ---------- Los cinco personajes ----------
const PERSONAJES = {
  lirat: {
    nombre: "Lirat",
    area: "ciencia",
    areaLarga: "Ciencia (Biología y Química)",
    especie: "Ratón científico",
    planeta: "Aethel-Mind",
    avatar: "imagenes/personajes/avatar-lirat.jpg",
    ficha: "imagenes/personajes/lirat.png",
    concepto: "Estudiante prodigio de investigación experimental. Representa la curiosidad insaciable, el rigor del método científico y la capacidad de comprender los ecosistemas vivos desde su estructura molecular hasta su equilibrio ambiental.",
    frase: "Interesante… pero necesito una muestra más antes de afirmarlo.",
    fortaleza: "El rigor: sus conclusiones casi nunca fallan.",
    puntoDebil: "Guarda lo que descubre hasta tenerlo perfecto y le cuesta explicarlo a quien sabe menos que ella.",
    despegue: "Se une a la misión para estudiar los seis planetas y probar que su ciencia sirve para algo más que el laboratorio."
  },
  onwrell: {
    nombre: "Onwrell",
    area: "matematicas",
    areaLarga: "Matemáticas (Lógica, Cálculo y Análisis de Datos)",
    especie: "Búho",
    planeta: "Sigma-9",
    avatar: "imagenes/personajes/avatar-onwrell.jpg",
    ficha: "imagenes/personajes/onwrell.png",
    concepto: "Estratega analítico y maestro de los patrones universales. Concibe el cosmos como una red de ecuaciones exactas, proporciones geométricas y probabilidades que permiten predecir fenómenos y optimizar cualquier trayectoria.",
    frase: "Si seguimos esta ruta, la probabilidad de éxito es del 82 %.",
    fortaleza: "La calma y la precisión en los momentos de crisis.",
    puntoDebil: "Confía tanto en sus cálculos que le cuesta escuchar ideas que no puede medir, y prefiere decidir solo.",
    despegue: "Asume que el puente de mando le corresponde porque es quien mejor calcula."
  },
  norbertus: {
    nombre: "Norbertus",
    area: "tecnologia",
    areaLarga: "Tecnología (Programación, Ciberseguridad y Sistemas)",
    especie: "Organismo cibernético",
    planeta: "Cynibe",
    avatar: "imagenes/personajes/avatar-norbertus.jpg",
    ficha: "imagenes/personajes/norbertus.png",
    concepto: "Arquitecto digital y especialista en automatización originario de Cynibe. Domina el lenguaje de los androides, la defensa contra ciberataques y el diseño de software eficiente para resolver fallos críticos de sistemas.",
    frase: "Problema detectado. Solución: automatizar.",
    fortaleza: "Resuelve fallas rápido y sin perder la calma.",
    puntoDebil: "Cree que toda solución es más tecnología y olvida preguntar cuánto gasta o a quién afecta.",
    despegue: "Propone mejorar la nave con más servidores y más automatización."
  },
  izanami: {
    nombre: "Izanami",
    area: "artes",
    areaLarga: "Artes (Diseño Visual, Narrativa y Expresión Creativa)",
    especie: "Ave de plumaje versátil",
    planeta: "Astralis-0",
    avatar: "imagenes/personajes/avatar-izanami.jpg",
    ficha: "imagenes/personajes/izanami.png",
    concepto: "Visionaria creativa con una percepción multisensorial del universo. Transforma ideas abstractas en soluciones visuales, simbólicas y humanas, y conecta la sensibilidad estética con la armonía social y cultural.",
    frase: "Este planeta suena triste, como una canción a la que le faltan notas.",
    fortaleza: "Une al equipo y encuentra soluciones que nadie había imaginado.",
    puntoDebil: "Duda del valor de su aporte frente a las áreas «exactas» y se dispersa con muchas ideas a la vez.",
    despegue: "Siente que está en la misión «para decorar» y casi no propone ideas."
  },
  ruskia: {
    nombre: "Ruskia",
    area: "ingenieria",
    areaLarga: "Ingeniería (Diseño Estructural, Mecánica y Construcción Sostenible)",
    especie: "Humanoide vegetal",
    planeta: "Albuca",
    avatar: "imagenes/personajes/avatar-ruskia.jpg",
    ficha: "imagenes/personajes/ruskia.png",
    concepto: "Constructora pragmática e inventora incansable proveniente de Albuca. Convierte cualquier material disponible en herramientas, estructuras resistentes y mecanismos funcionales capaces de soportar los entornos más hostiles.",
    frase: "Menos charla. Pásame la llave.",
    fortaleza: "Construye lo que sea con lo que haya y nunca abandona a nadie.",
    puntoDebil: "Quiere proteger a todos ella sola: levanta muros en lugar de pedir ayuda.",
    despegue: "Se une para salvar Albuca y al principio no le interesan mucho los demás planetas."
  }
};

// ---------- Módulos de la bitácora ----------
// "letras" es la Tabla 1 de la clave: qué área suma cada letra en ese módulo.
const MODULOS = [
  {
    numero: "I", planeta: "Aethel-Mind", area: "ciencia", ods: "ODS 4 · Educación de calidad",
    imagen: "imagenes/planetas/aethel-mind.png",
    misiones: [1, 2, 3, 4, 5],
    letras: { A: "ciencia", B: "matematicas", C: "tecnologia", D: "artes", E: "ingenieria" },
    adelanto: "El planeta-biblioteca del Poli Space. Su gran biblioteca viva guardaba todo el conocimiento del cuadrante, pero el acceso se cerró para casi todos y las tormentas electromagnéticas borraron parte de su memoria."
  },
  {
    numero: "II", planeta: "Sigma-9", area: "matematicas", ods: "ODS 5 · Igualdad de género",
    imagen: "imagenes/planetas/sigma-9.png",
    misiones: [6, 7, 8, 9, 10],
    letras: { A: "matematicas", B: "ciencia", C: "tecnologia", D: "artes", E: "ingenieria" },
    adelanto: "Sus anillos orbitales generan la energía limpia del sistema, y cada uno necesita dos núcleos en equilibrio. Durante siglos, solo un grupo pudo tomar las decisiones… y la mitad de los núcleos se apagó."
  },
  {
    numero: "III", planeta: "Cynibe", area: "tecnologia", ods: "ODS 12 · Producción y consumo responsables",
    imagen: "imagenes/planetas/cynibe.png",
    misiones: [11, 12, 13, 14, 15],
    letras: { A: "tecnologia", B: "ciencia", C: "matematicas", D: "artes", E: "ingenieria" },
    adelanto: "Un planeta de androides que protege al sistema de los ciberataques. Para lograrlo llenó su suelo de centros de datos que gastan mucha más energía, agua y minerales de los que necesitan."
  },
  {
    numero: "IV", planeta: "Astralis-0", area: "artes", ods: "ODS 2 · Hambre cero",
    imagen: "imagenes/planetas/astralis-0.png",
    misiones: [16, 17, 18, 19, 20],
    letras: { A: "artes", B: "ciencia", C: "matematicas", D: "tecnologia", E: "ingenieria" },
    adelanto: "Fue la despensa gastronómica y cultural de la galaxia. Por sembrar siempre las mismas pocas especies, sus cultivos perdieron diversidad, vitalidad y color."
  },
  {
    numero: "V", planeta: "Albuca", area: "ingenieria", ods: "ODS 15 · Vida de ecosistemas terrestres",
    imagen: "imagenes/planetas/albuca.png",
    misiones: [21, 22, 23, 24, 25],
    letras: { A: "ingenieria", B: "ciencia", C: "matematicas", D: "tecnologia", E: "artes" },
    adelanto: "Para espantar a las plagas del rey babosa, sus plantas crearon lluvia ácida y tierras tóxicas. Funcionó… pero el planeta se marchitó y ya nadie puede vivir en él."
  }
];

// Misiones que sirven para desempatar (sección 8 de la clave).
const MISIONES_VOCACION = [4, 14, 19, 24];
const MISIONES_INTERES = [1, 6, 11, 16, 21];

// ---------- Las 25 misiones de la bitácora ----------
// tipo: "interes", "aptitud", "preferencia", "vocacion", "campo" o "raven".
// Las misiones "raven" tienen una sola respuesta correcta y NO suman a ningún área.
// El tipo NO se le muestra al jugador.
const MISIONES = [
  // ----- Módulo I · Ciencia · Aethel-Mind -----
  { n: 1, tipo: "interes",
    texto: "Al aterrizar en Aethel-Mind, su atmósfera, que guarda la memoria viva del planeta, está alterada por tormentas electromagnéticas. Tu primera acción según el manual es:",
    opciones: [
      "Tomar muestras gaseosas y analizar la flora con tu microscopio portátil.",
      "Calcular el índice de refracción atmosférico y medir la densidad del aire.",
      "Desplegar un sensor IoT para transmitir métricas en tiempo real a la nave Poli Space.",
      "Documentar en el manual los matices de color y formas del paisaje extraterrestre.",
      "Instalar un domo presurizado de filtrado utilizando los materiales del módulo de descenso."
    ] },
  { n: 2, tipo: "aptitud",
    texto: "Las tormentas de Aethel-Mind liberan un virus desconocido que infecta el sistema biológico de la tripulación. Tu aporte para salvar el viaje es:",
    opciones: [
      "Formular una hipótesis inmunológica y sintetizar un antídoto en el laboratorio.",
      "Modelar la curva de contagio mediante estadísticas para aislar las zonas de riesgo.",
      "Desarrollar un algoritmo diagnóstico que analice los síntomas de los cadetes.",
      "Diseñar infografías visuales de prevención para la interfaz de los trajes espaciales.",
      "Calibrar los dispensadores médicos mecánicos para garantizar la distribución del tratamiento."
    ] },
  { n: 3, tipo: "preferencia",
    texto: "Mientras esperas a que pase la tormenta en la gran biblioteca de Aethel-Mind, durante tus horas de guardia te dedicas a:",
    opciones: [
      "Catalogar especímenes biológicos recolectados en el último cinturón de asteroides.",
      "Resolver simulaciones matemáticamente complejas sobre la velocidad de la luz.",
      "Programar mejoras en el código del piloto automático de la nave.",
      "Diseñar los logotipos oficiales de las nuevas insignias de exploración.",
      "Hacer mantenimiento a los motores de impulsión y verificar los engranajes."
    ] },
  { n: 4, tipo: "vocacion",
    texto: "En las reservas de agua congelada de Aethel-Mind encuentras una forma de vida microbiana que guarda información genética perdida. Lo que te genera mayor satisfacción es:",
    opciones: [
      "Entender sus procesos metabólicos y su adaptación a temperaturas extremas.",
      "Medir la tasa de crecimiento bacteriano por segundo en coordenadas numéricas.",
      "Registrar su código genético en la base de datos digital intergaláctica.",
      "Ilustrar la estructura tridimensional del microorganismo para el atlas del Poli Space.",
      "Diseñar un criocontenedor con regulación térmica para su transporte seguro."
    ] },
  { n: 5, tipo: "raven", correcta: "C",
    texto: "Para recuperar la información genética perdida, el biosensor de Aethel-Mind muestra una secuencia de reacción de esporas: [1 célula → 2 células → 4 células → 8 células → ?]. ¿Cuál es el siguiente estado?",
    opciones: [
      "12 células (Incremento modular proporcional).",
      "10 células (Suma lineal por factores estándar).",
      "16 células (Duplicación celular geométrica exponencial).",
      "32 células (Tasa de dispersión visual amplia).",
      "24 células (Carga máxima de volumen del recipiente)."
    ] },

  // ----- Módulo II · Matemáticas · Sigma-9 -----
  { n: 6, tipo: "interes",
    texto: "Los apagones de Sigma-9 desviaron la ruta de la nave. Para solucionarlo tú:",
    opciones: [
      "Recalculas las ecuaciones cinemáticas de la trayectoria para corregir el rumbo.",
      "Evalúas las condiciones de la radiación solar alrededor de la nueva ruta.",
      "Reescribes el script del navegador espacial para reconfigurar el GPS orbital.",
      "Dibujas un mapa conceptual de la ruta resaltando los puntos de interés estelar.",
      "Ajustas manualmente la inclinación de los propulsores físicos de la nave."
    ] },
  { n: 7, tipo: "aptitud",
    texto: "En Sigma-9 todos los puestos de mando están abiertos a cualquier integrante. En la asignación de roles para explorar el planeta, tu función natural es:",
    opciones: [
      "Encargarte de la gestión de recursos, inventarios numéricos y probabilidad de éxito.",
      "Redactar el informe de investigación científica sobre la masa del planeta.",
      "Supervisar la integridad de los sistemas informáticos del lander de descenso.",
      "Coordinar la comunicación gráfica y el diseño de señales de la expedición.",
      "Supervisar la construcción de la rampa de despegue y las estructuras de tierra."
    ] },
  { n: 8, tipo: "preferencia",
    texto: "En el archivo del Consejo de Órbitas de Sigma-9 encuentras un manual de vuelo. ¿Qué tipo de reto prefieres encontrar en él?",
    opciones: [
      "Acertijos de lógica pura, geometría hiperbólica y teoría de números.",
      "Experimentos de química espacial y análisis botánico extraterrestre.",
      "Desafíos de lógica binaria, circuitos interactivos y encriptación.",
      "Retos de diseño estético, perspectiva espacial y composición de color.",
      "Diagramas mecánicos para reparar propulsores hidráulicos dañados."
    ] },
  { n: 9, tipo: "campo",
    texto: "Desde los anillos de Sigma-9 llega un paquete de datos cifrados con las ecuaciones de resonancia. Tu método para descifrarlos es:",
    opciones: [
      "Buscar patrones numéricos en las frecuencias para hallar la clave de desencriptación.",
      "Analizar si el mensaje proviene de una fuente de origen orgánico o mineral.",
      "Usar una herramienta de fuerza bruta computacional para romper el código.",
      "Visualizar los datos como espectros de color para interpretar símbolos.",
      "Analizar las fluctuaciones mecánicas del receptor durante la transmisión."
    ] },
  { n: 10, tipo: "raven", correcta: "B",
    texto: "Secuencia de coordenadas de los anillos de Sigma-9: [ángulo 45° → ángulo 90° → ángulo 135° → ?]. ¿Qué ángulo completa la rotación orbital?",
    opciones: [
      "270° (Multiplicación escalar por factor 2).",
      "180° (Suma lineal constante de +45° por ciclo).",
      "360° (Retorno a la posición estelar inicial).",
      "210° (Variación de la parábola visual).",
      "150° (Ajuste de torque mecánico de la vela solar)."
    ] },

  // ----- Módulo III · Tecnología · Cynibe -----
  { n: 11, tipo: "interes",
    texto: "Para que los centros de datos de Cynibe se comuniquen con los 6 planetas del sistema gastando menos energía, tú propones:",
    opciones: [
      "Construir una red mesh descentralizada con nodos automatizados de alta velocidad.",
      "Estudiar las propiedades físicas de las ondas electromagnéticas en el vacío.",
      "Calcular la distancia exacta y el tiempo de latencia en milisegundos.",
      "Crear una interfaz de usuario holística e intuitiva para los transmisores.",
      "Fabricar antenas parabólicas de alta resistencia ensambladas a mano."
    ] },
  { n: 12, tipo: "aptitud",
    texto: "Si la IA que controla los centros de datos de Cynibe comete un error crítico, tu reacción es:",
    opciones: [
      "Entrar al código fuente para depurar las líneas de instrucción defectuosas.",
      "Investigar los factores ambientales que afectaron el hardware de la IA.",
      "Revisar los registros estadísticos de memoria consumida para evaluar el fallo.",
      "Rediseñar la pantalla de alerta para evitar que el piloto presione comandos erróneos.",
      "Desarmar el procesador central para cambiar los chips físicos quemados."
    ] },
  { n: 13, tipo: "preferencia",
    texto: "Te asignan equipar el rover que recorre las bodegas de chatarra de Cynibe. La mejora que eliges instalar es:",
    opciones: [
      "Un módulo informático de autopiloto por inteligencia artificial.",
      "Un espectrómetro de masas para identificar elementos químicos en rocas.",
      "Un odómetro de alta precisión que calcula el desgaste del terreno.",
      "Una cámara panorámica para fotografiar e ilustrar los paisajes del recorrido.",
      "Un motor reforzado de doble tracción con suspensión hidráulica."
    ] },
  { n: 14, tipo: "vocacion",
    texto: "Tu meta al automatizar los procesos de los androides de Cynibe es:",
    opciones: [
      "Lograr que todos los sistemas operen mediante código sin intervención humana.",
      "Garantizar que las plantas del invernadero espacial crezcan a su ritmo ideal.",
      "Minimizar el consumo energético a valores numéricos mínimos.",
      "Crear un entorno visualmente agradable y armonioso para la tripulación.",
      "Asegurar que los brazos robóticos reduzcan el esfuerzo físico de la expedición."
    ] },
  { n: 15, tipo: "raven", correcta: "D",
    texto: "Un androide de Cynibe sigue esta instrucción de código: IF (Puerta = Cerrada) THEN (Girar Llave 90°) ELSE (Avanzar). Si la puerta está ABIERTA, la acción ejecutada es:",
    opciones: [
      "Cambiar la luz de la puerta a color rojo.",
      "Girar Llave 90° (Ejecución del comando secundario).",
      "Detener el programa por error de sintaxis.",
      "Avanzar (Cumplimiento de la condición lógica inversa).",
      "Forzar la cerradura físicamente."
    ] },

  // ----- Módulo IV · Artes · Astralis-0 -----
  { n: 16, tipo: "interes",
    texto: "El manual pide registrar cómo era Astralis-0 antes de perder sus cultivos. Tú eliges:",
    opciones: [
      "Producir un documental interactivo con efectos visuales, música e ilustraciones.",
      "Redactar una bitácora científica con detalles morfológicos de cada planeta.",
      "Crear una tabla comparativa con los datos estadísticos del viaje.",
      "Programar una simulación virtual 3D interactiva de la aventura.",
      "Construir una maqueta física a escala con los restos del fuselaje recuperado."
    ] },
  { n: 17, tipo: "aptitud",
    texto: "Al evaluar el diseño del traje para trabajar en los campos secos de Astralis-0, priorizas:",
    opciones: [
      "El balance estético, la ergonomía visual, el color y la movilidad estilizada.",
      "La resistencia de los tejidos sintéticos ante la radiación ultravioleta.",
      "Las dimensiones exactas de ajuste al cuerpo medidas al milímetro.",
      "La integración de pantallas HUD transparentes dentro del casco.",
      "La resistencia mecánica contra impactos de micrometeoritos."
    ] },
  { n: 18, tipo: "preferencia",
    texto: "Te otorgan el control del canal de comunicación de Astralis-0 para animar a sus comunidades. Decides transmitir:",
    opciones: [
      "Historias ilustradas y cortometrajes sobre los horizontes del espacio.",
      "Lecciones de química, biología y ecología planetaria.",
      "Clases de resolución de enigmas lógicos y matemáticas aplicadas.",
      "Tutoriales sobre cómo crear tus propios videojuegos en la red.",
      "Manuales paso a paso de bricolaje, robótica e ingeniería práctica."
    ] },
  { n: 19, tipo: "vocacion",
    texto: "Para resolver un bloqueo en el plan de siembra de Astralis-0, tu técnica es:",
    opciones: [
      "Usar mapas de ideas visuales, bocetos rápidos y prototipado estético.",
      "Consultar literatura científica previa para encontrar precedentes.",
      "Analizar las probabilidades matemáticas de cada alternativa.",
      "Desarrollar rápidamente un prototipo en software para testear la idea.",
      "Manipular materiales físicos para construir maquetas de prueba."
    ] },
  { n: 20, tipo: "raven", correcta: "E",
    texto: "Composición visual en los campos de Astralis-0: [triángulo relleno → cuadrado relleno → pentágono relleno → ?]. ¿Qué figura mantiene la secuencia de vértices?",
    opciones: [
      "Cubo tridimensional (Expansión volumétrica).",
      "Círculo blanco (Inversión geométrica absoluta).",
      "Octágono relleno (Salto de escala geométrica).",
      "Heptágono transparente (Cambio de textura visual).",
      "Hexágono relleno (Incremento progresivo de +1 lado conservando el patrón)."
    ] },

  // ----- Módulo V · Ingeniería · Albuca -----
  { n: 21, tipo: "interes",
    texto: "El módulo de aterrizaje cae sobre el suelo tóxico de Albuca y sufre una avería en el sistema de suspensión. Tu solución es:",
    opciones: [
      "Diseñar e instalar una estructura de absorción de impactos con amortiguadores mecánicos.",
      "Analizar la composición química del terreno donde impactó el módulo.",
      "Calcular la fuerza del impacto en newtons para evaluar el daño estructural.",
      "Reconfigurar el software de navegación para amortiguar con los retrocohetes.",
      "Decorar la zona reparada con un diseño que identifique a la tripulación."
    ] },
  { n: 22, tipo: "aptitud",
    texto: "En el taller del Poli Space, mientras preparas el equipo para reconstruir Albuca, la herramienta que manejas con mayor destreza es:",
    opciones: [
      "La cortadora de plasma, el soldador de arco y las llaves dinámicas.",
      "El microscopio de análisis de muestras y los tubos de ensayo.",
      "El pie de rey digital y los micrómetros de alta precisión.",
      "El programador de microcontroladores y la estación de soldadura de circuitos.",
      "La tableta gráfica de diseño digital y los softwares de renderizado."
    ] },
  { n: 23, tipo: "preferencia",
    texto: "Te encuentras con una antigua refinería en Albuca que podría estar contaminando el suelo. Tu impulso es:",
    opciones: [
      "Examinar las tuberías, válvulas y pistones para reactivar la maquinaria física.",
      "Investigar qué tipo de mineral o elemento químico extraía la instalación.",
      "Analizar la eficiencia volumétrica del flujo de producción.",
      "Conectar tu terminal digital para extraer el código de programación del sistema.",
      "Rediseñar los planos de la fábrica para hacerla estéticamente imponente."
    ] },
  { n: 24, tipo: "vocacion",
    texto: "Al finalizar la travesía de exploración por los 6 mundos, esperas:",
    opciones: [
      "Dejar bases espaciales funcionales, resistentes y bien construidas en cada planeta.",
      "Publicar el informe biológico con nuevas especies encontradas.",
      "Haber optimizado todas las rutas de vuelo con 0 % de margen de error.",
      "Haber creado una plataforma web interactiva sobre la misión.",
      "Exponer la galería de arte fotográfico y visual de los mundos visitados."
    ] },
  { n: 25, tipo: "raven", correcta: "A",
    texto: "Para levantar los escombros que dejó el rey babosa en Albuca, una palanca necesita una fuerza de 10 N con un brazo de 2 m. ¿Qué fuerza se necesita si duplicamos el brazo de palanca a 4 m?",
    opciones: [
      "5 N (Relación inversamente proporcional: a mayor brazo, menor fuerza requerida).",
      "20 N (Aumento de fricción lineal).",
      "10 N (La fuerza se mantiene constante por la masa).",
      "0 N (Equilibrio de energía electromagnética).",
      "2,5 N (Disminución por resistencia de materiales)."
    ] }
];

const LETRAS = ["A", "B", "C", "D", "E"];

// ---------- Los seis planetas ----------
// "historia", "recompensa" y "cambio" salen del documento oficial.
// "mini" es un recorte liviano de la lámina mapa-planetas.png para el mapa de la Polinave.
const PLANETAS = {
  cynibe: {
    nombre: "Cynibe", area: "tecnologia", color: "#e2477f",
    ods: "ODS 12 · Producción y consumo responsables",
    imagen: "imagenes/planetas/cynibe.png", mini: "imagenes/planetas/mini-cynibe.jpg",
    historia: "Hace 500 años Cynibe era un planeta inhabitado. Los estudiantes del Poliema crearon androides para explorarlo; los androides empezaron a habitarlo y a usar sus recursos para crear más androides. Hoy Cynibe funciona como una barrera contra los ciberataques que llegan de otros planetas. Para sostenerla, los androides llenaron el planeta de centros de datos que trabajan sin pausa y consumen mucha más energía, agua y minerales de los que realmente necesitan. Ese mal uso de los recursos degradó sus procesos y rompió el equilibrio entre lo que el planeta produce y lo que consume.",
    minijuego: "Búsqueda de lo que sobra",
    mision: "Explora las salas cerradas de Cynibe: bodegas de androides, talleres y centros de datos apagados. Con una lista en mano, encuentra lo que sobra, clasifícalo (reutilizar, reparar, reciclar o desechar) y llévalo al punto correcto antes de que se acabe el tiempo.",
    recompensa: "Núcleo de Energía Circular",
    recompensaTexto: "Hace que los servidores de la nave funcionen solo con la energía que necesitan, alimentados por paneles solares y por el calor que ellos mismos generan. Además, mantiene activos los escudos contra ciberataques sin gastar más recursos de los necesarios.",
    palabra: "REUTILIZAR",
    cambio: "La sala de servidores se reorganiza, se encienden los paneles solares y desaparecen los cables y la chatarra de los pasillos."
  },
  albuca: {
    nombre: "Albuca", area: "ingenieria", color: "#e3a03a",
    ods: "ODS 15 · Vida de ecosistemas terrestres",
    imagen: "imagenes/planetas/albuca.png", mini: "imagenes/planetas/mini-albuca.jpg",
    historia: "Hace 3.500 años llegaron a Albuca unos invasores que se comían a sus habitantes; entre ellos apareció el rey babosa, que se apoderó de todo el planeta. Como autodefensa contra las plagas, las plantas de Albuca generaron lluvia ácida, tierras tóxicas y cambios climáticos inesperados. Esto funcionó para espantarlas, pero el planeta se fue marchitando y ahora es inhabitable incluso para sus propios habitantes.",
    minijuego: "Laboratorio de mezclas",
    mision: "Cada zona afectada llega como un pedido, por ejemplo «lluvia ácida de pH 4» o «suelo con metales pesados». Tienes pocos segundos para verter los componentes (bases neutralizantes, filtros minerales y microorganismos que limpian el suelo) en las proporciones correctas. Ganas puntos por la precisión y por la rapidez, y cada zona purificada vuelve a mostrar vida.",
    recompensa: "Enredadera aristolochia",
    recompensaTexto: "Da versatilidad ante venenos y genera oxígeno en cualquier parte del Poli Space.",
    palabra: "NEUTRALIZAR",
    cambio: "La enredadera crece por los pasillos, se activa el biojardín y el aire de la nave se vuelve más limpio."
  },
  "astralis-0": {
    nombre: "Astralis-0", area: "artes", color: "#f39bc8",
    ods: "ODS 2 · Hambre cero",
    imagen: "imagenes/planetas/astralis-0.png", mini: "imagenes/planetas/mini-astralis-0.jpg",
    historia: "Astralis-0 fue alguna vez la despensa gastronómica y cultural de la galaxia. Hoy sus paisajes recuerdan a los de la Tierra llevados al extremo: monocultivos grises que se extienden hasta el horizonte, suelos agrietados por el exceso de químicos, invernaderos abandonados, silos vacíos y canales de riego secos bajo un cielo de polvo. Por sembrar siempre las mismas pocas especies y repartir los nutrientes de forma desigual, los cultivos perdieron diversidad, vitalidad y color, y sus comunidades cayeron en la escasez alimentaria y la monotonía.",
    minijuego: "Cultivo Cromático y Equilibrio Nutricional",
    mision: "Cada ronda es una temporada: siembra, crecimiento y cosecha. Con parcelas, agua y semillas ancestrales limitadas, decides qué sembrar, dónde y en qué orden rotar los cultivos, y combinas semillas para devolver nutrientes y color al suelo. Ganas si logras una cosecha variada y nutricionalmente equilibrada para la comunidad.",
    recompensa: "Semilla Prisma de Ambrosía",
    recompensaTexto: "Suministra raciones energéticas ilimitadas a la tripulación.",
    palabra: "DIVERSIDAD",
    cambio: "Aparece una huerta de colores en el comedor y la tripulación empieza a comer junta."
  },
  "aethel-mind": {
    nombre: "Aethel-Mind", area: "ciencia", color: "#7cc95a",
    ods: "ODS 4 · Educación de calidad",
    imagen: "imagenes/planetas/aethel-mind.png", mini: "imagenes/planetas/mini-aethel-mind.jpg",
    historia: "Aethel-Mind es el planeta-biblioteca del Poli Space. Sus ciudades se construyeron alrededor de una gran biblioteca viva que guarda todo el conocimiento del cuadrante, y durante siglos cualquier habitante podía entrar a aprender lo que quisiera. Con el tiempo el acceso se fue cerrando: solo unos pocos podían usar las salas avanzadas, las escuelas de las regiones lejanas se quedaron sin maestros ni libros y el saber dejó de compartirse. Al dejar de usarse, la biblioteca se debilitó; las tormentas electromagnéticas revolvieron sus estanterías y borraron parte de la memoria del planeta. Hoy muchos habitantes ya no pueden leer los registros antiguos ni resolver los problemas que sus abuelos dominaban.",
    minijuego: "Biblioteca viva",
    mision: "Ubica los libros-memoria revueltos por las tormentas en las estanterías según su tema (ciencias naturales, matemáticas, tecnología, artes e ingeniería) y su nivel (de básico a avanzado). Cada estante bien ordenado recupera un fragmento de la información perdida; si un libro queda en el lugar equivocado, la estantería se desequilibra y hay que corregirla.",
    recompensa: "Catalizador Bio-Cuántico",
    recompensaTexto: "Con el conocimiento recuperado de la biblioteca, permite analizar al instante cualquier sustancia desconocida y purificar reservas de agua o atmósferas hostiles.",
    palabra: "ACCESO",
    cambio: "La biblioteca se llena con los libros restaurados y se abre un laboratorio de análisis y purificación."
  },
  "sigma-9": {
    nombre: "Sigma-9", area: "matematicas", color: "#a98be8",
    ods: "ODS 5 · Igualdad de género",
    imagen: "imagenes/planetas/sigma-9.png", mini: "imagenes/planetas/mini-sigma-9.jpg",
    historia: "Sigma-9 es un astro regido por constelaciones geométricas cuyos anillos orbitales generan la energía limpia de todo el sistema. Cada anillo funciona con dos núcleos que deben girar en equilibrio. Durante siglos, el Consejo de Órbitas reservó los puestos de mando, la formación técnica y las decisiones para un solo grupo de habitantes, mientras al otro se le negaron esas oportunidades aunque tuviera las mismas capacidades. Con la mitad de los núcleos apagados, los anillos se desbalancearon: hubo apagones en las rutas de navegación y las comunicaciones interplanetarias quedaron bloqueadas.",
    minijuego: "Parejas en Equilibrio",
    mision: "Las cartas muestran habitantes de Sigma-9 con sus valores, habilidades y los cargos del Consejo. Forma parejas de mando que tengan las mismas oportunidades y responsabilidades: cuando una pareja queda equilibrada, su anillo vuelve a encenderse. Si la pareja es desigual, el anillo tiembla y las cartas regresan al tablero.",
    recompensa: "Resonador de Equilibrio",
    recompensaTexto: "Estabiliza la energía de la nave y permite que cualquier integrante de la tripulación ocupe cualquier puesto de mando sin perder eficiencia.",
    palabra: "EQUIDAD",
    cambio: "El puente de mando cambia a una mesa redonda donde los puestos rotan entre todos los integrantes."
  },
  "vitalia-7": {
    nombre: "Vitalia-7", area: null, color: "#5cc8c0",
    ods: "ODS 3 · Salud y bienestar",
    imagen: "imagenes/planetas/vitalia-7.png", mini: "imagenes/planetas/mini-vitalia-7.jpg",
    historia: "Hace mil años, Vitalia-7 era el santuario médico más avanzado de la galaxia: un planeta bioluminiscente cuya atmósfera de esporas regenerativas y corrientes de energía vital mantenía a sus habitantes en equilibrio físico y mental. Hoy una onda silenciosa de fatiga y estrés tecnológico recorre el planeta: sus bosques medicinales entraron en letargo, sus ríos de savia curativa se estancaron y los habitantes sufren agotamiento crónico y pérdida de defensas. La primera en enfermar fue Lúa, cuidadora del santuario. El día en que empezó todo, cinco visitantes estaban con ella en el santuario, y uno llevaba la fuente de la onda, tal vez sin saberlo.",
    minijuego: "El caso de la onda silenciosa",
    mision: "Es el único nivel sin personaje anfitrión: toda la tripulación trabaja junta y cada área aporta una pista. El reto tiene tres fases: la sopa de pistas, el mapa del santuario y el plan de cura.",
    recompensa: "Elixir de Bio-Resonancia",
    recompensaTexto: "Aumenta la resistencia y la energía máxima de toda la tripulación, da inmunidad temporal frente a estados alterados (veneno, radiación o fatiga extrema) y permite curar al equipo entre misiones sin consumir recursos de la nave.",
    palabra: null,
    cambio: "Se abren la enfermería y una zona de descanso con plantas medicinales."
  }
};

// Los cinco planetas que se pueden visitar en cualquier orden (mismo orden de la lámina del mapa).
const PLANETAS_LIBRES = ["cynibe", "albuca", "astralis-0", "aethel-mind", "sigma-9"];
const PLANETA_FINAL = "vitalia-7";

// ---------- Las salas de la Polinave ----------
// Cada sala está "a media luz" hasta que se salva su planeta.
// "antes" y "despues" son textos cortos para el dibujo de la nave (propuesta, basados en el documento).
// Los íconos acompañan al texto: la información nunca depende solo del color.
const SALAS_NAVE = [
  { id: "puente", nombre: "Puente de mando", nivel: 2, planeta: "sigma-9",
    iconoAntes: "🪑", iconoDespues: "🪑🔄🪑",
    antes: "Un solo asiento de mando, a media luz.",
    despues: "Mesa redonda: los puestos rotan entre todos." },
  { id: "comedor", nombre: "Comedor", nivel: 2, planeta: "astralis-0",
    iconoAntes: "🍽️", iconoDespues: "🥕🍅🌽",
    antes: "Mesas vacías y raciones grises.",
    despues: "Huerta de colores: la tripulación come junta." },
  { id: "taller", nombre: "Taller y servidores", nivel: 2, planeta: "cynibe",
    iconoAntes: "🗄️", iconoDespues: "🗄️⚡♻️",
    antes: "Servidores en desorden que gastan de más.",
    despues: "Servidores ordenados que usan solo la energía necesaria." },
  { id: "biojardin", nombre: "Biojardín", nivel: 2, planeta: "albuca",
    iconoAntes: "🪴", iconoDespues: "🌿🌱🍃",
    antes: "Macetas secas y aire pesado.",
    despues: "Biojardín activo: el aire es más limpio." },
  { id: "biblioteca", nombre: "Biblioteca", nivel: 1, planeta: "aethel-mind",
    iconoAntes: "📕", iconoDespues: "📚🔬💧",
    antes: "Estantes casi vacíos.",
    despues: "Libros restaurados y laboratorio de análisis y purificación." },
  { id: "enfermeria", nombre: "Enfermería", nivel: 1, planeta: "vitalia-7",
    iconoAntes: "🚪", iconoDespues: "🩺💚",
    antes: "Cerrada.",
    despues: "Abierta para cuidar a toda la tripulación." },
  { id: "habitaciones", nombre: "Habitaciones", nivel: 1, planeta: "vitalia-7",
    iconoAntes: "🛏️", iconoDespues: "🛏️🌸🌿",
    antes: "Camas sencillas, a media luz.",
    despues: "Zona de descanso con plantas medicinales." }
];

// ---------- Rutas: momento clave y decisión clave en el planeta de origen ----------
// Sale del documento (sección "Personalidades y rutas"). Las opciones NO se le muestran
// al jugador como "crecimiento" o "camino abierto": solo se guardan para el final.
const RUTAS = {
  lirat: {
    momento: "Lirat descubre que su planeta perdió la memoria porque el conocimiento quedó guardado para unos pocos, justo lo que ella hace con sus hallazgos.",
    crecimiento: "Compartir tus notas incompletas con los habitantes para que ayuden a reconstruir la biblioteca.",
    camino: "Terminar sola la investigación antes de mostrarla."
  },
  onwrell: {
    momento: "Onwrell entiende que su planeta se apagó porque un solo grupo tomaba todas las decisiones, como él en la nave.",
    crecimiento: "Abrir el mando a la rotación y aceptar una propuesta de Izanami que no puedes calcular.",
    camino: "Conservar el mando hasta tener pruebas de que la rotación funciona."
  },
  norbertus: {
    momento: "Norbertus ve que los androides de su planeta, como él, crearon máquinas sin medir el gasto, y que ese exceso enfermó al planeta.",
    crecimiento: "Apagar los centros de datos que sobran, aunque Cynibe pierda velocidad.",
    camino: "Mantenerlos y buscar una solución técnica más adelante."
  },
  izanami: {
    momento: "Izanami descubre que su planeta perdió el color por sembrar siempre lo mismo: la diversidad era su fuerza, igual que la de la tripulación.",
    crecimiento: "Defender ante la tripulación tu plan de siembra, aunque no tenga números.",
    camino: "Adaptar tu plan a lo que calculan los demás."
  },
  ruskia: {
    momento: "Ruskia entiende que las plantas de su planeta se defendieron tanto de las plagas que terminaron marchitándolo, y que ella hace lo mismo cuando se encierra para proteger a todos.",
    crecimiento: "Pedirle a la tripulación que te ayude a reconstruir.",
    camino: "Reparar sola la zona más dañada."
  }
};

// ---------- Ayuda de cada personaje en los minijuegos (propuesta) ----------
// Una ayuda por minijuego; en su planeta de origen tiene una más (ventaja de territorio).
const AYUDAS = {
  lirat: "Escaneo Bio-Molecular",
  onwrell: "Visión de Patrones",
  norbertus: "Interfaz Neuronal",
  izanami: "Percepción Cromática y Simbólica",
  ruskia: "Ojo Estructural"
};

// ---------- Sigma-9 · Parejas en Equilibrio (propuesta para revisar) ----------
// Cada cargo del Consejo tiene un anillo ("anillo" es su nombre corto) y una pareja de mando: una persona de cada núcleo.
// Cuidado con los estereotipos: nombres neutros, formas geométricas en vez de rostros,
// y habilidades y valores repartidos sin patrón entre los dos núcleos.
const SIGMA_NUCLEOS = {
  dorado:  { nombre: "Núcleo dorado",  simbolo: "☀" },
  violeta: { nombre: "Núcleo violeta", simbolo: "☾" }
};
const SIGMA_CARGOS = [
  { id: "navegacion", icono: "🧭", anillo: "Navegación", cargo: "Navegación", tarea: "Guía las rutas entre planetas.",
    dorado:  { nombre: "Ilen",  forma: "▲", habilidad: "Cálculo de órbitas", valor: "Paciencia" },
    violeta: { nombre: "Maru",  forma: "●", habilidad: "Lectura de mapas estelares", valor: "Valentía" } },
  { id: "comunicaciones", icono: "📡", anillo: "Comunicaciones", cargo: "Comunicaciones", tarea: "Mantiene abiertas las señales interplanetarias.",
    dorado:  { nombre: "Sorel", forma: "■", habilidad: "Diseño de señales", valor: "Escucha" },
    violeta: { nombre: "Tavi",  forma: "◆", habilidad: "Reparación de antenas", valor: "Honestidad" } },
  { id: "energia", icono: "⚡", anillo: "Energía", cargo: "Calibración de núcleos", tarea: "Cuida que la energía gire en equilibrio.",
    dorado:  { nombre: "Quiro", forma: "★", habilidad: "Medición de energía", valor: "Responsabilidad" },
    violeta: { nombre: "Nadi",  forma: "▲", habilidad: "Programación de sensores", valor: "Constancia" } },
  { id: "formacion", icono: "🎓", anillo: "Formación", cargo: "Formación técnica", tarea: "Enseña en la academia orbital.",
    dorado:  { nombre: "Elo",   forma: "●", habilidad: "Enseñar con ejemplos", valor: "Empatía" },
    violeta: { nombre: "Vann",  forma: "■", habilidad: "Explicar con dibujos", valor: "Curiosidad" } },
  { id: "voceria", icono: "📢", anillo: "Vocería", cargo: "Vocería del Consejo", tarea: "Lleva la voz del Consejo a todo Sigma-9.",
    dorado:  { nombre: "Pim",   forma: "◆", habilidad: "Hablar en público", valor: "Respeto" },
    violeta: { nombre: "Oru",   forma: "★", habilidad: "Negociación", valor: "Justicia" } },
  { id: "cartografia", icono: "🗺️", anillo: "Cartografía", cargo: "Cartografía estelar", tarea: "Dibuja los mapas de las constelaciones.",
    dorado:  { nombre: "Zeli",  forma: "▲", habilidad: "Dibujo técnico", valor: "Creatividad" },
    violeta: { nombre: "Tano",  forma: "●", habilidad: "Geometría", valor: "Precisión" } },
  { id: "recursos", icono: "⚖️", anillo: "Recursos", cargo: "Reparto de recursos", tarea: "Decide cómo se reparten los recursos del sistema.",
    dorado:  { nombre: "Rani",  forma: "■", habilidad: "Análisis de datos", valor: "Solidaridad" },
    violeta: { nombre: "Ido",   forma: "◆", habilidad: "Organización de turnos", valor: "Equidad" } },
  { id: "mantenimiento", icono: "🔧", anillo: "Mantenimiento", cargo: "Mantenimiento de anillos", tarea: "Repara los anillos orbitales.",
    dorado:  { nombre: "Lis",   forma: "★", habilidad: "Soldadura de piezas", valor: "Perseverancia" },
    violeta: { nombre: "Kemi",  forma: "▲", habilidad: "Diagnóstico de fallas", valor: "Cooperación" } }
];
// Cuántas parejas hay según el nivel que dieron las misiones Raven (propuesta).
const SIGMA_PAREJAS_POR_NIVEL = { apoyo: 4, normal: 5, reto: 6 }; // versión corta

// =====================================================================
// VITALIA-7 · Reto final: «El caso de la onda silenciosa»
// La sopa y el tablero se comprueban con prueba-vitalia.html (doble clic).
// =====================================================================
const VITALIA = {
  // ---------- Fase 1 · Sopa de pistas (7 filas × 11 columnas) ----------
  // Las palabras van hacia la derecha, hacia abajo o en diagonal.
  // Las letras que sobran, fila por fila y de izquierda a derecha, dicen REPETIDORDESEÑAL.
  sopa: [
    "REEQUIDADPE",
    "QDIVERSIDAD",
    "UTALIXTIDOD",
    "ERXDUESEÑAO",
    "NEUTRALIZAR",
    "VMURRACCESO",
    "LREUTILIZAR"
  ],
  // Palabras clave (sí se muestran en la lista): cada una abre la pista de su planeta.
  palabrasClave: [
    { palabra: "REUTILIZAR",  planeta: "cynibe" },
    { palabra: "NEUTRALIZAR", planeta: "albuca" },
    { palabra: "DIVERSIDAD",  planeta: "astralis-0" },
    { palabra: "ACCESO",      planeta: "aethel-mind" },
    { palabra: "EQUIDAD",     planeta: "sigma-9" }
  ],
  objeto: "REPETIDORDESEÑAL",
  objetoNombre: "Repetidor de señal",

  // ---------- Personas del caso ----------
  // "sopa" es como aparece el nombre en la sopa (sin tilde). "inicial" va en la ficha del tablero.
  personas: [
    { id: "lua",   nombre: "Lúa",   sopa: "LUA",   inicial: "L", rol: "Cuidadora del santuario, la primera en enfermar" },
    { id: "vex",   nombre: "Vex",   sopa: "VEX",   inicial: "V", rol: "Vendedor de baterías de los sectores industriales" },
    { id: "talix", nombre: "Tálix", sopa: "TALIX", inicial: "T", rol: "Técnica de antenas" },
    { id: "murra", nombre: "Murra", sopa: "MURRA", inicial: "M", rol: "Recolectora de esporas" },
    { id: "doro",  nombre: "Doro",  sopa: "DORO",  inicial: "D", rol: "Mensajero" },
    { id: "quen",  nombre: "Quen",  sopa: "QUEN",  inicial: "Q", rol: "Aprendiz del laboratorio" }
  ],
  // Nombres señuelo (propuesta): están en la lista de posibles visitantes, pero NO en la sopa.
  senuelos: [
    { nombre: "Nilo", sopa: "NILO" },
    { nombre: "Fena", sopa: "FENA" },
    { nombre: "Orsi", sopa: "ORSI" },
    { nombre: "Bael", sopa: "BAEL" }
  ],

  // ---------- Fase 2 · Mapa del santuario (6 × 6) ----------
  // Filas 1–6 de arriba abajo, columnas 1–6 de izquierda a derecha. Cada letra es una zona.
  zonasMapa: [
    "BBBLLL",
    "BBBLLL",
    "BBRTTT",
    "RRRTTT",
    "JJRIII",
    "JJRIII"
  ],
  zonas: {
    B: { nombre: "Bosque medicinal",  icono: "🌳", color: "#cfe8c4" },
    L: { nombre: "Laboratorio",       icono: "🧪", color: "#d8e6f7" },
    R: { nombre: "Río de savia",      icono: "💧", color: "#bfe6e0" },
    T: { nombre: "Torre de antenas",  icono: "🗼", color: "#e3dcf5" },
    J: { nombre: "Jardín de flores",  icono: "🌼", color: "#fbe3ef" },
    I: { nombre: "Invernadero",       icono: "🌱", color: "#f7ebcf" }
  },
  // Objetos: nadie puede estar en su casilla, salvo en el puente.
  objetos: [
    { f: 1, c: 1, nombre: "Árbol medicinal", icono: "🌲" },
    { f: 2, c: 3, nombre: "Árbol medicinal", icono: "🌲" },
    { f: 1, c: 5, nombre: "Mesa de análisis", icono: "🔬" },
    { f: 2, c: 6, nombre: "Estante", icono: "📚" },
    { f: 3, c: 1, nombre: "Hongos rojos", icono: "🍄" },
    { f: 3, c: 5, nombre: "Antena", icono: "📡" },
    { f: 4, c: 6, nombre: "Antena", icono: "📡" },
    { f: 4, c: 2, nombre: "Puente", icono: "🌉", sePisa: true },
    { f: 5, c: 3, nombre: "Fuente de savia", icono: "⛲" },
    { f: 5, c: 5, nombre: "Macetero", icono: "🪴" },
    { f: 6, c: 1, nombre: "Flor amarilla", icono: "🌻" }
  ],
  // Las cinco tarjetas de pista (se abren con las palabras clave de la Fase 1).
  pistas: {
    "aethel-mind": "Las esporas que llevaba Murra solo sobreviven con humedad constante, así que estaba junto a la fuente de savia.",
    "sigma-9": "La fila de Tálix es el triple de la fila de Lúa.",
    "cynibe": "El registro de la red dice: SI Quen estaba en el laboratorio, ENTONCES Lúa estaba en la columna 6; SI NO, Lúa estaba en la columna 1.",
    "astralis-0": "Vex tenía en la ropa polen del color complementario del morado, así que estaba junto a la flor amarilla.",
    "albuca": "La única estructura que cruza el río es el puente, y las huellas de Doro terminan en él: Doro estaba sobre el puente."
  },
  ordenPistas: ["aethel-mind", "sigma-9", "cynibe", "astralis-0", "albuca"],
  // Solución (NO se muestra al jugador). Comprobada en prueba-vitalia.html: es la única.
  solucion: { lua: [1, 6], quen: [2, 5], talix: [3, 4], doro: [4, 2], vex: [5, 1], murra: [6, 3] },
  portador: "quen",
  ayudaApoyo: { persona: "murra", f: 6, c: 3 },

  // ---------- Fase 3 · Plan de cura ----------
  // Orden correcto de las recompensas. "error" explica por qué falla si ese paso no va ahí (propuesta).
  plan: [
    { planeta: "aethel-mind", paso: "Analizar la onda",
      error: "Sin analizar primero la onda, no sabemos qué apagar ni cómo curar. El primer paso es entenderla." },
    { planeta: "cynibe", paso: "Apagar y recalibrar la fuente",
      error: "El repetidor sigue encendido y la onda vuelve a enfermar a todos. Antes de limpiar o curar, hay que apagar y recalibrar la fuente." },
    { planeta: "albuca", paso: "Limpiar el aire",
      error: "El aire todavía guarda restos de la onda. Hay que limpiarlo antes de devolverles la energía a los habitantes." },
    { planeta: "astralis-0", paso: "Devolver la energía a los habitantes",
      error: "Los habitantes siguen agotados. Primero recuperan su energía y después se reparten los turnos de cuidado." },
    { planeta: "sigma-9", paso: "Repartir entre todos los turnos de cuidado y prevención", error: "" }
  ],

  // ---------- Zánarah, guía de Vitalia-7 (diálogos: propuesta para revisar) ----------
  zanarah: {
    avatar: "imagenes/personajes/avatar-zanarah.jpg",
    kit: "imagenes/personajes/zanarah-kit.png",
    ficha: "imagenes/personajes/zanarah.png",
    bienvenida: "Bienvenidos al santuario. Soy Zánarah, la sanadora bio-resonante de Vitalia-7.",
    equipo: "Nadie puede resolver esto solo: cada área de la tripulación guarda una pista, y sus palabras clave la abren.",
    fase1: "Busca las cinco palabras clave: cada una abre una pista. También se esconden los nombres de quienes estuvieron aquí ese día. ¡Descúbrelos!",
    sobrantes: "Las letras que sobran, leídas fila por fila, nombran el objeto que emite la onda.",
    fase2: "Ubica a las seis personas con las reglas y las pistas. Así sabremos quién estuvo a solas con Lúa.",
    apoyo: "Te ayudo con una persona: Murra estaba en la casilla (6, 3), en el río de savia.",
    portador: "Así es. Quen no quiso hacer daño: instaló un repetidor de señal para mejorar la conexión del laboratorio, sin medir su efecto en la salud.",
    rastreo: "Esto se parece al rastreo de contactos en salud pública: saber quién estuvo con quién para hallar el origen de un brote.",
    fase3: "Ahora ordena las cinco recompensas en un plan de cura. ¿Qué va primero?",
    sintomas: "Los síntomas regresan…",
    mensaje: [
      "Quen no actuó con mala intención: instaló un aparato para mejorar algo, sin medir su efecto en la salud.",
      "La salud se cuida entre todos, con prevención y no solo con cura.",
      "La ciencia, la tecnología, la ingeniería, las artes y las matemáticas sirven para cuidar la vida."
    ]
  }
};

// =====================================================================
// CIERRE DE LA BITÁCORA (misiones 26 y 27, pregunta abierta, final y ficha)
// =====================================================================
const CIERRE = {
  // Misión 26 (Valores): se ordenan de la más importante (1) a la menos importante (4).
  // "etiqueta" no se muestra en la misión; sí aparece en la ficha.
  textoMision26: "El Consejo del Poliema te pregunta qué es lo que más te importa de tu futuro. Ordena estas cuatro opciones de la más importante (1) a la menos importante (4):",
  valores: [
    { letra: "A", texto: "Dejar una huella por la que se me recuerde.", etiqueta: "Trascendencia / Legado" },
    { letra: "B", texto: "Ayudar a mejorar la vida de las personas que me rodean.", etiqueta: "Altruismo / Impacto cercano" },
    { letra: "C", texto: "Expresar mi creatividad e inventar cosas nuevas.", etiqueta: "Expresión creativa" },
    { letra: "D", texto: "Tener estabilidad y asegurar mi futuro económico.", etiqueta: "Seguridad financiera" }
  ],
  // Misión 27 (Motivación)
  textoMision27: "¿En cuál planeta se te pasó el tiempo sin darte cuenta y seguiste pensando en la misión incluso después de terminarla?",
  planetas27: [
    { letra: "A", planeta: "cynibe",      area: "tecnologia",  texto: "Cynibe (Tecnología)." },
    { letra: "B", planeta: "albuca",      area: "ingenieria",  texto: "Albuca (Ingeniería)." },
    { letra: "C", planeta: "astralis-0",  area: "artes",       texto: "Astralis-0 (Artes)." },
    { letra: "D", planeta: "aethel-mind", area: "ciencia",     texto: "Aethel-Mind (Ciencia)." },
    { letra: "E", planeta: "sigma-9",     area: "matematicas", texto: "Sigma-9 (Matemáticas)." },
    { letra: "F", planeta: "vitalia-7",   area: null,          texto: "Vitalia-7 (reto final: salud y trabajo en equipo)." }
  ],
  preguntaAbierta: "Pensando en tu personaje y en el planeta que elegiste, ¿dedicarte a esa área te acerca o te aleja de la persona que quieres ser?",

  // Final de cada personaje según su decisión clave. "arco" sale del documento;
  // los textos de "crecimiento" y "camino" son propuesta para revisar.
  finales: {
    lirat: {
      arco: "De guardar el conocimiento a compartirlo y enseñar.",
      crecimiento: "Lirat compartió sus notas incompletas y los habitantes de Aethel-Mind la ayudaron a reconstruir la biblioteca. Descubrió que una idea compartida a tiempo crece más que una guardada hasta ser perfecta. Ahora enseña lo que sabe, aunque todavía tenga preguntas.",
      camino: "Lirat terminó sola su investigación antes de mostrarla. La biblioteca se reconstruyó, pero ella notó cuánto tiempo pasó sin que nadie pudiera usar lo que sabía. Ya sabe qué le falta aprender: compartir antes de tenerlo todo perfecto."
    },
    onwrell: {
      arco: "De decidir solo a decidir en equipo.",
      crecimiento: "Onwrell abrió el mando a la rotación y aceptó la propuesta de Izanami aunque no pudiera calcularla. Funcionó mejor de lo que esperaba. Descubrió que hay respuestas que no caben en un número y que decidir en equipo también es una forma de precisión.",
      camino: "Onwrell conservó el mando hasta tener pruebas. La rotación llegó, pero más tarde. Ahora reconoce que su calma es una fortaleza y sabe qué le falta aprender: confiar en ideas que no puede medir."
    },
    norbertus: {
      arco: "De «más tecnología» a «tecnología solo para lo necesario y al servicio de las personas».",
      crecimiento: "Norbertus apagó los centros de datos que sobraban, aunque Cynibe perdiera velocidad, y el planeta empezó a respirar. Aprendió que la mejor tecnología es la que hace solo lo necesario y está al servicio de las personas.",
      camino: "Norbertus mantuvo los centros de datos y dejó la solución técnica para más adelante. En Vitalia-7 vio lo que cuesta un aparato que nadie mide. Ya sabe qué le falta aprender: preguntar cuánto gasta una solución y a quién afecta antes de construirla."
    },
    izanami: {
      arco: "De dudar de su valor a reconocer que la creatividad y la diversidad también resuelven problemas.",
      crecimiento: "Izanami defendió su plan de siembra aunque no tuviera números, y Astralis-0 recuperó sus colores. Ya no siente que está en la misión «para decorar»: la creatividad y la diversidad también resuelven problemas.",
      camino: "Izanami adaptó su plan a lo que calculaban los demás. Los campos mejoraron, pero sintió que faltaba algo suyo. Ya sabe qué le falta aprender: confiar en el valor de su mirada, aunque no venga con números."
    },
    ruskia: {
      arco: "De construir muros a construir puentes.",
      crecimiento: "Ruskia le pidió ayuda a la tripulación y juntos reconstruyeron Albuca más rápido de lo que ella habría podido sola. Aprendió a construir puentes en lugar de muros.",
      camino: "Ruskia reparó sola la zona más dañada. Lo logró, pero terminó agotada. Ahora reconoce que proteger a todos no significa hacerlo todo sola, y sabe qué le falta aprender: pedir ayuda antes de que algo se rompa."
    }
  },

  // Carreras de ejemplo y lugar de visita (sección 7 del documento; Matemáticas: propuesta).
  carreras: {
    ciencia:     { carreras: "Biología, química, física, ciencias ambientales", lugar: "Laboratorio" },
    matematicas: { carreras: "Matemáticas, estadística, actuaría, economía", lugar: "Oficina de análisis de datos o de estadística" },
    tecnologia:  { carreras: "Ingeniería de sistemas, desarrollo de software, ciberseguridad, ciencia de datos", lugar: "Empresa de software" },
    artes:       { carreras: "Diseño gráfico, artes plásticas, animación, música", lugar: "Estudio de diseño" },
    ingenieria:  { carreras: "Ingeniería civil, mecánica, industrial, ambiental", lugar: "Obra" },
    salud:       { carreras: "Medicina, enfermería, psicología, fisioterapia", lugar: "Hospital" }
  },

  // Tres actividades para explorar el área fuera del juego (propuesta para revisar).
  actividades: {
    ciencia: [
      "Curso o taller: un club de ciencias o un taller de laboratorio de química o biología.",
      "Visita: un laboratorio de una universidad, un hospital o una empresa.",
      "Proyecto propio: un experimento con registro de datos, como germinar semillas en distintas condiciones."
    ],
    matematicas: [
      "Curso o taller: un curso corto de estadística o un club de olimpiadas matemáticas.",
      "Visita: una oficina de análisis de datos o de estadística.",
      "Proyecto propio: una encuesta en tu colegio y una gráfica que explique sus resultados."
    ],
    tecnologia: [
      "Curso o taller: un taller de programación, de páginas web o de robótica.",
      "Visita: una empresa de software.",
      "Proyecto propio: un programa o una página sencilla que resuelva un problema de tu casa o de tu colegio."
    ],
    artes: [
      "Curso o taller: un taller de ilustración, fotografía, animación o música.",
      "Visita: un estudio de diseño.",
      "Proyecto propio: un cómic, un cartel o un video corto sobre un tema que te importe."
    ],
    ingenieria: [
      "Curso o taller: un taller de robótica, de maquetas o de construcción sostenible.",
      "Visita: una obra, con acompañamiento y equipo de seguridad.",
      "Proyecto propio: una maqueta o un prototipo con materiales reciclados que resuelva algo concreto."
    ]
  },
  avisoActividades: "Si alguna de estas actividades no te entusiasma, también es un aprendizaje: te ayuda a descartar opciones. No es un fracaso.",
  avisoFicha: "Esta ficha es un punto de partida para explorar, no una conclusión sobre tu futuro."
};

// =====================================================================
// AETHEL-MIND · Biblioteca viva (propuesta para revisar)
// Cada libro-memoria tiene un tema y un nivel. Cada estantería completa recupera un fragmento.
// =====================================================================
const BIBLIOTECA_NIVELES = ["Básico", "Intermedio", "Avanzado"];
const BIBLIOTECA_TEMAS = [
  { id: "ciencias", nombre: "Ciencias naturales", simbolo: "🧪",
    fragmento: "Los habitantes vuelven a reconocer las plantas medicinales que usaban sus abuelos.",
    libros: [
      { titulo: "Las partes de una planta", resumen: "Raíz, tallo, hojas y flor." },
      { titulo: "La fotosíntesis paso a paso", resumen: "Cómo las plantas convierten la luz en alimento." },
      { titulo: "Genética y ADN", resumen: "Cómo se heredan los rasgos dentro de las células." }
    ] },
  { id: "matematicas", nombre: "Matemáticas", simbolo: "📐",
    fragmento: "Las escuelas lejanas recuperan las tablas para medir sus cosechas y repartir el agua.",
    libros: [
      { titulo: "Sumas y restas del espacio", resumen: "Contar estrellas, lunas y planetas." },
      { titulo: "Fracciones y porcentajes", resumen: "Repartir raciones en partes iguales." },
      { titulo: "Cálculo de trayectorias", resumen: "Ecuaciones para predecir órbitas." }
    ] },
  { id: "tecnologia", nombre: "Tecnología", simbolo: "💻",
    fragmento: "Las terminales antiguas vuelven a encender y cualquiera puede consultar los registros.",
    libros: [
      { titulo: "¿Qué es un computador?", resumen: "Sus partes y para qué sirve cada una." },
      { titulo: "Mi primer programa", resumen: "Instrucciones, condiciones y repeticiones." },
      { titulo: "Ciberseguridad y cifrado", resumen: "Cómo proteger una red contra ataques." }
    ] },
  { id: "artes", nombre: "Artes", simbolo: "🎨",
    fragmento: "Reaparecen los murales y las canciones que contaban la historia del planeta.",
    libros: [
      { titulo: "Los colores primarios", resumen: "Mezclar rojo, amarillo y azul." },
      { titulo: "Cómo contar una historia", resumen: "Inicio, nudo y desenlace." },
      { titulo: "Animación cuadro por cuadro", resumen: "Dar movimiento a dibujos en secuencia." }
    ] },
  { id: "ingenieria", nombre: "Ingeniería", simbolo: "⚙️",
    fragmento: "Los planos de los puentes y acueductos vuelven a estar al alcance de todos.",
    libros: [
      { titulo: "Palancas y poleas", resumen: "Máquinas simples para levantar peso." },
      { titulo: "Construir un puente", resumen: "Fuerzas, apoyos y materiales." },
      { titulo: "Estructuras sostenibles", resumen: "Edificios que ahorran energía y materiales." }
    ] }
];

// =====================================================================
// CYNIBE · Búsqueda de lo que sobra (propuesta para revisar)
// "sobran": objetos de la lista, con su caneca correcta y el porqué.
// "seUsan": objetos que sí se necesitan (no se recogen).
// =====================================================================
const CYNIBE_CANECAS = [
  { id: "reutilizar", nombre: "Reutilizar", icono: "🔁", ayuda: "Sirve tal como está para otra cosa" },
  { id: "reparar",    nombre: "Reparar",    icono: "🔧", ayuda: "Con un arreglo vuelve a servir" },
  { id: "reciclar",   nombre: "Reciclar",   icono: "♻️", ayuda: "Su material se transforma en algo nuevo" },
  { id: "desechar",   nombre: "Desechar",   icono: "🗑️", ayuda: "Ya no tiene ningún uso posible" }
];
const CYNIBE_SALAS = [
  { nombre: "Bodega de androides", icono: "🏭", piso: "#3d3566" },
  { nombre: "Taller de reparación", icono: "🛠️", piso: "#43384f" },
  { nombre: "Centro de datos apagado", icono: "🖥️", piso: "#2f3b5c" },
  { nombre: "Depósito de carga", icono: "🚚", piso: "#3b3a52" }
];
const CYNIBE_SOBRAN = [
  { nombre: "Cajas de carga vacías", icono: "📦", caneca: "reutilizar", porque: "Están en buen estado: sirven para guardar otras cosas." },
  { nombre: "Cables en buen estado", icono: "🔌", caneca: "reutilizar", porque: "Funcionan: se pueden usar en otra máquina." },
  { nombre: "Tornillos sueltos", icono: "🔩", caneca: "reutilizar", porque: "Sirven tal como están para otra reparación." },
  { nombre: "Monitor que funciona", icono: "🖥️", caneca: "reutilizar", porque: "Funciona: puede servir en otra sala que lo necesite." },
  { nombre: "Androide con el brazo flojo", icono: "🤖", caneca: "reparar", porque: "Solo hay que ajustar una pieza para que vuelva a trabajar." },
  { nombre: "Linterna sin bombillo", icono: "🔦", caneca: "reparar", porque: "Con un bombillo nuevo vuelve a alumbrar." },
  { nombre: "Reloj detenido", icono: "⏰", caneca: "reparar", porque: "Con una pila nueva vuelve a funcionar." },
  { nombre: "Teclado con una tecla suelta", icono: "⌨️", caneca: "reparar", porque: "Pegar la tecla es mucho más fácil que fabricar otro teclado." },
  { nombre: "Latas de aluminio", icono: "🥫", caneca: "reciclar", porque: "El aluminio se funde y se vuelve a usar como material." },
  { nombre: "Papel de impresiones viejas", icono: "📄", caneca: "reciclar", porque: "El papel se recicla para fabricar papel nuevo." },
  { nombre: "Botellas de plástico", icono: "🧴", caneca: "reciclar", porque: "El plástico se clasifica y se transforma en material nuevo." },
  { nombre: "Pilas gastadas", icono: "🔋", caneca: "reciclar", porque: "Tienen metales tóxicos: van a un punto especial de reciclaje, nunca a la basura común." },
  { nombre: "Módem quemado sin arreglo", icono: "📟", caneca: "reciclar", porque: "Ya no tiene arreglo, pero sus metales se pueden recuperar." },
  { nombre: "Guantes sucios de grasa", icono: "🧤", caneca: "desechar", porque: "Están contaminados y no se pueden reciclar." },
  { nombre: "Trapos con aceite", icono: "🧻", caneca: "desechar", porque: "El aceite los contamina: van a residuos que no se aprovechan, con cuidado." },
  { nombre: "Polvo de los filtros", icono: "🌫️", caneca: "desechar", porque: "No tiene ningún otro uso." },
  { nombre: "Envolturas metalizadas sucias", icono: "🍬", caneca: "desechar", porque: "Mezclan plástico y metal y están sucias: no se pueden reciclar." }
];
const CYNIBE_SE_USAN = [
  { nombre: "Extintor", icono: "🧯", porque: "Es para emergencias: tiene que quedarse." },
  { nombre: "Escoba del taller", icono: "🧹", porque: "Se usa todos los días para limpiar." },
  { nombre: "Caja de herramientas", icono: "🧰", porque: "Los androides la usan en cada reparación." },
  { nombre: "Botiquín", icono: "🩹", porque: "Sirve para los primeros auxilios." },
  { nombre: "Lámpara de trabajo", icono: "💡", porque: "Alumbra el puesto de trabajo." },
  { nombre: "Servidor de la barrera", icono: "🛡️", porque: "Protege a Cynibe de los ciberataques: ese sí se necesita." },
  { nombre: "Planta del taller", icono: "🌵", porque: "Ayuda a limpiar el aire." },
  { nombre: "Panel solar", icono: "☀️", porque: "Da energía limpia a la sala." }
];

// =====================================================================
// ALBUCA · Laboratorio de mezclas (recetas: propuesta para revisar)
// Las cantidades están en "partes". El juego elige 3 pedidos al azar (versión corta).
// =====================================================================
const ALBUCA_COMPONENTES = [
  { id: "base",   nombre: "Base neutralizante (cal)",        corto: "Base",             icono: "🧂", color: "#8fd3ff" },
  { id: "filtro", nombre: "Filtro mineral (arcilla y zeolita)", corto: "Filtro mineral", icono: "⛰️", color: "#c58f5a" },
  { id: "micro",  nombre: "Microorganismos que limpian el suelo", corto: "Microorganismos", icono: "🦠", color: "#7cc95a" }
];
const ALBUCA_PEDIDOS = [
  { zona: "Bosque de lianas", problema: "Lluvia ácida de pH 4", receta: { base: 3 },
    porque: "La lluvia es muy ácida (pH 4). Una base como la cal sube el pH y lo acerca a 7, que es neutro." },
  { zona: "Lago de los nenúfares", problema: "Agua ácida de pH 5", receta: { base: 2 },
    porque: "El pH 5 es menos ácido que el pH 4, así que necesita menos base." },
  { zona: "Valle de las raíces", problema: "Suelo con metales pesados", receta: { filtro: 3, micro: 1 },
    porque: "Los minerales como la arcilla y la zeolita atrapan los metales; los microorganismos ayudan a que el suelo se recupere." },
  { zona: "Sendero del rey babosa", problema: "Tierra manchada con aceite", receta: { micro: 3, filtro: 1 },
    porque: "Algunas bacterias se alimentan del aceite y lo descomponen; el filtro retiene lo que queda." },
  { zona: "Pantano gris", problema: "Charco ácido con metales pesados", receta: { base: 2, filtro: 2 },
    porque: "Hay que neutralizar la acidez con la base y atrapar los metales con el filtro." },
  { zona: "Pradera dormida", problema: "Suelo cansado y un poco ácido", receta: { micro: 2, base: 1 },
    porque: "Los microorganismos devuelven la vida al suelo y un poco de base corrige su acidez leve." }
];

// =====================================================================
// ASTRALIS-0 · Cultivo Cromático y Equilibrio Nutricional (propuesta para revisar)
// Cada cultivo tiene nombre, símbolo y color (nunca solo color).
// =====================================================================
const ASTRALIS_CULTIVOS = [
  { id: "cereal",   nombre: "Maíz ancestral",    icono: "🌽", grupo: "Cereales",  aporta: "energía",            color: "#f2c94c", agua: 1 },
  { id: "legumbre", nombre: "Maní de colina",    icono: "🥜", grupo: "Legumbres", aporta: "proteína; además devuelve nutrientes al suelo", color: "#c08a5a", agua: 1 },
  { id: "hoja",     nombre: "Acelga arcoíris",   icono: "🥬", grupo: "Hojas verdes", aporta: "fibra y minerales", color: "#7cc95a", agua: 1 },
  { id: "raiz",     nombre: "Zanahoria solar",   icono: "🥕", grupo: "Raíces",    aporta: "vitamina A",         color: "#f39c4a", agua: 1 },
  { id: "fruto",    nombre: "Tomate rubí",       icono: "🍅", grupo: "Frutos",    aporta: "vitamina C",         color: "#e2477f", agua: 2 }
];
const ASTRALIS_SUELO = ["Agotado", "Cansado", "Bueno", "Fértil"];

// =====================================================================
// ESCENAS EN LA POLINAVE (propuesta para revisar)
// Después de cada uno de los 4 primeros planetas salvados, el personaje del jugador
// conversa con un compañero con quien tiene una relación (alianza o roce).
// Cada respuesta está ligada a un tipo de Holland. Se registra, pero NO cambia el personaje.
// =====================================================================
const HOLLAND = {
  realista:     { nombre: "Realista",     texto: "Te gusta resolver con las manos y con herramientas." },
  investigador: { nombre: "Investigador", texto: "Te gusta investigar y entender por qué pasan las cosas." },
  artista:      { nombre: "Artista",      texto: "Te gusta crear e imaginar soluciones nuevas." },
  social:       { nombre: "Social",       texto: "Te gusta ayudar, escuchar y trabajar con otras personas." },
  emprendedor:  { nombre: "Emprendedor",  texto: "Te gusta organizar, decidir y liderar." },
  detallista:   { nombre: "Detallista",   texto: "Te gusta el orden, los datos y seguir procesos claros." }
};
const PAREJAS = [
  { id: "lirat-onwrell",     personajes: ["lirat", "onwrell"],     relacion: "Alianza", aprenden: "a pasar del análisis a la acción" },
  { id: "lirat-ruskia",      personajes: ["lirat", "ruskia"],      relacion: "Roce",    aprenden: "que pensar y hacer se necesitan" },
  { id: "onwrell-izanami",   personajes: ["onwrell", "izanami"],   relacion: "Roce",    aprenden: "que hay respuestas que no caben en un número" },
  { id: "norbertus-izanami", personajes: ["norbertus", "izanami"], relacion: "Roce",    aprenden: "que la tecnología sirve a las personas" },
  { id: "norbertus-ruskia",  personajes: ["norbertus", "ruskia"],  relacion: "Alianza", aprenden: "a pedir ayuda antes de que algo se rompa" }
];
// Dos escenas por pareja. "dice" guarda lo que dice cada integrante de la pareja.
const ESCENAS = [
  { id: "lo-1", pareja: "lirat-onwrell", sala: "Biblioteca",
    situacion: "Lirat y Onwrell llevan horas revisando los datos del último planeta. Las pantallas están llenas de tablas.",
    dice: { lirat: "Necesito una muestra más antes de concluir algo.", onwrell: "Mis cálculos dicen que ya tenemos suficiente información… pero nadie ha hecho nada con ella." },
    pregunta: "Los datos ya están listos. ¿Qué propones?",
    opciones: {
      realista: "Bajemos al taller y probemos una solución con nuestras manos.",
      investigador: "Revisemos los datos una vez más para estar seguros.",
      artista: "Hagamos un mapa visual que muestre lo que descubrimos.",
      social: "Contémosle a la tripulación lo que encontramos y escuchemos qué opinan.",
      emprendedor: "Armemos un plan con tareas y yo me encargo de que se cumpla.",
      detallista: "Ordenemos los resultados en una tabla clara para la bitácora."
    } },
  { id: "lo-2", pareja: "lirat-onwrell", sala: "Puente de mando",
    situacion: "¡Alarma! Un asteroide se acerca. Lirat y Onwrell quieren calcularlo todo antes de mover la nave.",
    dice: { onwrell: "Necesito tres minutos más para el cálculo perfecto.", lirat: "Y yo quiero analizar de qué está hecho el asteroide…" },
    pregunta: "El asteroide sigue acercándose. ¿Qué haces?",
    opciones: {
      realista: "Tomo los controles y alejo la nave con una maniobra segura.",
      investigador: "Hago un cálculo rápido y aproximado: basta para decidir ahora.",
      artista: "Imagino una ruta distinta por detrás de la luna cercana.",
      social: "Calmo a la tripulación y explico lo que está pasando.",
      emprendedor: "Doy la orden: nos movemos ya y analizamos después.",
      detallista: "Sigo el protocolo de emergencia paso a paso."
    } },
  { id: "lr-1", pareja: "lirat-ruskia", sala: "Taller",
    situacion: "Hay una fuga en el taller. Ruskia ya tiene la llave en la mano; Lirat quiere saber primero qué es el líquido.",
    dice: { ruskia: "Menos charla. Pásame la llave.", lirat: "¿Y si no es agua? Necesito analizarlo antes de tocarlo." },
    pregunta: "La fuga continúa. ¿Qué haces?",
    opciones: {
      realista: "Cierro la válvula principal para detener la fuga ya.",
      investigador: "Tomo una muestra rápida para saber qué es el líquido.",
      artista: "Invento una forma de desviar el líquido mientras decidimos.",
      social: "Propongo escucharnos primero: cada idea en un minuto, sin pelear.",
      emprendedor: "Decido: alguien analiza y alguien repara, al mismo tiempo.",
      detallista: "Busco en el manual de la nave el procedimiento para fugas."
    } },
  { id: "lr-2", pareja: "lirat-ruskia", sala: "Biojardín",
    situacion: "Una planta del biojardín se marchita. Ruskia quiere cambiarla de maceta ya; Lirat quiere estudiar sus hojas.",
    dice: { ruskia: "Si la dejamos así, se muere hoy.", lirat: "Si la movemos sin saber qué tiene, podemos empeorarla." },
    pregunta: "¿Qué haces con la planta?",
    opciones: {
      realista: "Preparo una maceta nueva con tierra limpia, por si hay que moverla.",
      investigador: "Miro las hojas con lupa para encontrar la causa.",
      artista: "Diseño un rincón del jardín con mejor luz para ella.",
      social: "Propongo trabajar en equipo: una persona analiza y otra prepara.",
      emprendedor: "Asumo la operación y pongo un tiempo límite para decidir.",
      detallista: "Registro los cuidados de la planta en una tabla diaria."
    } },
  { id: "oi-1", pareja: "onwrell-izanami", sala: "Puente de mando",
    situacion: "Hay que elegir la ruta al siguiente planeta. Onwrell muestra probabilidades; Izanami señala una nebulosa de colores.",
    dice: { onwrell: "La ruta directa tiene 82 % de éxito. No hay nada más que discutir.", izanami: "La ruta por la nebulosa se siente correcta… no sé explicarlo con números." },
    pregunta: "La tripulación espera una decisión. ¿Qué dices?",
    opciones: {
      realista: "Revisemos motores y combustible: eso dirá qué ruta aguantamos.",
      investigador: "Busquemos más información sobre la nebulosa antes de descartarla.",
      artista: "Escuchemos la idea de la nebulosa: la intuición ve cosas que los números no.",
      social: "Preguntemos a toda la tripulación cómo se siente con cada ruta.",
      emprendedor: "Votemos ahora y avancemos con la ruta que gane.",
      detallista: "Comparemos las dos rutas en una lista de ventajas y riesgos."
    } },
  { id: "oi-2", pareja: "onwrell-izanami", sala: "Biblioteca",
    situacion: "Izanami pintó un mural en la biblioteca para animar a la tripulación. Onwrell dice que ocupa el lugar de un estante.",
    dice: { onwrell: "El mural no tiene una función medible.", izanami: "Desde que está ahí, todos pasan más tiempo leyendo." },
    pregunta: "¿Qué opinas del mural?",
    opciones: {
      realista: "Movamos el estante a otra pared: hay espacio para los dos.",
      investigador: "Comprobemos si es verdad que ahora se lee más.",
      artista: "El mural se queda: la belleza también hace que un lugar funcione.",
      social: "Preguntemos a quienes usan la biblioteca qué sienten con el mural.",
      emprendedor: "Usemos el mural para anunciar las actividades de la nave.",
      detallista: "Hagamos un plano del espacio para ubicar todo con orden."
    } },
  { id: "ni-1", pareja: "norbertus-izanami", sala: "Comedor",
    situacion: "Norbertus instaló un robot que sirve la comida en silencio. Izanami extraña conversar mientras comen.",
    dice: { norbertus: "Problema detectado: comer juntos tomaba 40 minutos. Solución: automatizar.", izanami: "Pero la comida era el único momento en que nos reíamos juntos." },
    pregunta: "¿Qué propones para el comedor?",
    opciones: {
      realista: "Ajustemos el robot para que solo ayude a cocinar, y servimos nosotros.",
      investigador: "Midamos si el robot de verdad ahorra tiempo y cómo cambia el ánimo de todos.",
      artista: "Decoremos el comedor y hagamos noches de cuentos durante la cena.",
      social: "Comamos juntos otra vez: el tiempo compartido también importa.",
      emprendedor: "Organicemos turnos: unos días con robot y otros con cena especial.",
      detallista: "Hagamos un horario fijo de comidas para que todos lleguen a tiempo."
    } },
  { id: "ni-2", pareja: "norbertus-izanami", sala: "Habitaciones",
    situacion: "Norbertus quiere poner cámaras y sensores en todas las habitaciones para cuidar a la tripulación. Izanami cree que todos necesitan un lugar privado.",
    dice: { norbertus: "Más sensores, más seguridad. Lógica simple.", izanami: "Cuidar también es respetar el espacio de cada quien." },
    pregunta: "¿Qué propones?",
    opciones: {
      realista: "Instalemos solo un botón de emergencia en cada habitación.",
      investigador: "Investiguemos qué riesgos reales hay antes de instalar algo.",
      artista: "Que cada quien decore su habitación como un lugar propio y seguro.",
      social: "Preguntemos a cada integrante qué le haría sentirse cuidado.",
      emprendedor: "Propongo una regla clara y la presento a toda la tripulación.",
      detallista: "Escribamos un reglamento sobre qué datos se guardan y quién los ve."
    } },
  { id: "nr-1", pareja: "norbertus-ruskia", sala: "Taller y servidores",
    situacion: "Norbertus y Ruskia reparan juntos un panel que echa chispas. Ninguno quiere admitir que está cansado.",
    dice: { norbertus: "Mi batería está al 12 %. Irrelevante. Sigo.", ruskia: "Yo puedo sola con lo que falta. Ustedes descansen." },
    pregunta: "¿Qué haces?",
    opciones: {
      realista: "Termino rápido la parte más peligrosa y aseguro el panel.",
      investigador: "Reviso por qué el panel echa chispas para que no vuelva a pasar.",
      artista: "Pongo música y propongo una pausa para recargar energía.",
      social: "Digo que pedir ayuda no es debilidad y llamo a alguien más.",
      emprendedor: "Reparto el trabajo y pongo un tiempo de descanso para cada uno.",
      detallista: "Anoto en el registro lo que falta por reparar para seguir mañana."
    } },
  { id: "nr-2", pareja: "norbertus-ruskia", sala: "Pasillos",
    situacion: "Una tormenta golpea la nave. Norbertus y Ruskia corren a reforzar las compuertas. Ruskia carga tres placas a la vez.",
    dice: { ruskia: "Puedo con esto. No me ayuden.", norbertus: "Cálculo: con dos personas, el refuerzo tarda la mitad." },
    pregunta: "¿Qué haces?",
    opciones: {
      realista: "Tomo una placa y atornillamos juntos, lado a lado.",
      investigador: "Reviso qué compuerta recibe más presión para reforzarla primero.",
      artista: "Propongo una forma nueva de unir las placas con lo que tenemos.",
      social: "Recuerdo que somos un equipo y llamo a los demás para ayudar.",
      emprendedor: "Organizo a toda la tripulación en grupos de refuerzo.",
      detallista: "Sigo la lista de verificación de tormentas para no olvidar nada."
    } }
];

// =====================================================================
// BITÁCORA CORTA (decisión de la autora, a pedido de su profesora)
// Se juegan 15 de las 25 misiones: en cada planeta, la de interés, la de vocación
// (en Sigma-9, la 9, que ocupa ese lugar) y el acertijo. Los números de misión no cambian,
// así la clave de puntuación (Tabla 1) y los desempates siguen iguales.
// Los textos cortos e íconos son una versión simplificada del documento oficial (para revisar).
// =====================================================================
const MISIONES_BITACORA = [1, 4, 5, 6, 9, 10, 11, 14, 15, 16, 19, 20, 21, 24, 25];

const BITACORA_CORTA = {
  1: { texto: "Aterrizas en Aethel-Mind y una tormenta electromagnética altera su atmósfera. ¿Qué haces primero?",
       opciones: [["🔬", "Tomo muestras del aire y analizo las plantas con mi microscopio."],
                  ["📏", "Calculo cómo se desvía la luz y mido la densidad del aire."],
                  ["📡", "Instalo un sensor que envía datos en tiempo real a la nave."],
                  ["🎨", "Dibujo los colores y las formas del paisaje."],
                  ["🏗️", "Armo un domo con filtro usando las piezas del módulo."]] },
  4: { texto: "En el hielo de Aethel-Mind hallas un microbio que guarda memoria genética. ¿Qué te emociona más?",
       opciones: [["🧫", "Entender cómo vive y cómo resiste el frío extremo."],
                  ["📈", "Medir cuánto crece por segundo."],
                  ["💾", "Guardar su código genético en la base de datos de la galaxia."],
                  ["🖌️", "Ilustrarlo en 3D para el atlas del Poli Space."],
                  ["❄️", "Diseñar un contenedor que lo mantenga a la temperatura justa."]] },
  5: { texto: "El biosensor muestra cómo se multiplican unas esporas. ¿Cuántas células siguen?", dibujo: "celulas",
       opciones: [["", "12 células"], ["", "10 células"], ["", "16 células"], ["", "32 células"], ["", "24 células"]] },
  6: { texto: "Los apagones de Sigma-9 desviaron la nave. ¿Cómo la devuelves a su ruta?",
       opciones: [["🧮", "Recalculo las ecuaciones de la trayectoria."],
                  ["☀️", "Estudio la radiación solar alrededor de la nueva ruta."],
                  ["💻", "Reprogramo el navegador y el GPS de la nave."],
                  ["🗺️", "Dibujo un mapa de la ruta con los puntos de interés."],
                  ["🔧", "Ajusto a mano los propulsores."]] },
  9: { texto: "Llega un mensaje cifrado desde los anillos de Sigma-9. ¿Cómo lo descifras?",
       opciones: [["🔢", "Busco patrones numéricos en sus frecuencias."],
                  ["🧪", "Averiguo si lo envió un ser vivo o un mineral."],
                  ["🖥️", "Uso un programa que prueba todas las claves posibles."],
                  ["🌈", "Convierto los datos en colores para leer sus símbolos."],
                  ["📻", "Reviso cómo vibra la antena al recibirlo."]] },
  10: { texto: "Los anillos de Sigma-9 giran así: 45°, 90°, 135°… ¿Qué ángulo sigue?", dibujo: "angulos",
        opciones: [["", "270°"], ["", "180°"], ["", "360°"], ["", "210°"], ["", "150°"]] },
  11: { texto: "Los centros de datos de Cynibe deben hablar con 6 planetas gastando menos energía. Tú propones:",
        opciones: [["🕸️", "Una red de nodos automáticos conectados entre sí."],
                   ["🌌", "Estudiar cómo viajan las ondas en el vacío."],
                   ["⏱️", "Calcular la distancia y el retraso de cada mensaje."],
                   ["📱", "Diseñar una pantalla fácil de usar para los transmisores."],
                   ["🛠️", "Fabricar a mano antenas muy resistentes."]] },
  14: { texto: "Vas a automatizar a los androides de Cynibe. ¿Cuál es tu meta?",
        opciones: [["🤖", "Que todo funcione con código, sin ayuda humana."],
                   ["🌱", "Que las plantas del invernadero crezcan a su ritmo ideal."],
                   ["📉", "Bajar el consumo de energía al mínimo posible."],
                   ["🛋️", "Que el lugar sea bonito y agradable para la tripulación."],
                   ["💪", "Que los brazos robóticos ahorren esfuerzo físico."]] },
  15: { texto: "Un androide de Cynibe sigue esta orden. Si la puerta está ABIERTA, ¿qué hace?", dibujo: "codigo",
        opciones: [["🔴", "Pone la luz de la puerta en rojo."], ["🔑", "Gira la llave 90°."], ["⛔", "Se detiene por un error."],
                   ["➡️", "Avanza."], ["💥", "Fuerza la cerradura."]] },
  16: { texto: "Hay que recordar cómo era Astralis-0 antes de perder sus cultivos. ¿Qué eliges hacer?",
        opciones: [["🎬", "Un documental con música e ilustraciones."],
                   ["📓", "Una bitácora científica de cada planta."],
                   ["📊", "Una tabla con los datos del viaje."],
                   ["🕹️", "Una simulación 3D interactiva."],
                   ["🏠", "Una maqueta a escala con piezas recuperadas."]] },
  19: { texto: "El plan de siembra de Astralis-0 se atascó. ¿Cómo buscas ideas?",
        opciones: [["✏️", "Hago bocetos y mapas de ideas."],
                   ["📚", "Busco qué dicen los estudios científicos."],
                   ["🎲", "Calculo las probabilidades de cada opción."],
                   ["⌨️", "Pruebo la idea rápido en un programa."],
                   ["🧱", "Construyo maquetas con materiales."]] },
  20: { texto: "En los campos de Astralis-0 aparecen estas figuras. ¿Cuál sigue?", dibujo: "figuras",
        opciones: [["fig:cubo", "Cubo"], ["fig:circulo", "Círculo blanco"], ["fig:octagono", "Octágono relleno"],
                   ["fig:heptagono", "Heptágono sin relleno"], ["fig:hexagono", "Hexágono relleno"]] },
  21: { texto: "Tu módulo cae sobre el suelo tóxico de Albuca y se daña la suspensión. ¿Qué haces?",
        opciones: [["🔩", "Diseño e instalo amortiguadores nuevos."],
                   ["⚗️", "Analizo qué químicos tiene el suelo."],
                   ["🧮", "Calculo la fuerza del golpe para saber el daño."],
                   ["💻", "Reprogramo los retrocohetes para amortiguar."],
                   ["🎨", "Decoro la reparación con el emblema de la tripulación."]] },
  24: { texto: "Al terminar el viaje por los 6 mundos, te gustaría…",
        opciones: [["🏗️", "Dejar bases resistentes y bien construidas en cada planeta."],
                   ["🦎", "Publicar un informe con las especies nuevas."],
                   ["🎯", "Haber trazado rutas con 0 % de error."],
                   ["🌐", "Haber creado una página web interactiva sobre la misión."],
                   ["🖼️", "Exponer una galería de arte de los mundos visitados."]] },
  25: { texto: "Para mover los escombros del rey babosa, una palanca de 2 m necesita 10 N. Si el brazo mide 4 m, ¿cuánta fuerza necesitas?", dibujo: "palanca",
        opciones: [["", "5 N"], ["", "20 N"], ["", "10 N"], ["", "0 N"], ["", "2,5 N"]] }
};

// =====================================================================
// HISTORIAS EN VIÑETAS (versión corta del juego) — PROPUESTA para que la autora la revise.
// Resumen de la historia oficial de cada planeta en 2 viñetas cortas, una frase del personaje
// de ese planeta y la misión en una línea. La historia completa sigue en PLANETAS[id].historia.
// =====================================================================
const VINETAS = {
  cynibe: {
    globos: [
      ["🤖", "Hace 500 años, el Poliema creó androides para explorar Cynibe. Los androides se quedaron… y fabricaron más androides."],
      ["🖥️", "Hoy Cynibe protege al sistema de los ciberataques, pero sus centros de datos trabajan sin pausa y gastan más energía, agua y minerales de los que necesitan."]
    ],
    quien: "norbertus",
    dice: "Problema detectado: el planeta gasta más de lo que produce. Solución: encontrar lo que sobra.",
    mision: "Busca lo que sobra en las salas y llévalo a la caneca correcta antes de que se acabe el tiempo."
  },
  albuca: {
    globos: [
      ["🐌", "Hace 3.500 años llegaron a Albuca unos invasores que se comían a sus habitantes. Entre ellos, el rey babosa se apoderó del planeta."],
      ["🌧️", "Para defenderse, las plantas lanzaron lluvia ácida y volvieron tóxica la tierra. Espantaron a las plagas… pero el planeta se marchitó."]
    ],
    quien: "ruskia",
    dice: "Mi casa. Menos charla: hay que limpiar esto.",
    mision: "Prepara las mezclas que limpian la lluvia y el suelo: mide bien y hazlo rápido."
  },
  "astralis-0": {
    globos: [
      ["🍲", "Astralis-0 era la despensa de la galaxia: sus campos daban comida, color y fiesta a todos los planetas."],
      ["🌾", "Por sembrar siempre lo mismo, los campos se volvieron grises, el suelo se agrietó y la comida empezó a faltar."]
    ],
    quien: "izanami",
    dice: "Este planeta suena triste, como una canción a la que le faltan notas.",
    mision: "Siembra, rota y combina cultivos para lograr una cosecha variada y nutritiva."
  },
  "aethel-mind": {
    globos: [
      ["📚", "Aethel-Mind es el planeta-biblioteca: durante siglos, cualquiera podía entrar a aprender lo que quisiera."],
      ["⚡", "Con el tiempo, solo unos pocos pudieron entrar. La biblioteca se debilitó y las tormentas revolvieron sus libros y borraron su memoria."]
    ],
    quien: "lirat",
    dice: "Interesante… si nadie usa el conocimiento, el conocimiento se apaga.",
    mision: "Ordena los libros-memoria por tema y nivel para que la biblioteca vuelva a recordar."
  },
  "sigma-9": {
    globos: [
      ["💫", "Los anillos de Sigma-9 dan energía limpia a todo el sistema. Cada anillo gira con dos núcleos en equilibrio."],
      ["🔌", "Durante siglos, solo un grupo pudo mandar y estudiar. Con la mitad de los núcleos apagados llegaron los apagones."]
    ],
    quien: "onwrell",
    dice: "Con la mitad de los núcleos apagados, la probabilidad de equilibrio es cero.",
    mision: "Forma parejas de mando con las mismas oportunidades para volver a encender los anillos."
  },
  "vitalia-7": {
    globos: [
      ["🌿", "Vitalia-7 era el santuario médico de la galaxia: un planeta que brillaba con esporas que curan."],
      ["💤", "Hoy una onda silenciosa de cansancio lo recorre. La primera en enfermar fue Lúa, la cuidadora del santuario."]
    ],
    quien: "zanarah",
    dice: "El santuario late más despacio… escuchemos juntos qué lo está cansando.",
    mision: "Encuentra las pistas, descubre quién llevaba la fuente de la onda y arma el plan de cura."
  }
};
