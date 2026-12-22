<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Générer les questions"
      placeholder="Collez des notes de cours, un extrait de règlement ou un support de formation. Nous générons les questions à partir de ce que vous avez collé, pas de ce que nous devinons du sujet."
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
                <span class="fmstr-cmp-three-real-inputs__eyebrow">En pratique</span>
                <h2 id="fmstr-cmp-three-real-inputs-heading" class="fmstr-cmp-three-real-inputs__heading">
                  Voyez-le à l’œuvre sur trois exemples réels
                </h2>
                <p class="fmstr-cmp-three-real-inputs__intro">
                  Trois documents sources, trois tests différents, le même outil. Ci-dessous, les premières questions
                  produites par chaque génération, traduites de l’anglais. Cliquez pour passer la version complète.
                </p>
              </header>

              <div class="fmstr-cmp-three-real-inputs__grid">
                <div v-for="card in demoCards" :key="card.title" class="fmstr-cmp-three-real-inputs__wrap">
                  <article class="fmstr-cmp-three-real-inputs__card">
                    <header class="fmstr-cmp-three-real-inputs__card-head">
                      <span class="fmstr-cmp-three-real-inputs__kind">{{ card.kind }}</span>
                      <h3 class="fmstr-cmp-three-real-inputs__card-title">{{ card.title }}</h3>
                      <div class="fmstr-cmp-three-real-inputs__meta">
                        <span><strong>Source :</strong> {{ card.source }}</span>
                        <span><strong>Résultat :</strong> {{ card.output }}</span>
                      </div>
                      <div class="fmstr-cmp-three-real-inputs__pills">
                        <span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.count }}</strong> questions</span
                        ><span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.seconds }} s</strong> de génération</span
                        >
                      </div>
                    </header>
                    <div class="fmstr-cmp-three-real-inputs__body">
                      <p class="fmstr-cmp-three-real-inputs__body-intro">{{ card.intro }}</p>
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-three-real-inputs__qn">
                        <div class="fmstr-cmp-three-real-inputs__qn-head">
                          <span class="fmstr-cmp-three-real-inputs__qn-num"
                            >Question {{ i + 1 }} sur {{ card.count }}</span
                          >
                          <div class="fmstr-cmp-three-real-inputs__qn-tags">
                            <span
                              class="fmstr-cmp-three-real-inputs__qn-tag"
                              :class="
                                q.options
                                  ? 'fmstr-cmp-three-real-inputs__qn-tag--mcq'
                                  : 'fmstr-cmp-three-real-inputs__qn-tag--short'
                              "
                              >{{ q.options ? 'Choix multiple' : 'Réponse courte' }}</span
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
                            <span><strong>Réponse type :</strong> {{ q.answer }}</span>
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
                    Passer le test complet (en anglais) <ArrowRight aria-hidden="true" />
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
                <span class="fmstr-cmp-inputs__eyebrow">En bref</span>
                <h2 id="fmstr-cmp-inputs-heading" class="fmstr-cmp-inputs__heading">Entrées et types de questions</h2>
                <p class="fmstr-cmp-inputs__subhead">Ce que vous pouvez donner à l’IA, et ce qu’elle vous rend.</p>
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
                  <span class="fmstr-cmp-tc-quality-control__eyebrow">Qualité des questions</span>
                  <h2 id="fmstr-cmp-tc-quality-control-heading" class="fmstr-cmp-tc-quality-control__heading">
                    Des tests aux questions utilisables, pas des questions à vérifier ligne par ligne
                  </h2>
                  <div class="fmstr-cmp-tc-quality-control__body">
                    <p>
                      Quand l’IA rédige un test, elle choisit le bon type pour chaque question, écrit des distracteurs
                      plausibles plutôt que des choix évidents à éliminer, et établit le corrigé au fur et à mesure. Les
                      questions à choix multiple ont quatre options dont deux sont vraiment crédibles, et non une bonne
                      réponse et trois blagues. Les réponses courtes ont un critère d’acceptation clair. Les vrai ou
                      faux évitent les pièges de la double négation. Ce sont les petites décisions qu’un concepteur de
                      tests prend normalement à la main pour chaque question.
                    </p>
                    <p>
                      Chaque brouillon s’ouvre dans l’éditeur Formester, jamais sous une forme figée. Reformulez
                      l’énoncé, changez un distracteur, modifiez la difficulté, régénérez une seule question ou modifiez
                      le corrigé. L’IA s’occupe des 80 % évidents. L’éditeur est l’endroit où les 20 % restants
                      reçoivent un jugement humain.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-tc-quality-control__card">
                  <span class="fmstr-cmp-tc-quality-control__pill">Ce que l’IA gère automatiquement</span>
                  <h3 class="fmstr-cmp-tc-quality-control__card-title">
                    Cinq décisions que vous n’avez plus à prendre.
                  </h3>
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
      description="Créez et lancez rapidement un test complet grâce à l’IA. Suivez ces étapes simples pour générer les questions, personnaliser votre test et commencer à recevoir des réponses sans travail manuel."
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
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Pourquoi choisir Formester</span>
                <h2 id="fmstr-cmp-tc-why-pick-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Pourquoi les enseignants et les formateurs choisissent Formester pour générer leurs tests avec l’IA
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Ce que vous obtenez en créant un test ou un examen avec Formester.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconShieldCheck :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Un générateur de tests IA dans l’offre gratuite</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Générez un test complet à partir d’un prompt, du PDF d’un programme ou d’une liste de questions
                    avant de décider de payer. Vous pouvez aussi
                    <a :href="lp('/ai-form-generator/#ai-form-builder')"
                      >transformer ce même contenu en formulaire modifiable avec l’IA</a
                    >. Sans carte bancaire, sans fin d’essai.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconCheckboxTick :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Un corrigé établi au fil de la rédaction</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    La notation se construit en même temps que les questions. Modifiez un énoncé, changez un
                    distracteur, ajustez le corrigé sur place. Les notes sont calculées à l’envoi. Pas de tableur, pas
                    de grille manuelle, pas de feuille de réponses à refaire à minuit la veille du cours.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconRowsStack :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Des types de questions variés dans un même test</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Choix multiple, vrai/faux, liste déroulante et réponse courte cohabitent dans le même test. L’IA
                    choisit le bon type pour chaque question au lieu d’enchaîner 20 QCM d’affilée.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPenLine :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Chaque brouillon est modifiable</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Ce que produit l’IA est un premier jet, jamais le dernier mot. Reformulez un énoncé, régénérez une
                    seule question, changez la difficulté, remplacez un distracteur ou partez d’un modèle. Rien n’est
                    figé.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPathRoute :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Orientation selon la note avec la logique conditionnelle</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Envoyez le candidat vers une remise à niveau s’il obtient moins de 60 %, vers
                    <a :href="lp('/blog/how-to-pre-fill-forms-for-certificates-and-feedback/')"
                      >un certificat (en anglais)</a
                    >
                    s’il réussit et vers le module suivant s’il fait un sans-faute. L’offre Personal débloque toute la
                    logique conditionnelle.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconMessageCircle :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Les données des élèves restent les leurs</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Les réponses aux tests ne servent pas à entraîner des modèles d’IA, à diffuser de la publicité ou à
                    alimenter des analyses. C’est écrit dans la section 4.4 de notre DPA. Conforme au RGPD, au UK GDPR
                    et au CCPA. Chiffrement au repos, TLS en transit, prêt pour un audit sur demande.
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
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Créateur d’examens</span>
                <h2 id="fmstr-cmp-tc-exam-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Faites-en un vrai examen, pas seulement un quiz
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Un quiz d’entraînement peut être souple. Un partiel ou un examen de certification, non. Quand la note
                  compte, il vous faut un chronomètre, une façon équitable de noter les réponses données au hasard et
                  une plage horaire fixe. Formester vous donne tout cela dans le test que vous venez de générer. Vous
                  préparez plutôt un quiz d’entraînement plus léger ? Essayez le
                  <a :href="lp('/ai-quiz-maker/')">créateur de quiz IA</a>.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Un chronomètre qui démarre où vous voulez</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Activez <strong>Envois chronométrés</strong> dans les paramètres du formulaire et donnez aux élèves
                    deux heures, 40 minutes ou le temps qu’il faut. Choisissez la page où le chronomètre démarre, pour
                    que la page de consignes ne prenne pas sur le temps de l’examen.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Des points négatifs contre les réponses au hasard</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Donnez un point à la bonne option et moins un point à une mauvaise option. Les élèves qui répondent
                    au hasard perdent des points, et la note reflète ce qu’ils savent vraiment.
                    <a
                      :href="
                        lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')
                      "
                      >Voir comment créer un examen chronométré avec points négatifs (en anglais)</a
                    >.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Des sections et une plage horaire fixe</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Mettez chaque matière sur sa propre page, par exemple maths, sciences et anglais. Ensuite,
                    <a :href="lp('/features/form-limiter/')">programmez l’ouverture et la fermeture de l’examen</a>,
                    pour que personne n’envoie ses réponses après l’heure limite. Pour les rédactions et les réponses
                    courtes, la <a :href="lp('/ai-grading-software/')">correction par IA</a> propose une note que vous
                    pouvez accepter ou modifier.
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
                  Qui utilise le générateur de tests IA de Formester
                </h2>
                <p class="fmstr-cmp-who-uses-formester__subhead">
                  Chaque test a un rôle à jouer. Voici comment Formester répond aux besoins que nous voyons le plus
                  souvent. Les modèles sont en anglais.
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
                <span class="fmstr-cmp-tc-api-mcp__eyebrow">Pour les développeurs</span>
                <h2 id="fmstr-cmp-tc-api-mcp-title" class="fmstr-cmp-tc-api-mcp__title">
                  Les résultats de vos tests, prêts pour l’IA que vous utilisez déjà.
                </h2>
                <p class="fmstr-cmp-tc-api-mcp__intro">
                  Vous récupérez les résultats par notre serveur MCP, ou par l’API REST avec l’offre Business : les
                  notes ne s’arrêtent pas à un fichier CSV. Envoyez les résultats vers votre LMS. Transmettez les
                  données de chaque question à un copilote pédagogique.
                </p>
              </header>

              <div class="fmstr-cmp-tc-api-mcp__grid">
                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge">Serveur MCP</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">
                    Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.
                  </h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement les
                    résultats de vos tests. Demandez à Claude « quelles questions ont posé le plus de difficultés aux
                    élèves ce trimestre ? », ou demandez à un agent personnalisé de regrouper les candidats par tranche
                    de notes et de préparer un plan de remise à niveau pour les 25 % les plus faibles.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lire la documentation MCP (en anglais) →</a
                  >
                </article>

                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge fmstr-cmp-tc-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">Ou développez directement sur l’API REST.</h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Offre Business ou supérieure</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Envoyez les notes vers votre LMS, importez les résultats par question dans un carnet de notes ou
                    créez votre propre workflow d’analyse qui repère les élèves en difficulté. Obtenez votre jeton en
                    deux clics sur app.formester.com/api. Pas de ticket au support, pas d’attente.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Lire la documentation de l’API (en anglais) →</a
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
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow"
                    >Confidentialité et propriété des données</span
                  >
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Votre contenu ne sert à entraîner aucune IA. Ni la vôtre, ni la nôtre, ni celle des autres.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Quand vous importez un PDF, collez un prompt ou générez un test, ce contenu sert uniquement à
                      générer votre test. Conformément à la section 4.4 de notre DPA, Formester n’utilise pas les
                      Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits.
                      L’intégration Google Gemini qui alimente nos fonctionnalités d’IA respecte la même limite.
                    </p>
                    <p>
                      Chiffrement en transit et au repos, hébergement sur Heroku et AWS, sauvegardes automatiques
                      chiffrées conservées 90 jours et suppression complète des données sur demande. Nous sommes
                      conformes au RGPD, au UK GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001,
                      et nous vous le disons clairement, sans détour.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Ce que dit le DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    « Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de produits. »
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Section 4.4 du Data Processing Agreement (DPA) de Formester. Traduit de l’anglais.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
                    <a :href="lp('/dpa/')">Lire le DPA →</a>
                    <a :href="lp('/security/')">Présentation de la sécurité →</a>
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
      note="Les témoignages ont été traduits de l’anglais."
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
                  Plus de Formester pour les enseignants et les formateurs
                </h2>
                <p class="fmstr-cmp-more-from-formester__subhead">
                  Créez plus que des tests. Des modèles et des guides pour compléter votre processus d’évaluation. Les
                  modèles sont en anglais.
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
import { USER_COUNT } from '@/constants/userCount.fr'
import * as englishPlans from '@/constants/plan'

