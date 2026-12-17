import { USER_COUNT } from '../../../constants/userCount.es.js'

export default {
  meta: {
    title: 'Generador de exámenes y tests con IA gratis | Formester',
    description:
      'Generador de exámenes con IA gratis: convierte un PDF, un prompt o una URL en un test con tiempo, clave de respuestas, puntos negativos y calificación automática.',
    keywords:
      'generador de exámenes, generador de exámenes con IA, crear test, creador de test, crear examen online, IA para hacer exámenes, preguntas de opción múltiple',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Inicio',
    breadcrumb: 'Generador de exámenes',
    appName: 'Generador de exámenes con IA de Formester',
    appDescription:
      'Convierte un PDF, un prompt o una URL en un examen con puntuación en segundos. Genera preguntas, clave de respuestas y reglas de calificación con IA, y después edita, publica y califica automáticamente en un solo lugar.',
  },

  hero: {
    title: 'Generador de exámenes y tests con IA: de un PDF o un prompt a **un examen con puntuación**',
    description:
      'Crea un test o un examen online. Sube un PDF o tus apuntes, o escribe un prompt como “examen de cumplimiento de RR. HH., 15 preguntas, a partir de la política adjunta”. En segundos tienes un examen completo con la clave de respuestas escrita, listo para ponerle tiempo, calificarlo y compartirlo.',
    button: 'Generar preguntas',
    placeholder:
      'Pega apuntes de clase, un fragmento de una política o material de una capacitación. Generamos las preguntas a partir de lo que pegaste, no de lo que suponemos que es el tema.',
    suggestions: {
      first: {
        label: 'Examen de biología',
        text: 'Crea un examen de biología sobre la célula con 20 preguntas de opción múltiple y 5 de respuesta corta.',
      },
      compliance: {
        label: 'Examen de cumplimiento',
        text: 'Crea un examen de cumplimiento de recursos humanos con 15 preguntas y calificación automática.',
      },
      javascript: {
        label: 'Prueba de JavaScript',
        text: 'Crea una prueba de JavaScript de 30 minutos para un proceso de selección, con 8 preguntas de opción múltiple y calificación automática.',
      },
    },
    footer: [
      'Crea exámenes en segundos',
      'Sin configuración técnica',
      `Lo usan más de ${USER_COUNT} docentes, capacitadores y equipos de formación`,
    ],
  },

  trustBadges: {
    title: `Más de ${USER_COUNT} empresas, docentes y profesionales de marketing de todo el mundo confían en nosotros`,
  },

  demos: {
    eyebrow: 'En la práctica',
    title: 'Míralo funcionar con tres ejemplos reales',
    description:
      'Tres materiales de partida, tres exámenes distintos, la misma herramienta. Abajo están las primeras preguntas que generó cada uno, traducidas del inglés. Haz clic para responder la versión completa.',
    sourceLabel: 'Fuente:',
    outputLabel: 'Resultado:',
    questions: 'preguntas',
    seconds: (seconds) => `${seconds} s`,
    generation: 'generación',
    questionNumber: (number, count) => `Pregunta ${number} de ${count}`,
    multipleChoice: 'Opción múltiple',
    shortAnswer: 'Respuesta corta',
    modelAnswer: 'Respuesta modelo:',
    button: 'Hacer el examen completo (en inglés)',
    biology: {
      kind: 'Clase',
      title: 'Examen parcial de biología: la célula',
      source: 'Prompt simple de IA',
      output: '20 preguntas de opción múltiple y 5 de respuesta corta',
      description:
        'Vista previa de las tres primeras preguntas. El examen completo tiene 20 preguntas de opción múltiple y 5 de respuesta corta, con clave de respuestas y puntos por pregunta.',
      organelle: {
        question:
          '¿Qué orgánulo es el principal responsable de producir el ATP de la célula mediante la fosforilación oxidativa?',
        options: ['El núcleo', 'La mitocondria', 'El aparato de Golgi', 'El retículo endoplasmático liso'],
      },
      plantCell: {
        question:
          'Se coloca una célula vegetal en agua destilada y se observa que se hincha, pero no estalla. ¿Qué estructura lo explica mejor?',
        options: [
          'La membrana plasmática',
          'La vacuola central',
          'La pared celular rígida de celulosa',
          'La envoltura del cloroplasto',
        ],
      },
      membrane: {
        question:
          'Explica cómo se relaciona la estructura plegada de la membrana interna de la mitocondria con su función en la producción de ATP. De dos a tres oraciones.',
        placeholder:
          'Aquí escriben su respuesta los estudiantes. La revisión asistida por IA sugiere una puntuación según la rúbrica.',
        answer:
          'Las crestas pliegan la membrana interna, de modo que su superficie es grande en relación con el volumen. Así caben más complejos de la cadena de transporte de electrones y más ATP sintasa, y cada mitocondria produce más ATP.',
      },
      moreCount: '22 preguntas más',
      more: 'en el examen completo, incluidas cuatro más de respuesta corta.',
    },
    compliance: {
      kind: 'Empresa',
      title: 'Examen de cumplimiento de RR. HH. contra el acoso',
      source: 'Prompt simple de IA',
      output: '20 preguntas de opción múltiple y 5 de respuesta corta',
      description:
        'Vista previa de las tres primeras preguntas. El examen completo tiene 20 preguntas de opción múltiple y 5 de respuesta corta, y se califica automáticamente con la clave de respuestas.',
      definition: {
        question:
          '¿Cuál de las siguientes opciones describe mejor el acoso laboral según una política habitual de empresa?',
        options: [
          'Un único cumplido amable sobre la presentación de un colega',
          'Comentarios repetidos y no deseados sobre la apariencia o la identidad de un colega',
          'Preguntarle a un colega cómo estuvo su fin de semana',
          'No estar de acuerdo con el enfoque de un colega en una reunión',
        ],
      },
      firstStep: {
        question: 'Si presencias algo que crees que es acoso en el trabajo, el primer paso recomendado es:',
        options: [
          'Enfrentar a solas a la persona señalada',
          'Publicar el incidente en una red social pública',
          'Denunciarlo por el canal interno designado',
          'Esperar a ver si la conducta se repite antes de actuar',
        ],
      },
      teamLead: {
        question:
          'Una líder de equipo escucha a una de las personas a su cargo hacer repetidamente comentarios no deseados sobre el acento de un colega. Describe, en orden, los dos pasos que debería seguir. De dos a tres oraciones.',
        placeholder:
          'Aquí escriben su respuesta los empleados. La revisión asistida por IA sugiere una puntuación y RR. HH. puede cambiarla antes de publicar los resultados.',
        answer:
          'Primero, detener la conducta en el momento: nombrarla y pedir que pare. Segundo, denunciarla por el canal interno designado en el plazo de un día hábil para que RR. HH. pueda investigar.',
      },
      moreCount: '22 preguntas más',
      more: 'en el examen completo, incluidas cuatro más de respuesta corta.',
    },
    football: {
      kind: 'Entrenamiento',
      title: 'Fútbol sub-15: repaso después del entrenamiento',
      source: 'Notas pegadas de una semana de entrenamiento',
      output: '10 preguntas de opción múltiple, 5 minutos',
      description:
        'Vista previa de las tres primeras preguntas. El quiz completo tiene 10 preguntas de opción múltiple y cinco minutos de tiempo, y está pensado para ver quién entendió los conceptos tácticos de la semana.',
      wingers: {
        question: 'En un 4-3-3, la tarea principal de los dos extremos en juego abierto es:',
        options: [
          'Defender el centro del campo cuando perdemos la posesión',
          'Retroceder solo en las jugadas a balón parado',
          'Abrir la defensa rival hacia las bandas y enviar centros al área',
          'Sumarse a la línea de cuatro para formar una de cinco',
        ],
      },
      pressing: {
        question:
          'En el ejercicio de presión del miércoles, la señal para que los tres de arriba presionaran a la defensa rival era:',
        options: [
          'Cada vez que el portero rival tiene el balón',
          'Un pase atrás a un defensa o un mal primer control',
          'Cuando el delantero rival baja a recibir',
          'Siempre que el árbitro pita',
        ],
      },
      underPressure: {
        question:
          'Recibes el balón en tu propio campo y dos rivales te presionan al mismo tiempo. Según los puntos trabajados esta semana, la primera opción debería ser:',
        options: [
          'Echarlo fuera para volver a empezar con un saque de banda',
          'Intentar regatear a los dos rivales',
          'Hacer una pared con el compañero libre más cercano para superar la presión',
          'Lanzar un balón largo sin importar dónde están los compañeros',
        ],
      },
      moreCount: '7 preguntas más',
      more: 'en el quiz completo, cada una ligada a un ejercicio que hizo el equipo esta semana.',
    },
  },

  inputs: {
    eyebrow: 'De un vistazo',
    title: 'Material de partida y tipos de preguntas',
    description: 'La lista honesta. Sin funciones escondidas en una página de precios.',
    upload: {
      title: 'Qué puedes subir',
      label: 'Material de partida',
      description:
        'PDF, DOCX, PPTX, TXT, texto pegado, prompts, URL y enlaces a clases en YouTube. Hasta 100 páginas o 50 MB por archivo en el plan Free. 500 páginas en los planes de pago.',
      pills: ['PDF', 'DOCX', 'PPTX', 'TXT', 'URL', 'YouTube', 'Prompt'],
    },
    questionTypes: {
      title: 'Qué tipos de preguntas recibes',
      label: 'Formatos de salida',
      description:
        'Opción múltiple, verdadero o falso, completar espacios, respuesta corta, relacionar columnas, numéricas y abiertas. Mezcla tipos de preguntas en un mismo examen, define los puntos de cada una y obtén la clave de respuestas antes de publicar.',
      pills: [
        'Opción múltiple',
        'Verdadero o falso',
        'Completar espacios',
        'Respuesta corta',
        'Relacionar columnas',
        'Numérica',
        'Abierta',
      ],
    },
    languages: {
      title: 'Idiomas',
      label: 'Resultado',
      description:
        'Más de 180 idiomas, entre ellos inglés, español, francés, hindi, árabe, mandarín, japonés, alemán, portugués y turco.',
    },
  },

  quality: {
    eyebrow: 'Calidad de las preguntas',
    title: 'Exámenes con preguntas listas para usar, sin revisarlas línea por línea',
    paragraphs: [
      'Cuando la IA redacta un examen, elige el tipo adecuado para cada pregunta, escribe distractores creíbles en lugar de opciones de relleno y define la clave de respuestas sobre la marcha. Las preguntas de opción múltiple tienen cuatro opciones, de las que dos son candidatas reales, no una correcta y tres bromas. Las de respuesta corta llevan un criterio claro de lo que se acepta. Las de verdadero o falso evitan la trampa de la doble negación. Son las pequeñas decisiones que quien diseña un examen suele tomar a mano en cada pregunta.',
      'Cada borrador llega al editor de Formester, nunca como un resultado cerrado. Reescribe el enunciado, cambia un distractor, ajusta la dificultad, vuelve a generar una sola pregunta o corrige la clave de respuestas. La IA se encarga del 80% más obvio, y en el editor tú aplicas tu criterio al 20% restante.',
    ],
    listLabel: 'De qué se encarga la IA automáticamente',
    listTitle: 'Cinco decisiones que no tienes que tomar',
    wrongAnswers: {
      name: 'Distractores creíbles',
      text: ' en cada pregunta de opción múltiple, en lugar de opciones de relleno que se descartan a simple vista.',
    },
    answerKey: {
      name: 'Clave de respuestas definida al escribir las preguntas',
      text: ', para que no tengas que rehacerla después de editarlas.',
    },
    difficulty: {
      name: 'Mezcla de dificultad',
      text: ' en todo el examen (fácil, media y difícil), para que las notas se distribuyan como en un examen de verdad.',
    },
    questionTypes: {
      name: 'Variedad de preguntas',
      text: ' entre opción múltiple, verdadero o falso, respuesta corta y relacionar columnas, en lugar de 20 de opción múltiple seguidas.',
    },
    cueWords: {
      name: 'Palabras que dan pistas, señaladas',
      text: ' (“siempre”, “nunca”, “todas las anteriores”), porque delatan la respuesta antes de leer las opciones.',
    },
  },

  steps: {
    title: 'Cómo crear un examen en segundos',
    description:
      'Crea y publica rápidamente un examen completo con IA. Sigue estos pasos sencillos para generar preguntas, personalizar tu examen y empezar a recibir respuestas sin trabajo manual.',
    generate: {
      title: 'Genera el examen con IA',
      description_markdown:
        'Inicia sesión, haz clic en **New Form** y elige **AI Quiz**. Escribe tu prompt, por ejemplo “Genera un examen sobre el cambio climático”, y haz clic en **Generate**.',
      imageAlt: 'Captura del creador de quizzes con IA de Formester',
    },
    customize: {
      title: 'Personaliza tu examen',
      description_markdown:
        'Edita el diseño, agrega o quita preguntas, o cambia el tipo de pregunta. Puedes **[insertar imágenes y videos (en inglés)](/blog/how-to-upload-photo-to-online-form/)**, o preguntas de verdadero o falso y de opción múltiple.',
      imageAlt: 'Captura del editor de formularios de Formester',
    },
    design: {
      title: 'Diseña tu examen',
      description_markdown:
        'Revisa el resultado. Vuelve a generar una sola pregunta, cambia un distractor, corrige una respuesta o ajusta los puntos. Agrega una introducción, un límite de tiempo, una nota mínima y lógica condicional. Aplica un [tema ya preparado](/features/branding-kit/) de tu kit de marca para que el examen parezca de tu escuela y no de un software genérico.',
      imageAlt: 'Captura de la pantalla de diseño de Formester',
    },
    scoring: {
      title: 'Configura la puntuación o los resultados',
      description_markdown:
        'Para automatizar la puntuación, ve a la pestaña **“Advanced”**. Usa la función **“Scored Quiz”** para asignar puntos a cada respuesta de cada pregunta.\n\nSi quieres mostrar páginas de agradecimiento distintas según las respuestas, usa la función **[“Outcome Quiz” (en inglés)](/blog/how-to-create-an-outcome-quiz/)**.',
      imageAlt: 'Captura de la configuración de puntos de Formester',
    },
    publish: {
      title: 'Publica y comparte',
      description_markdown:
        'Cuando te guste el diseño y el funcionamiento del examen, haz clic en **Publish**. Después ve a la pestaña **Share** para ajustar las opciones.\n\nAhí puedes **[limitar la fecha, la hora y la cantidad de envíos](/features/form-limiter/)**. Para compartir el examen, solo copia el enlace y envíalo a quienes lo van a hacer por redes sociales.',
      imageAlt: 'Captura de la pantalla para publicar en Formester',
    },
    analyze: {
      title: 'Analiza los resultados',
      description_markdown:
        'Para analizar los resultados, ve a la pestaña **Results** y consulta las respuestas de los participantes. Después puedes exportarlas a un archivo CSV o **[conectar Google Sheets](/integrations/google-sheets/)**.',
      imageAlt: 'Captura de la analítica de Formester',
    },
  },

  whyPick: {
    eyebrow: 'Por qué Formester',
    title: 'Por qué docentes y capacitadores eligen Formester como generador de exámenes con IA',
    description:
      'Seis razones por las que vuelven docentes y responsables de capacitación. Salen de cómo se usa realmente el producto, no de una lista de funciones.',
    freePlan: {
      title: 'Generador de exámenes con IA en el plan Free',
      description:
        'Genera un examen completo con un prompt, el PDF de un temario o una lista de preguntas antes de decidir si quieres pagar. También puedes [convertir ese mismo material en un formulario editable con IA](/ai-form-generator/#ai-form-builder). Sin tarjeta de crédito, sin período de prueba que venza y sin marca de agua en el examen impreso.',
    },
    answerKey: {
      title: 'La clave de respuestas se crea con las preguntas',
      description:
        'La calificación se prepara al mismo tiempo que las preguntas. Edita un enunciado, cambia un distractor o corrige la clave ahí mismo. La puntuación se calcula al enviar. Sin hojas de cálculo, sin rúbricas a mano y sin rehacer la hoja de respuestas a medianoche antes de la clase.',
    },
    questionTypes: {
      title: 'Varios tipos de preguntas en un mismo examen',
      description:
        'Opción múltiple, verdadero o falso, respuesta corta y relacionar columnas conviven en el mismo examen. La IA elige el tipo adecuado para cada pregunta en lugar de poner 20 de opción múltiple seguidas.',
    },
    editable: {
      title: 'Todos los borradores se pueden editar',
      description:
        'Lo que genera la IA es el primer borrador, nunca la última palabra. Reescribe un enunciado, vuelve a generar una pregunta, cambia la dificultad, sustituye un distractor o parte de una plantilla. Nada queda fijo.',
    },
    routing: {
      title: 'Recorridos según la puntuación con lógica condicional',
      description:
        'Lleva a material de refuerzo a quien saque menos de 60%, a [un certificado (en inglés)](/blog/how-to-pre-fill-forms-for-certificates-and-feedback/) a quien apruebe y al siguiente módulo a quien lo haga perfecto. El plan Personal incluye toda la lógica condicional.',
    },
    privacy: {
      title: 'Los datos de los estudiantes son solo de los estudiantes',
      description:
        'Las respuestas de los exámenes no se usan para entrenar modelos de IA, mostrar anuncios ni alimentar analítica. Está escrito en la sección 4.4 de nuestro DPA. Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Datos cifrados en reposo, TLS en tránsito y listos para auditoría a pedido.',
    },
  },

  exam: {
    eyebrow: 'Creador de exámenes',
    title: 'Úsalo como un examen, no solo como un quiz',
    description:
      'Un quiz de práctica puede ser informal. Un examen parcial o de certificación, no. Cuando la nota cuenta, necesitas un reloj, una forma justa de tratar las respuestas al azar y un horario fijo para hacerlo. Formester te da todo eso en el mismo examen que acabas de generar. ¿Quieres un quiz de práctica más ligero? Prueba el [creador de quizzes con IA](/ai-quiz-maker/).',
    timer: {
      title: 'Un temporizador que empieza donde tú quieras',
      before: 'Activa',
      setting: 'Timed Submissions',
      after:
        'en la configuración del formulario y da dos horas, 40 minutos o el tiempo que necesites. Elige la página en la que empieza a correr el reloj, para que la página de instrucciones no consuma tiempo del examen.',
    },
    negativeMarking: {
      title: 'Puntos negativos por responder al azar',
      description:
        'Dale un punto a la opción correcta y resta uno por la incorrecta. Quien responde al azar pierde puntos, así que la nota muestra lo que realmente sabe. [Mira cómo configurar un examen con tiempo y puntos negativos (en inglés)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
    },
    sections: {
      title: 'Secciones y un horario fijo de examen',
      description:
        'Pon cada materia en su propia página, como matemáticas, ciencias e inglés. Después [programa cuándo se abre y se cierra el examen](/features/form-limiter/), para que nadie entregue fuera de plazo. En ensayos y respuestas cortas, la [calificación con IA](/ai-grading-software/) sugiere una puntuación que puedes aceptar o cambiar.',
    },
  },

  audience: {
    title: 'Quién usa el generador de exámenes con IA de Formester',
    description:
      'Cada examen tiene una función. Así encaja Formester en las que más vemos. Las plantillas están en inglés.',
    teachers: {
      title: 'Docentes y profesores universitarios',
      description:
        'Sube el capítulo que acabas de enseñar. Sal con un examen parcial de veinte preguntas, etiquetado según la taxonomía de Bloom y vinculado a los números de página que subiste. Expórtalo a Google Forms, Canvas o Moodle antes de que suene el timbre.',
      button: 'Ver nuestras plantillas de quiz',
    },
    corporate: {
      title: 'Capacitación en empresas',
      description:
        'Sube la política contra el acoso de cuarenta páginas que nadie lee. Recibe un examen de cumplimiento de quince preguntas escrito de verdad a partir de la política, no de una plantilla genérica. Cambia las preguntas según el puesto, califica automáticamente y envía el aprobado o no aprobado directo a tu LMS para que RR. HH. no tenga que perseguir a nadie.',
      button: 'Ver nuestras plantillas de formularios de capacitación',
    },
    recruiters: {
      title: 'Reclutamiento y selección',
      description:
        'Evalúa candidatos con una prueba de habilidades específica para el puesto, creada a partir de tu descripción del puesto o tu rúbrica de entrevista. Califica las respuestas cortas con revisión asistida por IA. Haz tu preselección en una sola vista.',
      button: 'Ver nuestras plantillas de evaluación de habilidades',
    },
    coaches: {
      title: 'Coaches y bootcamps',
      description:
        'Sube las notas de la sesión de la semana. Recibe una comprobación de diez preguntas para compartir por Slack o WhatsApp y sigue en vivo quién la termina. Vas a detectar a las dos personas que no entendieron el mismo concepto antes de la práctica de la próxima semana.',
    },
    students: {
      title: 'Estudiantes y autodidactas',
      description:
        'Pega los apuntes de una semana de clases. Recibe un examen de práctica con explicaciones. Puedes repetirlo, cambiar el orden de las preguntas y marcar las que todavía respondes mal. Gratis para siempre en el plan básico.',
    },
  },

  developers: {
    eyebrow: 'Para desarrolladores',
    title: 'Los resultados de tus exámenes, listos para la IA que ya usas',
    description:
      'Cada examen de Formester incluye una API REST y un servidor MCP, así que las notas no se quedan en un CSV. Lleva los resultados a tu LMS. Envía los datos de cada pregunta a un copiloto para la enseñanza. Nadie más en esta lista ofrece MCP.',
    mcp: {
      badge: 'Servidor MCP',
      title: 'Conecta Formester con Claude, ChatGPT o cualquier modelo compatible con MCP',
      chips: ['Claude', 'ChatGPT', 'Agentes propios'],
      description:
        'Conecta Formester con cualquier modelo compatible con MCP y deja que lea directamente los resultados de tus exámenes. Pregúntale a Claude “¿qué preguntas les costaron más a los estudiantes este período?”, o haz que un agente propio agrupe a los participantes por rango de puntuación y prepare un plan de refuerzo para el 25% con las notas más bajas.',
      button: 'Leer la documentación de MCP (en inglés) →',
    },
    restApi: {
      badge: 'API REST v2',
      title: 'O desarrolla directamente sobre la API REST',
      chips: ['Token de autoservicio', 'Webhooks', 'Plan Business o superior'],
      description:
        'Envía las notas a tu LMS, lleva el rendimiento por pregunta a tu libro de calificaciones o crea tu propio proceso de analítica que señale a los estudiantes con dificultades. Obtén tu token en app.formester.com/api en dos clics. Sin tickets de soporte y sin esperas.',
      button: 'Leer la documentación de la API (en inglés) →',
    },
  },

  extras: {
    title: 'Hecho para el día del examen, no para el día de la demo',
    autoresponder: {
      title: 'Respuesta automática por correo',
      description_markdown:
        'Con la **[respuesta automática por correo](/features/autoresponder-email/)** puedes enviar automáticamente avisos personalizados por correo SMTP a quienes hacen el examen.\n\nTambién puedes configurar tu propio correo para recibir avisos al instante cuando llegan envíos nuevos.',
      imageAlt: 'Captura de la respuesta automática por correo de Formester',
    },
    qrCode: {
      title: 'Generador de códigos QR',
      description_markdown:
        'Si quieres crear un código QR único para este examen, usa el **[generador de códigos QR integrado](/features/qr-code-generator/)** y compártelo con los demás.\n\nEncuentras esta función en la configuración de **“Share”**. Solo descarga el código QR generado y compártelo con quienes hacen el examen.',
      imageAlt: 'Captura del generador de códigos QR de Formester',
    },
    offline: {
      title: 'Funciona sin conexión cuando falla el wifi',
      description_markdown:
        'Activa los [formularios sin conexión](/features/offline-forms/) y el examen sigue funcionando aunque se caiga internet. Los envíos quedan en cola en el dispositivo y se sincronizan en cuanto vuelve la conexión. Útil para capacitaciones en campo, evaluaciones fuera de la oficina y cualquier salón donde el router elige el peor momento para fallar.',
      imageAlt: 'Captura de la función sin conexión de Formester',
    },
    submissions: {
      title: 'Control de envíos pensado para el horario real de una clase',
      description_markdown:
        'Define el horario exacto en que tu examen está disponible y limita el total de envíos para que no te llegue una avalancha después del timbre. La [verificación de correo](/features/email-verification/) comprueba que cada envío venga de una dirección real que esperas. La protección contra spam bloquea los bots antes de que ocupen un lugar.',
      imageAlt: 'Control de envíos pensado para el horario real de una clase',
    },
  },

  privacy: {
    eyebrow: 'Privacidad y propiedad de los datos',
    title: 'Tu contenido no se usa para entrenar ninguna IA. Ni la tuya, ni la nuestra, ni la de terceros.',
    paragraphs: [
      'Cuando subes un PDF, pegas un prompt o generas un examen, ese contenido se usa para generar tu examen y para nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google Gemini que usamos para las funciones de IA tiene el mismo límite.',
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
    title: 'Qué opinan los usuarios de Formester',
    note: 'Los testimonios se tradujeron del inglés.',
    thibaud: 'Me gusta mucho Formester. Es limpio y directo, y hace bien lo que tiene que hacer.',
    jilson:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
    costanza:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
    deepika:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Además, los formularios son muy fáciles de usar y funcionan en celular y en computadora. También nos permite crear nuestros propios temas. En las encuestas se pueden subir archivos. Me encanta lo sencillo que es crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
    chris:
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la lanzaron en cuestión de horas. Un soporte excelente, claramente mejor que el de Jotform.',
    michele:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
    alex: 'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
  },

  more: {
    title: 'Más de Formester para docentes y capacitadores',
    description:
      'Crea algo más que exámenes. Plantillas y guías para completar tus evaluaciones. Las plantillas están en inglés.',
    quizMaker: 'Nuestro creador de quizzes con calificación automática',
    questionnaire: 'Crear encuestas y cuestionarios online',
    quizTemplates: 'Plantillas de quiz listas para usar',
    schools: 'Formularios para escuelas y universidades',
    training: 'Formularios de capacitación',
    skills: 'Plantilla de evaluación de habilidades de empleados',
    teacherTools: 'Los mejores creadores de quizzes para docentes (en inglés)',
    assessments: 'Formester para capacitación y evaluaciones',
  },

  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        category: 'Preguntas generales',
        question: '¿Qué es un generador de exámenes con IA?',
        answer:
          'Un generador de exámenes con IA es una herramienta que te ayuda a crear exámenes completos automáticamente. Solo escribes un tema o un prompt corto, y el sistema crea las preguntas, las opciones y las reglas de puntuación por ti. Ahorra tiempo y te evita escribir cada pregunta a mano.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Puedo usar Formester para crear exámenes?',
        answer:
          'Sí. Genera las preguntas a partir de tu temario, tus apuntes o un PDF y divide el examen en secciones de una página cada una. Define un límite de tiempo, agrega puntos negativos si quieres desalentar las respuestas al azar y [programa cuándo se abre y se cierra el examen](/features/form-limiter/). Formester califica las preguntas objetivas al enviar, y la [calificación con IA](/ai-grading-software/) ayuda con las respuestas escritas.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Hay un creador de exámenes online gratis para docentes?',
        answer:
          'Sí. Empezar con Formester es gratis. Los docentes pueden generar un examen a partir de apuntes o un PDF, agregar un temporizador y secciones, y compartirlo como un enlace. Las preguntas objetivas se califican automáticamente, y la [calificación con IA](/ai-grading-software/) sugiere puntuaciones para las respuestas escritas.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Cuál es la diferencia entre un examen y un quiz?',
        answer:
          'Un quiz suele ser corto y tener poco peso. Un test o examen cuenta para la nota, así que necesita un temporizador, reglas de puntuación y un horario fijo. Con Formester puedes hacer los dos. Para quizzes de práctica cortos, mira el [creador de quizzes con IA](/ai-quiz-maker/).',
      },
      {
        category: 'Preguntas generales',
        question: '¿Cómo funciona un generador de exámenes con IA?',
        answer:
          'Escribes un tema, como “examen de álgebra básica” o “quiz de seguridad laboral”. La IA analiza lo que escribiste y genera preguntas relevantes con opciones de respuesta. Después puedes editar las preguntas, ajustar la dificultad, definir los puntos y publicar el examen.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Quién puede usar una IA para hacer exámenes?',
        answer:
          'Docentes, estudiantes, capacitadores, equipos de RR. HH. y empresas. Le sirve a cualquiera que necesite evaluaciones rápidas, confiables y con puntuación automática.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Puedo crear un test sin programar?',
        answer:
          'Sí. Puedes crear y publicar un test online completo sin escribir código. Todo funciona en una interfaz sencilla donde escribes un tema, revisas las preguntas generadas y personalizas lo que necesites.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Qué formatos de archivo puedo subir?',
        answer:
          'PDF y TXT, hasta 100 páginas o 50 MB por archivo en el plan Free. También puedes pegar texto, poner una URL o usar formularios de otras plataformas como Jotform, Typeform o Google Forms. Combina fuentes si tu examen tiene que cubrir más de un documento.',
      },
      {
        category: 'Preguntas generales',
        question: '¿El generador de exámenes con IA es gratis?',
        answer:
          'Sí. El generador de exámenes con IA de Formester es gratis. No necesitas tarjeta de crédito para registrarte, y puedes generar y publicar exámenes en el plan Free. Los planes de pago agregan tu propia marca, integraciones avanzadas y límites de respuestas más altos.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Cuántas preguntas puedo generar con un solo archivo?',
        answer: 'Puedes generar un número ilimitado de preguntas.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Puedo editar las preguntas que genera la IA?',
        answer:
          'Sí. Reescribe cualquier enunciado, cambia un distractor, corrige una respuesta, ajusta los puntos o vuelve a generar una sola pregunta sin tocar las demás. Nada se publica hasta que tú lo publicas.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Qué tipos de preguntas admite?',
        answer:
          'Opción múltiple, verdadero o falso, completar espacios, respuesta corta, relacionar columnas, numéricas y abiertas.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Genera claves de respuestas y reglas de calificación?',
        answer:
          'Sí. Cada examen generado incluye una clave de respuestas, puntos por pregunta y, si quieres, puntuación parcial en las preguntas de varias partes. Las preguntas objetivas se califican automáticamente y las respuestas cortas las calificas con [revisión asistida por IA](/features/quiz-maker-features/). Puedes cambiar cualquier puntuación y dejarle una nota al estudiante.',
      },
      {
        category: 'Preguntas generales',
        question: '¿Qué tan precisas son las preguntas que genera la IA?',
        answer:
          'Cada pregunta se compara con el material que subiste y se señala si no se puede responder a partir de él.',
      },
      {
        category: 'Crear exámenes',
        question: '¿Cómo creo preguntas de opción múltiple con IA?',
        answer:
          'Escribe en el cuadro de arriba el tema y cuántas preguntas quieres, por ejemplo diez preguntas de opción múltiple sobre la Revolución francesa. La IA genera las preguntas con sus opciones y la clave de respuestas. Después revisas todo en el editor, cambias los distractores, ajustas los puntos y compartes el test con un enlace o un código QR.',
      },
      {
        category: 'Crear exámenes',
        question: '¿Puedo poner un límite de tiempo a mi examen?',
        answer:
          'Sí. Activa **Timed Submissions** en **Form Behavior**, define el tiempo en horas, minutos o segundos y elige la página en la que empieza a correr el reloj. En los exámenes puedes combinar el temporizador con puntos negativos. Esta guía muestra las dos cosas: [cómo crear un examen con tiempo y puntos negativos (en inglés)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
      },
      {
        category: 'Crear exámenes',
        question: '¿La IA también genera las respuestas correctas?',
        answer:
          'Sí. El generador de exámenes con IA de Formester no solo crea las preguntas, también sugiere las respuestas correctas.',
      },
      {
        category: 'Crear exámenes',
        question: '¿Se puede pausar el examen y seguir más tarde?',
        answer:
          'Sí, los estudiantes pueden guardar su avance y seguir más tarde. Ideal para exámenes largos o conexiones a internet inestables.',
      },
      {
        category: 'Crear exámenes',
        question: '¿Puedo ver el examen antes de compartirlo?',
        answer:
          'Sí. Antes de publicar, puedes abrir una vista previa del examen generado con IA y ver exactamente cómo lo verán quienes lo hagan.',
      },
      {
        category: 'Crear exámenes',
        question: '¿De quién son los exámenes que creo?',
        answer:
          'Tuyos. Formester no entrena modelos con los archivos que subes ni con los exámenes que generas. Puedes eliminar un examen, un archivo o un espacio de trabajo completo cuando quieras.',
      },
      {
        category: 'Software y herramientas',
        question: '¿Cuál es el mejor generador de exámenes con IA para docentes?',
        answer:
          'Formester es uno de los mejores. Crea exámenes con IA, califica las respuestas automáticamente, admite contenido multimedia y es fácil de usar.',
      },
      {
        category: 'Software y herramientas',
        question: '¿Qué herramienta sirve para crear tu propio quiz?',
        answer:
          'El creador de quizzes con IA de Formester te ayuda a crear tu propio quiz rápidamente. Solo escribe un tema y genera las preguntas, las respuestas y la puntuación.',
      },
      {
        category: 'Software y herramientas',
        question: '¿Cuál es el mejor software para crear exámenes?',
        answer:
          'Formester está entre las mejores herramientas para crear exámenes. Ofrece generación de exámenes con IA, puntuación automática, soporte sin conexión y analítica detallada.',
      },
    ],
  },
}
