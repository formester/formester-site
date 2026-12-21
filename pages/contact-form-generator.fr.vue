<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-hero">
          <div class="fmstr-cmp-cfg-hero__container">
            <span class="fmstr-cmp-cfg-hero__badge">Gratuit pour toujours. Sans carte bancaire</span>
            <h1 class="fmstr-cmp-cfg-hero__h1">
              Le <span class="fmstr-cmp-cfg-hero__h1-accent">générateur de formulaire de contact</span> gratuit, prêt en
              deux minutes
            </h1>
            <p class="fmstr-cmp-cfg-hero__sub">
              Créez un formulaire de contact, copiez une ligne de code d’intégration et collez-la sur n’importe quel
              site. Réponses illimitées avec l’offre gratuite. Protection anti-spam, réponse automatique et routage des
              e-mails inclus.
            </p>
            <div class="fmstr-cmp-cfg-hero__ctas">
              <a class="fmstr-cmp-cfg-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=fr"
                >Commencer gratuitement
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-hero__cta-secondary" href="#3-ways">Voir comment ça marche</a>
            </div>
            <div class="fmstr-cmp-cfg-hero__footer">
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Utilisé par plus de {{ TEAM_COUNT }} équipes</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Réponses illimitées en version gratuite</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Prêt en 2 minutes</span
              >
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals
      label="Adopté par de grandes organisations"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cfg-3ways" aria-labelledby="fmstr-cmp-cfg-3ways-h2">
            <div class="fmstr-cmp-cfg-3ways__container">
              <div class="fmstr-cmp-cfg-3ways__header">
                <div class="fmstr-cmp-cfg-3ways__eyebrow">Comment ça marche</div>
                <h2 class="fmstr-cmp-cfg-3ways__h2" id="fmstr-cmp-cfg-3ways-h2">
                  Trois façons de créer votre formulaire de contact
                </h2>
                <p class="fmstr-cmp-cfg-3ways__sub">
                  Choisissez le point de départ qui correspond à votre façon de travailler. Chaque voie aboutit à un
                  formulaire que vous pouvez intégrer sur n’importe quel site.
                </p>
              </div>

              <div class="fmstr-cmp-cfg-3ways__grid">
                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 12h18M3 17h12" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Partir d’un modèle</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Déposez un modèle de formulaire de contact prêt à l’emploi dans l’éditeur. Changez les champs,
                    connectez votre adresse e-mail et publiez. En ligne en deux minutes.
                  </p>
                  <p class="fmstr-cmp-cfg-3ways__example">
                    Idéal si le site est mis en ligne cette semaine et que vous voulez éviter les choix de design.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="13" x2="15" y2="13" />
                      <line x1="9" y1="17" x2="15" y2="17" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Générer avec l’IA</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Décrivez les informations que votre formulaire de contact doit recueillir. Notre IA choisit les bons
                    types de champs, configure la validation et ajoute la logique de routage. Prêt en 30 secondes.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Partir de zéro</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Faites glisser les champs sur un canevas vierge. Contrôle total sur chaque type de champ, l’ordre,
                    les règles de validation et la mise en page. Pour quand le design doit être exact.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-inputs" aria-labelledby="fmstr-cmp-cfg-inputs-heading">
          <div class="fmstr-cmp-cfg-inputs__container">
            <header class="fmstr-cmp-cfg-inputs__header">
              <h2 id="fmstr-cmp-cfg-inputs-heading" class="fmstr-cmp-cfg-inputs__heading">
                Tous les types de champs dont votre formulaire de contact a besoin
              </h2>
              <p class="fmstr-cmp-cfg-inputs__sub">
                Du texte court à l’import de fichiers en passant par la signature, chaque champ est disponible avec
                l’offre gratuite. Glissez-déposez pour réorganiser, ou ajoutez de la logique conditionnelle pour
                afficher des champs selon les réponses précédentes.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-inputs__grid">
              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Champs de texte</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Nom, e-mail, téléphone, message, URL, adresse. Tous validés en direct, tous adaptés aux mobiles.
                  L’e-mail est vérifié au niveau du domaine, le téléphone est formaté avec l’indicatif du pays.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M9 13h6M9 17h4" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Champs à choix</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Liste déroulante, boutons radio, cases à cocher, échelle de notation, matrice. Aiguillez les envois
                  selon n’importe quel choix : le support vers Slack, les ventes vers le CRM,
                  <a :href="lp('/integrations/asana/') + '#capabilities'"
                    >les demandes de projet vers Asana (en anglais)</a
                  >, les retours vers Notion.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Champs avancés</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Import de fichiers avec limites de taille et de type, sélecteur de date et d’heure, signature
                  électronique pour un consentement associé au contact, import d’images avec aperçu.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-quality-control" aria-labelledby="fmstr-cmp-cfg-quality-control-heading">
          <div class="fmstr-cmp-cfg-quality-control__container">
            <div class="fmstr-cmp-cfg-quality-control__inner">
              <div class="fmstr-cmp-cfg-quality-control__text">
                <span class="fmstr-cmp-cfg-quality-control__eyebrow">Contrôle qualité</span>
                <h2 id="fmstr-cmp-cfg-quality-control-heading" class="fmstr-cmp-cfg-quality-control__heading">
                  Anti-spam et validation intégrés d’origine, pas ajoutés après coup
                </h2>
                <div class="fmstr-cmp-cfg-quality-control__body">
                  <p>
                    Quand l’IA rédige un formulaire, elle choisit le bon type de champ pour chaque question. « Quelle
                    est votre adresse e-mail ? » reçoit une validation d’e-mail. « Comment nous noteriez-vous ? » reçoit
                    une échelle de notation de 1 à 5. « Choisissez la réponse la plus proche » reçoit un choix multiple.
                    « Quand pouvons-nous vous recontacter ? » reçoit un sélecteur de date. Ce sont les petits choix
                    qu’un concepteur de formulaires fait normalement à la main pour chaque champ.
                  </p>
                  <p>
                    Chaque brouillon arrive dans l’éditeur Formester, jamais sous forme de résultat figé. Changez un
                    type de champ, ajoutez une validation, rendez une question conditionnelle, regroupez des champs liés
                    ou réécrivez les libellés. L’IA s’occupe des 80 % évidents, et l’éditeur sert aux 20 % restants, qui
                    demandent un jugement humain.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-quality-control__card">
                <span class="fmstr-cmp-cfg-quality-control__pill">Ce que l’IA gère automatiquement</span>
                <h3 class="fmstr-cmp-cfg-quality-control__card-title">
                  Cinq niveaux de protection, activés par défaut
                </h3>
                <ul class="fmstr-cmp-cfg-quality-control__list">
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Validation des e-mails</strong> sur chaque champ e-mail, avant que la réponse n’arrive
                      dans votre boîte de réception.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Format des téléphones</strong> avec indicatifs de pays, sans que le répondant ait à
                      deviner le bon format.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Sélecteurs de date</strong> pour les questions de date, au lieu d’un champ libre qui
                      renvoie « mardi prochain ».</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Champs obligatoires</strong> définis sur les questions qui exigent vraiment une réponse,
                      facultatifs pour les autres.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Regroupement des champs</strong> : les coordonnées ensemble, les questions de notation
                      ensemble, les questions ouvertes à la fin.</span
                    >
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-who-uses" aria-labelledby="fmstr-cmp-cfg-who-uses-heading">
          <div class="fmstr-cmp-cfg-who-uses__container">
            <header class="fmstr-cmp-cfg-who-uses__header">
              <h2 id="fmstr-cmp-cfg-who-uses-heading" class="fmstr-cmp-cfg-who-uses__heading">
                Qui utilise notre générateur de formulaire de contact
              </h2>
              <p class="fmstr-cmp-cfg-who-uses__sub">
                Des équipes qui transforment des prompts en formulaires en ligne chaque semaine
              </p>
            </header>

            <div class="fmstr-cmp-cfg-who-uses__grid">
              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z" />
                    <path d="M16 8a4 4 0 0 1 0 8" />
                    <path d="M19 5a8 8 0 0 1 0 14" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Petites entreprises</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Mettez un formulaire de contact sur votre site en deux minutes. Recevez les demandes par e-mail,
                  envoyez une confirmation automatique et tenez le spam à distance sans configuration supplémentaire.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                    <circle cx="9.5" cy="7" r="3.5" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Agences</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Créez un formulaire de contact pour le site de chaque client et intégrez-le sur WordPress, Webflow ou
                  Framer. Dirigez les demandes de chaque client vers sa propre boîte de réception, Google Sheets ou son
                  CRM.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Indépendants</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ajoutez gratuitement un formulaire de contact à votre site de portfolio, avec formulaires et réponses
                  illimités. Encaissez un acompte depuis le même formulaire avec un champ Stripe, PayPal ou Razorpay.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="12" cy="18" r="3" />
                    <path d="M8.5 8 11 16M15.5 8 13 16" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Équipes support</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Offrez à vos clients un seul endroit pour vous joindre. Envoyez chaque message vers Slack ou votre
                  CRM, et laissez la réponse automatique confirmer la réception dès l’envoi.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M9 11a4 4 0 1 0-3-7" />
                    <path d="M5 21v-4a4 4 0 0 1 4-4h2" />
                    <path d="M16 11a4 4 0 1 1 3-7" />
                    <path d="M19 21v-4a4 4 0 0 0-4-4h-2" />
                    <circle cx="12" cy="14" r="1" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Équipes marketing</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Captez des leads depuis vos pages de destination et envoyez-les vers votre CRM ou Google Sheets.
                  Exportez les réponses en CSV, XLSX ou PDF pour vos rapports.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" :href="lp('/features/workflows/')"
                  >Automatiser le suivi des leads (en anglais) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Chercheurs</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Permettez aux participants et aux collaborateurs de contacter votre laboratoire ou votre équipe
                  d’étude depuis un seul formulaire. Exportez chaque message en CSV ou XLSX, ou synchronisez-le avec
                  Google Sheets en temps réel.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M8 3v4M16 3v4" />
                    <path d="M8 14h2M8 17h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Organisateurs d’événements</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Réunissez les questions des participants, les propositions d’intervenants et les demandes de sponsors
                  dans un seul formulaire. La réponse automatique confirme chaque message et vous l’orientez vers la
                  bonne personne.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Associations</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Permettez aux bénévoles, aux donateurs et aux partenaires de vous contacter gratuitement. L’offre
                  gratuite inclut formulaires et réponses illimités : un petit budget ne limite jamais votre portée.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-api-mcp" aria-labelledby="fmstr-cmp-cfg-api-mcp-title">
          <div class="fmstr-cmp-cfg-api-mcp__container">
            <header class="fmstr-cmp-cfg-api-mcp__header">
              <span class="fmstr-cmp-cfg-api-mcp__eyebrow">Pour les développeurs</span>
              <h2 id="fmstr-cmp-cfg-api-mcp-title" class="fmstr-cmp-cfg-api-mcp__title">
                Vos envois, prêts pour le CRM que vous utilisez déjà
              </h2>
              <p class="fmstr-cmp-cfg-api-mcp__intro">
                Chaque formulaire Formester s’accompagne d’une API REST et d’un serveur MCP, pour que vos envois ne
                s’arrêtent pas à un fichier CSV. Envoyez vos leads à votre agent. Transmettez les candidatures à votre
                copilote de recrutement. Le serveur MCP permet à n’importe quel modèle d’IA compatible MCP de travailler
                avec les données de votre formulaire.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-api-mcp__grid">
              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="12" cy="18" r="2.5" />
                    <path d="M8 7l3 9M16 7l-3 9" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge">Serveur MCP</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">
                  Connectez Formester à Claude, ChatGPT ou à tout modèle compatible MCP
                </h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Claude</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">ChatGPT</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Agents personnalisés</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement vos envois
                  de formulaire. Demandez à Claude « quels leads du formulaire du webinaire de cette semaine semblent
                  les plus pertinents ? », ou faites noter par un agent personnalisé les candidatures par rapport à la
                  fiche de poste et signaler les meilleurs candidats au recruteur.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                  >Lire la documentation MCP (en anglais) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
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
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="13" y1="4" x2="11" y2="20" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge fmstr-cmp-cfg-api-mcp__badge--alt">API REST v2</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">Ou développez directement sur l’API REST</h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Jeton en libre-service</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Webhooks</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Offre Business ou supérieure</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Importez les envois dans votre entrepôt de données, renvoyez depuis votre CRM des URL de formulaire
                  préremplies, ou créez un pipeline d’enrichissement sur mesure. Jeton en libre-service sur
                  app.formester.com/api en deux clics. Pas de ticket au support, pas d’attente.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                  >Lire la documentation de l’API (en anglais) &rarr;</a
                >
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-cfg-privacy-data-ownership"
          aria-labelledby="fmstr-cmp-cfg-privacy-data-ownership-heading"
        >
          <div class="fmstr-cmp-cfg-privacy-data-ownership__container">
            <div class="fmstr-cmp-cfg-privacy-data-ownership__inner">
              <div class="fmstr-cmp-cfg-privacy-data-ownership__text">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__eyebrow"
                  >Confidentialité et propriété des données</span
                >
                <h2
                  id="fmstr-cmp-cfg-privacy-data-ownership-heading"
                  class="fmstr-cmp-cfg-privacy-data-ownership__heading"
                >
                  Vos envois sont vos données. Pas les nôtres, pas celles de nos prestataires
                </h2>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__body">
                  <p>
                    Quand vous importez un PDF, collez un prompt ou générez un formulaire, ce contenu sert à générer
                    votre formulaire et à rien d’autre. Selon la section 4.4 de notre DPA, Formester n’utilise pas les
                    données client pour l’analyse, la publicité, le marketing ou l’entraînement de produits.
                    L’intégration Google Gemini que nous utilisons pour les fonctions d’IA respecte la même limite.
                  </p>
                  <p>
                    Chiffrement en transit et au repos, hébergement sur Heroku et AWS, sauvegardes chiffrées
                    automatiques conservées 90 jours, et suppression complète des données sur demande. Nous sommes
                    conformes au RGPD, au UK GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001, et
                    nous préférons vous le dire franchement plutôt que de tourner autour du pot.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-privacy-data-ownership__card">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__pill">Ce que dit le DPA</span>
                <blockquote class="fmstr-cmp-cfg-privacy-data-ownership__quote">
                  « Formester n’utilise pas les données client pour l’analyse, la publicité, le marketing ou
                  l’entraînement de produits. »
                </blockquote>
                <hr class="fmstr-cmp-cfg-privacy-data-ownership__divider" />
                <p class="fmstr-cmp-cfg-privacy-data-ownership__cite">
                  Section 4.4 du Data Processing Agreement (DPA) de Formester, en vigueur depuis janvier 2026. Traduit
                  de l’anglais.
                </p>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__links">
                  <a :href="lp('/dpa/')">Lire le DPA →</a>
                  <a :href="lp('/security/')">Présentation de la sécurité →</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <Trustbadges :title="c8_title" :badges="c8_badges" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-more-tools" aria-labelledby="fmstr-cmp-cfg-more-tools-heading">
          <div class="fmstr-cmp-cfg-more-tools__inner">
            <h2 id="fmstr-cmp-cfg-more-tools-heading" class="fmstr-cmp-cfg-more-tools__heading">
              Autres générateurs de Formester
            </h2>

            <div class="fmstr-cmp-cfg-more-tools__grid">
              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-form-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                      d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 0 4 2.5 2.5 0 0 0 2 4v.5A2.5 2.5 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V4.5A2.5 2.5 0 0 0 9.5 2Z"
                    />
                    <path
                      d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1 0 4 2.5 2.5 0 0 1-2 4v.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 14.5 2Z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Générateur de formulaire IA</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Décrivez un formulaire, collez une URL ou importez un PDF et obtenez un formulaire modifiable.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-survey-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <line x1="3" y1="20" x2="21" y2="20" />
                    <rect x="5" y="11" width="3.5" height="9" rx="0.5" />
                    <rect x="10.25" y="6" width="3.5" height="14" rx="0.5" />
                    <rect x="15.5" y="13" width="3.5" height="7" rx="0.5" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Générateur de sondage IA</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Rédigez questions, échelles et embranchements de sondage à partir d’un prompt.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-powered-multilingual-forms/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a13.5 13.5 0 0 1 0 18" />
                    <path d="M12 3a13.5 13.5 0 0 0 0 18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Formulaires multilingues</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Traduisez un formulaire avec l’IA et laissez les répondants choisir leur langue (page en anglais).
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/features/workflows/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Automatisation des workflows</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Déclenchez des automatisations à chaque envoi de formulaire (page en anglais).
                </p>
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-faq">
          <div class="fmstr-cmp-cfg-faq__container">
            <div class="fmstr-cmp-cfg-faq__header">
              <h2 class="fmstr-cmp-cfg-faq__h2">Questions fréquentes</h2>
            </div>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                Le générateur de formulaire de contact est-il vraiment gratuit ?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui. Formulaires illimités et réponses illimitées avec l’offre gratuite. Pas d’essai qui expire, pas de
                carte bancaire à l’inscription, pas de limite au nombre de formulaires que vous créez.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                Puis-je intégrer le formulaire sur WordPress, Webflow ou Framer ?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui, sur les trois. Copiez le code d’intégration depuis le menu de publication et collez-le dans un bloc
                HTML personnalisé (WordPress), un élément Embed (Webflow) ou un élément Embed (Framer). Le formulaire
                s’affiche directement dans la page et reste adapté aux mobiles.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Où vont les envois par défaut ?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Vers l’adresse e-mail associée à votre compte Formester, sauf si vous les dirigez ailleurs. Vous pouvez
                ajouter Google Sheets, Slack ou n’importe quelle intégration CRM en un clic. Si vous utilisez Pipedrive,
                <a :href="lp('/integrations/pipedrive/') + '#capabilities'"
                  >l’intégration native peut créer une personne et une affaire liée (en anglais)</a
                >
                à partir des envois éligibles.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Puis-je bloquer le spam sans ajouter reCAPTCHA ?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui. Champ piège (honeypot), limitation du débit, liste de mots bloqués et blocage par pays sont tous
                activés par défaut et ne demandent aucune configuration. reCAPTCHA v3 est un complément facultatif pour
                les formulaires à très fort volume.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                Le formulaire peut-il répondre automatiquement à la personne qui l’a envoyé ?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui. Activez l’e-mail de réponse automatique dans l’onglet des notifications. La personne reçoit un
                e-mail de confirmation personnalisable dès l’envoi, et vous pouvez y joindre un PDF de ses réponses.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Le formulaire fonctionne-t-il sur mobile ?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui. Chaque formulaire s’adapte aux écrans par défaut. Les champs s’empilent, les boutons se
                redimensionnent et la mise en page reste lisible dès 360 px de large.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Puis-je encaisser des paiements avec le même formulaire ?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui. Ajoutez un champ Stripe, PayPal ou Razorpay pour des paiements uniques ou récurrents.
                L’encaissement des paiements est disponible avec l’offre gratuite.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Puis-je exporter les réponses en CSV ?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Oui. Exportez les réponses de n’importe quel formulaire en CSV, XLSX ou PDF depuis le tableau de bord,
                ou connectez Google Sheets pour une synchronisation en temps réel.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Mes données sont-elles sécurisées ?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Chaque envoi est chiffré en transit (TLS 1.3) et au repos (AES-256). Formester est conforme au RGPD, au
                UK GDPR et au CCPA. Pour les usages soumis à HIPAA, nous signons un BAA avec l’
                <a :href="lp('/enterprise/')">offre Enterprise</a>.
              </div>
            </details>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-final-cta">
          <div class="fmstr-cmp-cfg-final-cta__container">
            <span class="fmstr-cmp-cfg-final-cta__eyebrow">Gratuit pour toujours</span>
            <h2 class="fmstr-cmp-cfg-final-cta__h2">Votre formulaire de contact en ligne en deux minutes</h2>
            <p class="fmstr-cmp-cfg-final-cta__sub">
              Réponses illimitées, protection anti-spam et routage des e-mails avec l’offre gratuite. Sans carte
              bancaire. En ligne sur votre site avant la fin de ce café.
            </p>
            <div class="fmstr-cmp-cfg-final-cta__ctas">
              <a class="fmstr-cmp-cfg-final-cta__cta-primary" href="https://app.formester.com/users/sign_up?locale=fr"
                >Commencer gratuitement
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-final-cta__cta-secondary" :href="lp('/pricing/')">Voir les tarifs</a>
            </div>
            <p class="fmstr-cmp-cfg-final-cta__meta">
              Offre gratuite pour toujours &bull; Sans carte bancaire &bull; Prêt en 2 minutes
            </p>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import * as englishPlans from '@/constants/plan'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c1_title = []
