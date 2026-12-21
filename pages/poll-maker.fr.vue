<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Créer un vote maintenant, sans inscription"
      placeholder="Décrivez le vote dont vous avez besoin…"
      badgeText="ESSAYEZ MAINTENANT, SANS INSCRIPTION."
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <ThreeColBenefits
      :description="c3_description"
      :title="c3_title"
      :itemList="c3_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-why-teams-pick" aria-labelledby="fmstr-cmp-why-teams-pick-title">
            <div class="fmstr-cmp-why-teams-pick__container">
              <div class="fmstr-cmp-why-teams-pick__header">
                <h2 id="fmstr-cmp-why-teams-pick-title" class="fmstr-cmp-why-teams-pick__title">
                  Pourquoi les équipes choisissent cet outil de vote plutôt que Google Forms.
                </h2>
                <p class="fmstr-cmp-why-teams-pick__intro">
                  Un vote doit faire trois choses : recueillir des réponses vite, les recueillir auprès des bonnes
                  personnes et les mettre là où vous pouvez agir. Voici ce que cela donne, dans l’ordre.
                </p>
              </div>

              <div class="fmstr-cmp-why-teams-pick__grid">
                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"></path>
                      <circle cx="12" cy="12" r="4"></circle>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">Un décompte en direct, mis à jour à chaque vote.</h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Regardez le graphique des résultats évoluer dans le tableau de bord à mesure que les gens répondent.
                    Sans actualiser, sans attendre. La même vue fonctionne sur l’écran d’une salle pendant un événement
                    en direct, sur le téléphone de l’organisateur après l’événement, et dans un rapport intégré que vous
                    envoyez à une partie prenante.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                      <polyline points="16 6 12 2 8 6"></polyline>
                      <line x1="12" y1="2" x2="12" y2="15"></line>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Six façons de partager, dont celle que votre public utilise.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Lien public, QR code, six modes d’intégration (en ligne, pop-up, barre latérale, onglet latéral,
                    popover, plein écran) et partages natifs vers un site web, l’e-mail, Shopify, WordPress, Webflow,
                    Canva et Wix. Choisissez celui qui correspond à la façon dont votre public ouvre déjà les liens.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Limitez les réponses, verrouillez par IP ou clôturez à une date limite.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Un vote gratuit sans contrôle finit par être pris d’assaut. Fixez un plafond strict de réponses,
                    limitez par IP ou par e-mail pour qu’une même personne ne vote pas deux fois, programmez l’ouverture
                    et la fermeture, ou protégez le lien par mot de passe. L’offre gratuite inclut les quatre.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      :description="c5_description"
      steps
      :title="c5_title"
      :itemList="c5_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-personas" aria-labelledby="fmstr-cmp-personas-title">
            <div class="fmstr-cmp-personas__container">
              <div class="fmstr-cmp-personas__header">
                <h2 id="fmstr-cmp-personas-title" class="fmstr-cmp-personas__title">
                  Conçu pour les votes que vous organisez vraiment.
                </h2>
                <p class="fmstr-cmp-personas__intro">
                  Un outil de vote gratuit n’est utile que s’il s’adapte à la façon dont votre équipe travaille déjà.
                  Six cas courants que nous observons, et les personnes qui les organisent.
                </p>
              </div>

              <div class="fmstr-cmp-personas__grid">
                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 11l18-5v12L3 14v-3z"></path>
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Les marketeurs qui lancent des sondages rapides.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Testez un slogan, un nom de fonctionnalité ou laquelle de trois accroches de page d’atterrissage
                    mettre en ligne. Une question, trois options, un lien dans un tweet ou un post LinkedIn, des
                    résultats en une heure.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Les organisateurs d’événements qui lancent des votes en direct.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Projetez un QR code à l’écran, laissez les participants voter depuis leur téléphone et affichez le
                    décompte en direct pendant que la diapositive se met à jour. Convient aux questions-réponses d’une
                    keynote, aux votes en atelier et aux avis de fin de session.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      ></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Les équipes Customer Success qui lancent des sondages NPS et CSAT.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Envoyez un lien en un clic après la clôture d’un ticket de support, après l’intégration d’un client
                    ou après un appel de renouvellement. La note arrive dans le tableau de bord, et une question de
                    suivi facultative ne s’affiche que si la note passe sous 7.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Les product managers qui lancent des votes sur les fonctionnalités.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Ajoutez un vote à un e-mail de notes de version ou à un forum de communauté. Cinq fonctionnalités
                    candidates, les votants les classent, et les résultats arrivent directement dans le document de
                    planification via Webhooks.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Les équipes de communication interne qui lancent des sondages flash.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Deux questions, anonymes, envoyées chaque vendredi. Intégrez-les à l’intranet de l’entreprise,
                    limitez l’accès par domaine d’e-mail et suivez les tendances semaine après semaine dans l’onglet des
                    statistiques.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Les enseignants qui lancent des votes en classe.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Une question par diapositive, à choix multiple ou à notation. Les élèves scannent un QR code projeté
                    au tableau, votent depuis n’importe quel appareil, et l’enseignant voit la répartition des réponses
                    en temps réel.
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
          <section class="fmstr-cmp-privacy" aria-labelledby="fmstr-cmp-privacy-heading">
            <div class="fmstr-cmp-privacy__container">
              <div class="fmstr-cmp-privacy__inner">
                <div class="fmstr-cmp-privacy__text">
                  <span class="fmstr-cmp-privacy__eyebrow">Vos données de vote vous appartiennent</span>
                  <h2 id="fmstr-cmp-privacy-heading" class="fmstr-cmp-privacy__heading">
                    Un vote qui reste un vote, et rien d’autre.
                  </h2>
                  <div class="fmstr-cmp-privacy__body">
                    <p>
                      Quand vous recueillez des votes, ils vous appartiennent. Nous n’utilisons pas les Données Client
                      pour entraîner des modèles d’IA, cibler des publicités, faire de l’analyse ou améliorer notre
                      produit. Cet engagement figure dans notre Data Processing Agreement (DPA), section 4.4, et il
                      couvre le générateur de questions IA comme il couvre les envois de formulaires.
                    </p>
                    <p>
                      Les votes sont chiffrés en transit avec TLS, les données de paiement (si vous faites payer l’accès
                      à un vote) sont chiffrées en AES-256 côté Stripe, et la base de données tourne sur Heroku avec
                      basculement entre serveur principal et serveur de secours et sauvegardes chiffrées conservées 90
                      jours. L’infrastructure est conforme au RGPD, au UK GDPR et au CCPA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy__card">
                  <span class="fmstr-cmp-privacy__pill">En langage simple</span>
                  <blockquote class="fmstr-cmp-privacy__quote">
                    « Formester n’utilisera pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de modèles d’IA/ML. Les sous-traitants ultérieurs opèrent dans les mêmes limites. »
                  </blockquote>
                  <hr class="fmstr-cmp-privacy__divider" />
                  <p class="fmstr-cmp-privacy__cite">
                    Data Processing Agreement (DPA) de Formester, section 4.4. Traduit de l’anglais.
                  </p>
                  <div class="fmstr-cmp-privacy__links">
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <div class="fmstr-cmp-comparison-table__header">
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Outil de vote gratuit ou outil de sondage payant.
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  La plupart des pages de « vote gratuit » dans les résultats de recherche sont soit des widgets sans
                  fonctionnalités, soit de vrais outils de sondage derrière un abonnement. Voici la comparaison honnête.
                </p>
              </div>

              <div class="fmstr-cmp-comparison-table__scroll">
                <table class="fmstr-cmp-comparison-table__table">
                  <thead>
                    <tr>
                      <th class="fmstr-cmp-comparison-table__row-label" scope="col">Ce dont vous avez besoin</th>
                      <th class="fmstr-cmp-comparison-table__th--us" scope="col">Outil de vote gratuit (Formester)</th>
                      <th scope="col">Outil limité à un widget</th>
                      <th scope="col">Outil de sondage payant, offre gratuite</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Créer un vote sans inscription pour l’essayer
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Oui, sur cette page
                      </td>
                      <td>Oui</td>
                      <td>Souvent non, inscription d’abord</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Réponses mensuelles gratuites</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Illimitées, toutes les offres
                      </td>
                      <td>100 à 200 en général</td>
                      <td>10 à 50 en général</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Générateur de questions IA dans l’offre gratuite
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Oui
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Non
                      </td>
                      <td>Rarement</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Intégrer le vote à votre site</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >6 modes (en ligne, pop-up, barre latérale, onglet latéral, popover, plein écran)
                      </td>
                      <td>1 mode</td>
                      <td>1 à 2 modes</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">QR code par vote (JPEG / SVG / PNG)</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Oui
                      </td>
                      <td>Parfois</td>
                      <td>Rarement en gratuit</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Plafond de réponses, limitation par IP, mot de passe
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Les trois en gratuit
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Non
                      </td>
                      <td>Souvent payant</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Résultats en direct visibles pendant le vote
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Oui
                      </td>
                      <td>Oui</td>
                      <td>Souvent non en gratuit</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        HubSpot / Sheets / Slack / Stripe / Webhooks en natif
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Oui, en gratuit
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Non
                      </td>
                      <td>Payant uniquement</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Accès par agent IA / serveur MCP</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Oui, offre Business et supérieures
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Non
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Non
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-real-polls" aria-labelledby="fmstr-cmp-real-polls-title">
            <div class="fmstr-cmp-real-polls__container">
              <div class="fmstr-cmp-real-polls__header">
                <h2 id="fmstr-cmp-real-polls-title" class="fmstr-cmp-real-polls__title">
                  Voyez-le en action sur trois votes réels.
                </h2>
                <p class="fmstr-cmp-real-polls__intro">
                  Trois équipes ont lancé un vote sur Formester le trimestre dernier. Voici ce qu’elles en ont tiré.
                </p>
              </div>

              <div class="fmstr-cmp-real-polls__grid">
                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Succès client</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">CSAT après renouvellement</h3>
                      <p class="fmstr-cmp-real-polls__meta"><b>Source :</b> Équipe Customer Success, SaaS B2B</p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Résultat :</b> 1 question, commentaire facultatif, anonyme
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">5 questions</span>
                        <span class="fmstr-cmp-real-polls__pill">45 s pour répondre</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Comment noteriez-vous l’appel de renouvellement ? (échelle de 1 à 5)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Aurions-nous dû faire quelque chose autrement ? (texte libre, facultatif)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Nous recommanderiez-vous à un confrère ? (oui / non / je ne sais pas)
                        </div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">2 autres questions conditionnelles</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/customer-satisfaction-survey-696/')"
                    >Utiliser ce modèle (en anglais) →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Événement en direct</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Sondage flash du public en direct</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Source :</b> Équipe marketing, organisateur de conférence virtuelle
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Résultat :</b> QR code projeté sur scène, décompte en direct affiché dans la salle
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">3 questions</span>
                        <span class="fmstr-cmp-real-polls__pill">30 s pour répondre</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Laquelle de ces fonctionnalités compte le plus pour vous ? (3 options, choix multiple)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Quelle est la probabilité que vous utilisiez ce que nous avons présenté aujourd’hui ? (échelle
                          de 1 à 10)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Souhaitez-vous l’enregistrement ? (oui / non, recueille l’e-mail)
                        </div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Graphique en temps réel à l’écran</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/event-feedback-survey-698/')"
                    >Utiliser ce modèle (en anglais) →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Communication interne</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Sondage flash du vendredi</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Source :</b> Équipe de communication interne, organisation d’ingénierie de 80 personnes
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Résultat :</b> Intégré à l’intranet, limité aux e-mails de l’entreprise
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">2 questions</span>
                        <span class="fmstr-cmp-real-polls__pill">20 s pour répondre</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Comment s’est passée votre semaine ? (bien / neutre / difficile, anonyme)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Quelque chose vous bloque-t-il ? (texte libre, facultatif)
                        </div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Courbe de tendance sur 12 semaines</div>
                  </article>
                  <a
                    class="fmstr-cmp-real-polls__cta"
                    :href="lp('/templates/employee-engagement-survey-template-17645/')"
                    >Utiliser ce modèle (en anglais) →</a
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
          <section class="fmstr-cmp-poll-attributes" aria-labelledby="fmstr-cmp-poll-attributes-title">
            <div class="fmstr-cmp-poll-attributes__container">
              <div class="fmstr-cmp-poll-attributes__header">
                <h2 id="fmstr-cmp-poll-attributes-title" class="fmstr-cmp-poll-attributes__title">
                  Ce que cet outil de vote accepte, ce qu’il produit et où vous pouvez le diffuser.
                </h2>
                <p class="fmstr-cmp-poll-attributes__intro">
                  Une référence à parcourir d’un coup d’œil. Consultez-la avant de vous engager sur une offre gratuite
                  que vous finirez par dépasser.
                </p>
              </div>

              <dl class="fmstr-cmp-poll-attributes__list">
                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M14 3v5h5M21 8v13H3V3h11l7 5z"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Entrées</strong>
                      <span>Ce que vous pouvez fournir</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Un prompt texte pour l’IA, une liste de questions que vous avez écrites et collées, un PDF
                      (jusqu’à 100 Mo en gratuit) ou un modèle de départ de la bibliothèque.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Prompt</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Liste collée</span>
                      <span class="fmstr-cmp-poll-attributes__chip">PDF</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Modèle</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9 12l2 2 4-4"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Types de questions</strong>
                      <span>Ce que le vote peut demander</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Choix unique, choix multiple, liste déroulante, vrai/faux (fourni sous forme de choix unique),
                      notation (de 1 à 5 / de 1 à 10), classement, texte libre. Le choix d’images et la grille
                      matricielle existent comme champs manuels (l’IA ne les génère pas automatiquement).
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Unique</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Multiple</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Liste</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Notation</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Classement</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Texte libre</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Partage</strong>
                      <span>Comment le partager</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Lien public, QR code (JPEG / SVG / PNG), six modes d’intégration (en ligne, pop-up, barre
                      latérale, onglet latéral, popover, plein écran) et partages natifs vers un site web, l’e-mail,
                      Shopify, WordPress, Webflow, Canva et Wix.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Lien</span>
                      <span class="fmstr-cmp-poll-attributes__chip">QR</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Intégration x 6</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Natif x 7</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Intégrations</strong>
                      <span>Ce que vous pouvez connecter</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit,
                      Webhooks (3 événements), GA4 et GTM en natif. Plus Zapier pour plus de 1 000 autres applications.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">HubSpot</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Sheets</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Slack</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Stripe</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Webhooks</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Zapier</span>
                    </div>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-agents-api" aria-labelledby="fmstr-cmp-agents-api-title">
            <div class="fmstr-cmp-agents-api__container">
              <div class="fmstr-cmp-agents-api__header">
                <span class="fmstr-cmp-agents-api__eyebrow">Agents + API</span>
                <h2 id="fmstr-cmp-agents-api-title" class="fmstr-cmp-agents-api__title">
                  Les données de vos votes, prêtes pour l’IA que vous utilisez déjà.
                </h2>
                <p class="fmstr-cmp-agents-api__intro">
                  La plupart des outils de vote s’arrêtent au tableau de bord. Formester propose un serveur MCP et une
                  API REST publique pour que l’agent en qui vous avez déjà confiance puisse lire les réponses, créer de
                  nouveaux tickets ou envoyer les résultats vers le reste de vos outils.
                </p>
              </div>

              <div class="fmstr-cmp-agents-api__grid">
                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge">Serveur MCP</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Connectez Claude ou ChatGPT aux données de vos votes.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Claude</span>
                    <span class="fmstr-cmp-agents-api__chip">ChatGPT</span>
                    <span class="fmstr-cmp-agents-api__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Donnez à l’agent un jeton avec les bonnes portées. Demandez-lui de résumer le sondage flash de la
                    semaine dernière, de repérer les commentaires qui mentionnent le « burn-out » ou de comparer les
                    scores CSAT de deux segments. L’agent lit via les mêmes portées que l’API, donc ce qu’il voit est ce
                    que vous avez autorisé.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lire la documentation MCP (en anglais) →</a
                  >
                </article>

                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge fmstr-cmp-agents-api__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Envoyez et récupérez les réponses de vos votes par programmation.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-agents-api__chip">Portée au niveau de l’organisation</span>
                    <span class="fmstr-cmp-agents-api__chip">Offre Business et supérieures</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Récupérez les réponses, envoyez des URL de vote préremplies, déclenchez des webhooks à chaque envoi.
                    Les jetons se créent en libre-service sur app.formester.com/api. La v1 (au niveau du formulaire) est
                    obsolète ; la v2 (au niveau de l’organisation) est la voie à suivre.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-api.html"
                    >Lire la documentation de l’API (en anglais) →</a
                  >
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
              <div class="fmstr-cmp-templates-grid__header">
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Plus de 100 modèles prêts pour le vote. Choisissez-en un, diffusez en deux minutes.
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Six des modèles de vote les plus utilisés de la bibliothèque Formester. CSAT, NPS, engagement, avis
                  sur un événement, notoriété de marque : tous s’ouvrent dans l’éditeur avec la logique des questions
                  déjà en place. Les modèles sont en anglais.
                </p>
              </div>

              <div class="fmstr-cmp-templates-grid__grid">
                <a :href="lp('/templates/customer-satisfaction-survey-696/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      ></polygon>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Sondage de satisfaction client (CSAT)</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">CSAT en une question, avec suivi facultatif.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/customer-feedback-survey-17647/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Sondage d’avis clients</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Cinq questions après achat, avec suivi conditionnel.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/employee-engagement-survey-template-17645/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Sondage d’engagement des salariés</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Anonyme, dix questions, rythme hebdomadaire.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/event-feedback-survey-698/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Sondage d’avis sur un événement</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Trois questions, partageable par QR code sur scène.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/conference-feedback-survey-27598/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 3h18v4H3zM3 11h12v4H3zM3 19h18v2H3z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Sondage d’avis sur une conférence</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Classement de plusieurs sessions avec texte libre.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/brand-awareness-survey-template-1659/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path
                        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                      ></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Sondage de notoriété de marque</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Notoriété, mémorisation, recommandation.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>
              </div>

              <div class="fmstr-cmp-templates-grid__footer">
                <a class="fmstr-cmp-templates-grid__footer-link" :href="lp('/templates/categories/survey-forms/')"
                  >Parcourir plus de 100 modèles de vote (en anglais) →</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Découvrez ce que nos clients disent de leur expérience avec nous !"
      version="home"
      note="Les témoignages ont été traduits de l’anglais."
      :heading="c14_heading"
      :testimonials="c14_testimonials"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="c15_ctaValue" class="page-component-item" />

    <FaqSection :title="c16_title" :faqList="c16_faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-title">
            <div class="fmstr-cmp-more-ai-tools__container">
              <div class="fmstr-cmp-more-ai-tools__header">
                <h2 id="fmstr-cmp-more-ai-tools-title" class="fmstr-cmp-more-ai-tools__title">
                  Plus d’outils IA de Formester.
                </h2>
              </div>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-form-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                      <path d="M9 9h6M9 13h6M9 17h3"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Générateur de formulaire IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Créez n’importe quel formulaire web à partir d’un prompt, d’un PDF ou d’un modèle.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Ouvrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-survey-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                      <path d="M8 21h8M12 17v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Générateur de sondage IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Générez des sondages complets avec logique conditionnelle.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Ouvrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-quiz-maker/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Créateur de quiz IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Notez les quiz automatiquement avec des seuils de réussite.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Ouvrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/build-conditional-logic-forms-with-ai/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="6" cy="6" r="3"></circle>
                      <circle cx="18" cy="6" r="3"></circle>
                      <circle cx="12" cy="18" r="3"></circle>
                      <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">IA de logique conditionnelle</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Une logique de branchement décrite en langage naturel.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Ouvrir (en anglais) →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.fr'
