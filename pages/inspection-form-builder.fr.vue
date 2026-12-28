<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-hero">
          <div class="fmstr-cmp-ifb-hero__container">
            <div class="fmstr-cmp-ifb-hero__content">
              <span class="fmstr-cmp-ifb-hero__badge"
                ><span class="fmstr-cmp-ifb-hero__badge-dot"></span>Gratuit pour toujours. Fonctionne hors ligne.</span
              >
              <h1 class="fmstr-cmp-ifb-hero__h1">
                Une application d’inspection qui fonctionne en sous-sol, sur les toits et trois étages
                <span class="fmstr-cmp-ifb-hero__h1-accent">sous terre</span>
              </h1>
              <p class="fmstr-cmp-ifb-hero__sub">
                Les inspecteurs ne remplissent pas leurs formulaires derrière un bureau. Formester est une application
                d’inspection : elle se charge une seule fois, fonctionne entièrement hors ligne sur Android, iOS,
                tablettes et ordinateurs portables, et se synchronise dès que la connexion revient. Aucune donnée perdue
                quand le réseau coupe.
              </p>
              <div class="fmstr-cmp-ifb-hero__ctas">
                <a class="fmstr-cmp-ifb-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=fr"
                  >Créer un formulaire d’inspection gratuit</a
                >
                <a class="fmstr-cmp-ifb-hero__cta-secondary" :href="lp('/templates/categories/inspection-forms/')"
                  >Voir plus de 40 modèles d’inspection (en anglais)</a
                >
              </div>
              <div class="fmstr-cmp-ifb-hero__trust">
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Hors ligne sur tous les appareils</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Photos prises sur le terrain</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Synchronisation automatique au retour du réseau</span
                >
              </div>
            </div>

            <div class="fmstr-cmp-ifb-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-ifb-hero__device">
                <div class="fmstr-cmp-ifb-hero__screen">
                  <div class="fmstr-cmp-ifb-hero__status">
                    <span>9 h 47 · Site B-12</span>
                    <span class="fmstr-cmp-ifb-hero__status-meta fmstr-cmp-ifb-hero__status-meta--offline"
                      ><svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M1 1l14 14M5 11.5a4 4 0 0 1 4-1.3M2.5 8a8 8 0 0 1 6.3-2.5" /></svg
                      >HORS LIGNE</span
                    >
                  </div>
                  <h3 class="fmstr-cmp-ifb-hero__form-h">Ronde de sécurité quotidienne</h3>
                  <p class="fmstr-cmp-ifb-hero__form-sub">
                    12 sur 15 terminés · Synchronisation automatique au retour du réseau
                  </p>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Échafaudage étiqueté et inspecté</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:31</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Contrôle des EPI</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:34</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check fmstr-cmp-ifb-hero__check--fail">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--fail"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M11 5L5 11M5 5l6 6" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Étiquette de l’extincteur périmée</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:41</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__photo">
                    <span class="fmstr-cmp-ifb-hero__photo-icon"
                      ><svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="6" width="20" height="14" rx="2" />
                        <circle cx="12" cy="13" r="3.5" />
                        <path d="M9 6l1.5-2.5h3L15 6" /></svg></span
                    >2 photos prises · 4,1 Mo en attente
                  </div>
                  <div class="fmstr-cmp-ifb-hero__sign">
                    <span class="fmstr-cmp-ifb-hero__sign-label">VISA DU CHEF DE CHANTIER</span>
                    <span class="fmstr-cmp-ifb-hero__sign-name">J. Patel</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__queue">
                    <span class="fmstr-cmp-ifb-hero__queue-num">3</span>envois en attente de synchronisation
                  </div>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--sync">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                Synchronisation automatique en wifi
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--offline">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="6" y="3" width="12" height="18" rx="2" /></svg
                ></span>
                Installable comme une application
              </div>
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
        <section class="fmstr-cmp-ifb-mh">
          <div class="fmstr-cmp-ifb-mh__container">
            <div class="fmstr-cmp-ifb-mh__header">
              <h2 class="fmstr-cmp-ifb-mh__h2">Les 4 choses qu’un formulaire d’inspection doit savoir faire</h2>
              <p class="fmstr-cmp-ifb-mh__sub">
                La plupart des créateurs de formulaires échouent sur l’un de ces points. Vérifiez avant de vous engager.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-mh__grid">
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">
                    Fonctionne entièrement hors ligne, se synchronise automatiquement
                  </h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Le formulaire se charge une fois, puis fonctionne sans internet. L’inspecteur continue d’avancer.
                    Les envois restent en attente sur l’appareil et se synchronisent dès que la connexion revient. Les
                    formulaires hors ligne de Formester fonctionnent sur Android, iOS, tablettes et ordinateurs
                    portables, et s’installent comme une application depuis le lien de partage.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Prise de photo avec l’appareil, pas seulement un import</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Touchez le champ, l’appareil photo s’ouvre, prenez la photo, joignez-la. Le champ d’import de
                    fichiers de Formester inclut la prise de photo directe, avec des types de fichiers et des tailles
                    maximales définis par l’administrateur (jusqu’à 100 Mo avec Free, 1 Go avec Personal, 50 Go avec
                    Business).
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Une logique conditionnelle qui masque ce qui ne sert pas</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Un point non conforme doit déclencher une question de suivi. Un point conforme doit faire sauter les
                    dix champs suivants. Formester propose la logique conditionnelle avec toutes les offres, y compris
                    l’offre gratuite : une inspection complète de 60 champs se parcourt comme un formulaire de 12
                    champs.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Horodatage, contexte GPS et piste d’audit claire</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Chaque envoi porte un horodatage. Ajoutez des champs de localisation pour les coordonnées GPS.
                    Ajoutez une signature électronique pour l’inspecteur et le client. Exportez le tout en PDF pour le
                    dossier d’audit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-bs">
          <div class="fmstr-cmp-ifb-bs__container">
            <div class="fmstr-cmp-ifb-bs__header">
              <h2 class="fmstr-cmp-ifb-bs__h2">Créez votre premier formulaire d’inspection en 5 minutes</h2>
              <p class="fmstr-cmp-ifb-bs__sub">
                D’un prompt IA à un formulaire en ligne, installable et utilisable hors ligne, le temps de se servir un
                café.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-bs__steps">
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Partez d’un prompt, d’un texte collé ou d’un PDF</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Saisissez
                    <em>inspection de sécurité quotidienne d’un chantier, 15 contrôles, une photo par anomalie</em> dans
                    le créateur de formulaires IA. Ou collez votre liste de contrôle papier. Ou importez le PDF de la
                    fiche d’inspection de l’an dernier. Formester génère la structure en moins d’une minute.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Ajoutez des champs photo et signature</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Ajoutez un champ d’import de fichiers avec prise de photo pour chaque contrôle qui demande une
                    preuve visuelle. Ajoutez un champ Signature pour le visa final. Définissez, champ par champ, les
                    types de fichiers et les tailles maximales contrôlés par l’administrateur.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Configurez la logique conditionnelle</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Ouvrez Logique. Choisissez une question. Affichez ou masquez la section suivante selon la réponse.
                    <em>Si l’état de la vanne = défaillant, afficher : photo, gravité, action menée, échéance.</em>
                    C’est tout.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Ajoutez la piste d’audit</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Ajoutez un champ date et heure à remplissage automatique. Ajoutez un champ pour le nom de
                    l’inspecteur. Ajoutez un champ de localisation si vous avez besoin des coordonnées GPS. Placez une
                    page d’accueil avec le périmètre de l’inspection et une page de remerciement avec l’option d’envoi
                    automatique du PDF.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">5</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Publiez et partagez</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Cliquez sur Publier. Récupérez le QR code (téléchargeable en JPEG, SVG ou PNG). Collez-le sur le
                    tableau de bord du camion, sur le porte-bloc ou sur le panneau d’affichage du chantier. Les
                    inspecteurs le scannent, installent l’application et travaillent hors ligne toute la journée.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-ind">
          <div class="fmstr-cmp-ifb-ind__container">
            <div class="fmstr-cmp-ifb-ind__header">
              <h2 class="fmstr-cmp-ifb-ind__h2">Les secteurs concernés</h2>
              <p class="fmstr-cmp-ifb-ind__sub">Partout où le porte-bloc rencontre la météo.</p>
            </div>
            <div class="fmstr-cmp-ifb-ind__grid">
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--construct"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 21h16M6 21V9l6-4 6 4v12M10 21v-6h4v6" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Sécurité sur les chantiers</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Causeries sécurité quotidiennes, rondes de chantier hebdomadaires, déclarations de presque-accidents,
                  analyses de sécurité par tâche. Une photo par danger, un repère GPS sur place, la signature du chef de
                  chantier.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--property"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 12l9-9 9 9M5 10v10h14V10" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Gestion immobilière</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  États des lieux d’entrée et de sortie, contrôles périodiques des logements, entretien des parties
                  communes. Pièce par pièce, avec photos des dégâts et signature du locataire à la sortie.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--food"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M18 8a6 6 0 0 1-12 0M6 8h12v12H6z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Sécurité alimentaire et restauration</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Relevés de température quotidiens, audits hebdomadaires de sécurité alimentaire, listes de contrôle du
                  nettoyage. Modèles par poste avec photos obligatoires des relevés de frigo, rangés dans le dossier
                  d’audit.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--vehicle"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="10" width="20" height="8" rx="2" />
                    <circle cx="7" cy="20" r="2" />
                    <circle cx="17" cy="20" r="2" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Inspection de véhicules et de flottes</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Contrôles avant départ, relevés des dégâts après trajet, audits d’entretien périodiques. Le conducteur
                  remplit sur son téléphone, avec photos des pneus et du compteur et sa signature : le dispatch le voit
                  avant que le camion parte.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--mfg"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 19h18l-2-14-5 6-4-4-3 4-4 2z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Contrôle qualité en production</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Contrôles qualité en bord de ligne, audits d’équipements, rondes 5S, inspections de lots. Des sections
                  conditionnelles pour chaque poste, une photo comme preuve pour chaque non-conformité.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--health"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 4v16M4 12h16" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Contrôles en établissements de santé</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Propreté pièce par pièce, sécurité des équipements, rondes de prévention des infections. Envois
                  horodatés, signature électronique de l’auditeur, export PDF pour le classeur de conformité.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-tpl">
          <div class="fmstr-cmp-ifb-tpl__container">
            <div class="fmstr-cmp-ifb-tpl__header">
              <h2 class="fmstr-cmp-ifb-tpl__h2">8 modèles d’inspection prêts à l’emploi</h2>
              <p class="fmstr-cmp-ifb-tpl__sub">
                Chacun s’ouvre, se personnalise et se publie en moins de cinq minutes. Tous fonctionnent hors ligne sur
                l’application mobile. Les modèles sont en anglais.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-tpl__grid">
              <a :href="lp('/templates/job-site-inspection-form-25351/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏗️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Inspection de chantier</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Ronde quotidienne sur un chantier.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/construction-safety-violation-form/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">⚠️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Infraction à la sécurité</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Registre des presque-accidents et des dangers.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/vehicle-inspection-checklist/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚚</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Liste de contrôle d’un véhicule</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Contrôle du véhicule par le conducteur avant un trajet.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/car-inspection-form-25343/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚗</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Inspection de voiture</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Rapport d’état pour une flotte ou un véhicule d’occasion.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/fire-inspection-form-2567/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🧯</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Inspection incendie</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Contrôle des extincteurs, de l’alarme et des issues.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/forklift-inspection-form-25347/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚜</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Inspection de chariot élévateur</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Sécurité de l’équipement avant la prise de poste.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/retail-store-audit-checklist-template/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏪</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Audit de magasin</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Merchandising visuel et exploitation.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
              <a :href="lp('/templates/maintenance-audit-form-23729/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🔧</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Audit de maintenance</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Revue de l’entretien des locaux et des équipements.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Utiliser le modèle →</span></a
              >
            </div>
            <div class="fmstr-cmp-ifb-tpl__more-wrap">
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-tpl__more"
                >Voir tous les modèles de formulaire d’inspection (en anglais)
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
        <section class="fmstr-cmp-ifb-cmp">
          <div class="fmstr-cmp-ifb-cmp__container">
            <div class="fmstr-cmp-ifb-cmp__header">
              <h2 class="fmstr-cmp-ifb-cmp__h2">Comparez les fonctions qui comptent vraiment sur le terrain</h2>
              <p class="fmstr-cmp-ifb-cmp__sub">
                Fonctionnement hors ligne, prise de photo, logique conditionnelle, réalité de l’offre gratuite.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-cmp__scroll">
              <table class="fmstr-cmp-ifb-cmp__table">
                <thead>
                  <tr>
                    <th>Fonction</th>
                    <th class="fmstr-cmp-ifb-cmp__col-us">Formester</th>
                    <th>Jotform</th>
                    <th>SafetyCulture (iAuditor)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Entièrement hors ligne sur téléphone, tablette et ordinateur portable</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Oui, installable comme une application sur Android, iOS, tablettes et ordinateurs portables
                    </td>
                    <td>Hors ligne uniquement via l’application Jotform Mobile Forms</td>
                    <td>Oui, application mobile native</td>
                  </tr>
                  <tr>
                    <td>Prise de photo dans les champs du formulaire</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Oui, prise de photo intégrée à l’import de fichiers</td>
                    <td>Oui, via l’application mobile</td>
                    <td>Oui</td>
                  </tr>
                  <tr>
                    <td>Logique conditionnelle</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Oui, afficher et masquer avec Free, avancée à partir de {{ personalPrice }}/mois
                    </td>
                    <td>Oui, incluse dans l’offre gratuite</td>
                    <td>Oui, offres payantes</td>
                  </tr>
                  <tr>
                    <td>Offre gratuite</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Formulaires illimités, réponses illimitées, créateur IA inclus
                    </td>
                    <td>5 formulaires, 100 envois/mois</td>
                    <td>10 inspections/mois, très limité</td>
                  </tr>
                  <tr>
                    <td>Affichage des formulaires pensé d’abord pour le mobile</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Oui, par défaut sur chaque formulaire</td>
                    <td>Oui, application mobile distincte</td>
                    <td>Avant tout une application d’inspection, pas un créateur de formulaires généraliste</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-ifb-cmp__foot">
              Si vous envoyez aussi des formulaires à vos clients, faites des quiz ou encaissez des paiements,
              <strong
                >un créateur de formulaires généraliste comme Formester vous donne un seul outil pour tout.</strong
              >
              Si vous ne faites que des inspections, SafetyCulture est plus spécialisé, mais vous enferme dans des
              workflows réservés à l’inspection.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-wf">
          <div class="fmstr-cmp-ifb-wf__container">
            <div class="fmstr-cmp-ifb-wf__header">
              <h2 class="fmstr-cmp-ifb-wf__h2">Trois workflows tirés du terrain</h2>
              <p class="fmstr-cmp-ifb-wf__sub">Ce que font vraiment les inspecteurs avec Formester le lundi matin.</p>
            </div>
            <div class="fmstr-cmp-ifb-wf__grid">
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Chantier · Quotidien</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Sécurité sur un chantier, contrôle quotidien</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  Le chef de chantier ouvre l’application installée à 6 h 55. Douze contrôles : échafaudage, harnais,
                  trousse de premiers secours, extincteur, signalisation, port des EPI. Chaque anomalie déclenche un
                  champ photo et une liste de gravité grâce à la logique conditionnelle. Le chef signe en bas. Le
                  téléphone n’a pas de réseau au sous-sol. Les envois restent en attente. À midi, le camion revient à
                  portée du réseau, tous les contrôles se synchronisent, le tableau de bord se met à jour, et le
                  responsable voit les deux anomalies avant la réunion de l’après-midi. Utilisez l’<a
                    :href="lp('/integrations/asana/#capabilities')"
                    >intégration Asana (en anglais) pour transformer les contrôles non conformes en tâches Asana
                    suivies</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Sécurité alimentaire · Hebdomadaire</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Sécurité alimentaire en restaurant, audit hebdomadaire</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  Le responsable parcourt la cuisine poste par poste. Les sections conditionnelles ne s’affichent que
                  pour les postes actifs ce jour-là. Les températures des frigos sont relevées avec une photo du
                  thermomètre. Liste de contrôle du nettoyage par zone. Le responsable signe et le PDF automatique part
                  par e-mail au siège et au responsable HSE régional. Il est rangé dans le dossier d’audit pour la
                  prochaine visite de l’inspecteur sanitaire.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Immobilier · Entrée dans les lieux</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Gestion immobilière, état des lieux d’entrée</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  Le gestionnaire et le locataire parcourent le logement pièce par pièce. Chaque pièce est une section
                  conditionnelle : cuisine, salon, chambre un, chambre deux, salle de bains. Les photos des dégâts se
                  joignent directement. Le locataire signe sur l’écran du téléphone à la fin. Les deux parties reçoivent
                  le PDF dans leur boîte mail avant d’être remontées en voiture. Le PDF signé sert d’état des lieux
                  d’entrée dans le dossier du bail.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-testimonials" aria-labelledby="fmstr-cmp-testimonials-h2">
            <div class="fmstr-cmp-testimonials__container">
              <header class="fmstr-cmp-testimonials__header">
                <span class="fmstr-cmp-testimonials__eyebrow">Témoignages</span>
                <h2 class="fmstr-cmp-testimonials__h2" id="fmstr-cmp-testimonials-h2">
                  Ce que disent les équipes de Formester
                </h2>
                <p class="fmstr-cmp-testimonials__sub">
                  Avis réels de G2, Trustpilot et Product Hunt. Les témoignages ont été traduits de l’anglais.
                </p>
                <div class="fmstr-cmp-testimonials__agg" aria-label="Notes moyennes">
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2">G2</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">G2 (11 avis)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp">★</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Trustpilot (24 avis)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph">P</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">5,0</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Product Hunt</span>
                  </span>
                </div>
              </header>
            </div>

            <div class="fmstr-cmp-testimonials__tracks">
              <!-- Row 1: scrolls left -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row">
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester réunit des technologies impressionnantes dans un seul outil facile à utiliser. Le
                      créateur de formulaires IA rend la mise en place très simple : il a réalisé 75 % de mon
                      formulaire, puis j’ai peaufiné les 25 % restants. Avec l’automatisation par agent IA après l’envoi
                      des formulaires, c’est un ensemble remarquable.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Utilisateur Trustpilot vérifié</div>
                        <div class="fmstr-cmp-testimonials__role">avril 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Beau et facile à utiliser. Les modèles et le bouton flottant, avec une intégration Google Sheets
                      très simple, sont incroyables. Je cherchais un formulaire simple et élégant à mettre gratuitement
                      sur mon site.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Nous cherchions une nouvelle plateforme pour créer des quiz pour notre programme éducatif.
                      Celle-ci ne nous a pas déçus. Elle a énormément de fonctions et elle est facile à utiliser.
                      L’entreprise est très réactive si vous avez des questions ou besoin d’aide.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">avril 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester réunit des technologies impressionnantes dans un seul outil facile à utiliser. Le
                      créateur de formulaires IA rend la mise en place très simple : il a réalisé 75 % de mon
                      formulaire, puis j’ai peaufiné les 25 % restants. Avec l’automatisation par agent IA après l’envoi
                      des formulaires, c’est un ensemble remarquable.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Utilisateur Trustpilot vérifié</div>
                        <div class="fmstr-cmp-testimonials__role">avril 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Beau et facile à utiliser. Les modèles et le bouton flottant, avec une intégration Google Sheets
                      très simple, sont incroyables. Je cherchais un formulaire simple et élégant à mettre gratuitement
                      sur mon site.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Nous cherchions une nouvelle plateforme pour créer des quiz pour notre programme éducatif.
                      Celle-ci ne nous a pas déçus. Elle a énormément de fonctions et elle est facile à utiliser.
                      L’entreprise est très réactive si vous avez des questions ou besoin d’aide.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">avril 2026</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              <!-- Row 2: scrolls right -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row fmstr-cmp-testimonials__row--reverse">
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester est une entreprise extrêmement professionnelle. L’équipe est très serviable et résout
                      vite tous les problèmes. À ma demande, des fonctions ont été activées et modifiées en peu de
                      temps, et j’ai pu adapter entièrement mon formulaire de devis à mes besoins.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Utilisateur Trustpilot vérifié</div>
                        <div class="fmstr-cmp-testimonials__role">février 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4,5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester résout le problème de la collecte de données compliquée avec un outil rapide pour créer
                      des formulaires personnalisés et automatisés. Création de formulaires ultra-rapide grâce au
                      glisser-déposer.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Excellent formulaire et toujours un bon support. Facile à configurer, facile à partager, et
                      l’équipe répond vraiment quand on a besoin de quelque chose.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4,5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Nous pouvons créer facilement de nombreux formulaires pour notre travail quotidien. Ils se
                      partagent aussi très facilement avec nos clients, tous en même temps. Il existe aussi une fonction
                      qui détecte le spam pendant le remplissage des formulaires.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 sur 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Très bon support et bon rapport qualité-prix. L’équipe répond vite et le produit fait exactement
                      ce qu’il promet.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Utilisateur Trustpilot vérifié</div>
                        <div class="fmstr-cmp-testimonials__role">janvier 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Duplicate set B for seamless loop -->
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester est une entreprise extrêmement professionnelle. L’équipe est très serviable et résout
                      vite tous les problèmes. À ma demande, des fonctions ont été activées et modifiées en peu de
                      temps, et j’ai pu adapter entièrement mon formulaire de devis à mes besoins.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Utilisateur Trustpilot vérifié</div>
                        <div class="fmstr-cmp-testimonials__role">février 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester résout le problème de la collecte de données compliquée avec un outil rapide pour créer
                      des formulaires personnalisés et automatisés. Création de formulaires ultra-rapide grâce au
                      glisser-déposer.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Excellent formulaire et toujours un bon support. Facile à configurer, facile à partager, et
                      l’équipe répond vraiment quand on a besoin de quelque chose.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Nous pouvons créer facilement de nombreux formulaires pour notre travail quotidien. Ils se
                      partagent aussi très facilement avec nos clients, tous en même temps. Il existe aussi une fonction
                      qui détecte le spam pendant le remplissage des formulaires.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Très bon support et bon rapport qualité-prix. L’équipe répond vite et le produit fait exactement
                      ce qu’il promet.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Utilisateur Trustpilot vérifié</div>
                        <div class="fmstr-cmp-testimonials__role">janvier 2026</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-cta">
          <div class="fmstr-cmp-ifb-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-ifb-cta__container">
            <span class="fmstr-cmp-ifb-cta__eyebrow"
              ><span class="fmstr-cmp-ifb-cta__eyebrow-dot"></span>PRÊT POUR LE HORS LIGNE. GRATUIT POUR TOUJOURS.</span
            >
            <h2 class="fmstr-cmp-ifb-cta__h2">Ne perdez plus de données d’inspection quand le réseau coupe</h2>
            <p class="fmstr-cmp-ifb-cta__sub">
              Formester est gratuit pour commencer. Créez un formulaire d’inspection opérationnel en cinq minutes,
              installez-le sur le téléphone de l’inspecteur et utilisez-le hors ligne dès aujourd’hui.
            </p>
            <div class="fmstr-cmp-ifb-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=fr" class="fmstr-cmp-ifb-cta__primary"
                >Créer un formulaire d’inspection gratuit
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
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-cta__secondary"
                >Voir plus de 40 modèles d’inspection (en anglais)</a
              >
            </div>
            <div class="fmstr-cmp-ifb-cta__stats">
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">100%</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Prêt pour le hors ligne</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">Illimitées</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Réponses gratuites</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">5 min</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Pour être en ligne</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">40+</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Modèles</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-faq">
          <div class="fmstr-cmp-ifb-faq__container">
            <div class="fmstr-cmp-ifb-faq__header">
              <h2 class="fmstr-cmp-ifb-faq__h2">Questions fréquentes sur les formulaires d’inspection</h2>
              <p class="fmstr-cmp-ifb-faq__sub">
                Fonctionnement hors ligne, photos, signatures, piste d’audit, conservation.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-faq__list">
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Le formulaire d’inspection fonctionne-t-il sans wifi ?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Oui. Les formulaires Formester se chargent une fois, puis fonctionnent entièrement hors ligne sur
                  Android, iOS, tablettes et ordinateurs portables. Les envois restent en attente sur l’appareil et se
                  synchronisent automatiquement dès que la connexion revient. Les inspecteurs n’ont rien à faire.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Comment les photos sont-elles gérées hors ligne ?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Les photos sont prises avec l’appareil photo de l’appareil via le champ d’import de fichiers et
                  conservées sur l’appareil jusqu’à la synchronisation. Les types de fichiers autorisés et les tailles
                  maximales sont définis par l’administrateur du formulaire. Les limites de taille de fichier sont de
                  100 Mo avec Free, 1 Go avec Personal et 50 Go avec Business.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Comment envoyer automatiquement les rapports d’inspection aux clients ?<span
                    class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Chaque envoi peut générer automatiquement un PDF et le renvoyer par e-mail à la personne qui a
                  répondu. Ajoutez le champ e-mail de votre client, activez <em>l’envoi d’une copie de la réponse</em>,
                  et c’est fait. Chaque réponse s’exporte aussi en PDF en un clic depuis le tableau de bord. Pour un
                  rapport d’inspection à vos couleurs, créez-le une fois dans l’<a
                    :href="lp('/features/document-generation/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >éditeur PDF</a
                  >
                  (en anglais) et chaque envoi le remplit.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Plusieurs inspecteurs peuvent-ils collaborer sur un même site ?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Oui. Partagez le lien du formulaire ou le QR code avec chaque inspecteur de l’équipe. Chaque envoi est
                  un enregistrement distinct, associé au nom de l’inspecteur et à un horodatage. L’offre Business
                  accepte jusqu’à 25 membres d’équipe, avec collaboration en temps réel sur la conception du formulaire.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Le formulaire enregistre-t-il les coordonnées GPS ?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Vous pouvez ajouter des champs de localisation, d’adresse et d’horodatage pour enregistrer le lieu et
                  l’heure de l’inspection. Chaque envoi est aussi horodaté automatiquement côté serveur, ce qui vous
                  donne une piste d’audit difficile à falsifier.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Puis-je exiger une signature électronique de l’inspecteur et du client ?<span
                    class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Oui. Ajoutez un champ Signature pour chaque partie et rendez-les obligatoires. L’image de la signature
                  est intégrée à l’export PDF et conservée avec l’envoi.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Combien de temps les envois sont-ils conservés ?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Les journaux du serveur sont conservés 30 jours, les statistiques du compte 90 jours, et les envois
                  pendant toute la durée de vie du compte. La suppression du compte entraîne la suppression complète et
                  irrécupérable des données. Les sauvegardes sont chiffrées et conservées 90 jours.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Puis-je exporter les données d’inspection en PDF ?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Oui. Export PDF en un clic pour chaque envoi, et envoi automatique du PDF par e-mail aux personnes qui
                  répondent. L’export CSV groupé de toutes les données est aussi disponible.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-rel">
          <div class="fmstr-cmp-ifb-rel__container">
            <div class="fmstr-cmp-ifb-rel__header">
              <h2 class="fmstr-cmp-ifb-rel__h2">Fonctions et modèles associés</h2>
              <p class="fmstr-cmp-ifb-rel__sub">Pour approfondir chaque étape du workflow d’inspection.</p>
            </div>
            <div class="fmstr-cmp-ifb-rel__grid">
              <a :href="lp('/features/drag-and-drop-form-builder/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 9h6M9 13h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Créateur de formulaires par glisser-déposer (en anglais)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">L’éditeur complet avec tous les types de champs.</p>
                </div></a
              >
              <a :href="lp('/ai-form-generator/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2l3 6.6 7 .9-5 5 1.3 7-6.3-3.6-6.3 3.6 1.3-7-5-5 7-.9z" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Générateur de formulaire IA</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">
                    Un prompt, un texte collé ou un PDF en entrée. Un formulaire opérationnel en sortie.
                  </p>
                </div></a
              >
              <a :href="lp('/features/offline-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M1 1l22 22M5 12.5a4 4 0 0 1 4-1.3M2.5 9a8 8 0 0 1 6.3-2.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Formulaires hors ligne</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Comment fonctionne la synchronisation hors ligne.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <circle cx="12" cy="13" r="3.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Import de fichiers avec prise de photo</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Touchez, photographiez, joignez. Jusqu’à 100 Mo avec Free.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Logique conditionnelle</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Affichez ou masquez des sections selon les réponses.</p>
                </div></a
              >
              <a :href="lp('/features/electronic-signature/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 18l4-12 4 12 4-12 4 12" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Champ de signature électronique</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">L’inspecteur et le client signent sur le téléphone.</p>
                </div></a
              >
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Modèles de formulaire d’inspection (en anglais)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Plus de 40 modèles d’inspection prêts à l’emploi.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Tarifs et limites des offres</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Free, Personal, Business, Enterprise.</p>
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
import TrustSeals from '@/components/v2/TrustSeals.vue'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const c1_title = []
const c1_logos = []

