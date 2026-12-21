<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-hero">
          <div class="fmstr-cmp-foof-hero__container">
            <div class="fmstr-cmp-foof-hero__content">
              <span class="fmstr-cmp-foof-hero__badge"
                ><span class="fmstr-cmp-foof-hero__badge-dot"></span>Gratuit pour toujours. Sans Shopify, sans
                carte.</span
              >
              <h1 class="fmstr-cmp-foof-hero__h1">
                Créez un <span class="fmstr-cmp-foof-hero__h1-accent">bon de commande en ligne gratuit</span> avec
                Stripe et PayPal intégrés
              </h1>
              <p class="fmstr-cmp-foof-hero__sub">
                Créez un bon de commande en ligne et commencez à encaisser des commandes dès aujourd’hui, sans boutique
                Shopify, sans développeur et sans abonnement mensuel. L’offre gratuite inclut Stripe, PayPal et
                Authorize.Net, des variantes de produits avec stock par variante, l’import de fichiers et des champs
                conditionnels, avec des commandes payées illimitées.
              </p>
              <div class="fmstr-cmp-foof-hero__ctas">
                <a class="fmstr-cmp-foof-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=fr"
                  >Créer un bon de commande gratuit</a
                >
                <a class="fmstr-cmp-foof-hero__cta-secondary" :href="lp('/templates/categories/order-forms/')"
                  >Voir les modèles de bon de commande (en anglais)</a
                >
              </div>
              <p class="fmstr-cmp-foof-hero__tagline">
                <strong>Formulaires illimités · commandes illimitées · sans carte bancaire.</strong>
              </p>
            </div>
            <div class="fmstr-cmp-foof-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-foof-hero__card">
                <div class="fmstr-cmp-foof-hero__card-h">
                  <span class="fmstr-cmp-foof-hero__card-h-brand">commande.votreboulangerie.fr</span>
                  <span class="fmstr-cmp-foof-hero__card-h-step">Étape 1 sur 2</span>
                </div>
                <div class="fmstr-cmp-foof-hero__product">
                  <div class="fmstr-cmp-foof-hero__product-img">🥐</div>
                  <div>
                    <p class="fmstr-cmp-foof-hero__product-name">Croissant aux amandes</p>
                    <p class="fmstr-cmp-foof-hero__product-meta">Fait frais chaque jour</p>
                    <p class="fmstr-cmp-foof-hero__product-price">4,50 $</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Taille</span>
                  <div class="fmstr-cmp-foof-hero__pills">
                    <span class="fmstr-cmp-foof-hero__pill">Petit</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--active">Moyen</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--out">Grand · épuisé</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Quantité</span>
                  <div class="fmstr-cmp-foof-hero__qty">
                    <span class="fmstr-cmp-foof-hero__qty-btn">−</span>
                    <span class="fmstr-cmp-foof-hero__qty-val">2</span>
                    <span class="fmstr-cmp-foof-hero__qty-btn">+</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__total">
                  <span class="fmstr-cmp-foof-hero__total-label">Total</span>
                  <span class="fmstr-cmp-foof-hero__total-amt">9,00 $</span>
                </div>
                <div class="fmstr-cmp-foof-hero__pay">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  Payer 9,00 $ avec Stripe
                </div>
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--stock">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 7l9-4 9 4M3 7v10l9 4 9-4V7M3 7l9 4 9-4M12 11v10" />
                  </svg>
                </span>
                Plus que 5 en stock
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--paid">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" />
                  </svg>
                </span>
                0 $ de frais Formester
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-whats">
          <div class="fmstr-cmp-foof-whats__container">
            <div class="fmstr-cmp-foof-whats__header">
              <h2 class="fmstr-cmp-foof-whats__h2">
                Tout ce qu’il faut pour commencer à vendre, avec l’offre gratuite
              </h2>
              <p class="fmstr-cmp-foof-whats__sub">
                L’offre gratuite de Formester n’est pas une démo au rabais. C’est le même créateur que les offres
                payantes, avec un plafond d’usage. Vous pouvez vendre pour de vrai, dans votre devise, et expédier des
                commandes dès le jour où vous publiez le formulaire.
              </p>
            </div>
            <div class="fmstr-cmp-foof-whats__grid">
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Commandes payées illimitées</strong> sur un nombre illimité de formulaires actifs.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Stripe, PayPal et Authorize.Net</strong> en connexion native ou avec votre propre compte.
                  Aucun frais de transaction Formester.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Champ Catalogue de produits</strong> avec image, nom, description et prix unitaire pour chaque
                  produit.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Variantes de taille et de couleur</strong> dans une même fiche produit, plus un deuxième axe
                  (finition, saveur, parfum).
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Stocks par variante</strong> avec l’option <em>désactiver si épuisé</em> qui grise le choix en
                  temps réel.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Champ d’import de fichiers</strong> avec types de fichiers autorisés définis par
                  l’administrateur et une limite de 100 Mo par fichier avec l’offre gratuite.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Logique conditionnelle</strong> pour afficher ou masquer des champs selon le choix de
                  l’acheteur.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Champs calculés</strong> pour les totaux de ligne en direct, les codes de réduction, les taux
                  de taxe et les frais de livraison forfaitaires.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Analyse des abandons</strong> pour voir où les acheteurs quittent le formulaire, même avec
                  l’offre gratuite.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Export CSV et notification par e-mail</strong> à chaque commande, avec la variante, la
                  quantité et le statut du paiement.
                </p>
              </div>
            </div>
            <div class="fmstr-cmp-foof-whats__limits">
              <p class="fmstr-cmp-foof-whats__limits-h">
                <span class="fmstr-cmp-foof-whats__limits-h-icon"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M8 4v5M8 12v.01" /></svg></span
                >Les limites, en toute franchise
              </p>
              <ul>
                <li>
                  <strong>La marque Formester s’affiche sur le formulaire publié avec l’offre gratuite.</strong> Pour la
                  retirer, il faut l’offre Personal à 13 $ par mois.
                </li>
                <li>
                  <strong>La logique conditionnelle et le suivi GA4 / GTM</strong> sont payants chez les concurrents.
                  Ils sont inclus dans l’offre gratuite de Formester.
                </li>
                <li>
                  <strong>L’accès à l’API, les reçus de commande en PDF et la collaboration en équipe</strong> font
                  partie de l’offre Business à 49 $ par mois.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-flow">
          <div class="fmstr-cmp-foof-flow__container">
            <div class="fmstr-cmp-foof-flow__header">
              <h2 class="fmstr-cmp-foof-flow__h2">Créez votre premier bon de commande en 4 étapes</h2>
              <p class="fmstr-cmp-foof-flow__sub">
                D’un canevas vide à votre première commande payée en moins de 15 minutes.
              </p>
            </div>
            <div class="fmstr-cmp-foof-flow__steps">
              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">1</span>Étape 1
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Glissez le champ Catalogue de produits</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Ouvrez le créateur, repérez <strong>Catalogue de produits</strong> dans la liste des champs à gauche
                    et déposez-le sur le canevas. Ce seul champ contient toute votre gamme, quel que soit le nombre de
                    produits que vous vendez. Inutile d’ajouter un champ par produit.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__pal-h">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="2" width="12" height="12" rx="1.5" />
                        <path d="M2 6h12M6 2v12" /></svg
                      >Palette de champs
                    </div>
                    <div class="fmstr-cmp-foof-flow__pal-list">
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 8h10" /></svg></span
                        >Texte court
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="3" y="3" width="10" height="10" rx="1.5" /></svg></span
                        >Choix
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item fmstr-cmp-foof-flow__pal-item--hl">
                        <span class="fmstr-cmp-foof-flow__pal-icon" style="background: #fff; color: var(--c-violet-700)"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="3" width="12" height="10" rx="1.5" />
                            <path d="M5 6h6M5 9h4" /></svg></span
                        >Catalogue de produits
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="5" width="12" height="6" rx="1.5" /></svg></span
                        >Paiement
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 9.5L7 13.5 13 5.5" /></svg></span
                        >Case à cocher
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M11 5l-6 6M5 5v6h6" /></svg></span
                        >Import de fichiers
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">2</span>Étape 2
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Ajoutez produits, variantes et prix</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Cliquez sur le champ pour ouvrir l’éditeur de produits. Pour chaque article, ajoutez un nom, une
                    image, une courte description et un prix unitaire. Ajoutez des variantes quand elles
                    s’appliquent : taille, couleur, saveur, finition.
                    <strong
                      >Les variantes sont des options à l’intérieur d’une même fiche produit, pas des produits
                      distincts.</strong
                    >
                    Un tee-shirt Studio en trois tailles et trois couleurs est une seule fiche, pas neuf.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__ed-h">
                      <span class="fmstr-cmp-foof-flow__ed-h-img">🥐</span>
                      <div>
                        <p class="fmstr-cmp-foof-flow__ed-h-name">Croissant aux amandes</p>
                        <p class="fmstr-cmp-foof-flow__ed-h-price">4,50 $</p>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variante de taille</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Petit</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Moyen</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill">Grand</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variante de glaçage</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Miel</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Chocolat</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">3</span>Étape 3
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Définissez le stock par variante et activez l’option épuisé
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Ouvrez l’onglet Inventaire de chaque produit. Définissez la quantité pour le produit ou pour une
                    variante précise (10 en Petit, 5 en Moyen, illimité en Grand). Activez
                    <strong>désactiver si épuisé</strong> et le choix se grise dès que la dernière unité est réservée.
                    Plus de tailles Moyen vendues en trop, plus d’e-mails d’excuses.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__inv-h">
                      <p class="fmstr-cmp-foof-flow__inv-h-title">Inventaire · Croissant aux amandes</p>
                      <span class="fmstr-cmp-foof-flow__inv-h-toggle"
                        >Option épuisé<span class="fmstr-cmp-foof-flow__inv-toggle-track"></span
                      ></span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__inv-table">
                      <span class="fmstr-cmp-foof-flow__inv-th">Variante</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Stock</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Statut</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">Petit</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">10</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >ACTIF</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td">Moyen</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">5</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >ACTIF</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">Grand</span>
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">0</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--out"
                          >ÉPUISÉ</span
                        ></span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">4</span>Étape 4
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Publiez, connectez Stripe ou PayPal, et regardez les commandes arriver
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Connectez votre compte Stripe ou PayPal dans Intégrations (un clic, sans clé d’API à coller).
                    Publiez le formulaire, partagez le lien, intégrez-le ou ajoutez un QR code sur un flyer. Chaque
                    commande apparaît dans l’onglet Envois avec la variante choisie, la quantité, les coordonnées du
                    client et le statut du paiement.
                    <strong>Exportez en CSV pour transmettre à la cuisine les commandes du jour.</strong>
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <p class="fmstr-cmp-foof-flow__sub-h">Envois · Aujourd’hui</p>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Anita Sharma</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">2 × Croissant aux amandes (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">9,00 $</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAYÉ</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Rohit Tewari</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Nature (S)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">3,50 $</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAYÉ</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Priya Gupta</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Amande (S) + 1 × Nature (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">8,00 $</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAYÉ</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-wnt">
          <div class="fmstr-cmp-foof-wnt__container">
            <div class="fmstr-cmp-foof-wnt__header">
              <h2 class="fmstr-cmp-foof-wnt__h2">
                Quand un bon de commande gratuit suffit, et quand il vous faut une boutique
              </h2>
              <p class="fmstr-cmp-foof-wnt__sub">
                Un bon de commande n’est pas une boutique. La plupart des vendeurs n’ont pas besoin de boutique dès le
                premier jour. Voici un cadrage honnête :
              </p>
            </div>
            <div class="fmstr-cmp-foof-wnt__grid">
              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--good">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="3 8 6.5 11.5 13 5" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">Un bon de commande Formester est le bon outil quand :</h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous recevez moins d’environ 200 commandes par mois, surtout sur mesure, à la demande ou par
                    fournées (une vente du vendredi, un lot d’œuvres d’art mensuel, une collecte de fonds de classe).
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Votre catalogue est assez petit pour tenir dans votre tête : moins de 30 références, souvent moins
                    de 10.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous prenez des précommandes, des acomptes ou des paiements ponctuels plus souvent que des ventes
                    de produits standard.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous vendez déjà sur les réseaux sociaux ou par message privé et vous voulez un lien de paiement,
                    pas une vitrine.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Il vous faut un champ personnalisé (un brief, l’import d’une photo de référence, une date de
                    retrait) qu’une boutique prête à l’emploi ne propose pas.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous voulez les données de commande dans un tableur ou un CRM, pas dans un tableau de bord
                    e-commerce distinct.
                  </li>
                </ul>
              </div>

              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--bad">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M11 5L5 11M5 5l6 6" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    Une vraie boutique (Shopify, WooCommerce, BigCommerce) est le bon outil quand :
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous vendez tous les jours, avec des centaines de références standard qui demandent une barre de
                    recherche et des pages de catégories.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous expédiez du stock physique et avez besoin de tarifs de livraison calculés via les API des
                    transporteurs, d’impression d’étiquettes et d’intégrations d’entrepôt.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous vendez à l’international, avec plusieurs devises, plusieurs langues et des règles fiscales
                    locales.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vous gérez des abonnements, de la facturation récurrente ou des adhésions à grande échelle.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Il vous faut un catalogue orienté SEO où chaque produit a sa propre page indexable.
                  </li>
                </ul>
              </div>
            </div>
            <p class="fmstr-cmp-foof-wnt__final">
              Si votre activité figure dans la deuxième liste, lancez une vraie boutique. Si vous êtes dans la première,
              <strong
                >un bon de commande gratuit vous permet d’encaisser en un après-midi plutôt qu’en un week-end</strong
              >, et vous passerez à une boutique quand le volume le justifiera.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cmp">
          <div class="fmstr-cmp-foof-cmp__container">
            <div class="fmstr-cmp-foof-cmp__header">
              <h2 class="fmstr-cmp-foof-cmp__h2">Comparatif des bons de commande gratuits</h2>
              <p class="fmstr-cmp-foof-cmp__sub">
                Les chiffres sont ceux de l’offre gratuite réelle de chaque éditeur, à jour en juin 2026.
              </p>
            </div>
            <div class="fmstr-cmp-foof-cmp__scroll">
              <table class="fmstr-cmp-foof-cmp__table">
                <thead>
                  <tr>
                    <th>Fonctionnalité</th>
                    <th class="fmstr-cmp-foof-cmp__col-us">Formester (gratuit)</th>
                    <th>Google Forms</th>
                    <th>Jotform (Starter gratuit)</th>
                    <th>Typeform (gratuit)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Stripe / PayPal natifs</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Stripe, PayPal, Authorize.Net</td>
                    <td>Aucun, il faut un module complémentaire ou un lien de paiement</td>
                    <td>Stripe, PayPal, Square (Bronze et plus)</td>
                    <td>Stripe uniquement, avec les offres payantes</td>
                  </tr>
                  <tr>
                    <td>Variantes de produit (taille, couleur)</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Dans une seule fiche produit, en natif</td>
                    <td>Pas de champ produit natif</td>
                    <td>Liste de produits avec variantes</td>
                    <td>Choix par image, pas un vrai champ produit</td>
                  </tr>
                  <tr>
                    <td>Stock par variante + option épuisé</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Oui, inclus gratuitement</td>
                    <td>Non</td>
                    <td>Limites de stock à partir de Bronze</td>
                    <td>Pas de gestion de stock native</td>
                  </tr>
                  <tr>
                    <td>Import de fichiers par l’acheteur</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">100 Mo avec l’offre gratuite</td>
                    <td>Oui, connexion Google obligatoire</td>
                    <td>100 Mo en gratuit, 1 Go par compte</td>
                    <td>10 Mo en gratuit</td>
                  </tr>
                  <tr>
                    <td>Plafond de commandes de l’offre gratuite</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Réponses et formulaires illimités</td>
                    <td>Illimité, sans paiements natifs</td>
                    <td>100 par mois, 10 envois avec paiement</td>
                    <td>10 réponses par mois</td>
                  </tr>
                  <tr>
                    <td>Marque retirée en gratuit</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Non (Personal 13 $/mois)</td>
                    <td>s. o.</td>
                    <td>Non (offres payantes)</td>
                    <td>Non (offres payantes)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-foof-cmp__src">
              Sources : pages tarifaires des éditeurs ; chiffres à jour en juin 2026.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-uc">
          <div class="fmstr-cmp-foof-uc__container">
            <div class="fmstr-cmp-foof-uc__header">
              <h2 class="fmstr-cmp-foof-uc__h2">
                Six activités qui utilisent déjà un bon de commande Formester gratuit
              </h2>
              <p class="fmstr-cmp-foof-uc__sub">
                Toutes fonctionnent avec l’offre gratuite, sans plafond de commandes.
              </p>
            </div>
            <div class="fmstr-cmp-foof-uc__grid">
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🥐</span>
                <h3 class="fmstr-cmp-foof-uc__title">Boulangerie et commandes de gâteaux sur mesure</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Précommandes du vendredi pour les croissants, gâteaux du week-end avec variantes de taille et de
                  glaçage, stock par parfum pour ne pas promettre de babka que vous ne pouvez pas cuire. Les clients
                  paient avant que le four ne chauffe.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎨</span>
                <h3 class="fmstr-cmp-foof-uc__title">Commandes d’art et tirages sur mesure</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Un champ de demande personnalisée, l’import d’une image de référence, une variante de prix de base et
                  un acompte prélevé à l’envoi. Le solde est réglé via un second lien une fois la pièce cadrée.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">📸</span>
                <h3 class="fmstr-cmp-foof-uc__title">Réservations de séances photo</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Formules A / B / C en variantes, un champ d’options pour des retouches supplémentaires, un sélecteur
                  de date pour la séance et un acompte de 50 % par Stripe. La réservation et l’acompte se font dans un
                  seul formulaire.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">👕</span>
                <h3 class="fmstr-cmp-foof-uc__title">Commandes de t-shirts et de merchandising personnalisés</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Variantes de taille et de couleur dans une seule fiche produit, stock par taille pour que les Moyen ne
                  disparaissent pas, import facultatif d’un logo pour les impressions personnalisées. Un seul export CSV
                  part directement chez l’imprimeur.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🍱</span>
                <h3 class="fmstr-cmp-foof-uc__title">Précommandes de repas pour bureaux ou écoles</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Le menu de mardi publié le dimanche soir, parents ou collègues choisissent plats et accompagnements
                  avec la quantité, paiement à l’envoi, un seul CSV en cuisine à 9 h le mardi.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎒</span>
                <h3 class="fmstr-cmp-foof-uc__title">Collectes de fonds scolaires et associations de parents</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Dons par paliers avec un plafond de stock par palier pour que les récompenses en édition limitée se
                  ferment toutes seules, champ nom du parent et classe pour la remise, un seul lien à partager dans le
                  groupe de discussion de la classe.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-tpl">
          <div class="fmstr-cmp-foof-tpl__container">
            <div class="fmstr-cmp-foof-tpl__header">
              <h2 class="fmstr-cmp-foof-tpl__h2">Modèles de bon de commande gratuits, prêts à cloner</h2>
              <p class="fmstr-cmp-foof-tpl__sub">
                Ouvrez un modèle, cliquez sur « Utiliser le modèle », et le formulaire arrive dans votre compte avec le
                champ produit, les variantes et la logique conditionnelle déjà en place. Remplacez les produits par les
                vôtres et publiez. Les modèles sont en anglais.
              </p>
            </div>
            <div class="fmstr-cmp-foof-tpl__grid">
              <a :href="lp('/templates/product-order-form-33229/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--gen">
                  <span class="fmstr-cmp-foof-tpl__emoji">🛍️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">DÉMARRAGE</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Commande produit</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Product Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Le modèle de base avec Catalogue de produits, variantes, stock et Stripe déjà configurés.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Utiliser le modèle →</span>
                </div></a
              >

              <a :href="lp('/templates/bakery-order-form-33214/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--bake">
                  <span class="fmstr-cmp-foof-tpl__emoji">🥐</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill" style="color: #7c2d12">ALIMENTATION</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Boulangerie</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Bakery Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Créneau de retrait, stock par parfum, variantes de taille et de glaçage.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Utiliser le modèle →</span>
                </div></a
              >

              <a :href="lp('/templates/apparel-order-form-32860/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--apparel">
                  <span class="fmstr-cmp-foof-tpl__emoji">👕</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">VÊTEMENTS</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Vêtements</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Apparel Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Variantes de taille et de couleur sur une seule fiche de t-shirt, stock par taille.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Utiliser le modèle →</span>
                </div></a
              >

              <a :href="lp('/templates/custom-sweatshirt-order-form-32862/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--sweat">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎽</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">SUR MESURE</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Sweat personnalisé</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Custom Sweatshirt Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">Import de logo, acompte, flux de commande sur mesure.</p>
                  <span class="fmstr-cmp-foof-tpl__cta">Utiliser le modèle →</span>
                </div></a
              >

              <a :href="lp('/templates/fundraiser-order-form-32857/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--fund">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎗️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">COLLECTE DE FONDS</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Collecte de fonds</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Fundraiser Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Dons par paliers, stock par palier, champs d’expédition des récompenses.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Utiliser le modèle →</span>
                </div></a
              >

              <a :href="lp('/templates/photo-order-form-33236/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--school">
                  <span class="fmstr-cmp-foof-tpl__emoji">📸</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">ÉCOLE</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Jour de la photo</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Photo Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Formules en variantes, options supplémentaires et modes de livraison.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Utiliser le modèle →</span>
                </div></a
              >
            </div>
            <div class="fmstr-cmp-foof-tpl__more-wrap">
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-tpl__more"
                >Voir tous les modèles de bon de commande (en anglais)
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
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cta">
          <div class="fmstr-cmp-foof-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-foof-cta__container">
            <span class="fmstr-cmp-foof-cta__eyebrow"
              ><span class="fmstr-cmp-foof-cta__eyebrow-dot"></span>PREMIÈRE COMMANDE EN MOINS D’UNE MINUTE</span
            >
            <h2 class="fmstr-cmp-foof-cta__h2">Encaissez votre première commande dès aujourd’hui</h2>
            <p class="fmstr-cmp-foof-cta__sub">
              Gratuit pour un nombre illimité de commandes, sans carte bancaire, Stripe et PayPal se connectent en moins
              d’une minute.
            </p>
            <p class="fmstr-cmp-foof-cta__meta">
              Formulaires illimités inclus · marque retirable avec Personal à 13 $ par mois.
            </p>
            <div class="fmstr-cmp-foof-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=fr" class="fmstr-cmp-foof-cta__primary"
                >Créer un bon de commande gratuit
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
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-cta__secondary"
                >Voir les modèles de bon de commande (en anglais)</a
              >
            </div>
            <div class="fmstr-cmp-foof-cta__stats">
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">Illimité</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Commandes gratuites</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">3</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Passerelles de paiement</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">0 $</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Frais Formester</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">100 Mo</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Imports de fichiers</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-faq">
          <div class="fmstr-cmp-foof-faq__container">
            <div class="fmstr-cmp-foof-faq__header">
              <h2 class="fmstr-cmp-foof-faq__h2">Questions fréquentes sur les bons de commande gratuits</h2>
              <p class="fmstr-cmp-foof-faq__sub">
                Des réponses franches sur les frais, les prestataires de paiement, le stock et ce que propose l’offre
                gratuite.
              </p>
            </div>
            <div class="fmstr-cmp-foof-faq__list">
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Accepter des paiements avec ce formulaire est-il vraiment gratuit ?<span
                    class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Oui, côté créateur de formulaires. Formester ne prélève ni frais de transaction ni pourcentage sur les
                  commandes. Vous payez les frais habituels de Stripe ou de PayPal sur chaque paiement (ils sont fixés
                  par Stripe et PayPal, pas par Formester), et Formester reste gratuit quel que soit le nombre de
                  commandes payées que vous recevez.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Ai-je besoin d’un compte Stripe ou PayPal ?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Oui. Formester ne traite pas l’argent, c’est le prestataire de paiement qui le fait. Vous connectez un
                  compte Stripe, PayPal ou Authorize.Net existant dans l’onglet Intégrations. Si vous n’en avez pas,
                  Stripe et PayPal permettent tous deux d’ouvrir un compte en 10 minutes environ ; il vous faut
                  seulement un compte bancaire et une pièce d’identité personnelle ou professionnelle de base.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Quels sont les frais des prestataires de paiement ?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Stripe et PayPal publient chacun un tarif standard (souvent environ 2,9 % plus 30 cents par paiement
                  par carte réussi aux États-Unis, avec des tarifs différents à l’international et selon le type de
                  compte). Le montant exact dépend de votre pays, du type de carte et de votre compte. Formester ne
                  prend aucune commission en plus : vous payez le tarif publié par le prestataire.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Puis-je vendre des produits numériques ?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Oui, avec une solution de contournement. Formester n’héberge pas de téléchargements numériques.
                  Utilisez le bon de commande pour encaisser le paiement, puis envoyez le fichier en pièce jointe de la
                  réponse automatique, ou collez un lien Google Drive / Dropbox / S3 dans la page de remerciement ou
                  l’e-mail de confirmation. Pour des ventes numériques à gros volume avec clés de licence ou DRM, un
                  outil spécialisé est mieux adapté.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Comment suivre mon stock ?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Ouvrez l’onglet Inventaire d’un produit dans le champ Catalogue de produits. Définissez un stock pour
                  le produit ou pour une variante précise. Activez <em>désactiver si épuisé</em> et le choix se grise
                  dès que la dernière unité est réservée. Le stock se met à jour en temps réel : deux acheteurs sur le
                  même formulaire ne peuvent pas réserver tous deux la dernière unité.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Le formulaire peut-il calculer les taxes et la livraison ?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Oui, grâce au bloc Champs calculés. Ajoutez un taux de taxe en pourcentage, des frais de livraison
                  forfaitaires ou un tarif de livraison par paliers selon le montant total de la commande. Vous pouvez
                  aussi ajouter des codes de réduction (pourcentage ou montant fixe). Le total général se met à jour en
                  direct pendant que l’acheteur remplit le formulaire, donc le montant du bouton Payer correspond au
                  montant prélevé.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Y a-t-il une limite au nombre de commandes que je peux recevoir ?<span
                    class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Non. L’offre gratuite inclut des envois illimités, donc chaque commande arrive dans votre tableau de
                  bord. Les offres payantes ajoutent des fonctions comme le retrait de la marque, la logique
                  conditionnelle et l’accès à l’API.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Les clients peuvent-ils commander plusieurs articles en un seul envoi ?<span
                    class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Oui. Le champ Catalogue de produits est conçu pour les commandes multi-articles. L’acheteur choisit un
                  produit et ses variantes, indique la quantité, l’ajoute à la commande et continue ses achats. Le
                  récapitulatif affiche chaque ligne, le sous-total, les éventuelles lignes de réduction et de taxe, et
                  le total général. Un seul paiement règle toute la commande.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-rel">
          <div class="fmstr-cmp-foof-rel__container">
            <div class="fmstr-cmp-foof-rel__header">
              <h2 class="fmstr-cmp-foof-rel__h2">Fonctions et guides associés</h2>
              <p class="fmstr-cmp-foof-rel__sub">Des pages détaillées sur tout ce que touche le bon de commande.</p>
            </div>
            <div class="fmstr-cmp-foof-rel__grid">
              <a :href="lp('/features/product-order-form/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M3 9h18M7 14h4" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Fonction Bon de commande de produits (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">La page détaillée sur le formulaire de commande de produits.</p>
                </div></a
              >
              <a :href="lp('/features/online-payments/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Fonction Paiements en ligne (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">
                    Toutes les intégrations de prestataires de paiement et leur connexion.
                  </p>
                </div></a
              >
              <a :href="lp('/integrations/stripe/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #635bff;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                    font-weight: 700;
                    font-size: 11.5px;
                    letter-spacing: -0.04em;
                    color: #fff;
                  "
                  >stripe</span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Intégration Stripe (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">À quoi ressemble la connexion à Stripe.</p>
                </div></a
              >
              <a :href="lp('/integrations/paypal/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #003087;
                    color: #fff;
                    font-style: italic;
                    font-weight: 900;
                    font-size: 17px;
                    letter-spacing: -0.04em;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                  "
                  ><span style="color: #fff">P</span><span style="color: #009cde">P</span></span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Intégration PayPal (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">À quoi ressemble la connexion à PayPal.</p>
                </div></a
              >
              <a :href="lp('/features/calculating-fields/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0M8 19h2M12 19h2M16 19h0" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Champs calculés (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Totaux de ligne en direct, réductions, taxes, livraison.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 7h6l4 5-4 5H4M14 12h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Logique conditionnelle (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Afficher et masquer des champs selon les choix de l’acheteur.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Formulaires avec import de fichiers (en anglais)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Images de référence, briefs, fichiers de conception.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Tarifs</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Plafonds de réponses et ce qu’ajoute chaque offre payante.</p>
                </div></a
              >
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/bon-de-commande/'
const TITLE = 'Créer un bon de commande en ligne gratuit | Formester'
const DESCRIPTION =
  'Créez un bon de commande en ligne gratuit avec Stripe et PayPal intégrés. Variantes, stock par variante, import de fichiers, 100 commandes gratuites par mois.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const faqList = [
  {
    header: 'Accepter des paiements avec ce formulaire est-il vraiment gratuit ?',
    body: 'Oui, côté créateur de formulaires. Formester ne prélève ni frais de transaction ni pourcentage sur les commandes. Vous payez les frais habituels de Stripe ou de PayPal sur chaque paiement (ils sont fixés par Stripe et PayPal, pas par Formester), et Formester reste gratuit quel que soit le nombre de commandes payées que vous recevez.',
  },
  {
    header: 'Ai-je besoin d’un compte Stripe ou PayPal ?',
    body: 'Oui. Formester ne traite pas l’argent, c’est le prestataire de paiement qui le fait. Vous connectez un compte Stripe, PayPal ou Authorize.Net existant dans l’onglet Intégrations. Si vous n’en avez pas, Stripe et PayPal permettent tous deux d’ouvrir un compte en 10 minutes environ ; il vous faut seulement un compte bancaire et une pièce d’identité personnelle ou professionnelle de base.',
  },
  {
    header: 'Quels sont les frais des prestataires de paiement ?',
    body: 'Stripe et PayPal publient chacun un tarif standard (souvent environ 2,9 % plus 30 cents par paiement par carte réussi aux États-Unis, avec des tarifs différents à l’international et selon le type de compte). Le montant exact dépend de votre pays, du type de carte et de votre compte. Formester ne prend aucune commission en plus : vous payez le tarif publié par le prestataire.',
  },
  {
    header: 'Puis-je vendre des produits numériques ?',
    body: 'Oui, avec une solution de contournement. Formester n’héberge pas de téléchargements numériques. Utilisez le bon de commande pour encaisser le paiement, puis envoyez le fichier en pièce jointe de la réponse automatique, ou collez un lien Google Drive / Dropbox / S3 dans la page de remerciement ou l’e-mail de confirmation. Pour des ventes numériques à gros volume avec clés de licence ou DRM, un outil spécialisé est mieux adapté.',
  },
  {
    header: 'Comment suivre mon stock ?',
    body: 'Ouvrez l’onglet Inventaire d’un produit dans le champ Catalogue de produits. Définissez un stock pour le produit ou pour une variante précise. Activez « désactiver si épuisé » et le choix se grise dès que la dernière unité est réservée. Le stock se met à jour en temps réel : deux acheteurs sur le même formulaire ne peuvent pas réserver tous deux la dernière unité.',
  },
  {
    header: 'Le formulaire peut-il calculer les taxes et la livraison ?',
    body: 'Oui, grâce au bloc Champs calculés. Ajoutez un taux de taxe en pourcentage, des frais de livraison forfaitaires ou un tarif de livraison par paliers selon le montant total de la commande. Vous pouvez aussi ajouter des codes de réduction (pourcentage ou montant fixe). Le total général se met à jour en direct pendant que l’acheteur remplit le formulaire, donc le montant du bouton Payer correspond au montant prélevé.',
  },
  {
    header: 'Y a-t-il une limite au nombre de commandes que je peux recevoir ?',
    body: 'Non. L’offre gratuite inclut des envois illimités, donc chaque commande arrive dans votre tableau de bord. Les offres payantes ajoutent des fonctions comme le retrait de la marque, la logique conditionnelle et l’accès à l’API.',
  },
  {
    header: 'Les clients peuvent-ils commander plusieurs articles en un seul envoi ?',
    body: 'Oui. Le champ Catalogue de produits est conçu pour les commandes multi-articles. L’acheteur choisit un produit et ses variantes, indique la quantité, l’ajoute à la commande et continue ses achats. Le récapitulatif affiche chaque ligne, le sous-total, les éventuelles lignes de réduction et de taxe, et le total général. Un seul paiement règle toute la commande.',
  },
]

const howToSteps = [
  {
    name: 'Glissez le champ Catalogue de produits',
    text: 'Ouvrez le créateur, repérez Catalogue de produits dans la liste des champs à gauche et déposez-le sur le canevas. Ce seul champ contient toute votre gamme.',
  },
  {
    name: 'Ajoutez produits, variantes et prix',
    text: 'Cliquez sur le champ pour ouvrir l’éditeur de produits. Pour chaque article, ajoutez un nom, une image, une description et un prix unitaire. Ajoutez des variantes de taille, de couleur, de saveur ou de finition.',
  },
  {
    name: 'Définissez le stock par variante et activez l’option épuisé',
    text: 'Ouvrez l’onglet Inventaire. Définissez un stock pour le produit ou pour une variante précise. Activez « désactiver si épuisé » pour que le choix se grise dès que la dernière unité est réservée.',
  },
  {
    name: 'Publiez et connectez Stripe ou PayPal',
    text: 'Connectez votre compte Stripe ou PayPal dans Intégrations (un clic, sans clé d’API). Publiez le formulaire, partagez le lien, intégrez-le ou ajoutez un QR code. Chaque commande apparaît dans l’onglet Envois.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-13T04:48:48.837Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'bon de commande en ligne, créer un bon de commande, bon de commande gratuit, formulaire de commande, formulaire de commande Stripe, formulaire de commande PayPal',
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
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: TITLE,
        headline: TITLE,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'fr',
        description: DESCRIPTION,
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
          { '@type': 'ListItem', position: 2, name: TITLE, item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        '@type': 'SoftwareApplication',
        url: PAGE_URL,
        name: 'Créateur de bon de commande en ligne gratuit Formester',
        inLanguage: 'fr',
        offers: [
          {
            '@type': 'Offer',
            name: 'Free',
            url: 'https://formester.com/fr/tarifs/',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'Personal',
            url: 'https://formester.com/fr/tarifs/',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@type': 'Organization',
          name: 'Formester',
          url: 'https://formester.com/',
          logo: { '@type': 'ImageObject', url: 'https://formester.com/logo.png' },
        },
        description:
          'Créateur de bon de commande en ligne gratuit avec Stripe, PayPal et Authorize.Net en natif. Variantes de produits avec stock par variante, import de fichiers, champs conditionnels, commandes payées illimitées.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'fr',
        mainEntity: faqList.map(({ header, body }) => ({
          '@type': 'Question',
          name: header,
          acceptedAnswer: { '@type': 'Answer', text: body },
        })),
      },
      {
        '@id': `${PAGE_URL}#howto`,
        '@type': 'HowTo',
        name: 'Comment créer un bon de commande en ligne avec paiement et gestion du stock',
        inLanguage: 'fr',
        totalTime: 'PT15M',
        step: howToSteps.map(({ name, text }, i) => ({ '@type': 'HowToStep', position: i + 1, name, text })),
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/free-online-order-form-creator.css"></style>