import { personalMonthly } from '@/constants/plan.fr'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Créez un vote en ligne en moins d’une minute : tapez votre question, ajoutez vos réponses, publiez. Votes et réponses illimités avec l’offre gratuite, sans plafond à dépasser. Résultats en direct, partage par QR code et six modes d’intégration, tout est inclus dans l’offre gratuite.'
const c0_title = [
  {
    id: 4944,
    text: 'Créez un ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  {
    id: 4946,
    text: 'vote en ligne',
    highlight: true,
    color: '#000000',
    bold: false,
  },
  {
    id: 4947,
    text: ' gratuit, en quelques secondes.',
    highlight: false,
    color: '#000000',
    bold: false,
  },
]
const c0_suggestions = [
  {
    id: 44,
    text: 'Créez un vote d’une question avec 3 options pour tester un slogan avant de le publier dans un tweet.',
    label: 'Vote sur un slogan',
  },
  {
    id: 43,
    text: 'Créez un vote en direct pour les questions-réponses d’une keynote, avec un QR code et des résultats en temps réel.',
    label: 'Vote en direct',
  },
  {
    id: 45,
    text: 'Créez un vote sur 5 fonctionnalités candidates, avec un vote par classement.',
    label: 'Vote de fonctionnalités',
  },
]
const c0_footerItems = [
  {
    id: 2669,
    text: '✓ Réponses illimitées, gratuit',
  },
  {
    id: 2670,
    text: '✓ Résultats en direct',
  },
  {
    id: 2671,
    text: '✓ Six modes d’intégration + QR code',
  },
  {
    id: 2672,
    text: `✓ Plus de ${TEAM_COUNT} équipes utilisent Formester`,
  },
]
const c1_title = []
const c1_logos = [
  {
    id: 4097,
    imageAlt: 'Tedx Paris Organizer',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_3c0e17bf72.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4098,
    imageAlt: 'Vue Jobs',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vue_jobs_9705e4cfbe.svg',
    width: 110,
    height: null,
    image: null,
  },
  {
    id: 4099,
    imageAlt: 'Mayple',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/mayple_67fe487816.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4101,
    imageAlt: 'Equipal',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/equipment_connect_b753319419.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4100,
    imageAlt: 'Vue Conference Toronto',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_black_43e8b6a164.png',
    width: null,
    height: null,
    image: null,
  },
]
const c2_title = [
  {
    id: 4945,
    text: `Plus de ${USER_COUNT} entreprises dans le monde font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_description =
  'Créez et gérez des votes en ligne attrayants grâce à des fonctions d’IA puissantes, une personnalisation simple et des statistiques détaillées. Le créateur de votes IA gratuit de Formester vous aide à concevoir, partager et suivre vos votes sans effort, pour plus d’engagement et de meilleures décisions.'
const c3_title = [
  {
    id: 4949,
    text: 'Les avantages de notre outil de vote en ligne gratuit avec IA',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c3_itemList = [
  {
    id: 2500,
    title: 'Création de votes assistée par l’IA',
    description:
      'Générez instantanément des questions de vote pertinentes avec notre générateur de votes IA. Gagnez du temps et créez des votes en ligne adaptés sans partir de zéro.',
    description_markdown:
      'Laissez l’IA rédiger vos questions de vote en un instant. Gagnez du temps et créez des votes pertinents sans partir de zéro.',
    icon: null,
    cardImage: {
      id: 4107,
      imageAlt: 'icône étoile',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2318,
        name: 'rocket icon.svg',
        alternativeText: 'icône fusée',
        caption: 'icône fusée',
        width: 68,
        height: 68,
        formats: null,
        hash: 'Rocket_3a244016f9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.26,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Rocket_3a244016f9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:38.688Z',
        updatedAt: '2025-02-28T02:41:08.277Z',
      },
    },
  },
  {
    id: 2511,
    title: 'Personnalisation à vos couleurs',
    description:
      'Personnalisez vos votes en ligne avec votre logo, vos couleurs et vos styles pour garder une apparence cohérente et professionnelle.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4109,
      imageAlt: 'icône étoile',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2333,
        name: 'form icon.svg',
        alternativeText: 'icône de formulaire',
        caption: 'icône de formulaire',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_756dc56363',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_756dc56363.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:59:30.068Z',
        updatedAt: '2025-01-20T09:59:11.286Z',
      },
    },
  },
  {
    id: 2506,
    title: 'Fonctions avancées',
    description:
      'Créez des votes plus malins avec des branchements conditionnels, des limites de réponses et un contrôle complet des paramètres.\n',
    description_markdown:
      'Utilisez le branchement des questions par logique, les limites de réponses et le contrôle du formulaire pour créer des votes plus malins.\n\n',
    icon: null,
    cardImage: {
      id: 4108,
      imageAlt: 'icône de workflow',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2329,
        name: 'lightning icon.svg',
        alternativeText: 'icône éclair',
        caption: 'icône éclair',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_1_b405fd6170',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.01,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_1_b405fd6170.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:58:22.595Z',
        updatedAt: '2025-01-20T09:58:53.385Z',
      },
    },
  },
  {
    id: 2509,
    title: 'Partage facile',
    description:
      'Partagez votre vote en ligne gratuit par lien, sur les réseaux sociaux, par code d’intégration ou par QR code pour toucher plus de participants rapidement.\n',
    description_markdown:
      'Partagez vos votes générés par IA par lien, sur les réseaux sociaux, par intégration ou par QR code pour obtenir des réponses plus vite.\n\n',
    icon: null,
    cardImage: {
      id: 4113,
      imageAlt: 'icône de partage',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2316,
        name: 'share icon.svg',
        alternativeText: 'icône de partage',
        caption: 'icône de partage',
        width: 68,
        height: 68,
        formats: null,
        hash: 'share_d2999e5244',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.17,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/share_d2999e5244.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:25.463Z',
        updatedAt: '2025-02-28T02:40:50.459Z',
      },
    },
  },
  {
    id: 2503,
    title: 'Travail en équipe',
    description:
      'Invitez votre équipe à créer, modifier et gérer les votes ensemble. Idéal pour les entreprises, les agences et les équipes marketing.\n',
    description_markdown:
      'Invitez d’autres personnes à créer, modifier et relire les votes avec vous. Parfait pour les équipes et les agences.\n\n',
    icon: null,
    cardImage: {
      id: 4110,
      imageAlt: 'icône utilisateur',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2315,
        name: 'users.svg',
        alternativeText: 'icône de validation',
        caption: 'icône de validation',
        width: 68,
        height: 68,
        formats: null,
        hash: 'users_5ce268193d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.13,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/users_5ce268193d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:18.034Z',
        updatedAt: '2024-12-11T03:15:19.241Z',
      },
    },
  },
  {
    id: 2504,
    title: 'Statistiques de vote détaillées',
    description:
      'Suivez les réponses, les taux de complétion et les abandons pour améliorer vos résultats et créer de meilleurs votes au fil du temps.\n',
    description_markdown:
      'Suivez les taux de réponse, les abandons et les données de complétion pour améliorer vos prochains votes.',
    icon: null,
    cardImage: {
      id: 4111,
      imageAlt: 'icône de statistiques',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2312,
        name: 'workflow icon.svg',
        alternativeText: 'icône de workflow',
        caption: 'icône de workflow',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_2_1d92a30aa9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.64,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_2_1d92a30aa9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:35:14.433Z',
        updatedAt: '2025-03-04T03:25:35.730Z',
      },
    },
  },
]
const c5_description =
  'Créez et lancez un vote en ligne professionnel en quelques minutes avec le créateur de votes IA de Formester. Partez de l’IA ou d’un modèle, personnalisez le design de votre vote et commencez à recueillir des réponses, sans écrire une ligne de code.'
const c5_title = [
  {
    id: 4950,
    text: 'Comment créer un vote en ligne avec Formester en quatre étapes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c5_itemList = [
  {
    id: 2507,
    title: 'Tapez votre question ou collez votre sujet',
    description:
      'Utilisez le créateur en ligne ci-dessus, saisissez un prompt dans le générateur IA ou partez d’un modèle de vote (CSAT, NPS, avis sur un événement, sondage flash d’équipe, notoriété de marque). L’IA propose des options de réponse que vous pouvez modifier, réordonner ou remplacer.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4114,
      imageAlt: 'Ouvrir l’onglet « Créer avec l’IA »',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2010,
        name: 'a screenshot of creating a form in formester.svg',
        alternativeText: 'Capture d’écran de la création d’un formulaire dans Formester',
        caption: 'Capture d’écran de la création d’un formulaire dans Formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_406e118d52',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 61.51,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_406e118d52.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:20.713Z',
        updatedAt: '2024-09-06T10:56:44.322Z',
      },
    },
  },
  {
    id: 2505,
    title: 'Fixez les règles',
    description:
      'Choisissez le type de question, décidez si les réponses sont anonymes, plafonnez le nombre de réponses, fixez une date de clôture et choisissez d’afficher ou non les résultats en direct aux votants. Rien de tout cela ne demande une offre payante.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 4112,
      imageAlt: 'Décrire votre formulaire',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2055,
        name: 'Component 926 (1).svg',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_926_1_d3d6c9d4a9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 134.64,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_1_d3d6c9d4a9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-09T01:20:09.980Z',
        updatedAt: '2024-09-09T01:20:09.980Z',
      },
    },
  },
  {
    id: 2508,
    title: 'Publiez et partagez par lien, QR code ou intégration',
    description:
      'Copiez le lien public, téléchargez un QR code en JPEG, SVG ou PNG, ou récupérez l’un des six codes d’intégration à placer sur votre site, dans votre présentation, dans un article de votre centre d’aide ou dans votre e-mail.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4115,
      imageAlt: 'Personnaliser votre formulaire',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2335,
        name: 'Component 931.png',
        alternativeText: 'Capture d’écran de l’interface de publication de Formester',
        caption: 'Capture d’écran de l’interface de publication de Formester',
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_931_6d1d4e253f.png',
            hash: 'small_Component_931_6d1d4e253f',
            mime: 'image/png',
            name: 'small_Component 931.png',
            path: null,
            size: 45.05,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_931_6d1d4e253f.png',
            hash: 'thumbnail_Component_931_6d1d4e253f',
            mime: 'image/png',
            name: 'thumbnail_Component 931.png',
            path: null,
            size: 12.17,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_931_6d1d4e253f',
        ext: '.png',
        mime: 'image/png',
        size: 13.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_931_6d1d4e253f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:02:06.083Z',
        updatedAt: '2024-12-11T03:44:03.282Z',
      },
    },
  },
  {
    id: 2510,
    title: 'Analysez les résultats et agissez',
    description:
      'Ouvrez le tableau de bord, suivez en temps réel le nombre de réponses et un graphique par option, filtrez par date ou par source de trafic, marquez les spams, exportez en CSV ou envoyez les résultats vers HubSpot, Google Sheets, Slack ou votre CRM via Webhooks.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4116,
      imageAlt: 'Partager et recueillir les réponses',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2341,
        name: 'Component 926.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Component_926_628193a9ba.png',
            hash: 'large_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'large_Component 926.png',
            path: null,
            size: 102.67,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_926_628193a9ba.png',
            hash: 'small_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'small_Component 926.png',
            path: null,
            size: 38.5,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Component_926_628193a9ba.png',
            hash: 'medium_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'medium_Component 926.png',
            path: null,
            size: 68.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_926_628193a9ba.png',
            hash: 'thumbnail_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'thumbnail_Component 926.png',
            path: null,
            size: 11.63,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_926_628193a9ba',
        ext: '.png',
        mime: 'image/png',
        size: 22.19,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_628193a9ba.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:04:10.169Z',
        updatedAt: '2024-11-05T19:04:10.169Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 4948,
    text: 'Créez des votes avancés',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c9_itemList = [
  {
    id: 2499,
    title: 'Branchement des questions',
    description:
      'Utilisez la logique conditionnelle pour guider les participants selon leurs réponses. Créez des parcours de vote personnalisés, affichez les questions pertinentes et recueillez des informations plus utiles avec des votes en ligne plus intelligents.',
    description_markdown: `Utilisez la **[logique conditionnelle](${lp('/features/conditional-logic/')})** pour guider les participants selon leurs réponses. Créez des parcours de vote personnalisés, affichez les questions pertinentes et recueillez des informations plus utiles avec des votes en ligne plus intelligents.`,
    icon: null,
    cardImage: {
      id: 4103,
      imageAlt: 'Interface de logique conditionnelle de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2336,
        name: 'Component 942.png',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_942_1cfab7e277.png',
            hash: 'small_Component_942_1cfab7e277',
            mime: 'image/png',
            name: 'small_Component 942.png',
            path: null,
            size: 32.92,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_942_1cfab7e277.png',
            hash: 'thumbnail_Component_942_1cfab7e277',
            mime: 'image/png',
            name: 'thumbnail_Component 942.png',
            path: null,
            size: 9.36,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_942_1cfab7e277',
        ext: '.png',
        mime: 'image/png',
        size: 11.22,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_942_1cfab7e277.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:02:15.599Z',
        updatedAt: '2024-11-05T19:02:15.599Z',
      },
    },
  },
  {
    id: 2498,
    title: 'Récupération des envois partiels',
    description:
      'Avec l’envoi partiel activé, vous voyez les réponses des participants même s’ils ne terminent pas le vote. Vous ne perdez donc pas les données de ceux qui partent en cours de route. Vous obtenez une image plus complète de ce que pensent les gens, sans passer à côté de réponses.',
    description_markdown: `Avec l’**[envoi partiel](${lp('/features/partial-submissions/')})** activé, vous voyez les réponses des participants même s’ils ne terminent pas le vote. Vous ne perdez donc pas les données de ceux qui partent en cours de route. Vous obtenez une image plus complète de ce que pensent les gens, sans passer à côté de réponses.`,
    icon: null,
    cardImage: {
      id: 4102,
      imageAlt: 'Interface des envois partiels de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1998,
        name: "a screenshot of formester's partial submission.svg",
        alternativeText: 'Capture d’écran de l’envoi partiel dans Formester',
        caption: 'Capture d’écran de l’envoi partiel dans Formester',
        width: 682,
        height: 522,
        formats: null,
        hash: 'Component_926_734dda95ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 170.65,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_734dda95ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:47:36.803Z',
        updatedAt: '2024-09-06T10:48:14.042Z',
      },
    },
  },
  {
    id: 2502,
    title: 'Réponse automatique par e-mail',
    description:
      'Envoyez des e-mails automatiques après chaque envoi de vote. Remerciez les participants ou partagez des informations complémentaires. C’est un moyen simple de garder le contact et d’améliorer l’engagement de votre public.',
    description_markdown: `Envoyez des e-mails automatiques après chaque envoi de vote avec la **[réponse automatique par e-mail](${lp('/features/autoresponder-email/')})**. Remerciez les participants ou partagez des informations complémentaires. C’est un moyen simple de garder le contact et d’améliorer l’engagement de votre public.`,
    icon: null,
    cardImage: {
      id: 4104,
      imageAlt: 'Interface de réponse automatique par e-mail de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2381,
        name: "a screenshot of formester's email autoresponder ui.svg",
        alternativeText: 'Capture d’écran de la réponse automatique par e-mail de Formester',
        caption: 'Capture d’écran de la réponse automatique par e-mail de Formester',
        width: 682,
        height: 522,
        formats: null,
        hash: 'a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 209.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-11T03:27:24.204Z',
        updatedAt: '2024-11-11T04:25:47.541Z',
      },
    },
  },
  {
    id: 2501,
    title: 'Limiteur de formulaire',
    description:
      'Plafonnez le nombre de réponses, fixez une date de clôture ferme, limitez par IP ou par e-mail pour qu’un votant ne vote pas deux fois. Utile pour les votes limités dans le temps (un vote de marque de 24 heures), limités en nombre (les 200 premiers votes participent au tirage au sort) et soumis à une exigence d’intégrité (un vote par personne).',
    description_markdown: `Fixez des limites de temps et de réponses avec le **[limiteur de formulaire](${lp('/features/form-limiter/')})** sur vos votes en ligne. C’est utile pour les votes urgents ou exclusifs. Définissez un plafond de réponses pour garder le contrôle et ne recueillir que les données dont vous avez besoin.`,
    icon: null,
    cardImage: {
      id: 4105,
      imageAlt: 'Interface du limiteur de formulaire de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2022,
        name: 'a screenshot of setting form response limits in formester.svg',
        alternativeText: 'Capture d’écran du réglage des limites de réponses dans Formester',
        caption: 'Capture d’écran du réglage des limites de réponses dans Formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_926_1_2340a59b8c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 159.72,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_1_2340a59b8c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T11:00:40.675Z',
        updatedAt: '2024-09-06T11:02:38.112Z',
      },
    },
  },
  {
    id: 2497,
    title: 'Génération de QR code',
    description:
      'Téléchargez un QR code en JPEG, SVG ou PNG, recolorez-le aux couleurs de votre marque et placez-le sur une diapositive, un flyer imprimé ou un encart d’emballage. La même URL de vote sert tous les QR codes, donc l’onglet des statistiques sait quelle version a généré les votes.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4106,
      imageAlt: 'Interface du générateur de QR code de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2013,
        name: 'a screenshot of sharing a custom qr code in formester.svg',
        alternativeText: 'Capture d’écran du partage d’un QR code personnalisé dans Formester',
        caption: 'Capture d’écran du partage d’un QR code personnalisé dans Formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_3_35ae251d81',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 110.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_3_35ae251d81.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:21.303Z',
        updatedAt: '2024-09-06T10:58:02.629Z',
      },
    },
  },
]
const c14_heading = [
  {
    id: 4951,
    text: 'Ce que disent les clients de Formester',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c14_testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'J’apprécie vraiment Formester. C’est clair et direct, et ça fait très bien ce que c’est censé faire.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels différents et beaucoup étaient difficiles à utiliser et longs à prendre en main. Mais Formester était super facile à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
]
const c15_ctaValue = {
  id: 67,
  description:
    'Accédez à l’IA avancée, à des formulaires illimités et plus encore. Consultez les tarifs pour en savoir plus.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Prêt à créer votre formulaire idéal ?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      text: 'Commencer gratuitement',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c16_title = [
  {
    id: 4952,
    text: 'Questions fréquentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c16_faqList = [
  {
    id: 2519,
    header: 'L’outil de vote gratuit est-il vraiment gratuit ?',
    body: `Oui. L’offre gratuite inclut des formulaires illimités (votes compris) avec des réponses illimitées, tous les types de champs, le générateur de questions IA et le tableau de bord de résultats en direct. La marque Formester apparaît sur les votes gratuits ; le retrait de la marque commence avec l’offre Personal (${personalMonthly.price}/mois).`,
    body_markdown: null,
    list: [],
  },
  {
    id: 2518,
    header: 'Puis-je créer un vote sans m’inscrire ?',
    body: 'Vous pouvez créer et prévisualiser un vote directement sur cette page, sans compte. Pour le publier (afin que d’autres puissent voter), il faut un compte gratuit, afin que nous puissions rattacher les réponses à votre tableau de bord. L’inscription prend environ 20 secondes et ne demande jamais de carte bancaire.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2523,
    header: 'Y a-t-il une limite de réponses dans l’offre gratuite ?',
    body: 'Non. L’offre gratuite inclut des réponses illimitées pour l’ensemble de vos votes et formulaires, sans plafond par vote.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2517,
    header: 'Comment partager un vote une fois créé ?',
    body: 'Six façons. Un lien public, un QR code téléchargeable (JPEG, SVG ou PNG), six modes d’intégration (en ligne, pop-up, barre latérale, onglet latéral, popover, plein écran) et des partages natifs vers un site web, l’e-mail, Shopify, WordPress, Webflow, Canva et Wix.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2520,
    header: 'Quels types de questions l’IA génère-t-elle ?',
    body: 'Choix unique, choix multiple, liste déroulante, vrai/faux (fourni sous forme de choix unique avec les options Vrai et Faux), notation (1-5 ou 1-10), classement et texte libre. Le choix d’images et la grille matricielle existent comme champs manuels que vous ajoutez vous-même.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2524,
    header: 'Puis-je organiser un vote anonyme ?',
    body: 'Oui. Le mode anonyme se règle d’un seul interrupteur. Aucune IP, aucun e-mail, aucun identifiant n’est enregistré avec la réponse. Vous pouvez aussi organiser le vote de façon non anonyme et exiger un champ e-mail si vous voulez faire un suivi.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2521,
    header: 'Puis-je afficher les résultats en direct aux votants pendant le vote ?',
    body: 'Oui. L’option de résultats en direct affiche le décompte en cours à chaque votant juste après son vote. De votre côté, le tableau de bord se met à jour en temps réel, sans actualiser.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2522,
    header: 'Le vote convient-il aux votes en direct du public lors d’événements ?',
    body: 'Il convient aux votes asynchrones du public (vous publiez un QR code, les participants votent, les résultats arrivent dans le tableau de bord). Ce n’est pas un outil de vote en présentation en direct comme Slido. Si vous avez besoin que les résultats déclenchent une transition de diapositive pendant une intervention en direct, Slido et Mentimeter sont les bons outils ; si vous voulez un vote rapide dont l’organisateur lit les résultats sur son téléphone, Formester convient.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2526,
    header: 'Puis-je connecter les résultats à HubSpot, Slack ou Google Sheets ?',
    body: 'Oui. Intégrations natives pour HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, Webhooks (trois événements), GA4 et Google Tag Manager. Plus Zapier pour plus de 1 000 autres applications. Les webhooks se déclenchent à chaque nouveau vote.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2525,
    header: 'Quelles langues l’outil de vote prend-il en charge ?',
    body: 'La traduction par IA couvre plus de 180 langues. La traduction manuelle est possible champ par champ si vous voulez un texte au mot près. Un même vote, plusieurs variantes linguistiques, un seul tableau de bord.',
    body_markdown: null,
    list: [],
  },
]

const PAGE_URL = 'https://formester.com/fr/vote-en-ligne/'
const TITLE = 'Vote en ligne gratuit : créez un vote en 30 secondes'
const DESCRIPTION =
  'Créez un vote en ligne gratuit pour un événement, un avis client ou un sondage d’équipe. Prêt en 30 secondes, partagé par lien, QR code ou intégration.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

// The structured-data questions, as in the English page.
const jsonldFaq = [
  {
    name: 'Quel est le meilleur outil de vote en ligne gratuit ?',
    text: 'Formester est un outil de vote en ligne gratuit qui vous permet de créer et de partager des votes sans écrire de code. Vous pouvez utiliser l’IA pour générer les questions, personnaliser le design de votre vote et recueillir les réponses dans un seul tableau de bord.',
  },
  {
    name: 'Comment créer un vote avec un créateur de votes IA ?',
    text: 'Connectez-vous à Formester, choisissez le générateur de votes IA ou un modèle prêt à l’emploi, indiquez votre sujet, et l’outil crée les questions instantanément. Personnalisez le vote, puis publiez-le pour commencer à recueillir des réponses.',
  },
  {
    name: 'Formester est-il un outil de vote en ligne gratuit ?',
    text: 'Oui. Formester propose un outil de vote gratuit qui permet de créer, partager et recueillir des réponses. Les fonctions avancées comme les statistiques, la personnalisation de la marque et les intégrations sont disponibles dans les offres premium.',
  },
  {
    name: 'Puis-je partager mon vote en ligne partout ?',
    text: 'Oui. Une fois votre vote créé, vous pouvez le partager par lien, l’intégrer à votre site, le publier sur les réseaux sociaux ou générer un QR code pour recueillir des réponses depuis n’importe quel appareil.',
  },
  {
    name: 'Puis-je personnaliser le design et la marque de mon vote ?',
    text: 'Oui. Vous pouvez personnaliser les couleurs, les polices, le logo, la mise en page et le style des questions pour les adapter à votre marque et créer des votes en ligne à l’aspect professionnel.',
  },
  {
    name: 'Le créateur de votes IA fournit-il des statistiques et des résultats ?',
    text: 'Oui. Formester fournit des statistiques de vote détaillées, dont le nombre de réponses, le taux de complétion et des informations sur les participants, pour comprendre les résultats et améliorer vos prochains votes.',
  },
  {
    name: 'Puis-je limiter les réponses de mon vote en ligne ?',
    text: 'Oui. Vous pouvez fixer des limites de réponses, des échéances et des contrôles d’accès pour gérer le nombre de personnes qui peuvent répondre à votre vote et la date de sa clôture.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-13T04:48:34.271Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'vote en ligne gratuit, créer un vote, créer un vote en ligne, sondage rapide, sondage express, créateur de vote, vote en ligne ia',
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
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_',
        ],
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
            addressCountry: 'USA',
          },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'support@formester.com',
          contactType: 'customer support',
          url: 'https://formester.com/contact',
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Créateur de votes IA Formester',
        inLanguage: 'fr',
        description:
          'Formester est un créateur de votes IA gratuit et un outil de vote en ligne qui vous permet de créer, personnaliser et partager des votes sans écrire de code. Générez des questions avec l’IA, recueillez des réponses et analysez les résultats dans un seul tableau de bord.',
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@type': 'Product',
        '@id': `${PAGE_URL}#product`,
        url: PAGE_URL,
        name: 'Créateur de votes Formester',
        brand: { '@type': 'Brand', name: 'Formester' },
        description:
          'Créez des votes en ligne gratuits avec l’IA grâce à Formester. Créez des votes attrayants, personnalisez le design, partagez-les partout et analysez les réponses avec des statistiques de vote avancées.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingValue: '4.7',
          reviewCount: '33',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        inLanguage: 'fr',
        mainEntity: jsonldFaq.map(({ name, text }) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Le meilleur créateur de votes IA gratuit pour des votes en ligne',
        inLanguage: 'fr',
        about: { '@id': `${PAGE_URL}#software` },
        isPartOf: { '@id': 'https://formester.com/#organization' },
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