const PAGE_URL = 'https://formester.com/fr/application-inspection/'
const TITLE = 'Application d’inspection hors ligne, gratuite | Formester'
const DESCRIPTION =
  'Créez votre application d’inspection : fonctionne hors ligne, photos, logique conditionnelle, synchronisation au retour du réseau. Gratuit, sans carte bancaire.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')
// "$13" -> "13 $", French price format.
const personalPrice = `${amount(englishPlans.personalMonthly)}\u00a0$`

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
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
  ],
})

const faqList = [
  {
    name: 'Le formulaire d’inspection fonctionne-t-il sans wifi ?',
    text: 'Oui. Les formulaires Formester se chargent une fois, puis fonctionnent entièrement hors ligne sur Android, iOS, tablettes et ordinateurs portables. Les envois restent en attente sur l’appareil et se synchronisent automatiquement dès que la connexion revient. Les inspecteurs n’ont rien à faire.',
  },
  {
    name: 'Comment les photos sont-elles gérées hors ligne ?',
    text: 'Les photos sont prises avec l’appareil photo de l’appareil via le champ d’import de fichiers et conservées sur l’appareil jusqu’à la synchronisation. Les types de fichiers autorisés et les tailles maximales sont définis par l’administrateur du formulaire. Les limites de taille de fichier sont de 100 Mo avec Free, 1 Go avec Personal et 50 Go avec Business.',
  },
  {
    name: 'Comment envoyer automatiquement les rapports d’inspection aux clients ?',
    text: 'Chaque envoi peut générer automatiquement un PDF et le renvoyer par e-mail à la personne qui a répondu. Ajoutez le champ e-mail de votre client, activez l’envoi d’une copie de la réponse, et c’est fait. Chaque réponse s’exporte aussi en PDF en un clic depuis le tableau de bord. Pour un rapport d’inspection à vos couleurs, créez-le une fois dans l’éditeur PDF et chaque envoi le remplit.',
  },
  {
    name: 'Plusieurs inspecteurs peuvent-ils collaborer sur un même site ?',
    text: 'Oui. Partagez le lien du formulaire ou le QR code avec chaque inspecteur de l’équipe. Chaque envoi est un enregistrement distinct, associé au nom de l’inspecteur et à un horodatage. L’offre Business accepte jusqu’à 25 membres d’équipe, avec collaboration en temps réel sur la conception du formulaire.',
  },
  {
    name: 'Le formulaire enregistre-t-il les coordonnées GPS ?',
    text: 'Vous pouvez ajouter des champs de localisation, d’adresse et d’horodatage pour enregistrer le lieu et l’heure de l’inspection. Chaque envoi est aussi horodaté automatiquement côté serveur, ce qui vous donne une piste d’audit difficile à falsifier.',
  },
  {
    name: 'Puis-je exiger une signature électronique de l’inspecteur et du client ?',
    text: 'Oui. Ajoutez un champ Signature pour chaque partie et rendez-les obligatoires. L’image de la signature est intégrée à l’export PDF et conservée avec l’envoi.',
  },
  {
    name: 'Combien de temps les envois sont-ils conservés ?',
    text: 'Les journaux du serveur sont conservés 30 jours, les statistiques du compte 90 jours, et les envois pendant toute la durée de vie du compte. La suppression du compte entraîne la suppression complète et irrécupérable des données. Les sauvegardes sont chiffrées et conservées 90 jours.',
  },
  {
    name: 'Puis-je exporter les données d’inspection en PDF ?',
    text: 'Oui. Export PDF en un clic pour chaque envoi, et envoi automatique du PDF par e-mail aux personnes qui répondent. L’export CSV groupé de toutes les données est aussi disponible.',
  },
]

