<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Générer mon sondage"
      placeholder="Baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes. 8 questions, avec échelles de Likert et questions ouvertes"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">Voyez-le à l’œuvre</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Trois vrais sondages rédigés en moins d’une minute
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  Le même générateur, trois points de départ : un prompt, un PDF et un modèle. Faites défiler chaque
                  carte pour voir les questions obtenues.
                </p>
              </header>
              <div class="fmstr-cmp-survey-previews__grid">
                <div v-for="card in previewCards" :key="card.name" class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ card.cat }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ card.name }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ card.sourceLabel }} :</b> {{ card.source }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Résultat :</b> {{ card.output }}</p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ card.questions.length }} questions</span><span>{{ card.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q{{ i + 1 }} · {{ q.type }}</div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ q.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ card.foot }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder"
                    >Ouvrir ce brouillon dans l’éditeur →</a
                  >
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
          <section class="fmstr-cmp-attributes" aria-labelledby="fmstr-cmp-attributes-title">
            <div class="fmstr-cmp-attributes__container">
              <header class="fmstr-cmp-attributes__header">
                <span class="fmstr-cmp-attributes__eyebrow">Ce qu’il accepte</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  Tout ce que le générateur accepte, produit et connecte
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Trois points de départ, trois formats produits, six façons de diffuser et une liste d’intégrations
                  natives lisible d’un coup d’œil.
                </p>
              </header>
              <div class="fmstr-cmp-attributes__rows">
                <div v-for="row in attributeRows" :key="row.label" class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><component :is="row.icon" :size="20"
                    /></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>{{ row.label }}</strong
                      ><span>{{ row.sub }}</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>{{ row.text }}</p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span v-for="chip in row.chips" :key="chip" class="fmstr-cmp-attributes__chip">{{ chip }}</span>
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
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Qualité des questions</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Repérez les biais avant de publier
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      Les formulations orientées, à présupposé, doubles, absolues et prescriptives sont signalées avant
                      l’envoi. Le générateur ne prétend pas être parfait. La dernière relecture se fait dans l’éditeur,
                      avec des alertes de biais à côté de chaque question suspecte.
                    </p>
                    <p>
                      Chaque brouillon passe par l’éditeur avant d’être publié. Reformulez la question, changez
                      l’échelle, supprimez le champ, modifiez l’ordre. L’IA s’occupe des 80&nbsp;% évidents, et vous
                      consacrez votre temps aux 20&nbsp;% qui demandent un jugement humain.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">Ce que l’éditeur signale</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Cinq types de biais que l’IA repère</h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li v-for="pattern in biasPatterns" :key="pattern.name" class="fmstr-cmp-asg-quality-control__item">
                      <IconCheck class="fmstr-cmp-asg-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>{{ pattern.name }}</strong
                        >{{ pattern.text }}</span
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <header class="fmstr-cmp-comparison-table__header">
                <span class="fmstr-cmp-comparison-table__eyebrow">Côte à côte</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Générateur de sondages IA ou outil de sondage classique
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Les deux publient des sondages. Un seul fait la différence entre une échelle de Likert et une question
                  orientée. Voici en huit lignes où chacun a sa place.
                </p>
              </header>
              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Tâche</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">
                          Générateur de sondages IA de Formester
                        </th>
                        <th scope="col">Outil de sondage classique</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in comparisonRows" :key="row.label">
                        <td class="fmstr-cmp-comparison-table__row-label">{{ row.label }}</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">{{ row.ai }}</td>
                        <td>{{ row.manual }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p class="fmstr-cmp-comparison-table__caption">
                L’IA fait office d’éditeur. La stratégie reste la vôtre.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="Le parcours est le même, que vous partiez d’un prompt, d’un brief en PDF ou de l’un des plus de 100 modèles."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">Pourquoi notre générateur</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  Trois choses que notre générateur de sondages fait et qu’une page blanche ne fait pas
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Créez des sondages en un instant avec un générateur de sondages IA qui rédige des questions
                  pertinentes à partir de votre prompt et réduit le travail manuel.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Fini la page blanche</h3>
                  <p class="fmstr-cmp-benefits__body">
                    La plupart des sondages demandent 90 minutes de rédaction. Ce ne sont pas les questions qui sont
                    difficiles, c’est de savoir par où commencer. Collez votre idée, obtenez un brouillon, modifiez-le.
                    La première question utile apparaît en moins de 30 secondes.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">S’inspire des questions qui fonctionnent vraiment</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Le générateur s’appuie sur les modèles de CSAT, de NPS, d’eNPS et de baromètres qui obtiennent 20 à
                    30&nbsp;% de taux de réponse dans les sondages clients et 76&nbsp;% en moyenne dans les sondages
                    auprès des salariés, selon des benchmarks sectoriels de 2025. Utilisez ces modèles, reformulez les
                    questions, publiez le sondage.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Repérez les biais avant de publier</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Les formulations orientées, doubles, absolues et prescriptives sont signalées avant l’envoi. Le
                    générateur ne prétend pas être parfait. Environ un tiers des items de sondage rédigés par IA passent
                    les tests psychométriques sans modification, selon une étude de 2025 publiée dans Current
                    Psychology. C’est pourquoi chaque brouillon passe par l’éditeur avant d’être publié.
                  </p>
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
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">Qui utilise Formester</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">
                  Conçu pour l’équipe qui doit envoyer le sondage lundi
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Six types d’équipes ouvrent ce générateur chaque semaine. Chacune part d’un point différent, et toutes
                  publient de la même façon. Les modèles sont en anglais.
                </p>
              </header>
              <div class="fmstr-cmp-persona-grid__grid">
                <article v-for="persona in personas" :key="persona.title" class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><component :is="persona.icon" :size="20"
                  /></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">{{ persona.title }}</h3>
                  <p class="fmstr-cmp-persona-grid__body">{{ persona.body }}</p>
                  <a class="fmstr-cmp-persona-grid__link" :href="lp(persona.path)">{{ persona.link }} →</a>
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <header class="fmstr-cmp-templates-grid__header">
                <span class="fmstr-cmp-templates-grid__eyebrow">Modèles</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Plus de 100 modèles de sondage qui passent déjà le contrôle des biais
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Chaque modèle est un vrai sondage que nous avons publié ou qui s’appuie sur un benchmark publié.
                  Choisissez-en un, collez un prompt pour l’adapter, puis envoyez-le. Les modèles sont en anglais.
                </p>
              </header>
              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  :href="lp(template.path)"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><component :is="template.icon" :size="20"
                  /></span>
                  <span class="fmstr-cmp-templates-grid__name">{{ template.name }}</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>
              <div class="fmstr-cmp-templates-grid__footer">
                <a :href="lp('/templates/categories/survey-forms/')">Voir les plus de 100 modèles de sondage →</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-trust" aria-labelledby="fmstr-cmp-privacy-data-trust-heading">
            <div class="fmstr-cmp-privacy-data-trust__container">
              <div class="fmstr-cmp-privacy-data-trust__inner">
                <div class="fmstr-cmp-privacy-data-trust__text">
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Confidentialité et données</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Les données de vos sondages vous appartiennent. Nous ne les utilisons pas pour entraîner des modèles
                    d’IA.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      Les Données Client envoyées à Formester ne servent pas à entraîner des modèles d’IA, à diffuser de
                      la publicité, à faire de l’analyse ou à alimenter le marketing. C’est écrit dans la section 4.4 de
                      notre Data Processing Addendum (DPA), et non caché dans un article d’aide. Le moteur d’IA qui
                      rédige vos questions est Google Gemini, cité dans la liste des sous-traitants de notre DPA pour
                      que vous puissiez le vérifier en 30 secondes.
                    </p>
                    <p>
                      Votre compte est chiffré au repos, vos réponses transitent via TLS et les données de paiement
                      bénéficient d’une couche AES-256 supplémentaire via Stripe. Nous sommes conformes au RGPD, au UK
                      GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001, et nous le disons sur la
                      page sécurité plutôt que de laisser croire le contraire. Pour les données soumises à la loi HIPAA,
                      nous signons un BAA avec l’<a :href="lp('/enterprise/')">offre Enterprise</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">Section 4.4 du DPA · janvier 2026</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    « Formester n’utilisera pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de modèles d’intelligence artificielle ou d’apprentissage automatique, sauf si cela
                    est strictement nécessaire pour fournir les Services. »
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Data Processing Addendum (DPA) de Formester, en vigueur depuis janvier 2026. Traduit de l’anglais.
                  </p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">Conçu pour les workflows IA</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  Les réponses à vos sondages, prêtes pour l’IA que vous utilisez déjà.
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Chaque sondage Formester est livré avec une API REST et un serveur MCP : les réponses ne s’arrêtent
                  pas à un fichier CSV. Envoyez le NPS à votre agent de succès client. Transmettez l’eNPS à votre
                  copilote RH. Aucun autre outil de cette liste ne propose MCP.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">Serveur MCP</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement vos
                    réponses. Demandez à Claude « qu’ont dit les détracteurs au dernier trimestre ? », ou demandez à un
                    agent personnalisé de signaler les réponses à CSAT faible au chargé de compte d’astreinte. La même
                    intégration alimente les copilotes RH qui suivent l’eNPS en temps réel.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lire la documentation MCP (en anglais) →</a
                  >
                </article>
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">Ou développez directement sur l’API REST.</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-api-mcp__chip">Portée sur toute l’organisation</span>
                    <span class="fmstr-cmp-api-mcp__chip">Offre Business ou supérieure</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Importez les réponses dans votre entrepôt de données, renvoyez depuis votre CRM des liens de sondage
                    préremplis ou créez votre propre workflow d’analyse. Obtenez votre jeton en deux clics sur
                    app.formester.com/api. Pas de ticket au support, pas d’attente.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Lire la documentation de l’API (en anglais) →</a
                  >
                </article>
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

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">Plus de Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  Plus d’outils IA de Formester
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">
                  Le même moteur de rédaction, appliqué à quatre autres choses que vous devez sans doute aussi créer
                  aujourd’hui.
                </p>
              </header>
              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in moreTools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><component :is="tool.icon" :size="24"
                  /></span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-cross-sell__link">Découvrir →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconCardSplit from '@/components/icons/IconCardSplit.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartTrend from '@/components/icons/IconChartTrend.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconDocList from '@/components/icons/IconDocList.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGradCap from '@/components/icons/IconGradCap.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconLock from '@/components/icons/IconLock.vue'
import IconMessageTail from '@/components/icons/IconMessageTail.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconSmile from '@/components/icons/IconSmile.vue'
import IconStar from '@/components/icons/IconStar.vue'
import IconUser from '@/components/icons/IconUser.vue'
import { USER_COUNT } from '@/constants/userCount.fr'
import { personalMonthly } from '@/constants/plan.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/creer-un-sondage/'
const TITLE = 'Créer un sondage en ligne avec l’IA | Formester'
const DESCRIPTION =
  'Créez un sondage en ligne gratuit avec l’IA : un prompt ou un PDF suffit pour obtenir vos questions en quelques secondes. Partagez-le par lien ou QR code.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Créez un sondage avec l’IA :', highlight: false, color: '#000000' },
  { text: 'l’IA rédige les questions', highlight: true, color: '#000000' },
  { text: 'à partir d’un prompt ou d’un PDF', highlight: false, color: '#000000' },
]
const heroDescription =
  'Collez un prompt, importez un PDF ou choisissez un modèle. Le générateur de sondages IA de Formester prépare la logique des questions, les échelles de réponse et les embranchements, puis vous livre un sondage à envoyer en deux clics.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Sondage CSAT',
    text: 'Créez un sondage CSAT de 6 questions pour les clients d’un SaaS, avec un NPS et une question ouverte.',
  },
  {
    label: 'Baromètre d’engagement',
    text: 'Créez un baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes, avec 8 questions sur une échelle de Likert.',
  },
  {
    label: 'Notoriété de marque',
    text: 'Créez un sondage de notoriété de marque pour des consommateurs de la génération Z, avec 7 questions, dont une de notoriété spontanée.',
  },
]
const heroFooterItems = [
  { text: 'Formulaires illimités' },
  { text: 'Sans carte bancaire' },
  { text: `Plus de ${USER_COUNT} utilisateurs nous font confiance` },
  { text: 'Gratuit pour toujours' },
  { text: 'Réponses illimitées' },
  { text: 'Plus de 100 modèles de sondage' },
  { text: 'Plus de 1 000 intégrations' },
]

