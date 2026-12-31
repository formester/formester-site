// Spanish text for shared components. Same keys as en.js (tests/messages.test.mjs
// checks that). Neutral Latin American Spanish with "tú", one version for every
// country. Plan names stay Free, Personal, Business and Enterprise, as in the app.

export default {
  links: {
    // The app has no Spanish yet, so it opens in English until it does.
    signup: 'https://app.formester.com/users/sign_up?locale=es',
    login: 'https://app.formester.com/users/sign_in?locale=es',
  },

  nav: {
    login: 'Ingresar',
    startFree: 'Empezar gratis',
    toggle: 'Abrir o cerrar el menú',
    menuIconAlt: 'Menú',
    short: {
      aiFormGenerator: 'Formularios',
      surveys: 'Encuestas con IA',
      questionnaires: 'Encuestas',
      quizzes: 'Quizzes',
      tests: 'Exámenes',
      pricing: 'Precios',
    },
  },

  footer: {
    tagline:
      'El creador de formularios con IA para equipos que avanzan rápido sin descuidar el cumplimiento normativo.',
    hipaaTitle: 'Ver nuestro estado de cumplimiento de HIPAA',
    hipaaAlt: 'Cumple con HIPAA, verificado por Accountable',
    copyright: (year) => `© ${year} Formester, Inc. Todos los derechos reservados.`,
    legal: {
      dpa: 'DPA',
      privacy: 'Privacidad',
      terms: 'Términos',
      cookies: 'Cookies',
      status: 'Estado',
      security: 'Seguridad',
    },
    short: {
      tools: 'Herramientas',
      polls: 'Votación online',
      fillablePdf: 'PDF rellenable',
      consentForms: 'Consentimiento informado',
      orderForms: 'Formulario de pedido',
      googleFormsAlternative: 'Alternativa a Google Forms',
      compare: 'Comparar',
      contactForms: 'Formulario de contacto',
      contracts: 'Generador de contratos',
      canvaForms: 'Formulario en Canva',
      jotformAlternative: 'Alternativa a Jotform',
      typeformAlternative: 'Alternativa a Typeform',
      surveymonkeyAlternative: 'Alternativa a SurveyMonkey',
      product: 'Producto',
      company: 'Empresa',
      aiFormGenerator: 'Formularios con IA',
      surveys: 'Encuestas con IA',
      questionnaires: 'Crear encuestas',
      quizzes: 'Crear quiz',
      tests: 'Generador de exámenes',
      pricing: 'Precios',
      about: 'Quiénes somos',
      security: 'Seguridad',
      contact: 'Contacto',
      help: 'Centro de ayuda',
      features: 'Funciones',
      featuresOverview: 'Todas las funciones',
      conditionalLogic: 'Lógica condicional',
      fileUpload: 'Subir archivos',
      payments: 'Formularios de pago',
      embedForms: 'Insertar formularios',
      offlineForms: 'Formularios sin conexión',
      autoresponder: 'Respuesta automática',
      eSignature: 'Firma electrónica',
      qrCodes: 'Generador de QR',
      formLimiter: 'Limitar respuestas',
      integrations: 'Integraciones',
      saveAndContinue: 'Guardar y continuar',
      approvals: 'Flujo de aprobación',
      inspection: 'App de inspección',
      grading: 'Corregir exámenes con IA',
      tallyAlternative: 'Alternativa a Tally',
      formstackAlternative: 'Alternativa a Formstack',
    },
  },

  languageSwitcher: {
    label: (language) => `${language}, elegir idioma`,
  },

  languageBar: {
    text: 'Esta página también está disponible en español.',
    cta: 'Ver en español',
    close: 'Cerrar',
  },

  cookieBanner: {
    label: 'Consentimiento de cookies',
    heading: 'Usamos cookies para mejorar tu experiencia',
    text: 'Las cookies nos ayudan a entender el rendimiento del sitio, cómo se usa y qué problemas técnicos tiene. Más información en nuestra',
    policyLink: 'Política de cookies',
    reject: 'Rechazar',
    accept: 'Aceptar',
  },

  callToAction: {
    heading: '¿Quieres crear tu formulario perfecto?',
    description: 'Formester es la forma más fácil de crear formularios, recopilar datos y automatizar tu trabajo',
    button: 'Empieza gratis',
  },

  faq: {
    badge: 'Preguntas frecuentes',
    heading: 'Lo que más nos preguntan.',
    description:
      'Aquí tienes las respuestas a las preguntas más comunes. Si necesitas más ayuda, escribe a nuestro equipo.',
  },

  testimonials: {
    badge: 'Testimonios',
    subheading: 'Descubre lo que dicen nuestros clientes sobre su experiencia con nosotros',
    readMore: 'Leer más',
    readLess: 'Leer menos',
    previous: 'Testimonio anterior',
    next: 'Testimonio siguiente',
    quote: (text) => `“${text}”`,
  },

  trustSeals: {
    label: 'Organizaciones líderes confían en nosotros',
  },

  trustBadges: {
    fiveStars: '5 estrellas',
    fourAndHalfStars: '4,5 estrellas',
  },

  integrations: {
    badge: 'Integraciones',
    heading: 'Se conecta con tus herramientas.',
    description:
      'Conexiones nativas con más de 50 herramientas, además de webhooks y una API tipada para todo lo demás.',
    browseAll: 'Ver todas las integraciones',
  },

  integrationsDirectory: {
    heading: 'Todas las integraciones',
    searchPlaceholder: 'Buscar integraciones…',
    searchLabel: 'Buscar integraciones',
    showing: (n) => `${n} ${n === 1 ? 'integración' : 'integraciones'}`,
    emptyTitle: 'Ninguna integración coincide con tu búsqueda',
    emptyBody: 'Prueba con otro nombre o conéctala con Zapier y webhooks, que cubren más de 8.000 apps.',
    request: 'Solicitar una integración',
  },

  cardCarousel: {
    previous: 'Tarjeta anterior',
    next: 'Tarjeta siguiente',
  },

  cardGrid: {
    learnMore: 'Más información',
  },

  featureShowcase: {
    step: (n) => `PASO ${n}`,
    imageAlt: 'Imagen de la función',
  },

  benefits: {
    iconAlt: 'Icono de la función',
  },

  heroV2: {
    screenshotAlt: 'Panel de Formester',
  },

  templateCard: {
    preview: 'Vista previa',
    useTemplate: 'Usar plantilla',
  },

  templateSection: {
    categories: 'Categorías de plantillas',
    heading: 'Plantillas prediseñadas',
    subheading: 'Empieza rápido con plantillas de formularios listas para usar',
    moreTemplates: 'Más plantillas',
  },

  templatePreview: {
    label: 'Vista previa del formulario',
    banner: 'Esta es una vista previa de solo lectura. Las respuestas no se guardan.',
    badge: 'Modo de vista previa',
    close: 'Cerrar vista previa',
    frameTitle: 'Vista previa completa del formulario',
  },

  aiHero: {
    button: 'Generar formulario',
    placeholder: 'Describe el formulario que necesitas…',
    footer: ['Gratis para siempre', 'Sin tarjeta de crédito', 'Tu prompt es privado'],
    suggestionsTitle: 'Prueba un ejemplo',
    usePrompt: 'Haz clic para usar este prompt',
    templatesText: '¿Prefieres uno ya hecho? Ver plantillas (en inglés)',
    dropFiles: 'Suelta los archivos aquí',
    attach: 'Agregar PDF o imagen',
    removeFile: (name) => `Quitar ${name}`,
    limits: (files, mb) => `Hasta ${files} archivos de ${mb} MB`,
    waitForUploads: 'Espera a que terminen de subir tus archivos',
    promptFirst: 'Escribe primero tu prompt o elige un ejemplo de abajo',
    generating: 'Generando tu formulario…',
    generatingHint: 'Puede tardar un minuto. ¡Ya casi está!',
    progress: (n) => `${n}% completado`,
    tryAnother: 'Probar otro',
    saveNote: '¿Aún no tienes cuenta? Guarda tu formulario y sigue editándolo gratis.',
    saveCta: 'Guardar este formulario gratis',
    quizPreviewNote: 'Vista previa. Envía el test para ver tu puntuación aquí. Tus respuestas y tu puntuación no se guardarán.',
    previewTitle: 'Vista previa del formulario',
    error: 'No pudimos generar tu formulario. Inténtalo de nuevo.',
    uploadErrors: {
      tooMany: (max) => `Máximo ${max} archivos.`,
      unsupported: 'Este tipo de archivo no es compatible. Sube un PDF o una imagen.',
      tooLarge: 'El archivo supera el límite de 10 MB.',
      failed: 'No se pudo subir el archivo. Inténtalo de nuevo.',
    },
  },

  pricing: {
    // Plan names stay English, as in the app.
    plans: {
      free: 'Free',
      personal: 'Personal',
      business: 'Business',
    },
    perMonth: 'al mes',
    letsTalk: 'Hablemos',
    popular: 'Popular',
    mostPopular: 'EL MÁS POPULAR',
    freeForever: 'Gratis para siempre',
    contactSales: 'Contactar a ventas',
    startForFree: 'Empezar gratis',
    getStarted: 'Empezar',
    getStartedTable: 'Empezar',
    included: 'Incluido',
    infoIconAlt: 'Icono de ayuda',
  },

  platform: {
    eyebrow: 'Una plataforma conectada',
    heading: 'Recopila datos una vez. Úsalos en todas partes.',
    description:
      'Recibe datos por formularios o sistemas conectados y úsalos para generar documentos, ejecutar flujos de trabajo y automatizar lo que sigue.',
    tabs: {
      forms: {
        label: 'Formularios',
        cta: 'Ver formularios',
        title: 'Recopila la información correcta de cualquier persona.',
        description:
          'Crea con IA, parte de una plantilla o un PDF y prellena cada formulario con los datos que ya tienes.',
        features: [
          {
            title: 'Crea más rápido',
            description: 'Convierte un prompt, una plantilla o un PDF en un formulario editable en minutos.',
          },
          {
            title: 'Pregunta solo lo importante',
            description: 'Usa lógica y datos existentes para preguntar a cada persona solo lo necesario.',
          },
        ],
      },
      database: {
        label: 'Base de datos',
        cta: 'Ver datos conectados',
        title: 'Reúne los datos de tu negocio y ponlos a trabajar.',
        description:
          'Guarda las respuestas de tus formularios, importa registros de otros sistemas y reutiliza los mismos datos en formularios, documentos, flujos de trabajo y automatizaciones.',
        features: [
          {
            title: 'Reúne tus datos',
            description: 'Combina respuestas de formularios con registros de hojas de cálculo, apps y API.',
          },
          {
            title: 'Úsalos en todas partes',
            description:
              'Prellena formularios, completa documentos e impulsa cada proceso desde una sola base de datos.',
          },
        ],
      },
      documents: {
        label: 'Documentos',
        cta: 'Ver documentos',
        title: 'Convierte datos en vivo en documentos listos para usar.',
        description:
          'Completa contratos, facturas, certificados y PDF con datos de formularios, de la base de datos o de sistemas conectados.',
        features: [
          {
            title: 'Usa tus propias plantillas',
            description: 'Diseña documentos cuidados que sigan tu marca y tu proceso actual.',
          },
          {
            title: 'Genera y entrega',
            description: 'Crea el documento adecuado con datos actuales y envíalo automáticamente.',
          },
        ],
      },
      workflows: {
        label: 'Flujos de trabajo',
        cta: 'Ver flujos de trabajo',
        title: 'Guía a datos y personas en cada paso.',
        description:
          'Crea procesos de varios pasos con formularios, asignaciones, aprobaciones, documentos y decisiones humanas.',
        features: [
          {
            title: 'Coordina a cada participante',
            description: 'Da a cada persona el paso, los datos y la decisión que le tocan en el momento justo.',
          },
          {
            title: 'Conserva todo el contexto',
            description: 'Lleva el mismo registro desde la solicitud hasta la revisión, la aprobación y la entrega.',
          },
        ],
      },
      automations: {
        label: 'Automatizaciones',
        cta: 'Ver automatizaciones',
        title: 'Ejecuta la siguiente acción sin seguimiento manual.',
        description:
          'Responde a envíos de formularios, cambios en registros y eventos de flujos de trabajo con correos, integraciones, acciones de IA y tareas en segundo plano.',
        features: [
          {
            title: 'Responde a cualquier evento',
            description: 'Activa mensajes y acciones a tiempo cada vez que cambien los datos o el estado.',
          },
          {
            title: 'Conecta cada sistema',
            description: 'Envía datos a las apps y API que tu negocio ya usa.',
          },
        ],
      },
    },
    formsMock: {
      ai: 'IA',
      prompt: 'Crea un formulario de alta',
      title: 'Alta de clientes',
      ready: 'Listo',
      fields: [
        { label: 'Nombre completo', type: 'Texto corto' },
        { label: 'Correo del trabajo', type: 'Correo' },
        { label: 'Subir documentos', type: 'Archivo' },
      ],
      logic: 'Pregunta condicional agregada',
      flowLabel: 'Los datos del envío pasan a la plataforma conectada',
      flow: ['Envío', 'Base de datos', 'Flujo'],
    },
    databaseMock: {
      eyebrow: 'Base de datos',
      title: 'Registros de clientes',
      sources: '3 fuentes conectadas',
      columns: ['Nombre', 'Estado', 'Fuente'],
      statuses: { ready: 'Listo', review: 'Revisión', new: 'Nuevo' },
      sourceNames: { form: 'Formulario', hubspot: 'HubSpot', csv: 'CSV' },
      usesLabel: 'Usa estos datos en',
      uses: ['Formularios', 'Documentos', 'Flujos'],
    },
    documentsMock: {
      invoice: 'FACTURA',
      certificate: 'CERTIFICADO',
      contract: 'CONTRATO',
      quote: 'COTIZACIÓN',
    },
    workflowsMock: {
      eyebrow: 'Alta de clientes',
      title: 'Flujo de trabajo',
      live: 'Activo',
      steps: [
        { title: 'El cliente envía sus datos', detail: 'Paso de formulario', state: 'Hecho' },
        { title: 'El equipo revisa los datos', detail: 'Aprobación humana', state: 'Activo' },
        { title: 'Generar contrato', detail: 'Paso de documento', state: 'Sigue' },
        { title: 'Enviar a firmar', detail: 'Último paso', state: 'En cola' },
      ],
    },
    automationsMock: {
      newMessage: 'Mensaje nuevo',
      to: 'Para',
      subject: 'Asunto',
      subjectText: '¡Gracias por tu envío! 🎉',
    },
  },

  aiBuilderDemo: {
    eyebrow: 'Creador de formularios con IA',
    heading: 'De una idea a un formulario que funciona',
    description:
      'Describe lo que necesitas. El agente de IA de Formester organiza las preguntas, agrega lógica y validación, y te da un formulario listo para editar y publicar.',
    frameTitle: 'El agente de IA de Formester crea y revisa un formulario de alta de clientes',
    // Built by scripts/translate-motion-demo.mjs
    frameSrc: '/ai-form-builder-motion/index.es.html',
    cta: 'Probar el creador con IA',
    mobile: {
      label: 'Formulario de alta de clientes generado con IA, listo para publicar',
      ai: 'IA',
      agentTitle: 'Creado a partir de tu descripción',
      agentDetail: '7 campos · lógica y validación agregadas',
      ready: 'Listo',
      formTitle: 'Alta de clientes',
      formIntro: 'Cuéntanos sobre tu empresa y tu proyecto.',
      publish: 'Listo para publicar',
      companySection: 'Datos de la empresa',
      contactName: 'Nombre de contacto',
      contactNameHint: 'Nombre y apellido',
      workEmail: 'Correo del trabajo',
      workEmailHint: 'nombre@empresa.com',
      companyName: 'Nombre de la empresa',
      companyNameHint: 'Razón social',
      projectSection: 'Requisitos del proyecto',
      projectType: 'Tipo de proyecto',
      projectChoices: ['Rediseño web', 'Producto nuevo'],
      documents: 'Documentos de apoyo',
      upload: 'Subir archivos',
      consent: 'Consentimiento incluido',
    },
  },
  // Fillable PDF creator (components/tools/pdf/*).
  pdfTool: {
    counts: {
      pages: (n) => `${n} ${n === 1 ? 'página' : 'páginas'}`,
      fields: (n) => `${n} ${n === 1 ? 'campo' : 'campos'}`,
    },
    fieldTypes: {
      text: 'Texto',
      multiline: 'Párrafo',
      checkbox: 'Casilla',
      radio: 'Opción',
      dropdown: 'Lista desplegable',
      date: 'Fecha',
      signature: 'Firma',
    },
    fieldTitles: {
      text: 'Campo de texto',
      multiline: 'Campo de párrafo',
      checkbox: 'Campo de casilla',
      radio: 'Campo de opción',
      dropdown: 'Campo de lista desplegable',
      date: 'Campo de fecha',
      signature: 'Campo de firma',
    },
    layoutTypes: { header: 'Encabezado', text: 'Texto', line: 'Línea', rectangle: 'Recuadro', image: 'Imagen' },
    palette: {
      fields: 'Campos',
      layout: 'Diseño',
      add: (label) => `Agregar ${label}`,
      hint: 'Arrastra un campo a la página o haz clic en uno para colocarlo debajo del último campo.',
    },
    editor: {
      savedInBrowser: 'guardado en este navegador',
      resumeTitle: 'Continúa donde lo dejaste',
      resume: 'Reanudar edición',
      startOver: 'Empezar de nuevo',
      startOverConfirm: '¿Empezar de nuevo? Se borrará el documento actual de este navegador.',
      dropAria: 'Suelta un PDF aquí o haz clic para elegir uno',
      reading: 'Leyendo tu PDF…',
      dropTitle: 'Suelta un PDF para hacerlo rellenable',
      dropSub: 'Hasta 10 MB · 50 páginas · se conservan los campos existentes',
      choose: 'Elegir un PDF',
      blankTitle: 'Empezar con una página en blanco',
      blankSub: 'Diseña tú mismo los encabezados, el texto y los campos.',
      letterDims: '8,5 × 11 pulg.',
      a4Dims: '210 × 297 mm',
      portrait: 'Vertical',
      landscape: 'Horizontal',
      openBlank: 'Abrir editor en blanco',
      brand: 'Creador de PDF rellenables',
      untitled: 'sin título',
      undo: 'Deshacer (⌘Z)',
      redo: 'Rehacer (⇧⌘Z)',
      zoomOut: 'Alejar',
      zoomIn: 'Acercar',
      edit: 'Editar',
      testFill: 'Probar relleno',
      download: 'Descargar',
      bookmark: 'Guardar esta herramienta en marcadores',
      close: 'Cerrar editor (tu trabajo está guardado)',
      testBannerTitle: 'Modo de prueba.',
      testBannerText:
        'Esto es exactamente lo que reciben los destinatarios. Escribe en los campos para revisar los tamaños y el orden del tabulador. Nada de lo que escribas aquí se guarda en la descarga.',
      pages: 'Páginas',
      addPage: 'Agregar página',
      removePage: (n) => `Eliminar la página ${n}`,
      pageLabel: (n, total) => `Página ${n} de ${total}`,
      generating: 'Generando tu PDF…',
      previewTitle: 'Vista previa de prueba de relleno',
      tipsTitle: 'Nada seleccionado',
      tipsIntro: 'Haz clic en un campo de la página para editar su nombre, sus opciones y su aspecto.',
      tipsDrag: 'Arrastra desde la paleta o haz clic en un elemento de la paleta para colocarlo.',
      tipsRadios: 'Los campos de opción con el mismo nombre de campo forman un grupo.',
      tipsSwitchBefore: 'Cambia a ',
      tipsSwitchAfter: ' para probar el formulario antes de descargarlo.',
      foundFields: (n) => `Se encontraron ${n} campos existentes en este PDF.`,
      bookmarkHint: (key) => `Presiona ${key} + D para guardar esta herramienta en marcadores.`,
      previewFailed: 'No se pudo crear la vista previa. Inténtalo de nuevo.',
      downloadedFlat: 'Se descargó una copia aplanada.',
      downloadedFillable: 'Se descargó tu PDF rellenable.',
      downloadFailed: 'La descarga falló. Inténtalo de nuevo.',
    },
    props: {
      page: (n, w, h) => `Página ${n} · ${w} × ${h} pt`,
      duplicate: 'Duplicar (⌘D)',
      delete: 'Eliminar',
      fieldType: 'Tipo de campo',
      fieldName: 'Nombre del campo',
      nameClash: (name) => `Otro campo usa este nombre. Se exportará como ${name}_2.`,
      nameHelp: 'Se muestra a las herramientas que leen el PDF. Debe ser único.',
      optionValue: 'Valor de esta opción',
      optionHelp: 'Los campos de opción con el mismo nombre de campo forman un grupo.',
      options: 'Opciones (una por línea)',
      tooltip: 'Descripción emergente',
      tooltipDate: 'DD/MM/AAAA',
      tooltipText: 'Se muestra al pasar el cursor',
      defaultValue: 'Valor predeterminado',
      none: 'Ninguno',
      required: 'Obligatorio',
      checkedByDefault: 'Marcado por defecto',
      allowCustom: 'Permitir texto personalizado',
      readOnly: 'Solo lectura',
      fontSize: 'Tamaño de fuente',
      maxLength: 'Longitud máxima',
      comb: 'Celdas tipo peine (un carácter por casilla)',
      align: 'Alineación',
      alignLeft: 'Izquierda',
      alignCenter: 'Centro',
      alignRight: 'Derecha',
      border: 'Borde',
      textColour: 'Color del texto',
      whiteFill: 'Relleno blanco detrás del campo',
      text: 'Texto',
      colour: 'Color',
      bold: 'Negrita',
      borderColour: 'Color del borde',
      thickness: 'Grosor',
      position: 'Posición y tamaño (pt)',
      geoX: 'X',
      geoY: 'Y',
      geoW: 'An',
      geoH: 'Al',
      shortcutsTitle: 'Atajos',
      shortcuts: '⌘D duplicar · ⌫ eliminar · flechas mover · ⌘Z deshacer',
    },
    download: {
      title: '¿Todo bien? Elige cómo usarlo.',
      sub: (fields) => `${fields} · se puede rellenar en Acrobat, Vista Previa, Chrome y Firefox.`,
      cardTitle: 'Descargar el PDF',
      cardSub: 'Gratis. Sin cuenta.',
      fillable: 'PDF rellenable',
      flattened: 'Copia aplanada',
      preparing: 'Preparando…',
      downloadingFlat: 'Se está descargando tu copia aplanada.',
      downloadingFillable: 'Se está descargando tu PDF rellenable.',
      shareNote: '¿Conoces a alguien que todavía envía PDF no rellenables? Comparte esta herramienta gratuita.',
      nextText:
        '¿Quieres que las personas lo rellenen en línea y que las respuestas lleguen a un solo lugar? Conviértelo en un formulario en línea.',
      nextButton: 'Convertirlo en un formulario en línea',
      copied: 'Enlace copiado',
      copyLink: 'Copiar enlace',
      share: 'Compartir…',
      email: 'Correo',
      recommended: 'Recomendado',
      fillLinkTitle: 'Mejor obtén un enlace para rellenar',
      fillLinkSub: 'Envía un enlace, no un archivo.',
      fillLinkCopy:
        'Las personas lo rellenan desde cualquier dispositivo, todas las respuestas llegan a un solo lugar y dejas de perseguir archivos adjuntos.',
      fillLinkBold: 'Gratis e ilimitado.',
      businessBefore:
        '¿Quieres que este PDF se rellene automáticamente con cada respuesta? Eso es Formester Business, ',
      businessPrice: 'US$49/mes',
      businessAfter: '.',
      createFillLink: 'Crear enlace para rellenar',
      signaturesTitle: 'Solicitar firmas',
      signaturesSub: 'Con validez legal y registro de auditoría.',
      privacy: 'Guardado en este navegador. No se subió nada.',
      shareText:
        'Creador gratuito de PDF rellenables: agrega campos de formulario reales a cualquier PDF en tu navegador. Sin registro y sin marca de agua.',
      emailSubject: 'Un creador gratuito de PDF rellenables',
      nativeTitle: 'Creador gratuito de PDF rellenables',
      copyPrompt: 'Copia este enlace',
    },
  },

  testimonialWall: {
    aggregateLabel: 'Valoraciones globales',
    reviews: (n) => `${n} ${n === 1 ? 'reseña' : 'reseñas'}`,
    outOf5: (rating) => `${rating} de 5`,
    showLess: 'Mostrar menos',
    readMore: 'Leer más',
    verified: 'Verificado',
  },

  comparisonTable: {
    alternative: 'Alternativa',
    negative: 'no|none|not included|n/a|—|-|ninguno|ninguna|no incluido|no incluida',
  },

  mostUsedFeatures: {
    tagline: 'Sorprende a tus usuarios. Capta más clientes potenciales. Haz crecer tu marca.',
  },

  simpleSteps: {
    imageAlt: 'Imagen del paso',
  },

  usecases: {
    description: 'Descubre cómo Formester puede ayudar a tu empresa.',
    previousSlide: 'Diapositiva anterior',
    nextSlide: 'Diapositiva siguiente',
    previousAlt: 'Anterior',
    nextAlt: 'Siguiente',
  },

  heroTabs: {
    learnMore: 'Más información',
    tickAlt: 'marca de verificación',
    iconAlt: (label) => `Icono de ${label}`,
    screenshotAlt: (label) => `Captura de pantalla de ${label}`,
  },

  threeSteps: {
    heading: 'Cómo crear un formulario online con Formester en 3 sencillos pasos',
    subheading:
      'Olvídate de aprender a crear formularios HTML desde cero. Con Formester puedes concentrarte en las preguntas que quieres hacer y crear formularios online gratis con facilidad. ¡Aumenta tu tasa de respuesta con nuestro creador de formularios fácil de usar!',
    step: (n) => `Paso ${n}`,
    step1Title: 'Crear un formulario personalizado',
    step1Description:
      'Abre el creador de formularios online de Formester. Decide si quieres empezar con una página en blanco o usar una de las plantillas prediseñadas. Combina bloques para crear una encuesta, un quiz, un formulario de inscripción, un formulario de pedido online o cualquier otro formulario web personalizado. Añade campos estándar como Nombre, Email, Teléfono, Fecha, Texto o Carga de archivos simplemente arrastrando los bloques a tu formulario. Crea preguntas de opción múltiple, listas desplegables, valoraciones y escalas, todo con unos pocos clics. Cuando las preguntas estén listas, abre el diseñador de formularios. Elige un tema de diseño que se ajuste a tus preferencias. Personaliza los colores, las fuentes y los botones hasta lograr un diseño que represente de verdad a tu marca. Eso es todo, tu formulario está listo.',
    step1Alt: 'Crea tu formulario fácilmente con el creador de formularios de Formester',
    step2Title: 'Publicar y compartir',
    step2Description:
      'Activa el formulario en la sección Publicar para que otras personas puedan verlo y rellenarlo. Ahora deja que todos accedan a tu formulario online: añade el enlace de la página del formulario a un botón de tu sitio web. También puedes compartir un enlace directo en las redes sociales. Si necesitas un formulario para tu web, usa el código para insertar que genera automáticamente el creador de formularios web de Formester. Solo tienes que copiarlo y pegarlo en la página que quieras, sin necesidad de programar en HTML. Elijas el método que elijas, no tendrás que configurar integraciones de servidor adicionales. Todo se procesa a través del software de Formester.',
    step2Alt: 'Comparte tu formulario',
    step3Title: 'Recopilar y analizar respuestas',
    step3Description:
      'No tienes que revisar tu panel constantemente en busca de nuevas respuestas: recibirás notificaciones por email cuando lleguen envíos. Relájate y conoce a tus clientes uno a uno. Exporta los resultados como documentos de Excel o Google Sheets para analizarlos cuando te convenga. O revisa las estadísticas clave y los datos de respuesta en gráficos claros dentro de la interfaz web de Formester. Con estos datos podrás planificar los próximos pasos de tu proyecto o negocio.',
    step3Alt: 'Tercera diapositiva',
  },

  featureHero: {
    headingStart: 'Libera el',
    headingHighlight: 'potencial',
    headingEnd: 'de tus formularios con Formester',
    subheading:
      'Descubre la combinación perfecta de sencillez y versatilidad para crear formularios atractivos y eficientes sin esfuerzo.',
    button: 'Crear formulario gratis',
    noCard: 'No se necesita tarjeta de crédito',
    unlimited: 'Formularios ilimitados',
    imageAlt: 'Imagen principal de las funciones',
  },

  featureContainer: {
    viewMore: 'Ver más',
  },
}
