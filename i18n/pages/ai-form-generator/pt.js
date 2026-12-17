import { businessMonthly, personalMonthly, personalYearly } from '../../../constants/plan.pt.js'
import { TEAM_COUNT } from '../../../constants/userCount.pt.js'

export default {
  meta: {
    title: 'Criar formulário com IA grátis | Formester',
    description: `Crie formulários com IA grátis a partir de um prompt, PDF, imagem ou URL. Publique em 30 segundos e receba respostas ilimitadas. Mais de ${TEAM_COUNT} equipes já usam.`,
    keywords:
      'formulário com IA, criar formulário com IA, gerador de formulários com IA, criador de formulários, criar formulário online grátis',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Início',
    breadcrumb: 'Formulário com IA',
    appName: 'Gerador de formulários com IA do Formester',
    appDescription:
      'O gerador de formulários com IA do Formester transforma um prompt, um PDF, uma URL ou uma imagem em um formulário editável e pronto para usar em 30 segundos. O plano Free inclui formulários e respostas ilimitados.',
    howTo: 'Como transformar um PDF em um formulário preenchível',
  },

  hero: {
    title: 'Crie **formulários com IA** grátis: edite e publique em 30 segundos',
    description:
      'Descreva o que você precisa, cole uma URL ou envie um PDF ou uma imagem. Formester gera um formulário editável em 30 segundos. Depois é só publicar e receber respostas. O plano Free inclui formulários e respostas ilimitados.',
    button: 'Gerar meu formulário',
    placeholder:
      'Descreva o formulário que você precisa. Exemplo: uma pesquisa de satisfação com avaliação de 5 estrelas, um campo aberto para comentários e uma opção para autorizar contato posterior',
    suggestions: {
      jobApplication: {
        label: 'Formulário de candidatura',
        text: 'Crie um formulário de candidatura para uma vaga de desenvolvedor React sênior, com upload de currículo e uma lista suspensa de pretensão salarial.',
      },
      churn: {
        label: 'Pesquisa de cancelamento',
        text: 'Crie uma pesquisa de cancelamento com 5 perguntas para usuários de um SaaS B2B que cancelaram este mês.',
      },
      eventFeedback: {
        label: 'Feedback de evento',
        text: 'Crie um formulário de feedback pós-evento com avaliação por estrelas para cada sessão e um campo perguntando o que deveríamos cortar.',
      },
    },
    footer: [
      `Usado por mais de ${TEAM_COUNT} equipes`,
      'Nota 4,7/5 no G2',
      'Grátis para sempre',
      'Sem cartão de crédito',
    ],
  },

  steps: {
    eyebrow: 'Da ideia ao formulário publicado',
    title: 'Seu formulário é real e totalmente editável',
    description:
      'Comece com um prompt, um PDF, uma imagem ou uma URL. Formester cria um formulário de verdade, que você pode editar e publicar.',
    edit: {
      title: 'Receba campos editáveis, não um rascunho em texto',
      description: 'Revise os tipos de campo, as validações e a lógica condicional no editor do Formester.',
    },
    publish: {
      title: 'Publique onde o seu trabalho acontece',
      description:
        'Compartilhe um link, incorpore o formulário, receba pagamentos ou envie as respostas para o seu CRM.',
    },
    imageAlt: 'A IA do Formester criando um formulário real e editável a partir de um prompt digitado',
  },

  pdf: {
    eyebrow: 'De PDF para formulário',
    title: 'Transforme qualquer PDF em um formulário preenchível',
    description:
      'Muitos dos formulários de que as equipes precisam já existem em PDF: fichas de admissão, fichas de inscrição, termos de consentimento, solicitações. Em vez de recriá-los campo por campo, [envie o arquivo](/features/convert-pdf-to-fillable-form/).',
    upload: {
      name: 'Envie seu PDF',
      text: 'Envie seu PDF. Pode ser um documento diagramado ou a digitalização de um formulário em papel.',
    },
    detect: {
      name: 'A IA identifica os campos',
      text: 'A IA identifica os campos e recria cada um como um campo interativo: caixas de texto, caixas de seleção, listas suspensas.',
    },
    publish: {
      name: 'Publique',
      text: 'Publique. As pessoas preenchem o formulário por um link, e os envios chegam ao seu painel em vez da sua caixa de entrada.',
    },
    imageAlt: 'Envio de um PDF e a IA do Formester convertendo o arquivo em um formulário preenchível',
    note: 'Formester também pode enviar automaticamente a cada pessoa [uma cópia em PDF do que ela enviou](/features/form-to-pdf/). Assim, fichas de admissão e solicitações assinadas voltam sozinhas para o seu fluxo de documentos.',
  },

  compare: {
    eyebrow: 'Comparação',
    title: 'Formester comparado a Jotform, Fillout e Google Forms',
    description: 'Compare os limites dos planos gratuitos e os preços atuais.',
    logoAlts: {
      formester: 'Logo do Formester',
      jotform: 'Logo do Jotform',
      fillout: 'Logo do Fillout',
      googleForms: 'Logo do Google Forms',
    },
    responses: {
      label: 'Respostas no plano gratuito',
      formester: 'Ilimitadas',
      jotform: '100 por mês',
      fillout: '1.000 por mês',
      googleForms: 'Sem limite fixo (depende do armazenamento do Drive)',
    },
    forms: {
      label: 'Formulários no plano gratuito',
      formester: 'Ilimitados',
      jotform: '5',
      fillout: 'Ilimitados',
      googleForms: 'Sem limite definido',
    },
    paidPlan: {
      label: 'Primeiro plano pago',
      formester: `${personalMonthly.price}/mês (${personalYearly.price} no plano anual)`,
      jotform: 'US$ 34/mês no plano anual',
      fillout: 'A partir de US$ 15/mês no plano anual',
      googleForms: 'US$ 6 por usuário/mês (Workspace)',
    },
    paidFeatures: {
      label: 'O que o primeiro plano pago oferece',
      formester: 'Remoção da marca, lógica condicional, GA4 e GTM',
      jotform: 'Limites maiores: 1.000 envios, 25 formulários',
      fillout: 'Limites maiores: 2.000 respostas por mês',
      googleForms: 'Mais armazenamento e controles de administração',
    },
    note: 'Todos os planos do Formester, inclusive o Free, têm formulários, respostas e campos ilimitados. Os planos pagos acrescentam recursos. Na maioria dos concorrentes, os planos pagos aumentam o volume. Preços verificados em agosto de 2026.',
  },

  teams: {
    title: 'Modelos para todas as equipes. Crie o seu com IA.',
    description:
      'Para equipes de marketing, RH, educação e operações: escolha um modelo testado e use a IA para adaptar as perguntas, os campos e o fluxo ao seu jeito de trabalhar. Os modelos estão em inglês.',
    marketing: {
      title: 'Marketing',
      description:
        'Captação de leads, inscrições em eventos e feedback de campanhas. Crie um formulário para cada campanha no tempo de escrever o briefing e envie as respostas direto para o seu CRM.',
      button: 'Ver modelos de captação de leads →',
    },
    hr: {
      title: 'Equipes de RH',
      description:
        'Candidaturas, pesquisas de onboarding e avaliações 360°. Cole a descrição da vaga e a IA monta o formulário de candidatura, já com upload de currículo e lista suspensa de pretensão salarial.',
      button: 'Ver modelos de candidatura →',
    },
    teachers: {
      title: 'Professores',
      description:
        'Quizzes, trabalhos e feedback dos alunos. Gere avaliações alinhadas ao seu currículo em segundos com o criador de quiz com IA.',
      button: 'Ver modelos de quiz →',
    },
    trainers: {
      title: 'Instrutores e coaches',
      description:
        'Levantamento de necessidades de treinamento, diagnóstico de lacunas de competências e feedback pós-sessão. Transforme um programa de curso em uma avaliação prévia com um único prompt.',
      button: 'Ver modelos de treinamento →',
    },
    founders: {
      title: 'Fundadores',
      description:
        'Entrevistas com clientes, feedback de produto e pesquisas de cancelamento. Gere a pesquisa, compartilhe o link e veja as análises de abandono no mesmo dia.',
      button: 'Ver modelos de feedback →',
    },
    researchers: {
      title: 'Pesquisadores',
      description:
        'Instrumentos de pesquisa, [termos de consentimento](/consent-form-generator/) e triagem de participantes. Use junto com o gerador de pesquisas com IA para criar perguntas com rigor de pesquisa acadêmica.',
      button: 'Ver modelos de avaliação →',
    },
    events: {
      title: 'Organizadores de eventos',
      description:
        'Inscrições, envio de propostas de palestrantes e feedback pós-evento. Monte todos os formulários do evento com três prompts e acompanhe as respostas chegando em tempo real.',
      button: 'Ver modelos de inscrição em eventos →',
    },
    nonprofits: {
      title: 'ONGs',
      description:
        'Cadastro de voluntários, cadastro de doadores e pedidos de financiamento. Gere em segundos formulários preparados para conformidade a partir do PDF com os requisitos do financiador.',
      button: 'Ver modelos de doação →',
    },
  },

  developers: {
    eyebrow: 'Para desenvolvedores',
    title: 'Os dados dos seus formulários, prontos para a IA que você já usa.',
    description:
      'Todo formulário do Formester vem com uma API REST e um servidor MCP, então os envios não param em um CSV. Leve leads para o seu agente. Envie candidaturas direto para o seu copiloto de recrutamento. Nenhuma outra ferramenta desta lista oferece MCP.',
    mcp: {
      badge: 'Servidor MCP',
      title: 'Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.',
      chips: ['Claude', 'ChatGPT', 'Agentes personalizados'],
      description:
        'Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia os envios dos seus formulários diretamente. Pergunte ao Claude “quais leads do formulário do webinar desta semana mais se encaixam no seu perfil de cliente ideal?” ou use um agente personalizado para pontuar candidaturas com base no perfil da vaga e destacar os melhores candidatos para o recrutador.',
      button: 'Ler a documentação do MCP (em inglês) →',
    },
    api: {
      badge: 'API REST v2',
      title: 'Ou crie direto na API REST.',
      chips: ['Token self-service', 'Webhooks', 'Plano Business ou superior'],
      description:
        'Leve os envios para o seu data warehouse, envie do seu CRM links de formulário pré-preenchidos ou monte um fluxo de enriquecimento de dados sob medida. Gere seu token em app.formester.com/api em dois cliques, sem abrir chamado e sem esperar.',
      button: 'Ler a documentação da API (em inglês) →',
    },
  },

  privacy: {
    eyebrow: 'Privacidade e propriedade dos dados',
    title: 'Seu conteúdo não é usado para treinar nenhuma IA. Nem a sua, nem a nossa, nem a de terceiros.',
    paragraphs: [
      'Quando você envia um PDF, cola um prompt ou gera um formulário, esse conteúdo é usado para gerar o seu formulário e mais nada. Conforme a seção 4.4 do nosso DPA, Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos. A integração com o Google Gemini que usamos nos recursos de IA segue o mesmo limite.',
      'O conteúdo dos seus formulários é criptografado em trânsito e em repouso, com backups criptografados e exclusão mediante solicitação. Formester ajuda você a cumprir o GDPR, o UK GDPR e a CCPA, e a HIPAA com um BAA assinado no plano Enterprise.',
    ],
    quoteLabel: 'O que diz o DPA',
    quote: '“Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos.”',
    quoteSource:
      'Seção 4.4 do Data Processing Agreement (DPA) do Formester, em vigor desde janeiro de 2026. Traduzido do inglês.',
    dpaLink: 'Ler o DPA →',
    securityLink: 'Visão geral de segurança →',
  },

  features: {
    title: 'O que a IA faz por você',
    button: 'Saiba mais →',
    quiz: {
      title: 'Criador de quiz com IA',
      description:
        'Descreva o tema e a IA escreve as perguntas, escolhe os formatos e configura a correção automática. Adicione nota mínima, pesos por pergunta ou pontuação negativa sem mexer em nenhuma fórmula.',
    },
    logic: {
      title: 'Lógica condicional com IA',
      description:
        'Criar ramificações antes exigia mapear cada caminho à mão. Diga à IA “se a resposta for não, pule para o fim” e ela monta a lógica para você, para que cada pessoa veja só as perguntas que se aplicam a ela.',
    },
    translation: {
      title: 'Tradução com IA',
      description:
        'Traduza um formulário para mais de 180 idiomas com um clique. A IA traduz todos os campos, você pode editar qualquer texto depois e mantém um único formulário em vez de uma cópia por idioma.',
    },
    test: {
      title: 'Gerador de provas com IA',
      description:
        'Informe no prompt o assunto e o nível de dificuldade, e ele devolve uma prova com pontuação, perguntas, opções e feedback. Adicione um limite de tempo e um limite de tentativas antes de compartilhar.',
    },
    survey: {
      title: 'Gerador de pesquisas com IA',
      description:
        'Diga qual decisão você precisa tomar e a IA monta a pesquisa que vai embasá-la: ordem das perguntas, tipos de escala e uma pergunta aberta onde ela realmente faz sentido.',
    },
    poll: {
      title: 'Criador de enquetes com IA',
      description:
        'Digite a pergunta que você quer resolver e receba uma enquete pronta para compartilhar, com um resumo dos resultados.',
    },
  },

  testimonials: {
    title: 'O que as equipes dizem sobre o Formester',
    note: 'Os depoimentos foram traduzidos do inglês.',
    shawn: {
      position: 'Avaliação no Trustpilot · abril de 2026',
      comment:
        'Com o criador de formulários com IA, tudo fica muito fácil de configurar: ele fez 75% do meu formulário e os outros 25% foram ajustes. Junto com a automação com agentes de IA depois de cada envio, é um pacote incrível.',
    },
    natasha: {
      position: 'Avaliação no Trustpilot · junho de 2026',
      comment:
        'Encontraram uma solução criativa para que meu formulário ficasse e funcionasse exatamente como eu queria. Também respondem muito rápido e ajudam muito!',
    },
    helene: {
      position: 'Avaliação no Trustpilot · agosto de 2025',
      comment: 'O plano gratuito é o melhor entre todas as opções que comparei. A IA também ajuda muito.',
    },
  },

  cta: {
    title: 'Precisa de um formulário? Gere agora.',
    description:
      'Comece com um formulário gerado, deixe-o do seu jeito e publique quando estiver pronto. O plano Free inclui formulários e respostas ilimitados.',
    button: 'Gerar um formulário',
  },

  moreTools: {
    title: 'Mais ferramentas de IA do Formester',
    quiz: {
      title: 'Criador de quiz com IA',
      description: 'Gere avaliações com gabarito em segundos.',
    },
    survey: {
      title: 'Gerador de pesquisas com IA',
      description: 'Instrumentos de pesquisa com rigor acadêmico a partir de um briefing.',
    },
    multilingual: {
      title: 'Formulários multilíngues com IA',
      description: 'Traduza automaticamente qualquer formulário para mais de 50 idiomas.',
    },
    workflows: {
      title: 'Automação de fluxos de trabalho',
      description: 'Dispare IA, e-mails e webhooks depois de cada envio.',
    },
  },

  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        question: 'O que é um gerador de formulários com IA?',
        answer:
          'Um gerador de formulários com IA transforma uma descrição em linguagem comum, um PDF, uma imagem ou um trecho de texto em um formulário estruturado e preenchível. Em vez de arrastar campos para uma tela, você descreve o formulário de que precisa (“um formulário de candidatura para desenvolvedor front-end com upload de currículo e um campo para o LinkedIn”) e a IA cria as perguntas, escolhe os tipos de campo e configura a lógica condicional para você.',
      },
      {
        question: 'Como funciona o gerador de formulários com IA?',
        answer:
          'Você fornece um ponto de partida: uma descrição por escrito, uma lista de perguntas que você já tem ou um PDF. A IA lê esse conteúdo, escreve os campos, escolhe o tipo de pergunta certo para cada um e monta um formulário pronto para usar. A partir daí, você pode editar qualquer campo, mudar o visual do formulário ou pedir que a IA faça as alterações. A maioria dos formulários fica pronta em 30 segundos.',
      },
      {
        question: 'Criar formulário com IA é grátis?',
        answer:
          'Sim. Não é preciso cartão de crédito no cadastro, e o plano gratuito não tem limite de formulários nem de respostas. Os planos pagos acrescentam marca personalizada, lógica condicional e acesso à API. Veja os preços para conhecer os detalhes de cada plano.',
      },
      {
        question: 'Posso editar um formulário gerado?',
        answer:
          'Sim. Você descreve o formulário e o gerador devolve uma versão funcionando, então não há nada para aprender antes de começar. Depois, a edição é por arrastar e soltar, e se você preferir não mexer no editor, pode dizer à IA o que mudar.',
      },
      {
        question: 'Posso personalizar os formulários gerados pela IA?',
        answer:
          'Sim. Todo formulário gerado abre no editor padrão, onde você pode adicionar ou remover campos, mudar o layout, aplicar o seu kit de marca e ajustar o design até o nível de CSS personalizado.',
      },
      {
        question: 'O ChatGPT consegue criar um formulário?',
        answer:
          'O ChatGPT consegue rascunhar perguntas e rótulos de campos, mas não hospeda um formulário publicado e preenchível que você possa compartilhar, usar para receber respostas ou conectar ao seu CRM. Um gerador de formulários com IA como o Formester faz as duas partes: gera as perguntas e as publica como um formulário em uma URL compartilhável, com um back-end que armazena as respostas.',
      },
      {
        question: 'Posso transformar um PDF, uma imagem ou uma URL em um formulário?',
        answer:
          'Sim. Envie um PDF não preenchível, como um formulário de imposto digitalizado ou uma ficha de inscrição para imprimir, e a IA do Formester identifica os campos, recria cada um como um campo interativo e publica o resultado como um formulário online preenchível. Sem recriar nada à mão.',
      },
      {
        question: 'Qual é a melhor IA para criar formulários?',
        answer:
          'Entre as ferramentas feitas especificamente para gerar formulários com IA estão Formester, Jotform, Fillout, Makeform, Weavely e Typeform. Assistentes de uso geral, como ChatGPT e Gemini, podem sugerir o conteúdo do formulário, mas não publicam formulários. Na hora de escolher, procure geração gratuita sem cadastro, suporte a vários pontos de partida (prompt, PDF, imagem, URL) e conexão direta com o seu CRM e as suas ferramentas de automação.',
      },
      {
        question: 'A IA pode preencher um formulário por mim?',
        answer:
          'A IA do Formester gera o formulário. Preencher é outro fluxo de trabalho. Se o seu objetivo é preencher um formulário automaticamente com dados de outra fonte (por exemplo, preencher um endereço de entrega com base em um registro do CRM), você pode conectar o Formester ao seu CRM pelas nossas integrações. Em formulários respondidos por pessoas, quem preenche digita as próprias respostas.',
      },
      {
        question: 'Quanto custa o gerador de formulários com IA?',
        answer: `Nada para começar. O plano gratuito custa US$ 0 para sempre, com formulários e respostas ilimitados. O Personal custa ${personalMonthly.price} por mês e remove a marca do Formester. O Business custa ${businessMonthly.price} por mês e acrescenta acesso à API e exportação em PDF. Nenhum plano cobra por formulário ou por resposta.`,
      },
      {
        question: 'Qual é a diferença entre o Formester e o gerador de formulários com IA do Jotform?',
        answer:
          'Os dois geram formulários a partir de um prompt. A diferença aparece no plano gratuito: o plano gratuito do Jotform permite 5 formulários e 100 envios por mês, enquanto o do Formester não tem limite para nenhum dos dois. Em compensação, o Jotform tem um catálogo de modelos e integrações muito maior, o que faz diferença em fluxos corporativos complexos. Se a sua escolha depende do que você recebe sem pagar, o Formester é a opção mais forte.',
      },
      {
        question: 'O que posso usar para gerar um formulário?',
        answer:
          'Um prompt em linguagem comum, uma lista de perguntas que você já tem, um PDF, uma imagem ou uma URL pública. O PDF pode ser um documento diagramado ou a digitalização de um formulário em papel. Nos dois casos, a IA lê a estrutura e a recria com campos interativos.',
      },
      {
        question: 'O Formester treina modelos de IA com os dados dos meus formulários?',
        answer:
          'Não. Os dados dos clientes não são usados para análise, publicidade ou treinamento de modelos, nem nossos nem de terceiros. Isso inclui seus prompts, o conteúdo dos seus formulários e os envios das pessoas que respondem. Os dados são criptografados em trânsito e em repouso, e Formester está em conformidade com o GDPR, o UK GDPR e a CCPA.',
      },
      {
        question: 'As pessoas precisam de uma conta para preencher meu formulário?',
        answer:
          'Não. Você compartilha um link, um QR code ou incorpora o formulário no seu site, e qualquer pessoa pode preenchê-lo no navegador. Também é possível receber envios anônimos se você preferir não coletar a identidade de ninguém.',
      },
    ],
  },
}
