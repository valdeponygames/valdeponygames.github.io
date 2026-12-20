/* =========================================================
   CONFIGURACIÓN DE LA WEB DE VALDEPONY GAMES
   Edita SOLO este archivo para cambiar textos y proyectos.
   ========================================================= */

const SITE = {
  // Nombre de desarrollador (el mismo que en Google Play)
  developer: "Valdepony Games",

  // Frase corta bajo el logo
  tagline: "Juegos y apps para Android, hechos con cariño",

  // Texto de la sección "Sobre nosotros"
  about: [
    "Valdepony Games es un pequeño estudio independiente que crea juegos y aplicaciones para Android.",
    "Nos gustan las apps sencillas y cuidadas: sin cuentas, sin registros y respetando tu privacidad. " +
      "Muchos de nuestros proyectos están en euskera, porque queremos aportar nuestro granito de arena a la lengua."
  ],

  // Email de soporte (Google Play lo exige)
  email: "mariodeveloper92@gmail.com",

  // Enlace a tu perfil de desarrollador en Google Play ("" para ocultarlo)
  // Lo encuentras en Play Console → tu ficha de desarrollador. Ejemplo:
  // "https://play.google.com/store/apps/dev?id=1234567890123456789"
  googlePlayDeveloperUrl: "",

  // Redes sociales ("" las que no uses: no se mostrarán)
  social: {
    youtube: "",
    instagram: "https://www.instagram.com/valdepony_games/",
    tiktok: "",
    x: "",
    itch: ""
  },

  /* ---------------------------------------------------------
     PROYECTOS — copia un bloque { ... } para añadir uno nuevo.
     - folder: carpeta de sus imágenes (dentro van icono, portada y capturas)
     - icon / cover: nombre del icono y de la portada (banner apaisado, ~1200x630)
     - screenshots: capturas de la galería → ["archivo", "descripción de la imagen"]
     - packageId: el nombre del paquete de Android (el de Godot / Play Console)
     - published: true cuando ya esté en Google Play (muestra el botón de descarga)
     - status: texto de la etiqueta si NO está publicado ("Próximamente", "En desarrollo"…)
     - color: color de fondo mientras cargan las imágenes
     - privacy: ruta a su política de privacidad ("" si no tiene)
     --------------------------------------------------------- */
  projects: [
    {
      id: "haur-jolasak",
      name: "Haur Jolasak",
      type: "Juego infantil",
      description:
        "Aprende y juega en euskera: 18 juegos educativos para niños y niñas de 2 a 6 años. " +
        "Colores, números, animales, música y cultura vasca, con un álbum de 45 pegatinas para coleccionar.",
      folder: "img/proyectos/haur-jolasak/",
      icon: "icono.png",
      iconBg: "#ffffff",
      cover: "portada.jpg",
      color: "#fff7ef",
      screenshots: [
        ["01-menu-principal.jpg", "Menú principal"],
        ["02-menu-juegos.jpg", "Los 18 juegos"],
        ["03-ikasi.jpg", "Ikasi: toca y escucha cada palabra en euskera"],
        ["04-bikoteak.jpg", "Bikoteak: el juego de memoria por parejas"],
        ["05-burbujak.jpg", "Burbujak: explota las burbujas"],
        ["06-puntuak-lotu.jpg", "Puntuak lotu: une los puntos"],
        ["07-sailkatu.jpg", "Sailkatu: clasifica cada cosa en su sitio"],
        ["08-herri-kirolak.jpg", "Herri kirolak: deporte rural vasco"],
        ["09-txalaparta.jpg", "Txalaparta: toca el instrumento tradicional"],
        ["10-dantza.jpg", "Dantza: baila al ritmo de la música"],
        ["11-album-pegatinas.jpg", "Álbum de pegatinas"]
      ],
      languages: ["Euskera"],
      packageId: "haurjolasak.markinajolasak",
      published: true,
      status: "",
      privacy: "privacidad/haur-jolasak.html"
    },
    {
      id: "euskarawise",
      name: "EuskaraWise",
      type: "App educativa",
      description:
        "Aprende euskera, un poco cada día: 1.213 palabras en 3 niveles, lecciones, juegos, 40 textos reales, " +
        "exámenes y 18 tablas de gramática. Sin cuentas y sin conexión: tu progreso se queda en tu móvil.",
      folder: "img/proyectos/euskarawise/",
      icon: "icono.png",
      iconBg: "#ffffff",
      cover: "portada.jpg",
      color: "#2d6a4f",
      screenshots: [
        ["01_inicio.jpg", "Tu objetivo del día, tu racha y una palabra nueva cada día"],
        ["02_leccion.jpg", "Lecciones de 10 ejercicios variados"],
        ["03_traducir.jpg", "Pistas y corrección de erratas: «¡Casi! Se escribe…»"],
        ["04_juegos.jpg", "Emparejar, letras, completar y ordenar"],
        ["05_lectura.jpg", "Toca una palabra y verás su traducción"],
        ["06_examen.jpg", "Aprueba exámenes para subir de nivel"],
        ["07_progreso.jpg", "Tu actividad de los últimos 14 días"],
        ["08_logros.jpg", "18 logros para no perder la motivación"],
        ["09_gramatica.jpg", "18 tablas de gramática siempre a mano"],
        ["10_temas.jpg", "En euskera o en castellano, con modo oscuro"]
      ],
      languages: ["Euskera", "Castellano"],
      packageId: "com.valdepony.euskarawise",
      published: false,
      status: "Próximamente",
      privacy: "privacidad/euskarawise.html"
    },
    {
      id: "hiru-txirlo",
      name: "Hiru txirlo",
      type: "Juego deportivo",
      description:
        "Los bolos vascos de tres bolos en canal, en tu móvil. Cae en la chapa, no te vayas a la kalea y tumba los tres. " +
        "Física realista, viento, partidas online con código de sala, y una tienda de bolas y boleras.",
      folder: "img/proyectos/hiru-txirlo/",
      icon: "icono.png",
      cover: "portada.jpg",
      color: "#1f3a2c",
      screenshots: [
        ["01-inicio.jpg", "Pantalla de inicio"],
        ["02-nueva-partida.jpg", "Nueva partida: un jugador, varios en el mismo móvil u online"],
        ["03-apuntando.jpg", "Apuntando: arrastra la bola y suéltala"],
        ["04-canal-y-grada.jpg", "El canal y el público en la grada"],
        ["05-hiru.jpg", "¡Hiru! Los tres bolos al suelo"],
        ["06-sala-online.jpg", "Sala online con código para tus amigos"],
        ["07-tienda.jpg", "Tienda de bolas y boleras"],
        ["08-clasificacion.jpg", "Clasificación final"],
        ["09-ayuda-euskera.jpg", "Ayuda y vocabulario, también en euskera"]
      ],
      languages: ["Euskera", "Castellano", "English", "Français"],
      packageId: "com.valdepony.hirutxirlo",
      published: true,
      status: "",
      privacy: "privacidad/hiru-txirlo.html"
    },
    {
      id: "mi-maleta",
      name: "Mi Maleta",
      type: "App de viajes",
      description:
        "Haz la maleta sin olvidarte de nada: listas de equipaje con plantillas, cantidades, cuenta atrás, " +
        "notas y fotos. Funciona sin internet y sin crear ninguna cuenta.",
      folder: "img/proyectos/mi-maleta/",
      icon: "icono.png",
      cover: "portada.jpg",
      color: "#7a3b0f",
      screenshots: [
        ["funcion_1_inicio.jpg", "Todas tus listas a la vista"],
        ["funcion_2_lista.jpg", "Marca lo que ya llevas"],
        ["funcion_3_editar.jpg", "Cambia nombres y cantidades"],
        ["funcion_4_ajustes.jpg", "Siete temas de color y tres idiomas"],
        ["funcion_5_oscuro.jpg", "Modo oscuro"],
        ["funcion_6_moviles.jpg", "Mi Maleta en el móvil"]
      ],
      languages: ["Castellano", "English", "Français"],
      packageId: "com.valdepony.mimaleta",
      published: true,
      status: "",
      privacy: "privacidad/mi-maleta.html"
    },
    {
      id: "olivar-incremental",
      name: "¡A Varear!",
      type: "Juego incremental",
      description:
        "Varea el olivo, recoge la aceituna antes de que se estropee y haz aceite de más o menos calidad según " +
        "cómo la trates. De noche gestionas la finca: mejoras, bodega, encargos, clima y plagas, campaña tras campaña. " +
        "Nuestro primer juego incremental: un prototipo en fase beta.",
      folder: "img/proyectos/olivar-incremental/",
      icon: "icono.png",
      cover: "portada.jpg",
      color: "#1f2a16",
      screenshots: [
        ["captura-01.jpg", "Pantalla de inicio: elige campaña y continúa donde lo dejaste"],
        ["captura-02.jpg", "De día: varea el olivo y recoge la aceituna antes de que se estropee"],
        ["captura-03.jpg", "Ajustes, con el aviso de que es una versión de pruebas"],
        ["captura-04.jpg", "Al completar el olivar: resumen de la campaña y mejoras permanentes"]
      ],
      languages: ["Castellano", "English", "Français"],
      packageId: "com.valdepony.avarear",
      published: false,
      status: "En fase beta",
      privacy: "privacidad/olivar-incremental.html"
    },
    {
      id: "abyssal",
      name: "ABYSSAL",
      type: "Arcade incremental",
      description:
        "El jardín de las profundidades: lanza Luminas a una cámara abisal, fusiona las iguales para que suban de nivel " +
        "(hasta 10 criaturas distintas) y usa las monedas y la energía para mejorar el lanzador, el generador y el imán, " +
        "y reparar la instalación. Nuestro segundo juego incremental.",
      folder: "img/proyectos/abyssal/",
      icon: "icono.png",
      iconBg: "#0a1a2b",
      cover: "portada.jpg",
      color: "#0a1a2b",
      screenshots: [
        ["captura-01.jpg", "Pantalla de inicio, con las 10 criaturas por descubrir"],
        ["captura-02.jpg", "Lanza Luminas y mira cómo rebotan por la cámara"],
        ["captura-03.jpg", "Dos Luminas iguales se fusionan en una del nivel siguiente"],
        ["captura-04.jpg", "Instalación: repara secciones con la energía de las fusiones"],
        ["captura-05.jpg", "¡Provoca una Supernova!"]
      ],
      languages: ["Castellano", "English", "Français"],
      packageId: "com.valdepony.abyssal",
      published: true,
      status: "",
      privacy: "privacidad/abyssal.html"
    },
    {
      id: "doodle-race",
      name: "Doodle Race",
      type: "Juego de carreras",
      description:
        "Dibuja con el dedo la forma de tu vehículo y lánzate a la pista: cuanto mejor dibujes, mejor corre. " +
        "Niveles generados, monedas, turbos y tienda de skins. Nuestro proyecto más nuevo, todavía en desarrollo.",
      folder: "img/proyectos/doodle-race/",
      icon: "icono.png",
      iconBg: "#fbf7ec",
      cover: "portada.jpg",
      color: "#26215c",
      screenshots: [],
      languages: ["Castellano"],
      packageId: "com.garabatos.carrera",
      published: false,
      status: "En desarrollo",
      privacy: "privacidad/doodle-race.html"
    },
    {
      id: "lobotomia",
      name: "Lobotomía",
      type: "Juego incremental",
      description:
        "Toca para operar a los pacientes de la Clínica del Dr. Picahielo, contrata ayudantes que trabajan solos, " +
        "sube de planta y vence a los jefes. Comedia de dibujos, sin sangre: nuestro tercer juego incremental, " +
        "un prototipo en fase beta.",
      folder: "img/proyectos/lobotomia/",
      icon: "icono.png",
      iconBg: "#bfe8d4",
      cover: "portada.jpg",
      color: "#173b32",
      screenshots: [
        ["captura-01.jpg", "Bienvenido a la clínica del Dr. Picahielo"],
        ["captura-02.jpg", "Toca, toca, toca… ¡lobotomía!"],
        ["captura-03.jpg", "Contrata ayudantes… ¡y hasta un robot!"],
        ["captura-04.jpg", "Cascos, cazos, escafandras… ¡rómpelos!"],
        ["captura-05.jpg", "Cada planta termina con un jefe"],
        ["captura-06.jpg", "Sube de planta: más difícil, más puntos"],
        ["captura-07.jpg", "Gana el Premio Nobel… ¡y vuelta a empezar!"]
      ],
      languages: ["Castellano", "English", "Français"],
      packageId: "com.valdepony.lobotomia",
      published: false,
      status: "En fase beta",
      privacy: "privacidad/lobotomia.html"
    },
    {
      id: "yoga-peques",
      name: "Yoga Peques",
      type: "App infantil",
      description:
        "Yoga para niños con animales: un oso hace la montaña, un flamenco se queda a la pata coja, una tortuga se esconde en su caparazón… " +
        "19 posturas y 5 aventuras de unos 15 minutos, con música tranquila y pegatinas de premio. Sin anuncios y sin recoger ningún dato.",
      folder: "img/proyectos/yoga-peques/",
      icon: "icono.png",
      iconBg: "#ffdfa6",
      cover: "portada.jpg",
      color: "#ff7a59",
      screenshots: [
        ["captura-01.jpg", "Yoga para niños con animales"],
        ["captura-02.jpg", "Cada animal enseña su postura"],
        ["captura-03.jpg", "¡A practicar, con el tiempo en pantalla!"],
        ["captura-04.jpg", "19 posturas de animales"],
        ["captura-05.jpg", "5 aventuras de unos 15 minutos"],
        ["captura-06.jpg", "Pegatinas y días seguidos"],
        ["captura-07.jpg", "Sin anuncios, sin compras y sin datos"]
      ],
      languages: ["Castellano", "English", "Français", "Italiano"],
      packageId: "com.valdepony.yogapeques",
      published: false,
      status: "Próximamente",
      privacy: "privacidad/yoga-peques.html"
    },
    {
      id: "pilates-en-casa",
      name: "Pilates en casa",
      type: "App de ejercicio",
      description:
        "Tu tabla de pilates, siempre contigo: 35 ejercicios guiados por Lila, con tabla o en esterilla, " +
        "rutinas con cuenta atrás, pitidos y voz, música relajante y tu progreso. Crea tus propios ejercicios y rutinas.",
      folder: "img/proyectos/pilates-en-casa/",
      icon: "icono.png",
      cover: "portada.jpg",
      color: "#4a2d78",
      screenshots: [
        ["captura-01.jpg", "Pilates en casa, a tu ritmo"],
        ["captura-02.jpg", "Lila te guía paso a paso"],
        ["captura-03.jpg", "Rutinas con tabla de pilates"],
        ["captura-04.jpg", "Y sin tabla: esterilla y pesas"],
        ["captura-05.jpg", "35 ejercicios bien explicados"],
        ["captura-06.jpg", "Sigue tu racha cada día"],
        ["captura-07.jpg", "Música lofi, voz y 3 idiomas"]
      ],
      languages: ["Castellano", "English", "Français"],
      packageId: "com.valdepony.pilatesencasa",
      published: false,
      status: "Próximamente",
      privacy: "privacidad/pilates-en-casa.html"
    }
  ]
};
