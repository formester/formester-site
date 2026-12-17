import { USER_COUNT } from '../../../constants/userCount.pt.js'

export default {
  meta: {
    title: 'Gerador de provas online com IA grátis | Formester',
    description:
      'Gerador de provas com IA grátis: transforme um PDF, um prompt ou uma URL em uma prova com tempo, gabarito, pontuação negativa e correção automática.',
    keywords:
      'gerador de provas, criar prova online, criar prova com IA, IA para criar provas, criador de provas, gerador de questões, prova online, criar teste online',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Início',
    breadcrumb: 'Gerador de provas',
    appName: 'Gerador de provas com IA do Formester',
    appDescription:
      'Transforme um PDF, um prompt ou uma URL em uma prova com pontuação em segundos. Gere perguntas, gabarito e regras de correção com IA e depois edite, publique e corrija automaticamente em um só lugar.',
  },

  hero: {
    title: 'Gerador de provas com IA: de um PDF ou prompt a **uma prova com pontuação**',
    description:
      'Crie uma prova ou um exame online. Envie um PDF ou suas anotações, ou digite um prompt como “teste de compliance de RH, 15 perguntas, com base na política anexada”. Em segundos você tem uma prova completa com o gabarito pronto, para definir o tempo, dar nota e compartilhar.',
    button: 'Gerar perguntas',
    placeholder:
      'Cole anotações de aula, um trecho de uma política ou um material de treinamento. Geramos as perguntas a partir do que você colou, não do que achamos que é o tema.',
    suggestions: {
      first: {
        label: 'Prova de biologia',
        text: 'Crie uma prova de biologia sobre a célula com 20 perguntas de múltipla escolha e 5 de resposta curta.',
      },
      compliance: {
        label: 'Teste de compliance de RH',
        text: 'Crie um teste de compliance de RH com 15 perguntas e correção automática.',
      },
      javascript: {
        label: 'Teste de JavaScript',
        text: 'Crie um teste de JavaScript de 30 minutos para um processo seletivo, com 8 perguntas de múltipla escolha e correção automática.',
      },
    },
    footer: [
      'Crie provas em segundos',
      'Sem configuração técnica',
      `Usado por mais de ${USER_COUNT} professores, instrutores e equipes de T&D`,
    ],
  },

  trustBadges: {
    title: `Mais de ${USER_COUNT} empresas, professores e profissionais de marketing no mundo todo confiam no Formester`,
  },

  demos: {
    eyebrow: 'Na prática',
    title: 'Veja funcionando com três exemplos reais',
    description:
      'Três materiais de origem, três provas diferentes, a mesma ferramenta. Abaixo estão as primeiras perguntas que cada geração produziu, traduzidas do inglês. Clique para fazer a versão completa.',
    sourceLabel: 'Fonte:',
    outputLabel: 'Resultado:',
    questions: 'perguntas',
    seconds: (seconds) => `${seconds} s`,
    generation: 'de geração',
    questionNumber: (number, count) => `Pergunta ${number} de ${count}`,
    multipleChoice: 'Múltipla escolha',
    shortAnswer: 'Resposta curta',
    modelAnswer: 'Resposta modelo:',
    button: 'Fazer a prova completa (em inglês)',
    biology: {
      kind: 'Sala de aula',
      title: 'Prova de biologia: a célula',
      source: 'Prompt simples de IA',
      output: '20 perguntas de múltipla escolha e 5 de resposta curta',
      description:
        'Prévia das três primeiras perguntas. A prova completa tem 20 perguntas de múltipla escolha e 5 de resposta curta, com gabarito e pontos por pergunta.',
      organelle: {
        question:
          'Qual organela é a principal responsável por produzir o ATP da célula por meio da fosforilação oxidativa?',
        options: ['O núcleo', 'A mitocôndria', 'O complexo de Golgi', 'O retículo endoplasmático liso'],
      },
      plantCell: {
        question:
          'Uma célula vegetal é colocada em água destilada e incha, mas não se rompe. Qual estrutura explica melhor por quê?',
        options: [
          'A membrana plasmática',
          'O vacúolo central',
          'A parede celular rígida de celulose',
          'O envelope do cloroplasto',
        ],
      },
      membrane: {
        question:
          'Explique como a estrutura dobrada da membrana mitocondrial interna se relaciona com a sua função na produção de ATP. De duas a três frases.',
        placeholder:
          'Os alunos digitam a resposta aqui. A revisão com ajuda da IA sugere uma nota com base nos critérios.',
        answer:
          'As cristas dobram a membrana interna para que a área da superfície seja grande em relação ao volume. Assim cabem mais complexos da cadeia de transporte de elétrons e mais ATP sintase, o que aumenta a produção de ATP por mitocôndria.',
      },
      moreCount: 'Mais 22 perguntas',
      more: 'na prova completa, incluindo mais quatro de resposta curta.',
    },
    compliance: {
      kind: 'Empresas',
      title: 'Teste de compliance sobre assédio no trabalho',
      source: 'Prompt simples de IA',
      output: '20 perguntas de múltipla escolha e 5 de resposta curta',
      description:
        'Prévia das três primeiras perguntas. O teste completo tem 20 perguntas de múltipla escolha e 5 de resposta curta, com correção automática pelo gabarito.',
      definition: {
        question:
          'Qual das opções abaixo descreve melhor o assédio no trabalho segundo uma política padrão de empresa?',
        options: [
          'Um único elogio educado sobre a apresentação de um colega',
          'Comentários indesejados e repetidos sobre a aparência ou a identidade de um colega',
          'Perguntar a um colega como foi o fim de semana',
          'Discordar da abordagem de um colega para um projeto em uma reunião',
        ],
      },
      firstStep: {
        question: 'Se você presenciar o que acredita ser assédio no trabalho, o primeiro passo recomendado é:',
        options: [
          'Confrontar a pessoa acusada de assédio a sós',
          'Publicar sobre o ocorrido em uma rede social pública',
          'Denunciar pelo canal interno de denúncias designado',
          'Esperar para ver se o comportamento se repete antes de agir',
        ],
      },
      teamLead: {
        question:
          'Uma líder de equipe ouve alguém da equipe fazer repetidamente comentários indesejados sobre o sotaque de um colega. Descreva, em ordem, os dois passos que ela deve seguir. De duas a três frases.',
        placeholder:
          'Os funcionários digitam a resposta aqui. A revisão com ajuda da IA sugere uma nota, e o RH pode alterá-la antes da divulgação dos resultados.',
        answer:
          'Primeiro, interromper o comportamento na hora, dizendo o que aconteceu e pedindo que pare. Depois, denunciar pelo canal interno de denúncias designado em até um dia útil, para que o RH possa investigar.',
      },
      moreCount: 'Mais 22 perguntas',
      more: 'no teste completo, incluindo mais quatro situações de resposta curta.',
    },
    football: {
      kind: 'Treinamento esportivo',
      title: 'Verificação pós-treino de futebol sub-15',
      source: 'Anotações coladas de uma semana de treinos',
      output: '10 perguntas de múltipla escolha, 5 minutos',
      description:
        'Prévia das três primeiras perguntas. O quiz completo tem 10 perguntas de múltipla escolha, com limite de cinco minutos, feito para ver quem entendeu os conceitos táticos da semana.',
      wingers: {
        question: 'No 4-3-3, a principal função dos dois pontas com a bola rolando é:',
        options: [
          'Defender o meio-campo quando perdemos a posse',
          'Recompor só nas bolas paradas',
          'Abrir a defesa adversária pelos lados e cruzar para a área',
          'Recuar para a linha de defesa e formar uma linha de cinco',
        ],
      },
      pressing: {
        question:
          'No treino de pressão de quarta-feira, o sinal para o trio de ataque pressionar a linha de defesa adversária era:',
        options: [
          'Toda vez que o goleiro adversário está com a bola',
          'Um recuo para um zagueiro ou um primeiro toque ruim',
          'Quando o centroavante adversário recua para buscar a bola',
          'Sempre que o árbitro apita',
        ],
      },
      underPressure: {
        question:
          'Você recebe a bola no seu campo e dois adversários chegam para marcar ao mesmo tempo. Segundo as orientações desta semana, a primeira opção deve ser:',
        options: [
          'Chutar a bola para fora, para a lateral, e reorganizar o time',
          'Tentar driblar os dois adversários',
          'Tabelar com o companheiro livre mais próximo para sair da pressão',
          'Dar um chutão para a frente, sem olhar onde estão os companheiros',
        ],
      },
      moreCount: 'Mais 7 perguntas',
      more: 'no quiz completo, cada uma ligada a um exercício que o time fez nesta semana.',
    },
  },

  inputs: {
    eyebrow: 'Em resumo',
    title: 'Entradas e tipos de pergunta',
    description: 'A lista real de recursos. Nada escondido em uma página de preços.',
    upload: {
      title: 'O que você pode enviar',
      label: 'Materiais de origem',
      description:
        'PDF, DOCX, PPTX, TXT, texto colado, prompts, URLs e links de aulas no YouTube. Até 100 páginas ou 50 MB por arquivo no plano gratuito. 500 páginas nos planos pagos.',
      pills: ['PDF', 'DOCX', 'PPTX', 'TXT', 'URL', 'YouTube', 'Prompt'],
    },
    questionTypes: {
      title: 'Tipos de pergunta que você recebe',
      label: 'Formatos de saída',
      description:
        'Múltipla escolha, verdadeiro ou falso, preencher lacunas, resposta curta, associação, resposta numérica e pergunta aberta. Misture tipos de pergunta em uma mesma prova, defina os pontos de cada pergunta e separe o gabarito antes de publicar.',
      pills: [
        'Múltipla escolha',
        'Verdadeiro ou falso',
        'Preencher lacunas',
        'Resposta curta',
        'Associação',
        'Numérica',
        'Aberta',
      ],
    },
    languages: {
      title: 'Idiomas',
      label: 'Saída',
      description:
        'Mais de 180 idiomas, incluindo inglês, espanhol, francês, híndi, árabe, mandarim, japonês, alemão, português e turco.',
    },
  },

  quality: {
    eyebrow: 'Qualidade das perguntas',
    title: 'Provas com perguntas aproveitáveis, não perguntas que você precisa conferir linha por linha',
    paragraphs: [
      'Quando a IA escreve uma prova, ela escolhe o tipo certo para cada pergunta, escreve alternativas incorretas plausíveis em vez de opções óbvias demais e monta o gabarito ao mesmo tempo. Na múltipla escolha, são quatro alternativas, duas delas realmente concorrentes, e não uma correta e três absurdas. A resposta curta ganha um padrão de aceitação claro. O verdadeiro ou falso evita armadilhas de dupla negação. São as pequenas decisões que quem elabora uma prova normalmente toma à mão para cada pergunta.',
      'Todo rascunho abre no editor do Formester, nunca como um resultado travado. Reescreva o enunciado, troque uma alternativa incorreta, mude a dificuldade, gere de novo uma única pergunta ou altere o gabarito. A IA resolve os 80% óbvios, e o editor é onde os últimos 20% recebem o julgamento humano.',
    ],
    listLabel: 'O que a IA resolve automaticamente',
    listTitle: 'Cinco decisões que você não precisa tomar',
    wrongAnswers: {
      name: 'Alternativas incorretas plausíveis',
      text: ' em todas as perguntas de múltipla escolha, em vez de opções óbvias que quem faz a prova descarta na hora.',
    },
    answerKey: {
      name: 'Gabarito montado junto com as perguntas',
      text: ', para você não precisar refazer o gabarito depois de editar as perguntas.',
    },
    difficulty: {
      name: 'Mistura de dificuldades',
      text: ' na prova (fácil, média, difícil), para que as notas se distribuam como numa prova de verdade.',
    },
    questionTypes: {
      name: 'Variedade de tipos de pergunta',
      text: ' entre múltipla escolha, verdadeiro ou falso, resposta curta e associação, em vez de 20 perguntas de múltipla escolha seguidas.',
    },
    cueWords: {
      name: 'Alerta para palavras que dão pistas',
      text: ' como “sempre”, “nunca” e “todas as anteriores”, que revelam a resposta antes de a pessoa ler as alternativas.',
    },
  },

  steps: {
    title: 'Como criar uma prova em segundos',
    description:
      'Crie e lance uma prova completa rapidamente com IA. Siga estes passos simples para gerar as perguntas, personalizar a prova e começar a receber respostas sem trabalho manual.',
    generate: {
      title: 'Gere a prova com IA',
      description_markdown:
        'Entre na sua conta, clique em **New Form** e escolha **AI Quiz**. Digite seu prompt, como “Gere uma prova sobre mudanças climáticas”, e clique em **Generate**.',
      imageAlt: 'Captura de tela do criador de quiz com IA do Formester',
    },
    customize: {
      title: 'Personalize a prova',
      description_markdown:
        'Edite o layout, adicione ou remova perguntas ou mude os tipos de pergunta. Você pode **[incorporar imagens e vídeos (em inglês)](/blog/how-to-upload-photo-to-online-form/)** ou perguntas de verdadeiro ou falso e de múltipla escolha.',
      imageAlt: 'Captura de tela do editor de formulários do Formester',
    },
    design: {
      title: 'Ajuste o design da prova',
      description_markdown:
        'Confira o resultado. Gere de novo uma única pergunta, troque uma alternativa incorreta, mude uma resposta correta ou ajuste os pontos. Adicione uma introdução, um limite de tempo, uma nota mínima e lógica de ramificação. Aplique um [tema pronto](/features/branding-kit/) do seu kit de marca para que a prova pareça ter saído da sua escola, não de um SaaS qualquer.',
      imageAlt: 'Tela de design do Formester',
    },
    scoring: {
      title: 'Defina a pontuação ou os resultados',
      description_markdown:
        'Para automatizar a pontuação, vá até a aba **“Advanced”**. Use o recurso **“Scored Quiz”** para atribuir pontos a cada resposta de cada pergunta.\n\nSe você quiser mostrar páginas de agradecimento diferentes conforme as respostas, use o recurso **[“Outcome Quiz” (em inglês)](/blog/how-to-create-an-outcome-quiz/)**.',
      imageAlt: 'Tela de pontuação do Formester',
    },
    publish: {
      title: 'Publique e compartilhe',
      description_markdown:
        'Quando estiver satisfeito com o design e o funcionamento da prova, clique em **Publish.** Depois, vá até a aba **Share** para ajustar as configurações de compartilhamento.\n\nNela você pode **[limitar a data, o horário e o número de envios](/features/form-limiter/)**. Para compartilhar a prova, é só copiar o link e enviá-lo para quem vai fazer a prova pelas redes sociais.',
      imageAlt: 'Tela de publicação do Formester',
    },
    analyze: {
      title: 'Analise os resultados',
      description_markdown:
        'Para analisar os resultados da prova, vá até a aba **Results** para ver as respostas dos participantes. Depois, você pode exportar os resultados em um arquivo CSV ou **[integrar com o Google Sheets](/integrations/google-sheets/)**.',
      imageAlt: 'Captura de tela das análises do Formester',
    },
  },

  whyPick: {
    eyebrow: 'Por que escolher o Formester',
    title: 'Por que professores e instrutores escolhem o Formester como gerador de provas com IA',
    description:
      'Seis motivos que fazem educadores e líderes de T&D voltarem, tirados de como o produto é usado de verdade, não de uma lista de recursos.',
    freePlan: {
      title: 'Gerador de provas com IA no plano gratuito',
      description:
        'Gere uma prova completa a partir de um prompt, do PDF de um programa de curso ou de uma lista de perguntas antes de decidir se vai pagar. Você também pode [transformar esse mesmo material em um formulário editável com IA](/ai-form-generator/#ai-form-builder). Sem cartão de crédito, sem prazo de expiração, sem marca-d’água na prova impressa.',
    },
    answerKey: {
      title: 'Gabarito montado junto com as perguntas',
      description:
        'A correção é montada junto com as perguntas. Edite um enunciado, troque uma alternativa incorreta, altere o gabarito ali mesmo. As notas são calculadas no envio. Sem planilha, sem critérios manuais, sem refazer a folha de respostas à meia-noite antes da aula.',
    },
    questionTypes: {
      title: 'Vários tipos de pergunta em uma prova',
      description:
        'Múltipla escolha, verdadeiro ou falso, resposta curta e associação convivem na mesma prova. A IA escolhe o tipo certo para cada pergunta, em vez de fazer 20 perguntas de múltipla escolha seguidas.',
    },
    editable: {
      title: 'Todo rascunho é editável',
      description:
        'O que a IA entrega é o primeiro rascunho, nunca a palavra final. Reescreva um enunciado, gere de novo uma única pergunta, mude a dificuldade, troque uma alternativa incorreta ou use um modelo. Nada fica travado.',
    },
    routing: {
      title: 'Encaminhamento por nota com lógica condicional',
      description:
        'Envie quem faz a prova para um reforço se a nota ficar abaixo de 60%, para [um certificado (em inglês)](/blog/how-to-pre-fill-forms-for-certificates-and-feedback/) se for aprovado e para o próximo módulo se gabaritar. O plano Personal libera a lógica condicional completa.',
    },
    privacy: {
      title: 'Os dados dos alunos continuam sendo dos alunos',
      description:
        'As respostas das provas não são usadas para treinar modelos de IA, veicular publicidade ou alimentar análises. Isso está escrito na seção 4.4 do nosso DPA. Em conformidade com o GDPR, o UK GDPR e a CCPA. Criptografia em repouso, TLS em trânsito e pronto para auditoria mediante solicitação.',
    },
  },

  exam: {
    eyebrow: 'Criador de exames',
    title: 'Aplique como uma prova, não só como um quiz',
    description:
      'Um quiz de treino pode ser mais solto. Uma prova bimestral ou um exame de certificação, não. Quando a nota conta, você precisa de um relógio, de uma forma justa de pontuar os chutes e de um período fixo para a prova. Formester oferece tudo isso na mesma prova que você acabou de gerar. Quer um quiz de treino mais leve? Experimente o [criador de quiz com IA](/ai-quiz-maker/).',
    timer: {
      title: 'Um cronômetro que começa onde você quiser',
      before: 'Ative',
      setting: 'Timed Submissions',
      after:
        'nas configurações do formulário e dê aos alunos duas horas, 40 minutos ou o tempo que precisar. Escolha a página em que o relógio começa, para que a página de instruções não consuma o tempo da prova.',
    },
    negativeMarking: {
      title: 'Pontuação negativa para chutes',
      description:
        'Dê um ponto à opção correta e menos um à opção errada. Quem chuta perde pontos, então a nota mostra o que a pessoa realmente sabe. [Veja como configurar uma prova com tempo e pontuação negativa (em inglês)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
    },
    sections: {
      title: 'Seções e um período fixo para a prova',
      description:
        'Coloque cada matéria em uma página, como matemática, ciências e inglês. Depois, [programe quando a prova abre e fecha](/features/form-limiter/), para que ninguém envie depois do prazo. Para dissertativas e respostas curtas, a [correção com IA](/ai-grading-software/) sugere uma nota que você pode aceitar ou mudar.',
    },
  },

  audience: {
    title: 'Quem usa o gerador de provas com IA do Formester',
    description:
      'Toda prova tem uma função. Veja como o Formester se encaixa nas que vemos com mais frequência. Os modelos estão em inglês.',
    teachers: {
      title: 'Professores',
      description:
        'Envie o capítulo que você acabou de dar. Saia com uma prova de vinte perguntas, classificada pela taxonomia de Bloom e ligada aos números das páginas que você enviou. Exporte para o Google Forms, o Canvas ou o Moodle antes de o sinal tocar.',
      button: 'Ver nossos modelos de quiz',
    },
    corporate: {
      title: 'T&D corporativo e instrutores',
      description:
        'Envie a política antiassédio de quarenta páginas que ninguém lê. Receba um teste de compliance de quinze perguntas escrito a partir da própria política, não de um modelo genérico. Ramifique as perguntas por família de cargos, corrija automaticamente e envie o resultado (aprovado ou reprovado) direto para o seu LMS, para que o RH não precise correr atrás de ninguém.',
      button: 'Ver nossos modelos de formulários de treinamento',
    },
    recruiters: {
      title: 'Recrutadores e equipes de contratação',
      description:
        'Faça a triagem de candidatos com um teste de habilidades específico para a vaga, criado a partir da descrição da vaga ou dos critérios da entrevista. Corrija respostas curtas com revisão assistida por IA. Monte a lista final em uma só tela.',
      button: 'Ver nossos modelos de avaliação de habilidades',
    },
    coaches: {
      title: 'Treinadores e organizadores de bootcamps',
      description:
        'Envie as anotações das sessões da semana. Receba uma verificação de aprendizagem de dez perguntas, para compartilhar no Slack ou no WhatsApp, com acompanhamento em tempo real de quem já concluiu. Você descobre as duas pessoas que não entenderam o mesmo conceito antes do treino da semana seguinte.',
    },
    students: {
      title: 'Estudantes e autodidatas',
      description:
        'Cole uma semana de anotações de aula. Receba um simulado com explicações que você pode refazer, embaralhar e usar para marcar as perguntas que ainda erra. Grátis para sempre no plano básico.',
    },
  },

  developers: {
    eyebrow: 'Para desenvolvedores',
    title: 'Os resultados das suas provas, prontos para a IA que você já usa.',
    description:
      'Toda prova do Formester vem com uma API REST e um servidor MCP, então as notas não param em um CSV. Envie os resultados para o seu LMS. Leve os dados de cada pergunta para um copiloto de ensino. Nenhuma outra ferramenta desta lista oferece MCP.',
    mcp: {
      badge: 'Servidor MCP',
      title: 'Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.',
      chips: ['Claude', 'ChatGPT', 'Agentes personalizados'],
      description:
        'Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia os resultados das suas provas diretamente. Pergunte ao Claude “quais perguntas mais confundiram os alunos neste semestre?” ou use um agente personalizado para agrupar quem fez a prova por faixa de nota e esboçar um plano de reforço para os 25% com as notas mais baixas.',
      button: 'Ler a documentação do MCP (em inglês) →',
    },
    restApi: {
      badge: 'API REST v2',
      title: 'Ou crie direto na API REST.',
      chips: ['Token self-service', 'Webhooks', 'Plano Business ou superior'],
      description:
        'Envie as notas para o seu LMS, leve o desempenho por pergunta para um diário de classe ou monte um fluxo de análise sob medida que sinalize os alunos com dificuldade. Gere seu token em app.formester.com/api em dois cliques, sem abrir chamado e sem esperar.',
      button: 'Ler a documentação da API (em inglês) →',
    },
  },

  extras: {
    title: 'Feito para o dia da prova, não para o dia da demonstração',
    autoresponder: {
      title: 'Resposta automática por e-mail',
      description_markdown:
        'Com a **[resposta automática por e-mail](/features/autoresponder-email/)**, você envia automaticamente notificações personalizadas por e-mail via SMTP para quem fez a prova.\n\nVocê também pode configurar o seu e-mail para receber notificações na hora a cada novo envio.',
      imageAlt: 'Captura de tela da resposta automática por e-mail do Formester',
    },
    qrCode: {
      title: 'Gerador de QR code',
      description_markdown:
        'Se você quiser criar um QR code exclusivo para esta prova, use o **[gerador de QR code integrado](/features/qr-code-generator/)**. Depois, é só compartilhar. \n\nVocê encontra esse recurso nas configurações de **“Share”**. Basta baixar o QR code gerado e compartilhar com quem vai fazer a prova.',
      imageAlt: 'Captura de tela do gerador de QR code do Formester',
    },
    offline: {
      title: 'Funciona offline quando o Wi-Fi não funciona',
      description_markdown:
        'Ative os [formulários offline](/features/offline-forms/) e a prova continua funcionando quando a internet cai. Os envios ficam guardados no aparelho e são sincronizados assim que a conexão volta. Bom para treinamentos de campo, avaliações fora da empresa e qualquer sala de aula em que o roteador escolhe o pior momento para parar.',
      imageAlt: 'Captura de tela do recurso offline do Formester',
    },
    submissions: {
      title: 'Controle de envios que cabe no horário real da aula',
      description_markdown:
        'Defina com o limitador de formulários o período exato em que a prova fica no ar e limite o total de envios, para não receber uma enxurrada depois do sinal. A [verificação de e-mail](/features/email-verification/) garante que cada envio venha de um endereço real que você espera. A proteção contra spam bloqueia robôs antes que ocupem uma vaga.',
      imageAlt: 'Controle de envios que cabe no horário real da aula',
    },
  },

  privacy: {
    eyebrow: 'Privacidade e propriedade dos dados',
    title: 'Seu conteúdo não é usado para treinar nenhuma IA. Nem a sua, nem a nossa, nem a de terceiros.',
    paragraphs: [
      'Quando você envia um PDF, cola um prompt ou gera uma prova, esse conteúdo é usado para gerar a sua prova e mais nada. Conforme a seção 4.4 do nosso DPA, Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos. A integração com o Google Gemini que usamos nos recursos de IA segue o mesmo limite.',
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
    title: 'O que os usuários acham do Formester',
    note: 'Os depoimentos foram traduzidos do inglês.',
    thibaud: 'Gosto muito do Formester. É limpo e direto, e faz bem o que se propõe a fazer.',
    jilson:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
    costanza:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    deepika:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
    chris:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
    michele:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
    alex: 'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
  },

  more: {
    title: 'Mais do Formester para professores e instrutores',
    description:
      'Crie mais do que provas. Modelos e guias para completar o seu processo de avaliação. Os modelos estão em inglês.',
    quizMaker: 'Nosso criador de quiz com correção automática',
    questionnaire: 'Criador de questionários online',
    quizTemplates: 'Modelos de quiz prontos para usar',
    schools: 'Formulários para escolas e universidades',
    training: 'Formulários de treinamento e T&D',
    skills: 'Modelo de avaliação de habilidades de funcionários',
    teacherTools: 'Os melhores criadores de quiz para professores (em inglês)',
    assessments: 'Formester para treinamentos e avaliações',
  },

  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        category: 'Perguntas gerais',
        question: 'O que é um gerador de provas com IA?',
        answer:
          'Um gerador de provas com IA é uma ferramenta que ajuda você a criar provas completas automaticamente. Você digita um tema ou um prompt curto, e o sistema cria as perguntas, as alternativas e as regras de pontuação. Isso economiza tempo e dispensa escrever cada pergunta à mão.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Posso usar o Formester para criar exames?',
        answer:
          'Sim. Gere as perguntas a partir do seu programa de curso, das suas anotações ou de um PDF e depois divida o exame em seções, uma por página. Defina um limite de tempo, adicione pontuação negativa se quiser desestimular os chutes e [programe quando o exame abre e fecha](/features/form-limiter/). O Formester corrige as questões objetivas no envio, e a [correção com IA](/ai-grading-software/) ajuda com as respostas escritas.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Existe um criador de provas online grátis para professores?',
        answer:
          'Sim. O Formester é grátis para começar. Os professores podem gerar uma prova a partir de anotações ou de um PDF, adicionar um limite de tempo e seções e compartilhar por link. As questões objetivas são corrigidas automaticamente, e a [correção com IA](/ai-grading-software/) sugere notas para as respostas escritas.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Qual é a diferença entre um criador de provas e um criador de quiz?',
        answer:
          'Um quiz costuma ser curto e valer pouco. Uma prova ou um exame conta para a nota, então precisa de limite de tempo, regras de pontuação e um período fixo. O Formester faz os dois. Para quizzes de treino curtos, veja o [criador de quiz com IA](/ai-quiz-maker/).',
      },
      {
        category: 'Perguntas gerais',
        question: 'Como funciona um gerador de provas com IA?',
        answer:
          'Você digita um tema, como “prova básica de álgebra” ou “quiz de treinamento em segurança do trabalho”. A IA analisa o que você escreveu e gera perguntas relevantes com alternativas. Depois, você pode editar as perguntas, ajustar a dificuldade, definir as notas e publicar a prova.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Quem pode usar uma IA para criar provas?',
        answer:
          'Professores, estudantes, instrutores, equipes de RH e empresas. Qualquer pessoa que precise de avaliações rápidas, confiáveis e com correção automática.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Posso criar uma prova sem programar?',
        answer:
          'Sim. Você pode criar e publicar uma prova online completa sem escrever nenhuma linha de código. Tudo funciona em uma interface simples: você digita um tema, revisa as perguntas geradas e personaliza o que for preciso.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Que formatos de arquivo posso enviar?',
        answer:
          'PDF e TXT, com até 100 páginas ou 50 MB por arquivo no plano gratuito. Você também pode colar texto, informar uma URL ou trazer formulários de outras plataformas, como Jotform, Typeform e Google Forms. Combine fontes se a sua prova precisar cobrir mais de um documento.',
      },
      {
        category: 'Perguntas gerais',
        question: 'O gerador de provas com IA é grátis?',
        answer:
          'Sim. O gerador de provas com IA do Formester é grátis. Não é preciso cartão de crédito para criar a conta, e você pode gerar e publicar provas no plano gratuito. Os planos pagos liberam marca personalizada, integrações avançadas e limites de respostas maiores.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Quantas perguntas posso gerar a partir de um único arquivo?',
        answer: 'Você pode gerar um número ilimitado de perguntas.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Posso editar as perguntas que a IA gera?',
        answer:
          'Sim. Reescreva qualquer enunciado, troque uma alternativa incorreta, mude uma resposta correta, ajuste os pontos ou gere de novo uma única pergunta sem mexer no resto. Nada é publicado até você clicar em **Publish**.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Quais tipos de pergunta são aceitos?',
        answer:
          'Múltipla escolha, verdadeiro ou falso, preencher lacunas, resposta curta, associação, resposta numérica e pergunta aberta.',
      },
      {
        category: 'Perguntas gerais',
        question: 'Ele gera gabarito e regras de correção?',
        answer:
          'Sim. Toda prova gerada vem com gabarito, pontos por pergunta e crédito parcial opcional em perguntas com várias partes. Corrija automaticamente as questões objetivas e corrija as respostas curtas com [revisão assistida por IA](/features/quiz-maker-features/). Altere qualquer nota e deixe um comentário para o aluno.',
      },
      {
        category: 'Perguntas gerais',
        question: 'As perguntas que a IA gera são precisas?',
        answer:
          'Cada pergunta é verificada com base no material que você enviou e sinalizada se não puder ser respondida a partir dele.',
      },
      {
        category: 'Criando provas',
        question: 'Como criar perguntas de múltipla escolha com IA?',
        answer:
          'Escreva na caixa acima o tema e quantas perguntas você quer, por exemplo dez perguntas de múltipla escolha sobre a Revolução Francesa. A IA gera as perguntas com as alternativas e o gabarito. Depois, você revisa tudo no editor, troca as alternativas incorretas, ajusta os pontos e compartilha a prova por link ou QR code.',
      },
      {
        category: 'Criando provas',
        question: 'Posso definir um limite de tempo para a prova?',
        answer:
          'Sim. Ative **Timed Submissions** em **Form Behavior**, defina o tempo em horas, minutos ou segundos e escolha a página em que o relógio começa. Nas provas, você pode combinar o cronômetro com a pontuação negativa. Este guia mostra as duas coisas: [como criar uma prova com tempo e pontuação negativa (em inglês)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
      },
      {
        category: 'Criando provas',
        question: 'A IA também gera as respostas corretas?',
        answer:
          'Sim. O gerador de provas com IA do Formester não só cria as perguntas como também sugere as respostas corretas.',
      },
      {
        category: 'Criando provas',
        question: 'Quem faz a prova pode pausar e continuar depois?',
        answer:
          'Sim, os alunos podem salvar o progresso e continuar depois. Ótimo para provas longas ou conexões ruins.',
      },
      {
        category: 'Criando provas',
        question: 'Posso visualizar a prova antes de compartilhar?',
        answer:
          'Sim. Antes de publicar, você pode visualizar a prova gerada por IA para ver exatamente como ela aparece para quem vai fazê-la.',
      },
      {
        category: 'Criando provas',
        question: 'De quem são as provas que eu crio?',
        answer:
          'Suas. O Formester não treina modelos com os seus arquivos nem com as provas que você gera. Você pode excluir uma prova, um arquivo de origem ou um espaço de trabalho inteiro a qualquer momento.',
      },
      {
        category: 'Softwares e ferramentas',
        question: 'Qual é o melhor gerador de provas com IA para professores?',
        answer:
          'O Formester é um dos melhores. Ele cria provas com IA, corrige as respostas automaticamente, aceita conteúdo multimídia e é fácil de usar.',
      },
      {
        category: 'Softwares e ferramentas',
        question: 'Qual ferramenta ajuda a criar o seu próprio quiz?',
        answer:
          'O criador de quiz com IA do Formester ajuda você a montar o seu próprio quiz rapidamente. É só digitar um tema, e ele gera as perguntas, as respostas e a pontuação.',
      },
      {
        category: 'Softwares e ferramentas',
        question: 'Qual é o melhor software para criar provas?',
        answer:
          'O Formester está entre as melhores ferramentas para criar provas. Ele oferece geração de provas com IA, correção automática, funcionamento offline e análises detalhadas.',
      },
    ],
  },
}
