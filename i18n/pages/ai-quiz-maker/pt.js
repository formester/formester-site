import { personalMonthly } from '../../../constants/plan.pt.js'
import { USER_COUNT } from '../../../constants/userCount.pt.js'

export default {
  meta: {
    title: 'Criar quiz online com IA grátis | Formester',
    description:
      'Crie um quiz online grátis com IA: transforme um prompt ou PDF em um quiz com pontuação ou de resultados em segundos. Para escolas, treinamento, RH e marketing.',
    keywords:
      'criar quiz, criar quiz online, criar quiz com IA, gerador de quiz, gerador de quiz com IA, IA para criar quiz',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Início',
    breadcrumb: 'Criar quiz com IA',
    appName: 'Criador de quiz com IA do Formester',
    appDescription:
      'Transforme qualquer prompt ou PDF em um quiz com pontuação, de resultados ou de personalidade em 30 segundos. Edite cada pergunta escrita pela IA, compartilhe por link, QR code ou no seu site e acompanhe os resultados em um só painel.',
  },

  hero: {
    title: 'Crie um quiz com IA: de um prompt ou PDF a **um quiz com pontuação** em 30 segundos',
    description:
      'Crie quizzes mais rápido com IA. É só digitar um tema e o nosso gerador de quiz com IA prepara as perguntas, as respostas e a pontuação para você.',
    button: 'Gerar meu quiz',
    placeholder: 'Fotossíntese para o 8º ano: 10 perguntas de múltipla escolha com explicações',
    suggestions: {
      science: {
        label: 'Quiz de ciências, 8º ano',
        text: 'Crie um quiz sobre fotossíntese para o 8º ano com 10 perguntas de múltipla escolha e pontuação.',
      },
      outcome: {
        label: 'Quiz de resultados',
        text: 'Crie um quiz de resultados com 5 perguntas sobre qual plano combina com a pessoa, pedindo o e-mail.',
      },
      compliance: {
        label: 'Quiz de compliance',
        text: 'Crie um quiz sobre assédio no trabalho com 10 perguntas, nota mínima de 80% e certificado.',
      },
    },
    footer: ['Sem programação', `Mais de ${USER_COUNT} usuários`, 'Sem cartão de crédito'],
  },

  trustBadges: {
    title: `Mais de ${USER_COUNT} professores, profissionais de RH, de marketing e instrutores confiam no Formester`,
    description:
      'Crie quizzes com confiança. Formester tem ótimas avaliações nas principais plataformas de reviews pelo gerador de quiz com IA, pela facilidade de uso e pela correção automática.',
  },

  overview: {
    title: 'Entradas, tipos de pergunta e todos os lugares para onde o seu quiz vai',
    description: 'O que você pode enviar, o que sai e onde o quiz pode ficar.',
    inputs: {
      title: 'O que o Formester lê',
      label: 'Entradas',
      description:
        'Um prompt em texto, uma lista de perguntas que você já tem ou um PDF com o material de origem (até 100 MB no Free, 1 GB no Personal e 50 GB no Business). Digite o tema e deixe a IA escrever a partir dele, ou envie o capítulo, a apresentação ou o artigo que você quer usar como base para o quiz.',
      tags: ['Prompt', 'Lista de perguntas', 'PDF', 'Até 50 GB'],
    },
    questionTypes: {
      title: 'O que a IA gera',
      label: 'Tipos de pergunta',
      description:
        'Múltipla escolha, escolha única, listas suspensas e verdadeiro ou falso (entregue como escolha única, com Verdadeiro e Falso como as duas opções). Misture tipos de pergunta em um mesmo quiz, dê pesos diferentes a cada pergunta, adicione pontuação negativa para respostas erradas e ative a validação de respostas para que cada erro mostre na hora uma dica ou explicação.',
      tags: [
        'Múltipla escolha',
        'Escolha única',
        'Lista suspensa',
        'Verdadeiro / falso',
        'Pontuação negativa',
        'Validação de respostas',
      ],
    },
    sharing: {
      title: 'Onde o seu quiz fica',
      label: 'Compartilhamento e incorporação',
      description:
        'Link público, QR code e código de incorporação já vêm prontos. Envie por e-mail, publique em uma página de produto, coloque em um portal de treinamento ou imprima o QR code em um folheto.',
      tags: ['Link', 'QR code', 'Incorporar', 'E-mail', 'Impressão'],
    },
    results: {
      title: 'O que você recebe',
      label: 'Pontuação e análises',
      description:
        'Pontuação por quiz, detalhamento por pergunta, tempo gasto, taxa de conclusão, recuperação de envios parciais e abandono por pergunta. Envie os resultados para HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion ou qualquer um dos mais de 1.000 apps que se conectam ao Formester, ou dispare um webhook a cada envio.',
      tags: [
        'Correção automática',
        'Aprovado / reprovado',
        'Resultados por resposta',
        'Envios parciais',
        'Webhook',
        'Mais de 1.000 integrações',
      ],
    },
  },

  quality: {
    eyebrow: 'Qualidade das perguntas',
    title: 'O modelo escreve o primeiro rascunho. Você publica a versão final.',
    description:
      'Formester usa o Google Gemini, baseia cada pergunta no conteúdo que você enviou, mostra o trecho de origem ao lado de cada pergunta durante a revisão, sinaliza qualquer resposta que o modelo marcou como correta quando o texto de origem é ambíguo e não trava nada até você clicar em Publish. O conteúdo que você envia não é usado para treinar nenhum modelo de terceiros. A revisão não é opcional, e isso é proposital.',
    quoteLabel: 'Por que a revisão importa',
    quote: '“Itens de prova gerados por IA precisam de revisão humana antes do uso.”',
    quoteNote:
      'Pesquisas independentes mostram de forma consistente que perguntas geradas por IA precisam de revisão humana antes de serem usadas com alunos ou participantes de treinamento. O fluxo de revisão do Formester torna essa etapa o padrão, não algo deixado para depois.',
  },

  steps: {
    title: 'Como criar um quiz em menos de um minuto',
    description: 'Quatro passos do zero até um quiz pronto para enviar.',
    content: {
      title: 'Traga o seu conteúdo',
      description:
        'Cole um prompt como “Álgebra básica para o 9º ano, 10 perguntas de múltipla escolha” ou envie um PDF do capítulo, da apresentação de treinamento ou do artigo que você quer usar como base para o quiz. Formester lê o material e separa os fatos que valem ser cobrados.',
    },
    shape: {
      title: 'Escolha o formato',
      description:
        'Escolha quantas perguntas e o formato que você quer (múltipla escolha, escolha única, lista suspensa, com imagem ou com vídeo). Com pontuação ou de resultados, com ou sem limite de tempo, com a validação de respostas ativada ou não.',
    },
    review: {
      title: 'Revise e edite',
      description:
        'O rascunho abre no criador de quiz. Reescreva o texto, troque uma resposta correta, adicione uma pergunta que a IA não incluiu, mude os pontos, defina a nota mínima para aprovação. Nada é publicado até você decidir.',
    },
    share: {
      title: 'Compartilhe e acompanhe',
      description:
        'Publique um link público, gere um QR code ou incorpore o quiz no seu site. Cada envio aparece no painel com pontuação, tempo gasto, taxa de conclusão e recuperação de envios parciais. Envie os resultados para HubSpot, Salesforce, Google Sheets, Slack ou qualquer um dos mais de 1.000 apps que se conectam ao Formester.',
    },
  },

  benefits: {
    title: 'Por que as equipes escolhem o Formester entre dez outros criadores de quiz com IA',
    description: 'Gerar o quiz é a parte fácil. O motivo para ficar é o que vem depois.',
    faster: {
      title: 'Crie quizzes envolventes mais rápido',
      description:
        'Crie com IA quizzes divertidos e interativos que mantêm as pessoas engajadas, seja para aprender ou para se divertir.',
    },
    setup: {
      title: 'Configuração rápida e fácil',
      description:
        'Com o nosso criador de quiz de resultados com IA, você cria quizzes rapidamente, mesmo sem nenhuma experiência.',
    },
    scoring: {
      title: 'Pontue do seu jeito',
      description:
        'Quizzes com pontuação e nota mínima para aprovação, quizzes de resultados que levam cada pessoa a um resultado conforme as respostas, ou um formato híbrido que faz as duas coisas. Pesos por pergunta, pontuação negativa para respostas erradas, limite de tempo e validação de respostas que mostra na hora uma dica ou explicação quando o aluno erra. Tudo já incluído.',
    },
    outcomes: {
      title: 'Resultados totalmente personalizáveis',
      description:
        'Adapte os resultados do quiz às respostas de cada pessoa, para que cada quiz seja único e relevante.',
    },
    editing: {
      title: 'Edite cada pergunta antes de publicar',
      description:
        'A IA escreve o primeiro rascunho, não a versão final. Reordene perguntas, reescreva as alternativas, troque a resposta correta ou exclua as que não servem. O quiz é seu, com as suas palavras.',
    },
    results: {
      title: 'Resultados e feedback na hora',
      description:
        'Os participantes recebem o resultado na hora. Eles ficam sabendo a pontuação ou o resultado assim que terminam o quiz.',
    },
    sharing: {
      title: 'Compartilhe por link, QR code ou no seu site',
      description:
        'Todo quiz vem com um link público e um QR code, e pode ser incorporado em qualquer site com um código de duas linhas. Coloque em um e-mail, em um módulo de treinamento, em uma mensagem no Slack ou em uma página de produto. As respostas chegam ao mesmo painel em qualquer caso.',
    },
    useCases: {
      title: 'Use em vários casos',
      description:
        'Use quizzes para educação, feedback de clientes ou treinamento de equipes, entre outros usos, e aproveite-os em diferentes áreas.',
    },
  },

  audience: {
    eyebrow: 'Para quem é',
    title: 'Quem usa o **criador de quiz com IA**',
    description: 'Feito para quem precisa de quizzes rápidos, confiáveis e profissionais sem trabalho manual.',
    teachers: {
      tag: 'Professores',
      body: 'Envie o PDF de um capítulo ou cole o roteiro da sua aula, e Formester monta um quiz com nota baseado no que você realmente ensinou. Use a correção automática, ative a validação de respostas para que cada resposta errada venha com uma dica ou explicação e acompanhe no painel o aluno que está ficando para trás na quarta semana, não na décima quarta.',
    },
    marketing: {
      tag: 'Marketing',
      body: 'Quizzes de isca digital que pontuam o visitante, levam cada pessoa a uma página com o resultado dela e enviam o lead qualificado para HubSpot, Salesforce ou Mailchimp pelas integrações do Formester. Aplique o seu kit de marca, faça testes A/B com o texto da página de resultado e acompanhe o abandono por pergunta na tela de análises.',
    },
    hr: {
      tag: 'Equipes de RH',
      body: 'Testes de conhecimento no onboarding, reciclagens anuais de compliance e testes de compreensão de políticas que comprovam que as pessoas leram o que você enviou. Formester registra tentativas, tempo gasto e notas de aprovação de cada contratado, com ramificação por lógica condicional para que uma pergunta errada leve o funcionário de volta ao documento de política certo antes de tentar de novo.',
    },
    coaches: {
      tag: 'Coaches e instrutores',
      body: 'Diagnósticos antes da sessão, quizzes de entrada no estilo de teste de personalidade e acompanhamento do progresso. A lógica de resultados leva cada cliente a uma página de resultado personalizada, com imagem, texto e próximo passo próprios, e as respostas são sincronizadas com o seu CRM para você chegar a cada sessão já sabendo o que a pessoa respondeu.',
    },
    courses: {
      tag: 'Criadores de cursos',
      body: 'Gere um quiz diagnóstico a partir de um prompt com o tema do curso, uma verificação por módulo a partir do PDF de cada capítulo e um quiz final de revisão com base no programa inteiro. Combine lógica de pontuação e de resultados para que o mesmo quiz avalie o conhecimento e leve os alunos ao próximo módulo de acordo com o que erraram.',
    },
  },

  templates: {
    title: 'Comece com um modelo de quiz',
    description:
      'Todos os modelos abaixo são totalmente editáveis. Troque as perguntas, mude a pontuação e aplique a sua marca com um clique. Os modelos estão em inglês.',
    all: 'Todos os modelos de quiz (mais de 50)',
    training: 'Quiz de treinamento de funcionários',
    generalKnowledge: 'Quiz de conhecimentos gerais (múltipla escolha)',
    realEstate: 'Quiz de captação de leads para imobiliárias',
    finance: 'Quiz de saúde financeira',
    leadership: 'Quiz de estilo de liderança',
    vocabulary: 'Quiz de vocabulário',
    job: 'Quiz de recomendação de carreira',
  },

  compare: {
    title: 'Criador de quiz com IA ou o jeito tradicional',
    description: 'Quando a IA vale a pena e quando um criador de arrastar e soltar ainda é melhor.',
    task: 'Tarefa',
    formester: 'Criador de quiz com IA do Formester',
    traditional: 'Criador de quiz tradicional',
    time: {
      label: 'Tempo até a primeira pergunta',
      formester: 'Menos de 20 segundos a partir de um prompt ou PDF',
      traditional: 'De 15 a 45 minutos para escrever 10 perguntas do zero',
    },
    writing: {
      label: 'Escrita das perguntas',
      formester: 'A IA escreve, você edita',
      traditional: 'Você escreve cada palavra',
    },
    grading: {
      label: 'Lógica de correção',
      formester: 'Correção automática, nota mínima para aprovação, resultados por resposta, pesos, limite de tempo',
      traditional: 'Correção automática, geralmente com modelos',
    },
    pdf: {
      label: 'Gerar a partir de um PDF',
      formester: 'Sim. Envie o capítulo ou a apresentação.',
      traditional: 'Não. Você lê o material e depois digita.',
    },
    editing: {
      label: 'Controle da edição',
      formester: 'Todas as perguntas são editáveis antes de publicar',
      traditional: 'Todas as perguntas são editáveis',
    },
    validation: {
      label: 'Validação de respostas (feedback e dicas na hora)',
      formester: 'Já incluída',
      traditional: 'Geralmente uma configuração à parte',
    },
    bestFor: {
      label: 'Ideal para',
      formester: 'Primeiros rascunhos, verificações de conhecimento sobre muito conteúdo, treinamento em escala',
      traditional: 'Quizzes pequenos e personalizados em que cada palavra importa',
    },
    weakness: {
      label: 'Ponto fraco',
      formester: 'De 5 a 10% das perguntas geradas precisam ser reescritas',
      traditional: 'Lento quando há muito material de origem',
    },
    note: 'Os dois estão no Formester. Comece um quiz com IA, edite à mão ou deixe a IA de lado e crie do zero. O painel é o mesmo em qualquer caso.',
  },

  extras: {
    title: 'O que professores, instrutores e profissionais de marketing adoram nos nossos quizzes',
    limit: {
      title: 'Limite as respostas',
      description_markdown:
        'Defina um número máximo de envios, uma data de encerramento ou uma nota mínima que esconde o quiz quando for atingida. Útil para provas com tempo, captação de leads para as primeiras 100 pessoas e turmas de treinamento que precisam terminar em um dia específico. [Saiba mais sobre o limitador de formulários →](/features/form-limiter/)',
      imageAlt: 'Tela do limitador de formulários do Formester',
    },
    qrCode: {
      title: 'QR code em todo quiz',
      description_markdown:
        'Todo quiz publicado vem com um QR code. Imprima em um material, coloque em um slide no fundo da sala ou no rodapé de um e-mail. O QR code leva ao mesmo quiz do link de compartilhamento. Saiba mais sobre o [gerador de QR code →](/features/qr-code-generator/)',
      imageAlt: 'Tela do gerador de QR code do Formester',
    },
    translate: {
      title: 'Traduza o quiz automaticamente',
      description_markdown:
        'Gere um quiz em inglês e publique versões em outros idiomas com a tradução por IA, sem refazer a lógica. Pontuações, resultados e análises de todos os idiomas são reunidos, então você analisa um quiz só, não vários. Saiba mais sobre as [traduções em vários idiomas →](/features/multi-language-form-translations/)',
      imageAlt: 'Captura de tela do recurso de tradução em vários idiomas do Formester',
    },
    offline: {
      title: 'Quizzes offline que sincronizam sem internet',
      description_markdown:
        'Instale o app do Formester em um notebook, tablet ou celular e o quiz funciona sem conexão. As respostas ficam guardadas no aparelho e, assim que a conexão volta, todos os envios são sincronizados automaticamente com o painel. Útil para trabalho de campo, eventos presenciais ou salas de treinamento com Wi-Fi ruim. Saiba mais sobre os [formulários offline →](/features/offline-forms/)',
      imageAlt: 'Ilustração de quizzes offline',
    },
  },

  developers: {
    eyebrow: 'Para desenvolvedores e agentes de IA',
    title: 'Os dados do seu quiz, prontos para a IA que você já usa',
    description:
      'Conecte o Claude, o ChatGPT ou qualquer agente de IA direto aos seus envios. Ou use a API REST e puxe o que você precisa.',
    mcp: {
      badge: 'Conecte qualquer agente de IA',
      title: 'Servidor MCP para Claude, ChatGPT e qualquer modelo compatível com MCP',
      tags: ['Claude', 'ChatGPT', 'Agentes personalizados'],
      description:
        'Formester oferece um servidor MCP que qualquer modelo compatível com MCP consegue ler com uma única conexão. Faça perguntas em linguagem comum: “Mostre todo mundo que tirou menos de 60% no quiz de onboarding desta semana”, “Qual pergunta os alunos mais erraram?”, “Resuma o feedback dos envios do treinamento de ontem”. Sem exportar CSV, sem copiar e colar, sem código de integração.',
      link: 'Guia do servidor MCP (em inglês)',
    },
    api: {
      badge: 'API REST v2',
      title: 'Ou crie direto na API REST',
      tags: ['Token self-service', 'Escopo da organização', 'Plano Business ou superior'],
      description:
        'Escopo de toda a organização, token self-service em dois cliques em app.formester.com/api e acesso completo de leitura a formulários e envios. A v1 continua disponível para integrações antigas por formulário, mas novos projetos devem começar na v2.',
      link: 'Documentação da API (em inglês)',
    },
  },

  privacy: {
    eyebrow: 'Privacidade e propriedade dos dados',
    title: 'Seu conteúdo não é usado para treinar nenhuma IA. Nem a sua, nem a nossa, nem a de terceiros.',
    paragraphs: [
      'Quando você envia um PDF, cola um prompt ou gera um quiz, esse conteúdo é usado para gerar o seu quiz e mais nada. Conforme a seção 4.4 do nosso DPA, Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos. A integração com o Google Gemini que usamos nos recursos de IA segue o mesmo limite.',
      'Criptografia em trânsito e em repouso, hospedagem no Heroku e na AWS, backups automáticos criptografados com retenção de 90 dias e exclusão completa dos dados mediante solicitação. Estamos em conformidade com o GDPR, o UK GDPR e a CCPA. Ainda não temos as certificações SOC 2 e ISO 27001, e dizemos isso abertamente, sem rodeios.',
    ],
    quoteLabel: 'O que diz o DPA',
    quote: '“Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos.”',
    quoteSource:
      'Seção 4.4 do Data Processing Agreement (DPA) do Formester, em vigor desde janeiro de 2026. Traduzido do inglês.',
    dpaLink: 'Ler o DPA →',
    securityLink: 'Visão geral de segurança →',
  },

  testimonials: {
    title: 'Depoimentos',
    note: 'Os depoimentos foram traduzidos do inglês.',
    jilson:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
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
    title: 'Gere o seu primeiro quiz. Grátis e sem cartão de crédito.',
    description: 'Ou teste primeiro o gerador acima, sem precisar criar conta.',
    button: 'Comece a gerar grátis',
  },

  moreTools: {
    title: 'Mais ferramentas de IA do Formester',
    forms: {
      title: 'Gerador de formulários com IA',
      description: 'Gere qualquer formulário a partir de um prompt, um PDF ou uma lista de perguntas.',
    },
    surveys: {
      title: 'Gerador de pesquisas com IA',
      description: 'NPS, CSAT e engajamento de funcionários a partir de um briefing de uma linha.',
    },
    multilingual: {
      title: 'Formulários multilíngues com IA',
      description: 'Escreva uma vez e publique automaticamente em mais de 180 idiomas.',
    },
    workflows: {
      title: 'Automação de fluxos de trabalho',
      description: 'Dispare lógica, encaminhamentos e notificações a partir das respostas.',
    },
  },

  faq: {
    title: 'Perguntas frequentes sobre o gerador de quiz com IA',
    items: [
      {
        question: 'O criador de quiz com IA é grátis mesmo?',
        answer: `Sim. A geração de quiz com IA e o criador de quiz estão em todos os planos, inclusive no plano Free, que custa US$ 0/mês. O Free inclui formulários ilimitados, respostas ilimitadas, todos os tipos de campo, correção automática de quizzes, análise de abandono e cobrança de pagamentos. Os quizzes do plano Free mostram a marca do Formester (removida no Personal, por ${personalMonthly.price}/mês). O acesso à API começa no plano Business. Todos os detalhes estão na página de preços.`,
      },
      {
        question: 'O que é um quiz de resultados?',
        answer:
          'Um quiz de resultados mostra um resultado personalizado com base nas respostas de cada pessoa. Ele oferece recomendações ou insights sob medida, em vez de apenas uma nota.',
      },
      {
        question: 'O que é um quiz com pontuação?',
        answer:
          'Um quiz com pontuação atribui pontos às respostas e mostra a nota final. É útil para provas, avaliações e verificações de conhecimento.',
      },
      {
        question: 'Como o Formester gera perguntas de quiz a partir do meu conteúdo?',
        answer:
          'Cole um prompt com o tema (“Álgebra básica para o 9º ano, 10 perguntas”) ou envie um PDF do capítulo, da apresentação ou do artigo que você quer usar como base para o quiz. Formester lê o material, separa os fatos que valem ser cobrados e escreve perguntas com alternativas, a resposta correta e explicações opcionais. Depois, você revisa, edita e publica. Nada vai ao ar sem a sua aprovação.',
      },
      {
        question: 'Posso personalizar os resultados e a pontuação do quiz?',
        answer:
          'Sim. Você pode definir regras de pontuação, ajustar os pontos e personalizar os resultados com base nas respostas, de acordo com o seu objetivo.',
      },
      {
        question: 'Posso editar os quizzes gerados pela IA?',
        answer:
          'Sim. Você pode alterar perguntas, respostas, pontuação, design e lógica a qualquer momento, antes ou depois de publicar.',
      },
      {
        question: 'Que tipos de quiz posso criar?',
        answer:
          'Você pode criar quizzes com pontuação, quizzes de resultados, testes de personalidade, avaliações e quizzes de feedback para qualquer finalidade.',
      },
      {
        question: 'Como compartilho ou incorporo o quiz?',
        answer:
          'Todo quiz vem com três opções: um link público que você pode enviar para qualquer lugar, um QR code para materiais impressos ou sessões presenciais e um código de incorporação que coloca o quiz em qualquer página da web. As respostas chegam ao mesmo painel, seja qual for o canal.',
      },
      {
        question: 'Meus quizzes funcionam no celular?',
        answer:
          'Sim. Todos os quizzes são adaptados para celular e funcionam bem no computador, no tablet e no celular.',
      },
      {
        question: 'O que posso enviar para o gerador de quiz com IA?',
        answer:
          'Um prompt curto, uma lista de perguntas que você já tem ou um PDF com o material de origem. Digite o tema e deixe a IA escrever as perguntas, cole a sua própria lista para que ela formate e pontue as perguntas ou envie o documento a partir do qual o quiz deve ser criado.',
      },
      {
        question: 'Quais tipos de pergunta a IA gera?',
        answer:
          'Múltipla escolha, escolha única, listas suspensas, perguntas com imagem e perguntas com vídeo. Um mesmo quiz pode misturar todos esses tipos, e cada pergunta pode ter o próprio valor em pontos, uma explicação da resposta correta mostrada pela validação de respostas e um lugar em uma seção com ou sem limite de tempo.',
      },
      {
        question: 'Posso editar cada pergunta que a IA gera?',
        answer:
          'Sim. Cada pergunta abre no editor com o trecho de origem ao lado. Reescreva o texto, troque a resposta correta, adicione alternativas incorretas, exclua a pergunta ou adicione uma que a IA não incluiu. A revisão é a etapa padrão, então você não precisa procurar por ela.',
      },
      {
        question: 'Quiz com pontuação ou quiz de resultados: qual devo usar?',
        answer:
          'Use um quiz com pontuação quando o que importa é o certo e o errado: verificações de treinamento, certificações de funcionários, provas em sala de aula. Use um quiz de resultados quando o objetivo é levar a pessoa a um resultado com base nas respostas: iscas digitais, testes de personalidade, recomendadores de produtos. O Formester permite combinar os dois em um só quiz, se você quiser, para que um quiz de marketing pontue o lead e o leve à oferta certa ao mesmo tempo.',
      },
      {
        question: 'Quão flexível é a pontuação do quiz?',
        answer:
          'Valores em pontos por pergunta, categorias com pesos, nota mínima para aprovação, limite de tempo e ramificação condicional com base na pontuação ou em respostas específicas. Com os resultados por resposta, você associa qualquer combinação de respostas a uma página de resultado personalizada, com texto, imagem e chamada para ação próprios. A validação de respostas pode mostrar na hora uma dica ou explicação quando o aluno escolhe a resposta errada.',
      },
      {
        question: 'As pessoas podem responder o quiz pelo celular?',
        answer:
          'Sim. Todo quiz é responsivo por padrão, e quem responde pode terminar no celular, no tablet ou no computador. O modo offline registra as respostas quando o Wi-Fi está instável e sincroniza quando o aparelho volta a se conectar.',
      },
      {
        question: 'As perguntas geradas por IA são precisas?',
        answer:
          'Pesquisas publicadas (BMC Medical Education, 2025) mostram que perguntas de múltipla escolha geradas por IA atingem um nível razoável de discriminação em cerca de 38% dos casos no primeiro rascunho, e cerca de 6% têm algum erro factual. Por isso o Formester baseia cada pergunta no conteúdo que você enviou, mostra o trecho de origem ao lado da pergunta durante a revisão e não publica nada até você clicar em Publish.',
      },
      {
        question: 'O conteúdo que eu envio é usado para treinar a IA?',
        answer:
          'Não. Conforme a seção 4.4 do nosso Data Processing Agreement (DPA), Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos. O mesmo limite vale para a integração com o Google Gemini que alimenta os nossos recursos de IA. Os PDFs, prompts e respostas de quiz que você envia ficam na sua conta, criptografados em trânsito e em repouso, com exclusão completa disponível mediante solicitação. Leia o DPA e a visão geral de segurança.',
      },
      {
        question: 'Posso conectar meu quiz ao Claude ou ao ChatGPT para consultar as respostas?',
        answer:
          'Sim. Formester oferece um servidor MCP (Model Context Protocol) que qualquer agente de IA compatível com MCP (Claude, ChatGPT, agentes personalizados) consegue ler com uma única conexão. Faça perguntas em linguagem comum, como “Quais alunos tiraram menos de 60% esta semana?” ou “Mostre todo mundo que errou a P4”, direto do seu assistente de IA. Também há uma API REST pública (v2) com token self-service em app.formester.com/api para integrações diretas. Veja a documentação da API e o guia do servidor MCP (em inglês).',
      },
    ],
  },
}
