import { personalMonthly } from '../../../constants/plan.es.js'
import { USER_COUNT } from '../../../constants/userCount.es.js'

export default {
  meta: {
    title: 'Encuestas con IA, desde un prompt o un PDF | Formester',
    description:
      'Crea encuestas con IA gratis: pega un prompt o sube un PDF y recibe las preguntas en segundos. Compártelas con un enlace, un código QR o insertadas en tu sitio.',
    keywords:
      'encuestas con IA, IA para crear encuestas, crear encuesta con IA, generador de encuestas con IA, preguntas para encuestas',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Inicio',
    breadcrumb: 'Encuestas con IA',
    appName: 'Generador de encuestas con IA de Formester',
    appDescription:
      'Generador de encuestas con IA gratuito que convierte un prompt, un PDF o una lista de preguntas en una encuesta que funciona. Edítala antes de publicar, envíala en más de 180 idiomas y recibe respuestas con o sin conexión.',
  },

  hero: {
    title: 'Encuestas con IA: **la IA redacta tus preguntas** a partir de un prompt o un PDF',
    description:
      'Pega un prompt, sube un PDF o elige una plantilla. El generador de encuestas con IA de Formester prepara la lógica de las preguntas, las escalas de respuesta y los recorridos, y te entrega una encuesta que puedes enviar en dos clics.',
    button: 'Generar mi encuesta',
    placeholder:
      'Encuesta trimestral de compromiso para un equipo de ventas de 40 personas. 8 preguntas, mezcla de escala de Likert y preguntas abiertas',
    suggestions: {
      csat: {
        label: 'Encuesta CSAT',
        text: 'Crea una encuesta CSAT de 6 preguntas para clientes de un SaaS, con NPS y una pregunta abierta.',
      },
      engagement: {
        label: 'Compromiso del equipo',
        text: 'Crea una encuesta trimestral de compromiso para un equipo de ventas de 40 personas, con 8 preguntas de escala de Likert.',
      },
      brand: {
        label: 'Reconocimiento de marca',
        text: 'Crea una encuesta de reconocimiento de marca para compradores de la generación Z, con 7 preguntas, entre ellas una de recuerdo espontáneo.',
      },
    },
    footer: [
      'Formularios ilimitados',
      'Sin tarjeta de crédito',
      `Más de ${USER_COUNT} usuarios confían en nosotros`,
      'Gratis para siempre',
      'Respuestas ilimitadas',
      'Más de 100 plantillas de encuestas',
      'Más de 1.000 integraciones',
    ],
  },

  trustBadges: {
    title: `Más de ${USER_COUNT} empresas de todo el mundo confían en nosotros`,
  },

  previews: {
    eyebrow: 'Míralo en acción',
    title: 'Tres encuestas reales que redactó en menos de un minuto',
    description:
      'El mismo generador, tres puntos de partida: un prompt, un PDF y una plantilla. Desplázate dentro de cada tarjeta para ver las preguntas que salieron.',
    outputLabel: 'Resultado:',
    questionCount: (count) => `${count} preguntas`,
    questionNumber: (number) => `P${number}`,
    button: 'Abrir este borrador en el editor →',
    prompt: {
      category: 'Desde un prompt',
      title: 'CSAT trimestral, correo posterior a la compra',
      inputLabel: 'Prompt:',
      input:
        '“Encuesta trimestral de satisfacción del cliente para un equipo de SaaS. Mezcla de escala de Likert y preguntas abiertas. 8 preguntas.”',
      output: '8 preguntas, puntuación lista para CSAT, lógica condicional en la P6',
      duration: '~3 min',
      note: 'Se ven las 8 preguntas. Desplázate para ver la lógica.',
      questions: [
        { type: 'Likert 1 a 5', text: 'En una escala del 1 al 5, ¿cómo fue tu experiencia más reciente con nosotros?' },
        { type: 'Abierta', text: '¿Qué fue lo mejor de esa experiencia?' },
        { type: 'Abierta', text: '¿Hubo algo que no cumplió tus expectativas? ¿Qué fue?' },
        { type: 'Opción múltiple', text: '¿Qué función usaste más este mes?' },
        { type: 'NPS 0 a 10', text: '¿Qué tan probable es que nos recomiendes a un colega?' },
        {
          type: 'Condicional',
          text: '¿Qué habría hecho que hoy fuera un 10/10? (se muestra si la P1 es 3 o menos)',
        },
        { type: 'Sí / No', text: '¿Nuestro equipo respondió con suficiente rapidez?' },
        { type: 'Opcional', text: '¿Hay algo más que quieras contarnos?' },
      ],
    },
    pdf: {
      category: 'Desde un PDF',
      title: 'Compromiso trimestral, área de ventas',
      inputLabel: 'Fuente:',
      input: 'Resumen de OKR del segundo trimestre (PDF, 4 páginas)',
      output: '12 preguntas, puntuación eNPS, tres grupos de temas',
      duration: '~5 min',
      note: '12 preguntas, tres grupos de temas etiquetados automáticamente.',
      questions: [
        {
          type: 'eNPS 0 a 10',
          text: 'En una escala del 0 al 10, ¿qué tan probable es que nos recomiendes como lugar para trabajar?',
        },
        {
          type: 'Abierta',
          text: '¿Qué es lo que más ha complicado tu trabajo este trimestre sin que debiera ser así?',
        },
        { type: 'Opción múltiple', text: '¿Cuál de los OKR crees que tu equipo tiene más probabilidades de cumplir?' },
        { type: 'Likert', text: 'Tengo los recursos que necesito para hacer bien mi trabajo.' },
        { type: 'Likert', text: 'Mi jefe o jefa me da la retroalimentación que necesito para crecer.' },
        {
          type: 'Abierta',
          text: 'Si pudieras cambiar una cosa de cómo manejamos las ventas, ¿cuál sería?',
        },
        { type: 'Opción múltiple', text: '¿Con qué frecuencia colaboras con otros equipos cercanos?' },
        { type: 'Likert', text: 'Entiendo cómo mi trabajo contribuye a las prioridades de la empresa.' },
        { type: 'Likert', text: 'En mi área, las decisiones se toman con transparencia.' },
        { type: 'Likert', text: 'Me siento en confianza para plantear inquietudes a la dirección.' },
        { type: 'Selección múltiple', text: '¿Cuáles de estos beneficios valoras más?' },
        { type: 'Opcional', text: '¿Hay algo más que debamos saber?' },
      ],
    },
    template: {
      category: 'Desde una plantilla',
      title: 'Validación de una función nueva, grupo beta',
      inputLabel: 'Plantilla:',
      input: 'Opiniones de clientes (biblioteca de Formester)',
      output: '10 preguntas, recorridos según la frecuencia de uso',
      duration: '~4 min',
      note: '10 preguntas, con recorridos según la frecuencia de uso.',
      questions: [
        { type: 'Opción múltiple', text: '¿Con qué frecuencia usaste la función nueva en los últimos 14 días?' },
        { type: 'Abierta', text: '¿Qué tarea esperabas que esta función resolviera por ti?' },
        { type: 'Abierta', text: 'Si quitáramos esta función mañana, ¿qué harías en su lugar?' },
        { type: 'Likert 1 a 5', text: '¿Qué tan satisfecho o satisfecha estás hoy con la función?' },
        { type: 'Condicional', text: '¿Qué parte te resultó incómoda? (se muestra si la P4 es 3 o menos)' },
        { type: 'Selección múltiple', text: '¿En qué flujos de trabajo la usaste?' },
        { type: 'Abierta', text: '¿Qué haría que la usaras todos los días?' },
        { type: 'NPS', text: '¿Qué tan probable es que le cuentes a un colega sobre esta función?' },
        { type: 'Sí / No', text: '¿Pagarías más por una versión avanzada?' },
        { type: 'Opcional', text: '¿Hay algo más que debamos corregir?' },
      ],
    },
  },

  attributes: {
    eyebrow: 'Qué acepta',
    title: 'Todo lo que el generador acepta, publica y conecta',
    description:
      'Tres puntos de partida, tres formatos de salida, seis formas de enviarla y una lista de integraciones nativas que puedes leer de un vistazo.',
    inputs: {
      title: 'Material de partida',
      subtitle: 'Qué acepta la IA',
      description:
        'Un prompt en texto simple, una lista de preguntas que ya tienes o un PDF con el brief. La IA lee el archivo y redacta una encuesta a partir de él, en lugar de devolvértelo copiado.',
      chips: ['Prompt', 'Pegar preguntas', 'Subir PDF'],
    },
    questionTypes: {
      title: 'Tipos de preguntas',
      subtitle: 'Qué genera la IA',
      description:
        'Opción múltiple, opción única y lista desplegable. Verdadero o falso se crea como opción única con Verdadero y Falso como las dos opciones. Las preguntas abiertas, las escalas, las calificaciones, el NPS y las fechas se agregan en el editor con un clic.',
      chips: [
        'Opción múltiple',
        'Opción única',
        'Lista desplegable',
        'Verdadero o falso',
        'Abierta (editor)',
        'Escala NPS / CSAT',
      ],
    },
    sharing: {
      title: 'Compartir',
      subtitle: 'Dónde se publica la encuesta',
      description:
        'Enlace público, código QR (PNG, JPEG o SVG, con color personalizable) o insertada con seis diseños. Funciona en Webflow, WordPress, Wix, Shopify, Canva y cualquier HTML propio.',
      chips: [
        'Enlace',
        'Código QR',
        'Estándar',
        'Ventana emergente',
        'Barra lateral',
        'Pestaña lateral',
        'Popover',
        'Pantalla completa',
      ],
    },
    integrations: {
      title: 'Integraciones',
      subtitle: 'A dónde van los datos',
      description:
        'Integraciones nativas con HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly y n8n, además de webhooks (envío creado, actualizado o eliminado) y Zapier para todo lo demás. Activa flujos de trabajo con cada envío, manda las respuestas directo a un CRM o redirige automáticamente según la respuesta.',
      chips: [
        'HubSpot',
        'Google Sheets',
        'Slack',
        'Stripe',
        'PayPal',
        'Calendly',
        'n8n',
        'Webhooks',
        'Zapier (más de 1.000)',
      ],
    },
  },

  quality: {
    eyebrow: 'Calidad de las preguntas',
    title: 'Detecta el sesgo antes de publicar',
    paragraphs: [
      'Las preguntas sugestivas, cargadas, dobles, absolutas o prescriptivas se señalan antes de enviar la encuesta. El generador no pretende ser perfecto. La última revisión se hace en el editor, con los avisos de sesgo junto a cada pregunta dudosa.',
      'Cada borrador llega al editor antes de publicarse. Reescribe la pregunta, cambia la escala, quita el campo o cambia el orden. La IA se encarga del 80% más obvio y tú dedicas tu tiempo al 20% que necesita criterio humano.',
    ],
    flagsLabel: 'Qué señala el editor',
    flagsTitle: 'Cinco tipos de sesgo que detecta la IA',
    flags: [
      {
        name: 'Preguntas sugestivas',
        description: ' que empujan a la persona hacia una respuesta concreta (“¿No crees que…?”).',
      },
      {
        name: 'Preguntas cargadas',
        description: ' que dan por hecho algo que la persona no ha confirmado (“¿Con qué frecuencia…?”).',
      },
      {
        name: 'Preguntas dobles',
        description: ' que preguntan dos cosas a la vez (“¿Fue rápido y fácil?”).',
      },
      {
        name: 'Términos absolutos',
        description: ' como “siempre”, “nunca” o “todos”, que obligan a responder blanco o negro.',
      },
      {
        name: 'Escalas prescriptivas',
        description: ' en las que las propias etiquetas llevan un juicio de valor (“excelente / malo”).',
      },
    ],
  },

  compare: {
    eyebrow: 'Frente a frente',
    title: 'Generador de encuestas con IA o creador de encuestas tradicional',
    description:
      'Con los dos puedes publicar encuestas. Solo uno distingue una escala de Likert de una pregunta sugestiva. Ocho filas sobre cuándo vale la pena cada uno.',
    task: 'Qué necesitas',
    ai: 'Generador de encuestas con IA de Formester',
    traditional: 'Creador de encuestas tradicional',
    firstDraft: {
      label: 'Tiempo hasta el primer borrador',
      ai: '~30 segundos con un prompt o un PDF',
      traditional: 'De 60 a 90 minutos escribiendo a mano',
    },
    bias: {
      label: 'Detección de sesgos',
      ai: 'Señala preguntas sugestivas, dobles, absolutas y prescriptivas antes de publicar',
      traditional: 'Ninguna',
    },
    questionTypes: {
      label: 'Variedad de tipos de preguntas',
      ai: 'Opción múltiple, opción única, lista desplegable, escala, calificación, NPS, verdadero o falso, abierta',
      traditional: 'Los mismos, configurados a mano en cada pregunta',
    },
    logic: {
      label: 'Lógica y recorridos',
      ai: 'La lógica condicional sugerida se aplica sola (lleva a detractores y promotores por caminos distintos)',
      traditional: 'Se crea a mano, regla por regla',
    },
    brand: {
      label: 'Coherencia con tu marca',
      ai: 'La IA reescribe con tu tono de voz cuando subes tu kit de marca',
      traditional: 'Edición manual en cada pregunta',
    },
    languages: {
      label: 'Varios idiomas',
      ai: 'Más de 180 idiomas con traducción con IA, que se mantiene al día cuando editas',
      traditional: 'Traducir a mano o pagar por idioma',
    },
    source: {
      label: 'Borradores basados en tu material',
      ai: 'Lee un PDF con el brief y redacta preguntas a partir de tu propio material',
      traditional: 'No puede redactar a partir de un brief',
    },
    traditionalWins: {
      label: 'Cuándo gana el tradicional',
      ai: 'Nunca en encuestas del día a día',
      traditional:
        'Cuestionarios muy regulados (clínicos, avisos legales) en los que la redacción exacta es obligatoria',
    },
    caption: 'La IA es quien edita. La estrategia sigue siendo tuya.',
  },

  steps: {
    title: 'Cómo crear una encuesta con IA en cuatro pasos',
    description: 'El proceso es el mismo si empiezas con un prompt, un PDF o una de las más de 100 plantillas.',
    prompt: {
      title: 'Escribe tu prompt',
      description:
        'Escribe un prompt, sube un PDF con el brief o elige una plantilla. Sé tan específico como quieras. “Encuesta trimestral de compromiso para un equipo de ventas de 40 personas, 8 preguntas, escala de Likert y dos abiertas” da un mejor borrador que “hazme una encuesta para empleados”.',
      imageAlt: 'Captura del generador de encuestas con IA de Formester',
    },
    customize: {
      title: 'Personaliza y diseña',
      description:
        'Usa el editor de arrastrar y soltar para cambiar preguntas, quitar las que no quieres o agregar otras. Incluye imágenes, videos o elementos de tu marca. Ajusta los temas, las fuentes y el diseño a tu estilo.',
      imageAlt:
        'Reescribe cualquier pregunta, cambia tipos de preguntas, agrega imágenes o videos y aplica tu kit de marca (logotipo, colores, fuentes) de una vez. Agrega lógica condicional para que detractores y promotores reciban automáticamente preguntas de seguimiento distintas',
    },
    share: {
      title: 'Envíala como enlace, código QR o insertada en tu sitio',
      description:
        'Comparte un enlace público, un código QR para escanear o inserta la encuesta en cualquier sitio con seis diseños (estándar, ventana emergente, barra lateral, pestaña lateral, popover y pantalla completa). Las integraciones nativas con HubSpot, Google Sheets, Slack, Stripe y Calendly se activan con cada envío.',
      imageAlt: 'Captura de los envíos parciales en Formester',
    },
    analyze: {
      title: 'Analiza los resultados',
      description_markdown:
        'Sigue las respuestas en tiempo real en el panel de **[analítica de formularios](/features/form-analytics/)**. Exporta los resultados a CSV o Google Sheets para analizarlos más a fondo. Usa los envíos parciales para ver las respuestas incompletas o abandonadas.',
      imageAlt: 'Captura de los envíos parciales en Formester',
    },
  },

  benefits: {
    eyebrow: 'Por qué nuestro generador',
    title: 'Tres cosas que hace nuestro generador de encuestas y una hoja en blanco no',
    description:
      'Crea encuestas al instante con una IA que genera preguntas relevantes a partir de tu prompt y te ahorra trabajo manual.',
    start: {
      title: 'Te ahorra la hoja en blanco',
      description:
        'La mayoría de las encuestas se llevan 90 minutos de redacción, no porque las preguntas sean difíciles, sino porque lo difícil es elegir por dónde empezar. Pega tu idea, recibe un borrador y edítalo. La primera pregunta útil llega en menos de 30 segundos.',
    },
    questions: {
      title: 'Toma como base las preguntas que funcionan',
      description:
        'El generador se basa en patrones de CSAT, NPS, eNPS y encuestas de pulso que logran tasas de respuesta del 20 al 30% en encuestas a clientes y del 76% en la encuesta promedio a empleados, según referencias del sector de 2025. Usa los patrones, reescribe las preguntas y publica la encuesta.',
    },
    bias: {
      title: 'Detecta el sesgo antes de publicar',
      description:
        'Las preguntas sugestivas, dobles, absolutas o prescriptivas se señalan antes de enviar la encuesta. El generador no pretende ser perfecto. Cerca de un tercio de las preguntas de encuesta redactadas con IA pasa los controles psicométricos sin cambios, según un estudio de 2025 en Current Psychology. Por eso cada borrador llega al editor antes de publicarse.',
    },
  },

  features: {
    title: 'Funciones avanzadas para tus encuestas con IA',
    offline: {
      title: 'Encuestas sin conexión',
      description_markdown:
        '¿Sin internet? No hay problema. Las personas pueden **[completar encuestas sin conexión](/features/offline-forms/)**. Cuando vuelve la conexión, las respuestas se sincronizan automáticamente.',
      imageAlt: 'Captura de los formularios sin conexión de Formester',
    },
    qrCode: {
      title: 'Generador de códigos QR',
      description_markdown:
        'Cada encuesta tiene un **[código QR único](/features/qr-code-generator/)**, así las personas pueden abrirla y completarla con solo escanearlo.',
      imageAlt: 'Captura de cómo compartir un código QR personalizado en Formester',
    },
    autoresponder: {
      title: 'Respuesta automática por correo',
      description_markdown:
        'Envía automáticamente correos de confirmación, de agradecimiento o de seguimiento a quienes responden con la **[respuesta automática por correo](/features/autoresponder-email/)**. También puedes recibir avisos al instante cuando llegan respuestas nuevas.',
      imageAlt: 'Captura de la respuesta automática por correo de Formester',
    },
    integrations: {
      title: 'Conéctate con más de 1.000 apps',
      description_markdown:
        'Conecta Google Sheets, Slack, HubSpot, Zapier y más para **[automatizar flujos de trabajo](/integrations/)** y sacar conclusiones sin esfuerzo.',
      imageAlt: 'Captura de la pantalla para publicar un formulario en Formester',
    },
  },

  teams: {
    eyebrow: 'Quién usa Formester',
    title: 'Hecho para el equipo que tiene que enviar la encuesta el lunes',
    description:
      'Seis tipos de equipos abren este generador cada semana. Cada uno empieza desde un punto distinto y todos publican con el mismo proceso. Las plantillas están en inglés.',
    hr: {
      title: 'Equipos de RR. HH.',
      description:
        'Haz encuestas trimestrales de compromiso, eNPS, entrevistas de salida y seguimiento de la incorporación. Sube como PDF una descripción de puesto o el documento de valores, y la IA mantiene el mismo lenguaje durante todo el ciclo.',
      button: 'Plantilla de compromiso de empleados →',
    },
    marketing: {
      title: 'Marketing',
      description:
        'Valida tu posicionamiento y tus mensajes, mide el reconocimiento de marca y reúne opiniones después de una campaña. La IA reescribe las preguntas con el tono de tu marca para que no suenen a empresa de estudios de mercado.',
      button: 'Plantilla de reconocimiento de marca →',
    },
    product: {
      title: 'Gerentes de producto',
      description:
        'Comprueba si una función es útil antes de crearla, valida nombres y encuentra la pregunta que tu hoja de ruta ya necesita. Pega un PRD y la encuesta llega a las personas correctas en menos de una hora.',
      button: 'Plantilla de opiniones de clientes →',
    },
    customerSuccess: {
      title: 'Éxito del cliente',
      description:
        'NPS, CSAT, puntuación de riesgo de cancelación y encuestas después de resolver un caso. La lógica condicional lleva automáticamente a detractores y promotores al seguimiento correcto.',
      button: 'Plantilla de satisfacción del cliente →',
    },
    research: {
      title: 'Investigación',
      description:
        'Haz estudios de mercado, encuestas de selección de participantes y seguimiento de grupos a lo largo del tiempo. La IA te ayuda a evitar los cuatro sesgos más comunes (preguntas sugestivas, dobles, absolutas y prescriptivas) antes de publicar.',
      button: 'Plantilla de comportamiento del consumidor →',
    },
    education: {
      title: 'Docentes y capacitadores',
      description:
        'Opiniones sobre el curso, evaluación de docentes, evaluación después de una capacitación y reflexión de fin de período. Convierte la misma encuesta en un quiz con un clic cuando necesites puntuar las respuestas.',
      button: 'Plantilla de evaluación de cursos →',
    },
  },

  templates: {
    eyebrow: 'Plantillas',
    title: 'Más de 100 plantillas de encuestas que ya pasan el control de sesgo',
    description:
      'Cada plantilla es una encuesta real que hemos publicado o que sigue una referencia publicada. Elige una, pega un prompt para adaptarla y envíala. Las plantillas están en inglés.',
    csat: 'Encuesta de satisfacción del cliente (CSAT)',
    nps: 'Encuesta Net Promoter Score (NPS), guía en inglés',
    engagement: 'Encuesta de compromiso de empleados',
    feedback: 'Encuesta de opiniones de clientes',
    brand: 'Encuesta de reconocimiento de marca',
    course: 'Encuesta de evaluación de cursos',
    button: 'Ver las más de 100 plantillas de encuestas →',
  },

  privacy: {
    eyebrow: 'Privacidad y datos',
    title: 'Los datos de tus encuestas son tuyos. No entrenamos IA con ellos.',
    paragraphs: [
      'Los Datos del Cliente que envías a Formester no se usan para entrenar modelos de IA, mostrar anuncios, hacer analítica ni alimentar acciones de marketing. Está escrito en la sección 4.4 de nuestro Data Processing Addendum (DPA), no escondido en un artículo de ayuda. El motor de IA que redacta tus preguntas es Google Gemini, y aparece en la lista de subencargados de nuestro DPA para que puedas comprobarlo en 30 segundos.',
      'Tu cuenta está cifrada en reposo, tus respuestas viajan por TLS y los datos de pago tienen una capa adicional de AES-256 a través de Stripe. Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO 27001, y lo decimos en la página de seguridad en lugar de insinuar lo contrario. Para trabajos que requieren HIPAA, firmamos un BAA en el [plan Enterprise](/enterprise/).',
    ],
    quoteLabel: 'Sección 4.4 del DPA · enero de 2026',
    quote:
      '“Formester no usará los Datos del Cliente con fines de analítica, publicidad, marketing ni entrenamiento de modelos de inteligencia artificial o aprendizaje automático, salvo en lo estrictamente necesario para prestar los Servicios.”',
    quoteSource: 'Formester Data Processing Addendum (DPA), vigente desde enero de 2026. Traducido del inglés.',
    dpaLink: 'Leer el DPA →',
    securityLink: 'Resumen de seguridad →',
  },

  api: {
    eyebrow: 'Pensado para trabajar con IA',
    title: 'Las respuestas de tus encuestas, listas para la IA que ya usas',
    description:
      'Cada encuesta de Formester incluye una API REST y un servidor MCP, así que las respuestas no se quedan en un CSV. Lleva el NPS a tu agente de éxito del cliente. Envía el eNPS a tu copiloto de RR. HH. Nadie más en esta lista ofrece MCP.',
    mcp: {
      badge: 'Servidor MCP',
      title: 'Conecta Formester con Claude, ChatGPT o cualquier modelo compatible con MCP',
      chips: ['Claude', 'ChatGPT', 'Agentes propios'],
      description:
        'Conecta Formester con cualquier modelo compatible con MCP y deja que lea tus respuestas directamente. Pregúntale a Claude “¿qué dijeron los detractores el trimestre pasado?”, o haz que un agente propio avise al ejecutivo de cuenta de turno cuando llega un CSAT bajo. La misma integración sirve para copilotos de RR. HH. que siguen el eNPS en tiempo real.',
      button: 'Leer la documentación de MCP (en inglés) →',
    },
    rest: {
      badge: 'API REST v2',
      title: 'O desarrolla directamente sobre la API REST',
      chips: ['Token de autoservicio', 'Acceso por organización', 'Plan Business o superior'],
      description:
        'Lleva las respuestas a tu almacén de datos, envía desde tu CRM enlaces a encuestas prellenadas o crea tu propio proceso de analítica. Obtén tu token en app.formester.com/api en dos clics. Sin tickets de soporte y sin esperas.',
      button: 'Leer la documentación de la API (en inglés) →',
    },
  },

  testimonials: {
    title: 'Testimonios',
    note: 'Los testimonios se tradujeron del inglés.',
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
    title: '¿Quieres crear tu próxima encuesta?',
    description: 'Accede a IA avanzada, formularios ilimitados y más. Consulta los detalles en la página de precios.',
    button: 'Empezar gratis',
  },

  tools: {
    eyebrow: 'Más de Formester',
    title: 'Más herramientas de IA de Formester',
    description: 'El mismo motor, aplicado a otras cuatro cosas que seguramente también necesitas crear hoy.',
    button: 'Ver más →',
    forms: {
      title: 'Generador de formularios con IA',
      description: 'Crea cualquier formulario (captación de leads, inscripción, ingreso) con un prompt o un PDF.',
    },
    quizzes: {
      title: 'Creador de quizzes con IA',
      description: 'Quizzes con calificación automática, puntos ponderados, temporizadores y recorridos por resultado.',
    },
    multilingual: {
      title: 'Formularios multilingües con IA',
      description: 'Un formulario de origen, más de 180 idiomas, siempre al día.',
    },
    logic: {
      title: 'Lógica condicional con IA',
      description: 'Crea recorridos con lógica condicional a partir de una descripción en lenguaje normal.',
    },
  },

  // FaqSection shows plain text, so the answers have no links.
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Cómo ayuda la IA a crear encuestas?',
        answer:
          'La IA de Formester genera preguntas adecuadas, mejora la estructura y crea encuestas listas para usar a partir de lo que le das.',
      },
      {
        question: '¿Puedo editar las preguntas de la encuesta que genera la IA?',
        answer:
          'Sí. Puedes personalizar las preguntas por completo, agregar otras y ajustar el diseño en cualquier momento.',
      },
      {
        question: '¿Es gratis crear encuestas con la IA de Formester?',
        answer:
          'Sí. Puedes usar gratis las funciones básicas de encuestas con IA. Las herramientas avanzadas están en los planes de pago.',
      },
      {
        question: '¿Puedo convertir mi encuesta en un quiz o una votación?',
        answer:
          'Sí, las dos cosas. En el mismo editor, una encuesta se convierte en un quiz con puntuación, con puntos ponderados, nota mínima y temporizador. Con un clic, se convierte en una votación de una sola pregunta para insertar en redes sociales o en un popover con pestaña lateral.',
      },
      {
        question: '¿Qué acepta el generador de encuestas con IA?',
        answer:
          'Tres cosas. Un prompt en texto simple (escribe lo que necesitas con tus palabras), una lista de preguntas (Formester las reordena, edita y estructura) o un PDF con el brief (la IA lee el archivo y redacta preguntas a partir de tu propio material). Hoy no acepta DOCX, PowerPoint, imágenes ni URL públicas.',
      },
      {
        question: '¿Qué tipos de preguntas genera la IA?',
        answer:
          'Opción múltiple, opción única y lista desplegable. Verdadero o falso se crea como opción única con Verdadero y Falso como las dos opciones. Las preguntas abiertas, las escalas, las calificaciones, el NPS y las fechas se agregan en el editor con un clic.',
      },
      {
        question: '¿Qué incluye realmente el plan gratuito?',
        answer: `Formularios ilimitados, respuestas ilimitadas, el generador de encuestas con IA, todos los tipos de campo, análisis de abandono y cobro de pagos. Las encuestas del plan gratuito muestran la marca de Formester. Puedes quitarla desde el plan Personal, por ${personalMonthly.price} al mes (dólares estadounidenses).`,
      },
      {
        question: '¿Qué hace Formester con los datos que le doy a la IA?',
        answer:
          'Los Datos del Cliente no se usan para entrenar modelos de IA, mostrar anuncios, hacer marketing ni alimentar analítica, según la sección 4.4 de nuestro DPA. El motor de IA es Google Gemini, que aparece en la lista de subencargados del mismo DPA. Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Los datos viajan por TLS, están cifrados en reposo y los de pago tienen una capa adicional de AES-256 a través de Stripe.',
      },
      {
        question: '¿Cómo comparto una encuesta creada con IA?',
        answer:
          'Tienes tres opciones: un enlace público (con contraseña opcional), un código QR (se descarga en PNG, JPEG o SVG y puedes cambiar el color) o un código para insertarla con seis diseños: estándar, ventana emergente, barra lateral, pestaña lateral, popover y pantalla completa. El enlace lo puedes enviar por correo, redes sociales o tu sitio web. La encuesta insertada funciona en Webflow, WordPress, Wix, Shopify, Canva o cualquier HTML propio.',
      },
      {
        question: '¿Puedo hacer una encuesta en otro idioma?',
        answer:
          'Sí. La traducción con IA admite más de 180 idiomas a partir de una sola encuesta, y las traducciones se mantienen al día si editas la original. También puedes traducir a mano campo por campo si quieres controlar por completo la redacción.',
      },
      {
        question: '¿Qué integraciones se activan automáticamente con cada respuesta nueva?',
        answer:
          'Nativas: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 y GTM. Los webhooks se activan cuando un envío se crea, se actualiza o se elimina. Zapier cubre todo lo demás con más de 1.000 apps. También puedes prellenar encuestas con datos de Google Sheets, Airtable, Notion, Excel y la mayoría de los CRM.',
      },
      {
        question: '¿Qué tan precisas son las preguntas de encuesta generadas con IA?',
        answer:
          'Un estudio de 2025 en BMC Medical Education encontró que el 22% de las preguntas redactadas con IA en las que hay que elegir la mejor respuesta se podía usar tal cual, el 47% necesitaba cambios menores y el 31% había que rehacerlo por completo. Otro estudio de 2025, en Current Psychology, encontró que cerca de dos tercios de las preguntas de encuesta generadas con IA mostraban buenas propiedades psicométricas (cargas factoriales superiores a 0,40) y que un tercio equivalía a instrumentos establecidos escritos por personas. Dicho con honestidad: la IA te da rápido un buen borrador. El editor te da una encuesta que vale la pena enviar.',
      },
      {
        question: '¿Se puede completar una encuesta sin conexión?',
        answer:
          'Sí. Con el modo sin conexión de Formester, las personas pueden completar una encuesta sin internet. Las respuestas se sincronizan automáticamente cuando el dispositivo se vuelve a conectar. Útil para trabajo de campo, encuestas en tiendas, congresos y recolección de datos en zonas rurales.',
      },
    ],
  },
}