const m = useMessages()
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/generateur-de-qcm/'
const TITLE = 'Générateur de QCM et d’examens IA gratuit | Formester'
const DESCRIPTION =
  'Générateur de QCM et d’examens IA gratuit : transformez un PDF, vos notes ou un prompt en test avec corrigé, points négatifs et notation automatique.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  {
    text: 'Créez un QCM ou un examen en ligne avec l’IA : d’un PDF ou d’un prompt à',
    highlight: false,
    color: '#000000',
  },
  { text: 'un test noté', highlight: true, color: '#000000' },
]
const heroDescription =
  'Créez un test ou un examen en ligne. Importez un PDF ou vos notes, ou tapez un prompt comme « test de conformité RH, 15 questions, à partir du règlement joint ». En quelques secondes, vous avez un test complet avec son corrigé, prêt à chronométrer, noter et partager.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Contrôle de biologie',
    text: 'Créez un contrôle de biologie sur la cellule avec 20 questions à choix multiple et 5 questions à réponse courte.',
  },
  {
    label: 'Test de conformité RH',
    text: 'Créez un test de conformité RH de 15 questions avec notation automatique.',
  },
  {
    label: 'Test de JavaScript',
    text: 'Créez un test de JavaScript de 30 minutes pour un recrutement, avec 8 questions à choix multiple et notation automatique.',
  },
]
const heroFooterItems = [
  { text: 'Créez des tests en quelques secondes' },
  { text: 'Aucune configuration technique' },
  { text: `Utilisé par plus de ${USER_COUNT} enseignants, formateurs et équipes formation` },
]

