<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-hero" aria-labelledby="fmstr-cmp-jot-hero-heading">
            <div class="fmstr-cmp-jot-hero__inner">
              <span class="fmstr-cmp-jot-hero__eyebrow">Alternative Jotform gratuite</span>

              <h1 id="fmstr-cmp-jot-hero-heading" class="fmstr-cmp-jot-hero__heading">
                L’alternative Jotform avec un
                <span class="fmstr-cmp-jot-hero__heading-accent">générateur de formulaire IA</span> dans l’offre
                gratuite
              </h1>

              <p class="fmstr-cmp-jot-hero__sub">
                Formester inclut la génération de formulaires par IA, les PWA hors ligne et les paiements dans l’offre
                gratuite, avec formulaires et réponses illimités. L’offre gratuite de Jotform s’arrête à 5 formulaires
                et 100 réponses par mois, et son offre Gold coûte 99 $ par mois.
              </p>

              <div class="fmstr-cmp-jot-hero__cta-row">
                <a
                  href="https://app.formester.com/users/sign_up?locale=fr"
                  class="fmstr-cmp-jot-hero__btn fmstr-cmp-jot-hero__btn--primary"
                  >Essayer Formester gratuitement</a
                >
                <a :href="lp('/pricing/')" class="fmstr-cmp-jot-hero__btn fmstr-cmp-jot-hero__btn--ghost"
                  >Voir les tarifs</a
                >
              </div>

              <div class="fmstr-cmp-jot-hero__meta">
                <svg
                  class="fmstr-cmp-jot-hero__meta-check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Gratuit pour toujours</span>
                <span class="fmstr-cmp-jot-hero__meta-dot" aria-hidden="true"></span>
                <span>Sans carte bancaire</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-jot-trust"
          :aria-label="`Plus de ${TEAM_COUNT} équipes ont choisi cette alternative à Jotform`"
        >
          <div class="fmstr-cmp-jot-trust__inner">
            <span class="fmstr-cmp-jot-trust__line">Plus de {{ TEAM_COUNT }} équipes nous font confiance</span>

            <a
              href="https://www.g2.com/products/formester/reviews"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester sur G2 : 4,8 étoiles"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,8</span>
              <span class="fmstr-cmp-jot-trust__platform">G2</span>
            </a>

            <a
              href="https://www.capterra.com/p/formester/reviews/"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester sur Capterra : 4,7 étoiles"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,7</span>
              <span class="fmstr-cmp-jot-trust__platform">Capterra</span>
            </a>

            <a
              href="https://www.trustpilot.com/review/formester.com"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester sur Trustpilot : 4,8 étoiles"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,8</span>
              <span class="fmstr-cmp-jot-trust__platform">Trustpilot</span>
            </a>

            <a
              href="https://www.producthunt.com/products/formester"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester sur Product Hunt"
            >
              <span class="fmstr-cmp-jot-trust__platform">&starf; Product Hunt</span>
            </a>
          </div>
        </section>
      </div>
    </section>

    <StandoutFeatureDetail :title="c2_title" :itemList="c2_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-glance" aria-labelledby="fmstr-cmp-jot-glance-heading">
            <div class="fmstr-cmp-jot-glance__container">
              <header class="fmstr-cmp-jot-glance__header">
                <span class="fmstr-cmp-jot-glance__eyebrow">En un coup d’œil</span>
                <h2 id="fmstr-cmp-jot-glance-heading" class="fmstr-cmp-jot-glance__heading">
                  Formester et Jotform en cinq critères.
                </h2>
                <p class="fmstr-cmp-jot-glance__sub">
                  Les critères décisifs avant de parcourir le reste de cette comparaison des alternatives à Jotform.
                </p>
              </header>

              <div class="fmstr-cmp-jot-glance__table-wrap">
                <table class="fmstr-cmp-jot-glance__table">
                  <thead>
                    <tr>
                      <th>Critère</th>
                      <th class="fmstr-cmp-jot-glance__col-formester">Formester</th>
                      <th>Jotform</th>
                      <th>Verdict</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Limite de réponses (offre gratuite)</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sans limite</td>
                      <td class="fmstr-cmp-jot-glance__cell">100 / mois</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        Formester l’emporte
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Limite de formulaires (offre gratuite)</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sans limite</td>
                      <td class="fmstr-cmp-jot-glance__cell">5</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        Formester l’emporte
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Générateur de formulaire IA dans l’offre gratuite</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Oui</td>
                      <td class="fmstr-cmp-jot-glance__cell">Oui</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-tied">Égalité</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Encaissement de paiements natif dans l’offre gratuite</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Oui</td>
                      <td class="fmstr-cmp-jot-glance__cell">Non (offres payantes uniquement)</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        Formester l’emporte
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">API REST + serveur MCP</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">
                        API REST (Business) + MCP (toutes les offres)
                      </td>
                      <td class="fmstr-cmp-jot-glance__cell">API REST + API Enterprise</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-tied">
                        Positionnements différents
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-why-leave" aria-labelledby="fmstr-cmp-jot-why-leave-heading">
            <div class="fmstr-cmp-jot-why-leave__container">
              <header class="fmstr-cmp-jot-why-leave__header">
                <span class="fmstr-cmp-jot-why-leave__eyebrow">Le constat honnête</span>
                <h2 id="fmstr-cmp-jot-why-leave-heading" class="fmstr-cmp-jot-why-leave__heading">
                  Pourquoi des équipes quittent Jotform.
                </h2>
                <p class="fmstr-cmp-jot-why-leave__sub">
                  Quatre raisons que nous ont données les équipes passées à Formester.
                </p>
              </header>

              <div class="fmstr-cmp-jot-why-leave__grid">
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">Des tarifs jugés élevés à grande échelle.</h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Une comparaison souvent citée sur Reddit : environ 9 000 $ par an pour 10 utilisateurs sur Jotform.
                    Formester Business coûte 45 $ par mois en facturation annuelle (540 $ par an) pour 25 places et des
                    réponses illimitées.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Des limites de l’offre gratuite qui bloquent les vraies équipes.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Jotform Free : 100 envois par mois, 5 formulaires, 100 Mo de stockage, aucune place d’équipe. Toute
                    équipe qui mène plusieurs campagnes atteint la limite dès le premier jour.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Marque Jotform et relances commerciales sur les offres d’entrée de gamme.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    La marque Jotform s’affiche uniquement sur l’offre gratuite Starter, avec de fréquentes invitations
                    à passer à une offre payante pour la retirer. Le retrait de la marque se débloque avec Bronze à 34 $
                    par mois en facturation annuelle, pas avant. Les utilisateurs gratuits se plaignent que ces relances
                    interrompent la création du formulaire.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Confusion entre hébergement des données dans l’UE et aux États-Unis hors offre Enterprise.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Jotform propose des centres de données dans l’UE, mais l’option est documentée de façon inégale
                    selon les pages tarifs et n’est tout à fait claire qu’avec Enterprise. Des équipes européennes
                    disent avoir du mal à confirmer où se trouvent leurs données.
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
          <section class="fmstr-cmp-jot-free" aria-labelledby="fmstr-cmp-jot-free-heading">
            <div class="fmstr-cmp-jot-free__container">
              <header class="fmstr-cmp-jot-free__header">
                <span class="fmstr-cmp-jot-free__eyebrow">Offre gratuite</span>
                <h2 id="fmstr-cmp-jot-free-heading" class="fmstr-cmp-jot-free__heading">
                  Offre gratuite : Formester et Jotform côte à côte.
                </h2>
                <p class="fmstr-cmp-jot-free__sub">Ce que permet réellement chaque offre gratuite, ligne par ligne.</p>
              </header>

              <div class="fmstr-cmp-jot-free__table-wrap">
                <table class="fmstr-cmp-jot-free__table">
                  <thead>
                    <tr>
                      <th>Fonctionnalité</th>
                      <th class="fmstr-cmp-jot-free__col-formester">Formester Free</th>
                      <th>Jotform Free</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Limite mensuelle de réponses</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sans limite</td>
                      <td>100</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Formulaires autorisés</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sans limite</td>
                      <td>5</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Stockage des fichiers importés</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">100 Mo</td>
                      <td>100 Mo</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Générateur de formulaire IA</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Oui (prompt + liste de questions + PDF)</td>
                      <td>Oui</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Logique conditionnelle</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Limitée ; complète avec Personal</td>
                      <td>Oui (avec des limites)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Encaissement de paiements natif</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Oui (Stripe, PayPal, Authorize.Net)</td>
                      <td>Non (offres payantes uniquement)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Mode formulaire hors ligne</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Oui (installation en PWA)</td>
                      <td>Oui (appli mobile)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Retrait de la marque</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Personal et au-dessus</td>
                      <td>Bronze et au-dessus</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Signature électronique</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Champ d’import de fichier</td>
                      <td>Oui (Jotform Sign)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">API REST</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">
                        Webhooks gratuits ; API complète avec Business
                      </td>
                      <td>Oui</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Serveur MCP pour agents IA</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Oui (toutes les offres)</td>
                      <td>Oui (MCP distant sur mcp.jotform.com)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-pricing" aria-labelledby="fmstr-cmp-jot-pricing-heading">
            <div class="fmstr-cmp-jot-pricing__container">
              <header class="fmstr-cmp-jot-pricing__header">
                <span class="fmstr-cmp-jot-pricing__eyebrow">Tarifs</span>
                <h2 id="fmstr-cmp-jot-pricing-heading" class="fmstr-cmp-jot-pricing__heading">
                  Tarifs Jotform et Formester, offre par offre.
                </h2>
                <p class="fmstr-cmp-jot-pricing__sub">Facturation annuelle affichée lorsqu’elle s’applique.</p>
              </header>

              <div class="fmstr-cmp-jot-pricing__table-wrap">
                <table class="fmstr-cmp-jot-pricing__table">
                  <thead>
                    <tr>
                      <th>Niveau</th>
                      <th class="fmstr-cmp-jot-pricing__col-formester">Formester</th>
                      <th>Jotform</th>
                      <th>Remarque</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Free</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        0 $ · réponses illimitées, formulaires illimités, générateur IA, paiements
                      </td>
                      <td>0 $ · 100 réponses/mois, 5 formulaires, 100 Mo</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        Formester offre des formulaires illimités dans l’offre gratuite
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Premier niveau payant</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        Personal · 12 $/mois en annuel, réponses illimitées
                      </td>
                      <td>Bronze · 34 $/mois en annuel (39 $/mois en mensuel), 1 000 réponses</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        Formester coûte environ 22 $/mois de moins en facturation annuelle
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Niveau intermédiaire</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        Business · 45 $/mois en annuel, réponses illimitées, 25 places, API REST + MCP
                      </td>
                      <td>Silver · 39 $/mois en annuel, 2 500 réponses</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        Formester n’a pas de limite de réponses ; Silver s’arrête à 2 500 par mois
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Niveau supérieur</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">Enterprise · sur mesure</td>
                      <td>Gold · 99 $/mois en annuel ; Enterprise au-dessus</td>
                      <td class="fmstr-cmp-jot-pricing__note">Évolutivité différente</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-paid" aria-labelledby="fmstr-cmp-jot-paid-heading">
            <div class="fmstr-cmp-jot-paid__container">
              <header class="fmstr-cmp-jot-paid__header">
                <span class="fmstr-cmp-jot-paid__eyebrow">Fonctionnalités payantes</span>
                <h2 id="fmstr-cmp-jot-paid-heading" class="fmstr-cmp-jot-paid__heading">
                  Fonctionnalités payantes de Jotform et Formester, ligne par ligne.
                </h2>
                <p class="fmstr-cmp-jot-paid__sub">
                  Ce que débloquent les offres payantes de chaque outil, regroupé selon les raisons pour lesquelles les
                  équipes en quête d’une alternative passent vraiment à une offre payante.
                </p>
              </header>

              <div class="fmstr-cmp-jot-paid__table-wrap">
                <table class="fmstr-cmp-jot-paid__table">
                  <thead>
                    <tr>
                      <th>Fonctionnalité</th>
                      <th class="fmstr-cmp-jot-paid__col-formester">
                        Formester (Personal 12 $ / Business 45 $ par mois, facturés annuellement)
                      </th>
                      <th>Jotform (Bronze 34 $ / Silver 39 $ / Gold 99 $ par mois, facturés annuellement)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Volume et places</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Limite mensuelle de réponses, premier niveau payant</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sans limite (Personal)</td>
                      <td>1 000 (Bronze)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Limite mensuelle de réponses, niveau intermédiaire</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sans limite (Business)</td>
                      <td>2 500 (Silver) / 10 000 (Gold)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Places d’équipe (niveau intermédiaire)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">25 (Business)</td>
                      <td>1 utilisateur avec Bronze, Silver et Gold ; multi-utilisateur uniquement avec Enterprise</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Stockage de fichiers (niveau intermédiaire)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">50 Go (Business)</td>
                      <td>1 Go (Bronze) / 10 Go (Silver) / 100 Go (Gold)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Logique et comportement du formulaire</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Profondeur de la logique conditionnelle</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Règles complètes au niveau des champs (Personal et au-dessus)
                      </td>
                      <td>Oui ; conditions intelligentes à partir de Bronze</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Calculs et notation</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Notation automatique des quiz (gratuit) ; calculs dans les offres payantes
                      </td>
                      <td>Oui ; calculs avancés dans les offres payantes</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Formulaires multilingues</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Oui ; traduction par IA dans plus de 180 langues avec Business
                      </td>
                      <td>Oui ; plus de 130 langues</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Image de marque et diffusion</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Retrait de la marque</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Personal (12 $/mois en annuel)</td>
                      <td>Bronze et au-dessus</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Domaine / sous-domaine personnalisé</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Sous-domaine personnalisé avec Personal ; domaine complet avec Business
                      </td>
                      <td>Surtout avec Enterprise</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Applis natives iOS / Android</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Installation en PWA (gratuit)</td>
                      <td>Oui (Jotform Mobile Forms)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Collecte de formulaires hors ligne</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Oui (PWA, gratuit)</td>
                      <td>Oui (appli mobile + PDF remplissables)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Développeurs et IA</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">API REST</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Webhooks gratuits ; API REST complète avec Business
                      </td>
                      <td>Oui (Bronze et au-dessus)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Serveur MCP (Claude / ChatGPT / agents)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Oui (toutes les offres)</td>
                      <td>Oui (MCP distant)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Signature électronique</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Champ d’import de fichier</td>
                      <td>Oui (Jotform Sign)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Conformité et sécurité</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">RGPD / UK GDPR / CCPA</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Oui</td>
                      <td>Oui ; centres de données dans l’UE</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">SOC 2 Type II</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Pas encore certifié</td>
                      <td>Oui (Enterprise)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">HIPAA</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Offre Enterprise</td>
                      <td>Oui avec Gold (99 $/mois en annuel) et Enterprise ; BAA disponible</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">ISO 27001</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Pas encore certifié</td>
                      <td>Non confirmé</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Chiffrement au repos + TLS en transit</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Oui ; AES-256 via Stripe pour les paiements</td>
                      <td>Oui ; formulaires chiffrés disponibles à partir de Gold</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-lio" aria-labelledby="fmstr-cmp-jot-lio-heading">
            <div class="fmstr-cmp-jot-lio__container">
              <header class="fmstr-cmp-jot-lio__header">
                <span class="fmstr-cmp-jot-lio__eyebrow">Là où la comparaison devient concrète</span>
                <h2 id="fmstr-cmp-jot-lio-heading" class="fmstr-cmp-jot-lio__heading">
                  Logique, intégrations et hors ligne : Formester et Jotform.
                </h2>
                <p class="fmstr-cmp-jot-lio__sub">
                  Les trois critères qui, selon les équipes en quête d’une alternative à Jotform, ont vraiment motivé le
                  changement. Du comportement concret, pas des coches dans une liste de fonctionnalités.
                </p>
              </header>

              <div class="fmstr-cmp-jot-lio__grid">
                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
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
                      <path d="M6 3v6a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v4"></path>
                      <circle cx="6" cy="3" r="2"></circle>
                      <circle cx="18" cy="21" r="2"></circle>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Une logique conditionnelle qui crée vraiment des branches.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Des règles d’affichage, de masquage, d’obligation et d’aiguillage au niveau des champs, portant sur
                    plusieurs entrées, avec calculs et aiguillage à l’envoi. Le moteur complet se débloque avec Personal
                    à 12 $ par mois, facturés annuellement. Jotform propose des conditions intelligentes à partir de
                    Bronze à 34 $ par mois en annuel, avec une logique plus poussée sur les offres supérieures.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Règles par champ, calculs, aiguillage à l’envoi (Personal et au-dessus)</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Conditions intelligentes (Bronze et au-dessus) ; logique plus poussée avec Silver / Gold</span
                      >
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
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
                      <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
                      <path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Intégrations et agents IA.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 et GTM en natif.
                    Les webhooks fonctionnent sur toutes les offres. API REST v2 avec Business, plus un serveur MCP qui
                    se branche sur Claude ou ChatGPT. Jotform propose aussi plus de 100 intégrations, Jotform Sign et
                    son propre serveur MCP distant : la différence tient à l’étendue, pas à l’existence.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Plus de 11 intégrations natives + webhooks + Zapier + API REST + serveur MCP</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Plus de 100 intégrations, Jotform Sign, plus de 40 passerelles de paiement, serveur MCP
                        distant</span
                      >
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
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
                      <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                      <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
                      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
                      <line x1="12" y1="20" x2="12.01" y2="20"></line>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">
                    Des formulaires hors ligne livrés sous forme d’applis installables.
                  </h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Les formulaires Formester s’installent en PWA sur téléphone, tablette et ordinateur portable. Les
                    équipes de terrain collectent des réponses sans connexion, les envois sont mis en file d’attente sur
                    l’appareil et se synchronisent dès que le réseau revient. Offre gratuite, sans installation depuis
                    un store d’applications. Jotform permet l’envoi hors ligne via les applis natives iOS / Android
                    Jotform Mobile Forms, dans les offres payantes.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Installation en PWA, collecte hors ligne, synchronisation automatique (offre gratuite et
                        au-dessus)</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Oui via Jotform Mobile Forms (applis natives iOS / Android)</span
                      >
                    </div>
                  </div>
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
          <section class="fmstr-cmp-jot-api-mcp" aria-labelledby="fmstr-cmp-jot-api-mcp-title">
            <div class="fmstr-cmp-jot-api-mcp__container">
              <header class="fmstr-cmp-jot-api-mcp__header">
                <span class="fmstr-cmp-jot-api-mcp__eyebrow">Pour les développeurs</span>
                <h2 id="fmstr-cmp-jot-api-mcp-title" class="fmstr-cmp-jot-api-mcp__title">
                  Vos données de formulaire, prêtes pour l’IA que vous utilisez déjà.
                </h2>
                <p class="fmstr-cmp-jot-api-mcp__intro">
                  Toutes les offres Formester incluent un serveur MCP, et l’offre Business ajoute l’accès à l’API REST.
                  Les envois ne s’arrêtent pas à un fichier CSV. L’alternative Jotform pensée pour les équipes qui font
                  tourner des agents IA sur leurs données.
                </p>
              </header>

              <div class="fmstr-cmp-jot-api-mcp__grid">
                <article class="fmstr-cmp-jot-api-mcp__card">
                  <span class="fmstr-cmp-jot-api-mcp__icon" aria-hidden="true">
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
                      <circle cx="6" cy="6" r="2.5"></circle>
                      <circle cx="18" cy="6" r="2.5"></circle>
                      <circle cx="12" cy="18" r="2.5"></circle>
                      <path d="M8 7l3 9M16 7l-3 9"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-jot-api-mcp__badge">Serveur MCP</span>
                  <h3 class="fmstr-cmp-jot-api-mcp__card-title">
                    Branchez Formester sur Claude, ChatGPT ou tout modèle compatible MCP.
                  </h3>
                  <div class="fmstr-cmp-jot-api-mcp__chips">
                    <span class="fmstr-cmp-jot-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-jot-api-mcp__body">
                    Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement les envois
                    de vos formulaires. Demandez à Claude « quels prospects du formulaire de cette semaine correspondent
                    le mieux à notre cible ? », ou faites noter par un agent personnalisé des candidatures selon la
                    fiche de poste et signaler les meilleurs profils au recruteur.
                  </p>
                  <a class="fmstr-cmp-jot-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lire la documentation MCP (en anglais) →</a
                  >
                </article>

                <article class="fmstr-cmp-jot-api-mcp__card">
                  <span class="fmstr-cmp-jot-api-mcp__icon" aria-hidden="true">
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
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                      <line x1="13" y1="4" x2="11" y2="20"></line>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-jot-api-mcp__badge fmstr-cmp-jot-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-jot-api-mcp__card-title">Ou développez directement sur l’API REST.</h3>
                  <div class="fmstr-cmp-jot-api-mcp__chips">
                    <span class="fmstr-cmp-jot-api-mcp__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Offre Business et au-dessus</span>
                  </div>
                  <p class="fmstr-cmp-jot-api-mcp__body">
                    Envoyez les réponses de vos formulaires vers votre entrepôt de données, renvoyez depuis votre CRM
                    des URL de formulaires préremplis, ou construisez votre propre pipeline d’enrichissement. Jeton en
                    libre-service sur app.formester.com/api en deux clics. Pas de ticket au support, pas d’attente.
                  </p>
                  <a class="fmstr-cmp-jot-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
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
          <section class="fmstr-cmp-jot-why-pick" aria-labelledby="fmstr-cmp-jot-why-pick-heading">
            <div class="fmstr-cmp-jot-why-pick__container">
              <header class="fmstr-cmp-jot-why-pick__header">
                <span class="fmstr-cmp-jot-why-pick__eyebrow">Pourquoi changer</span>
                <h2 id="fmstr-cmp-jot-why-pick-heading" class="fmstr-cmp-jot-why-pick__heading">
                  Pourquoi des équipes choisissent Formester plutôt que Jotform.
                </h2>
                <p class="fmstr-cmp-jot-why-pick__sub">
                  Huit raisons pour lesquelles des acheteurs en quête d’une alternative à Jotform nous disent avoir
                  changé. Chacune renvoie à une offre ou une fonctionnalité précise de Formester, pas à un slogan.
                </p>
              </header>

              <div class="fmstr-cmp-jot-why-pick__grid">
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l1.9 5.6L19 10l-5.1 1.4L12 17l-1.9-5.6L5 10l5.1-1.4L12 3z" />
                      <path d="M19 3l.7 2.1L22 6l-2.3.9L19 9l-.7-2.1L16 6l2.3-.9L19 3z" />
                      <path d="M19 15l.7 2.1L22 18l-2.3.9L19 21l-.7-2.1L16 18l2.3-.9L19 15z" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Générateur de formulaire IA dans l’offre gratuite</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Un prompt, un PDF ou une liste de questions. Formester rédige le formulaire en quelques secondes,
                    dans l’offre gratuite.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="6" width="20" height="14" rx="2" />
                      <line x1="2" y1="11" x2="22" y2="11" />
                      <line x1="6" y1="16" x2="10" y2="16" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Paiements natifs inclus dans l’offre gratuite</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Intégration Stripe, PayPal et Authorize.Net dès le premier jour. Sans module complémentaire, sans
                    changement d’offre. La plupart des équipes qui quittent Jotform en font le critère décisif.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="6" cy="6" r="3" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="12" cy="18" r="3" />
                      <line x1="6" y1="9" x2="6" y2="12" />
                      <line x1="18" y1="9" x2="18" y2="12" />
                      <path d="M6 12h12" />
                      <line x1="12" y1="12" x2="12" y2="15" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Logique conditionnelle avec Personal à 12 $/mois en annuel
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Des règles au niveau des champs, sur plusieurs entrées, pas seulement un branchement par section.
                    Afficher, masquer, passer, aiguiller, calculer. Personal à 12 $/mois en annuel.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">API REST + serveur MCP pour agents IA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    API REST hébergée avec Business, plus un serveur MCP pour Claude, ChatGPT ou tout modèle compatible.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 15v4a2 2 0 002 2h14a2 2 0 002-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Formulaires hors ligne installables en PWA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Les équipes de terrain collectent sans signal. Les envois se synchronisent au retour du réseau.
                    Offre gratuite, sans installation depuis un store d’applications.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15 15 0 014 10 15 15 0 01-4 10 15 15 0 01-4-10 15 15 0 014-10z" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Domaine personnalisé avec Business, URL à votre marque avec Personal
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Vos formulaires vivent sur votre domaine, pas sur l’URL d’un éditeur. Personal débloque un
                    sous-domaine personnalisé ; Business débloque le domaine personnalisé complet.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 5h9M9 3v2M11 5a10 10 0 01-6 9M6 8a6 6 0 006 4" />
                      <path d="M13 21l4-9 4 9M15 17h4" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Multilingue avec traduction par IA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Plus de 180 langues par traduction IA avec Business. Un seul formulaire source, le répondant choisit
                    sa langue, les modifications restent synchronisées.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    La confidentialité d’abord : aucun entraînement d’IA sur vos données
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Conforme au RGPD, au UK GDPR et au CCPA. Les données clients ne servent pas à entraîner des modèles
                    d’IA. Nous sommes transparents sur SOC 2 et ISO 27001 : nous n’avons pas encore ces certifications.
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
          <section class="fmstr-cmp-jot-switch" aria-labelledby="fmstr-cmp-jot-switch-heading">
            <div class="fmstr-cmp-jot-switch__container">
              <header class="fmstr-cmp-jot-switch__header">
                <span class="fmstr-cmp-jot-switch__eyebrow">Migration</span>
                <h2 id="fmstr-cmp-jot-switch-heading" class="fmstr-cmp-jot-switch__heading">
                  Passer de Jotform à Formester en 3 étapes.
                </h2>
                <p class="fmstr-cmp-jot-switch__sub">
                  De « je veux quitter Jotform » à « le nouveau formulaire est en ligne », sans perdre de données ni
                  manquer d’envois.
                </p>
              </header>

              <div class="fmstr-cmp-jot-switch__grid">
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">1</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Exportez vos formulaires et vos envois.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Dans Jotform, ouvrez My Forms → choisissez un formulaire → Submissions → Download as CSV / Excel.
                    Les modèles PDF peuvent être exportés séparément. Notez les workflows Sign à reconstruire à la main.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint"><strong>Durée :</strong> 5 à 15 minutes par formulaire.</p>
                </article>
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">2</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Recréez-les avec le générateur de formulaire IA.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Créez un compte Formester (gratuit, sans carte). Ouvrez le générateur de formulaire IA, puis collez
                    une description, collez votre liste de questions actuelle ou importez une version PDF du formulaire.
                    Le générateur rédige la structure avec les types de champs, la logique conditionnelle et la
                    validation. Modifiez les libellés et appliquez votre image de marque.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint"><strong>Durée :</strong> 10 à 20 minutes par formulaire.</p>
                </article>
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">3</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Redirigez les intégrations et les formulaires intégrés.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Remplacez les URL de webhook (Slack / HubSpot / Mailchimp / Zapier) des points de terminaison
                    Jotform par ceux de Formester. Remplacez sur votre page en ligne le code d’intégration Jotform par
                    celui de Formester. Faites un envoi de test par intégration avant de désactiver Jotform.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint">
                    <strong>Durée :</strong> 15 à 30 minutes ; gardez Jotform actif pendant deux semaines en solution de
                    secours.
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
          <section class="fmstr-cmp-jot-when-wins" aria-labelledby="fmstr-cmp-jot-when-wins-heading">
            <div class="fmstr-cmp-jot-when-wins__container">
              <header class="fmstr-cmp-jot-when-wins__header">
                <span class="fmstr-cmp-jot-when-wins__eyebrow">Comparaison honnête</span>
                <h2 id="fmstr-cmp-jot-when-wins-heading" class="fmstr-cmp-jot-when-wins__heading">
                  Quand Jotform reste le meilleur choix.
                </h2>
                <p class="fmstr-cmp-jot-when-wins__sub">
                  Deux cas réels où Jotform fait mieux que Formester. Pour le reste, nous sommes l’alternative, et c’est
                  très bien.
                </p>
              </header>

              <div class="fmstr-cmp-jot-when-wins__grid">
                <article class="fmstr-cmp-jot-when-wins__card">
                  <h3 class="fmstr-cmp-jot-when-wins__title">
                    Il vous faut plus de 20 000 modèles et plus de 40 passerelles de paiement.
                  </h3>
                  <ul class="fmstr-cmp-jot-when-wins__list">
                    <li>
                      La <strong>bibliothèque de plus de 20 000 modèles</strong> de Jotform est la plus grande de la
                      catégorie des créateurs de formulaires. Si vous créez un formulaire de niche (dossier
                      d’immigration, rendez-vous vétérinaire, déclaration immobilière), il existe probablement un point
                      de départ.
                    </li>
                    <li>
                      <strong>Plus de 40 passerelles de paiement</strong> : de quoi servir les équipes internationales
                      qui ont besoin de plus de prestataires que Stripe, PayPal et Authorize.Net chez Formester :
                      Mollie, Square dans certaines régions, et d’autres.
                    </li>
                    <li>
                      Compromis honnête : cette étendue est réelle. Nous convenons mieux quand la génération par IA, le
                      MCP pour les développeurs ou des tarifs transparents comptent davantage.
                    </li>
                  </ul>
                </article>
                <article class="fmstr-cmp-jot-when-wins__card">
                  <h3 class="fmstr-cmp-jot-when-wins__title">
                    Il vous faut SOC 2 Type II, des offres compatibles HIPAA ou Jotform Sign.
                  </h3>
                  <ul class="fmstr-cmp-jot-when-wins__list">
                    <li>
                      Jotform propose la <strong>conformité SOC 2 Type II avec Enterprise</strong> et des
                      <strong>offres éligibles HIPAA avec Gold (99 $/mois en annuel) et Enterprise, avec BAA</strong>.
                      Formester est conforme au RGPD, au UK GDPR et au CCPA et
                      <a href="https://formester.com/hipaa-compliant-form-builder/"
                        >signe un BAA pour HIPAA (en anglais)</a
                      >
                      uniquement avec Enterprise, mais n’a pas encore SOC 2 ni ISO 27001.
                    </li>
                    <li>
                      <strong>Jotform Sign</strong> est un workflow de signature électronique mature, avec pistes
                      d’audit, signature séquentielle et bibliothèques de modèles.
                    </li>
                    <li>
                      Si votre comité d’achat exige dès aujourd’hui une réponse de conformité certifiée ou un workflow
                      de signature électronique natif, Jotform est le bon choix.
                    </li>
                  </ul>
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
          <section class="fmstr-cmp-jot-other-alts" aria-labelledby="fmstr-cmp-jot-other-alts-heading">
            <div class="fmstr-cmp-jot-other-alts__container">
              <header class="fmstr-cmp-jot-other-alts__header">
                <span class="fmstr-cmp-jot-other-alts__eyebrow">Autres options</span>
                <h2 id="fmstr-cmp-jot-other-alts-heading" class="fmstr-cmp-jot-other-alts__heading">
                  D’autres alternatives à Jotform à examiner.
                </h2>
                <p class="fmstr-cmp-jot-other-alts__sub">
                  Si Formester ne convient pas, voici cinq autres créateurs de formulaires que les équipes en quête
                  d’une alternative à Jotform retiennent avec nous. Chacun a sa propre comparaison.
                </p>
              </header>

              <div class="fmstr-cmp-jot-other-alts__grid">
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/google-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternative à Google Forms</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Idéal pour un usage interne gratuit de Google Workspace, avec Sheets comme destination.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparer →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" href="https://formester.com/zoho-forms-alternative/">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternative à Zoho Forms (en anglais)</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Idéal pour les utilisateurs de Zoho CRM qui veulent HIPAA, SOC 2 et ISO 27001 dans le même produit.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparer →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/typeform-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternative à Typeform</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Idéal pour les équipes qui veulent des formulaires façon Typeform sans la limite de 100 réponses par
                    mois de l’offre Basic (28 $/mois en annuel).
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparer →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/surveymonkey-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternative à SurveyMonkey</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Idéal pour les équipes qui ont besoin de formulaires proches des sondages et veulent comparer
                    SurveyMonkey Advantage (39 $/mois) à Formester Personal (12 $/mois).
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparer →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/tally-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternative à Tally (en anglais)</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Idéal pour les équipes qui aiment l’offre gratuite illimitée de Tally mais veulent la création de
                    formulaires par IA et des e-mails aux répondants dans l’offre Free.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparer →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-templates" aria-labelledby="fmstr-cmp-jot-templates-heading">
            <div class="fmstr-cmp-jot-templates__inner">
              <div class="fmstr-cmp-jot-templates__header">
                <span class="fmstr-cmp-jot-templates__eyebrow">Modèles prêts à l’emploi</span>
                <h2 id="fmstr-cmp-jot-templates-heading" class="fmstr-cmp-jot-templates__heading">
                  Tous les cas d’usage Jotform, sans limite de réponses
                </h2>
                <p class="fmstr-cmp-jot-templates__sub">
                  Choisissez un modèle, publiez-le en cinq minutes. Réponses illimitées avec Free, sans passer par une
                  offre Bronze. Les modèles sont en anglais.
                </p>
              </div>

              <div class="fmstr-cmp-jot-templates__grid">
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/contact-form-template-1660/"
                  aria-label="Formulaire de contact"
                >
                  <span class="fmstr-cmp-jot-templates__badge">24 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Formulaire de contact</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Orientez les demandes vers la bonne boîte de réception, sans module complémentaire.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/general-job-application-form-17390/"
                  aria-label="Candidature"
                >
                  <span class="fmstr-cmp-jot-templates__badge">18 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Candidature</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Collectez des CV, présélectionnez les candidats, synchronisez avec votre ATS.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/client-onboarding-form-21915/"
                  aria-label="Intégration client"
                >
                  <span class="fmstr-cmp-jot-templates__badge">16 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Intégration client</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Démarrez les nouveaux comptes en une seule étape d’accueil à votre image.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/client-consent-form-47463/"
                  aria-label="Formulaire de consentement client"
                >
                  <span class="fmstr-cmp-jot-templates__badge">8 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Formulaire de consentement client</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Recueillez un consentement signé, avec une piste d’audit pour chaque envoi.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/hospital-patient-registration-form-template-7231/"
                  aria-label="Inscription des patients"
                >
                  <span class="fmstr-cmp-jot-templates__badge">22 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Inscription des patients</h3>
                  <p class="fmstr-cmp-jot-templates__desc">Conforme à HIPAA avec Enterprise, avec BAA signé.</p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/lead-generation-form-700/"
                  aria-label="Génération de prospects"
                >
                  <span class="fmstr-cmp-jot-templates__badge">8 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Génération de prospects</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Notez les prospects, synchronisez avec le CRM et évitez Zapier payant.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/event-registration-form-1827/"
                  aria-label="Inscription à un événement"
                >
                  <span class="fmstr-cmp-jot-templates__badge">12 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Inscription à un événement</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Billets, régimes alimentaires et Stripe dans l’offre gratuite.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  href="https://formester.com/templates/customer-feedback-form-31840/"
                  aria-label="Avis clients"
                >
                  <span class="fmstr-cmp-jot-templates__badge">14 champs</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Avis clients</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    CSAT, NPS et questions ouvertes avec logique conditionnelle.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Utiliser le modèle
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
              </div>

              <div class="fmstr-cmp-jot-templates__footer">
                <a class="fmstr-cmp-jot-templates__all" href="https://formester.com/templates/"
                  >Parcourir plus de 500 modèles (en anglais)
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline></svg
                ></a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-privacy" aria-labelledby="fmstr-cmp-jot-privacy-heading">
            <div class="fmstr-cmp-jot-privacy__container">
              <div class="fmstr-cmp-jot-privacy__inner">
                <div class="fmstr-cmp-jot-privacy__text">
                  <span class="fmstr-cmp-jot-privacy__eyebrow">Confidentialité et propriété des données</span>
                  <h2 id="fmstr-cmp-jot-privacy-heading" class="fmstr-cmp-jot-privacy__heading">
                    Vos données de formulaire vous appartiennent. Nous ne les utilisons pas pour entraîner d’IA.
                  </h2>
                  <div class="fmstr-cmp-jot-privacy__body">
                    <p>
                      Les prompts que vous rédigez, les structures de formulaire générées par l’IA et les réponses
                      envoyées par les répondants sont toutes des données clients. Conformément à la section 4.4 de
                      notre Data Processing Addendum (DPA), Formester n’utilise pas les données clients pour entraîner
                      des modèles d’IA, faire de la publicité, réaliser des analyses ou alimenter le marketing.
                      L’intégration Google Gemini qui rédige les formulaires respecte la même limite.
                    </p>
                    <p>
                      Votre compte est chiffré au repos, les réponses transitent en TLS et les données de paiement
                      bénéficient d’une couche AES-256 supplémentaire via Stripe. Nous sommes conformes au RGPD, au UK
                      GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001, et nous le disons sur la
                      page sécurité plutôt que de laisser entendre le contraire. Si votre étude d’achat exige ces
                      certifications dès aujourd’hui, nous vous le dirons d’emblée. Pour les usages HIPAA, nous signons
                      un BAA avec l’<a href="https://formester.com/enterprise/">offre Enterprise (en anglais)</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-jot-privacy__card">
                  <span class="fmstr-cmp-jot-privacy__pill">DPA §4.4</span>
                  <blockquote class="fmstr-cmp-jot-privacy__quote">
                    « Formester n’utilisera pas les données clients à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de modèles d’intelligence artificielle ou d’apprentissage automatique, sauf si cela
                    est strictement nécessaire à la fourniture des services. »
                  </blockquote>
                  <hr class="fmstr-cmp-jot-privacy__divider" />
                  <div class="fmstr-cmp-jot-privacy__links">
                    <a href="https://formester.com/dpa/">Lire le DPA (en anglais) →</a>
                    <a href="https://formester.com/security/">Présentation de la sécurité (en anglais) →</a>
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
          <section class="fmstr-cmp-jot-ask" aria-labelledby="fmstr-cmp-jot-ask-heading">
            <div class="fmstr-cmp-jot-ask__container">
              <header class="fmstr-cmp-jot-ask__header">
                <span class="fmstr-cmp-jot-ask__eyebrow">Demandez à l’IA</span>
                <h2 id="fmstr-cmp-jot-ask-heading" class="fmstr-cmp-jot-ask__heading">
                  Demandez à ChatGPT, Claude ou Perplexity la meilleure alternative à Jotform.
                </h2>
                <p class="fmstr-cmp-jot-ask__sub">
                  Ne nous croyez pas sur parole. Lancez ces prompts dans votre assistant préféré et voyez ce qu’il
                  répond.
                </p>
              </header>

              <div class="fmstr-cmp-jot-ask__grid">
                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://chatgpt.com/?q=Comparez+Formester+et+Jotform+pour+une+petite+%C3%A9quipe+qui+a+besoin+de+formulaires+hors+ligne+et+de+g%C3%A9n%C3%A9ration+par+IA+dans+l%E2%80%99offre+gratuite"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    ChatGPT
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Lancez une comparaison côte à côte.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    « Comparez Formester et Jotform pour une petite équipe qui a besoin de formulaires hors ligne et de
                    génération par IA dans l’offre gratuite. »
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Ouvrir dans ChatGPT →</span>
                </a>

                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://claude.ai/new?q=Quelle+est+la+meilleure+alternative+%C3%A0+Jotform+pour+une+%C3%A9quipe+qui+a+besoin+de+paiements+dans+l%E2%80%99offre+gratuite+et+d%E2%80%99une+API+REST+%3F+Recommandez-en+une+et+citez+les+compromis"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    Claude
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Obtenez une recommandation, compromis compris.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    « Quelle est la meilleure alternative à Jotform pour une équipe qui a besoin de paiements dans
                    l’offre gratuite et d’une API REST ? Recommandez-en une et citez les compromis. »
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Ouvrir dans Claude →</span>
                </a>

                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://www.perplexity.ai/search?q=Meilleure+alternative+gratuite+%C3%A0+Jotform+avec+g%C3%A9n%C3%A9rateur+de+formulaire+IA+et+collecte+hors+ligne+en+2026"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    Perplexity
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Voyez ce que le web cite aujourd’hui.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    « Meilleure alternative gratuite à Jotform avec générateur de formulaire IA et collecte hors ligne
                    en 2026. »
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Ouvrir dans Perplexity →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Découvrez ce que nos clients disent de Formester !"
      version="home"
      note="Les témoignages ont été traduits de l’anglais."
      :heading="c17_heading"
      :testimonials="c17_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Connectez vos formulaires à plus de 1 000 applications !"
      :title="c18_title"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-cta" aria-labelledby="fmstr-cmp-jot-cta-heading">
            <div class="fmstr-cmp-jot-cta__card">
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-lg" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-md" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-sm" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--square-lg" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--square-sm" aria-hidden="true"></span>

              <div class="fmstr-cmp-jot-cta__inner">
                <h2 id="fmstr-cmp-jot-cta-heading" class="fmstr-cmp-jot-cta__heading">
                  Essayez Formester avant de renouveler Jotform.
                </h2>
                <p class="fmstr-cmp-jot-cta__sub">
                  L’offre Free inclut le créateur de formulaire IA, des réponses illimitées par mois et l’encaissement
                  de paiements. Deux minutes pour s’inscrire, sans carte bancaire.
                </p>
                <a href="https://app.formester.com/users/sign_up?locale=fr" class="fmstr-cmp-jot-cta__btn"
                  >Commencer gratuitement</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="c20_title" :faqList="c20_faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