const howToSteps = [
  {
    name: 'Partez d’un prompt, d’un texte collé ou d’un PDF',
    text: 'Saisissez votre demande d’inspection dans le créateur de formulaires IA, collez une liste de contrôle papier ou importez le PDF de l’an dernier. Formester génère la structure en moins d’une minute.',
  },
  {
    name: 'Ajoutez des champs photo et signature',
    text: 'Ajoutez un champ d’import de fichiers avec prise de photo pour chaque contrôle qui demande une preuve visuelle. Ajoutez un champ Signature pour le visa final.',
  },
  {
    name: 'Configurez la logique conditionnelle',
    text: 'Ouvrez Logique. Affichez ou masquez la section suivante selon la réponse. Si un contrôle est non conforme, affichez un champ photo, une liste de gravité et une échéance.',
  },
  {
    name: 'Ajoutez la piste d’audit',
    text: 'Ajoutez un champ date et heure à remplissage automatique, un champ pour le nom de l’inspecteur et un champ de localisation pour les coordonnées GPS. Ajoutez une page d’accueil et une page de remerciement avec envoi automatique du PDF.',
  },
  {
    name: 'Publiez et partagez avec un QR code',
    text: 'Cliquez sur Publier. Téléchargez le QR code en JPEG, SVG ou PNG. Les inspecteurs le scannent, installent l’application et travaillent hors ligne toute la journée.',
  },
]