const trustbadgesTitle = [
  {
    text: `Plus de ${USER_COUNT} entreprises, enseignants et marketeurs dans le monde font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Example tests: the first questions of each, translated from the English page. `correct` is the
// index of the right option; questions without options are open questions with a model answer.
const demoCards = [
  {
    kind: 'En classe',
    title: 'Contrôle de biologie : la cellule',
    seconds: 42,
    source: 'Prompt IA simple',
    output: '20 QCM et 5 questions à réponse courte',
    count: 25,
    intro:
      'Aperçu des trois premières questions. Le test complet compte 20 QCM et 5 questions à réponse courte, avec un corrigé et des points par question.',
    questions: [
      {
        text: 'Quel organite est le principal responsable de la production d’ATP de la cellule par phosphorylation oxydative ?',
        options: ['Le noyau', 'La mitochondrie', 'L’appareil de Golgi', 'Le réticulum endoplasmique lisse'],
        correct: 1,
      },
      {
        text: 'Une cellule végétale placée dans de l’eau distillée gonfle, mais n’éclate pas. Quelle structure l’explique le mieux ?',
        options: [
          'La membrane plasmique',
          'La vacuole centrale',
          'La paroi rigide en cellulose',
          'L’enveloppe du chloroplaste',
        ],
        correct: 2,
      },
      {
        text: 'Expliquez le lien entre la structure repliée de la membrane mitochondriale interne et son rôle dans la production d’ATP. En deux ou trois phrases.',
        input:
          'Les élèves tapent leur réponse ici. La relecture assistée par IA propose une note selon la grille d’évaluation.',
        answer:
          'Les crêtes replient la membrane interne, ce qui lui donne une grande surface par rapport à son volume. Elle peut ainsi accueillir davantage de complexes de la chaîne respiratoire et d’ATP synthases, ce qui augmente la production d’ATP de chaque mitochondrie.',
      },
    ],
    moreCount: '22 questions de plus',
    moreText: 'dans le test complet, dont quatre autres questions à réponse courte.',
  },
  {
    kind: 'Entreprise',
    title: 'Test de conformité sur le harcèlement au travail',
    seconds: 28,
    source: 'Prompt IA simple',
    output: '20 QCM et 5 questions à réponse courte',
    count: 25,
    intro:
      'Aperçu des trois premières questions. Le test complet compte 20 QCM et 5 questions à réponse courte, notés automatiquement selon le corrigé.',
    questions: [
      {
        text: 'Laquelle de ces situations correspond le mieux au harcèlement au travail selon un règlement d’entreprise classique ?',
        options: [
          'Un seul compliment poli sur la présentation d’un collègue',
          'Des remarques déplacées répétées sur l’apparence ou l’identité d’un collègue',
          'Demander à un collègue comment s’est passé son week-end',
          'Être en désaccord avec la méthode d’un collègue pendant une réunion',
        ],
        correct: 1,
      },
      {
        text: 'Si vous êtes témoin de ce que vous pensez être du harcèlement au travail, la première chose à faire est de :',
        options: [
          'Confronter seul à seul la personne mise en cause',
          'Publier un message sur l’incident sur un réseau social public',
          'Le signaler via le canal de signalement interne prévu',
          'Attendre de voir si le comportement se reproduit avant d’agir',
        ],
        correct: 2,
      },
      {
        text: 'Un chef d’équipe entend un membre de son équipe faire à plusieurs reprises des remarques déplacées sur l’accent d’un collègue. Décrivez les deux étapes qu’il doit suivre, dans l’ordre. En deux ou trois phrases.',
        input:
          'Les salariés tapent leur réponse ici. La relecture assistée par IA propose une note, que les RH peuvent modifier avant la publication des résultats.',
        answer:
          'D’abord, faire cesser le comportement sur le moment en le nommant et en demandant qu’il s’arrête. Ensuite, le signaler via le canal de signalement interne prévu dans un délai d’un jour ouvré, pour que les RH puissent enquêter.',
      },
    ],
    moreCount: '22 questions de plus',
    moreText: 'dans le test complet, dont quatre autres mises en situation à réponse courte.',
  },
  {
    kind: 'Sport',
    title: 'Contrôle après entraînement, football U15',
    seconds: 11,
    source: 'Notes collées d’une semaine d’entraînement',
    output: '10 QCM, 5 minutes chrono',
    count: 10,
    intro:
      'Aperçu des trois premières questions. Le quiz complet compte 10 QCM, chronométrés à cinq minutes, pour repérer qui a assimilé les notions tactiques de la semaine.',
    questions: [
      {
        text: 'Dans un 4-3-3, le rôle principal des deux ailiers dans le jeu est de :',
        options: [
          'Défendre l’axe du milieu de terrain à la perte du ballon',
          'Revenir défendre uniquement sur les coups de pied arrêtés',
          'Étirer la défense adverse sur la largeur et centrer dans la surface',
          'Redescendre dans la ligne de quatre pour former une défense à cinq',
        ],
        correct: 2,
      },
      {
        text: 'Lors de l’exercice de pressing de mercredi, le signal pour que les trois attaquants pressent la défense adverse était :',
        options: [
          'Chaque fois que le gardien adverse a le ballon',
          'Une passe en retrait vers un défenseur ou un contrôle raté',
          'Quand l’attaquant adverse décroche pour venir chercher le ballon',
          'Chaque fois que l’arbitre siffle',
        ],
        correct: 1,
      },
      {
        text: 'Vous récupérez le ballon dans votre moitié de terrain et deux adversaires vous pressent en même temps. D’après les consignes de la semaine, la première option doit être de :',
        options: [
          'Dégager en touche pour repartir à zéro',
          'Essayer de dribbler les deux adversaires',
          'Faire un une-deux avec le coéquipier libre le plus proche pour casser le pressing',
          'Envoyer un long ballon devant, peu importe où sont les coéquipiers',
        ],
        correct: 2,
      },
    ],
    moreCount: '7 questions de plus',
    moreText: 'dans le quiz complet, chacune liée à un exercice fait cette semaine.',
  },
]

const inputRows = [
  {
    icon: IconUploadTray,
    name: 'Ce que vous pouvez importer',
    meta: 'Documents sources',
    desc: 'Des PDF, des images (PNG, JPG, GIF ou WebP), un prompt, ou des notes et des questions que vous collez. Jusqu’à 10 fichiers à la fois. Chaque fichier peut peser 10 Mo avec l’offre gratuite, ou 25 Mo avec Personal et Business.',
    pills: ['PDF', 'Images', 'Prompt', 'Texte collé'],
  },
  {
    icon: IconListBullets,
    name: 'Les types de questions obtenus',
    meta: 'Formats produits',
    desc: 'L’IA rédige des questions à choix multiple, vrai ou faux, à liste déroulante et à choix d’images, toutes notées automatiquement. Vous pouvez ajouter des textes à trous, des réponses courtes et des questions ouvertes dans le même test. Attribuez les points et vérifiez le corrigé avant de publier.',
    pills: ['QCM', 'Vrai ou faux', 'Texte à trous', 'Réponse courte', 'Liste déroulante', 'Choix d’images', 'Ouverte'],
  },
  {
    icon: IconTranslate,
    name: 'Langues',
    meta: 'Résultat',
    desc: 'De nombreuses langues, dont l’anglais, l’espagnol, le français, l’hindi, l’arabe, le mandarin, le japonais, l’allemand, le portugais et le turc.',
  },
]

const qualityChecks = [
  {
    name: 'Des distracteurs plausibles',
    text: ' pour chaque question à choix multiple, au lieu de choix évidents que le candidat élimine d’un coup d’œil.',
  },
  {
    name: 'Un corrigé établi au fil de la rédaction',
    text: ', ce qui vous évite de refaire le corrigé après avoir modifié les questions.',
  },
  {
    name: 'Un mélange de difficultés',
    text: ' dans tout le test (facile, moyen, difficile), pour que les notes se répartissent comme dans un vrai test.',
  },
  {
    name: 'Des types de questions variés',
    text: ' entre QCM, vrai/faux et réponse courte, au lieu de 20 QCM d’affilée.',
  },
  {
    name: 'Les mots indices signalés',
    text: ' (« toujours », « jamais », « toutes les réponses ci-dessus ») qui trahissent la réponse avant même que le candidat lise les options.',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Comment créer un test en quelques secondes', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Générez le test avec l’IA',
    description_markdown:
      'Connectez-vous, cliquez sur **New Form** et choisissez **AI Quiz**. Tapez votre prompt, par exemple « Test sur le changement climatique », et cliquez sur **Generate**.',
    cardImage: strapiImage(
      `${S3}Component_960_490ea62b2d.png`,
      'Capture d’écran du créateur de quiz IA de Formester',
      682,
      521,
    ),
  },
  {
    id: 2,
    title: 'Personnalisez votre test',
    description_markdown: `Modifiez la mise en page, ajoutez ou supprimez des questions, ou changez leur type. Vous pouvez **[intégrer des images et des vidéos (en anglais)](${lp('/blog/how-to-upload-photo-to-online-form/')})**, ou des questions vrai/faux et à choix multiple.`,
    cardImage: strapiImage(
      `${S3}Component_962_333e109cae.png`,
      'Capture d’écran de l’éditeur de formulaires de Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Concevez votre test',
    description_markdown: `Parcourez le résultat. Régénérez une seule question, changez un distracteur, modifiez une bonne réponse ou ajustez les points. Ajoutez une introduction, une limite de temps, une note de réussite et des embranchements. Appliquez un [thème prédéfini](${lp('/features/branding-kit/')}) de votre charte graphique pour que le test ait l’air de venir de votre école, pas d’un SaaS par défaut.`,
    cardImage: strapiImage(`${S3}Component_963_97f9f9c3f3.png`, 'Écran de design de Formester', 682, 521),
  },
  {
    id: 4,
    title: 'Définissez la notation ou les profils',
    description_markdown: `Pour automatiser la notation, allez dans l’onglet **« Avancé »**. Utilisez la fonctionnalité **« Quiz noté »** pour attribuer des points à chaque réponse de chaque question.\n\nSi vous voulez afficher des pages de remerciement différentes selon les réponses, utilisez la fonctionnalité **[« Quiz à résultats » (en anglais)](${lp('/blog/how-to-create-an-outcome-quiz/')})**.`,
    cardImage: strapiImage(`${S3}Component_964_71104b60cc.png`, 'Écran de notation de Formester', 682, 521),
  },
  {
    id: 5,
    title: 'Publiez et partagez',
    description_markdown: `Une fois satisfait du design et du fonctionnement du test, cliquez sur **Publier.** Allez ensuite dans l’onglet **Partager** pour régler les paramètres de partage.\n\nVous pouvez y **[limiter la date, l’heure et le nombre d’envois](${lp('/features/form-limiter/')})**. Pour partager le test, il suffit de copier le lien et de l’envoyer aux candidats via les réseaux sociaux.`,
    cardImage: strapiImage(`${S3}Component_965_30b36ae0c5.png`, 'Écran de publication de Formester', 682, 521),
  },
  {
    id: 6,
    title: 'Analysez les résultats',
    description_markdown: `Pour analyser les résultats du test, ouvrez l’onglet **Results** et consultez les réponses des participants. Vous pouvez ensuite exporter les résultats dans un fichier CSV ou **[les connecter à Google Sheets](${lp('/integrations/google-sheets/')})**.`,
    cardImage: strapiImage(
      `${S3}Component_966_de4d539da9.png`,
      'Capture d’écran des statistiques de Formester',
      682,
      521,
    ),
  },
]

const teams = [
  {
    icon: IconMortarboard,
    title: 'Enseignants et professeurs',
    desc: 'Importez le chapitre que vous venez de traiter. Repartez avec un contrôle de vingt questions, classé selon la taxonomie de Bloom et relié aux numéros de page que vous avez importés. Exportez vers Google Forms, Canvas ou Moodle avant la sonnerie.',
    cta: 'Voir nos modèles de quiz',
    path: '/templates/categories/quizzes/',
  },
  {
    icon: IconBriefcase,
    title: 'Formation en entreprise et formateurs',
    desc: 'Importez le règlement de quarante pages sur le harcèlement que personne ne lit. Obtenez un test de conformité de quinze questions rédigé à partir de ce règlement, pas d’un modèle générique. Adaptez les questions selon la famille de métiers, notez automatiquement et envoyez le résultat (réussite ou échec) directement dans votre LMS, pour que les RH n’aient à relancer personne.',
    cta: 'Voir nos modèles de formulaires de formation',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    title: 'Recruteurs et équipes de recrutement',
    desc: 'Présélectionnez les candidats avec un test de compétences propre au poste, créé à partir de votre fiche de poste ou de votre grille d’entretien. Notez les réponses courtes avec une relecture assistée par IA. Sélectionnez les meilleurs candidats sur un seul écran.',
    cta: 'Voir nos modèles d’évaluation des compétences',
    path: '/templates/categories/analysis-and-assessment/',
  },
  {
    icon: IconCoach,
    title: 'Coachs et organisateurs de bootcamps',
    desc: 'Importez les notes des séances de la semaine. Obtenez un contrôle de compréhension de dix questions, à partager sur Slack ou WhatsApp, avec le suivi en direct de qui l’a terminé. Vous repérez les deux personnes qui n’ont pas compris la même notion avant l’entraînement de la semaine suivante.',
  },
  {
    icon: IconBookOpen,
    title: 'Élèves, étudiants et autodidactes',
    desc: 'Collez une semaine de notes de cours. Obtenez un test d’entraînement avec des explications, que vous pouvez repasser et mélanger, et où vous pouvez marquer les questions que vous ratez encore. Gratuit pour toujours avec l’offre de base.',
  },
]

const extrasTitle = [{ text: 'Conçu pour le jour de l’examen, pas pour une démo', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Réponse automatique par e-mail',
    description_markdown: `Avec la **[réponse automatique par e-mail](${lp('/features/autoresponder-email/')})**, vous envoyez automatiquement des notifications personnalisées aux candidats par e-mail via SMTP.\n\nVous pouvez aussi configurer votre propre adresse pour être averti dès qu’un nouvel envoi arrive.`,
    cardImage: strapiImage(
      `${S3}auto_responder_01eff49b50.svg`,
      'Capture d’écran de la réponse automatique par e-mail de Formester',
      632,
      500,
    ),
  },
  {
    id: 2,
    title: 'Générateur de QR code',
    description_markdown: `Pour créer un QR code unique pour ce test, utilisez le **[générateur de QR code intégré](${lp('/features/qr-code-generator/')})**, puis partagez-le. \n\nCette fonctionnalité se trouve dans les paramètres **« Partager »**. Il suffit de télécharger le QR code généré et de le partager avec les candidats.`,
    cardImage: {
      imageAlt: 'Capture d’écran du générateur de QR code de Formester',
      imageUrl: `${S3}Component_925_3_badbf13f4c.png`,
      image: null,
    },
  },
  {
    id: 3,
    title: 'Fonctionne hors ligne quand le Wi-Fi lâche',
    description_markdown: `Activez les [formulaires hors ligne](${lp('/features/offline-forms/')}) et le test continue de fonctionner quand internet tombe. Les envois sont stockés sur l’appareil et se synchronisent dès que la connexion revient. Idéal pour les formations sur le terrain, les évaluations hors site et toutes les salles de classe où le routeur choisit le pire moment pour lâcher.`,
    cardImage: strapiImage(
      `${S3}offiline_forms_hero_illustration_d85eb96a5d.svg`,
      'Capture d’écran de la fonctionnalité hors ligne de Formester',
      484,
      433,
    ),
  },
  {
    id: 4,
    title: 'Des contrôles d’envoi adaptés aux horaires de cours',
    description_markdown: `Avec la limitation des formulaires, définissez la plage exacte pendant laquelle votre test est en ligne et plafonnez le nombre total d’envois, pour éviter un afflux après la sonnerie. La [vérification de l’e-mail](${lp('/features/email-verification/')}) garantit que chaque envoi vient d’une adresse réelle que vous attendez. La protection anti-spam bloque les robots avant qu’ils n’occupent une place.`,
    cardImage: strapiImage(
      `${S3}Share_and_Track_Formester_Quiz_Generator_73dd55145a.png`,
      'Des contrôles d’envoi adaptés aux horaires de cours',
      1582,
      1138,
    ),
  },
]

const testimonialsHeading = [{ text: 'Ce que les utilisateurs pensent de Formester', highlight: false }]
// Translated from the English reviews on pages/test-creator.vue (same wording as the other French
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'J’aime beaucoup Formester. C’est clair et simple, et ça fait bien ce que c’est censé faire.',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
  },
]

const moreLinks = [
  {
    icon: IconShieldTick,
    label: 'Notre créateur de quiz qui se corrige tout seul',
    path: '/features/quiz-maker-features/',
  },
  { icon: IconListBullets, label: 'Créateur de questionnaires en ligne', path: '/questionnaire-maker/' },
  { icon: IconTableLayout, label: 'Modèles de quiz prêts à l’emploi', path: '/templates/categories/quizzes/' },
  {
    icon: IconMortarboard,
    label: 'Formulaires pour les écoles et les universités',
    path: '/templates/categories/academic-educational-forms/',
  },
  {
    icon: IconBriefcase,
    label: 'Formulaires de formation',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    label: 'Modèle d’évaluation des compétences des salariés',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconBookOpen,
    label: 'Les meilleurs créateurs de quiz pour les enseignants (en anglais)',
    path: '/blog/best-online-quiz-maker-for-teachers/',
  },
  {
    icon: IconCompass,
    label: 'Formester pour la formation et les évaluations',
    path: '/use-case/formester-for-training-and-assessments/',
  },
]

const faqTitle = [{ text: 'Questions fréquentes', highlight: false }]
// FaqWithCategories renders body_markdown when it's set and falls back to body. The structured data
// below always uses the plain body.
const faqCategories = [
  {
    title: [{ text: 'Questions générales' }],
    faqList: [
      {
        header: 'Qu’est-ce qu’un générateur de tests IA ?',
        body: 'Un générateur de tests IA est un outil qui vous aide à créer automatiquement des tests complets. Il suffit de saisir un sujet ou un prompt court, et le système crée les questions, les choix de réponse et les règles de notation. Vous gagnez du temps et n’avez plus à rédiger chaque question à la main.',
      },
      {
        header: 'Puis-je utiliser Formester pour créer des examens ?',
        body: 'Oui. Générez les questions à partir de votre programme, de vos notes ou d’un PDF, puis découpez l’examen en sections, une par page. Fixez une limite de temps, ajoutez des points négatifs si vous voulez décourager les réponses au hasard et programmez l’ouverture et la fermeture de l’examen. Formester note les questions objectives à l’envoi, et la correction par IA aide pour les réponses rédigées.',
        body_markdown: `Oui. Générez les questions à partir de votre programme, de vos notes ou d’un PDF, puis découpez l’examen en sections, une par page. Fixez une limite de temps, ajoutez des points négatifs si vous voulez décourager les réponses au hasard et [programmez l’ouverture et la fermeture de l’examen](${lp('/features/form-limiter/')}). Formester note les questions objectives à l’envoi, et la [correction par IA](${lp('/ai-grading-software/')}) aide pour les réponses rédigées.`,
      },
      {
        header: 'Existe-t-il un outil gratuit pour créer un examen en ligne pour les enseignants ?',
        body: 'Oui. Formester est gratuit pour commencer. Les enseignants peuvent générer un examen à partir de notes ou d’un PDF, le découper en sections et le partager par lien. Les questions objectives sont notées automatiquement, et la correction par IA propose des notes pour les réponses rédigées. Le chronomètre est inclus dans les offres Personal et Business.',
        body_markdown: `Oui. Formester est gratuit pour commencer. Les enseignants peuvent générer un examen à partir de notes ou d’un PDF, le découper en sections et le partager par lien. Les questions objectives sont notées automatiquement, et la [correction par IA](${lp('/ai-grading-software/')}) propose des notes pour les réponses rédigées. Le chronomètre est inclus dans les offres Personal et Business.`,
      },
      {
        header: 'Quelle est la différence entre un créateur de tests et un créateur de quiz ?',
        body: 'Un quiz est en général court et à faible enjeu. Un test ou un examen compte dans la note : il lui faut un chronomètre, des règles de notation et une plage horaire fixe. Formester fait les deux. Pour de courts quiz d’entraînement, voyez le créateur de quiz IA.',
        body_markdown: `Un quiz est en général court et à faible enjeu. Un test ou un examen compte dans la note : il lui faut un chronomètre, des règles de notation et une plage horaire fixe. Formester fait les deux. Pour de courts quiz d’entraînement, voyez le [créateur de quiz IA](${lp('/ai-quiz-maker/')}).`,
      },
      {
        header: 'Comment fonctionne un générateur de tests IA ?',
        body: 'Vous tapez un sujet comme « test d’algèbre de base » ou « quiz de formation à la sécurité au travail ». L’IA analyse votre demande et génère des questions pertinentes avec des choix de réponse. Vous pouvez ensuite modifier les questions, ajuster la difficulté, définir les points et publier le test.',
      },
      {
        header: 'Qui peut utiliser un générateur de tests IA ?',
        body: 'Les enseignants, les élèves et étudiants, les formateurs, les équipes RH et les entreprises. Tous ceux qui ont besoin d’évaluations rapides, fiables et notées automatiquement.',
      },
      {
        header: 'Puis-je créer un test sans coder ?',
        body: 'Oui. Vous pouvez créer et publier un test en ligne complet sans écrire une ligne de code. Tout se fait dans une interface simple : vous saisissez un sujet, relisez les questions générées et personnalisez ce qu’il faut.',
      },
      {
        header: 'Quels formats de fichier puis-je importer ?',
        body: 'Vous pouvez importer des PDF et des images (PNG, JPG, GIF ou WebP), jusqu’à 10 fichiers à la fois. Chaque fichier peut peser 10 Mo avec l’offre gratuite, ou 25 Mo avec Personal et Business. Vous pouvez aussi écrire un prompt, ou coller vos notes ou une liste de questions.',
      },
      {
        header: 'Le générateur de tests IA est-il gratuit ?',
        body: 'Oui. Vous vous inscrivez sans carte bancaire et vous pouvez générer et publier des tests avec l’offre gratuite. Elle comprend 2 générations par IA par jour, des tests et des réponses illimités et la notation automatique. L’offre Personal ajoute un chronomètre et la logique conditionnelle, et retire la marque Formester.',
      },
      {
        header: 'Combien de questions puis-je générer à partir d’un seul fichier ?',
        body: 'Le nombre de questions par test n’est pas limité. Indiquez dans le prompt combien vous en voulez, puis ajoutez-en dans l’éditeur. L’offre gratuite comprend 2 générations par IA par jour.',
      },
      {
        header: 'Puis-je modifier les questions générées par l’IA ?',
        body: 'Oui. Reformulez n’importe quel énoncé, changez un distracteur, modifiez une bonne réponse, ajustez les points ou régénérez une seule question sans toucher au reste. Rien n’est publié avant que vous cliquiez sur Publier.',
        body_markdown: `Oui. Reformulez n’importe quel énoncé, changez un distracteur, modifiez une bonne réponse, ajustez les points ou régénérez une seule question sans toucher au reste. Rien n’est publié avant que vous cliquiez sur **Publier**.`,
      },
      {
        header: 'Quels types de questions sont pris en charge ?',
        body: 'L’IA rédige des questions à choix multiple, vrai ou faux, à liste déroulante et à choix d’images, toutes notées automatiquement. Vous pouvez aussi ajouter des textes à trous, des réponses courtes et des questions ouvertes.',
      },
      {
        header: 'Génère-t-il un corrigé et des règles de notation ?',
        body: 'Oui. L’IA indique la bonne réponse et fixe les points de chaque question qu’elle peut noter, et vous pouvez modifier les deux avant de publier. La note est calculée dès que l’élève envoie le test. Pour les réponses courtes, vous pouvez utiliser la relecture assistée par IA.',
        body_markdown: `Oui. L’IA indique la bonne réponse et fixe les points de chaque question qu’elle peut noter, et vous pouvez modifier les deux avant de publier. La note est calculée dès que l’élève envoie le test. Pour les réponses courtes, vous pouvez utiliser la [relecture assistée par IA](${lp('/features/quiz-maker-features/')}).`,
      },
      {
        header: 'Les questions générées par l’IA sont-elles fiables ?',
        body: 'Les questions viennent du contenu que vous donnez, mais l’IA peut se tromper. Vérifiez chaque question et sa réponse avant de publier. Vous pouvez toutes les modifier.',
      },
    ],
  },
  {
    title: [{ text: 'Créer des tests' }],
    faqList: [
      {
        header: 'Comment créer un QCM avec l’IA ?',
        body: 'Écrivez dans le champ ci-dessus le sujet et le nombre de questions voulu, par exemple dix questions à choix multiple sur la Révolution française. L’IA génère les questions avec les choix de réponse et le corrigé. Vous relisez ensuite tout dans l’éditeur, remplacez les distracteurs, ajustez les points et partagez le test par lien ou par QR code.',
      },
      {
        header: 'Puis-je fixer une limite de temps pour mon test ?',
        body: 'Oui, avec les offres Personal et Business. Activez Envois chronométrés dans Comportement du formulaire, indiquez le temps en heures, minutes ou secondes et choisissez la page où le chronomètre démarre. Pour les examens, vous pouvez associer le chronomètre aux points négatifs. Ce guide montre les deux : comment créer un examen chronométré avec points négatifs (en anglais).',
        body_markdown: `Oui, avec les offres Personal et Business. Activez **Envois chronométrés** dans **Comportement du formulaire**, indiquez le temps en heures, minutes ou secondes et choisissez la page où le chronomètre démarre. Pour les examens, vous pouvez associer le chronomètre aux points négatifs. Ce guide montre les deux : [comment créer un examen chronométré avec points négatifs (en anglais)](${lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')}).`,
      },
      {
        header: 'L’IA génère-t-elle aussi les bonnes réponses ?',
        body: 'Oui. Le générateur de tests IA de Formester crée les questions et propose aussi les bonnes réponses.',
      },
      {
        header: 'Les candidats peuvent-ils faire une pause et reprendre plus tard ?',
        body: 'Oui, avec l’offre Business. Les candidats peuvent enregistrer leur progression et terminer plus tard, ce qui aide pour les longs tests.',
      },
      {
        header: 'Puis-je prévisualiser mon test avant de le partager ?',
        body: 'Oui. Avant de publier, vous pouvez prévisualiser votre test généré par IA pour voir exactement ce que verront les candidats.',
      },
      {
        header: 'À qui appartiennent les tests que je crée ?',
        body: 'À vous. Formester n’entraîne aucun modèle avec vos fichiers ni avec les tests que vous générez. Vous pouvez supprimer un test, un fichier source ou un espace de travail entier à tout moment.',
      },
    ],
  },
  {
    title: [{ text: 'Logiciels et outils' }],
    faqList: [
      {
        header: 'Quel est le meilleur générateur de tests IA pour les enseignants ?',
        body: 'Choisissez un outil qui rédige des questions à partir de vos notes ou de votre PDF, vous laisse modifier chaque question et note les réponses pour vous. Formester fait les trois, et vous pouvez commencer gratuitement. Si vous cherchez surtout des jeux en direct pour la classe, un outil comme Kahoot convient mieux.',
      },
      {
        header: 'Quel outil permet de créer son propre quiz ?',
        body: 'Le créateur de quiz IA de Formester vous aide à créer votre propre quiz rapidement. Tapez un sujet, et il génère les questions, les réponses et la notation.',
      },
      {
        header: 'Quel est le meilleur logiciel pour créer des tests ?',
        body: 'Tout dépend du test. Si vous voulez un test noté à partir d’un PDF ou d’un prompt, Formester rédige les questions, établit le corrigé et note les réponses. Si vous devez surveiller les candidats par webcam, il vous faudra un outil de surveillance à part.',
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
        'générateur de qcm, créer un qcm, créer un test en ligne, créer un examen en ligne, qcm en ligne, générateur de questions, test en ligne, examen en ligne',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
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
      inLanguage: 'fr',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Générateur de QCM', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Générateur de QCM IA de Formester',
      inLanguage: 'fr',
      description:
        'Transformez un PDF, vos notes ou un prompt en test noté en quelques secondes. Générez les questions, le corrigé et les règles de notation avec l’IA, puis modifiez, publiez et notez automatiquement au même endroit.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/fr/tarifs/',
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
      inLanguage: 'fr',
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
