// Brazilian Portuguese text for shared components. Same keys as en.js
// (tests/messages.test.mjs checks that). Written for Brazil with "você". Plan names
// stay Free, Personal, Business and Enterprise, as in the app.

export default {
  links: {
    // The app has no Portuguese yet, so it opens in English until it does.
    signup: 'https://app.formester.com/users/sign_up?locale=pt',
    login: 'https://app.formester.com/users/sign_in?locale=pt',
  },

  nav: {
    login: 'Entrar',
    startFree: 'Comece grátis',
    toggle: 'Abrir ou fechar o menu',
    menuIconAlt: 'Menu',
    short: {
      aiFormGenerator: 'Formulários',
      surveys: 'Pesquisas',
      questionnaires: 'Questionários',
      quizzes: 'Quizzes',
      tests: 'Provas',
      pricing: 'Preços',
    },
  },

  footer: {
    tagline: 'O criador de formulários com IA para equipes que trabalham rápido sem abrir mão da conformidade.',
    hipaaTitle: 'Ver nosso status de conformidade com a HIPAA',
    hipaaAlt: 'Em conformidade com a HIPAA, verificado pela Accountable',
    copyright: (year) => `© ${year} Formester, Inc. Todos os direitos reservados.`,
    legal: {
      dpa: 'DPA',
      privacy: 'Privacidade',
      terms: 'Termos',
      cookies: 'Cookies',
      status: 'Status',
      security: 'Segurança',
    },
    short: {
      tools: 'Ferramentas',
      polls: 'Criar enquete',
      fillablePdf: 'PDF editável',
      consentForms: 'Termo de consentimento',
      orderForms: 'Ficha de pedido',
      googleFormsAlternative: 'Alternativa ao Google Forms',
      compare: 'Comparar',
      contactForms: 'Formulário de contato',
      contracts: 'Gerador de contratos',
      canvaForms: 'Formulário no Canva',
      jotformAlternative: 'Alternativa ao Jotform',
      typeformAlternative: 'Alternativa ao Typeform',
      surveymonkeyAlternative: 'Alternativa ao SurveyMonkey',
      product: 'Produto',
      company: 'Empresa',
      aiFormGenerator: 'Formulários com IA',
      surveys: 'Criar pesquisa',
      questionnaires: 'Questionário online',
      quizzes: 'Criar quiz',
      tests: 'Gerador de provas',
      pricing: 'Preços',
      about: 'Sobre nós',
      security: 'Segurança',
      contact: 'Contato',
      help: 'Central de ajuda',
      features: 'Recursos',
      featuresOverview: 'Todos os recursos',
      conditionalLogic: 'Lógica condicional',
      fileUpload: 'Envio de arquivos',
      payments: 'Formulários de pagamento',
      embedForms: 'Incorporar formulários',
      offlineForms: 'Formulário offline',
      autoresponder: 'E-mail de confirmação',
      eSignature: 'Assinatura eletrônica',
      qrCodes: 'Gerador de QR code',
      formLimiter: 'Limitar respostas',
      integrations: 'Integrações',
      saveAndContinue: 'Salvar e continuar',
      approvals: 'Fluxo de aprovação',
      inspection: 'Aplicativo de inspeção',
      grading: 'Correção de provas com IA',
      tallyAlternative: 'Alternativa ao Tally',
      formstackAlternative: 'Alternativa ao Formstack',
    },
  },

  languageSwitcher: {
    label: (language) => `${language}, escolher idioma`,
  },

  languageBar: {
    text: 'Esta página também está disponível em português.',
    cta: 'Ver em português',
    close: 'Fechar',
  },

  cookieBanner: {
    label: 'Consentimento de cookies',
    heading: 'Usamos cookies para melhorar sua experiência',
    text: 'Os cookies nos ajudam a entender o desempenho do site, como os visitantes o usam e que problemas técnicos aparecem. Saiba mais na nossa',
    policyLink: 'Política de cookies',
    reject: 'Recusar',
    accept: 'Aceitar',
  },

  callToAction: {
    heading: 'Quer criar o formulário perfeito?',
    description:
      'Formester é o jeito mais fácil de criar formulários, coletar dados e automatizar seus fluxos de trabalho',
    button: 'Comece grátis',
  },

  faq: {
    badge: 'Perguntas frequentes',
    heading: 'O que mais nos perguntam.',
    description: 'Veja as respostas às perguntas mais comuns. Se precisar de mais ajuda, fale com a nossa equipe.',
  },

  testimonials: {
    badge: 'Depoimentos',
    subheading: 'Veja o que nossos clientes dizem sobre a experiência com a gente',
    readMore: 'Ler mais',
    readLess: 'Ler menos',
    previous: 'Depoimento anterior',
    next: 'Próximo depoimento',
    quote: (text) => `“${text}”`,
  },

  trustSeals: {
    label: 'Organizações líderes confiam em nós',
  },

  trustBadges: {
    fiveStars: '5 estrelas',
    fourAndHalfStars: '4,5 estrelas',
  },

  integrations: {
    badge: 'Integrações',
    heading: 'Funciona com as ferramentas que você já usa.',
    description: 'Conexões nativas com mais de 50 ferramentas, além de webhooks e uma API tipada para todo o resto.',
    browseAll: 'Ver todas as integrações',
  },

  integrationsDirectory: {
    heading: 'Todas as integrações',
    searchPlaceholder: 'Buscar integrações…',
    searchLabel: 'Buscar integrações',
    showing: (n) => `${n} ${n === 1 ? 'integração' : 'integrações'}`,
    emptyTitle: 'Nenhuma integração corresponde à sua busca',
    emptyBody: 'Tente outro nome ou conecte pelo Zapier e por webhooks, que cobrem mais de 8.000 apps.',
    request: 'Solicitar uma integração',
  },

  cardCarousel: {
    previous: 'Card anterior',
    next: 'Próximo card',
  },

  cardGrid: {
    learnMore: 'Saiba mais',
  },

  featureShowcase: {
    step: (n) => `PASSO ${n}`,
    imageAlt: 'Imagem do recurso',
  },

  benefits: {
    iconAlt: 'Ícone do recurso',
  },

  heroV2: {
    screenshotAlt: 'Painel do Formester',
  },

  templateCard: {
    preview: 'Visualizar',
    useTemplate: 'Usar modelo',
  },

  templateSection: {
    categories: 'Categorias de modelos',
    heading: 'Modelos prontos',
    subheading: 'Comece rápido com modelos de formulário prontos',
    moreTemplates: 'Mais modelos',
  },

  templatePreview: {
    label: 'Pré-visualização do formulário',
    banner: 'Esta é uma pré-visualização somente leitura. As respostas não são salvas.',
    badge: 'Modo de pré-visualização',
    close: 'Fechar pré-visualização',
    frameTitle: 'Pré-visualização completa do formulário',
  },

  aiHero: {
    button: 'Gerar formulário',
    placeholder: 'Descreva o formulário que você quer criar…',
    footer: ['Grátis para sempre', 'Sem cartão de crédito', 'Seu prompt é privado'],
    suggestionsTitle: 'Experimente um exemplo',
    usePrompt: 'Clique para usar este prompt',
    templatesText: 'Prefere um pronto? Ver modelos (em inglês)',
    dropFiles: 'Solte os arquivos aqui',
    attach: 'Adicionar PDF ou imagem',
    removeFile: (name) => `Remover ${name}`,
    limits: (files, mb) => `Até ${files} arquivos de ${mb} MB cada`,
    waitForUploads: 'Aguarde o envio dos seus arquivos terminar',
    promptFirst: 'Escreva seu prompt primeiro ou escolha um exemplo abaixo',
    generating: 'Gerando seu formulário…',
    generatingHint: 'Pode levar um minuto. Falta pouco!',
    progress: (n) => `${n}% concluído`,
    tryAnother: 'Tentar outro',
    saveNote: 'Ainda não tem conta? Salve seu formulário e continue editando grátis.',
    saveCta: 'Salvar este formulário grátis',
    quizPreviewNote: 'Prévia. Envie o teste para ver sua pontuação aqui. Suas respostas e sua pontuação não serão salvas.',
    previewTitle: 'Pré-visualização do formulário',
    error: 'Não foi possível gerar seu formulário. Tente de novo.',
    uploadErrors: {
      tooMany: (max) => `No máximo ${max} arquivos.`,
      unsupported: 'Tipo de arquivo não suportado. Envie um PDF ou uma imagem.',
      tooLarge: 'O arquivo passa do limite de 10 MB.',
      failed: 'Não foi possível enviar o arquivo. Tente de novo.',
    },
  },

  pricing: {
    // Plan names stay English, as in the app.
    plans: {
      free: 'Free',
      personal: 'Personal',
      business: 'Business',
    },
    perMonth: 'por mês',
    // "Vamos conversar" and "Sob consulta" are too wide for the price box between 992 and 1120px.
    letsTalk: 'Consulte',
    popular: 'Popular',
    mostPopular: 'MAIS POPULAR',
    freeForever: 'Grátis para sempre',
    contactSales: 'Falar com vendas',
    startForFree: 'Comece grátis',
    getStarted: 'Começar',
    getStartedTable: 'Começar',
    included: 'Incluído',
    infoIconAlt: 'Ícone de ajuda',
  },

  platform: {
    eyebrow: 'Uma plataforma conectada',
    heading: 'Colete os dados uma vez. Use em todo lugar.',
    description:
      'Receba dados por formulários ou sistemas conectados e use-os para gerar documentos, executar fluxos de trabalho e automatizar o que vem depois.',
    tabs: {
      forms: {
        label: 'Formulários',
        cta: 'Ver formulários',
        title: 'Colete as informações certas de qualquer pessoa.',
        description:
          'Crie com IA, comece de um modelo ou de um PDF e pré-preencha cada formulário com os dados que você já tem.',
        features: [
          {
            title: 'Crie mais rápido',
            description: 'Transforme um prompt, um modelo ou um PDF em um formulário editável em minutos.',
          },
          {
            title: 'Pergunte só o que importa',
            description: 'Use lógica e dados existentes para perguntar a cada pessoa só o que ela precisa responder.',
          },
        ],
      },
      database: {
        label: 'Banco de dados',
        cta: 'Ver dados conectados',
        title: 'Reúna os dados da sua empresa e coloque-os para trabalhar.',
        description:
          'Guarde as respostas dos formulários, importe registros de outros sistemas e reutilize os mesmos dados em formulários, documentos, fluxos de trabalho e automações.',
        features: [
          {
            title: 'Traga seus dados',
            description: 'Combine respostas de formulários com registros de planilhas, apps e APIs.',
          },
          {
            title: 'Use em todo lugar',
            description:
              'Pré-preencha formulários, complete documentos e alimente cada processo a partir de uma única camada de dados.',
          },
        ],
      },
      documents: {
        label: 'Documentos',
        cta: 'Ver documentos',
        title: 'Transforme dados em tempo real em documentos prontos para usar.',
        description:
          'Preencha contratos, faturas, certificados e PDFs com dados de formulários, do banco de dados ou de sistemas conectados.',
        features: [
          {
            title: 'Use seus próprios modelos',
            description: 'Crie documentos bem acabados que seguem sua marca e seu processo atual.',
          },
          {
            title: 'Gere e entregue',
            description: 'Crie o documento certo com os dados atuais e envie automaticamente.',
          },
        ],
      },
      workflows: {
        label: 'Fluxos de trabalho',
        cta: 'Ver fluxos de trabalho',
        title: 'Conduza dados e pessoas por cada etapa.',
        description:
          'Crie processos de várias etapas com formulários, atribuições, aprovações, documentos e decisões humanas.',
        features: [
          {
            title: 'Coordene cada participante',
            description: 'Dê a cada pessoa a etapa, os dados e a decisão certos na hora certa.',
          },
          {
            title: 'Mantenha todo o contexto',
            description: 'Leve o mesmo registro do recebimento à revisão, à aprovação e à entrega.',
          },
        ],
      },
      automations: {
        label: 'Automações',
        cta: 'Ver automações',
        title: 'Execute a próxima ação sem acompanhamento manual.',
        description:
          'Reaja a envios de formulários, atualizações de registros e eventos de fluxos de trabalho com e-mails, integrações, ações de IA e tarefas em segundo plano.',
        features: [
          {
            title: 'Reaja a qualquer evento',
            description: 'Dispare mensagens e ações no momento certo sempre que os dados ou o status mudarem.',
          },
          {
            title: 'Conecte todos os sistemas',
            description: 'Envie dados para os apps e APIs de que sua empresa já depende.',
          },
        ],
      },
    },
    formsMock: {
      ai: 'IA',
      prompt: 'Crie um formulário de cadastro de clientes',
      title: 'Cadastro de clientes',
      ready: 'Pronto',
      fields: [
        { label: 'Nome completo', type: 'Texto curto' },
        { label: 'E-mail corporativo', type: 'E-mail' },
        { label: 'Enviar documentos', type: 'Arquivo' },
      ],
      logic: 'Pergunta condicional adicionada',
      flowLabel: 'Os dados do envio vão para a plataforma conectada',
      flow: ['Envio', 'Banco de dados', 'Fluxo'],
    },
    databaseMock: {
      eyebrow: 'Banco de dados',
      title: 'Registros de clientes',
      sources: '3 fontes conectadas',
      columns: ['Nome', 'Status', 'Origem'],
      statuses: { ready: 'Pronto', review: 'Revisão', new: 'Novo' },
      sourceNames: { form: 'Formulário', hubspot: 'HubSpot', csv: 'CSV' },
      usesLabel: 'Use estes dados em',
      uses: ['Formulários', 'Documentos', 'Fluxos'],
    },
    documentsMock: {
      invoice: 'FATURA',
      certificate: 'CERTIFICADO',
      contract: 'CONTRATO',
      quote: 'ORÇAMENTO',
    },
    workflowsMock: {
      eyebrow: 'Cadastro de clientes',
      title: 'Fluxo de trabalho',
      live: 'Ativo',
      steps: [
        { title: 'Cliente envia o cadastro', detail: 'Etapa de formulário', state: 'Concluído' },
        { title: 'Equipe revisa os dados', detail: 'Aprovação humana', state: 'Ativo' },
        { title: 'Gerar contrato', detail: 'Etapa de documento', state: 'Próximo' },
        { title: 'Enviar para assinatura', detail: 'Etapa final', state: 'Na fila' },
      ],
    },
    automationsMock: {
      newMessage: 'Nova mensagem',
      to: 'Para',
      subject: 'Assunto',
      subjectText: 'Obrigado pelo seu envio! 🎉',
    },
  },

  aiBuilderDemo: {
    eyebrow: 'Criador de formulários com IA',
    heading: 'De uma ideia a um formulário que funciona',
    description:
      'Descreva o que você precisa. O agente de IA do Formester organiza as perguntas, adiciona lógica e validação e entrega um formulário pronto para editar e publicar.',
    frameTitle: 'Agente de IA do Formester criando e revisando um formulário de cadastro de clientes',
    // Built by scripts/translate-motion-demo.mjs
    frameSrc: '/ai-form-builder-motion/index.pt.html',
    cta: 'Experimente o criador com IA',
    mobile: {
      label: 'Formulário de cadastro de clientes gerado com IA, pronto para publicar',
      ai: 'IA',
      agentTitle: 'Criado a partir da sua descrição',
      agentDetail: '7 campos · lógica e validação adicionadas',
      ready: 'Pronto',
      formTitle: 'Cadastro de clientes',
      formIntro: 'Conte sobre a sua empresa e o seu projeto.',
      publish: 'Pronto para publicar',
      companySection: 'Dados da empresa',
      contactName: 'Nome do contato',
      contactNameHint: 'Nome e sobrenome',
      workEmail: 'E-mail corporativo',
      workEmailHint: 'nome@empresa.com',
      companyName: 'Nome da empresa',
      companyNameHint: 'Razão social',
      projectSection: 'Requisitos do projeto',
      projectType: 'Tipo de projeto',
      projectChoices: ['Redesign do site', 'Produto novo'],
      documents: 'Documentos de apoio',
      upload: 'Enviar arquivos',
      consent: 'Consentimento incluído',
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
      multiline: 'Parágrafo',
      checkbox: 'Caixa de seleção',
      radio: 'Opção',
      dropdown: 'Lista suspensa',
      date: 'Data',
      signature: 'Assinatura',
    },
    fieldTitles: {
      text: 'Campo de texto',
      multiline: 'Campo de parágrafo',
      checkbox: 'Campo de caixa de seleção',
      radio: 'Campo de opção',
      dropdown: 'Campo de lista suspensa',
      date: 'Campo de data',
      signature: 'Campo de assinatura',
    },
    layoutTypes: { header: 'Título', text: 'Texto', line: 'Linha', rectangle: 'Caixa', image: 'Imagem' },
    palette: {
      fields: 'Campos',
      layout: 'Layout',
      add: (label) => `Adicionar ${label}`,
      hint: 'Arraste um campo para a página ou clique em um para colocá-lo abaixo do último campo.',
    },
    editor: {
      savedInBrowser: 'salvo neste navegador',
      resumeTitle: 'Continue de onde você parou',
      resume: 'Retomar edição',
      startOver: 'Recomeçar',
      startOverConfirm: 'Recomeçar? Isso apaga o documento atual deste navegador.',
      dropAria: 'Solte um PDF aqui ou clique para escolher um',
      reading: 'Lendo seu PDF…',
      dropTitle: 'Solte um PDF para torná-lo preenchível',
      dropSub: 'Até 10 MB · 50 páginas · os campos existentes são mantidos',
      choose: 'Escolher um PDF',
      blankTitle: 'Começar com uma página em branco',
      blankSub: 'Monte títulos, textos e campos você mesmo.',
      letterDims: '8,5 × 11 pol.',
      a4Dims: '210 × 297 mm',
      portrait: 'Retrato',
      landscape: 'Paisagem',
      openBlank: 'Abrir editor em branco',
      brand: 'Criador de PDF preenchível',
      untitled: 'sem título',
      undo: 'Desfazer (⌘Z)',
      redo: 'Refazer (⇧⌘Z)',
      zoomOut: 'Diminuir zoom',
      zoomIn: 'Aumentar zoom',
      edit: 'Editar',
      testFill: 'Testar preenchimento',
      download: 'Baixar',
      bookmark: 'Adicionar esta ferramenta aos favoritos',
      close: 'Fechar editor (seu trabalho está salvo)',
      testBannerTitle: 'Modo de teste.',
      testBannerText:
        'É exatamente o que os destinatários recebem. Digite nos campos para conferir os tamanhos e a ordem do tab. Nada do que você digitar aqui é salvo no arquivo baixado.',
      pages: 'Páginas',
      addPage: 'Adicionar página',
      removePage: (n) => `Remover página ${n}`,
      pageLabel: (n, total) => `Página ${n} de ${total}`,
      generating: 'Gerando seu PDF…',
      previewTitle: 'Pré-visualização do teste de preenchimento',
      tipsTitle: 'Nada selecionado',
      tipsIntro: 'Clique em um campo da página para editar o nome, as opções e a aparência.',
      tipsDrag: 'Arraste da paleta ou clique em um item da paleta para colocá-lo.',
      tipsRadios: 'Campos de opção com o mesmo nome de campo formam um grupo.',
      tipsSwitchBefore: 'Mude para ',
      tipsSwitchAfter: ' para experimentar o formulário antes de baixar.',
      foundFields: (n) => `Encontramos ${n} campos existentes neste PDF.`,
      bookmarkHint: (key) => `Pressione ${key} + D para adicionar esta ferramenta aos favoritos.`,
      previewFailed: 'Não foi possível criar a pré-visualização. Tente novamente.',
      downloadedFlat: 'Cópia achatada baixada.',
      downloadedFillable: 'Seu PDF preenchível foi baixado.',
      downloadFailed: 'O download falhou. Tente novamente.',
    },
    props: {
      page: (n, w, h) => `Página ${n} · ${w} × ${h} pt`,
      duplicate: 'Duplicar (⌘D)',
      delete: 'Excluir',
      fieldType: 'Tipo de campo',
      fieldName: 'Nome do campo',
      nameClash: (name) => `Outro campo usa este nome. Ele será exportado como ${name}_2.`,
      nameHelp: 'Exibido para ferramentas que leem o PDF. Mantenha o nome único.',
      optionValue: 'Valor desta opção',
      optionHelp: 'Campos de opção com o mesmo nome de campo formam um grupo.',
      options: 'Opções (uma por linha)',
      tooltip: 'Dica',
      tooltipDate: 'DD/MM/AAAA',
      tooltipText: 'Exibida ao passar o mouse',
      defaultValue: 'Valor padrão',
      none: 'Nenhum',
      required: 'Obrigatório',
      checkedByDefault: 'Marcado por padrão',
      allowCustom: 'Permitir texto personalizado',
      readOnly: 'Somente leitura',
      fontSize: 'Tamanho da fonte',
      maxLength: 'Comprimento máximo',
      comb: 'Células em pente (um caractere por caixa)',
      align: 'Alinhamento',
      alignLeft: 'Esquerda',
      alignCenter: 'Centro',
      alignRight: 'Direita',
      border: 'Borda',
      textColour: 'Cor do texto',
      whiteFill: 'Preenchimento branco atrás do campo',
      text: 'Texto',
      colour: 'Cor',
      bold: 'Negrito',
      borderColour: 'Cor da borda',
      thickness: 'Espessura',
      position: 'Posição e tamanho (pt)',
      geoX: 'X',
      geoY: 'Y',
      geoW: 'L',
      geoH: 'A',
      shortcutsTitle: 'Atalhos',
      shortcuts: '⌘D duplicar · ⌫ excluir · setas mover · ⌘Z desfazer',
    },
    download: {
      title: 'Ficou certo? Escolha como usar.',
      sub: (fields) => `${fields} · pode ser preenchido no Acrobat, na Pré-visualização, no Chrome e no Firefox.`,
      cardTitle: 'Baixar o PDF',
      cardSub: 'Grátis. Sem conta.',
      fillable: 'PDF preenchível',
      flattened: 'Cópia achatada',
      preparing: 'Preparando…',
      downloadingFlat: 'Sua cópia achatada está sendo baixada.',
      downloadingFillable: 'Seu PDF preenchível está sendo baixado.',
      shareNote: 'Conhece alguém que ainda envia PDFs não preenchíveis? Compartilhe esta ferramenta gratuita.',
      nextText:
        'Quer que as pessoas preencham isto online e que as respostas cheguem em um só lugar? Transforme em um formulário online.',
      nextButton: 'Transformar em formulário online',
      copied: 'Link copiado',
      copyLink: 'Copiar link',
      share: 'Compartilhar…',
      email: 'E-mail',
      recommended: 'Recomendado',
      fillLinkTitle: 'Em vez disso, gere um link de preenchimento',
      fillLinkSub: 'Envie um link, não um arquivo.',
      fillLinkCopy:
        'As pessoas preenchem em qualquer dispositivo, todas as respostas chegam em um só lugar e você para de correr atrás de anexos.',
      fillLinkBold: 'Grátis e ilimitado.',
      businessBefore:
        'Quer que este PDF seja preenchido automaticamente a cada resposta? Isso é o Formester Business, ',
      businessPrice: 'US$ 49/mês',
      businessAfter: '.',
      createFillLink: 'Criar link de preenchimento',
      signaturesTitle: 'Solicitar assinaturas',
      signaturesSub: 'Com validade legal e trilha de auditoria.',
      privacy: 'Salvo neste navegador. Nada foi enviado.',
      shareText:
        'Criador gratuito de PDF preenchível: adicione campos de formulário reais a qualquer PDF no seu navegador. Sem cadastro e sem marca d’água.',
      emailSubject: 'Um criador gratuito de PDF preenchível',
      nativeTitle: 'Criador gratuito de PDF preenchível',
      copyPrompt: 'Copie este link',
    },
  },

  testimonialWall: {
    aggregateLabel: 'Avaliações gerais',
    reviews: (n) => `${n} ${n === 1 ? 'avaliação' : 'avaliações'}`,
    outOf5: (rating) => `${rating} de 5`,
    showLess: 'Mostrar menos',
    readMore: 'Ler mais',
    verified: 'Verificado',
  },

  comparisonTable: {
    alternative: 'Alternativa',
    negative: 'no|none|not included|n/a|—|-|não|nenhum|nenhuma|não incluído|não incluída',
  },

  mostUsedFeatures: {
    tagline: 'Impressione os usuários. Capte mais leads. Faça sua marca crescer.',
  },

  simpleSteps: {
    imageAlt: 'Imagem da etapa',
  },

  usecases: {
    description: 'Veja como o Formester pode ajudar o seu negócio.',
    previousSlide: 'Slide anterior',
    nextSlide: 'Próximo slide',
    previousAlt: 'Anterior',
    nextAlt: 'Próximo',
  },

  heroTabs: {
    learnMore: 'Saiba mais',
    tickAlt: 'marca de verificação',
    iconAlt: (label) => `Ícone de ${label}`,
    screenshotAlt: (label) => `Captura de tela de ${label}`,
  },

  threeSteps: {
    heading: 'Como criar um formulário online com o Formester em 3 passos simples',
    subheading:
      'Esqueça o trabalho de aprender a criar formulários HTML do zero. Com o Formester, você se concentra nas perguntas que quer fazer e cria formulários online grátis com facilidade. Aumente sua taxa de resposta com nosso criador de formulários fácil de usar!',
    step: (n) => `Passo ${n}`,
    step1Title: 'Crie um formulário personalizado',
    step1Description:
      'Abra o criador de formulários online do Formester. Decida se quer começar com uma página em branco ou usar um dos modelos prontos. Combine blocos para criar uma pesquisa, um quiz, um formulário de inscrição, um formulário de pedido online ou qualquer outro formulário web personalizado. Adicione campos padrão como Nome, E-mail, Telefone, Data, Texto ou Upload de arquivo, bastando arrastar os blocos para o formulário. Crie perguntas de múltipla escolha, listas suspensas, avaliações e escalas, tudo com poucos cliques. Com as perguntas prontas, abra o editor de design. Escolha um tema que combine com você. Personalize cores, fontes e botões até chegar a um design que realmente represente sua marca. Pronto, seu formulário está no ar.',
    step1Alt: 'Crie seu formulário com facilidade no criador de formulários do Formester',
    step2Title: 'Publique e compartilhe',
    step2Description:
      'Ative o formulário na seção Publicar para que as pessoas possam ver e preencher. Agora é só deixar todo mundo acessar seu formulário online: adicione o link da página do formulário a um botão do seu site. Ou compartilhe um link direto nas redes sociais. Se precisar de um formulário no site, use o código de incorporação gerado automaticamente pelo criador de formulários web do Formester. Basta copiar e colar na página desejada, sem precisar programar em HTML. Seja qual for o método de compartilhamento, você não precisa configurar integrações de servidor adicionais. Tudo é processado pelo software do Formester.',
    step2Alt: 'Compartilhe seu formulário',
    step3Title: 'Colete e analise as respostas',
    step3Description:
      'Você não precisa ficar conferindo o painel o tempo todo: quando chegar um envio, você recebe uma notificação por e-mail. Relaxe e conheça seus clientes um por um. Exporte os resultados como documentos do Excel ou Google Sheets para analisar quando quiser. Ou veja as principais estatísticas e os dados das respostas em gráficos claros na interface web do Formester. Com esses dados, você planeja os próximos passos do seu projeto ou negócio.',
    step3Alt: 'Terceiro slide',
  },

  featureHero: {
    headingStart: 'Libere o',
    headingHighlight: 'potencial',
    headingEnd: 'dos seus formulários com o Formester',
    subheading:
      'Descubra a combinação perfeita de simplicidade e versatilidade para criar formulários atraentes e eficientes sem esforço.',
    button: 'Criar formulário grátis',
    noCard: 'Não é preciso cartão de crédito',
    unlimited: 'Formulários ilimitados',
    imageAlt: 'Imagem principal dos recursos',
  },

  featureContainer: {
    viewMore: 'Ver mais',
  },
}
