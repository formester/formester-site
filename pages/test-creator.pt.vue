<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Gerar perguntas"
      placeholder="Cole anotações de aula, um trecho de uma política ou um material de treinamento. Geramos as perguntas a partir do que você colou, não do que achamos que é o tema."
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-three-real-inputs" aria-labelledby="fmstr-cmp-three-real-inputs-heading">
            <div class="fmstr-cmp-three-real-inputs__inner">
              <header class="fmstr-cmp-three-real-inputs__header">
                <span class="fmstr-cmp-three-real-inputs__eyebrow">Na prática</span>
                <h2 id="fmstr-cmp-three-real-inputs-heading" class="fmstr-cmp-three-real-inputs__heading">
                  Veja funcionando com três exemplos reais
                </h2>
                <p class="fmstr-cmp-three-real-inputs__intro">
                  Três materiais de origem, três provas diferentes, a mesma ferramenta. Abaixo estão as primeiras
                  perguntas que cada geração produziu, traduzidas do inglês. Clique para fazer a versão completa.
                </p>
              </header>

              <div class="fmstr-cmp-three-real-inputs__grid">
                <div v-for="card in demoCards" :key="card.title" class="fmstr-cmp-three-real-inputs__wrap">
                  <article class="fmstr-cmp-three-real-inputs__card">
                    <header class="fmstr-cmp-three-real-inputs__card-head">
                      <span class="fmstr-cmp-three-real-inputs__kind">{{ card.kind }}</span>
                      <h3 class="fmstr-cmp-three-real-inputs__card-title">{{ card.title }}</h3>
                      <div class="fmstr-cmp-three-real-inputs__meta">
                        <span><strong>Fonte:</strong> {{ card.source }}</span>
                        <span><strong>Resultado:</strong> {{ card.output }}</span>
                      </div>
                      <div class="fmstr-cmp-three-real-inputs__pills">
                        <span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.count }}</strong> perguntas</span
                        ><span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.seconds }} s</strong> de geração</span
                        >
                      </div>
                    </header>
                    <div class="fmstr-cmp-three-real-inputs__body">
                      <p class="fmstr-cmp-three-real-inputs__body-intro">{{ card.intro }}</p>
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-three-real-inputs__qn">
                        <div class="fmstr-cmp-three-real-inputs__qn-head">
                          <span class="fmstr-cmp-three-real-inputs__qn-num"
                            >Pergunta {{ i + 1 }} de {{ card.count }}</span
                          >
                          <div class="fmstr-cmp-three-real-inputs__qn-tags">
                            <span
                              class="fmstr-cmp-three-real-inputs__qn-tag"
                              :class="
                                q.options
                                  ? 'fmstr-cmp-three-real-inputs__qn-tag--mcq'
                                  : 'fmstr-cmp-three-real-inputs__qn-tag--short'
                              "
                              >{{ q.options ? 'Múltipla escolha' : 'Resposta curta' }}</span
                            >
                          </div>
                        </div>
                        <p class="fmstr-cmp-three-real-inputs__qn-text">{{ q.text }}</p>
                        <ul v-if="q.options" class="fmstr-cmp-three-real-inputs__qn-opts">
                          <li
                            v-for="(option, j) in q.options"
                            :key="option"
                            class="fmstr-cmp-three-real-inputs__qn-opt"
                            :class="{ 'fmstr-cmp-three-real-inputs__qn-opt--correct': j === q.correct }"
                          >
                            <span class="fmstr-cmp-three-real-inputs__qn-letter">{{ 'ABCD'[j] }}</span
                            ><span class="fmstr-cmp-three-real-inputs__qn-bullet"><IconCheck /></span>{{ option }}
                          </li>
                        </ul>
                        <template v-else>
                          <div class="fmstr-cmp-three-real-inputs__qn-short-input">{{ q.input }}</div>
                          <div class="fmstr-cmp-three-real-inputs__qn-answer-note">
                            <IconCheck />
                            <span><strong>Resposta modelo:</strong> {{ q.answer }}</span>
                          </div>
                        </template>
                      </div>
                    </div>
                    <footer class="fmstr-cmp-three-real-inputs__foot">
                      <span class="fmstr-cmp-three-real-inputs__more"
                        ><strong>{{ card.moreCount }}</strong> {{ card.moreText }}</span
                      >
                    </footer>
                  </article>
                  <a class="fmstr-cmp-three-real-inputs__btn" :href="m.links.signup">
                    Fazer a prova completa (em inglês) <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs" aria-labelledby="fmstr-cmp-inputs-heading">
            <div class="fmstr-cmp-inputs__inner">
              <header class="fmstr-cmp-inputs__header">
                <span class="fmstr-cmp-inputs__eyebrow">Em resumo</span>
                <h2 id="fmstr-cmp-inputs-heading" class="fmstr-cmp-inputs__heading">Entradas e tipos de pergunta</h2>
                <p class="fmstr-cmp-inputs__subhead">O que você pode enviar para a IA e o que ela devolve.</p>
              </header>

              <div class="fmstr-cmp-inputs__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs__row">
                  <div class="fmstr-cmp-inputs__label">
                    <span class="fmstr-cmp-inputs__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs__label-text">
                      <span class="fmstr-cmp-inputs__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs__body">
                    <p class="fmstr-cmp-inputs__desc">{{ row.desc }}</p>
                    <div v-if="row.pills" class="fmstr-cmp-inputs__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs__pill">{{ pill }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-tc-quality-control" aria-labelledby="fmstr-cmp-tc-quality-control-heading">
            <div class="fmstr-cmp-tc-quality-control__container">
              <div class="fmstr-cmp-tc-quality-control__inner">
                <div class="fmstr-cmp-tc-quality-control__text">
                  <span class="fmstr-cmp-tc-quality-control__eyebrow">Qualidade das perguntas</span>
                  <h2 id="fmstr-cmp-tc-quality-control-heading" class="fmstr-cmp-tc-quality-control__heading">
                    Provas com perguntas aproveitáveis, não perguntas que você precisa conferir linha por linha
                  </h2>
                  <div class="fmstr-cmp-tc-quality-control__body">
                    <p>
                      Quando a IA escreve uma prova, ela escolhe o tipo certo para cada pergunta, escreve alternativas
                      incorretas plausíveis em vez de opções óbvias demais e monta o gabarito ao mesmo tempo. Na
                      múltipla escolha, são quatro alternativas, duas delas realmente concorrentes, e não uma correta e
                      três absurdas. A resposta curta ganha um padrão de aceitação claro. O verdadeiro ou falso evita
                      armadilhas de dupla negação. São as pequenas decisões que quem elabora uma prova normalmente toma
                      à mão para cada pergunta.
                    </p>
                    <p>
                      Todo rascunho abre no editor do Formester, nunca como um resultado travado. Reescreva o enunciado,
                      troque uma alternativa incorreta, mude a dificuldade, gere de novo uma única pergunta ou altere o
                      gabarito. A IA resolve os 80% óbvios, e o editor é onde os últimos 20% recebem o julgamento
                      humano.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-tc-quality-control__card">
                  <span class="fmstr-cmp-tc-quality-control__pill">O que a IA resolve automaticamente</span>
                  <h3 class="fmstr-cmp-tc-quality-control__card-title">Cinco decisões que você não precisa tomar</h3>
                  <ul class="fmstr-cmp-tc-quality-control__list">
                    <li v-for="check in qualityChecks" :key="check.name" class="fmstr-cmp-tc-quality-control__item">
                      <IconCheck class="fmstr-cmp-tc-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-tc-quality-control__item-text"
                        ><strong>{{ check.name }}</strong
                        >{{ check.text }}</span
                      >
                    </li>
                  </ul>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="Crie e lance uma prova completa rapidamente com IA. Siga estes passos simples para gerar as perguntas, personalizar a prova e começar a receber respostas sem trabalho manual."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-why-pick-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Por que escolher o Formester</span>
                <h2 id="fmstr-cmp-tc-why-pick-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Por que professores e instrutores escolhem o Formester como gerador de provas com IA
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">O que você tem ao criar uma prova ou um exame com o Formester.</p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconShieldCheck :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Gerador de provas com IA no plano gratuito</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Gere uma prova completa a partir de um prompt, do PDF de um programa de curso ou de uma lista de
                    perguntas antes de decidir se vai pagar. Você também pode
                    <a :href="lp('/ai-form-generator/#ai-form-builder')"
                      >transformar esse mesmo material em um formulário editável com IA</a
                    >. Sem cartão de crédito e sem prazo de expiração.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconCheckboxTick :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Gabarito montado junto com as perguntas</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    A correção é montada junto com as perguntas. Edite um enunciado, troque uma alternativa incorreta,
                    altere o gabarito ali mesmo. As notas são calculadas no envio. Sem planilha, sem critérios manuais,
                    sem refazer a folha de respostas à meia-noite antes da aula.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconRowsStack :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Vários tipos de pergunta em uma prova</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Múltipla escolha, verdadeiro ou falso, lista suspensa e resposta curta cabem na mesma prova. A IA
                    escolhe o tipo certo para cada pergunta, em vez de fazer 20 perguntas de múltipla escolha seguidas.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPenLine :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Todo rascunho é editável</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    O que a IA entrega é o primeiro rascunho, nunca a palavra final. Reescreva um enunciado, gere de
                    novo uma única pergunta, mude a dificuldade, troque uma alternativa incorreta ou use um modelo. Nada
                    fica travado.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPathRoute :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Encaminhamento por nota com lógica condicional</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Envie quem faz a prova para um reforço se a nota ficar abaixo de 60%, para
                    <a :href="lp('/blog/how-to-pre-fill-forms-for-certificates-and-feedback/')"
                      >um certificado (em inglês)</a
                    >
                    se for aprovado e para o próximo módulo se gabaritar. O plano Personal libera a lógica condicional
                    completa.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconMessageCircle :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Os dados dos alunos continuam sendo dos alunos</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    As respostas das provas não são usadas para treinar modelos de IA, veicular publicidade ou alimentar
                    análises. Isso está escrito na seção 4.4 do nosso DPA. Em conformidade com o GDPR, o UK GDPR e a
                    CCPA. Criptografia em repouso, TLS em trânsito e pronto para auditoria mediante solicitação.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-exam-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Criador de exames</span>
                <h2 id="fmstr-cmp-tc-exam-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Aplique como uma prova, não só como um quiz
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Um quiz de treino pode ser mais solto. Uma prova bimestral ou um exame de certificação, não. Quando a
                  nota conta, você precisa de um relógio, de uma forma justa de pontuar os chutes e de um período fixo
                  para a prova. Formester oferece tudo isso na mesma prova que você acabou de gerar. Quer um quiz de
                  treino mais leve? Experimente o <a :href="lp('/ai-quiz-maker/')">criador de quiz com IA</a>.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Um cronômetro que começa onde você quiser</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Ative <strong>Envios com tempo limite</strong> nas configurações do formulário e dê aos alunos duas
                    horas, 40 minutos ou o tempo que precisar. Escolha a página em que o relógio começa, para que a
                    página de instruções não consuma o tempo da prova.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Pontuação negativa para chutes</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Dê um ponto à opção correta e menos um à opção errada. Quem chuta perde pontos, então a nota mostra
                    o que a pessoa realmente sabe.
                    <a
                      :href="
                        lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')
                      "
                      >Veja como configurar uma prova com tempo e pontuação negativa (em inglês)</a
                    >.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Seções e um período fixo para a prova</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Coloque cada matéria em uma página, como matemática, ciências e inglês. Depois,
                    <a :href="lp('/features/form-limiter/')">programe quando a prova abre e fecha</a>, para que ninguém
                    envie depois do prazo. Para dissertativas e respostas curtas, a
                    <a :href="lp('/ai-grading-software/')">correção com IA</a> sugere uma nota que você pode aceitar ou
                    mudar.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-who-uses-formester" aria-labelledby="fmstr-cmp-who-uses-formester-heading">
            <div class="fmstr-cmp-who-uses-formester__inner">
              <header class="fmstr-cmp-who-uses-formester__header">
                <h2 id="fmstr-cmp-who-uses-formester-heading" class="fmstr-cmp-who-uses-formester__heading">
                  Quem usa o gerador de provas com IA do Formester
                </h2>
                <p class="fmstr-cmp-who-uses-formester__subhead">
                  Toda prova tem uma função. Veja como o Formester se encaixa nas que vemos com mais frequência. Os
                  modelos estão em inglês.
                </p>
              </header>

              <div class="fmstr-cmp-who-uses-formester__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-uses-formester__card">
                  <span class="fmstr-cmp-who-uses-formester__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-uses-formester__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-who-uses-formester__desc">{{ team.desc }}</p>
                  <a v-if="team.cta" class="fmstr-cmp-who-uses-formester__cta" :href="lp(team.path)">
                    {{ team.cta }}
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-tc-api-mcp" aria-labelledby="fmstr-cmp-tc-api-mcp-title">
            <div class="fmstr-cmp-tc-api-mcp__container">
              <header class="fmstr-cmp-tc-api-mcp__header">
                <span class="fmstr-cmp-tc-api-mcp__eyebrow">Para desenvolvedores</span>
                <h2 id="fmstr-cmp-tc-api-mcp-title" class="fmstr-cmp-tc-api-mcp__title">
                  Os resultados das suas provas, prontos para a IA que você já usa.
                </h2>
                <p class="fmstr-cmp-tc-api-mcp__intro">
                  Você recebe os resultados pelo nosso servidor MCP, ou pela API REST no plano Business, então as notas
                  não param em um CSV. Envie os resultados para o seu LMS. Leve os dados de cada pergunta para um
                  copiloto de ensino.
                </p>
              </header>

              <div class="fmstr-cmp-tc-api-mcp__grid">
                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">
                    Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.
                  </h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia os resultados das suas
                    provas diretamente. Pergunte ao Claude “quais perguntas mais confundiram os alunos neste semestre?”
                    ou use um agente personalizado para agrupar quem fez a prova por faixa de nota e esboçar um plano de
                    reforço para os 25% com as notas mais baixas.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Ler a documentação do MCP (em inglês) →</a
                  >
                </article>

                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge fmstr-cmp-tc-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">Ou crie direto na API REST.</h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Token self-service</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Plano Business ou superior</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Envie as notas para o seu LMS, leve o desempenho por pergunta para um diário de classe ou monte um
                    fluxo de análise sob medida que sinalize os alunos com dificuldade. Gere seu token em
                    app.formester.com/api em dois cliques, sem abrir chamado e sem esperar.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Ler a documentação da API (em inglês) →</a
                  >
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-ownership" aria-labelledby="fmstr-cmp-privacy-data-ownership-heading">
            <div class="fmstr-cmp-privacy-data-ownership__container">
              <div class="fmstr-cmp-privacy-data-ownership__inner">
                <div class="fmstr-cmp-privacy-data-ownership__text">
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">Privacidade e propriedade dos dados</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Seu conteúdo não é usado para treinar nenhuma IA. Nem a sua, nem a nossa, nem a de terceiros.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Quando você envia um PDF, cola um prompt ou gera uma prova, esse conteúdo é usado para gerar a sua
                      prova e mais nada. Conforme a seção 4.4 do nosso DPA, Formester não usa os Dados do Cliente para
                      análise, publicidade, marketing ou treinamento de produtos. A integração com o Google Gemini que
                      usamos nos recursos de IA segue o mesmo limite.
                    </p>
                    <p>
                      Criptografia em trânsito e em repouso, hospedagem no Heroku e na AWS, backups automáticos
                      criptografados com retenção de 90 dias e exclusão completa dos dados mediante solicitação. Estamos
                      em conformidade com o GDPR, o UK GDPR e a CCPA. Ainda não temos as certificações SOC 2 e ISO
                      27001, e dizemos isso abertamente, sem rodeios.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">O que diz o DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    “Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de
                    produtos.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Seção 4.4 do Data Processing Agreement (DPA) do Formester. Traduzido do inglês.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
                    <a :href="lp('/dpa/')">Ler o DPA →</a>
                    <a :href="lp('/security/')">Visão geral de segurança →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <CallToActionSection class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-from-formester" aria-labelledby="fmstr-cmp-more-from-formester-heading">
            <div class="fmstr-cmp-more-from-formester__inner">
              <header class="fmstr-cmp-more-from-formester__header">
                <h2 id="fmstr-cmp-more-from-formester-heading" class="fmstr-cmp-more-from-formester__heading">
                  Mais do Formester para professores e instrutores
                </h2>
                <p class="fmstr-cmp-more-from-formester__subhead">
                  Crie mais do que provas. Modelos e guias para completar o seu processo de avaliação. Os modelos estão
                  em inglês.
                </p>
              </header>

              <div class="fmstr-cmp-more-from-formester__grid">
                <a
                  v-for="link in moreLinks"
                  :key="link.path"
                  class="fmstr-cmp-more-from-formester__card"
                  :href="lp(link.path)"
                >
                  <span class="fmstr-cmp-more-from-formester__icon" aria-hidden="true">
                    <component :is="link.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-more-from-formester__label">{{ link.label }}</span>
                  <ArrowRight :size="18" class="fmstr-cmp-more-from-formester__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqWithCategories :title="faqTitle" :categories="faqCategories" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqWithCategories from '@/components/features/FaqWithCategories.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBookOpen from '@/components/icons/IconBookOpen.vue'
import IconBriefcase from '@/components/icons/IconBriefcase.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCoach from '@/components/icons/IconCoach.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconListBullets from '@/components/icons/IconListBullets.vue'
import IconMessageCircle from '@/components/icons/IconMessageCircle.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconPenLine from '@/components/icons/IconPenLine.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconShieldCheck from '@/components/icons/IconShieldCheck.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconTableLayout from '@/components/icons/IconTableLayout.vue'
import IconTranslate from '@/components/icons/IconTranslate.vue'
import IconUploadTray from '@/components/icons/IconUploadTray.vue'
import IconUserCheck from '@/components/icons/IconUserCheck.vue'
import { USER_COUNT } from '@/constants/userCount.pt'
import * as englishPlans from '@/constants/plan'

const m = useMessages()
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/gerador-de-provas/'
const TITLE = 'Gerador de provas online com IA grátis | Formester'
const DESCRIPTION =
  'Gerador de provas com IA grátis: transforme um PDF, suas anotações ou um prompt em uma prova com gabarito, pontuação negativa e correção automática.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Gerador de provas com IA: de um PDF ou prompt a', highlight: false, color: '#000000' },
  { text: 'uma prova com pontuação', highlight: true, color: '#000000' },
]
const heroDescription =
  'Crie uma prova ou um exame online. Envie um PDF ou suas anotações, ou digite um prompt como “teste de compliance de RH, 15 perguntas, com base na política anexada”. Em segundos você tem uma prova completa com o gabarito pronto, para definir o tempo, dar nota e compartilhar.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Prova de biologia',
    text: 'Crie uma prova de biologia sobre a célula com 20 perguntas de múltipla escolha e 5 de resposta curta.',
  },
  {
    label: 'Teste de compliance de RH',
    text: 'Crie um teste de compliance de RH com 15 perguntas e correção automática.',
  },
  {
    label: 'Teste de JavaScript',
    text: 'Crie um teste de JavaScript de 30 minutos para um processo seletivo, com 8 perguntas de múltipla escolha e correção automática.',
  },
]
const heroFooterItems = [
  { text: 'Crie provas em segundos' },
  { text: 'Sem configuração técnica' },
  { text: `Usado por mais de ${USER_COUNT} professores, instrutores e equipes de T&D` },
]

