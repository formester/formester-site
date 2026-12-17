import { businessMonthly, personalMonthly, personalYearly } from '../../../constants/plan.es.js'
import { TEAM_COUNT } from '../../../constants/userCount.es.js'

export default {
  meta: {
    title: 'Crear formularios con IA gratis | Formester',
    description: `Crea formularios con IA gratis desde un prompt, un PDF, una imagen o una URL. Publica en 30 segundos con respuestas ilimitadas. Más de ${TEAM_COUNT} equipos lo usan.`,
    keywords:
      'formularios con IA, crear formularios con IA, IA para crear formularios, generador de formularios, creador de formularios gratis',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Inicio',
    breadcrumb: 'Formularios con IA',
    appName: 'Creador de formularios con IA de Formester',
    appDescription:
      'El creador de formularios con IA de Formester convierte un prompt, un PDF, una URL o una imagen en un formulario editable y en línea en 30 segundos. El plan Free incluye formularios y respuestas ilimitados.',
    howTo: 'Cómo convertir un PDF en un formulario rellenable',
  },

  hero: {
    title: 'Crea **formularios con IA** gratis: edita y publica en 30 segundos',
    description:
      'Describe lo que necesitas, pega una URL o sube un PDF o una imagen. Formester genera un formulario editable en 30 segundos. Después puedes publicarlo y recibir respuestas. El plan Free incluye formularios y respuestas ilimitados.',
    button: 'Generar mi formulario',
    placeholder:
      'Describe el formulario que necesitas. Ejemplo: una encuesta de satisfacción con calificación de 5 estrellas, un campo de comentarios abierto y una casilla para permitir que te contacten',
    suggestions: {
      jobApplication: {
        label: 'Solicitud de empleo',
        text: 'Crea un formulario de solicitud de empleo para un puesto sénior de desarrollo en React, con carga de CV y una lista desplegable de salario.',
      },
      churn: {
        label: 'Encuesta de cancelación',
        text: 'Crea una encuesta de 5 preguntas para usuarios de un SaaS B2B que cancelaron este mes.',
      },
      eventFeedback: {
        label: 'Opinión sobre un evento',
        text: 'Crea un formulario de opinión posterior a un evento, con calificación de estrellas para cada sesión y un campo de “qué deberíamos quitar”.',
      },
    },
    footer: [
      `Más de ${TEAM_COUNT} equipos confían en nosotros`,
      '4,7/5 en G2',
      'Gratis para siempre',
      'Sin tarjeta de crédito',
    ],
  },

  steps: {
    eyebrow: 'De la idea al formulario publicado',
    title: 'Tu formulario es real y lo puedes editar por completo',
    description:
      'Empieza con un prompt, un PDF, una imagen o una URL. Formester crea un formulario que funciona y que puedes editar y publicar.',
    edit: {
      title: 'Recibe campos editables, no un borrador de texto',
      description: 'Revisa los tipos de campo, la validación y la lógica condicional en el editor de Formester.',
    },
    publish: {
      title: 'Publícalo donde trabajas',
      description: 'Comparte un enlace, inserta el formulario, cobra pagos o envía las respuestas a tu CRM.',
    },
    imageAlt: 'La IA de Formester crea un formulario real y editable a partir de un prompt',
  },

  pdf: {
    eyebrow: 'De PDF a formulario',
    title: 'Convierte cualquier PDF en un formulario rellenable',
    description:
      'Muchos de los formularios que necesitan los equipos ya existen en PDF: fichas de ingreso, hojas de inscripción, consentimientos, solicitudes. En vez de rehacerlos campo por campo, [sube el archivo](/features/convert-pdf-to-fillable-form/).',
    upload: {
      name: 'Sube tu PDF',
      text: 'Sube tu PDF. Puede ser un documento diseñado o el escaneo de un formulario en papel.',
    },
    detect: {
      name: 'La IA detecta los campos',
      text: 'La IA detecta los campos y recrea cada uno como un elemento interactivo: cuadros de texto, casillas, listas desplegables.',
    },
    publish: {
      name: 'Publica',
      text: 'Publica. Las personas lo completan desde un enlace y los envíos llegan a tu panel, no a tu bandeja de entrada.',
    },
    imageAlt: 'Se sube un PDF y la IA de Formester lo convierte en un formulario rellenable',
    note: 'Formester también puede enviar automáticamente a cada persona [una copia en PDF de su envío](/features/form-to-pdf/). Así, las fichas y solicitudes firmadas vuelven solas a tu flujo de documentos.',
  },

  compare: {
    eyebrow: 'Comparación',
    title: 'Formester frente a Jotform, Fillout y Google Forms',
    description: 'Compara los límites actuales de los planes gratuitos y los precios.',
    logoAlts: {
      formester: 'Logotipo de Formester',
      jotform: 'Logotipo de Jotform',
      fillout: 'Logotipo de Fillout',
      googleForms: 'Logotipo de Google Forms',
    },
    responses: {
      label: 'Respuestas en el plan gratuito',
      formester: 'Ilimitadas',
      jotform: '100 al mes',
      fillout: '1.000 al mes',
      googleForms: 'Sin límite fijo (depende del espacio en Drive)',
    },
    forms: {
      label: 'Formularios en el plan gratuito',
      formester: 'Ilimitados',
      jotform: '5',
      fillout: 'Ilimitados',
      googleForms: 'Sin límite fijo',
    },
    paidPlan: {
      label: 'Primer plan de pago',
      formester: `${personalMonthly.price}/mes (${personalYearly.price} con pago anual)`,
      jotform: 'US$34/mes con pago anual',
      fillout: 'Desde US$15/mes con pago anual',
      googleForms: 'US$6 por usuario/mes (Workspace)',
    },
    paidFeatures: {
      label: 'Qué da el primer plan de pago',
      formester: 'Sin marca de Formester, lógica condicional, GA4 y GTM',
      jotform: 'Límites más altos: 1.000 envíos, 25 formularios',
      fillout: 'Límites más altos: 2.000 respuestas al mes',
      googleForms: 'Más almacenamiento y controles de administración',
    },
    note: 'Todos los planes de Formester, incluido Free, tienen formularios, respuestas y campos ilimitados. Los planes de pago agregan funciones. En la mayoría de las alternativas, los planes de pago suben los límites de uso. Precios revisados por última vez en agosto de 2026, en dólares estadounidenses.',
  },

  teams: {
    title: 'Plantillas para cada equipo. Haz la tuya con IA.',
    description:
      'Para equipos de marketing, recursos humanos, educación y operaciones: elige una plantilla probada y usa la IA para adaptar las preguntas, los campos y el recorrido a tu forma de trabajar. Las plantillas están en inglés.',
    marketing: {
      title: 'Marketing',
      description:
        'Captación de leads, inscripción a eventos y opiniones sobre campañas. Crea un formulario para cada campaña en lo que tardas en escribir el brief y envía las respuestas directo a tu CRM.',
      button: 'Ver plantillas de captación de leads →',
    },
    hr: {
      title: 'Recursos humanos',
      description:
        'Solicitudes de empleo, encuestas de incorporación y evaluaciones 360°. Pega la descripción del puesto y la IA redacta el formulario de solicitud, con carga de CV y lista desplegable de salario incluidas.',
      button: 'Ver plantillas de solicitud de empleo →',
    },
    teachers: {
      title: 'Docentes',
      description:
        'Quizzes, tareas y opiniones de estudiantes. Genera en segundos evaluaciones alineadas con tu plan de estudios con el creador de quizzes con IA.',
      button: 'Ver plantillas de quiz →',
    },
    trainers: {
      title: 'Capacitadores y coaches',
      description:
        'Detección de necesidades de capacitación, diagnóstico de habilidades y opiniones después de cada sesión. Convierte un temario en una evaluación previa con un solo prompt.',
      button: 'Ver plantillas de capacitación →',
    },
    founders: {
      title: 'Fundadores',
      description:
        'Entrevistas con clientes, opiniones sobre el producto y encuestas de cancelación. Genera la encuesta, comparte el enlace y consulta el análisis de abandono el mismo día.',
      button: 'Ver plantillas de opinión →',
    },
    researchers: {
      title: 'Investigación',
      description:
        'Instrumentos de encuesta, [formularios de consentimiento](/consent-form-generator/) y selección de participantes. Combínalo con el generador de encuestas con IA para diseñar preguntas con nivel de investigación.',
      button: 'Ver plantillas de evaluación →',
    },
    events: {
      title: 'Organización de eventos',
      description:
        'Inscripciones, propuestas de ponentes y opiniones después del evento. Crea todo lo que necesita tu evento con tres prompts y mira cómo llegan las respuestas en vivo.',
      button: 'Ver plantillas de inscripción a eventos →',
    },
    nonprofits: {
      title: 'Organizaciones sin fines de lucro',
      description:
        'Registro de voluntarios, datos de donantes y solicitudes de subvenciones. Genera en segundos, a partir del PDF de una convocatoria, formularios preparados para cumplir sus requisitos.',
      button: 'Ver plantillas de donación →',
    },
  },

  developers: {
    eyebrow: 'Para desarrolladores',
    title: 'Los datos de tus formularios, listos para la IA que ya usas.',
    description:
      'Cada formulario de Formester incluye una API REST y un servidor MCP, así que los envíos no se quedan en un CSV. Lleva leads a tu agente. Envía solicitudes a tu copiloto de contratación. Nadie más en esta lista ofrece MCP.',
    mcp: {
      badge: 'Servidor MCP',
      title: 'Conecta Formester con Claude, ChatGPT o cualquier modelo compatible con MCP.',
      chips: ['Claude', 'ChatGPT', 'Agentes propios'],
      description:
        'Conecta Formester con cualquier modelo compatible con MCP y deja que lea directamente los envíos de tus formularios. Pregúntale a Claude “¿qué leads del formulario del webinar de esta semana encajan mejor?”, o haz que un agente propio puntúe las solicitudes de empleo según el perfil del puesto y destaque las mejores candidaturas para el equipo de selección.',
      button: 'Leer la documentación de MCP (en inglés) →',
    },
    api: {
      badge: 'API REST v2',
      title: 'O desarrolla directamente sobre la API REST.',
      chips: ['Token de autoservicio', 'Webhooks', 'Plan Business o superior'],
      description:
        'Lleva los envíos a tu almacén de datos, envía desde tu CRM enlaces a formularios prellenados o crea tu propio proceso de enriquecimiento. Obtén tu token en app.formester.com/api en dos clics. Sin tickets de soporte y sin esperas.',
      button: 'Leer la documentación de la API (en inglés) →',
    },
  },

  privacy: {
    eyebrow: 'Privacidad y propiedad de los datos',
    title: 'Tu contenido no se usa para entrenar ninguna IA. Ni la tuya, ni la nuestra, ni la de terceros.',
    paragraphs: [
      'Cuando subes un PDF, pegas un prompt o generas un formulario, ese contenido se usa para generar tu formulario y para nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google Gemini que usamos para las funciones de IA tiene el mismo límite.',
      'El contenido de tus formularios está cifrado en tránsito y en reposo, con copias de seguridad cifradas y eliminación a pedido. Formester te ayuda a cumplir con el RGPD, el RGPD del Reino Unido y la CCPA, y con HIPAA si firmas un BAA en el plan Enterprise.',
    ],
    quoteLabel: 'Qué dice el DPA',
    quote:
      '“Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos.”',
    quoteSource:
      'Sección 4.4 del Data Processing Agreement (DPA) de Formester, vigente desde enero de 2026. Traducido del inglés.',
    dpaLink: 'Leer el DPA →',
    securityLink: 'Resumen de seguridad →',
  },

  features: {
    title: 'Lo que la IA hace por ti',
    button: 'Más información →',
    quiz: {
      title: 'Creador de quizzes con IA',
      description:
        'Describe el tema y la IA escribe las preguntas, elige los formatos y configura la puntuación automática. Agrega nota mínima, puntos ponderados o puntos negativos sin tocar una fórmula.',
    },
    logic: {
      title: 'Lógica condicional con IA',
      description:
        'Antes había que trazar a mano cada recorrido. Dile a la IA “si responde que no, salta al final” y ella configura la lógica por ti, para que cada persona solo vea las preguntas que le corresponden.',
    },
    translation: {
      title: 'Traducción con IA',
      description:
        'Pasa un formulario a más de 180 idiomas con un clic. La IA traduce cada campo, después puedes editar a mano cualquier texto y mantienes un solo formulario en lugar de una copia por idioma.',
    },
    test: {
      title: 'Generador de exámenes con IA',
      description:
        'Indica en el prompt el tema y la dificultad, y te devuelve un examen con puntuación, preguntas, opciones y retroalimentación. Agrega un temporizador y un límite de intentos antes de compartirlo.',
    },
    survey: {
      title: 'Generador de encuestas con IA',
      description:
        'Di qué decisión quieres tomar y la IA redacta la encuesta que te ayuda a tomarla: el orden de las preguntas, los tipos de escala y un campo abierto donde realmente aporta.',
    },
    poll: {
      title: 'Creador de votaciones con IA',
      description:
        'Escribe la pregunta que quieres resolver y recibe una votación lista para compartir, con un resumen de los resultados.',
    },
  },

  testimonials: {
    title: 'Lo que dicen los equipos sobre Formester',
    note: 'Los testimonios se tradujeron del inglés.',
    shawn: {
      position: 'Reseña en Trustpilot · abril de 2026',
      comment:
        'Con el creador de formularios con IA, todo es facilísimo de configurar: hizo el 75% de mi formulario y el 25% restante fueron ajustes. Junto con la automatización con agentes de IA después de cada envío, es un paquete increíble.',
    },
    natasha: {
      position: 'Reseña en Trustpilot · junio de 2026',
      comment:
        'Encontraron una solución creativa para que mi formulario se viera y funcionara exactamente como yo quería. Además, responden muy rápido y ayudan muchísimo.',
    },
    helene: {
      position: 'Reseña en Trustpilot · agosto de 2025',
      comment: 'El plan gratuito es el mejor de todas las opciones que comparé. La IA también ayuda mucho.',
    },
  },

  cta: {
    title: '¿Necesitas un formulario? Genéralo ahora.',
    description:
      'Empieza con un formulario generado, hazlo tuyo y publícalo cuando esté listo. El plan Free incluye formularios y respuestas ilimitados.',
    button: 'Generar un formulario',
  },

  moreTools: {
    title: 'Más herramientas de IA de Formester',
    quiz: {
      title: 'Creador de quizzes con IA',
      description: 'Genera evaluaciones con clave de respuestas en segundos.',
    },
    survey: {
      title: 'Generador de encuestas con IA',
      description: 'Encuestas con nivel de investigación a partir de una descripción.',
    },
    multilingual: {
      title: 'Formularios multilingües con IA',
      description: 'Traduce automáticamente cualquier formulario a más de 50 idiomas.',
    },
    workflows: {
      title: 'Automatización de flujos de trabajo',
      description: 'Ejecuta IA, correos y webhooks después de cada envío.',
    },
  },

  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Qué es un generador de formularios con IA?',
        answer:
          'Un generador de formularios con IA convierte una descripción en lenguaje normal, un PDF, una imagen o un bloque de texto en un formulario estructurado que se puede completar. En lugar de arrastrar campos, describes el formulario que necesitas (“una solicitud de empleo para un puesto de desarrollo frontend, con carga de CV y un campo de LinkedIn”) y la IA crea las preguntas, elige los tipos de campo y configura la lógica condicional por ti.',
      },
      {
        question: '¿Cómo funciona el generador de formularios con IA?',
        answer:
          'Le das un punto de partida: una descripción escrita, una lista de preguntas que ya tienes o un PDF. La IA lo lee, escribe los campos, elige el tipo de pregunta adecuado para cada uno y arma un formulario que funciona. Después puedes editar cualquier campo, cambiar el diseño o pedirle a la IA que haga los cambios por ti. La mayoría de los formularios se generan en 30 segundos.',
      },
      {
        question: '¿Crear formularios con IA es gratis?',
        answer:
          'Sí. No pedimos tarjeta de crédito al registrarte y el plan gratuito no limita los formularios ni las respuestas. Los planes de pago agregan tu propia marca, lógica condicional y acceso a la API. Consulta los detalles de cada plan en la página de precios.',
      },
      {
        question: '¿Puedo editar un formulario generado?',
        answer:
          'Sí. Describes el formulario y el generador te devuelve una versión que funciona, así que no tienes que aprender nada antes de empezar. Después lo editas arrastrando y soltando, y si prefieres no usar el editor, puedes decirle a la IA qué cambiar.',
      },
      {
        question: '¿Puedo personalizar los formularios que genera la IA?',
        answer:
          'Sí. Cada formulario generado se abre en el editor estándar, donde puedes agregar o quitar campos, cambiar el diseño, aplicar tu kit de marca y ajustar los detalles hasta con CSS propio.',
      },
      {
        question: '¿ChatGPT puede hacer un formulario?',
        answer:
          'ChatGPT puede redactar preguntas y nombres de campos, pero no puede alojar un formulario en línea para compartir, recopilar respuestas ni conectarse a tu CRM. Un generador de formularios con IA como Formester hace las dos partes: genera las preguntas y las publica como un formulario en una URL que puedes compartir, con un backend que guarda las respuestas.',
      },
      {
        question: '¿Puedo convertir un PDF, una imagen o una URL en un formulario?',
        answer:
          'Sí. Sube un PDF no rellenable, por ejemplo un formulario de impuestos escaneado o una hoja de inscripción para imprimir. La IA de Formester detecta los campos, los recrea como elementos interactivos y publica el resultado como un formulario online rellenable. Sin rehacer nada a mano.',
      },
      {
        question: '¿Qué IA es mejor para crear formularios?',
        answer:
          'Entre las herramientas hechas para crear formularios con IA están Formester, Jotform, Fillout, Makeform, Weavely y Typeform. Los asistentes generales como ChatGPT y Gemini pueden sugerir contenido, pero no publican formularios. Al elegir, busca que puedas generar gratis y sin registrarte, que acepte varias fuentes (prompt, PDF, imagen, URL) y que se conecte directamente con tu CRM y tus herramientas de automatización.',
      },
      {
        question: '¿La IA puede completar un formulario por mí?',
        answer:
          'La IA de Formester genera el formulario. Completarlo es un proceso aparte. Si quieres prellenar un formulario con datos que ya tienes (por ejemplo, la dirección de envío de un registro de tu CRM), puedes conectar Formester con tu CRM mediante nuestras integraciones. En los formularios que envías a otras personas, cada quien escribe sus propias respuestas.',
      },
      {
        question: '¿Cuánto cuesta el generador de formularios con IA?',
        answer: `Empezar no cuesta nada. El plan gratuito cuesta US$0 para siempre, con formularios y respuestas ilimitados. Personal cuesta ${personalMonthly.price} al mes y quita la marca de Formester. Business cuesta ${businessMonthly.price} al mes y agrega acceso a la API y exportación a PDF. Ningún plan cobra por formulario ni por respuesta.`,
      },
      {
        question: '¿En qué se diferencia Formester del generador de formularios con IA de Jotform?',
        answer:
          'Los dos generan formularios a partir de un prompt. La diferencia se nota en el plan gratuito: el de Jotform permite 5 formularios y 100 envíos al mes, mientras que el de Formester no limita ninguno de los dos. A cambio, Jotform tiene un catálogo mucho más grande de plantillas e integraciones, algo importante en procesos empresariales complejos. Si eliges por lo que recibes sin pagar, Formester es la mejor opción.',
      },
      {
        question: '¿Qué puedo usar para generar un formulario?',
        answer:
          'Un prompt en lenguaje normal, una lista de preguntas que ya tienes, un PDF, una imagen o una URL pública. Los PDF pueden ser documentos diseñados o escaneos de formularios en papel. En ambos casos, la IA lee la estructura y la recrea con campos interactivos.',
      },
      {
        question: '¿Formester entrena modelos de IA con los datos de mis formularios?',
        answer:
          'No. Los datos de los clientes no se usan para analítica, publicidad ni entrenamiento de modelos, ni nuestros ni de terceros. Eso incluye tus prompts, el contenido de tus formularios y los envíos que recibes. Los datos están cifrados en tránsito y en reposo, y Formester cumple con el RGPD, el RGPD del Reino Unido y la CCPA.',
      },
      {
        question: '¿Las personas necesitan una cuenta para completar mi formulario?',
        answer:
          'No. Compartes un enlace, un código QR o lo insertas en tu sitio, y cualquiera puede completarlo en su navegador. También puedes recibir envíos anónimos si prefieres no pedir datos de identidad.',
      },
    ],
  },
}