const c1_logos = []
const c8_title = []
const c8_badges = []

const PAGE_URL = 'https://formester.com/fr/formulaire-de-contact/'
const TITLE = 'Formulaire de contact gratuit en 2 minutes | Formester'
const HEADLINE = 'Générateur de formulaire de contact gratuit, prêt en 2 minutes'
const DESCRIPTION =
  'Créez un formulaire de contact gratuit : formulaires et réponses illimités, anti-spam et routage des e-mails. Sans carte bancaire. Prêt en deux minutes.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-15T09:47:57.031Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulaire de contact, formulaire de contact gratuit, générateur de formulaire de contact, créer un formulaire de contact, formulaire de contact pour site web, formulaire contactez-nous',
    },
  ],
})

useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: {
          url: 'https://formester.com/logo.png',
          '@type': 'ImageObject',
        },
        name: 'Formester',
        '@type': 'Organization',
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: HEADLINE,
        '@type': 'WebPage',
        headline: HEADLINE,
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        inLanguage: 'fr',
        description: DESCRIPTION,
        dateModified: '2026-07-13',
        datePublished: '2026-07-13',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/fr/',
            name: 'Accueil',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: PAGE_URL,
            name: 'Générateur de formulaire de contact',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'Le générateur de formulaire de contact est-il vraiment gratuit ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui. Formulaires illimités et réponses illimitées avec l’offre gratuite. Pas d’essai qui expire, pas de carte bancaire à l’inscription, pas de limite au nombre de formulaires que vous créez.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Puis-je intégrer le formulaire sur WordPress, Webflow ou Framer ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui, sur les trois. Copiez le code d’intégration depuis le menu de publication et collez-le dans un bloc HTML personnalisé (WordPress), un élément Embed (Webflow) ou un élément Embed (Framer). Le formulaire s’affiche directement dans la page et reste adapté aux mobiles.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Où vont les envois par défaut ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Vers l’adresse e-mail associée à votre compte Formester, sauf si vous les dirigez ailleurs. Vous pouvez ajouter Google Sheets, Slack ou n’importe quelle intégration CRM en un clic. Si vous utilisez Pipedrive, l’intégration native peut créer une personne et une affaire liée (en anglais) à partir des envois éligibles.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Puis-je bloquer le spam sans ajouter reCAPTCHA ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui. Champ piège (honeypot), limitation du débit, liste de mots bloqués et blocage par pays sont tous activés par défaut et ne demandent aucune configuration. reCAPTCHA v3 est un complément facultatif pour les formulaires à très fort volume.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Le formulaire peut-il répondre automatiquement à la personne qui l’a envoyé ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui. Activez l’e-mail de réponse automatique dans l’onglet des notifications. La personne reçoit un e-mail de confirmation personnalisable dès l’envoi, et vous pouvez y joindre un PDF de ses réponses.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Le formulaire fonctionne-t-il sur mobile ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui. Chaque formulaire s’adapte aux écrans par défaut. Les champs s’empilent, les boutons se redimensionnent et la mise en page reste lisible dès 360 px de large.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Puis-je encaisser des paiements avec le même formulaire ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui. Ajoutez un champ Stripe, PayPal ou Razorpay pour des paiements uniques ou récurrents. L’encaissement des paiements est disponible avec l’offre gratuite.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Puis-je exporter les réponses en CSV ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Oui. Exportez les réponses de n’importe quel formulaire en CSV, XLSX ou PDF depuis le tableau de bord, ou connectez Google Sheets pour une synchronisation en temps réel.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Mes données sont-elles sécurisées ?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Chaque envoi est chiffré en transit (TLS 1.3) et au repos (AES-256). Formester est conforme au RGPD, au UK GDPR et au CCPA. Pour les usages soumis à HIPAA, nous signons un BAA avec l’ offre Enterprise.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/#software',
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        offers: [
          { plan: englishPlans.free, name: 'Free' },
          { plan: englishPlans.personalMonthly, name: 'Personal' },
        ].map(({ plan, name }) => ({
          url: 'https://formester.com/fr/tarifs/',
          name,
          '@type': 'Offer',
          price: amount(plan),
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Créateur de formulaires en ligne fiable, avec formulaires et réponses illimités dans l’offre gratuite.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
          worstRating: '1',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/contact-form-generator.css"></style>