const trustbadgesTitle = [
  {
    text: `Mais de ${USER_COUNT} empresas, professores e profissionais de marketing no mundo todo confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Example tests: the first questions of each, translated from the English page. `correct` is the
// index of the right option; questions without options are open questions with a model answer.
const demoCards = [
  {
    kind: 'Sala de aula',
    title: 'Prova de biologia: a célula',
    seconds: 42,
    source: 'Prompt simples de IA',
    output: '20 perguntas de múltipla escolha e 5 de resposta curta',
    count: 25,
    intro:
      'Prévia das três primeiras perguntas. A prova completa tem 20 perguntas de múltipla escolha e 5 de resposta curta, com gabarito e pontos por pergunta.',
    questions: [
      {
        text: 'Qual organela é a principal responsável por produzir o ATP da célula por meio da fosforilação oxidativa?',
        options: ['O núcleo', 'A mitocôndria', 'O complexo de Golgi', 'O retículo endoplasmático liso'],
        correct: 1,
      },
      {
        text: 'Uma célula vegetal é colocada em água destilada e incha, mas não se rompe. Qual estrutura explica melhor por quê?',
        options: [
          'A membrana plasmática',
          'O vacúolo central',
          'A parede celular rígida de celulose',
          'O envelope do cloroplasto',
        ],
        correct: 2,
      },
      {
        text: 'Explique como a estrutura dobrada da membrana mitocondrial interna se relaciona com a sua função na produção de ATP. De duas a três frases.',
        input: 'Os alunos digitam a resposta aqui. A revisão com ajuda da IA sugere uma nota com base nos critérios.',
        answer:
          'As cristas dobram a membrana interna para que a área da superfície seja grande em relação ao volume. Assim cabem mais complexos da cadeia de transporte de elétrons e mais ATP sintase, o que aumenta a produção de ATP por mitocôndria.',
      },
    ],
    moreCount: 'Mais 22 perguntas',
    moreText: 'na prova completa, incluindo mais quatro de resposta curta.',
  },
  {
    kind: 'Empresas',
    title: 'Teste de compliance sobre assédio no trabalho',
    seconds: 28,
    source: 'Prompt simples de IA',
    output: '20 perguntas de múltipla escolha e 5 de resposta curta',
    count: 25,
    intro:
      'Prévia das três primeiras perguntas. O teste completo tem 20 perguntas de múltipla escolha e 5 de resposta curta, com correção automática pelo gabarito.',
    questions: [
      {
        text: 'Qual das opções abaixo descreve melhor o assédio no trabalho segundo uma política padrão de empresa?',
        options: [
          'Um único elogio educado sobre a apresentação de um colega',
          'Comentários indesejados e repetidos sobre a aparência ou a identidade de um colega',
          'Perguntar a um colega como foi o fim de semana',
          'Discordar da abordagem de um colega para um projeto em uma reunião',
        ],
        correct: 1,
      },
      {
        text: 'Se você presenciar o que acredita ser assédio no trabalho, o primeiro passo recomendado é:',
        options: [
          'Confrontar a pessoa acusada de assédio a sós',
          'Publicar sobre o ocorrido em uma rede social pública',
          'Denunciar pelo canal interno de denúncias designado',
          'Esperar para ver se o comportamento se repete antes de agir',
        ],
        correct: 2,
      },
      {
        text: 'Uma líder de equipe ouve alguém da equipe fazer repetidamente comentários indesejados sobre o sotaque de um colega. Descreva, em ordem, os dois passos que ela deve seguir. De duas a três frases.',
        input:
          'Os funcionários digitam a resposta aqui. A revisão com ajuda da IA sugere uma nota, e o RH pode alterá-la antes da divulgação dos resultados.',
        answer:
          'Primeiro, interromper o comportamento na hora, dizendo o que aconteceu e pedindo que pare. Depois, denunciar pelo canal interno de denúncias designado em até um dia útil, para que o RH possa investigar.',
      },
    ],
    moreCount: 'Mais 22 perguntas',
    moreText: 'no teste completo, incluindo mais quatro situações de resposta curta.',
  },
  {
    kind: 'Treinamento esportivo',
    title: 'Verificação pós-treino de futebol sub-15',
    seconds: 11,
    source: 'Anotações coladas de uma semana de treinos',
    output: '10 perguntas de múltipla escolha, 5 minutos',
    count: 10,
    intro:
      'Prévia das três primeiras perguntas. O quiz completo tem 10 perguntas de múltipla escolha, com limite de cinco minutos, feito para ver quem entendeu os conceitos táticos da semana.',
    questions: [
      {
        text: 'No 4-3-3, a principal função dos dois pontas com a bola rolando é:',
        options: [
          'Defender o meio-campo quando perdemos a posse',
          'Recompor só nas bolas paradas',
          'Abrir a defesa adversária pelos lados e cruzar para a área',
          'Recuar para a linha de defesa e formar uma linha de cinco',
        ],
        correct: 2,
      },
      {
        text: 'No treino de pressão de quarta-feira, o sinal para o trio de ataque pressionar a linha de defesa adversária era:',
        options: [
          'Toda vez que o goleiro adversário está com a bola',
          'Um recuo para um zagueiro ou um primeiro toque ruim',
          'Quando o centroavante adversário recua para buscar a bola',
          'Sempre que o árbitro apita',
        ],
        correct: 1,
      },
      {
        text: 'Você recebe a bola no seu campo e dois adversários chegam para marcar ao mesmo tempo. Segundo as orientações desta semana, a primeira opção deve ser:',
        options: [
          'Chutar a bola para fora, para a lateral, e reorganizar o time',
          'Tentar driblar os dois adversários',
          'Tabelar com o companheiro livre mais próximo para sair da pressão',
          'Dar um chutão para a frente, sem olhar onde estão os companheiros',
        ],
        correct: 2,
      },
    ],
    moreCount: 'Mais 7 perguntas',
    moreText: 'no quiz completo, cada uma ligada a um exercício que o time fez nesta semana.',
  },
]

const inputRows = [
  {
    icon: IconUploadTray,
    name: 'O que você pode enviar',
    meta: 'Materiais de origem',
    desc: 'PDFs, imagens (PNG, JPG, GIF ou WebP), um prompt ou anotações e perguntas que você colar. Até 10 arquivos por vez. Cada arquivo pode ter 10 MB no plano gratuito, ou 25 MB no Personal e no Business.',
    pills: ['PDF', 'Imagens', 'Prompt', 'Texto colado'],
  },
  {
    icon: IconListBullets,
    name: 'Tipos de pergunta que você recebe',
    meta: 'Formatos de saída',
    desc: 'A IA escreve perguntas de múltipla escolha, verdadeiro ou falso, lista suspensa e escolha de imagens, todas corrigidas automaticamente. Você pode incluir perguntas de preencher lacunas, de resposta curta e abertas na mesma prova. Defina os pontos e confira o gabarito antes de publicar.',
    pills: [
      'Múltipla escolha',
      'Verdadeiro ou falso',
      'Preencher lacunas',
      'Resposta curta',
      'Lista suspensa',
      'Escolha de imagens',
      'Aberta',
    ],
  },
  {
    icon: IconTranslate,
    name: 'Idiomas',
    meta: 'Saída',
    desc: 'Muitos idiomas, incluindo inglês, espanhol, francês, híndi, árabe, mandarim, japonês, alemão, português e turco.',
  },
]

const qualityChecks = [
  {
    name: 'Alternativas incorretas plausíveis',
    text: ' em todas as perguntas de múltipla escolha, em vez de opções óbvias que quem faz a prova descarta na hora.',
  },
  {
    name: 'Gabarito montado junto com as perguntas',
    text: ', para você não precisar refazer o gabarito depois de editar as perguntas.',
  },
  {
    name: 'Mistura de dificuldades',
    text: ' na prova (fácil, média, difícil), para que as notas se distribuam como numa prova de verdade.',
  },
  {
    name: 'Variedade de tipos de pergunta',
    text: ' entre múltipla escolha, verdadeiro ou falso e resposta curta, em vez de 20 perguntas de múltipla escolha seguidas.',
  },
  {
    name: 'Alerta para palavras que dão pistas',
    text: ' como “sempre”, “nunca” e “todas as anteriores”, que revelam a resposta antes de a pessoa ler as alternativas.',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Como criar uma prova em segundos', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Gere a prova com IA',
    description_markdown:
      'Entre na sua conta, clique em **Novo formulário** e escolha **Quiz com IA**. Digite seu prompt, como “Gere uma prova sobre mudanças climáticas”, e clique em **Gerar**.',
    cardImage: strapiImage(
      `${S3}Component_960_490ea62b2d.png`,
      'Captura de tela do criador de quiz com IA do Formester',
      682,
      521,
    ),
  },
  {
    id: 2,
    title: 'Personalize a prova',
    description_markdown: `Edite o layout, adicione ou remova perguntas ou mude os tipos de pergunta. Você pode **[incorporar imagens e vídeos (em inglês)](${lp('/blog/how-to-upload-photo-to-online-form/')})** ou perguntas de verdadeiro ou falso e de múltipla escolha.`,
    cardImage: strapiImage(
      `${S3}Component_962_333e109cae.png`,
      'Captura de tela do editor de formulários do Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Ajuste o design da prova',
    description_markdown: `Confira o resultado. Gere de novo uma única pergunta, troque uma alternativa incorreta, mude uma resposta correta ou ajuste os pontos. Adicione uma introdução, um limite de tempo, uma nota mínima e lógica de ramificação. Aplique um [tema pronto](${lp('/features/branding-kit/')}) do seu kit de marca para que a prova pareça ter saído da sua escola, não de um SaaS qualquer.`,
    cardImage: strapiImage(`${S3}Component_963_97f9f9c3f3.png`, 'Tela de design do Formester', 682, 521),
  },
  {
    id: 4,
    title: 'Defina a pontuação ou os resultados',
    description_markdown: `Para automatizar a pontuação, vá até a aba **“Avançado”**. Use o recurso **“Quiz com pontuação”** para atribuir pontos a cada resposta de cada pergunta.\n\nSe você quiser mostrar páginas de agradecimento diferentes conforme as respostas, use o recurso **[“Quiz de resultado” (em inglês)](${lp('/blog/how-to-create-an-outcome-quiz/')})**.`,
    cardImage: strapiImage(`${S3}Component_964_71104b60cc.png`, 'Tela de pontuação do Formester', 682, 521),
  },
  {
    id: 5,
    title: 'Publique e compartilhe',
    description_markdown: `Quando estiver satisfeito com o design e o funcionamento da prova, clique em **Publicar.** Depois, vá até a aba **Compartilhar** para ajustar as configurações de compartilhamento.\n\nNela você pode **[limitar a data, o horário e o número de envios](${lp('/features/form-limiter/')})**. Para compartilhar a prova, é só copiar o link e enviá-lo para quem vai fazer a prova pelas redes sociais.`,
    cardImage: strapiImage(`${S3}Component_965_30b36ae0c5.png`, 'Tela de publicação do Formester', 682, 521),
  },
  {
    id: 6,
    title: 'Analise os resultados',
    description_markdown: `Para analisar os resultados da prova, vá até a aba **Results** para ver as respostas dos participantes. Depois, você pode exportar os resultados em um arquivo CSV ou **[integrar com o Google Sheets](${lp('/integrations/google-sheets/')})**.`,
    cardImage: strapiImage(`${S3}Component_966_de4d539da9.png`, 'Captura de tela das análises do Formester', 682, 521),
  },
]

const teams = [
  {
    icon: IconMortarboard,
    title: 'Professores',
    desc: 'Envie o capítulo que você acabou de dar. Saia com uma prova de vinte perguntas, classificada pela taxonomia de Bloom e ligada aos números das páginas que você enviou. Exporte para o Google Forms, o Canvas ou o Moodle antes de o sinal tocar.',
    cta: 'Ver nossos modelos de quiz',
    path: '/templates/categories/quizzes/',
  },
  {
    icon: IconBriefcase,
    title: 'T&D corporativo e instrutores',
    desc: 'Envie a política antiassédio de quarenta páginas que ninguém lê. Receba um teste de compliance de quinze perguntas escrito a partir da própria política, não de um modelo genérico. Ramifique as perguntas por família de cargos, corrija automaticamente e envie o resultado (aprovado ou reprovado) direto para o seu LMS, para que o RH não precise correr atrás de ninguém.',
    cta: 'Ver nossos modelos de formulários de treinamento',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    title: 'Recrutadores e equipes de contratação',
    desc: 'Faça a triagem de candidatos com um teste de habilidades específico para a vaga, criado a partir da descrição da vaga ou dos critérios da entrevista. Corrija respostas curtas com revisão assistida por IA. Monte a lista final em uma só tela.',
    cta: 'Ver nossos modelos de avaliação de habilidades',
    path: '/templates/categories/analysis-and-assessment/',
  },
  {
    icon: IconCoach,
    title: 'Treinadores e organizadores de bootcamps',
    desc: 'Envie as anotações das sessões da semana. Receba uma verificação de aprendizagem de dez perguntas, para compartilhar no Slack ou no WhatsApp, com acompanhamento em tempo real de quem já concluiu. Você descobre as duas pessoas que não entenderam o mesmo conceito antes do treino da semana seguinte.',
  },
  {
    icon: IconBookOpen,
    title: 'Estudantes e autodidatas',
    desc: 'Cole uma semana de anotações de aula. Receba um simulado com explicações que você pode refazer, embaralhar e usar para marcar as perguntas que ainda erra. Grátis para sempre no plano básico.',
  },
]

const extrasTitle = [{ text: 'Feito para o dia da prova, não para o dia da demonstração', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Resposta automática por e-mail',
    description_markdown: `Com a **[resposta automática por e-mail](${lp('/features/autoresponder-email/')})**, você envia automaticamente notificações personalizadas por e-mail via SMTP para quem fez a prova.\n\nVocê também pode configurar o seu e-mail para receber notificações na hora a cada novo envio.`,
    cardImage: strapiImage(
      `${S3}auto_responder_01eff49b50.svg`,
      'Captura de tela da resposta automática por e-mail do Formester',
      632,
      500,
    ),
  },
  {
    id: 2,
    title: 'Gerador de QR code',
    description_markdown: `Se você quiser criar um QR code exclusivo para esta prova, use o **[gerador de QR code integrado](${lp('/features/qr-code-generator/')})**. Depois, é só compartilhar. \n\nVocê encontra esse recurso nas configurações de **“Compartilhar”**. Basta baixar o QR code gerado e compartilhar com quem vai fazer a prova.`,
    cardImage: {
      imageAlt: 'Captura de tela do gerador de QR code do Formester',
      imageUrl: `${S3}Component_925_3_badbf13f4c.png`,
      image: null,
    },
  },
  {
    id: 3,
    title: 'Funciona offline quando o Wi-Fi não funciona',
    description_markdown: `Ative os [formulários offline](${lp('/features/offline-forms/')}) e a prova continua funcionando quando a internet cai. Os envios ficam guardados no aparelho e são sincronizados assim que a conexão volta. Bom para treinamentos de campo, avaliações fora da empresa e qualquer sala de aula em que o roteador escolhe o pior momento para parar.`,
    cardImage: strapiImage(
      `${S3}offiline_forms_hero_illustration_d85eb96a5d.svg`,
      'Captura de tela do recurso offline do Formester',
      484,
      433,
    ),
  },
  {
    id: 4,
    title: 'Controle de envios que cabe no horário real da aula',
    description_markdown: `Defina com o limitador de formulários o período exato em que a prova fica no ar e limite o total de envios, para não receber uma enxurrada depois do sinal. A [verificação de e-mail](${lp('/features/email-verification/')}) garante que cada envio venha de um endereço real que você espera. A proteção contra spam bloqueia robôs antes que ocupem uma vaga.`,
    cardImage: strapiImage(
      `${S3}Share_and_Track_Formester_Quiz_Generator_73dd55145a.png`,
      'Controle de envios que cabe no horário real da aula',
      1582,
      1138,
    ),
  },
]

const testimonialsHeading = [{ text: 'O que os usuários acham do Formester', highlight: false }]
// Translated from the English reviews on pages/test-creator.vue (same wording as the other Portuguese
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'Gosto muito do Formester. É limpo e direto, e faz bem o que se propõe a fazer.',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
  },
]

const moreLinks = [
  {
    icon: IconShieldTick,
    label: 'Nosso criador de quiz com correção automática',
    path: '/features/quiz-maker-features/',
  },
  { icon: IconListBullets, label: 'Criador de questionários online', path: '/questionnaire-maker/' },
  { icon: IconTableLayout, label: 'Modelos de quiz prontos para usar', path: '/templates/categories/quizzes/' },
  {
    icon: IconMortarboard,
    label: 'Formulários para escolas e universidades',
    path: '/templates/categories/academic-educational-forms/',
  },
  {
    icon: IconBriefcase,
    label: 'Formulários de treinamento e T&D',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    label: 'Modelo de avaliação de habilidades de funcionários',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconBookOpen,
    label: 'Os melhores criadores de quiz para professores (em inglês)',
    path: '/blog/best-online-quiz-maker-for-teachers/',
  },
  {
    icon: IconCompass,
    label: 'Formester para treinamentos e avaliações',
    path: '/use-case/formester-for-training-and-assessments/',
  },
]

const faqTitle = [{ text: 'Perguntas frequentes', highlight: false }]
// FaqWithCategories renders body_markdown when it's set and falls back to body. The structured data
// below always uses the plain body.
const faqCategories = [
  {
    title: [{ text: 'Perguntas gerais' }],
    faqList: [
      {
        header: 'O que é um gerador de provas com IA?',
        body: 'Um gerador de provas com IA é uma ferramenta que ajuda você a criar provas completas automaticamente. Você digita um tema ou um prompt curto, e o sistema cria as perguntas, as alternativas e as regras de pontuação. Isso economiza tempo e dispensa escrever cada pergunta à mão.',
      },
      {
        header: 'Posso usar o Formester para criar exames?',
        body: 'Sim. Gere as perguntas a partir do seu programa de curso, das suas anotações ou de um PDF e depois divida o exame em seções, uma por página. Defina um limite de tempo, adicione pontuação negativa se quiser desestimular os chutes e programe quando o exame abre e fecha. O Formester corrige as questões objetivas no envio, e a correção com IA ajuda com as respostas escritas.',
        body_markdown: `Sim. Gere as perguntas a partir do seu programa de curso, das suas anotações ou de um PDF e depois divida o exame em seções, uma por página. Defina um limite de tempo, adicione pontuação negativa se quiser desestimular os chutes e [programe quando o exame abre e fecha](${lp('/features/form-limiter/')}). O Formester corrige as questões objetivas no envio, e a [correção com IA](${lp('/ai-grading-software/')}) ajuda com as respostas escritas.`,
      },
      {
        header: 'Existe um criador de provas online grátis para professores?',
        body: 'Sim. O Formester é grátis para começar. Os professores podem gerar uma prova a partir de anotações ou de um PDF, dividir em seções e compartilhar por link. As questões objetivas são corrigidas automaticamente, e a correção com IA sugere notas para as respostas escritas. O limite de tempo está nos planos Personal e Business.',
        body_markdown: `Sim. O Formester é grátis para começar. Os professores podem gerar uma prova a partir de anotações ou de um PDF, dividir em seções e compartilhar por link. As questões objetivas são corrigidas automaticamente, e a [correção com IA](${lp('/ai-grading-software/')}) sugere notas para as respostas escritas. O limite de tempo está nos planos Personal e Business.`,
      },
      {
        header: 'Qual é a diferença entre um criador de provas e um criador de quiz?',
        body: 'Um quiz costuma ser curto e valer pouco. Uma prova ou um exame conta para a nota, então precisa de limite de tempo, regras de pontuação e um período fixo. O Formester faz os dois. Para quizzes de treino curtos, veja o criador de quiz com IA.',
        body_markdown: `Um quiz costuma ser curto e valer pouco. Uma prova ou um exame conta para a nota, então precisa de limite de tempo, regras de pontuação e um período fixo. O Formester faz os dois. Para quizzes de treino curtos, veja o [criador de quiz com IA](${lp('/ai-quiz-maker/')}).`,
      },
      {
        header: 'Como funciona um gerador de provas com IA?',
        body: 'Você digita um tema, como “prova básica de álgebra” ou “quiz de treinamento em segurança do trabalho”. A IA analisa o que você escreveu e gera perguntas relevantes com alternativas. Depois, você pode editar as perguntas, ajustar a dificuldade, definir as notas e publicar a prova.',
      },
      {
        header: 'Quem pode usar uma IA para criar provas?',
        body: 'Professores, estudantes, instrutores, equipes de RH e empresas. Qualquer pessoa que precise de avaliações rápidas, confiáveis e com correção automática.',
      },
      {
        header: 'Posso criar uma prova sem programar?',
        body: 'Sim. Você pode criar e publicar uma prova online completa sem escrever nenhuma linha de código. Tudo funciona em uma interface simples: você digita um tema, revisa as perguntas geradas e personaliza o que for preciso.',
      },
      {
        header: 'Que formatos de arquivo posso enviar?',
        body: 'Você pode enviar PDFs e imagens (PNG, JPG, GIF ou WebP), até 10 arquivos por vez. Cada arquivo pode ter 10 MB no plano gratuito, ou 25 MB no Personal e no Business. Você também pode escrever um prompt ou colar suas anotações ou uma lista de perguntas.',
      },
      {
        header: 'O gerador de provas com IA é grátis?',
        body: 'Sim. Você cria a conta sem cartão de crédito e pode gerar e publicar provas no plano gratuito. Ele inclui 2 gerações com IA por dia, provas e respostas ilimitadas e correção automática. O plano Personal adiciona limite de tempo e lógica condicional, e remove a marca do Formester.',
      },
      {
        header: 'Quantas perguntas posso gerar a partir de um único arquivo?',
        body: 'Não há limite de perguntas por prova. Diga no prompt quantas você quer e adicione mais no editor. O plano gratuito inclui 2 gerações com IA por dia.',
      },
      {
        header: 'Posso editar as perguntas que a IA gera?',
        body: 'Sim. Reescreva qualquer enunciado, troque uma alternativa incorreta, mude uma resposta correta, ajuste os pontos ou gere de novo uma única pergunta sem mexer no resto. Nada é publicado até você clicar em Publicar.',
        body_markdown: `Sim. Reescreva qualquer enunciado, troque uma alternativa incorreta, mude uma resposta correta, ajuste os pontos ou gere de novo uma única pergunta sem mexer no resto. Nada é publicado até você clicar em **Publicar**.`,
      },
      {
        header: 'Quais tipos de pergunta são aceitos?',
        body: 'A IA escreve perguntas de múltipla escolha, verdadeiro ou falso, lista suspensa e escolha de imagens, todas corrigidas automaticamente. Você também pode incluir perguntas de preencher lacunas, de resposta curta e abertas.',
      },
      {
        header: 'Ele gera gabarito e regras de correção?',
        body: 'Sim. A IA marca a resposta certa e define os pontos de cada pergunta que consegue corrigir, e você pode mudar os dois antes de publicar. A nota é calculada assim que o aluno envia a prova. Para respostas curtas, você pode usar a revisão assistida por IA.',
        body_markdown: `Sim. A IA marca a resposta certa e define os pontos de cada pergunta que consegue corrigir, e você pode mudar os dois antes de publicar. A nota é calculada assim que o aluno envia a prova. Para respostas curtas, você pode usar a [revisão assistida por IA](${lp('/features/quiz-maker-features/')}).`,
      },
      {
        header: 'As perguntas que a IA gera são precisas?',
        body: 'As perguntas vêm do material que você fornece, mas a IA pode errar. Confira cada pergunta e a resposta antes de publicar. Você pode editar todas.',
      },
    ],
  },
  {
    title: [{ text: 'Criando provas' }],
    faqList: [
      {
        header: 'Como criar perguntas de múltipla escolha com IA?',
        body: 'Escreva na caixa acima o tema e quantas perguntas você quer, por exemplo dez perguntas de múltipla escolha sobre a Revolução Francesa. A IA gera as perguntas com as alternativas e o gabarito. Depois, você revisa tudo no editor, troca as alternativas incorretas, ajusta os pontos e compartilha a prova por link ou QR code.',
      },
      {
        header: 'Posso definir um limite de tempo para a prova?',
        body: 'Sim, nos planos Personal e Business. Ative Envios com tempo limite em Comportamento do formulário, defina o tempo em horas, minutos ou segundos e escolha a página em que o relógio começa. Nas provas, você pode combinar o cronômetro com a pontuação negativa. Este guia mostra as duas coisas: como criar uma prova com tempo e pontuação negativa (em inglês).',
        body_markdown: `Sim, nos planos Personal e Business. Ative **Envios com tempo limite** em **Comportamento do formulário**, defina o tempo em horas, minutos ou segundos e escolha a página em que o relógio começa. Nas provas, você pode combinar o cronômetro com a pontuação negativa. Este guia mostra as duas coisas: [como criar uma prova com tempo e pontuação negativa (em inglês)](${lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')}).`,
      },
      {
        header: 'A IA também gera as respostas corretas?',
        body: 'Sim. O gerador de provas com IA do Formester não só cria as perguntas como também sugere as respostas corretas.',
      },
      {
        header: 'Quem faz a prova pode pausar e continuar depois?',
        body: 'Sim, no plano Business. Quem faz a prova pode salvar o progresso e terminar depois, o que ajuda em provas longas.',
      },
      {
        header: 'Posso visualizar a prova antes de compartilhar?',
        body: 'Sim. Antes de publicar, você pode visualizar a prova gerada por IA para ver exatamente como ela aparece para quem vai fazê-la.',
      },
      {
        header: 'De quem são as provas que eu crio?',
        body: 'Suas. O Formester não treina modelos com os seus arquivos nem com as provas que você gera. Você pode excluir uma prova, um arquivo de origem ou um espaço de trabalho inteiro a qualquer momento.',
      },
    ],
  },
  {
    title: [{ text: 'Softwares e ferramentas' }],
    faqList: [
      {
        header: 'Qual é o melhor gerador de provas com IA para professores?',
        body: 'Escolha um que escreva perguntas a partir das suas anotações ou do seu PDF, deixe você editar cada pergunta e corrija as respostas por você. O Formester faz as três coisas, e você pode começar grátis. Se você quer principalmente jogos ao vivo em sala, uma ferramenta como o Kahoot combina mais.',
      },
      {
        header: 'Qual ferramenta ajuda a criar o seu próprio quiz?',
        body: 'O criador de quiz com IA do Formester ajuda você a montar o seu próprio quiz rapidamente. É só digitar um tema, e ele gera as perguntas, as respostas e a pontuação.',
      },
      {
        header: 'Qual é o melhor software para criar provas?',
        body: 'Depende da prova. Se você quer uma prova com pontuação a partir de um PDF ou de um prompt, o Formester escreve as perguntas, define o gabarito e corrige as respostas. Se precisa vigiar os alunos pela webcam, vai precisar de outra ferramenta de monitoramento.',
      },
    ],
  },
]

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'gerador de provas, criar prova online, criar prova com IA, IA para criar provas, criador de provas, gerador de questões, prova online, criar teste online',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle.map((segment) => segment.text).join(' '),
      description: DESCRIPTION,
      inLanguage: 'pt',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
        { '@type': 'ListItem', position: 2, name: 'Gerador de provas', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Gerador de provas com IA do Formester',
      inLanguage: 'pt',
      description:
        'Transforme um PDF, suas anotações ou um prompt em uma prova com pontuação em segundos. Gere perguntas, gabarito e regras de correção com IA e depois edite, publique e corrija automaticamente em um só lugar.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/pt/precos/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      inLanguage: 'pt',
      mainEntity: faqCategories
        .flatMap((category) => category.faqList)
        .map(({ header, body }) => ({
          '@type': 'Question',
          name: header,
          acceptedAnswer: { '@type': 'Answer', text: body },
        })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/test-creator.css"></style>
