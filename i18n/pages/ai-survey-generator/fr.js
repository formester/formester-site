import { personalMonthly } from '../../../constants/plan.fr.js'
import { USER_COUNT } from '../../../constants/userCount.fr.js'

export default {
  meta: {
    title: 'Créer un sondage en ligne avec l’IA | Formester',
    description:
      'Créez un sondage en ligne gratuit avec l’IA : un prompt ou un PDF suffit pour obtenir vos questions en quelques secondes. Partagez-le par lien ou QR code.',
    keywords:
      'créer un sondage, créer un sondage en ligne, sondage en ligne gratuit, sondage ia, générateur de sondage, créer un questionnaire, questions de sondage',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Accueil',
    breadcrumb: 'Créer un sondage',
    appName: 'Générateur de sondages IA de Formester',
    appDescription:
      'Générateur de sondages IA gratuit qui transforme un prompt, un brief en PDF ou une liste de questions en sondage prêt à l’emploi. Modifiez-le avant de le publier, diffusez-le dans plus de 180 langues et recueillez les réponses en ligne ou hors ligne.',
  },

  hero: {
    title: 'Créez un sondage avec l’IA : **l’IA rédige les questions** à partir d’un prompt ou d’un PDF',
    description:
      'Collez un prompt, importez un PDF ou choisissez un modèle. Le générateur de sondages IA de Formester prépare la logique des questions, les échelles de réponse et les embranchements, puis vous livre un sondage à envoyer en deux clics.',
    button: 'Générer mon sondage',
    placeholder:
      'Baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes. 8 questions, avec échelles de Likert et questions ouvertes',
    suggestions: {
      csat: {
        label: 'Sondage CSAT',
        text: 'Créez un sondage CSAT de 6 questions pour les clients d’un SaaS, avec un NPS et une question ouverte.',
      },
      engagement: {
        label: 'Baromètre d’engagement',
        text: 'Créez un baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes, avec 8 questions sur une échelle de Likert.',
      },
      brand: {
        label: 'Notoriété de marque',
        text: 'Créez un sondage de notoriété de marque pour des consommateurs de la génération Z, avec 7 questions, dont une de notoriété spontanée.',
      },
    },
    footer: [
      'Formulaires illimités',
      'Sans carte bancaire',
      `Plus de ${USER_COUNT} utilisateurs nous font confiance`,
      'Gratuit pour toujours',
      'Réponses illimitées',
      'Plus de 100 modèles de sondage',
      'Plus de 1 000 intégrations',
    ],
  },

  trustBadges: {
    title: `Plus de ${USER_COUNT} entreprises dans le monde font confiance à Formester`,
  },

  previews: {
    eyebrow: 'Voyez-le à l’œuvre',
    title: 'Trois vrais sondages rédigés en moins d’une minute',
    description:
      'Le même générateur, trois points de départ : un prompt, un PDF et un modèle. Faites défiler chaque carte pour voir les questions obtenues.',
    outputLabel: 'Résultat :',
    questionCount: (count) => `${count} questions`,
    questionNumber: (number) => `Q${number}`,
    button: 'Ouvrir ce brouillon dans l’éditeur →',
    prompt: {
      category: 'À partir d’un prompt',
      title: 'CSAT trimestriel, e-mail après achat',
      inputLabel: 'Prompt :',
      input:
        '« Sondage trimestriel de satisfaction client pour une équipe SaaS. Échelles de Likert et questions ouvertes. 8 questions. »',
      output: '8 questions, score prêt pour le CSAT, logique conditionnelle sur Q6',
      duration: '~3 min',
      note: 'Les 8 questions sont visibles. Faites défiler pour voir la logique.',
      questions: [
        {
          type: 'Likert 1 à 5',
          text: 'Sur une échelle de 1 à 5, comment s’est passée votre dernière expérience avec nous ?',
        },
        { type: 'Ouverte', text: 'Quel a été le meilleur moment de cette expérience ?' },
        { type: 'Ouverte', text: 'Qu’est-ce qui n’a pas été à la hauteur de vos attentes, le cas échéant ?' },
        { type: 'Choix multiple', text: 'Quelle fonctionnalité avez-vous le plus utilisée ce mois-ci ?' },
        { type: 'NPS 0 à 10', text: 'Quelle est la probabilité que vous nous recommandiez à un collègue ?' },
        {
          type: 'Conditionnelle',
          text: 'Que nous aurait-il fallu pour obtenir 10/10 aujourd’hui ? (affichée quand Q1 vaut 3 ou moins)',
        },
        { type: 'Oui / Non', text: 'Notre équipe a-t-elle répondu assez vite ?' },
        { type: 'Facultative', text: 'Autre chose que vous aimeriez nous dire ?' },
      ],
    },
    pdf: {
      category: 'À partir d’un PDF',
      title: 'Baromètre trimestriel d’engagement, équipe commerciale',
      inputLabel: 'Source :',
      input: 'Brief OKR du T2 (PDF, 4 pages)',
      output: '12 questions, score eNPS, trois groupes de thèmes',
      duration: '~5 min',
      note: '12 questions, avec trois groupes de thèmes repérés automatiquement.',
      questions: [
        {
          type: 'eNPS 0 à 10',
          text: 'Sur une échelle de 0 à 10, quelle est la probabilité que vous recommandiez notre entreprise comme employeur ?',
        },
        {
          type: 'Ouverte',
          text: 'Ce trimestre, quelle est la chose qui a rendu votre travail plus difficile qu’il ne devrait l’être ?',
        },
        { type: 'Choix multiple', text: 'Selon vous, quel OKR votre équipe a-t-elle le plus de chances d’atteindre ?' },
        { type: 'Likert', text: 'J’ai les ressources dont j’ai besoin pour donner le meilleur de moi-même.' },
        { type: 'Likert', text: 'Mon manager me donne les retours dont j’ai besoin pour progresser.' },
        { type: 'Ouverte', text: 'Si vous pouviez changer une chose dans notre façon de vendre, laquelle serait-ce ?' },
        { type: 'Choix multiple', text: 'À quelle fréquence collaborez-vous avec les équipes voisines ?' },
        { type: 'Likert', text: 'Je comprends comment mon travail contribue aux priorités de l’entreprise.' },
        { type: 'Likert', text: 'Dans mon service, les décisions sont prises de façon transparente.' },
        { type: 'Likert', text: 'Je me sens à l’aise pour faire part de mes inquiétudes à la direction.' },
        { type: 'Sélection multiple', text: 'Quels avantages appréciez-vous le plus ?' },
        { type: 'Facultative', text: 'Autre chose que nous devrions savoir ?' },
      ],
    },
    template: {
      category: 'À partir d’un modèle',
      title: 'Validation d’une nouvelle fonctionnalité, groupe bêta',
      inputLabel: 'Modèle :',
      input: 'Feedback client (bibliothèque Formester)',
      output: '10 questions, embranchements selon la fréquence d’utilisation',
      duration: '~4 min',
      note: '10 questions, avec embranchements selon la fréquence d’utilisation.',
      questions: [
        {
          type: 'Choix multiple',
          text: 'À quelle fréquence avez-vous utilisé la nouvelle fonctionnalité au cours des 14 derniers jours ?',
        },
        { type: 'Ouverte', text: 'Quelle tâche principale espériez-vous confier à cette fonctionnalité ?' },
        { type: 'Ouverte', text: 'Si nous supprimions cette fonctionnalité demain, que feriez-vous à la place ?' },
        { type: 'Likert 1 à 5', text: 'Aujourd’hui, dans quelle mesure êtes-vous satisfait de la fonctionnalité ?' },
        { type: 'Conditionnelle', text: 'Quelle partie vous a semblé mal finie ? (affichée quand Q4 vaut 3 ou moins)' },
        { type: 'Sélection multiple', text: 'Dans quels workflows l’avez-vous utilisée ?' },
        { type: 'Ouverte', text: 'Qu’est-ce qui vous ferait l’utiliser tous les jours ?' },
        { type: 'NPS', text: 'Quelle est la probabilité que vous parliez de cette fonctionnalité à un collègue ?' },
        { type: 'Oui / Non', text: 'Paieriez-vous un supplément pour une version avancée de cette fonctionnalité ?' },
        { type: 'Facultative', text: 'Autre chose que nous devrions corriger ?' },
      ],
    },
  },

  attributes: {
    eyebrow: 'Ce qu’il accepte',
    title: 'Tout ce que le générateur accepte, produit et connecte',
    description:
      'Trois points de départ, trois formats produits, six façons de diffuser et une liste d’intégrations natives lisible d’un coup d’œil.',
    inputs: {
      title: 'Entrées',
      subtitle: 'Ce que l’IA accepte',
      description:
        'Un prompt en texte libre, une liste de questions existantes ou un brief en PDF. L’IA lit le fichier et rédige un sondage à partir de son contenu, au lieu de simplement le recopier.',
      chips: ['Prompt', 'Coller des questions', 'Import de PDF'],
    },
    questionTypes: {
      title: 'Types de questions',
      subtitle: 'Ce que l’IA génère',
      description:
        'Choix multiple, choix unique et liste déroulante. Vrai/faux est proposé comme un choix unique, avec Vrai et Faux comme options. Les questions ouvertes, les échelles, les notations, le NPS et les champs de date s’ajoutent dans l’éditeur en un clic.',
      chips: [
        'Choix multiple',
        'Choix unique',
        'Liste déroulante',
        'Vrai / faux',
        'Ouverte (dans l’éditeur)',
        'Échelle NPS / CSAT',
      ],
    },
    sharing: {
      title: 'Partage',
      subtitle: 'Où le sondage est diffusé',
      description:
        'Lien public, QR code (PNG, JPEG ou SVG, couleurs personnalisables) ou intégration dans six mises en page. L’intégration fonctionne sur Webflow, WordPress, Wix, Shopify, Canva et tout HTML personnalisé.',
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
    integrations: {
      title: 'Intégrations',
      subtitle: 'Où vont les données',
      description:
        'Intégrations natives avec HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly et n8n, plus des webhooks (envoi créé, modifié ou supprimé) et Zapier pour tout le reste. Déclenchez des workflows à chaque envoi, envoyez les réponses directement dans un CRM ou orientez-les automatiquement selon la réponse.',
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
  },

  quality: {
    eyebrow: 'Qualité des questions',
    title: 'Repérez les biais avant de publier',
    paragraphs: [
      'Les formulations orientées, à présupposé, doubles, absolues et prescriptives sont signalées avant l’envoi. Le générateur ne prétend pas être parfait. La dernière relecture se fait dans l’éditeur, avec des alertes de biais à côté de chaque question suspecte.',
      'Chaque brouillon passe par l’éditeur avant d’être publié. Reformulez la question, changez l’échelle, supprimez le champ, modifiez l’ordre. L’IA s’occupe des 80 % évidents, et vous consacrez votre temps aux 20 % qui demandent un jugement humain.',
    ],
    flagsLabel: 'Ce que l’éditeur signale',
    flagsTitle: 'Cinq types de biais que l’IA repère',
    flags: [
      {
        name: 'Questions orientées',
        description: ', qui poussent le répondant vers une réponse précise (« Ne pensez-vous pas que... »).',
      },
      {
        name: 'Questions à présupposé',
        description: ', qui partent de suppositions que le répondant n’a pas confirmées (« À quelle fréquence... »).',
      },
      {
        name: 'Questions doubles',
        description: ', qui demandent deux choses à la fois (« Était-ce rapide et facile ? »).',
      },
      {
        name: 'Formulations absolues',
        description:
          ', avec des mots comme « toujours », « jamais » ou « chaque » qui imposent une lecture tout ou rien.',
      },
      {
        name: 'Échelles prescriptives',
        description: ', dont les libellés portent eux-mêmes un jugement de valeur (« excellent / mauvais »).',
      },
    ],
  },

  compare: {
    eyebrow: 'Côte à côte',
    title: 'Générateur de sondages IA ou outil de sondage classique',
    description:
      'Les deux publient des sondages. Un seul fait la différence entre une échelle de Likert et une question orientée. Voici en huit lignes où chacun a sa place.',
    task: 'Tâche',
    ai: 'Générateur de sondages IA de Formester',
    traditional: 'Outil de sondage classique',
    firstDraft: {
      label: 'Temps jusqu’au premier brouillon',
      ai: '~30 secondes à partir d’un prompt ou d’un PDF',
      traditional: '60 à 90 minutes de rédaction manuelle',
    },
    bias: {
      label: 'Détection des biais',
      ai: 'Signale les formulations orientées, doubles, absolues et prescriptives avant la publication',
      traditional: 'Aucune',
    },
    questionTypes: {
      label: 'Variété des types de questions',
      ai: 'Choix multiple, choix unique, liste déroulante, échelle, notation, NPS, vrai/faux, question ouverte',
      traditional: 'Les mêmes types, configurés à la main question par question',
    },
    logic: {
      label: 'Logique et embranchements',
      ai: 'Logique conditionnelle suggérée et appliquée automatiquement (détracteurs et promoteurs suivent des parcours différents)',
      traditional: 'Créée à la main, règle par règle',
    },
    brand: {
      label: 'Cohérence de marque',
      ai: 'L’IA réécrit dans le ton de votre marque une fois votre charte graphique importée',
      traditional: 'Modification manuelle question par question',
    },
    languages: {
      label: 'Multilingue',
      ai: 'Plus de 180 langues grâce à la traduction par IA, synchronisées pendant que vous modifiez',
      traditional: 'Traduction manuelle ou facturée par langue',
    },
    source: {
      label: 'Rédaction à partir de vos sources',
      ai: 'Lit un brief en PDF et rédige les questions à partir de vos propres documents',
      traditional: 'Ne peut pas rédiger à partir d’un brief',
    },
    traditionalWins: {
      label: 'Quand l’outil classique l’emporte',
      ai: 'Jamais pour les sondages du quotidien',
      traditional: 'Questionnaires très réglementés (cliniques, mentions légales) où la formulation exacte est imposée',
    },
    caption: 'L’IA fait office d’éditeur. La stratégie reste la vôtre.',
  },

  steps: {
    title: 'Comment fonctionne le générateur de sondages IA, en quatre étapes',
    description:
      'Le parcours est le même, que vous partiez d’un prompt, d’un brief en PDF ou de l’un des plus de 100 modèles.',
    prompt: {
      title: 'Saisissez votre prompt',
      description:
        'Tapez un prompt, déposez un brief en PDF ou choisissez un modèle. Soyez aussi précis que vous le souhaitez. « Baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes, 8 questions, Likert et deux questions ouvertes » donne un meilleur brouillon que « un sondage pour les salariés ».',
      imageAlt: 'Capture d’écran du générateur de sondages IA de Formester',
    },
    customize: {
      title: 'Personnalisez le contenu et le design',
      description:
        'Utilisez l’interface glisser-déposer pour modifier des questions, supprimer celles qui ne servent pas ou en ajouter. Ajoutez des images, des vidéos ou des éléments de votre marque. Ajustez les thèmes, les polices et les mises en page à votre style.',
      imageAlt:
        'Reformulez n’importe quelle question, changez les types de questions, ajoutez des images ou des vidéos et appliquez votre charte graphique (logo, couleurs, polices) en une seule fois. Ajoutez une logique conditionnelle pour orienter automatiquement détracteurs et promoteurs vers des questions de suivi différentes',
    },
    share: {
      title: 'Diffusez-le par lien, QR code ou intégration',
      description:
        'Partagez un lien public, un QR code ou intégrez le sondage à n’importe quel site dans six mises en page (standard, pop-up, barre latérale, onglet latéral, popover, plein écran). Les intégrations natives HubSpot, Google Sheets, Slack, Stripe et Calendly se déclenchent à chaque envoi',
      imageAlt: 'Capture d’écran des envois partiels dans Formester',
    },
    analyze: {
      title: 'Analysez les résultats',
      description_markdown:
        'Suivez les réponses en temps réel dans le tableau de bord d’**[analyse des formulaires](/features/form-analytics/)**. Exportez les résultats en CSV ou vers Google Sheets pour une analyse plus poussée. Utilisez les envois partiels pour voir les réponses incomplètes ou abandonnées.',
      imageAlt: 'Capture d’écran des envois partiels dans Formester',
    },
  },

  benefits: {
    eyebrow: 'Pourquoi notre générateur',
    title: 'Trois choses que notre générateur de sondages fait et qu’une page blanche ne fait pas',
    description:
      'Créez des sondages en un instant avec un générateur de sondages IA qui rédige des questions pertinentes à partir de votre prompt et réduit le travail manuel.',
    start: {
      title: 'Fini la page blanche',
      description:
        'La plupart des sondages demandent 90 minutes de rédaction. Ce ne sont pas les questions qui sont difficiles, c’est de savoir par où commencer. Collez votre idée, obtenez un brouillon, modifiez-le. La première question utile apparaît en moins de 30 secondes.',
    },
    questions: {
      title: 'S’inspire des questions qui fonctionnent vraiment',
      description:
        'Le générateur s’appuie sur les modèles de CSAT, de NPS, d’eNPS et de baromètres qui obtiennent 20 à 30 % de taux de réponse dans les sondages clients et 76 % en moyenne dans les sondages auprès des salariés, selon des benchmarks sectoriels de 2025. Utilisez ces modèles, reformulez les questions, publiez le sondage.',
    },
    bias: {
      title: 'Repérez les biais avant de publier',
      description:
        'Les formulations orientées, doubles, absolues et prescriptives sont signalées avant l’envoi. Le générateur ne prétend pas être parfait. Environ un tiers des items de sondage rédigés par IA passent les tests psychométriques sans modification, selon une étude de 2025 publiée dans Current Psychology. C’est pourquoi chaque brouillon passe par l’éditeur avant d’être publié.',
    },
  },

  features: {
    title: 'Fonctionnalités avancées de sondage IA',
    offline: {
      title: 'Collecte de réponses hors ligne',
      description_markdown:
        'Pas d’internet ? Pas de problème ! Permettez aux répondants de **[remplir vos sondages hors ligne](/features/offline-forms/)**. Une fois la connexion revenue, les réponses se synchronisent automatiquement.',
      imageAlt: 'Capture d’écran de la fonctionnalité de formulaires hors ligne de Formester',
    },
    qrCode: {
      title: 'Générateur de QR code',
      description_markdown:
        'Chaque sondage a son **[propre QR code](/features/qr-code-generator/)** : les participants y accèdent et répondent en un simple scan.',
      imageAlt: 'Capture d’écran du partage d’un QR code personnalisé dans Formester',
    },
    autoresponder: {
      title: 'Réponse automatique par e-mail',
      description_markdown:
        'Envoyez automatiquement des e-mails de confirmation, de remerciement ou de suivi aux répondants grâce à la **[réponse automatique par e-mail](/features/autoresponder-email/)**. Vous pouvez aussi être averti dès qu’une nouvelle réponse arrive.',
      imageAlt: 'Capture d’écran de la réponse automatique par e-mail de Formester',
    },
    integrations: {
      title: 'Plus de 1 000 applications connectées',
      description_markdown:
        'Connectez Google Sheets, Slack, HubSpot, Zapier et bien d’autres pour **[automatiser vos workflows](/integrations/)** et tirer facilement des enseignements des réponses.',
      imageAlt: 'Écran de publication des formulaires de Formester',
    },
  },

  teams: {
    eyebrow: 'Qui utilise Formester',
    title: 'Conçu pour l’équipe qui doit envoyer le sondage lundi',
    description:
      'Six types d’équipes ouvrent ce générateur chaque semaine. Chacune part d’un point différent, et toutes publient de la même façon. Les modèles sont en anglais.',
    hr: {
      title: 'Équipes RH',
      description:
        'Menez des baromètres d’engagement trimestriels, des eNPS, des entretiens de départ et des points d’étape d’intégration. Importez une fiche de poste ou un document sur vos valeurs en PDF, et l’IA garde un vocabulaire cohérent tout au long du cycle.',
      button: 'Modèle d’engagement des salariés →',
    },
    marketing: {
      title: 'Marketing',
      description:
        'Validez votre positionnement et vos messages, mesurez la notoriété de votre marque, recueillez des retours après vos campagnes. L’IA reformule les questions dans le ton de votre marque, au lieu de sonner comme un institut d’études.',
      button: 'Modèle de notoriété de marque →',
    },
    product: {
      title: 'Chefs de produit',
      description:
        'Testez l’utilité d’une fonctionnalité avant de la développer, validez un nom et déterminez quelle question poser pour orienter votre feuille de route. Collez un PRD et le sondage atteint les bons répondants en moins d’une heure.',
      button: 'Modèle de feedback client →',
    },
    customerSuccess: {
      title: 'Succès client',
      description:
        'NPS, CSAT, score de risque de résiliation et sondages après résolution. La logique conditionnelle oriente automatiquement détracteurs et promoteurs vers le bon suivi.',
      button: 'Modèle de satisfaction client →',
    },
    research: {
      title: 'Chercheurs',
      description:
        'Menez des études de marché, des questionnaires de présélection et des suivis longitudinaux de cohortes. L’IA vous aide à éviter les quatre biais les plus courants (questions orientées, doubles, absolues et prescriptives) avant de publier.',
      button: 'Modèle de comportement des consommateurs →',
    },
    education: {
      title: 'Enseignants et formateurs',
      description:
        'Retours sur un cours, évaluation des enseignants, évaluation après une formation, bilan de fin de trimestre. Transformez le même sondage en quiz en un clic quand vous devez noter les réponses.',
      button: 'Modèle d’évaluation de cours →',
    },
  },

  templates: {
    eyebrow: 'Modèles',
    title: 'Plus de 100 modèles de sondage qui passent déjà le contrôle des biais',
    description:
      'Chaque modèle est un vrai sondage que nous avons publié ou qui s’appuie sur un benchmark publié. Choisissez-en un, collez un prompt pour l’adapter, puis envoyez-le. Les modèles sont en anglais.',
    csat: 'Sondage de satisfaction client (CSAT)',
    nps: 'Sondage Net Promoter Score (NPS), guide en anglais',
    engagement: 'Sondage d’engagement des salariés',
    feedback: 'Sondage de feedback client',
    brand: 'Sondage de notoriété de marque',
    course: 'Sondage d’évaluation de cours',
    button: 'Voir les plus de 100 modèles de sondage →',
  },

  privacy: {
    eyebrow: 'Confidentialité et données',
    title: 'Les données de vos sondages vous appartiennent. Nous ne les utilisons pas pour entraîner des modèles d’IA.',
    paragraphs: [
      'Les Données Client envoyées à Formester ne servent pas à entraîner des modèles d’IA, à diffuser de la publicité, à faire de l’analyse ou à alimenter le marketing. C’est écrit dans la section 4.4 de notre Data Processing Addendum (DPA), et non caché dans un article d’aide. Le moteur d’IA qui rédige vos questions est Google Gemini, cité dans la liste des sous-traitants de notre DPA pour que vous puissiez le vérifier en 30 secondes.',
      'Votre compte est chiffré au repos, vos réponses transitent via TLS et les données de paiement bénéficient d’une couche AES-256 supplémentaire via Stripe. Nous sommes conformes au RGPD, au UK GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001, et nous le disons sur la page sécurité plutôt que de laisser croire le contraire. Pour les données soumises à la loi HIPAA, nous signons un BAA avec l’[offre Enterprise](/enterprise/).',
    ],
    quoteLabel: 'Section 4.4 du DPA · janvier 2026',
    quote:
      '« Formester n’utilisera pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de modèles d’intelligence artificielle ou d’apprentissage automatique, sauf si cela est strictement nécessaire pour fournir les Services. »',
    quoteSource: 'Data Processing Addendum (DPA) de Formester, en vigueur depuis janvier 2026. Traduit de l’anglais.',
    dpaLink: 'Lire le DPA →',
    securityLink: 'Présentation de la sécurité →',
  },

  api: {
    eyebrow: 'Conçu pour les workflows IA',
    title: 'Les réponses à vos sondages, prêtes pour l’IA que vous utilisez déjà.',
    description:
      'Chaque sondage Formester est livré avec une API REST et un serveur MCP : les réponses ne s’arrêtent pas à un fichier CSV. Envoyez le NPS à votre agent de succès client. Transmettez l’eNPS à votre copilote RH. Aucun autre outil de cette liste ne propose MCP.',
    mcp: {
      badge: 'Serveur MCP',
      title: 'Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.',
      chips: ['Claude', 'ChatGPT', 'Agents personnalisés'],
      description:
        'Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement vos réponses. Demandez à Claude « qu’ont dit les détracteurs au dernier trimestre ? », ou demandez à un agent personnalisé de signaler les réponses à CSAT faible au chargé de compte d’astreinte. La même intégration alimente les copilotes RH qui suivent l’eNPS en temps réel.',
      button: 'Lire la documentation MCP (en anglais) →',
    },
    rest: {
      badge: 'API REST v2',
      title: 'Ou développez directement sur l’API REST.',
      chips: ['Jeton en libre-service', 'Portée sur toute l’organisation', 'Offre Business ou supérieure'],
      description:
        'Importez les réponses dans votre entrepôt de données, renvoyez depuis votre CRM des liens de sondage préremplis ou créez votre propre workflow d’analyse. Obtenez votre jeton en deux clics sur app.formester.com/api. Pas de ticket au support, pas d’attente.',
      button: 'Lire la documentation de l’API (en anglais) →',
    },
  },

  testimonials: {
    title: 'Témoignages',
    note: 'Les témoignages ont été traduits de l’anglais.',
    alex: 'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
    chris:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
    costanza:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
    michele:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
    deepika:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
  },

  cta: {
    title: 'Prêt à créer le formulaire idéal ?',
    description:
      'Accédez à l’IA avancée, aux formulaires illimités et plus encore. Consultez les tarifs pour plus de détails.',
    button: 'Commencer gratuitement',
  },

  tools: {
    eyebrow: 'Plus de Formester',
    title: 'Plus d’outils IA de Formester',
    description:
      'Le même moteur de rédaction, appliqué à quatre autres choses que vous devez sans doute aussi créer aujourd’hui.',
    button: 'Découvrir →',
    forms: {
      title: 'Générateur de formulaire IA',
      description:
        'Créez n’importe quel formulaire (capture de leads, inscription, admission) à partir d’un prompt ou d’un PDF.',
    },
    quizzes: {
      title: 'Créateur de quiz IA',
      description:
        'Des quiz corrigés automatiquement, avec points pondérés, chronomètre et résultats selon les réponses.',
    },
    multilingual: {
      title: 'Formulaires multilingues par IA',
      description: 'Un formulaire source, plus de 180 langues, toujours synchronisées.',
    },
    logic: {
      title: 'Logique conditionnelle par IA',
      description: 'Créez des parcours de logique conditionnelle à partir d’une description en langage courant.',
    },
  },

  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        question: 'Comment l’IA aide-t-elle à créer un sondage ?',
        answer:
          'L’IA de Formester génère des questions pertinentes, améliore la structure et crée des sondages prêts à l’emploi à partir de vos indications.',
      },
      {
        question: 'Puis-je modifier les questions générées par l’IA ?',
        answer:
          'Oui. Vous pouvez personnaliser entièrement les questions, en ajouter de nouvelles et ajuster la mise en page à tout moment.',
      },
      {
        question: 'Le générateur de sondages IA de Formester est-il gratuit ?',
        answer:
          'Oui. Les fonctionnalités de base du sondage IA sont gratuites. Les outils avancés sont disponibles dans les offres payantes.',
      },
      {
        question: 'Puis-je transformer mon sondage en quiz ou en sondage express ?',
        answer:
          'Oui, dans les deux cas. Dans le même éditeur, un sondage devient un quiz noté, avec points pondérés, seuil de réussite et chronomètre. En un clic, un sondage devient aussi un sondage express à une seule question, à intégrer sur les réseaux sociaux ou dans un popover en onglet latéral.',
      },
      {
        question: 'Qu’accepte le générateur de sondages IA ?',
        answer:
          'Trois choses. Un prompt en texte libre (écrivez ce dont vous avez besoin avec vos propres mots), une liste de questions (Formester les réordonne, les modifie et les structure) ou un brief en PDF (l’IA lit le fichier et rédige les questions à partir de vos propres documents). Les fichiers DOCX et PowerPoint, les images et les URL publiques ne sont pas acceptés aujourd’hui.',
      },
      {
        question: 'Quels types de questions l’IA génère-t-elle ?',
        answer:
          'Choix multiple, choix unique et liste déroulante. Vrai/faux est proposé comme un choix unique, avec Vrai et Faux comme options. Les questions ouvertes, les échelles, les notations, le NPS et les champs de date s’ajoutent dans l’éditeur en un clic.',
      },
      {
        question: 'Que comprend vraiment l’offre gratuite ?',
        answer: `Formulaires illimités, réponses illimitées, le générateur de sondages IA, tous les types de champs, l’analyse des abandons et l’encaissement de paiements. La marque Formester apparaît sur les sondages de l’offre gratuite. Le retrait de la marque commence avec l’offre Personal, à ${personalMonthly.price}/mois.`,
      },
      {
        question: 'Que fait Formester des données que j’envoie à l’IA ?',
        answer:
          'Les Données Client ne servent pas à entraîner des modèles d’IA, à diffuser de la publicité, à faire du marketing ou à alimenter des analyses, comme l’indique la section 4.4 de notre DPA. Le moteur d’IA est Google Gemini, cité dans la liste des sous-traitants du même DPA. Nous sommes conformes au RGPD, au UK GDPR et au CCPA. Les données transitent via TLS, sont chiffrées au repos, et les données de paiement bénéficient d’une couche AES-256 supplémentaire via Stripe.',
      },
      {
        question: 'Comment partager un sondage créé avec l’IA ?',
        answer:
          'Trois options. Un lien public (avec protection par mot de passe facultative), un QR code (téléchargeable en PNG, JPEG ou SVG, couleurs personnalisables) ou un code d’intégration dans six mises en page : standard, pop-up, barre latérale, onglet latéral, popover et plein écran. L’intégration fonctionne sur Webflow, WordPress, Wix, Shopify, Canva ou tout HTML personnalisé.',
      },
      {
        question: 'Puis-je mener un sondage dans une autre langue ?',
        answer:
          'Oui. La traduction par IA prend en charge plus de 180 langues à partir d’un seul sondage source, et les traductions restent synchronisées si vous modifiez l’original. Vous pouvez aussi traduire à la main, champ par champ, pour garder un contrôle total sur la formulation.',
      },
      {
        question: 'Quelles intégrations se déclenchent automatiquement à chaque nouvelle réponse ?',
        answer:
          'Natives : HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 et GTM. Les webhooks se déclenchent quand un envoi est créé, modifié ou supprimé. Zapier couvre tout le reste avec plus de 1 000 applications. Le préremplissage depuis Google Sheets, Airtable, Notion, Excel et la plupart des CRM est aussi pris en charge.',
      },
      {
        question: 'Les questions de sondage générées par IA sont-elles fiables ?',
        answer:
          'Une étude de 2025 publiée dans BMC Medical Education a montré que 22 % des questions à meilleure réponse unique rédigées par IA étaient utilisables telles quelles, que 47 % demandaient de légères révisions et que 31 % devaient être entièrement retravaillées. Une autre étude de 2025, parue dans Current Psychology, a montré qu’environ deux tiers des items de sondage générés par IA avaient de bonnes propriétés psychométriques (saturations factorielles supérieures à 0,40), et qu’un tiers équivalait à des mesures reconnues rédigées par des humains. En résumé : l’IA vous donne vite un bon brouillon. L’éditeur en fait un sondage digne d’être diffusé.',
      },
      {
        question: 'Peut-on répondre à un sondage hors ligne ?',
        answer:
          'Oui. Avec le mode hors ligne de Formester, les répondants peuvent remplir un sondage sans connexion internet. Les réponses se synchronisent automatiquement quand l’appareil se reconnecte. C’est utile pour les études de terrain, les sondages en magasin, les salons et la collecte de données en zone rurale.',
      },
    ],
  },
}