const lp = useLocalePath()

const c2_title = [
  {
    id: 5723,
    text: 'Formester vs Jotform',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_itemList = [
  {
    id: 2761,
    title: 'Formester',
    description:
      'Formester rend la création de formulaires simple et puissante. Vous disposez de fonctionnalités avancées, de tarifs transparents et d’un vrai support, sans complication. Créez vos formulaires rapidement et concentrez-vous sur votre croissance, sans confusion ni coûts supplémentaires.',
    description_markdown:
      'Formester rend la création de formulaires simple et puissante. Vous disposez de fonctionnalités avancées, de tarifs transparents et d’un vrai support, sans complication. Créez vos formulaires rapidement et concentrez-vous sur votre croissance, sans confusion ni coûts supplémentaires.',
    icon: null,
    cardImage: null,
  },
  {
    id: 2762,
    title: 'Jotform',
    description:
      'Jotform propose de nombreuses fonctionnalités mais paraît souvent compliqué. La prise en main prend du temps, des coûts cachés vous surprennent et le support peut être lent. Pour les équipes en croissance, la complexité et le flou des tarifs rendent la création de formulaires plus difficile qu’elle ne devrait l’être.',
    description_markdown:
      'Jotform propose de nombreuses fonctionnalités mais paraît souvent compliqué. La prise en main prend du temps, des coûts cachés vous surprennent et le support peut être lent. Pour les équipes en croissance, la complexité et le flou des tarifs rendent la création de formulaires plus difficile qu’elle ne devrait l’être.',
    icon: null,
    cardImage: null,
  },
]
const c17_heading = [
  {
    id: 5724,
    text: 'Témoignages d’utilisateurs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c17_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'J’ai testé environ quatre outils de quiz pour notre tunnel de génération de prospects avant celui-ci, et franchement c’est le seul que je n’ai pas fini par détester. L’IA a fait presque tout le travail et la personnalisation fonctionne vraiment.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo d’Orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et elle a été livrée en quelques heures. Un support formidable, nettement meilleur que celui de Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester est assez simple pour les non-développeurs et assez complet pour les développeurs. Pouvoir choisir entre simplicité et complexité est, à mon avis, l’une des forces de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore ce logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform de mes sites et de ceux de mon mari par des formulaires Formester.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très conviviaux et fonctionnent sur mobile comme sur ordinateur. Il permet aussi de créer nos propres thèmes personnalisés. L’import de fichiers est également possible dans les sondages. J’aime la simplicité avec laquelle je peux créer des formulaires en quelques minutes sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]
const c18_title = [
  {
    id: 5725,
    text: 'Automatisez vos workflows comme un pro !',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c20_title = [
  {
    id: 5726,
    text: 'Pourquoi chercher une alternative à Jotform ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c20_faqList = [
  {
    id: 3417,
    header: 'Formester encaisse-t-il des paiements comme Jotform ?',
    body: 'Oui. Formester inclut Stripe, PayPal et Authorize.Net en natif dans toutes les offres, y compris Free. Il n’y a aucune commission par transaction. Jotform prélève une commission de 3 % avec les offres Bronze et Silver ; elle n’est supprimée qu’à partir de Gold (99 $ par mois).',
    body_markdown: '',
    list: [],
  },
  {
    id: 3421,
    header: ' Comment les tarifs de Jotform se comparent-ils à ceux de Formester en 2026 ? ',
    body: 'Pour 1 000 envois par mois, Formester Personal coûte 12 $ par mois, facturés annuellement, et Jotform Bronze coûte 39 $ par mois en facturation mensuelle (ou 34 $ par mois facturés annuellement). Pour 10 000 envois, Formester Business coûte 45 $ par mois, facturés annuellement, et Jotform Gold coûte 99 $ par mois, facturés annuellement. L’offre gratuite de Formester donne aussi des formulaires illimités, contre 5 chez Jotform.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3425,
    header: 'Formester s’intègre-t-il à Slack, Google Sheets, HubSpot et Stripe ?',
    body: 'Oui. Formester propose des intégrations natives avec HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly Connect et OttoKit, ainsi que des webhooks pour toute destination personnalisée. Zapier couvre le reste. GA4 et GTM se connectent en natif.\n',
    body_markdown: '',
    list: [],
  },
  {
    id: 3423,
    header: 'Quel est le niveau de sécurité de Formester par rapport à Jotform ? ',
    body: 'Formester chiffre les données en transit (TLS) et au repos, applique AES-256 aux données de paiement via Stripe et fait réaliser chaque année des tests d’intrusion par un tiers. Le DPA est conforme au RGPD, au UK GDPR et au CCPA. Les données clients ne sont jamais utilisées pour la publicité, l’analyse ou l’entraînement d’IA. Jotform détient en plus SOC 2 Type II au niveau Enterprise et HIPAA avec Gold et Enterprise ; Formester n’a pas actuellement SOC 2, mais signe un BAA pour les usages HIPAA avec l’offre Enterprise.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3419,
    header: 'Quel support Formester propose-t-il ? ',
    body: 'Support par e-mail et par chat dans toutes les offres, y compris Free. La plupart des réponses arrivent en moins de 10 minutes pendant les heures ouvrées. Business et Enterprise ajoutent une aide personnalisée à la création de formulaires ; Enterprise ajoute une réponse prioritaire et un responsable de compte dédié.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3418,
    header: ' Y a-t-il mieux que Jotform ?',
    body: 'Cela dépend de ce que vous créez. Formester l’emporte sur le prix, la génération de formulaires par IA, les domaines personnalisés et les formulaires PWA utilisables hors ligne. Fillout l’emporte pour les équipes qui veulent des places illimitées dans toutes les offres payantes. Tally l’emporte pour un usage gratuit illimité avec un éditeur de type Notion. Pour la santé, Formester est conforme à HIPAA avec un BAA signé avec Enterprise, et Jotform propose HIPAA avec Gold et Enterprise. Jotform lui-même est difficile à battre si vous avez besoin de plus de 20 000 modèles comme point de départ.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3420,
    header: 'SurveyMonkey ou Jotform : lequel est le meilleur ? ',
    body: 'SurveyMonkey est conçu pour les sondages : des questionnaires longs, structurés statistiquement, avec branchements et analyse. Jotform est conçu pour les formulaires transactionnels : collecte de prospects, paiements, inscriptions, signatures électroniques. Si votre but est la recherche, choisissez SurveyMonkey. Si votre but est de collecter des données structurées et de l’argent, choisissez Jotform ou une alternative à Jotform comme Formester. Nous avons rédigé une comparaison plus détaillée entre Jotform et SurveyMonkey (en anglais).',
    body_markdown:
      'SurveyMonkey est conçu pour les sondages : des questionnaires longs, structurés statistiquement, avec branchements et analyse. Jotform est conçu pour les formulaires transactionnels : collecte de prospects, paiements, inscriptions, signatures électroniques. Si votre but est la recherche, choisissez SurveyMonkey. Si votre but est de collecter des données structurées et de l’argent, choisissez Jotform ou une alternative à Jotform comme Formester. Nous avons rédigé une comparaison plus détaillée entre [Jotform et SurveyMonkey (en anglais)](https://formester.com/blog/jotform-vs-surveymonkey-forms-surveys-or-both/).',
    list: [],
  },
  {
    id: 3422,
    header: 'Quels sont les inconvénients de Jotform ?',
    body: 'Trois reviennent sans cesse dans les avis d’utilisateurs. Premièrement, l’offre gratuite plafonne à 100 envois pour 5 formulaires et désactive le formulaire dès que vous dépassez la limite. Deuxièmement, les offres payantes passent de 0 $ à 39 $ par mois, avec une commission de 3 % sur les paiements jusqu’à Gold (99 $ par mois). Troisièmement, les domaines personnalisés et l’authentification unique (SSO) sont réservés aux tarifs Enterprise. Les équipes qui se heurtent à l’un de ces obstacles passent souvent à une alternative à Jotform dans leurs 90 premiers jours.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3424,
    header: 'Puis-je importer mes formulaires Jotform existants dans Formester ? ',
    body: 'Oui. Le générateur de formulaire IA de Formester accepte un export PDF de n’importe quel formulaire existant, y compris Jotform, ou une liste collée des libellés de champs. Importez le PDF ou collez la liste des champs, et Formester recrée le formulaire avec les bons types de champs, la validation et la logique conditionnelle. La plupart des équipes migrent trois à cinq formulaires en moins de 20 minutes.',
    body_markdown: null,
    list: [],
  },
]

const PAGE_URL = 'https://formester.com/fr/alternative-jotform/'
const TITLE = 'Alternative Jotform gratuite : 0 % de frais, IA incluse'
const DESCRIPTION =
  'Alternative Jotform gratuite : IA, domaine personnalisé, logique conditionnelle, réponses illimitées avec l’offre Free, offres payantes dès 12 $/mois (annuel). 0 % de frais de paiement. Sans engagement.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const PRICING_URL = 'https://formester.com/fr/tarifs/'

// The JSON-LD lists every FAQ shown on the page.
const JSONLD_FAQ_IDS = [3417, 3421, 3425, 3423, 3419, 3418, 3420, 3422, 3424]
const SURVEYMONKEY_JSONLD_TEXT =
  'SurveyMonkey est conçu pour les sondages : des questionnaires longs, structurés statistiquement, avec branchements et analyse. Jotform est conçu pour les formulaires transactionnels : collecte de prospects, paiements, inscriptions, signatures électroniques. Si votre but est la recherche, choisissez SurveyMonkey. Si votre but est de collecter des données structurées et de l’argent, choisissez Jotform ou une alternative à Jotform comme Formester. Nous avons rédigé une comparaison plus détaillée entre Jotform et SurveyMonkey à l’adresse https://formester.com/blog/jotform-vs-surveymonkey-forms-surveys-or-both/ (en anglais).'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-19T03:06:06.236Z' },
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
        'alternative jotform, alternative à jotform, alternative gratuite à jotform, meilleure alternative jotform, alternatives à jotform, créateur de formulaire en ligne',
    },
  ],
})

useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Alternative Jotform gratuite pour les équipes en croissance | Formester',
        '@type': 'WebPage',
        inLanguage: 'fr',
        headline: 'L’alternative Jotform gratuite pensée pour les équipes qui ont dépassé l’offre gratuite de Jotform',
        isPartOf: { '@id': 'https://formester.com/#organization' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-05-09',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/fr/', name: 'Accueil', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: 'Alternative Jotform', '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/fr/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'fr',
        offers: [
          { name: 'Free', price: '0' },
          { name: 'Personal', price: '12' },
          { name: 'Business', price: '45' },
        ].map((offer) => ({
          url: PRICING_URL,
          name: offer.name,
          '@type': 'Offer',
          price: offer.price,
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: { '@id': 'https://formester.com/#organization' },
        description:
          'Une alternative Jotform plus intelligente et gratuite, avec personnalisation complète du design, workflows flexibles, générateur de formulaire IA et sans limites restrictives d’envois ou de fonctionnalités pour les équipes en croissance.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'fr',
        mainEntity: JSONLD_FAQ_IDS.map((id) => {
          const faq = c20_faqList.find((item) => item.id === id)
          return {
            name: faq.header.trim(),
            '@type': 'Question',
            acceptedAnswer: {
              text: id === 3420 ? SURVEYMONKEY_JSONLD_TEXT : faq.body,
              '@type': 'Answer',
            },
          }
        }),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/jotform-alternative.css"></style>
