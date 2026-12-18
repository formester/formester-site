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
}
