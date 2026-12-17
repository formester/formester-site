import { USER_COUNT } from '../../../constants/userCount.pt.js'

export default {
  meta: {
    title: 'Questionário online grátis com IA | Formester',
    description:
      'Crie um questionário online grátis. Descreva o que precisa ou envie um PDF, e a IA escreve as perguntas. Questionários e respostas ilimitados no plano Free.',
    keywords:
      'questionário online, criar questionário, criar questionário online grátis, questionário com IA, formulário de pesquisa, escala Likert, criar formulário online',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Início',
    breadcrumb: 'Questionário online',
    appName: 'Criador de questionários do Formester',
    appDescription:
      'Criador de questionários online com IA, modelos e relatórios de respostas. O plano Free tem questionários ilimitados, respostas ilimitadas e todos os tipos de pergunta. A lógica começa no plano Personal.',
  },

  hero: {
    title: 'Crie seu questionário online grátis',
    description:
      'Descreva o que você quer perguntar, cole perguntas que você já tem ou envie um PDF ou uma imagem. A IA monta um rascunho do questionário que você pode editar e depois compartilhar por link, QR code ou no seu site. O plano gratuito não tem limite de questionários nem de respostas.',
    button: 'Criar questionário grátis',
    placeholder: 'Descreva seu questionário, cole suas perguntas ou adicione um PDF ou uma imagem…',
    suggestionsTitle: 'Experimente um dos mais pedidos',
    templatesLink: 'Prefere um pronto? Veja os modelos de questionário (em inglês)',
    suggestions: {
      students: {
        label: 'Feedback dos alunos sobre o semestre',
        text: 'Crie um questionário de feedback dos alunos sobre este semestre, com escalas de avaliação e uma pergunta aberta.',
      },
      patients: {
        label: 'Ficha de admissão com histórico médico',
        text: 'Crie um questionário de admissão de pacientes com sintomas, histórico médico e dados de contato.',
      },
      research: {
        label: 'Pesquisa anônima com consentimento',
        text: 'Crie um questionário anônimo para o meu projeto de pesquisa, com uma pergunta de consentimento e itens em escala Likert.',
      },
      employees: {
        label: 'Carga de trabalho e apoio à equipe',
        text: 'Crie uma pesquisa anônima com funcionários sobre carga de trabalho, apoio da equipe e crescimento, com escalas de avaliação.',
      },
      market: {
        label: 'Pesquisa de mercado para um novo produto',
        text: 'Crie um questionário de pesquisa de mercado sobre um novo produto: quem compra, com que frequência e qual preço parece justo.',
      },
      customers: {
        label: 'Satisfação do cliente, de 0 a 10',
        text: 'Crie uma pesquisa de satisfação do cliente com uma pergunta de recomendação de 0 a 10 e um campo aberto para comentários.',
      },
    },
    footer: [
      'Plano gratuito, sem cartão de crédito',
      'Sem programação',
      `Mais de ${USER_COUNT} usuários confiam no Formester`,
    ],
  },

  trustBadges: {
    title: `Mais de ${USER_COUNT} empresas no mundo todo confiam no Formester`,
  },

  steps: {
    title: 'Como criar um questionário online grátis',
    description:
      'Comece com um prompt, um arquivo, um modelo ou um questionário em branco. Depois, siga estes quatro passos.',
    start: {
      title: 'Comece com IA ou com um modelo',
      description_markdown:
        'Descreva seu questionário, cole perguntas que você já tem ou [envie um PDF](/features/convert-pdf-to-fillable-form/) ou uma imagem. A IA escreve um rascunho com os tipos de pergunta adequados, como escalas de avaliação para opiniões e opções para fatos. Você também pode escolher um modelo ou começar do zero.',
      imageAlt: 'Abrir a aba “Create with AI” no Formester',
    },
    edit: {
      title: 'Edite as perguntas',
      description_markdown:
        'Reescreva, reordene ou exclua qualquer pergunta. Adicione os tipos que faltaram no rascunho, como uma pergunta de ordenação ou uma matriz. Depois, [adicione seu logo e escolha um tema](/features/branding-kit/) para que o questionário fique com a cara da sua marca.',
      imageAlt: 'Descrever o formulário',
    },
    preview: {
      title: 'Visualize e teste',
      description_markdown:
        'Abra a pré-visualização e responda você mesmo, no celular e no notebook. Marque as perguntas obrigatórias. Você também pode [limitar o número de respostas ou definir uma data de encerramento](/features/form-limiter/).',
      imageAlt: 'Adicionar suas perguntas (opcional)',
    },
    share: {
      title: 'Compartilhe e leia as respostas',
      description:
        'Publique e depois compartilhe o link, imprima o QR code ou incorpore o questionário no seu site. As respostas aparecem no seu painel à medida que as pessoas enviam, com um gráfico para cada pergunta.',
      imageAlt: 'Personalizar o formulário',
    },
  },

  free: {
    title: 'O que é grátis no criador de questionários do Formester',
    description:
      'Você pode criar, compartilhar e analisar um questionário sem pagar nada. Veja o que o plano gratuito inclui e o que é pago.',
    unlimited: {
      title: 'Questionários e respostas ilimitados',
      description:
        'Crie quantos questionários precisar e receba quantas respostas chegarem. Também não há limite de perguntas por questionário.',
    },
    ai: {
      title: 'IA que lê seus arquivos',
      description:
        'Crie 2 questionários por dia com IA. Envie um PDF ou uma imagem (PNG, JPG, GIF ou WebP) de até 10 MB, e a IA transforma o arquivo em perguntas.',
    },
    questionTypes: {
      title: 'Todos os tipos de pergunta',
      description:
        'Escalas de avaliação, ordenação, matrizes, escolha por imagem, upload de arquivos e assinaturas estão todos no plano gratuito.',
    },
    sharing: {
      title: 'Compartilhamento e relatórios',
      description:
        'Compartilhe por link, QR code ou no seu site. Veja um gráfico para cada pergunta, onde as pessoas desistem, e baixe as respostas em um arquivo CSV.',
    },
    integrations: {
      title: 'Integrações',
      description_markdown:
        'Envie as respostas para uma planilha do Google Sheets e para o [Slack](/integrations/slack/), o [Notion](/integrations/notion/), o Mailchimp ou o Zapier.',
    },
    paid: {
      title: 'O que exige um plano pago',
      description_markdown:
        'A lógica que mostra ou pula perguntas e a remoção da marca do Formester começam no [plano Personal](/pricing/). [Ver respostas não finalizadas](/features/partial-submissions/) e exportar em PDF fazem parte do Business.',
    },
  },

  questionTypes: {
    eyebrow: 'Tipos de pergunta',
    title: 'Tipos de pergunta e quando usar cada um',
    description:
      'Escolha o tipo que combina com a resposta de que você precisa. A IA pode usar todos: texto curto e longo, escolha única e múltipla escolha, escolha por imagem, lista suspensa, escala de avaliação, avaliação por estrelas, ordenação, matriz, número, data, [upload de arquivos](/features/file-upload-forms/) e [assinatura](/features/electronic-signature/).',
    rating: {
      title: 'Escala de avaliação',
      description:
        'Use para medir quanto alguém concorda ou quão satisfeito está. Uma escala de 5 pontos é fácil de responder. Mantenha os rótulos equilibrados, com tantos pontos positivos quanto negativos.',
    },
    choice: {
      title: 'Escolha única e múltipla escolha',
      description:
        'Use para fatos e categorias fixas, como faixa etária ou quais recursos alguém usa. São rápidas de responder e fáceis de mostrar em gráficos. No celular, mantenha a lista curta.',
    },
    text: {
      title: 'Texto aberto',
      description:
        'Use quando você quer respostas com as palavras das próprias pessoas ou quando ainda não conhece as opções. Cada uma dá trabalho para responder, então use poucas por questionário.',
    },
    ranking: {
      title: 'Ordenação',
      description:
        'Use quando você precisa saber o que importa mais entre várias opções. As pessoas arrastam as opções para colocá-las em ordem, então limite a lista a umas cinco.',
    },
  },

  design: {
    title: 'Lógica, design e compartilhamento',
    description: 'Adapte o questionário a quem vai responder e leve-o até onde essas pessoas estão.',
    logic: {
      title: 'Lógica que pula perguntas',
      description_markdown:
        '[Mostre ou pule perguntas](/features/conditional-logic/) com base nas respostas anteriores, para que cada pessoa veja só o que se aplica a ela. A lógica começa no plano Personal. Nele, você também pode pedir que a IA crie as regras para você.',
    },
    brand: {
      title: 'Sua marca, em qualquer plano',
      description:
        'Adicione seu logo e escolha um tema. Mostre uma pergunta por vez com questionários em formato de cartões, fáceis de responder no celular. A remoção da marca do Formester começa no Personal.',
    },
    share: {
      title: 'Compartilhe onde as pessoas estão',
      description_markdown:
        'Compartilhe um link, [imprima um QR code](/features/qr-code-generator/) para uma sala ou um panfleto, ou [incorpore o questionário](/features/embed-forms/) no seu site. Encerre em uma data definida ou depois de um número definido de respostas.',
    },
  },

  answers: {
    title: 'Veja e use as respostas',
    description:
      'Todas as respostas ficam guardadas na sua conta do Formester. Leia por lá ou envie para as ferramentas que você já usa.',
    charts: {
      title: 'Um gráfico para cada pergunta',
      description_markdown:
        'Cada pergunta ganha [o próprio gráfico](/features/form-analytics/), para você ver de relance como as pessoas responderam. Os dados de abandono mostram a pergunta em que as pessoas param.',
    },
    download: {
      title: 'Baixe ou sincronize as respostas',
      description_markdown:
        'Baixe todas as respostas em um arquivo CSV para Excel, SPSS ou R. Ou envie as novas respostas para o [Google Sheets](/integrations/google-sheets/) assim que chegarem.',
    },
    act: {
      title: 'Aja a partir de cada resposta',
      description_markdown:
        '[Receba um e-mail quando alguém enviar](/features/email-notification-for-form-submission/), publique as respostas no Slack ou [inicie um fluxo de trabalho](/features/workflows/). O [Zapier](/integrations/zapier/) e os webhooks conectam o Formester a milhares de outros apps.',
    },
  },

  templates: {
    title: 'Modelos de questionário grátis',
    description:
      'Comece com um dos mais de 70 modelos gratuitos de pesquisa e questionário e depois mude as perguntas como precisar. Os modelos estão em inglês.',
    button: 'Mais modelos',
  },

  teams: {
    eyebrow: 'Quem cria com o Formester',
    title: 'Quem cria questionários com o Formester',
    description: 'Cada cartão leva a um modelo em inglês que você pode copiar e editar.',
    research: {
      title: 'Pesquisadores de mercado',
      description:
        'Pesquisas de reconhecimento de marca, testes de conceito de produto e estudos de segmentos de clientes. Use escalas de avaliação e matrizes e depois baixe as respostas em um arquivo CSV.',
      button: 'Modelo de pesquisa de mercado',
    },
    hr: {
      title: 'RH e gestão de pessoas',
      description:
        'Pesquisas de engajamento, acompanhamento de onboarding, entrevistas de desligamento e feedback de treinamentos. Leia os resultados de cada pergunta à medida que as respostas chegam.',
      button: 'Modelo de engajamento',
    },
    customerSuccess: {
      title: 'Sucesso do cliente',
      description:
        '[NPS (em inglês)](/blog/how-to-make-a-net-promoter-score-survey/), CSAT e acompanhamento depois de um chamado de suporte. Envie um e-mail para os clientes satisfeitos e outro para os insatisfeitos, de acordo com a nota.',
      button: 'Modelo de CSAT',
    },
    marketing: {
      title: 'Marketing e geração de leads',
      description:
        'Questionários de qualificação de leads e de preferências de conteúdo. Adicione uma [pontuação calculada](/features/calculating-fields/) para classificar os leads e envie as respostas para o [Mailchimp](/integrations/mailchimp/) ou o seu CRM.',
      button: 'Modelos de geração de leads',
    },
    events: {
      title: 'Equipes de eventos e operações',
      description:
        'Perguntas antes do evento, feedback das sessões e pesquisas depois dele. Imprima um QR code para que as pessoas respondam pelo celular no local.',
      button: 'Modelo de feedback de evento',
    },
    academic: {
      title: 'Pesquisadores acadêmicos e estudantes',
      description:
        'Questionários para trabalhos de disciplina, pesquisa de campo para TCC ou dissertação e feedback de aulas. O plano gratuito não tem limite de respostas, e as respostas podem ser baixadas em CSV para SPSS ou R.',
      button: 'Modelos de avaliação',
    },
  },

  privacy: {
    eyebrow: 'Privacidade e propriedade dos dados',
    title: 'Os dados do seu questionário são seus. Não treinamos IA com eles.',
    paragraphs: [
      'Seus prompts, arquivos, perguntas e respostas são dados seus. Nosso Data Processing Addendum (DPA) diz que não os usamos para treinar modelos de IA, veicular anúncios ou fazer marketing.',
      'Os dados são criptografados em repouso e enviados por TLS. Formester segue o GDPR, o UK GDPR e a CCPA. Ainda não temos as certificações SOC 2 e ISO 27001. Para dados de saúde, assinamos um BAA de HIPAA no [plano Enterprise](/enterprise/).',
    ],
    quoteLabel: 'Seção 4.4 do DPA · janeiro de 2026',
    quote:
      '“Formester não usará os Dados do Cliente para fins de análise, publicidade, marketing ou treinamento de modelos de inteligência artificial ou aprendizado de máquina, exceto quando estritamente necessário para prestar os Serviços.”',
    quoteSource: 'Data Processing Addendum (DPA) do Formester, em vigor desde janeiro de 2026. Traduzido do inglês.',
    dpaLink: 'Ler o DPA →',
    securityLink: 'Visão geral de segurança →',
  },

  testimonials: {
    title: 'O que os clientes do Formester dizem',
    note: 'Os depoimentos foram traduzidos do inglês.',
    jilson:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
    costanza:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    deepika:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
    alex: 'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
    chris:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
    michele:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },

  compare: {
    eyebrow: 'Questionário ou pesquisa?',
    title: 'Questionário, pesquisa ou formulário: qual é a diferença?',
    description:
      'Muita gente usa as três palavras para a mesma coisa. A diferença mostra por qual modelo começar. Leia mais em [pesquisa ou questionário (em inglês)](/blog/survey-vs-questionnaire/).',
    questionnaire: 'Questionário',
    survey: 'Pesquisa',
    form: 'Formulário',
    whatItIs: {
      label: 'O que é',
      questionnaire: 'A lista de perguntas.',
      survey: 'O estudo completo: quem você entrevista, quantas pessoas e o que as respostas mostram.',
      form: 'Uma página que coleta dados para uma tarefa.',
    },
    usedFor: {
      label: 'Serve para',
      questionnaire: 'Descobrir opiniões, hábitos e fatos sobre as pessoas.',
      survey: 'Tirar conclusões sobre um grupo maior.',
      form: 'Cadastros, reservas, candidaturas e pagamentos.',
    },
    startHere: {
      label: 'Comece por aqui',
      questionnaire: 'Modelos de questionário (em inglês)',
      survey: 'Gerador de pesquisas com IA',
      form: 'Gerador de formulários com IA',
    },
    example:
      'Por exemplo, uma ficha de histórico médico é um questionário. Um estudo que aplica essa ficha a 400 pacientes é uma pesquisa. Uma página para marcar uma consulta médica é um formulário.',
  },

  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        question: 'Como posso criar meu próprio questionário online grátis?',
        answer:
          'Digite o que você quer perguntar na caixa no topo desta página ou adicione um PDF ou uma imagem com perguntas que você já tem. A IA monta um rascunho que você pode editar, ou você pode começar com um modelo. O plano gratuito do Formester tem questionários e respostas ilimitados, e não é preciso cartão de crédito. Quando estiver pronto, compartilhe por link, QR code ou no seu site.',
      },
      {
        question: 'A IA consegue criar um questionário?',
        answer:
          'Sim. Descreva o tema e quem vai responder, e a IA escreve as perguntas e escolhe um tipo para cada uma. Você também pode enviar um PDF ou uma foto de um questionário em papel, e a IA o transforma em um questionário online. Leia o rascunho e edite antes de compartilhar.',
      },
      {
        question: 'O ChatGPT consegue criar uma pesquisa?',
        answer:
          'O ChatGPT consegue escrever perguntas de pesquisa em texto, mas não consegue colocá-las online nem coletar respostas. Cole essas perguntas na caixa de IA do Formester e ele as transforma em um questionário que as pessoas podem preencher.',
      },
      {
        question: 'Que app posso usar para criar um questionário?',
        answer:
          'Você pode usar o Formester no navegador, sem instalar nada. As pessoas podem responder em qualquer celular ou computador. Outros criadores de formulários online também servem, como o Google Forms ou o Typeform.',
      },
      {
        question: 'O Formester tem lógica para pular perguntas?',
        answer:
          'Sim, a partir do plano Personal. A lógica mostra ou pula perguntas com base nas respostas anteriores, para que cada pessoa veja só o que se aplica a ela.',
      },
      {
        question: 'Qual é a diferença entre questionário e pesquisa?',
        answer:
          'O questionário é a lista de perguntas. A pesquisa é o estudo completo que usa esse questionário: quem você entrevista, quantas pessoas e o que as respostas mostram. Uma ficha de histórico médico é um questionário, e um estudo que aplica essa ficha a 400 pacientes é uma pesquisa.',
      },
      {
        question: 'Meus dados são usados para treinar IA?',
        answer:
          'Não. Nosso Data Processing Addendum (DPA) diz que não usamos suas perguntas nem suas respostas para treinar modelos de IA, veicular anúncios ou fazer marketing.',
      },
    ],
  },

  cta: {
    title: 'Crie seu questionário grátis',
    description:
      'O plano gratuito tem questionários e respostas ilimitados, todos os tipos de pergunta e o criador com IA. Sem cartão de crédito.',
    button: 'Comece grátis',
  },
}