const trustbadgesTitle = [
  {
    text: `Plus de ${USER_COUNT} entreprises dans le monde font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'À partir d’un prompt',
    name: 'CSAT trimestriel, e-mail après achat',
    sourceLabel: 'Prompt',
    source:
      '« Sondage trimestriel de satisfaction client pour une équipe SaaS. Échelles de Likert et questions ouvertes. 8 questions. »',
    output: '8 questions, score prêt pour le CSAT, logique conditionnelle sur Q6',
    duration: '~3 min',
    foot: 'Les 8 questions sont visibles. Faites défiler pour voir la logique.',
    questions: [
      {
        type: 'Likert 1 à 5',
        text: 'Sur une échelle de 1 à 5, comment s’est passée votre dernière expérience avec nous ?',
      },
      { type: 'Ouverte', text: 'Quel a été le meilleur moment de cette expérience ?' },
      { type: 'Ouverte', text: 'Qu’est-ce qui n’a pas été à la hauteur de vos attentes, le cas échéant ?' },
      { type: 'Choix multiple', text: 'Quelle fonctionnalité avez-vous le plus utilisée ce mois-ci ?' },
      {
        type: 'NPS 0 à 10',
        text: 'Quelle est la probabilité que vous nous recommandiez à un collègue ?',
      },
      {
        type: 'Conditionnelle',
        text: 'Que nous aurait-il fallu pour obtenir 10/10 aujourd’hui ? (affichée quand Q1 vaut 3 ou moins)',
      },
      { type: 'Oui / Non', text: 'Notre équipe a-t-elle répondu assez vite ?' },
      { type: 'Facultative', text: 'Autre chose que vous aimeriez nous dire ?' },
    ],
  },
  {
    cat: 'À partir d’un PDF',
    name: 'Baromètre trimestriel d’engagement, équipe commerciale',
    sourceLabel: 'Source',
    source: 'Brief OKR du T2 (PDF, 4 pages)',
    output: '12 questions, score eNPS, trois groupes de thèmes',
    duration: '~5 min',
    foot: '12 questions, avec trois groupes de thèmes repérés automatiquement.',
    questions: [
      {
        type: 'eNPS 0 à 10',
        text: 'Sur une échelle de 0 à 10, quelle est la probabilité que vous recommandiez notre entreprise comme employeur ?',
      },
      {
        type: 'Ouverte',
        text: 'Ce trimestre, quelle est la chose qui a rendu votre travail plus difficile qu’il ne devrait l’être ?',
      },
      {
        type: 'Choix multiple',
        text: 'Selon vous, quel OKR votre équipe a-t-elle le plus de chances d’atteindre ?',
      },
      { type: 'Likert', text: 'J’ai les ressources dont j’ai besoin pour donner le meilleur de moi-même.' },
      {
        type: 'Likert',
        text: 'Mon manager me donne les retours dont j’ai besoin pour progresser.',
      },
      {
        type: 'Ouverte',
        text: 'Si vous pouviez changer une chose dans notre façon de vendre, laquelle serait-ce ?',
      },
      { type: 'Choix multiple', text: 'À quelle fréquence collaborez-vous avec les équipes voisines ?' },
      {
        type: 'Likert',
        text: 'Je comprends comment mon travail contribue aux priorités de l’entreprise.',
      },
      { type: 'Likert', text: 'Dans mon service, les décisions sont prises de façon transparente.' },
      { type: 'Likert', text: 'Je me sens à l’aise pour faire part de mes inquiétudes à la direction.' },
      { type: 'Sélection multiple', text: 'Quels avantages appréciez-vous le plus ?' },
      { type: 'Facultative', text: 'Autre chose que nous devrions savoir ?' },
    ],
  },
  {
    cat: 'À partir d’un modèle',
    name: 'Validation d’une nouvelle fonctionnalité, groupe bêta',
    sourceLabel: 'Modèle',
    source: 'Feedback client (bibliothèque Formester)',
    output: '10 questions, embranchements selon la fréquence d’utilisation',
    duration: '~4 min',
    foot: '10 questions, avec embranchements selon la fréquence d’utilisation.',
    questions: [
      {
        type: 'Choix multiple',
        text: 'À quelle fréquence avez-vous utilisé la nouvelle fonctionnalité au cours des 14 derniers jours ?',
      },
      { type: 'Ouverte', text: 'Quelle tâche principale espériez-vous confier à cette fonctionnalité ?' },
      {
        type: 'Ouverte',
        text: 'Si nous supprimions cette fonctionnalité demain, que feriez-vous à la place ?',
      },
      { type: 'Likert 1 à 5', text: 'Aujourd’hui, dans quelle mesure êtes-vous satisfait de la fonctionnalité ?' },
      {
        type: 'Conditionnelle',
        text: 'Quelle partie vous a semblé mal finie ? (affichée quand Q4 vaut 3 ou moins)',
      },
      { type: 'Sélection multiple', text: 'Dans quels workflows l’avez-vous utilisée ?' },
      { type: 'Ouverte', text: 'Qu’est-ce qui vous ferait l’utiliser tous les jours ?' },
      {
        type: 'NPS',
        text: 'Quelle est la probabilité que vous parliez de cette fonctionnalité à un collègue ?',
      },
      { type: 'Oui / Non', text: 'Paieriez-vous un supplément pour une version avancée de cette fonctionnalité ?' },
      { type: 'Facultative', text: 'Autre chose que nous devrions corriger ?' },
    ],
  },
]

const attributeRows = [
  {
    icon: IconFileFold,
    label: 'Entrées',
    sub: 'Ce que l’IA accepte',
    text: 'Un prompt en texte libre, une liste de questions existantes ou un brief en PDF. L’IA lit le fichier et rédige un sondage à partir de son contenu, au lieu de simplement le recopier.',
    chips: ['Prompt', 'Coller des questions', 'Import de PDF'],
  },
  {
    icon: IconCircleLines,
    label: 'Types de questions',
    sub: 'Ce que l’IA génère',
    text: 'Choix multiple, choix unique et liste déroulante. Vrai/faux est proposé comme un choix unique, avec Vrai et Faux comme options. Les questions ouvertes, les échelles, les notations, le NPS et les champs de date s’ajoutent dans l’éditeur en un clic.',
    chips: [
      'Choix multiple',
      'Choix unique',
      'Liste déroulante',
      'Vrai / faux',
      'Ouverte (dans l’éditeur)',
      'Échelle NPS / CSAT',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Partage',
    sub: 'Où le sondage est diffusé',
    text: 'Lien public, QR code (PNG, JPEG ou SVG, couleurs personnalisables) ou intégration dans six mises en page. L’intégration fonctionne sur Webflow, WordPress, Wix, Shopify, Canva et tout HTML personnalisé.',
    chips: [
      'Lien',
      'QR code',
      'Intégré standard',
      'Pop-up',
      'Barre latérale',
      'Onglet latéral',
      'Popover',
      'Plein écran',
    ],
  },
  {
    icon: IconChartLine,
    label: 'Intégrations',
    sub: 'Où vont les données',
    text: 'Intégrations natives avec HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly et n8n, plus des webhooks (envoi créé, modifié ou supprimé) et Zapier pour tout le reste. Déclenchez des workflows à chaque envoi, envoyez les réponses directement dans un CRM ou orientez-les automatiquement selon la réponse.',
    chips: [
      'HubSpot',
      'Google Sheets',
      'Slack',
      'Stripe',
      'PayPal',
      'Calendly',
      'n8n',
      'Webhooks',
      'Zapier (plus de 1 000)',
    ],
  },
]

const biasPatterns = [
  {
    name: 'Questions orientées',
    text: ', qui poussent le répondant vers une réponse précise (« Ne pensez-vous pas que... »).',
  },
  {
    name: 'Questions à présupposé',
    text: ', qui partent de suppositions que le répondant n’a pas confirmées (« À quelle fréquence... »).',
  },
  { name: 'Questions doubles', text: ', qui demandent deux choses à la fois (« Était-ce rapide et facile ? »).' },
  {
    name: 'Formulations absolues',
    text: ', avec des mots comme « toujours », « jamais » ou « chaque » qui imposent une lecture tout ou rien.',
  },
  {
    name: 'Échelles prescriptives',
    text: ', dont les libellés portent eux-mêmes un jugement de valeur (« excellent / mauvais »).',
  },
]

const comparisonRows = [
  {
    label: 'Temps jusqu’au premier brouillon',
    ai: '~30 secondes à partir d’un prompt ou d’un PDF',
    manual: '60 à 90 minutes de rédaction manuelle',
  },
  {
    label: 'Détection des biais',
    ai: 'Signale les formulations orientées, doubles, absolues et prescriptives avant la publication',
    manual: 'Aucune',
  },
  {
    label: 'Variété des types de questions',
    ai: 'Choix multiple, choix unique, liste déroulante, échelle, notation, NPS, vrai/faux, question ouverte',
    manual: 'Les mêmes types, configurés à la main question par question',
  },
  {
    label: 'Logique et embranchements',
    ai: 'Logique conditionnelle suggérée et appliquée automatiquement (détracteurs et promoteurs suivent des parcours différents)',
    manual: 'Créée à la main, règle par règle',
  },
  {
    label: 'Cohérence de marque',
    ai: 'L’IA réécrit dans le ton de votre marque une fois votre charte graphique importée',
    manual: 'Modification manuelle question par question',
  },
  {
    label: 'Multilingue',
    ai: 'Plus de 180 langues grâce à la traduction par IA, synchronisées pendant que vous modifiez',
    manual: 'Traduction manuelle ou facturée par langue',
  },
  {
    label: 'Rédaction à partir de vos sources',
    ai: 'Lit un brief en PDF et rédige les questions à partir de vos propres documents',
    manual: 'Ne peut pas rédiger à partir d’un brief',
  },
  {
    label: 'Quand l’outil classique l’emporte',
    ai: 'Jamais pour les sondages du quotidien',
    manual: 'Questionnaires très réglementés (cliniques, mentions légales) où la formulation exacte est imposée',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const stepsTitle = [{ text: 'Comment fonctionne le générateur de sondages IA, en quatre étapes', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Saisissez votre prompt',
    description_markdown:
      'Tapez un prompt, déposez un brief en PDF ou choisissez un modèle. Soyez aussi précis que vous le souhaitez. « Baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes, 8 questions, Likert et deux questions ouvertes » donne un meilleur brouillon que « un sondage pour les salariés ».',
    cardImage: strapiImage(
      'ai_survey1_d2f9d4b592.svg',
      'Capture d’écran du générateur de sondages IA de Formester',
      450,
      384,
    ),
  },
  {
    id: 2,
    title: 'Personnalisez le contenu et le design',
    description_markdown:
      'Utilisez l’interface glisser-déposer pour modifier des questions, supprimer celles qui ne servent pas ou en ajouter. Ajoutez des images, des vidéos ou des éléments de votre marque. Ajustez les thèmes, les polices et les mises en page à votre style.',
    cardImage: strapiImage(
      'a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
      'Reformulez n’importe quelle question, changez les types de questions, ajoutez des images ou des vidéos et appliquez votre charte graphique (logo, couleurs, polices) en une seule fois. Ajoutez une logique conditionnelle pour orienter automatiquement détracteurs et promoteurs vers des questions de suivi différentes',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Diffusez-le par lien, QR code ou intégration',
    description_markdown:
      'Partagez un lien public, un QR code ou intégrez le sondage à n’importe quel site dans six mises en page (standard, pop-up, barre latérale, onglet latéral, popover, plein écran). Les intégrations natives HubSpot, Google Sheets, Slack, Stripe et Calendly se déclenchent à chaque envoi',
    cardImage: strapiImage(
      'Component_926_734dda95ed.svg',
      'Capture d’écran des envois partiels dans Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Analysez les résultats',
    description_markdown: `Suivez les réponses en temps réel dans le tableau de bord d’**[analyse des formulaires](${lp('/features/form-analytics/')})**. Exportez les résultats en CSV ou vers Google Sheets pour une analyse plus poussée. Utilisez les envois partiels pour voir les réponses incomplètes ou abandonnées.`,
    cardImage: strapiImage(
      'Component_925_1_ee09d93084.svg',
      'Capture d’écran des envois partiels dans Formester',
      682,
      522,
    ),
  },
]

const extrasTitle = [{ text: 'Fonctionnalités avancées de sondage IA', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Collecte de réponses hors ligne',
    description_markdown: `Pas d’internet ? Pas de problème ! Permettez aux répondants de **[remplir vos sondages hors ligne](${lp('/features/offline-forms/')})**. Une fois la connexion revenue, les réponses se synchronisent automatiquement.`,
    cardImage: strapiImage(
      'offiline_forms_hero_illustration_d85eb96a5d.svg',
      'Capture d’écran de la fonctionnalité de formulaires hors ligne de Formester',
      484,
      433,
    ),
  },
  {
    id: 2,
    title: 'Générateur de QR code',
    description_markdown: `Chaque sondage a son **[propre QR code](${lp('/features/qr-code-generator/')})** : les participants y accèdent et répondent en un simple scan.`,
    cardImage: strapiImage(
      'Component_925_3_35ae251d81.svg',
      'Capture d’écran du partage d’un QR code personnalisé dans Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Réponse automatique par e-mail',
    description_markdown: `Envoyez automatiquement des e-mails de confirmation, de remerciement ou de suivi aux répondants grâce à la **[réponse automatique par e-mail](${lp('/features/autoresponder-email/')})**. Vous pouvez aussi être averti dès qu’une nouvelle réponse arrive.`,
    cardImage: strapiImage(
      'easy_email_builder_illus_f925072ee7.svg',
      'Capture d’écran de la réponse automatique par e-mail de Formester',
      442,
      320,
    ),
  },
  {
    id: 4,
    title: 'Plus de 1 000 applications connectées',
    description_markdown: `Connectez Google Sheets, Slack, HubSpot, Zapier et bien d’autres pour **[automatiser vos workflows](${lp('/integrations/')})** et tirer facilement des enseignements des réponses.`,
    cardImage: strapiImage(
      'Component_925_14616b0736.svg',
      'Écran de publication des formulaires de Formester',
      682,
      521,
    ),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Équipes RH',
    body: 'Menez des baromètres d’engagement trimestriels, des eNPS, des entretiens de départ et des points d’étape d’intégration. Importez une fiche de poste ou un document sur vos valeurs en PDF, et l’IA garde un vocabulaire cohérent tout au long du cycle.',
    link: 'Modèle d’engagement des salariés',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Validez votre positionnement et vos messages, mesurez la notoriété de votre marque, recueillez des retours après vos campagnes. L’IA reformule les questions dans le ton de votre marque, au lieu de sonner comme un institut d’études.',
    link: 'Modèle de notoriété de marque',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Chefs de produit',
    body: 'Testez l’utilité d’une fonctionnalité avant de la développer, validez un nom et déterminez quelle question poser pour orienter votre feuille de route. Collez un PRD et le sondage atteint les bons répondants en moins d’une heure.',
    link: 'Modèle de feedback client',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Succès client',
    body: 'NPS, CSAT, score de risque de résiliation et sondages après résolution. La logique conditionnelle oriente automatiquement détracteurs et promoteurs vers le bon suivi.',
    link: 'Modèle de satisfaction client',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Chercheurs',
    body: 'Menez des études de marché, des questionnaires de présélection et des suivis longitudinaux de cohortes. L’IA vous aide à éviter les quatre biais les plus courants (questions orientées, doubles, absolues et prescriptives) avant de publier.',
    link: 'Modèle de comportement des consommateurs',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Enseignants et formateurs',
    body: 'Retours sur un cours, évaluation des enseignants, évaluation après une formation, bilan de fin de trimestre. Transformez le même sondage en quiz en un clic quand vous devez noter les réponses.',
    link: 'Modèle d’évaluation de cours',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const templates = [
  {
    icon: IconStar,
    name: 'Sondage de satisfaction client (CSAT)',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSmile,
    name: 'Sondage Net Promoter Score (NPS), guide en anglais',
    path: '/blog/how-to-make-a-net-promoter-score-survey/',
  },
  {
    icon: IconLock,
    name: 'Sondage d’engagement des salariés',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  { icon: IconMessageTail, name: 'Sondage de feedback client', path: '/templates/customer-feedback-survey-17647/' },
  {
    icon: IconCardSplit,
    name: 'Sondage de notoriété de marque',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGradCap,
    name: 'Sondage d’évaluation de cours',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const testimonialsHeading = [{ text: 'Témoignages', highlight: false }]
// Translated from the English reviews on pages/ai-survey-generator.vue (same wording as the other French
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
  },
]

const moreTools = [
  {
    icon: IconDocList,
    name: 'Générateur de formulaire IA',
    desc: 'Créez n’importe quel formulaire (capture de leads, inscription, admission) à partir d’un prompt ou d’un PDF.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconCircleLines,
    name: 'Créateur de quiz IA',
    desc: 'Des quiz corrigés automatiquement, avec points pondérés, chronomètre et résultats selon les réponses.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formulaires multilingues par IA',
    desc: 'Un formulaire source, plus de 180 langues, toujours synchronisées.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconPathRoute,
    name: 'Logique conditionnelle par IA',
    desc: 'Créez des parcours de logique conditionnelle à partir d’une description en langage courant.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
]

const faqTitle = [{ text: 'Questions fréquentes', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Comment l’IA aide-t-elle à créer un sondage ?',
    body: 'L’IA de Formester génère des questions pertinentes, améliore la structure et crée des sondages prêts à l’emploi à partir de vos indications.',
  },
  {
    header: 'Puis-je modifier les questions générées par l’IA ?',
    body: 'Oui. Vous pouvez personnaliser entièrement les questions, en ajouter de nouvelles et ajuster la mise en page à tout moment.',
  },
  {
    header: 'Le générateur de sondages IA de Formester est-il gratuit ?',
    body: 'Oui. Les fonctionnalités de base du sondage IA sont gratuites. Les outils avancés sont disponibles dans les offres payantes.',
  },
  {
    header: 'Puis-je transformer mon sondage en quiz ou en sondage express ?',
    body: 'Oui, dans les deux cas. Dans le même éditeur, un sondage devient un quiz noté, avec points pondérés, seuil de réussite et chronomètre. En un clic, un sondage devient aussi un sondage express à une seule question, à intégrer sur les réseaux sociaux ou dans un popover en onglet latéral.',
  },
  {
    header: 'Qu’accepte le générateur de sondages IA ?',
    body: 'Trois choses. Un prompt en texte libre (écrivez ce dont vous avez besoin avec vos propres mots), une liste de questions (Formester les réordonne, les modifie et les structure) ou un brief en PDF (l’IA lit le fichier et rédige les questions à partir de vos propres documents). Les fichiers DOCX et PowerPoint, les images et les URL publiques ne sont pas acceptés aujourd’hui.',
  },
  {
    header: 'Quels types de questions l’IA génère-t-elle ?',
    body: 'Choix multiple, choix unique et liste déroulante. Vrai/faux est proposé comme un choix unique, avec Vrai et Faux comme options. Les questions ouvertes, les échelles, les notations, le NPS et les champs de date s’ajoutent dans l’éditeur en un clic.',
  },
  {
    header: 'Que comprend vraiment l’offre gratuite ?',
    body: 'Formulaires illimités, réponses illimitées, le générateur de sondages IA, tous les types de champs, l’analyse des abandons et l’encaissement de paiements. La marque Formester apparaît sur les sondages de l’offre gratuite. Le retrait de la marque commence avec l’offre Personal, à 13 $/mois.',
  },
  {
    header: 'Que fait Formester des données que j’envoie à l’IA ?',
    body: 'Les Données Client ne servent pas à entraîner des modèles d’IA, à diffuser de la publicité, à faire du marketing ou à alimenter des analyses, comme l’indique la section 4.4 de notre DPA. Le moteur d’IA est Google Gemini, cité dans la liste des sous-traitants du même DPA. Nous sommes conformes au RGPD, au UK GDPR et au CCPA. Les données transitent via TLS, sont chiffrées au repos, et les données de paiement bénéficient d’une couche AES-256 supplémentaire via Stripe.',
  },
  {
    header: 'Comment partager un sondage créé avec l’IA ?',
    body: 'Trois options. Un lien public (avec protection par mot de passe facultative), un QR code (téléchargeable en PNG, JPEG ou SVG, couleurs personnalisables) ou un code d’intégration dans six mises en page : standard, pop-up, barre latérale, onglet latéral, popover et plein écran. L’intégration fonctionne sur Webflow, WordPress, Wix, Shopify, Canva ou tout HTML personnalisé.',
  },
  {
    header: 'Puis-je mener un sondage dans une autre langue ?',
    body: 'Oui. La traduction par IA prend en charge plus de 180 langues à partir d’un seul sondage source, et les traductions restent synchronisées si vous modifiez l’original. Vous pouvez aussi traduire à la main, champ par champ, pour garder un contrôle total sur la formulation.',
  },
  {
    header: 'Quelles intégrations se déclenchent automatiquement à chaque nouvelle réponse ?',
    body: 'Natives : HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 et GTM. Les webhooks se déclenchent quand un envoi est créé, modifié ou supprimé. Zapier couvre tout le reste avec plus de 1 000 applications. Le préremplissage depuis Google Sheets, Airtable, Notion, Excel et la plupart des CRM est aussi pris en charge.',
  },
  {
    header: 'Les questions de sondage générées par IA sont-elles fiables ?',
    body: 'Une étude de 2025 publiée dans BMC Medical Education a montré que 22 % des questions à meilleure réponse unique rédigées par IA étaient utilisables telles quelles, que 47 % demandaient de légères révisions et que 31 % devaient être entièrement retravaillées. Une autre étude de 2025, parue dans Current Psychology, a montré qu’environ deux tiers des items de sondage générés par IA avaient de bonnes propriétés psychométriques (saturations factorielles supérieures à 0,40), et qu’un tiers équivalait à des mesures reconnues rédigées par des humains. En résumé : l’IA vous donne vite un bon brouillon. L’éditeur en fait un sondage digne d’être diffusé.',
  },
  {
    header: 'Peut-on répondre à un sondage hors ligne ?',
    body: 'Oui. Avec le mode hors ligne de Formester, les répondants peuvent remplir un sondage sans connexion internet. Les réponses se synchronisent automatiquement quand l’appareil se reconnecte. C’est utile pour les études de terrain, les sondages en magasin, les salons et la collecte de données en zone rurale.',
  },
]

const cta = {
  title: [{ text: 'Prêt à créer le formulaire idéal ?' }],
  description:
    'Accédez à l’IA avancée, aux formulaires illimités et plus encore. Consultez les tarifs pour plus de détails.',
  // Without a link the button opens the French sign-up.
  buttons: [{ text: 'Commencer gratuitement' }],
}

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
        'créer un sondage, créer un sondage en ligne, sondage en ligne gratuit, sondage ia, générateur de sondage, créer un questionnaire, questions de sondage',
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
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
        { '@type': 'ListItem', position: 2, name: 'Créer un sondage', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Générateur de sondages IA de Formester',
      inLanguage: 'fr',
      description:
        'Générateur de sondages IA gratuit qui transforme un prompt, un brief en PDF ou une liste de questions en sondage prêt à l’emploi. Modifiez-le avant de le publier, diffusez-le dans plus de 180 langues et recueillez les réponses en ligne ou hors ligne.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/fr/tarifs/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingIncrement: 'P1M',
          },
        }),
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        ratingCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      inLanguage: 'fr',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-survey-generator.css"></style>