useJsonld([
  {
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        '@type': 'WebPage',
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
          { item: 'https://formester.com/fr/', name: 'Accueil', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: TITLE, '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Application d’inspection Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'fr',
        offers: [
          { name: 'Free', plan: englishPlans.free },
          { name: 'Personal', plan: englishPlans.personalMonthly },
        ].map(({ name, plan }) => ({
          url: 'https://formester.com/fr/tarifs/',
          name,
          '@type': 'Offer',
          price: amount(plan),
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: {
          url: 'https://formester.com/',
          logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
          name: 'Formester',
          '@type': 'Organization',
        },
        description:
          'Formulaires d’inspection qui fonctionnent entièrement hors ligne sur Android, iOS, tablettes et ordinateurs portables. Prise de photo, logique conditionnelle, GPS, signatures électroniques et synchronisation automatique au retour du réseau.',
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
        mainEntity: faqList.map(({ name, text }) => ({
          name,
          '@type': 'Question',
          acceptedAnswer: { text, '@type': 'Answer' },
        })),
      },
      {
        '@id': `${PAGE_URL}#howto`,
        name: 'Comment créer un formulaire d’inspection utilisable hors ligne',
        step: howToSteps.map(({ name, text }, i) => ({ name, text, '@type': 'HowToStep', position: i + 1 })),
        '@type': 'HowTo',
        totalTime: 'PT5M',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/inspection-form-builder.css"></style>
