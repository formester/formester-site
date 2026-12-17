import { USER_COUNT } from '../../../constants/userCount.es.js'

export default {
  meta: {
    title: 'Crear encuestas y cuestionarios online gratis | Formester',
    description:
      'Crea encuestas y cuestionarios online gratis. Descríbelos o sube un PDF y la IA escribe las preguntas. Encuestas y respuestas ilimitadas en el plan Free.',
    keywords:
      'crear encuesta, crear encuestas, encuestas online, crear encuesta gratis, creador de encuestas, crear cuestionario, cuestionario online',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Inicio',
    breadcrumb: 'Crear encuestas',
    appName: 'Creador de encuestas y cuestionarios de Formester',
    appDescription:
      'Creador de encuestas y cuestionarios online con IA, plantillas e informes de respuestas. El plan Free incluye cuestionarios ilimitados, respuestas ilimitadas y todos los tipos de preguntas. La lógica empieza en el plan Personal.',
  },

  hero: {
    title: 'Crear encuestas y cuestionarios online gratis',
    description:
      'Describe qué quieres preguntar, pega preguntas que ya tienes o sube un PDF o una imagen. La IA prepara un borrador que puedes editar. Después compartes la encuesta con un enlace o un código QR, o la insertas en tu sitio. El plan Free no tiene límite de cuestionarios ni de respuestas.',
    button: 'Crear encuesta gratis',
    placeholder: 'Describe tu encuesta, pega tus preguntas o agrega un PDF o una imagen…',
    suggestionsTitle: 'Prueba una de las más pedidas',
    templatesLink: '¿Prefieres una ya hecha? Mira las plantillas de cuestionarios (en inglés)',
    suggestions: {
      students: {
        label: 'Opinión de estudiantes sobre el curso',
        text: 'Crea un cuestionario para que los estudiantes opinen sobre este período de clases, con escalas de calificación y una pregunta abierta.',
      },
      patients: {
        label: 'Ingreso de pacientes',
        text: 'Crea un cuestionario de ingreso de pacientes con síntomas, antecedentes médicos y datos de contacto.',
      },
      research: {
        label: 'Investigación con consentimiento',
        text: 'Crea un cuestionario anónimo para mi proyecto de investigación, con una pregunta de consentimiento y preguntas con escala de Likert.',
      },
      employees: {
        label: 'Carga de trabajo y apoyo en el equipo',
        text: 'Crea una encuesta anónima para empleados sobre carga de trabajo, apoyo del equipo y desarrollo, con escalas de calificación.',
      },
      market: {
        label: 'Estudio de mercado de un producto',
        text: 'Crea un cuestionario de estudio de mercado sobre un producto nuevo: quién lo compra, con qué frecuencia y qué precio le parece justo.',
      },
      customers: {
        label: 'Satisfacción del cliente, de 0 a 10',
        text: 'Crea una encuesta de satisfacción del cliente con una pregunta de recomendación de 0 a 10 y un campo de comentarios abierto.',
      },
    },
    footer: ['Plan Free, sin tarjeta de crédito', 'Sin programar', `Más de ${USER_COUNT} usuarios confían en nosotros`],
  },

  trustBadges: {
    title: `Más de ${USER_COUNT} empresas de todo el mundo confían en nosotros`,
  },

  steps: {
    title: 'Cómo crear una encuesta online gratis',
    description:
      'Empieza con un prompt, un archivo, una plantilla o un cuestionario en blanco. Después sigue estos cuatro pasos.',
    start: {
      title: 'Empieza con IA o con una plantilla',
      description_markdown:
        'Describe tu encuesta, pega preguntas que ya tienes o [sube un PDF](/features/convert-pdf-to-fillable-form/) o una imagen. La IA escribe un borrador con los tipos de preguntas adecuados, como escalas de calificación para las opiniones y opciones para los datos. También puedes elegir una plantilla o empezar en blanco.',
      imageAlt: 'Ir a la pestaña “Create with AI” en Formester',
    },
    edit: {
      title: 'Edita las preguntas',
      description_markdown:
        'Cambia la redacción, el orden o borra cualquier pregunta. Agrega los tipos que falten en el borrador, como una pregunta de ordenar por preferencia o una matriz. Después [agrega tu logotipo y elige un tema](/features/branding-kit/) para que el cuestionario se vea como tu marca.',
      imageAlt: 'Describir el formulario',
    },
    preview: {
      title: 'Revísala y pruébala',
      description_markdown:
        'Abre la vista previa y respóndela tú, en un celular y en una laptop. Marca las preguntas obligatorias. También puedes [limitar el número de respuestas o definir una fecha de cierre](/features/form-limiter/).',
      imageAlt: 'Agregar tus preguntas (opcional)',
    },
    share: {
      title: 'Compártela y lee las respuestas',
      description:
        'Publica y después comparte el enlace, imprime el código QR o inserta el cuestionario en tu sitio web. Las respuestas aparecen en tu panel a medida que las personas las envían, con un gráfico para cada pregunta.',
      imageAlt: 'Personalizar el formulario',
    },
  },

  free: {
    title: 'Qué es gratis en el creador de encuestas de Formester',
    description:
      'Puedes crear, compartir y analizar una encuesta sin pagar. Esto es lo que incluye el plan Free y lo que se paga aparte.',
    unlimited: {
      title: 'Cuestionarios y respuestas ilimitados',
      description:
        'Crea todos los cuestionarios que necesites y recibe todas las respuestas que lleguen. Tampoco hay límite de preguntas por cuestionario.',
    },
    ai: {
      title: 'IA que lee tus archivos',
      description:
        'Crea 2 cuestionarios al día con IA. Sube un PDF o una imagen (PNG, JPG, GIF o WebP) de hasta 10 MB y la IA lo convierte en preguntas.',
    },
    questionTypes: {
      title: 'Todos los tipos de preguntas',
      description:
        'Las escalas de calificación, ordenar por preferencia, las matrices, la elección con imágenes, la carga de archivos y las firmas están en el plan Free.',
    },
    sharing: {
      title: 'Compartir e informes',
      description:
        'Comparte con un enlace o un código QR, o inserta el cuestionario en tu sitio. Mira un gráfico de cada pregunta, en qué punto abandonan las personas, y descarga las respuestas en un archivo CSV.',
    },
    integrations: {
      title: 'Integraciones',
      description_markdown:
        'Envía las respuestas a una hoja de Google Sheets y a [Slack](/integrations/slack/), [Notion](/integrations/notion/), Mailchimp o Zapier.',
    },
    paid: {
      title: 'Qué necesita un plan de pago',
      description_markdown:
        'Desde el [plan Personal](/pricing/) puedes usar lógica para mostrar u omitir preguntas y quitar la marca de Formester. [Ver respuestas sin terminar](/features/partial-submissions/) y exportar a PDF es parte de Business.',
    },
  },

  questionTypes: {
    eyebrow: 'Tipos de preguntas',
    title: 'Tipos de preguntas y cuándo usar cada uno',
    description:
      'Elige el tipo que corresponde a la respuesta que necesitas. La IA puede usarlos todos: texto corto y largo, opción única y múltiple, elección con imágenes, lista desplegable, escala de calificación, estrellas, ordenar por preferencia, matriz, número, fecha, [carga de archivos](/features/file-upload-forms/) y [firma](/features/electronic-signature/).',
    rating: {
      title: 'Escala de calificación',
      description:
        'Úsala para medir qué tan de acuerdo o satisfecha está una persona. Una escala de 5 puntos es fácil de responder. Mantén las etiquetas equilibradas, con tantos puntos positivos como negativos.',
    },
    choice: {
      title: 'Opción única y opción múltiple',
      description:
        'Úsalas para datos y categorías fijas, como el grupo de edad o las funciones que alguien usa. Se responden rápido y son fáciles de graficar. En el celular, mantén la lista corta.',
    },
    text: {
      title: 'Texto abierto',
      description:
        'Úsalo cuando quieras respuestas con las palabras de cada persona o cuando todavía no conozcas las opciones. Cada una requiere esfuerzo, así que usa solo unas pocas por cuestionario.',
    },
    ranking: {
      title: 'Ordenar por preferencia',
      description:
        'Úsalo cuando necesites saber qué importa más entre varias opciones. Las personas arrastran las opciones para ordenarlas, así que deja la lista en unas cinco.',
    },
  },

  design: {
    title: 'Lógica, diseño y formas de compartir',
    description: 'Adapta el cuestionario a las personas que lo responden y ponlo donde están.',
    logic: {
      title: 'Lógica que omite preguntas',
      description_markdown:
        '[Muestra u omite preguntas](/features/conditional-logic/) según las respuestas anteriores, para que las personas solo vean lo que les corresponde. La lógica empieza en el plan Personal. Ahí también puedes pedirle a la IA que agregue las reglas por ti.',
    },
    brand: {
      title: 'Tu marca, en cualquier plan',
      description:
        'Agrega tu logotipo y elige un tema. Muestra una pregunta a la vez con cuestionarios en formato de tarjetas, fáciles de responder en el celular. Quitar la marca de Formester empieza en Personal.',
    },
    share: {
      title: 'Compártelo donde están las personas',
      description_markdown:
        'Comparte un enlace, [imprime un código QR](/features/qr-code-generator/) para una sala o un folleto, o [inserta el cuestionario](/features/embed-forms/) en tu sitio web. Ciérralo en una fecha concreta o después de cierto número de respuestas.',
    },
  },

  answers: {
    title: 'Consulta y usa las respuestas',
    description:
      'Cada respuesta se guarda en tu cuenta de Formester. Léela ahí o envíala a las herramientas que ya usas.',
    charts: {
      title: 'Un gráfico para cada pregunta',
      description_markdown:
        'Cada pregunta tiene [su propio gráfico](/features/form-analytics/), así ves de un vistazo cómo respondieron. Los datos de abandono muestran en qué pregunta se detienen las personas.',
    },
    download: {
      title: 'Descarga o sincroniza las respuestas',
      description_markdown:
        'Descarga todas las respuestas en un archivo CSV para Excel, SPSS o R. O envía las respuestas nuevas a [Google Sheets](/integrations/google-sheets/) a medida que llegan.',
    },
    act: {
      title: 'Actúa con cada respuesta',
      description_markdown:
        '[Recibe un correo cuando alguien responde](/features/email-notification-for-form-submission/), publica las respuestas en Slack o [inicia un flujo de trabajo](/features/workflows/). [Zapier](/integrations/zapier/) y los webhooks conectan Formester con miles de apps más.',
    },
  },

  templates: {
    title: 'Plantillas de encuestas y cuestionarios gratis',
    description:
      'Empieza con una de las más de 70 plantillas gratuitas de encuestas y cuestionarios y cambia las preguntas según lo que necesites. Las plantillas están en inglés.',
    button: 'Más plantillas',
  },

  teams: {
    eyebrow: 'Quién usa Formester',
    title: 'Quién crea encuestas y cuestionarios con Formester',
    description: 'Cada tarjeta lleva a una plantilla en inglés que puedes copiar y editar.',
    research: {
      title: 'Investigación de mercado',
      description:
        'Estudios de reconocimiento de marca, pruebas de concepto de producto y estudios de segmentos de clientes. Usa escalas de calificación y matrices, y descarga las respuestas en un archivo CSV.',
      button: 'Plantilla de estudio de mercado',
    },
    hr: {
      title: 'Recursos humanos',
      description:
        'Encuestas de compromiso, seguimiento de la incorporación, entrevistas de salida y opiniones sobre capacitaciones. Lee los resultados de cada pregunta a medida que llegan las respuestas.',
      button: 'Plantilla de compromiso',
    },
    customerSuccess: {
      title: 'Éxito del cliente',
      description:
        '[NPS (en inglés)](/blog/how-to-make-a-net-promoter-score-survey/), CSAT y seguimiento después de un ticket de soporte. Envía un correo a los clientes contentos y otro a los descontentos, según su puntuación.',
      button: 'Plantilla de CSAT',
    },
    marketing: {
      title: 'Marketing y generación de leads',
      description:
        'Cuestionarios para calificar leads y conocer qué contenido prefieren. Agrega una [puntuación calculada](/features/calculating-fields/) para ordenar los leads y envía las respuestas a [Mailchimp](/integrations/mailchimp/) o a tu CRM.',
      button: 'Plantillas para captar leads',
    },
    events: {
      title: 'Eventos y operaciones',
      description:
        'Preguntas antes del evento, opiniones sobre cada sesión y encuestas al terminar. Imprime un código QR para que las personas respondan desde su celular en el lugar.',
      button: 'Plantilla de opinión sobre eventos',
    },
    academic: {
      title: 'Investigación académica y estudiantes',
      description:
        'Cuestionarios para trabajos de clase, trabajo de campo para tesis y opiniones sobre el curso. El plan Free no tiene límite de respuestas, y las respuestas se descargan en un archivo CSV para SPSS o R.',
      button: 'Plantillas de evaluación',
    },
  },

  privacy: {
    eyebrow: 'Privacidad y propiedad de los datos',
    title: 'Los datos de tus encuestas son tuyos. No entrenamos IA con ellos.',
    paragraphs: [
      'Tus prompts, archivos, preguntas y respuestas son datos tuyos. Nuestro Data Processing Addendum (DPA) dice que no los usamos para entrenar modelos de IA, mostrar anuncios ni hacer marketing.',
      'Los datos están cifrados en reposo y se envían por TLS. Formester cumple con el RGPD, el RGPD del Reino Unido y la CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO 27001. Para datos de salud, firmamos un BAA de HIPAA en el [plan Enterprise](/enterprise/).',
    ],
    quoteLabel: 'Sección 4.4 del DPA · enero de 2026',
    quote:
      '“Formester no usará los Datos del Cliente con fines de analítica, publicidad, marketing ni entrenamiento de modelos de inteligencia artificial o aprendizaje automático, salvo en lo estrictamente necesario para prestar los Servicios.”',
    quoteSource: 'Formester Data Processing Addendum (DPA), vigente desde enero de 2026. Traducido del inglés.',
    dpaLink: 'Leer el DPA →',
    securityLink: 'Resumen de seguridad →',
  },

  testimonials: {
    title: 'Lo que dicen los clientes de Formester',
    note: 'Los testimonios se tradujeron del inglés.',
    jilson:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
    costanza:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
    deepika:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Además, los formularios son muy fáciles de usar y funcionan en celular y en computadora. También nos permite crear nuestros propios temas. En las encuestas se pueden subir archivos. Me encanta lo sencillo que es crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
    alex: 'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
    chris:
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la lanzaron en cuestión de horas. Un soporte excelente, claramente mejor que el de Jotform.',
    michele:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
  },

  compare: {
    eyebrow: '¿Cuestionario o encuesta?',
    title: 'Cuestionario, encuesta o formulario: ¿cuál es la diferencia?',
    description:
      'Muchas veces se usan las tres palabras para lo mismo. La diferencia te dice con qué plantilla empezar. Lee más en [encuesta o cuestionario (en inglés)](/blog/survey-vs-questionnaire/).',
    questionnaire: 'Cuestionario',
    survey: 'Encuesta',
    form: 'Formulario',
    whatItIs: {
      label: 'Qué es',
      questionnaire: 'La lista de preguntas.',
      survey: 'El estudio completo: a quién le preguntas, a cuántas personas y qué muestran las respuestas.',
      form: 'Una página que reúne datos para una tarea.',
    },
    usedFor: {
      label: 'Para qué sirve',
      questionnaire: 'Conocer opiniones, hábitos y datos de las personas.',
      survey: 'Sacar conclusiones sobre un grupo más grande.',
      form: 'Registros, reservas, solicitudes y pagos.',
    },
    startHere: {
      label: 'Empieza aquí',
      questionnaire: 'Plantillas de cuestionarios (en inglés)',
      survey: 'Generador de encuestas con IA',
      form: 'Generador de formularios con IA',
    },
    example:
      'Por ejemplo, un formulario de antecedentes médicos es un cuestionario. Un estudio que se lo entrega a 400 pacientes es una encuesta. Una página para reservar una cita médica es un formulario.',
  },

  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Cómo puedo crear una encuesta o un cuestionario gratis?',
        answer:
          'Escribe qué quieres preguntar en el cuadro de arriba, o agrega un PDF o una imagen con preguntas que ya tienes. La IA prepara un borrador que puedes editar, o puedes empezar con una plantilla. El plan Free de Formester tiene cuestionarios y respuestas ilimitados, y no necesitas tarjeta de crédito. Cuando esté lista, compártela con un enlace o un código QR, o insértala en tu sitio.',
      },
      {
        question: '¿La IA puede crear un cuestionario?',
        answer:
          'Sí. Describe el tema y quién va a responder, y la IA escribe las preguntas y elige un tipo para cada una. También puedes subir un PDF o una foto de un cuestionario en papel, y la IA lo convierte en uno online. Lee el borrador y edítalo antes de compartirlo.',
      },
      {
        question: '¿ChatGPT puede crear una encuesta?',
        answer:
          'ChatGPT puede escribir las preguntas de una encuesta como texto, pero no puede ponerlas en línea ni recibir respuestas. Pega esas preguntas en el cuadro de IA de Formester y las convierte en un cuestionario que las personas pueden completar.',
      },
      {
        question: '¿Qué app puedo usar para crear una encuesta?',
        answer:
          'Puedes usar Formester en tu navegador, así que no hay nada que instalar. Las personas pueden responder en cualquier celular o computadora. También sirven otros creadores de formularios online, como Google Forms o Typeform.',
      },
      {
        question: '¿Formester tiene lógica para omitir preguntas?',
        answer:
          'Sí, desde el plan Personal. La lógica muestra u omite preguntas según las respuestas anteriores, para que las personas solo vean lo que les corresponde.',
      },
      {
        question: '¿Cuál es la diferencia entre un cuestionario y una encuesta?',
        answer:
          'Un cuestionario es la lista de preguntas. Una encuesta es el estudio completo que lo usa: a quién le preguntas, a cuántas personas y qué muestran las respuestas. Un formulario de antecedentes médicos es un cuestionario, y un estudio que se lo entrega a 400 pacientes es una encuesta.',
      },
      {
        question: '¿Usan mis datos para entrenar la IA?',
        answer:
          'No. Nuestro Data Processing Addendum (DPA) dice que no usamos tus preguntas ni tus respuestas para entrenar modelos de IA, mostrar anuncios ni hacer marketing.',
      },
    ],
  },

  cta: {
    title: 'Crea tu encuesta gratis',
    description:
      'El plan Free tiene cuestionarios y respuestas ilimitados, todos los tipos de preguntas y el creador con IA. Sin tarjeta de crédito.',
    button: 'Empezar gratis',
  },
}
