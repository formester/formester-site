import { personalMonthly } from '../../../constants/plan.es.js'
import { USER_COUNT } from '../../../constants/userCount.es.js'

export default {
  meta: {
    title: 'Crear quiz con IA gratis | Formester',
    description:
      'Crea un quiz con IA gratis: convierte un prompt o un PDF en un quiz con puntuación o de resultados en segundos. Para docentes, capacitadores, RR. HH. y marketing.',
    keywords: 'crear quiz, crear quiz online, creador de quiz, quiz con IA, crear quiz con IA, cuestionario con IA',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Inicio',
    breadcrumb: 'Crear quiz con IA',
    appName: 'Creador de quizzes con IA de Formester',
    appDescription:
      'Convierte cualquier prompt o PDF en un quiz con puntuación, de resultados o de personalidad en 30 segundos. Edita cada pregunta que redacta la IA, comparte el quiz con un enlace, un código QR o insertado en tu sitio, y sigue los resultados en un solo panel.',
  },

  hero: {
    title: 'Crea un quiz con IA: de un prompt o un PDF a **un quiz con puntuación** en 30 segundos',
    description:
      'Crea quizzes más rápido con IA. Solo escribe un tema y nuestro generador de quizzes con IA prepara las preguntas, las respuestas y la puntuación por ti.',
    button: 'Generar mi quiz',
    placeholder: 'Fotosíntesis para 8.º grado: 10 preguntas de opción múltiple con explicaciones',
    suggestions: {
      science: {
        label: 'Quiz de ciencias, 8.º grado',
        text: 'Crea un quiz sobre la fotosíntesis para 8.º grado con 10 preguntas de opción múltiple y puntuación.',
      },
      outcome: {
        label: 'Quiz de resultados',
        text: 'Crea un quiz de resultados de 5 preguntas, “¿qué plan va contigo?”, que pida el correo.',
      },
      compliance: {
        label: 'Quiz de cumplimiento',
        text: 'Crea un quiz sobre acoso laboral con 10 preguntas, 80% como nota mínima y certificado.',
      },
    },
    footer: ['Sin programar', `Más de ${USER_COUNT} usuarios`, 'Sin tarjeta de crédito'],
  },

  trustBadges: {
    title: `Más de ${USER_COUNT} docentes, capacitadores y profesionales de RR. HH. y marketing confían en nosotros`,
    description:
      'Crea quizzes con confianza. Formester tiene muy buenas calificaciones en las principales plataformas de reseñas por su generador de quizzes con IA, su facilidad de uso y su puntuación automática.',
  },

  overview: {
    title: 'Qué le das, qué tipos de preguntas crea y a dónde llega tu quiz',
    description: 'Qué puedes usar como base, qué obtienes y dónde puede estar tu quiz.',
    inputs: {
      title: 'Qué lee Formester',
      label: 'Material de partida',
      description:
        'Un prompt en texto simple, una lista de preguntas que ya tienes o un PDF con el material (hasta 100 MB en Free, 1 GB en Personal y 50 GB en Business). Escribe el tema y deja que la IA redacte, o sube el capítulo, la presentación o el artículo que quieres evaluar.',
      tags: ['Prompt', 'Lista de preguntas', 'PDF', 'Hasta 50 GB'],
    },
    questionTypes: {
      title: 'Qué genera la IA',
      label: 'Tipos de preguntas',
      description:
        'Opción múltiple, opción única, listas desplegables y verdadero o falso (como opción única con Verdadero y Falso como las dos opciones). Mezcla tipos de preguntas en un mismo quiz, dales distinto peso, agrega puntos negativos por respuestas incorrectas y activa la validación de respuestas para que cada error muestre al instante una pista o una explicación.',
      tags: [
        'Opción múltiple',
        'Opción única',
        'Lista desplegable',
        'Verdadero o falso',
        'Puntos negativos',
        'Validación de respuestas',
      ],
    },
    sharing: {
      title: 'Dónde vive tu quiz',
      label: 'Compartir e insertar',
      description:
        'Enlace público, código QR y código para insertar, listos para usar. Envíalo por correo, publícalo en una página de producto, ponlo en un portal de capacitación o imprime el QR en un folleto.',
      tags: ['Enlace', 'Código QR', 'Insertar', 'Correo', 'Imprimir'],
    },
    results: {
      title: 'Qué recibes',
      label: 'Puntuación y analítica',
      description:
        'Puntuación por quiz, desglose por pregunta, tiempo dedicado, tasa de finalización, recuperación de envíos parciales y abandono por pregunta. Envía los resultados a HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion o cualquiera de las más de 1.000 apps con las que se conecta Formester, o activa un webhook con cada envío.',
      tags: [
        'Puntuación automática',
        'Aprobado / no aprobado',
        'Según el resultado',
        'Envíos parciales',
        'Webhook',
        'Más de 1.000 integraciones',
      ],
    },
  },

  quality: {
    eyebrow: 'Calidad de las preguntas',
    title: 'El modelo escribe el primer borrador. Tú publicas la versión final.',
    description:
      'Formester funciona con Google Gemini, basa cada pregunta en el contenido que subiste, te muestra el pasaje original junto a cada pregunta durante la revisión, señala las respuestas que el modelo marcó como correctas cuando el texto original es ambiguo y nada queda fijo hasta que haces clic en publicar. El contenido que subes no se usa para entrenar ningún modelo de terceros. La revisión no es opcional, y es a propósito.',
    quoteLabel: 'Por qué importa revisar',
    quote: '“Las preguntas de examen generadas con IA necesitan revisión humana antes de usarse.”',
    quoteNote:
      'Investigaciones independientes muestran una y otra vez que las preguntas generadas con IA necesitan revisión humana antes de usarse con estudiantes o personas en formación. En Formester, la revisión es el paso normal, no algo que se agrega al final.',
  },

  steps: {
    title: 'Cómo crear un quiz en menos de un minuto',
    description: 'Cuatro pasos para pasar de cero a un quiz listo para enviar.',
    content: {
      title: 'Trae tu contenido',
      description:
        'Pega un prompt como “Álgebra básica para 9.º grado, 10 preguntas de opción múltiple” o sube un PDF del capítulo, la presentación de capacitación o el artículo que quieres evaluar. Formester lo lee y extrae los datos que vale la pena preguntar.',
    },
    shape: {
      title: 'Elige el formato',
      description:
        'Decide cuántas preguntas quieres y de qué tipo (opción múltiple, opción única, lista desplegable, con imágenes o con video). Con puntuación o de resultados, con o sin límite de tiempo, con o sin validación de respuestas.',
    },
    review: {
      title: 'Revisa y edita',
      description:
        'El borrador llega al editor de quizzes. Cambia la redacción, corrige una respuesta, agrega una pregunta que la IA pasó por alto, ajusta los puntos y define la nota mínima. Nada se publica hasta que tú lo digas.',
    },
    share: {
      title: 'Comparte y da seguimiento',
      description:
        'Publica un enlace, genera un QR o inserta el quiz en tu sitio. Cada envío llega al panel con la puntuación, el tiempo, la tasa de finalización y la recuperación de envíos parciales. Envía los resultados a HubSpot, Salesforce, Google Sheets, Slack o cualquiera de las más de 1.000 apps con las que se conecta Formester.',
    },
  },

  benefits: {
    title: 'Por qué los equipos eligen Formester entre los otros diez creadores de quizzes con IA',
    description: 'Generar el quiz es lo fácil. Te quedas por lo que pasa después.',
    faster: {
      title: 'Crea quizzes atractivos más rápido',
      description:
        'Diseña con IA quizzes divertidos e interactivos que mantengan el interés de tus usuarios, ya sea para aprender o para entretenerse.',
    },
    setup: {
      title: 'Rápido y fácil de configurar',
      description:
        'Con nuestro creador de quizzes de resultados con IA puedes crear quizzes rápidamente, incluso sin experiencia previa.',
    },
    scoring: {
      title: 'Puntúa a tu manera',
      description:
        'Quizzes con puntuación y nota mínima, quizzes de resultados que llevan a cada persona a un resultado según sus respuestas, o una mezcla de ambos. Puntos ponderados por pregunta, puntos negativos por errores, temporizadores y validación de respuestas que muestra al instante una pista o explicación cuando alguien se equivoca. Todo incluido.',
    },
    outcomes: {
      title: 'Resultados totalmente personalizables',
      description:
        'Adapta los resultados del quiz a las respuestas de cada persona, para que cada quiz sea único y relevante.',
    },
    editing: {
      title: 'Edita cada pregunta antes de publicar',
      description:
        'La IA escribe el primer borrador, no el final. Reordena preguntas, reescribe opciones, cambia la respuesta correcta o borra las que no encajan. Tu quiz, con tus palabras.',
    },
    results: {
      title: 'Resultados y retroalimentación al instante',
      description:
        'Tus participantes reciben resultados inmediatos. Conocen su puntuación o su resultado justo después de terminar el quiz.',
    },
    sharing: {
      title: 'Comparte con un enlace, un código QR o insértalo',
      description:
        'Cada quiz viene con un enlace público y un código QR, y se inserta en cualquier sitio con un código de dos líneas. Ponlo en un correo, un módulo de capacitación, un mensaje de Slack o una página de producto. En todos los casos, las respuestas llegan al mismo panel.',
    },
    useCases: {
      title: 'Sirve para muchos casos',
      description:
        'Usa quizzes para educación, opiniones de clientes o capacitación de equipos, y aprovéchalos en distintas áreas.',
    },
  },

  audience: {
    eyebrow: 'Para quién es',
    title: 'Quién usa el **creador de quizzes con IA**',
    description: 'Para quien necesita quizzes rápidos, confiables y profesionales sin trabajo manual.',
    teachers: {
      tag: 'Docentes',
      body: 'Sube el PDF de un capítulo o pega el esquema de tu clase, y Formester redacta un quiz con calificación que corresponde a lo que realmente enseñaste. Califícalo automáticamente, activa la validación para que cada error traiga una pista o una explicación, y detecta en el panel a quien se está quedando atrás en la semana cuatro, no en la catorce.',
    },
    marketing: {
      tag: 'Marketing',
      body: 'Quizzes para captar leads que puntúan a cada visitante, le muestran una página con su resultado y envían el lead calificado a HubSpot, Salesforce o Mailchimp con las integraciones que incluye Formester. Aplica tu kit de marca, prueba distintas versiones del texto de la página de resultados y mira en la analítica en qué pregunta abandonan.',
    },
    hr: {
      tag: 'Recursos humanos',
      body: 'Comprobaciones de conocimientos en la incorporación, repasos anuales de cumplimiento y pruebas de comprensión de políticas que demuestran que las personas leyeron lo que enviaste. Formester registra los intentos, el tiempo y las notas de aprobación de cada persona, y con la lógica condicional una pregunta fallada la lleva de vuelta a la política correcta antes de repetir el quiz.',
    },
    coaches: {
      tag: 'Coaches y capacitadores',
      body: 'Diagnósticos antes de la llamada, quizzes de personalidad para conocer a cada cliente al inicio y revisiones de avance. La lógica de resultados lleva a cada cliente a una página propia con su imagen, su texto y su siguiente paso, y las respuestas se sincronizan con tu CRM para que llegues a cada sesión sabiendo qué respondió.',
    },
    courses: {
      tag: 'Creadores de cursos',
      body: 'Genera un quiz de diagnóstico con un prompt que nombre el tema del curso, una comprobación por módulo con el PDF de cada capítulo y un quiz final con todo el temario. Combina puntuación y resultados para que el mismo quiz evalúe los conocimientos y lleve a cada estudiante al siguiente módulo según lo que falló.',
    },
  },

  templates: {
    title: 'Empieza con una plantilla de quiz',
    description:
      'Todas las plantillas de abajo se pueden editar por completo. Cambia las preguntas, ajusta la puntuación y pon tu marca con un clic. Las plantillas están en inglés.',
    all: 'Todas las plantillas de quiz (más de 50)',
    training: 'Quiz de capacitación de empleados',
    generalKnowledge: 'Quiz de cultura general de opción múltiple',
    realEstate: 'Quiz inmobiliario para captar leads',
    finance: 'Quiz de bienestar financiero',
    leadership: 'Quiz de estilo de liderazgo',
    vocabulary: 'Quiz de vocabulario',
    job: 'Quiz de recomendación de empleo',
  },

  compare: {
    title: 'Crear un quiz con IA o de la forma tradicional',
    description: 'Cuándo vale la pena la IA y cuándo sigue ganando un editor de arrastrar y soltar.',
    task: 'Tarea',
    formester: 'Quizzes con IA de Formester',
    traditional: 'Creador de quizzes tradicional',
    time: {
      label: 'Tiempo hasta la primera pregunta',
      formester: 'Menos de 20 segundos con un prompt o un PDF',
      traditional: 'De 15 a 45 minutos para escribir 10 preguntas desde cero',
    },
    writing: {
      label: 'Redacción de preguntas',
      formester: 'La IA redacta, tú editas',
      traditional: 'Escribes cada palabra',
    },
    grading: {
      label: 'Lógica de calificación',
      formester: 'Puntuación automática, nota mínima, recorridos por resultado, puntos ponderados, temporizadores',
      traditional: 'Puntuación automática, normalmente con plantillas',
    },
    pdf: {
      label: 'Generar a partir de un PDF',
      formester: 'Sí. Sube el capítulo o la presentación.',
      traditional: 'No. Lees el material y luego escribes.',
    },
    editing: {
      label: 'Control de edición',
      formester: 'Cada pregunta se puede editar antes de publicar',
      traditional: 'Cada pregunta se puede editar',
    },
    validation: {
      label: 'Validación de respuestas (retroalimentación o pistas al instante)',
      formester: 'Incluida',
      traditional: 'Suele configurarse aparte',
    },
    bestFor: {
      label: 'Ideal para',
      formester: 'Primeros borradores, evaluar mucho contenido, capacitación a gran escala',
      traditional: 'Quizzes pequeños a medida donde cada palabra cuenta',
    },
    weakness: {
      label: 'Punto débil, con honestidad',
      formester: 'Entre el 5 y el 10% de las preguntas generadas necesita otra redacción',
      traditional: 'Lento cuando tienes mucho material',
    },
    note: 'Las dos formas están en Formester. Empieza un quiz con IA, edítalo a mano o crea todo desde cero sin IA. El panel es el mismo en ambos casos.',
  },

  extras: {
    title: 'Lo que más gusta de nuestros quizzes a docentes, capacitadores y equipos de marketing',
    limit: {
      title: 'Limita las respuestas',
      description_markdown:
        'Define un número máximo de envíos, una fecha de cierre o una nota mínima que, al alcanzarse, oculta el quiz. Útil para exámenes con tiempo, captar a las primeras 100 personas o capacitaciones que deben terminar un día concreto. [Más sobre los límites del formulario →](/features/form-limiter/)',
      imageAlt: 'Configuración de los límites del formulario en Formester',
    },
    qrCode: {
      title: 'Código QR en cada quiz',
      description_markdown:
        'Cada quiz publicado incluye un código QR. Imprímelo en un folleto, ponlo en una diapositiva o en el pie de un correo. El QR lleva al mismo quiz que el enlace para compartir. Más sobre el [generador de códigos QR →](/features/qr-code-generator/)',
      imageAlt: 'Generador de códigos QR de Formester',
    },
    translate: {
      title: 'Traduce el quiz automáticamente',
      description_markdown:
        'Genera un quiz en inglés y publica versiones en otros idiomas con la traducción con IA, sin rehacer la lógica. Las puntuaciones, los resultados y la analítica de todos los idiomas se juntan, así analizas un solo quiz y no varios. Más sobre las [traducciones a varios idiomas →](/features/multi-language-form-translations/)',
      imageAlt: 'Captura de la función de traducción a varios idiomas de Formester',
    },
    offline: {
      title: 'Quizzes sin conexión que se sincronizan después',
      description_markdown:
        'Instala la app de Formester en una laptop, una tableta o un celular y el quiz funciona sin conexión. Las respuestas se guardan en el dispositivo y, en cuanto vuelve la conexión, cada envío se sincroniza con el panel automáticamente. Útil para trabajo de campo, eventos presenciales o salas con mal wifi. Más sobre los [formularios sin conexión →](/features/offline-forms/)',
      imageAlt: 'Ilustración de quizzes sin conexión',
    },
  },

  developers: {
    eyebrow: 'Para desarrolladores y agentes de IA',
    title: 'Los datos de tu quiz, listos para la IA que ya usas',
    description:
      'Conecta Claude, ChatGPT o cualquier agente de IA directamente a tus envíos. O usa la API REST y toma lo que necesites.',
    mcp: {
      badge: 'Conecta cualquier agente de IA',
      title: 'Servidor MCP para Claude, ChatGPT y cualquier modelo compatible con MCP',
      tags: ['Claude', 'ChatGPT', 'Agentes propios'],
      description:
        'Formester incluye un servidor MCP que cualquier modelo compatible puede leer con una sola conexión. Haz preguntas en lenguaje normal: “Muéstrame a quienes sacaron menos de 60% en el quiz de incorporación de esta semana”, “¿Qué pregunta fallaron más los estudiantes?”, “Resume los comentarios de los envíos de capacitación de ayer”. Sin exportar CSV, sin copiar y pegar, sin código intermedio.',
      link: 'Guía del servidor MCP (en inglés)',
    },
    api: {
      badge: 'API REST v2',
      title: 'O desarrolla directamente sobre la API REST',
      tags: ['Token de autoservicio', 'Acceso por organización', 'Plan Business o superior'],
      description:
        'Acceso a nivel de organización, token en dos clics en app.formester.com/api y lectura completa de formularios y envíos. La v1 sigue disponible para integraciones antiguas por formulario, pero los proyectos nuevos deberían empezar con la v2.',
      link: 'Documentación de la API (en inglés)',
    },
  },

  privacy: {
    eyebrow: 'Privacidad y propiedad de los datos',
    title: 'Tu contenido no se usa para entrenar ninguna IA. Ni la tuya, ni la nuestra, ni la de terceros.',
    paragraphs: [
      'Cuando subes un PDF, pegas un prompt o generas un quiz, ese contenido se usa para generar tu quiz y para nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google Gemini que usamos para las funciones de IA tiene el mismo límite.',
      'Datos cifrados en tránsito y en reposo, alojados en Heroku y AWS, con copias de seguridad cifradas automáticas que se conservan 90 días y eliminación completa a pedido. Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO 27001, y preferimos decírtelo directamente en lugar de dar rodeos.',
    ],
    quoteLabel: 'Qué dice el DPA',
    quote:
      '“Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos.”',
    quoteSource:
      'Sección 4.4 del Data Processing Agreement (DPA) de Formester, vigente desde enero de 2026. Traducido del inglés.',
    dpaLink: 'Leer el DPA →',
    securityLink: 'Resumen de seguridad →',
  },

  testimonials: {
    title: 'Testimonios',
    note: 'Los testimonios se tradujeron del inglés.',
    jilson:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
    alex: 'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
    chris:
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la lanzaron en cuestión de horas. Un soporte excelente, claramente mejor que el de Jotform.',
    costanza:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
    michele:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
    deepika:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Además, los formularios son muy fáciles de usar y funcionan en celular y en computadora. También nos permite crear nuestros propios temas. En las encuestas se pueden subir archivos. Me encanta lo sencillo que es crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
  },

  cta: {
    title: 'Genera tu primer quiz. Gratis y sin tarjeta de crédito.',
    description: 'O prueba primero el generador de arriba, sin registrarte.',
    button: 'Empezar a generar gratis',
  },

  moreTools: {
    title: 'Más herramientas de IA de Formester',
    forms: {
      title: 'Generador de formularios con IA',
      description: 'Genera cualquier formulario con un prompt, un PDF o una lista de preguntas.',
    },
    surveys: {
      title: 'Generador de encuestas con IA',
      description: 'NPS, CSAT y compromiso de empleados, con una descripción de una línea.',
    },
    multilingual: {
      title: 'Formularios multilingües con IA',
      description: 'Escribe una vez y publica automáticamente en más de 180 idiomas.',
    },
    workflows: {
      title: 'Automatización de flujos de trabajo',
      description: 'Activa lógica, recorridos y notificaciones a partir de las respuestas.',
    },
  },

  faq: {
    title: 'Preguntas frecuentes sobre el generador de quizzes con IA',
    items: [
      {
        question: '¿Crear un quiz con IA es realmente gratis?',
        answer: `Sí. Generar y crear quizzes con IA está en todos los planes, incluido Free, que cuesta US$0 al mes. Free incluye formularios y respuestas ilimitados, todos los tipos de campo, puntuación automática, análisis de abandono y cobro de pagos. Los quizzes del plan Free muestran la marca de Formester (se quita en Personal por ${personalMonthly.price} al mes). El acceso a la API empieza en el plan Business. Tienes el detalle completo en la página de precios.`,
      },
      {
        question: '¿Qué es un quiz de resultados?',
        answer:
          'Un quiz de resultados da un resultado personalizado según las respuestas. Así cada persona recibe recomendaciones o conclusiones a su medida, y no solo una puntuación.',
      },
      {
        question: '¿Qué es un quiz con puntuación?',
        answer:
          'Un quiz con puntuación asigna puntos a las respuestas y muestra el total al final. Sirve para exámenes, evaluaciones y comprobaciones de conocimientos.',
      },
      {
        question: '¿Cómo genera Formester las preguntas a partir de mi contenido?',
        answer:
          'Pega un prompt que nombre el tema (“Álgebra básica para 9.º grado, 10 preguntas”) o sube un PDF del capítulo, la presentación o el artículo que quieres evaluar. Formester lee el material, extrae los datos que vale la pena preguntar y redacta preguntas con opciones, la respuesta correcta y explicaciones opcionales. Después revisas, editas y publicas. Nada se publica sin tu aprobación.',
      },
      {
        question: '¿Puedo personalizar los resultados y la puntuación?',
        answer:
          'Sí. Puedes definir reglas de puntuación, ajustar los puntos y personalizar los resultados según las respuestas para lograr tu objetivo.',
      },
      {
        question: '¿Puedo editar los quizzes generados con IA?',
        answer:
          'Sí. Puedes cambiar las preguntas, las respuestas, la puntuación, el diseño y la lógica cuando quieras, antes o después de publicar.',
      },
      {
        question: '¿Qué tipos de quiz puedo crear?',
        answer:
          'Puedes crear quizzes con puntuación, de resultados, de personalidad, evaluaciones y quizzes de opinión para cualquier uso.',
      },
      {
        question: '¿Cómo comparto o inserto el quiz?',
        answer:
          'Cada quiz incluye tres opciones: un enlace público que puedes enviar a donde quieras, un código QR para folletos o sesiones presenciales, y un código para insertarlo en cualquier página web. Las respuestas llegan al mismo panel sin importar el canal.',
      },
      {
        question: '¿Mis quizzes funcionan en dispositivos móviles?',
        answer:
          'Sí. Todos los quizzes se adaptan al celular y funcionan sin problemas en computadora, tableta y celular.',
      },
      {
        question: '¿Qué le puedo dar al generador de quizzes con IA?',
        answer:
          'Un prompt corto, una lista de preguntas que ya tienes o un PDF con el material. Escribe el tema y deja que la IA redacte las preguntas, pega tu propia lista para que les dé formato y puntuación, o sube el documento en el que se debe basar el quiz.',
      },
      {
        question: '¿Qué tipos de preguntas genera la IA?',
        answer:
          'Opción múltiple, opción única, listas desplegables, preguntas con imágenes y preguntas con video. Un mismo quiz puede mezclar cualquiera de ellas. Cada pregunta puede tener su propio valor en puntos, una explicación de la respuesta correcta que aparece con la validación de respuestas y un lugar en una sección con o sin límite de tiempo.',
      },
      {
        question: '¿Puedo editar cada pregunta que genera la IA?',
        answer:
          'Sí. Cada pregunta llega al editor con el pasaje original al lado. Cambia la redacción, corrige la respuesta, agrega distractores, borra la pregunta o agrega una que la IA pasó por alto. La revisión es el paso normal, no tienes que buscarla.',
      },
      {
        question: '¿Quiz con puntuación o quiz de resultados? ¿Cuál me conviene?',
        answer:
          'Usa un quiz con puntuación cuando importa qué está bien y qué está mal: comprobaciones de capacitación, certificaciones de empleados, exámenes de clase. Usa un quiz de resultados cuando quieres llevar a cada persona a un resultado según sus respuestas: captación de leads, tests de personalidad, recomendadores de productos. En Formester puedes combinar ambos en un mismo quiz. Así, un quiz de marketing puede puntuar el lead y mostrarle la oferta adecuada al mismo tiempo.',
      },
      {
        question: '¿Qué tan flexible es la puntuación del quiz?',
        answer:
          'Puntos por pregunta, categorías ponderadas, nota mínima, temporizadores y lógica condicional según la puntuación o respuestas concretas. Con los recorridos por resultado puedes asociar cualquier combinación de respuestas a una página de resultado propia, con su texto, su imagen y su botón. La validación de respuestas puede mostrar al instante una pista o explicación cuando alguien elige la respuesta incorrecta.',
      },
      {
        question: '¿Se puede responder el quiz desde el celular?',
        answer:
          'Sí. Cada quiz se adapta a la pantalla, así que se puede terminar en celular, tableta o computadora. El modo sin conexión guarda las respuestas cuando el wifi falla y las sincroniza cuando el dispositivo se vuelve a conectar.',
      },
      {
        question: '¿Qué tan precisas son las preguntas generadas con IA?',
        answer:
          'Un estudio publicado (BMC Medical Education, 2025) muestra que las preguntas de opción múltiple generadas con IA alcanzan un buen nivel de discriminación cerca del 38% de las veces en el primer borrador, y que alrededor del 6% contiene un error de hecho. Por eso Formester basa cada pregunta en el contenido que subiste, muestra el pasaje original junto a la pregunta durante la revisión y no publica nada hasta que haces clic en publicar.',
      },
      {
        question: '¿Usan el contenido que subo para entrenar la IA?',
        answer:
          'No. Según la sección 4.4 de nuestro Data Processing Agreement (DPA), Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google Gemini que usamos para las funciones de IA tiene el mismo límite. Los PDF que subes, tus prompts y las respuestas de tus quizzes se quedan en tu cuenta, cifrados en tránsito y en reposo, y puedes pedir que se eliminen por completo. Consulta el DPA y el resumen de seguridad.',
      },
      {
        question: '¿Puedo conectar mi quiz con Claude o ChatGPT para consultar las respuestas?',
        answer:
          'Sí. Formester incluye un servidor MCP (Model Context Protocol) que cualquier agente de IA compatible, como Claude, ChatGPT o un agente propio, puede leer con una sola conexión. Haz preguntas en lenguaje normal como “¿Qué estudiantes sacaron menos de 60% esta semana?” o “Muéstrame a quienes fallaron la pregunta 4”, directamente desde tu asistente de IA. También hay una API REST pública (v2) con un token de autoservicio en app.formester.com/api para integraciones directas. Consulta la documentación de la API y la guía del servidor MCP.',
      },
    ],
  },
}
