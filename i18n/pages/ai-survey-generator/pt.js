import { personalMonthly } from '../../../constants/plan.pt.js'
import { USER_COUNT } from '../../../constants/userCount.pt.js'

export default {
  meta: {
    title: 'Criar pesquisa online com IA grátis | Formester',
    description:
      'Crie uma pesquisa online grátis com IA: cole um prompt ou envie um PDF e receba as perguntas em segundos. Compartilhe por link, QR code ou no seu site.',
    keywords:
      'criar pesquisa, criar pesquisa online, criar pesquisa com IA, IA para criar pesquisa, pesquisa online, formulário de pesquisa, gerador de perguntas',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Início',
    breadcrumb: 'Criar pesquisa',
    appName: 'Gerador de pesquisas com IA do Formester',
    appDescription:
      'Gerador de pesquisas com IA gratuito que transforma um prompt, um PDF ou uma lista de perguntas em uma pesquisa pronta para uso. Edite antes de publicar, envie em mais de 180 idiomas e receba respostas online ou offline.',
  },

  hero: {
    title: 'Crie uma pesquisa com IA: **a IA escreve as perguntas** a partir de um prompt ou PDF',
    description:
      'Cole um prompt, envie um PDF ou escolha um modelo. O gerador de pesquisas com IA do Formester prepara a lógica das perguntas, as escalas de resposta e as ramificações, e entrega uma pesquisa que você pode enviar em dois cliques.',
    button: 'Gerar minha pesquisa',
    placeholder:
      'Pesquisa trimestral de engajamento para uma equipe de vendas de 40 pessoas. 8 perguntas, com escala Likert e perguntas abertas',
    suggestions: {
      csat: {
        label: 'Pesquisa CSAT',
        text: 'Crie uma pesquisa CSAT com 6 perguntas para clientes de um SaaS, com NPS e uma pergunta aberta.',
      },
      engagement: {
        label: 'Engajamento da equipe',
        text: 'Crie uma pesquisa trimestral de engajamento para uma equipe de vendas de 40 pessoas, com 8 perguntas em escala Likert.',
      },
      brand: {
        label: 'Reconhecimento de marca',
        text: 'Crie uma pesquisa de reconhecimento de marca para consumidores da geração Z, com 7 perguntas, incluindo uma de lembrança espontânea.',
      },
    },
    footer: [
      'Formulários ilimitados',
      'Sem cartão de crédito',
      `Mais de ${USER_COUNT} usuários confiam no Formester`,
      'Grátis para sempre',
      'Respostas ilimitadas',
      'Mais de 100 modelos de pesquisa',
      'Mais de 1.000 integrações',
    ],
  },

  trustBadges: {
    title: `Mais de ${USER_COUNT} empresas no mundo todo confiam no Formester`,
  },

  previews: {
    eyebrow: 'Veja na prática',
    title: 'Três pesquisas reais que ele escreveu em menos de um minuto',
    description:
      'O mesmo gerador, três pontos de partida: um prompt, um PDF e um modelo. Role dentro de cada cartão para ver as perguntas que saíram.',
    outputLabel: 'Resultado:',
    questionCount: (count) => `${count} perguntas`,
    questionNumber: (number) => `P${number}`,
    button: 'Abrir este rascunho no editor →',
    prompt: {
      category: 'A partir de um prompt',
      title: 'CSAT trimestral, e-mail pós-compra',
      inputLabel: 'Prompt:',
      input:
        '“Pesquisa trimestral de satisfação do cliente para uma equipe de SaaS. Escala Likert e perguntas abertas. 8 perguntas.”',
      output: '8 perguntas, pontuação pronta para CSAT, lógica condicional na P6',
      duration: '~3 min',
      note: 'As 8 perguntas estão visíveis. Role para ver a lógica.',
      questions: [
        { type: 'Likert 1 a 5', text: 'Em uma escala de 1 a 5, como foi a sua experiência mais recente conosco?' },
        { type: 'Aberta', text: 'Qual foi a melhor parte dessa experiência?' },
        { type: 'Aberta', text: 'Algo ficou abaixo das suas expectativas? Se sim, o quê?' },
        { type: 'Múltipla escolha', text: 'Qual recurso você mais usou este mês?' },
        { type: 'NPS 0 a 10', text: 'Qual a probabilidade de você nos recomendar a um colega?' },
        {
          type: 'Condicional',
          text: 'O que teria feito o dia de hoje valer nota 10/10? (aparece quando a P1 é 3 ou menos)',
        },
        { type: 'Sim / Não', text: 'Nossa equipe respondeu rápido o bastante?' },
        { type: 'Opcional', text: 'Tem mais alguma coisa que você queira nos contar?' },
      ],
    },
    pdf: {
      category: 'A partir de um PDF',
      title: 'Pesquisa trimestral de engajamento, área de vendas',
      inputLabel: 'Fonte:',
      input: 'Briefing de OKRs do 2º trimestre (PDF, 4 páginas)',
      output: '12 perguntas, pontuação eNPS, três grupos de temas',
      duration: '~5 min',
      note: '12 perguntas, com três grupos de temas marcados automaticamente.',
      questions: [
        {
          type: 'eNPS 0 a 10',
          text: 'Em uma escala de 0 a 10, qual a probabilidade de você nos recomendar como lugar para trabalhar?',
        },
        {
          type: 'Aberta',
          text: 'Neste trimestre, o que mais dificultou o seu trabalho além do necessário?',
        },
        { type: 'Múltipla escolha', text: 'Qual OKR você acredita que a sua equipe tem mais chances de atingir?' },
        { type: 'Likert', text: 'Tenho os recursos de que preciso para fazer o meu melhor trabalho.' },
        { type: 'Likert', text: 'Minha liderança me dá o feedback de que preciso para crescer.' },
        { type: 'Aberta', text: 'Se você pudesse mudar uma coisa na forma como conduzimos as vendas, o que seria?' },
        { type: 'Múltipla escolha', text: 'Com que frequência você colabora com equipes de áreas próximas?' },
        { type: 'Likert', text: 'Entendo como o meu trabalho contribui para as prioridades da empresa.' },
        { type: 'Likert', text: 'Na minha área, as decisões são tomadas com transparência.' },
        { type: 'Likert', text: 'Eu me sinto à vontade para levar preocupações à liderança.' },
        { type: 'Seleção múltipla', text: 'Quais destes benefícios você mais valoriza?' },
        { type: 'Opcional', text: 'Tem mais alguma coisa que deveríamos saber?' },
      ],
    },
    template: {
      category: 'A partir de um modelo',
      title: 'Validação de novo recurso, grupo beta',
      inputLabel: 'Modelo:',
      input: 'Feedback de clientes (biblioteca do Formester)',
      output: '10 perguntas, ramificação condicional por frequência de uso',
      duration: '~4 min',
      note: '10 perguntas, com ramificação por frequência de uso.',
      questions: [
        { type: 'Múltipla escolha', text: 'Com que frequência você usou o novo recurso nos últimos 14 dias?' },
        { type: 'Aberta', text: 'Qual é a principal tarefa que você esperava que este recurso fizesse por você?' },
        { type: 'Aberta', text: 'Se removêssemos este recurso amanhã, o que você faria no lugar?' },
        { type: 'Likert 1 a 5', text: 'Hoje, quão satisfeito você está com o recurso?' },
        { type: 'Condicional', text: 'Qual parte pareceu mal resolvida? (aparece quando a P4 é 3 ou menos)' },
        { type: 'Seleção múltipla', text: 'Em quais fluxos de trabalho você usou o recurso?' },
        { type: 'Aberta', text: 'O que faria você usar o recurso todos os dias?' },
        { type: 'NPS', text: 'Qual a probabilidade de você falar deste recurso para um colega?' },
        { type: 'Sim / Não', text: 'Você pagaria a mais por uma versão avançada deste recurso?' },
        { type: 'Opcional', text: 'Tem mais alguma coisa que deveríamos corrigir?' },
      ],
    },
  },

  attributes: {
    eyebrow: 'O que ele aceita',
    title: 'Tudo o que o gerador aceita, entrega e conecta',
    description:
      'Três pontos de partida, três formatos de saída, seis formas de envio e uma lista de integrações nativas fácil de ler.',
    inputs: {
      title: 'Entradas',
      subtitle: 'O que a IA aceita',
      description:
        'Um prompt em texto, uma lista de perguntas que você já tem ou um briefing em PDF. A IA lê o arquivo e escreve uma pesquisa a partir do conteúdo, em vez de só copiá-lo.',
      chips: ['Prompt', 'Colar perguntas', 'Upload de PDF'],
    },
    questionTypes: {
      title: 'Tipos de pergunta',
      subtitle: 'O que a IA gera',
      description:
        'Múltipla escolha, escolha única e lista suspensa. Verdadeiro ou falso vem como escolha única, com Verdadeiro e Falso como as duas opções. Perguntas abertas, escalas, avaliações, NPS e campos de data são adicionados no editor com um clique.',
      chips: [
        'Múltipla escolha',
        'Escolha única',
        'Lista suspensa',
        'Verdadeiro / falso',
        'Aberta (no editor)',
        'Escala NPS / CSAT',
      ],
    },
    sharing: {
      title: 'Compartilhamento',
      subtitle: 'Onde a pesquisa é publicada',
      description:
        'Link público, QR code (PNG, JPEG ou SVG, com cores personalizáveis) ou incorporada no site em seis layouts. A incorporação funciona no Webflow, WordPress, Wix, Shopify, Canva e em qualquer HTML personalizado.',
      chips: [
        'Link',
        'QR code',
        'Incorporado padrão',
        'Pop-up',
        'Barra lateral',
        'Aba lateral',
        'Popover',
        'Tela cheia',
      ],
    },
    integrations: {
      title: 'Integrações',
      subtitle: 'Para onde vão os dados',
      description:
        'Integrações nativas com HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly e n8n, além de webhooks (envio criado, atualizado ou excluído) e o Zapier para todo o resto. Dispare fluxos de trabalho a cada envio, leve as respostas direto para um CRM ou encaminhe automaticamente de acordo com a resposta.',
      chips: [
        'HubSpot',
        'Google Sheets',
        'Slack',
        'Stripe',
        'PayPal',
        'Calendly',
        'n8n',
        'Webhooks',
        'Zapier (mais de 1.000)',
      ],
    },
  },

  quality: {
    eyebrow: 'Qualidade das perguntas',
    title: 'Identifique o viés antes de publicar',
    paragraphs: [
      'Formulações tendenciosas, carregadas, duplas, absolutas e prescritivas são sinalizadas antes do envio. O gerador não finge ser perfeito. A revisão final acontece no editor, com os alertas de viés ao lado de cada pergunta suspeita.',
      'Todo rascunho passa pelo editor antes de ser publicado. Reescreva a pergunta, troque a escala, remova o campo, mude a ordem. A IA resolve os 80% óbvios, e você dedica seu tempo aos 20% que pedem julgamento humano.',
    ],
    flagsLabel: 'O que o editor sinaliza',
    flagsTitle: 'Cinco tipos de viés que a IA identifica',
    flags: [
      {
        name: 'Perguntas tendenciosas',
        description: ', que empurram a pessoa para uma resposta específica (“Você não concorda que...”).',
      },
      {
        name: 'Perguntas carregadas',
        description: ', que partem de suposições que a pessoa não confirmou (“Com que frequência você...”).',
      },
      {
        name: 'Perguntas duplas',
        description: ', que perguntam duas coisas ao mesmo tempo (“Foi rápido e fácil?”).',
      },
      {
        name: 'Termos absolutos',
        description: ', com palavras como “sempre”, “nunca” e “todo” que forçam uma leitura de tudo ou nada.',
      },
      {
        name: 'Escalas prescritivas',
        description: ', em que os próprios rótulos das opções carregam um julgamento de valor (“excelente / ruim”).',
      },
    ],
  },

  compare: {
    eyebrow: 'Lado a lado',
    title: 'Gerador de pesquisas com IA ou criador de pesquisas tradicional',
    description:
      'Os dois publicam pesquisas. Só um sabe a diferença entre uma escala Likert e uma pergunta tendenciosa. Veja em oito linhas onde cada um vale a pena.',
    task: 'Tarefa',
    ai: 'Gerador de pesquisas com IA do Formester',
    traditional: 'Criador de pesquisas tradicional',
    firstDraft: {
      label: 'Tempo até o primeiro rascunho',
      ai: '~30 segundos a partir de um prompt ou PDF',
      traditional: 'De 60 a 90 minutos escrevendo à mão',
    },
    bias: {
      label: 'Detecção de armadilhas de viés',
      ai: 'Sinaliza formulações tendenciosas, duplas, absolutas e prescritivas antes de publicar',
      traditional: 'Nenhuma',
    },
    questionTypes: {
      label: 'Variedade de tipos de pergunta',
      ai: 'Múltipla escolha, escolha única, lista suspensa, escala, avaliação, NPS, verdadeiro ou falso, aberta',
      traditional: 'Os mesmos tipos, configurados à mão pergunta por pergunta',
    },
    logic: {
      label: 'Lógica e ramificação',
      ai: 'Lógica condicional sugerida e aplicada automaticamente (detratores e promotores seguem caminhos diferentes)',
      traditional: 'Criada à mão, regra por regra',
    },
    brand: {
      label: 'Consistência da marca',
      ai: 'A IA reescreve no tom de voz da sua marca depois que você envia o seu kit de marca',
      traditional: 'Edição manual pergunta por pergunta',
    },
    languages: {
      label: 'Vários idiomas',
      ai: 'Mais de 180 idiomas com tradução por IA, sincronizados enquanto você edita',
      traditional: 'Tradução manual ou pagamento por idioma',
    },
    source: {
      label: 'Rascunho baseado na fonte',
      ai: 'Lê um briefing em PDF e escreve as perguntas a partir do seu próprio material',
      traditional: 'Não cria rascunhos a partir de um briefing',
    },
    traditionalWins: {
      label: 'Quando o tradicional é melhor',
      ai: 'Em nenhum caso no dia a dia das pesquisas',
      traditional: 'Questionários altamente regulados (clínicos, avisos legais) em que a redação literal é obrigatória',
    },
    caption: 'A IA é a editora. A estratégia continua sendo sua.',
  },

  steps: {
    title: 'Como o gerador de pesquisas com IA funciona em quatro passos',
    description: 'O fluxo é o mesmo, seja com um prompt, um briefing em PDF ou um dos mais de 100 modelos.',
    prompt: {
      title: 'Digite seu prompt',
      description:
        'Digite um prompt, envie um briefing em PDF ou escolha um modelo. Seja tão específico quanto quiser. “Pesquisa trimestral de engajamento para uma equipe de vendas de 40 pessoas, 8 perguntas, Likert e duas abertas” gera um rascunho melhor que “faça uma pesquisa com funcionários”.',
      imageAlt: 'Captura de tela do gerador de pesquisas com IA do Formester',
    },
    customize: {
      title: 'Personalize e ajuste o design',
      description:
        'Use a interface de arrastar e soltar para editar perguntas, remover as que não servem ou adicionar novas. Inclua imagens, vídeos ou elementos da sua marca. Ajuste temas, fontes e layouts ao seu estilo.',
      imageAlt:
        'Reescreva qualquer pergunta, troque tipos de pergunta, adicione imagens ou vídeos e aplique o seu kit de marca (logo, cores, fontes) de uma vez. Adicione lógica condicional para que detratores e promotores sigam automaticamente para perguntas de acompanhamento diferentes',
    },
    share: {
      title: 'Envie por link, QR code ou no seu site',
      description:
        'Compartilhe um link público, um QR code ou incorpore a pesquisa em qualquer site em seis layouts (padrão, pop-up, barra lateral, aba lateral, popover, tela cheia). As integrações nativas com HubSpot, Google Sheets, Slack, Stripe e Calendly são acionadas a cada envio',
      imageAlt: 'Captura de tela dos envios parciais no Formester',
    },
    analyze: {
      title: 'Analise os resultados',
      description_markdown:
        'Acompanhe as respostas em tempo real no painel de **[análise de formulários](/features/form-analytics/)**. Exporte os resultados em CSV ou para o Google Sheets para uma análise mais profunda. Use os envios parciais para ver respostas incompletas ou abandonadas.',
      imageAlt: 'Captura de tela dos envios parciais no Formester',
    },
  },

  benefits: {
    eyebrow: 'Por que o nosso gerador',
    title: 'Três coisas que o nosso gerador de pesquisas faz e uma tela em branco não faz',
    description:
      'Crie pesquisas na hora com um gerador de pesquisas com IA que escreve perguntas relevantes a partir do seu prompt e reduz o trabalho manual.',
    start: {
      title: 'Elimina o custo da tela em branco',
      description:
        'A maioria das pesquisas leva 90 minutos para ser escrita. O difícil não são as perguntas, e sim escolher por onde começar. Cole sua ideia, receba um rascunho e edite. A primeira pergunta útil aparece em menos de 30 segundos.',
    },
    questions: {
      title: 'Parte das perguntas que funcionam de verdade',
      description:
        'O gerador se baseia em padrões de CSAT, NPS, eNPS e pesquisas de pulso que alcançam de 20 a 30% de taxa de resposta em pesquisas com clientes e 76% na pesquisa média com funcionários, segundo benchmarks do setor de 2025. Use os padrões, reescreva as perguntas e publique a pesquisa.',
    },
    bias: {
      title: 'Identifique o viés antes de publicar',
      description:
        'Formulações tendenciosas, duplas, absolutas e prescritivas são sinalizadas antes do envio. O gerador não finge ser perfeito. Cerca de um terço dos itens de pesquisa escritos por IA passa nos testes psicométricos sem edições, segundo um estudo de 2025 da revista Current Psychology, e é por isso que todo rascunho passa pelo editor antes de ser publicado.',
    },
  },

  features: {
    title: 'Recursos avançados de pesquisa com IA',
    offline: {
      title: 'Coleta de pesquisas offline',
      description_markdown:
        'Sem internet? Sem problema! Permita que as pessoas **[respondam pesquisas offline](/features/offline-forms/)**. Quando a conexão voltar, as respostas são sincronizadas automaticamente.',
      imageAlt: 'Captura de tela do recurso de formulários offline do Formester',
    },
    qrCode: {
      title: 'Gerador de QR code',
      description_markdown:
        'Cada pesquisa ganha um **[QR code exclusivo](/features/qr-code-generator/)**, para que os participantes acessem e respondam a pesquisa com uma simples leitura.',
      imageAlt: 'Captura de tela do compartilhamento de um QR code personalizado no Formester',
    },
    autoresponder: {
      title: 'Resposta automática por e-mail',
      description_markdown:
        'Envie automaticamente e-mails de confirmação, agradecimento ou acompanhamento para quem respondeu com a **[resposta automática por e-mail](/features/autoresponder-email/)**. Você também pode receber notificações na hora quando chegam novas respostas.',
      imageAlt: 'Captura de tela da resposta automática por e-mail do Formester',
    },
    integrations: {
      title: 'Integração com mais de 1.000 apps',
      description_markdown:
        'Integre com Google Sheets, Slack, HubSpot, Zapier e outros para **[automatizar fluxos de trabalho](/integrations/)** e obter insights sem esforço.',
      imageAlt: 'Tela de publicação de formulários do Formester',
    },
  },

  teams: {
    eyebrow: 'Quem usa o Formester',
    title: 'Feito para a equipe que precisa enviar a pesquisa na segunda-feira',
    description:
      'Seis tipos de equipe abrem este gerador toda semana. Cada uma começa de um ponto diferente, e todas publicam pelo mesmo fluxo. Os modelos estão em inglês.',
    hr: {
      title: 'Equipes de RH',
      description:
        'Faça pesquisas trimestrais de engajamento, eNPS, entrevistas de desligamento e acompanhamento de onboarding. Envie uma descrição de vaga ou um documento de valores em PDF, e a IA mantém a linguagem consistente em todo o ciclo.',
      button: 'Modelo de engajamento de funcionários →',
    },
    marketing: {
      title: 'Marketing',
      description:
        'Valide posicionamento e mensagens, faça pesquisas de reconhecimento de marca e colete feedback pós-campanha. A IA reescreve as perguntas no tom da sua marca, em vez de soar como um instituto de pesquisa de mercado.',
      button: 'Modelo de reconhecimento de marca →',
    },
    product: {
      title: 'Gerentes de produto',
      description:
        'Teste a utilidade de um recurso antes de construí-lo, valide nomes e encontre a pergunta de que o seu roadmap já precisa. Cole um PRD e a pesquisa chega às pessoas certas em menos de uma hora.',
      button: 'Modelo de feedback de clientes →',
    },
    customerSuccess: {
      title: 'Sucesso do cliente',
      description:
        'NPS, CSAT, pontuação de risco de cancelamento e pesquisas pós-atendimento. A lógica condicional encaminha detratores e promotores para o acompanhamento certo automaticamente.',
      button: 'Modelo de satisfação do cliente →',
    },
    research: {
      title: 'Pesquisadores',
      description:
        'Conduza estudos de pesquisa de mercado, pesquisas de triagem e acompanhamento longitudinal de grupos. A IA ajuda você a evitar as quatro armadilhas de viés mais comuns (perguntas tendenciosas, duplas, absolutas e prescritivas) antes de publicar.',
      button: 'Modelo de comportamento do consumidor →',
    },
    education: {
      title: 'Professores e instrutores',
      description:
        'Feedback de cursos, avaliação de professores, avaliação pós-treinamento e reflexão de fim de semestre. Transforme a mesma pesquisa em um quiz com um clique quando precisar dar nota às respostas.',
      button: 'Modelo de avaliação de curso →',
    },
  },

  templates: {
    eyebrow: 'Modelos',
    title: 'Mais de 100 modelos de pesquisa que já passam na verificação de viés',
    description:
      'Cada modelo é uma pesquisa real que já publicamos ou que segue um benchmark publicado. Escolha um, cole um prompt para adaptá-lo e envie. Os modelos estão em inglês.',
    csat: 'Pesquisa de satisfação do cliente (CSAT)',
    nps: 'Pesquisa Net Promoter Score (NPS), guia em inglês',
    engagement: 'Pesquisa de engajamento de funcionários',
    feedback: 'Pesquisa de feedback de clientes',
    brand: 'Pesquisa de reconhecimento de marca',
    course: 'Pesquisa de avaliação de curso',
    button: 'Ver todos os mais de 100 modelos de pesquisa →',
  },

  privacy: {
    eyebrow: 'Privacidade e dados',
    title: 'Os dados da sua pesquisa são seus. Não treinamos IA com eles.',
    paragraphs: [
      'Os Dados do Cliente enviados ao Formester não são usados para treinar modelos de IA, veicular publicidade, fazer análises ou alimentar ações de marketing. Isso está escrito na seção 4.4 do nosso Data Processing Addendum (DPA), não escondido em um artigo de ajuda. O mecanismo de IA que escreve suas perguntas é o Google Gemini, listado entre os subprocessadores do nosso DPA para que você possa verificar em 30 segundos.',
      'Sua conta é criptografada em repouso, suas respostas trafegam por TLS e os dados de pagamento têm uma camada extra de AES-256 por meio do Stripe. Estamos em conformidade com o GDPR, o UK GDPR e a CCPA. Ainda não temos as certificações SOC 2 e ISO 27001, e dizemos isso na página de segurança em vez de dar a entender o contrário. Para dados sujeitos à HIPAA, assinamos um BAA no [plano Enterprise](/enterprise/).',
    ],
    quoteLabel: 'Seção 4.4 do DPA · janeiro de 2026',
    quote:
      '“Formester não usará os Dados do Cliente para fins de análise, publicidade, marketing ou treinamento de modelos de inteligência artificial ou aprendizado de máquina, exceto quando estritamente necessário para prestar os Serviços.”',
    quoteSource: 'Data Processing Addendum (DPA) do Formester, em vigor desde janeiro de 2026. Traduzido do inglês.',
    dpaLink: 'Ler o DPA →',
    securityLink: 'Visão geral de segurança →',
  },

  api: {
    eyebrow: 'Feito para fluxos com IA',
    title: 'As respostas da sua pesquisa, prontas para a IA que você já usa.',
    description:
      'Toda pesquisa do Formester vem com uma API REST e um servidor MCP, então as respostas não param em um CSV. Leve o NPS para o seu agente de sucesso do cliente. Envie o eNPS para o seu copiloto de RH. Nenhuma outra ferramenta desta lista oferece MCP.',
    mcp: {
      badge: 'Servidor MCP',
      title: 'Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.',
      chips: ['Claude', 'ChatGPT', 'Agentes personalizados'],
      description:
        'Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia suas respostas diretamente. Pergunte ao Claude “o que os detratores disseram no último trimestre?” ou use um agente personalizado para sinalizar respostas com CSAT baixo para o gerente de contas de plantão. A mesma integração alimenta copilotos de RH que acompanham o eNPS em tempo real.',
      button: 'Ler a documentação do MCP (em inglês) →',
    },
    rest: {
      badge: 'API REST v2',
      title: 'Ou crie direto na API REST.',
      chips: ['Token self-service', 'Escopo da organização', 'Plano Business ou superior'],
      description:
        'Leve as respostas para o seu data warehouse, envie do seu CRM links de pesquisa pré-preenchidos ou monte um fluxo de análise sob medida. Gere seu token em app.formester.com/api em dois cliques, sem abrir chamado e sem esperar.',
      button: 'Ler a documentação da API (em inglês) →',
    },
  },

  testimonials: {
    title: 'Depoimentos',
    note: 'Os depoimentos foram traduzidos do inglês.',
    alex: 'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
    chris:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
    costanza:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    michele:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
    deepika:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
  },

  cta: {
    title: 'Pronto para criar o formulário perfeito?',
    description: 'Tenha acesso à IA avançada, formulários ilimitados e muito mais. Veja os preços para mais detalhes.',
    button: 'Comece grátis',
  },

  tools: {
    eyebrow: 'Mais do Formester',
    title: 'Mais ferramentas de IA do Formester',
    description:
      'O mesmo mecanismo de criação, aplicado a outras quatro coisas que você provavelmente também precisa criar hoje.',
    button: 'Conhecer →',
    forms: {
      title: 'Gerador de formulários com IA',
      description:
        'Crie qualquer formulário (captação de leads, inscrição, ficha de admissão) a partir de um prompt ou PDF.',
    },
    quizzes: {
      title: 'Criador de quiz com IA',
      description:
        'Quizzes com correção automática, pontuação com pesos, limite de tempo e resultados conforme as respostas.',
    },
    multilingual: {
      title: 'Formulários multilíngues com IA',
      description: 'Um formulário de origem, mais de 180 idiomas, sempre sincronizados.',
    },
    logic: {
      title: 'Lógica condicional com IA',
      description: 'Crie fluxos de lógica condicional a partir de uma descrição em linguagem comum.',
    },
  },

  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        question: 'Como a IA ajuda a criar uma pesquisa?',
        answer:
          'A IA do Formester gera perguntas inteligentes, melhora a estrutura e cria pesquisas prontas para uso com base no que você informar.',
      },
      {
        question: 'Posso editar as perguntas da pesquisa geradas pela IA?',
        answer:
          'Sim. Você pode personalizar as perguntas por completo, adicionar novas e ajustar o layout quando quiser.',
      },
      {
        question: 'Criar pesquisa com a IA do Formester é grátis?',
        answer:
          'Sim. Você pode usar os recursos básicos de pesquisa com IA de graça. As ferramentas avançadas estão nos planos pagos.',
      },
      {
        question: 'Posso transformar minha pesquisa em um quiz ou uma enquete?',
        answer:
          'Sim, nos dois casos. No mesmo editor, uma pesquisa vira um quiz com pontuação, com pesos por pergunta, nota mínima para aprovação e limite de tempo. Com um clique, uma pesquisa vira uma enquete de uma pergunta só, para incorporar em redes sociais ou em um popover de aba lateral.',
      },
      {
        question: 'O que o gerador de pesquisas com IA aceita?',
        answer:
          'Três coisas. Um prompt em texto (escreva o que você precisa com as suas palavras), uma lista de perguntas (o Formester reordena, edita e estrutura as perguntas) ou um briefing em PDF (a IA lê o arquivo e escreve as perguntas a partir do seu próprio material). Arquivos DOCX, PowerPoint, imagens e URLs públicas não são aceitos hoje.',
      },
      {
        question: 'Quais tipos de pergunta a IA gera?',
        answer:
          'Múltipla escolha, escolha única e lista suspensa. Verdadeiro ou falso vem como escolha única, com Verdadeiro e Falso como as duas opções. Perguntas abertas, escalas, avaliações, NPS e campos de data são adicionados no editor com um clique.',
      },
      {
        question: 'O que o plano gratuito inclui de verdade?',
        answer: `Formulários ilimitados, respostas ilimitadas, o gerador de pesquisas com IA, todos os tipos de campo, análise de abandono e cobrança de pagamentos. A marca do Formester aparece nas pesquisas do plano gratuito. A remoção da marca começa no plano Personal, por ${personalMonthly.price}/mês.`,
      },
      {
        question: 'O que o Formester faz com os dados que eu envio para a IA?',
        answer:
          'Os Dados do Cliente não são usados para treinar modelos de IA, veicular publicidade, fazer marketing ou alimentar análises, conforme a seção 4.4 do nosso DPA. O mecanismo de IA é o Google Gemini, listado entre os subprocessadores do mesmo DPA. Estamos em conformidade com o GDPR, o UK GDPR e a CCPA. Os dados trafegam por TLS, ficam criptografados em repouso e os dados de pagamento têm uma camada extra de AES-256 por meio do Stripe.',
      },
      {
        question: 'Como compartilho uma pesquisa criada com IA?',
        answer:
          'Há três opções. Um link público (com proteção por senha opcional), um QR code (que pode ser baixado em PNG, JPEG ou SVG, com cores personalizáveis) ou um código de incorporação em seis layouts: padrão, pop-up, barra lateral, aba lateral, popover e tela cheia. A incorporação funciona no Webflow, WordPress, Wix, Shopify, Canva ou em qualquer HTML personalizado.',
      },
      {
        question: 'Posso fazer uma pesquisa em outro idioma?',
        answer:
          'Sim. A tradução com IA oferece mais de 180 idiomas a partir de uma única pesquisa de origem, e as traduções continuam sincronizadas se você editar o original. Também é possível traduzir manualmente, campo por campo, se você quiser controle total sobre a redação.',
      },
      {
        question: 'Quais integrações são acionadas automaticamente a cada nova resposta?',
        answer:
          'Nativas: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 e GTM. Os webhooks são acionados quando um envio é criado, atualizado ou excluído. O Zapier cobre o resto, com mais de 1.000 apps. O preenchimento automático a partir do Google Sheets, Airtable, Notion, Excel e da maioria dos CRMs também é suportado.',
      },
      {
        question: 'As perguntas de pesquisa geradas por IA são precisas?',
        answer:
          'Um estudo de 2025 da BMC Medical Education concluiu que 22% das questões geradas por IA em que se escolhe a melhor resposta podiam ser usadas sem alterações, 47% precisavam de pequenas revisões e 31% tiveram de ser refeitas. Outro estudo de 2025, da Current Psychology, concluiu que cerca de dois terços dos itens de pesquisa gerados por IA tinham boas propriedades psicométricas (cargas fatoriais acima de 0,40), e um terço equivalia a medidas consagradas escritas por pessoas. Resumindo: a IA entrega um bom rascunho rápido. O editor transforma esse rascunho em uma pesquisa que vale a pena aplicar.',
      },
      {
        question: 'É possível responder uma pesquisa offline?',
        answer:
          'Sim. Com o modo de formulário offline do Formester, as pessoas podem responder uma pesquisa sem conexão com a internet. As respostas são sincronizadas automaticamente quando o aparelho volta a se conectar. É útil para pesquisa de campo, pesquisas em lojas, eventos e coleta de dados em áreas rurais.',
      },
    ],
  },
}
