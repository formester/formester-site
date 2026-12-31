// French text for shared components. Same keys as en.js; tests/messages.test.mjs checks that.

export default {
  links: {
    // The app has no French yet and shows English for a locale it doesn't know.
    signup: 'https://app.formester.com/users/sign_up?locale=fr',
    login: 'https://app.formester.com/users/sign_in?locale=fr',
  },

  nav: {
    login: 'Connexion',
    startFree: 'Inscription gratuite',
    toggle: 'Ouvrir ou fermer le menu',
    menuIconAlt: 'Menu',
    short: {
      aiFormGenerator: 'Formulaires',
      surveys: 'Sondages',
      questionnaires: 'Questionnaires',
      quizzes: 'Quiz',
      tests: 'QCM',
      pricing: 'Tarifs',
    },
  },

  footer: {
    tagline: 'Le créateur de formulaires IA pour les équipes qui avancent vite, sans sacrifier la conformité.',
    hipaaTitle: 'Voir notre statut de conformité HIPAA',
    hipaaAlt: 'Conforme HIPAA, vérifié par Accountable',
    copyright: (year) => `© ${year} Formester, Inc. Tous droits réservés.`,
    legal: {
      dpa: 'DPA',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      cookies: 'Cookies',
      status: 'Statut',
      security: 'Sécurité',
    },
    short: {
      tools: 'Outils',
      polls: 'Vote en ligne',
      fillablePdf: 'PDF remplissable',
      consentForms: 'Formulaire de consentement',
      orderForms: 'Bon de commande',
      googleFormsAlternative: 'Alternative à Google Forms',
      compare: 'Comparer',
      contactForms: 'Formulaire de contact',
      contracts: 'Générateur de contrat',
      canvaForms: 'Formulaire Canva',
      jotformAlternative: 'Alternative à Jotform',
      typeformAlternative: 'Alternative à Typeform',
      surveymonkeyAlternative: 'Alternative à SurveyMonkey',
      product: 'Produit',
      company: 'Entreprise',
      aiFormGenerator: 'Formulaires IA',
      surveys: 'Créer un sondage',
      questionnaires: 'Créer un questionnaire',
      quizzes: 'Créer un quiz',
      tests: 'Générateur de QCM',
      pricing: 'Tarifs',
      about: 'À propos',
      security: 'Sécurité',
      contact: 'Contact',
      help: 'Centre d’aide',
      features: 'Fonctionnalités',
      featuresOverview: 'Toutes les fonctionnalités',
      conditionalLogic: 'Logique conditionnelle',
      fileUpload: 'Pièces jointes',
      payments: 'Formulaires de paiement',
      embedForms: 'Intégrer un formulaire',
      offlineForms: 'Formulaire hors ligne',
      autoresponder: 'Réponse automatique',
      eSignature: 'Signature électronique',
      qrCodes: 'Générateur de QR code',
      formLimiter: 'Limiter les réponses',
      integrations: 'Intégrations',
      saveAndContinue: 'Enregistrer et continuer',
      approvals: 'Workflow de validation',
      inspection: 'Application d’inspection',
      grading: 'Correction par IA',
      tallyAlternative: 'Alternative Tally',
      formstackAlternative: 'Alternative Formstack',
    },
  },

  languageSwitcher: {
    label: (language) => `${language}, choisir une langue`,
  },

  languageBar: {
    text: 'Cette page existe aussi en français.',
    cta: 'Voir en français',
    close: 'Fermer',
  },

  cookieBanner: {
    label: 'Consentement aux cookies',
    heading: 'Nous utilisons des cookies pour améliorer votre expérience',
    text: 'Les cookies nous aident à comprendre les performances du site, la façon dont les visiteurs l’utilisent et les problèmes techniques. En savoir plus dans notre',
    policyLink: 'politique relative aux cookies',
    reject: 'Refuser',
    accept: 'Accepter',
  },

  callToAction: {
    heading: 'Prêt à créer le formulaire idéal ?',
    description:
      'Formester est le moyen le plus simple de créer des formulaires, de collecter des données et d’automatiser votre travail',
    button: 'Commencer gratuitement',
  },

  faq: {
    badge: 'FAQ',
    heading: 'Les questions qu’on nous pose souvent.',
    description:
      'Retrouvez ci-dessous les réponses aux questions fréquentes, ou contactez notre équipe pour plus d’aide.',
  },

  testimonials: {
    badge: 'Témoignages',
    subheading: 'Découvrez ce que nos clients disent de leur expérience avec nous',
    readMore: 'Lire la suite',
    readLess: 'Réduire',
    previous: 'Témoignage précédent',
    next: 'Témoignage suivant',
    quote: (text) => `« ${text} »`,
  },

  trustSeals: {
    label: 'Des organisations de référence nous font confiance',
  },

  trustBadges: {
    fiveStars: '5 étoiles',
    fourAndHalfStars: '4,5 étoiles',
  },

  integrations: {
    badge: 'Intégrations',
    heading: 'S’intègre à vos outils.',
    description: 'Des connexions natives avec plus de 50 outils, plus des webhooks et une API typée pour le reste.',
    browseAll: 'Voir toutes les intégrations',
  },

  integrationsDirectory: {
    heading: 'Toutes les intégrations',
    searchPlaceholder: 'Rechercher une intégration…',
    searchLabel: 'Rechercher une intégration',
    showing: (n) => `${n} ${n < 2 ? 'intégration affichée' : 'intégrations affichées'}`,
    emptyTitle: 'Aucune intégration ne correspond à votre recherche',
    emptyBody: 'Essayez un autre nom, ou passez par Zapier et les webhooks : ils couvrent plus de 8 000 applis.',
    request: 'Demander une intégration',
  },

  cardCarousel: {
    previous: 'Carte précédente',
    next: 'Carte suivante',
  },

  cardGrid: {
    learnMore: 'En savoir plus',
  },

  featureShowcase: {
    step: (n) => `ÉTAPE ${n}`,
    imageAlt: 'Image de la fonctionnalité',
  },

  benefits: {
    iconAlt: 'Icône de fonctionnalité',
  },

  heroV2: {
    screenshotAlt: 'Tableau de bord Formester',
  },

  templateCard: {
    preview: 'Aperçu',
    useTemplate: 'Utiliser le modèle',
  },

  templateSection: {
    categories: 'Catégories de modèles',
    heading: 'Modèles prêts à l’emploi',
    subheading: 'Démarrez vite avec des modèles de formulaires prêts à l’emploi',
    moreTemplates: 'Plus de modèles',
  },

  templatePreview: {
    label: 'Aperçu du formulaire',
    banner: 'Aperçu en lecture seule : les réponses ne seront pas enregistrées',
    badge: 'Mode aperçu',
    close: 'Fermer l’aperçu',
    frameTitle: 'Aperçu complet du formulaire',
  },

  aiHero: {
    button: 'Générer le formulaire',
    placeholder: 'Décrivez le formulaire dont vous avez besoin…',
    footer: ['Gratuit pour toujours', 'Sans carte bancaire', 'Votre prompt reste privé'],
    suggestionsTitle: 'Essayez un exemple',
    usePrompt: 'Cliquez pour utiliser ce prompt',
    templatesText: 'Vous préférez un modèle tout prêt ? Voir les modèles',
    dropFiles: 'Déposez vos fichiers ici',
    attach: 'Ajouter un PDF ou une image',
    removeFile: (name) => `Retirer ${name}`,
    limits: (files, mb) => `Jusqu’à ${files} fichiers de ${mb} Mo chacun`,
    waitForUploads: 'Attendez la fin de l’import de vos fichiers',
    promptFirst: 'Saisissez d’abord votre prompt ou choisissez un exemple ci-dessous',
    generating: 'Génération de votre formulaire…',
    generatingHint: 'Cela peut prendre une minute. Merci de patienter.',
    progress: (n) => `${n} % terminé`,
    tryAnother: 'Essayer autre chose',
    saveNote: 'Pas encore de compte ? Enregistrez votre formulaire et continuez à le modifier gratuitement.',
    saveCta: 'Enregistrer ce formulaire gratuitement',
    quizPreviewNote: 'Aperçu. Envoyez vos réponses pour voir votre score ici. Vos réponses et votre score ne seront pas enregistrés.',
    previewTitle: 'Aperçu du formulaire',
    error: 'Impossible de générer votre formulaire. Veuillez réessayer.',
    uploadErrors: {
      tooMany: (max) => `${max} fichiers maximum.`,
      unsupported: 'Type de fichier non pris en charge. Importez un PDF ou une image.',
      tooLarge: 'Le fichier dépasse la limite de 10 Mo.',
      failed: 'L’import a échoué. Veuillez réessayer.',
    },
  },

  pricing: {
    plans: {
      free: 'Free',
      personal: 'Personal',
      business: 'Business',
    },
    perMonth: 'par mois',
    letsTalk: 'Sur devis',
    popular: 'Populaire',
    mostPopular: 'LA PLUS CHOISIE',
    freeForever: 'Gratuit pour toujours',
    contactSales: 'Nous contacter',
    startForFree: 'Commencer gratuitement',
    getStarted: 'Commencer',
    getStartedTable: 'Commencer',
    included: 'Inclus',
    infoIconAlt: 'Icône d’information',
  },

  platform: {
    eyebrow: 'Une plateforme connectée',
    heading: 'Collectez les données une fois. Utilisez-les partout.',
    description:
      'Faites entrer les données par vos formulaires ou vos systèmes connectés, puis servez-vous-en pour générer des documents, faire tourner vos workflows et automatiser la suite.',
    tabs: {
      forms: {
        label: 'Formulaires',
        cta: 'Découvrir les formulaires',
        title: 'Recueillez les bonnes informations auprès de tous.',
        description:
          'Créez avec l’IA, partez d’un modèle ou d’un PDF, et préremplissez chaque formulaire avec les données que vous avez déjà.',
        features: [
          {
            title: 'Créez plus vite',
            description: 'Transformez un prompt, un modèle ou un PDF en formulaire modifiable en quelques minutes.',
          },
          {
            title: 'Ne demandez que l’essentiel',
            description:
              'Utilisez la logique et les données existantes pour ne poser à chacun que les questions qui le concernent.',
          },
        ],
      },
      database: {
        label: 'Base de données',
        cta: 'Découvrir les données connectées',
        title: 'Rassemblez les données de votre entreprise et mettez-les au travail.',
        description:
          'Stockez les réponses aux formulaires, importez des enregistrements d’autres systèmes et réutilisez les mêmes données dans vos formulaires, documents, workflows et automatisations.',
        features: [
          {
            title: 'Faites entrer les données',
            description:
              'Combinez les réponses aux formulaires avec des données issues de tableurs, d’applications et d’API.',
          },
          {
            title: 'Utilisez-les partout',
            description:
              'Préremplissez des formulaires, complétez des documents et alimentez chaque processus depuis une seule base.',
          },
        ],
      },
      documents: {
        label: 'Documents',
        cta: 'Découvrir les documents',
        title: 'Transformez des données à jour en documents prêts à l’emploi.',
        description:
          'Complétez contrats, factures, certificats et PDF avec les données des formulaires, de la base de données ou de vos systèmes connectés.',
        features: [
          {
            title: 'Utilisez vos propres modèles',
            description: 'Concevez des documents soignés, fidèles à votre marque et à vos processus.',
          },
          {
            title: 'Générez et envoyez',
            description: 'Créez le bon document à partir des données actuelles et envoyez-le automatiquement.',
          },
        ],
      },
      workflows: {
        label: 'Workflows',
        cta: 'Découvrir les workflows',
        title: 'Guidez les données et les personnes à chaque étape.',
        description:
          'Créez des processus en plusieurs étapes avec des formulaires, des attributions, des validations, des documents et des décisions humaines.',
        features: [
          {
            title: 'Coordonnez chaque intervenant',
            description: 'Donnez à chacun la bonne étape, les bonnes données et la bonne décision au bon moment.',
          },
          {
            title: 'Gardez tout le contexte',
            description: 'Suivez le même dossier de la collecte à la vérification, à la validation et à la livraison.',
          },
        ],
      },
      automations: {
        label: 'Automatisations',
        cta: 'Découvrir les automatisations',
        title: 'Lancez l’action suivante sans relance manuelle.',
        description:
          'Réagissez aux envois de formulaires, aux mises à jour d’enregistrements et aux événements de workflow avec des e-mails, des intégrations, des actions IA et des tâches en arrière-plan.',
        features: [
          {
            title: 'Réagissez à chaque événement',
            description: 'Déclenchez les bons messages et les bonnes actions dès qu’une donnée ou un statut change.',
          },
          {
            title: 'Connectez tous vos systèmes',
            description: 'Envoyez les données vers les applications et les API dont votre entreprise dépend déjà.',
          },
        ],
      },
    },
    formsMock: {
      ai: 'IA',
      prompt: 'Créez un formulaire d’accueil client',
      title: 'Accueil client',
      ready: 'Prêt',
      fields: [
        { label: 'Nom complet', type: 'Texte court' },
        { label: 'E-mail professionnel', type: 'E-mail' },
        { label: 'Importer des documents', type: 'Import de fichiers' },
      ],
      logic: 'Question de suivi conditionnelle ajoutée',
      flowLabel: 'Les données envoyées alimentent la plateforme connectée',
      flow: ['Envoi', 'Base de données', 'Workflow'],
    },
    databaseMock: {
      eyebrow: 'Base de données',
      title: 'Fiches clients',
      sources: '3 sources connectées',
      columns: ['Nom', 'Statut', 'Source'],
      statuses: { ready: 'Prêt', review: 'À vérifier', new: 'Nouveau' },
      sourceNames: { form: 'Formulaire', hubspot: 'HubSpot', csv: 'Import CSV' },
      usesLabel: 'Utilisez ces données dans',
      uses: ['Formulaires', 'Documents', 'Workflows'],
    },
    documentsMock: {
      invoice: 'FACTURE',
      certificate: 'CERTIFICAT',
      contract: 'CONTRAT',
      quote: 'DEVIS',
    },
    workflowsMock: {
      eyebrow: 'Intégration client',
      title: 'Workflow',
      live: 'En cours',
      steps: [
        { title: 'Le client remplit le formulaire', detail: 'Étape formulaire', state: 'Fait' },
        { title: 'L’équipe vérifie les détails', detail: 'Validation humaine', state: 'En cours' },
        { title: 'Générer le contrat', detail: 'Étape document', state: 'Suivant' },
        { title: 'Envoyer pour signature', detail: 'Dernière étape', state: 'En attente' },
      ],
    },
    automationsMock: {
      newMessage: 'Nouveau message',
      to: 'À',
      subject: 'Objet',
      subjectText: 'Merci pour votre envoi ! 🎉',
    },
  },

  aiBuilderDemo: {
    eyebrow: 'Créateur de formulaires IA',
    heading: 'D’une idée à un formulaire qui fonctionne',
    description:
      'Décrivez ce dont vous avez besoin. L’agent IA de Formester structure les questions, ajoute la logique et les validations, et vous donne un formulaire prêt à modifier et à publier.',
    frameTitle: 'L’agent IA de Formester crée et vérifie un formulaire d’accueil client',
    frameSrc: '/ai-form-builder-motion/index.fr.html',
    cta: 'Essayer le créateur de formulaires IA',
    mobile: {
      label: 'Formulaire d’accueil client généré par IA, prêt à publier',
      ai: 'IA',
      agentTitle: 'Créé à partir de votre brief',
      agentDetail: '7 champs · logique et validations ajoutées',
      ready: 'Prêt',
      formTitle: 'Accueil client',
      formIntro: 'Parlez-nous de votre entreprise et de votre projet.',
      publish: 'Prêt à publier',
      companySection: 'Informations sur l’entreprise',
      contactName: 'Nom du contact',
      contactNameHint: 'Prénom et nom',
      workEmail: 'E-mail professionnel',
      workEmailHint: 'nom@entreprise.com',
      companyName: 'Nom de l’entreprise',
      companyNameHint: 'Raison sociale',
      projectSection: 'Besoins du projet',
      projectType: 'Type de projet',
      projectChoices: ['Refonte de site web', 'Nouveau produit'],
      documents: 'Documents justificatifs',
      upload: 'Importer des fichiers',
      consent: 'Consentement à la validation inclus',
    },
  },
  // Fillable PDF creator (components/tools/pdf/*).
  pdfTool: {
    counts: {
      pages: (n) => `${n} ${n === 1 ? 'page' : 'pages'}`,
      fields: (n) => `${n} ${n === 1 ? 'champ' : 'champs'}`,
    },
    fieldTypes: {
      text: 'Texte',
      multiline: 'Paragraphe',
      checkbox: 'Case à cocher',
      radio: 'Bouton radio',
      dropdown: 'Liste déroulante',
      date: 'Date',
      signature: 'Signature',
    },
    fieldTitles: {
      text: 'Champ de texte',
      multiline: 'Champ de paragraphe',
      checkbox: 'Champ de case à cocher',
      radio: 'Champ de bouton radio',
      dropdown: 'Champ de liste déroulante',
      date: 'Champ de date',
      signature: 'Champ de signature',
    },
    layoutTypes: { header: 'Titre', text: 'Texte', line: 'Ligne', rectangle: 'Encadré', image: 'Image' },
    palette: {
      fields: 'Champs',
      layout: 'Mise en page',
      add: (label) => `Ajouter : ${label}`,
      hint: 'Faites glisser un champ sur la page, ou cliquez sur un champ pour le placer sous le dernier champ.',
    },
    editor: {
      savedInBrowser: 'enregistré dans ce navigateur',
      resumeTitle: 'Reprenez là où vous vous êtes arrêté',
      resume: 'Reprendre la modification',
      startOver: 'Recommencer',
      startOverConfirm: 'Recommencer ? Le document actuel sera effacé de ce navigateur.',
      dropAria: 'Déposez un PDF ici ou cliquez pour en choisir un',
      reading: 'Lecture de votre PDF…',
      dropTitle: 'Déposez un PDF pour le rendre remplissable',
      dropSub: 'Jusqu’à 10 Mo · 50 pages · les champs existants sont conservés',
      choose: 'Choisir un PDF',
      blankTitle: 'Partir d’une page vierge',
      blankSub: 'Composez vous-même les titres, le texte et les champs.',
      letterDims: '8,5 × 11 po',
      a4Dims: '210 × 297 mm',
      portrait: 'Portrait',
      landscape: 'Paysage',
      openBlank: 'Ouvrir un éditeur vierge',
      brand: 'Créateur de PDF remplissable',
      untitled: 'sans titre',
      undo: 'Annuler (⌘Z)',
      redo: 'Rétablir (⇧⌘Z)',
      zoomOut: 'Zoom arrière',
      zoomIn: 'Zoom avant',
      edit: 'Modifier',
      testFill: 'Test de remplissage',
      download: 'Télécharger',
      bookmark: 'Ajouter cet outil aux favoris',
      close: 'Fermer l’éditeur (votre travail est enregistré)',
      testBannerTitle: 'Mode test.',
      testBannerText:
        'C’est exactement ce que reçoivent les destinataires. Saisissez du texte dans les champs pour vérifier les tailles et l’ordre de tabulation. Rien de ce que vous saisissez ici n’est enregistré dans le fichier téléchargé.',
      pages: 'Pages',
      addPage: 'Ajouter une page',
      removePage: (n) => `Supprimer la page ${n}`,
      pageLabel: (n, total) => `Page ${n} sur ${total}`,
      generating: 'Création de votre PDF…',
      previewTitle: 'Aperçu du test de remplissage',
      tipsTitle: 'Aucune sélection',
      tipsIntro: 'Cliquez sur un champ de la page pour modifier son nom, ses options et son apparence.',
      tipsDrag: 'Faites glisser un élément depuis la palette, ou cliquez dessus pour le placer.',
      tipsRadios: 'Les boutons radio ayant le même nom de champ forment un groupe.',
      tipsSwitchBefore: 'Passez en ',
      tipsSwitchAfter: ' pour essayer le formulaire avant de le télécharger.',
      foundFields: (n) => `${n} champs existants trouvés dans ce PDF.`,
      bookmarkHint: (key) => `Appuyez sur ${key} + D pour ajouter cet outil aux favoris.`,
      previewFailed: 'Impossible de créer l’aperçu. Veuillez réessayer.',
      downloadedFlat: 'Copie aplatie téléchargée.',
      downloadedFillable: 'Votre PDF remplissable a été téléchargé.',
      downloadFailed: 'Le téléchargement a échoué. Veuillez réessayer.',
    },
    props: {
      page: (n, w, h) => `Page ${n} · ${w} × ${h} pt`,
      duplicate: 'Dupliquer (⌘D)',
      delete: 'Supprimer',
      fieldType: 'Type de champ',
      fieldName: 'Nom du champ',
      nameClash: (name) => `Un autre champ utilise ce nom. Il sera exporté sous le nom ${name}_2.`,
      nameHelp: 'Visible par les outils qui lisent le PDF. Gardez un nom unique.',
      optionValue: 'Valeur de cette option',
      optionHelp: 'Les boutons radio ayant le même nom de champ forment un groupe.',
      options: 'Options (une par ligne)',
      tooltip: 'Info-bulle',
      tooltipDate: 'JJ/MM/AAAA',
      tooltipText: 'Affichée au survol',
      defaultValue: 'Valeur par défaut',
      none: 'Aucune',
      required: 'Obligatoire',
      checkedByDefault: 'Coché par défaut',
      allowCustom: 'Autoriser un texte personnalisé',
      readOnly: 'Lecture seule',
      fontSize: 'Taille de police',
      maxLength: 'Longueur maximale',
      comb: 'Cellules en peigne (un caractère par case)',
      align: 'Alignement',
      alignLeft: 'Gauche',
      alignCenter: 'Centré',
      alignRight: 'Droite',
      border: 'Bordure',
      textColour: 'Couleur du texte',
      whiteFill: 'Fond blanc derrière le champ',
      text: 'Texte',
      colour: 'Couleur',
      bold: 'Gras',
      borderColour: 'Couleur de la bordure',
      thickness: 'Épaisseur',
      position: 'Position et taille (pt)',
      geoX: 'X',
      geoY: 'Y',
      geoW: 'L',
      geoH: 'H',
      shortcutsTitle: 'Raccourcis',
      shortcuts: '⌘D dupliquer · ⌫ supprimer · flèches déplacer · ⌘Z annuler',
    },
    download: {
      title: 'Tout est bon ? Choisissez comment l’utiliser.',
      sub: (fields) => `${fields} · se remplit dans Acrobat, Aperçu, Chrome et Firefox.`,
      cardTitle: 'Télécharger le PDF',
      cardSub: 'Gratuit. Sans compte.',
      fillable: 'PDF remplissable',
      flattened: 'Copie aplatie',
      preparing: 'Préparation…',
      downloadingFlat: 'Votre copie aplatie est en cours de téléchargement.',
      downloadingFillable: 'Votre PDF remplissable est en cours de téléchargement.',
      shareNote: 'Vous connaissez quelqu’un qui envoie encore des PDF non remplissables ? Partagez cet outil gratuit.',
      nextText:
        'Vous voulez que les gens le remplissent en ligne et que les réponses arrivent au même endroit ? Transformez-le en formulaire en ligne.',
      nextButton: 'Le transformer en formulaire en ligne',
      copied: 'Lien copié',
      copyLink: 'Copier le lien',
      share: 'Partager…',
      email: 'E-mail',
      recommended: 'Recommandé',
      fillLinkTitle: 'Obtenez plutôt un lien de remplissage',
      fillLinkSub: 'Envoyez un lien, pas un fichier.',
      fillLinkCopy:
        'Chacun le remplit sur n’importe quel appareil, toutes les réponses arrivent au même endroit, et vous arrêtez de courir après les pièces jointes.',
      fillLinkBold: 'Gratuit et illimité.',
      businessBefore:
        'Vous voulez que ce PDF soit rempli automatiquement pour chaque réponse ? C’est Formester Business, ',
      businessPrice: '49 $/mois',
      businessAfter: '.',
      createFillLink: 'Créer un lien de remplissage',
      signaturesTitle: 'Demander des signatures',
      signaturesSub: 'Juridiquement valables, avec piste d’audit.',
      privacy: 'Enregistré dans ce navigateur. Rien n’a été envoyé.',
      shareText:
        'Créateur de PDF remplissable gratuit : ajoutez de vrais champs de formulaire à n’importe quel PDF dans votre navigateur. Sans inscription, sans filigrane.',
      emailSubject: 'Un créateur de PDF remplissable gratuit',
      nativeTitle: 'Créateur de PDF remplissable gratuit',
      copyPrompt: 'Copiez ce lien',
    },
  },

  testimonialWall: {
    aggregateLabel: 'Notes globales',
    reviews: (n) => `${n} avis`,
    outOf5: (rating) => `${rating} sur 5`,
    showLess: 'Afficher moins',
    readMore: 'Lire la suite',
    verified: 'Vérifié',
  },

  comparisonTable: {
    alternative: 'Alternative',
    negative: 'no|none|not included|n/a|—|-|non|aucun|aucune|non inclus|non incluse',
  },

  mostUsedFeatures: {
    tagline: 'Séduisez vos utilisateurs. Générez plus de prospects. Développez votre marque.',
  },

  simpleSteps: {
    imageAlt: 'Image de l’étape',
  },

  usecases: {
    description: 'Découvrez comment Formester peut aider votre entreprise.',
    previousSlide: 'Diapositive précédente',
    nextSlide: 'Diapositive suivante',
    previousAlt: 'Précédent',
    nextAlt: 'Suivant',
  },

  heroTabs: {
    learnMore: 'En savoir plus',
    tickAlt: 'coche',
    iconAlt: (label) => `Icône : ${label}`,
    screenshotAlt: (label) => `Capture d’écran : ${label}`,
  },

  threeSteps: {
    heading: 'Comment créer un formulaire en ligne avec Formester en 3 étapes simples',
    subheading:
      'Inutile d’apprendre à créer des formulaires HTML à partir de zéro. Avec Formester, vous vous concentrez sur les questions à poser et créez facilement des formulaires en ligne gratuits. Augmentez votre taux de réponse grâce à notre créateur de formulaires simple à utiliser !',
    step: (n) => `Étape ${n}`,
    step1Title: 'Créer un formulaire personnalisé',
    step1Description:
      'Ouvrez le créateur de formulaires en ligne de Formester. Choisissez de partir d’une page vierge ou d’un des modèles prêts à l’emploi. Combinez des blocs pour créer une enquête, un quiz, un formulaire d’inscription, un bon de commande en ligne ou tout autre formulaire web sur mesure. Ajoutez des champs standard comme Nom, E-mail, Téléphone, Date, Texte ou Envoi de fichier en glissant simplement les blocs dans votre formulaire. Créez des questions à choix multiples, des listes déroulantes, des notes et des échelles, en quelques clics. Une fois vos questions prêtes, ouvrez le concepteur de formulaires. Choisissez un thème intégré qui vous plaît. Personnalisez les couleurs, les polices et les boutons jusqu’à obtenir un design qui représente vraiment votre marque. Et voilà, votre formulaire est prêt.',
    step1Alt: 'Créez votre formulaire facilement avec le créateur de formulaires Formester',
    step2Title: 'Publier et partager',
    step2Description:
      'Activez le formulaire dans la section Publier pour que les gens puissent le consulter et le remplir. Donnez ensuite à tout le monde accès à votre formulaire en ligne : ajoutez le lien de la page du formulaire à un bouton de votre site web. Vous pouvez aussi partager un lien direct sur les réseaux sociaux. Si vous avez besoin d’un formulaire pour votre site, utilisez le code d’intégration généré automatiquement par le créateur de formulaires web de Formester. Copiez-le et collez-le dans la page souhaitée, sans aucun code HTML. Quelle que soit la méthode de partage choisie, vous n’avez aucune intégration serveur supplémentaire à configurer. Tout est traité par le logiciel de Formester.',
    step2Alt: 'Partagez votre formulaire',
    step3Title: 'Recueillir et analyser les réponses',
    step3Description:
      'Vous n’avez pas besoin de consulter sans cesse votre tableau de bord : vous recevez des notifications par e-mail à chaque nouvelle réponse. Installez-vous confortablement et apprenez à connaître vos clients un par un. Exportez les résultats sous forme de documents Excel ou de Google Sheets pour les analyser à votre rythme. Ou consultez les statistiques clés et les données de réponses dans des graphiques clairs, via l’interface web de Formester. Grâce à ces données, vous pouvez planifier les prochaines étapes de votre projet ou de votre activité.',
    step3Alt: 'Troisième diapositive',
  },

  featureHero: {
    headingStart: 'Libérez le',
    headingHighlight: 'potentiel',
    headingEnd: 'de vos formulaires avec Formester',
    subheading:
      'Découvrez le mélange parfait de simplicité et de polyvalence pour créer sans effort des formulaires engageants et efficaces.',
    button: 'Créer un formulaire gratuitement',
    noCard: 'Aucune carte bancaire requise',
    unlimited: 'Formulaires illimités',
    imageAlt: 'Image principale des fonctionnalités',
  },

  featureContainer: {
    viewMore: 'Voir plus',
  },
}
