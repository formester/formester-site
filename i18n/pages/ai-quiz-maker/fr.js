import { personalMonthly } from '../../../constants/plan.fr.js'
import { USER_COUNT } from '../../../constants/userCount.fr.js'

export default {
  meta: {
    title: 'Créer un quiz en ligne gratuit avec l’IA | Formester',
    description:
      'Créez un quiz en ligne gratuit avec l’IA : un prompt ou un PDF devient un quiz noté ou à profils en quelques secondes. Pour l’école, les RH et le marketing.',
    keywords:
      'créer un quiz, créer un quiz en ligne, créer un quiz avec ia, générateur de quiz, générateur de quiz ia, quiz en ligne gratuit, qcm en ligne',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Accueil',
    breadcrumb: 'Créer un quiz avec l’IA',
    appName: 'Créateur de quiz IA de Formester',
    appDescription:
      'Transformez n’importe quel prompt ou PDF en quiz noté, à profils ou de personnalité en 30 secondes. Modifiez chaque question rédigée par l’IA, partagez par lien, QR code ou intégration, et suivez les résultats dans un seul tableau de bord.',
  },

  hero: {
    title: 'Créez un quiz avec l’IA : d’un prompt ou d’un PDF à **un quiz noté** en 30 secondes',
    description:
      'Créez vos quiz plus vite avec l’IA. Saisissez simplement un sujet : notre générateur de quiz IA prépare les questions, les réponses et la notation pour vous.',
    button: 'Générer mon quiz',
    placeholder: 'La photosynthèse en 4e : 10 questions à choix multiple avec explications',
    suggestions: {
      science: {
        label: 'Quiz de SVT, 4e',
        text: 'Créez un quiz sur la photosynthèse pour une classe de 4e, avec 10 questions à choix multiple et une notation.',
      },
      outcome: {
        label: 'Quiz à profils',
        text: 'Créez un quiz à profils de 5 questions pour aider chacun à trouver l’offre qui lui convient, avec collecte de l’e-mail.',
      },
      compliance: {
        label: 'Quiz de conformité',
        text: 'Créez un quiz de 10 questions sur le harcèlement au travail, avec une note de réussite de 80 % et un certificat.',
      },
    },
    footer: ['Sans code', `Plus de ${USER_COUNT} utilisateurs`, 'Sans carte bancaire'],
  },

  trustBadges: {
    title: `Plus de ${USER_COUNT} enseignants, professionnels RH, marketeurs et formateurs font confiance à Formester`,
    description:
      'Créez vos quiz en toute confiance. Formester est très bien noté sur les principales plateformes d’avis pour son générateur de quiz IA, sa facilité d’utilisation et sa correction automatique.',
  },

  overview: {
    title: 'Sources, types de questions et modes de diffusion',
    description: 'Ce que vous pouvez fournir, ce qui en ressort et où le quiz peut être diffusé.',
    inputs: {
      title: 'Ce que Formester lit',
      label: 'Entrées',
      description:
        'Un prompt en texte libre, une liste de questions que vous avez déjà ou un PDF du contenu source (jusqu’à 100 Mo avec l’offre Free, 1 Go avec Personal et 50 Go avec Business). Tapez le sujet et laissez l’IA rédiger, ou importez le chapitre, la présentation ou l’article sur lequel portera le quiz.',
      tags: ['Prompt', 'Liste de questions', 'PDF', 'Jusqu’à 50 Go'],
    },
    questionTypes: {
      title: 'Ce que l’IA génère',
      label: 'Types de questions',
      description:
        'Choix multiple, choix unique, listes déroulantes et vrai ou faux (proposé comme un choix unique, avec Vrai et Faux comme options). Mélangez les types de questions dans un même quiz, pondérez chaque question différemment, ajoutez des points négatifs pour les mauvaises réponses et activez la validation des réponses pour qu’une mauvaise réponse affiche aussitôt un indice ou une explication.',
      tags: [
        'Choix multiple',
        'Choix unique',
        'Liste déroulante',
        'Vrai / faux',
        'Points négatifs',
        'Validation des réponses',
      ],
    },
    sharing: {
      title: 'Où diffuser votre quiz',
      label: 'Partage et intégration',
      description:
        'Lien public, QR code et code d’intégration inclus d’office. Envoyez-le par e-mail, publiez-le sur une page produit, ajoutez-le à un portail de formation ou imprimez le QR code sur un support papier.',
      tags: ['Lien', 'QR code', 'Intégration', 'E-mail', 'Impression'],
    },
    results: {
      title: 'Ce que vous obtenez',
      label: 'Notation et statistiques',
      description:
        'Score par quiz, détail par question, temps passé, taux de complétion, récupération des envois partiels et abandons par question. Envoyez les résultats vers HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion ou l’une des plus de 1 000 applications que Formester connecte, ou déclenchez un webhook à chaque envoi.',
      tags: [
        'Correction automatique',
        'Réussite / échec',
        'Orientation par profil',
        'Envois partiels',
        'Webhook',
        'Plus de 1 000 intégrations',
      ],
    },
  },

  quality: {
    eyebrow: 'Qualité des questions',
    title: 'Le modèle écrit le premier jet. Vous publiez la version finale.',
    description:
      'Formester fonctionne avec Google Gemini, s’appuie sur le contenu que vous avez importé pour chaque question, affiche le passage source à côté de chaque question pendant la relecture, signale toute réponse marquée comme correcte par le modèle quand le texte source est ambigu, et ne verrouille rien avant que vous cliquiez sur Publish. Le contenu que vous importez ne sert à entraîner aucun modèle tiers. La relecture n’est pas facultative, et c’est voulu.',
    quoteLabel: 'Pourquoi relire',
    quote: '« Les questions de test générées par IA doivent être relues par un humain avant usage. »',
    quoteNote:
      'Les études indépendantes concluent régulièrement que les questions générées par IA doivent être relues par un humain avant d’être utilisées avec des élèves ou des apprenants. Le parcours de relecture de Formester fait de cette étape la règle, pas une option ajoutée après coup.',
  },

  steps: {
    title: 'Comment créer un quiz en moins d’une minute',
    description: 'Quatre étapes pour passer de zéro à un quiz prêt à envoyer.',
    content: {
      title: 'Apportez votre contenu',
      description:
        'Collez un prompt comme « Bases de l’algèbre pour la 3e, 10 questions à choix multiple » ou importez le PDF du chapitre, de la présentation de formation ou de l’article sur lequel portera le quiz. Formester le lit et en extrait les faits à tester.',
    },
    shape: {
      title: 'Choisissez le format',
      description:
        'Choisissez le nombre de questions et le format voulu (choix multiple, choix unique, liste déroulante, question avec image ou avec vidéo). Noté ou à profils, chronométré ou non, avec ou sans validation des réponses.',
    },
    review: {
      title: 'Relisez et modifiez',
      description:
        'Le brouillon s’ouvre dans l’éditeur de quiz. Reformulez, changez une bonne réponse, ajoutez une question oubliée par l’IA, modifiez les points, fixez une note de réussite. Rien n’est publié sans votre accord.',
    },
    share: {
      title: 'Partagez et suivez',
      description:
        'Publiez un lien public, générez un QR code ou intégrez le quiz à votre site. Chaque envoi arrive dans le tableau de bord avec le score, le temps passé, le taux de complétion et la récupération des envois partiels. Envoyez les résultats vers HubSpot, Salesforce, Google Sheets, Slack ou l’une des plus de 1 000 applications que Formester connecte.',
    },
  },

  benefits: {
    title: 'Pourquoi les équipes choisissent Formester plutôt que les dix autres créateurs de quiz IA',
    description: 'Générer le quiz, c’est la partie facile. Ce qui vous fait rester, c’est la suite.',
    faster: {
      title: 'Créez plus vite des quiz captivants',
      description:
        'Concevez avec l’IA des quiz ludiques et interactifs qui retiennent l’attention, pour apprendre comme pour se divertir.',
    },
    setup: {
      title: 'Une prise en main simple et rapide',
      description:
        'Avec notre créateur de quiz à profils propulsé par l’IA, vous créez des quiz rapidement, même sans expérience.',
    },
    scoring: {
      title: 'Notez à votre façon',
      description:
        'Quiz notés avec seuil de réussite, quiz à profils qui orientent chacun vers un résultat selon ses réponses, ou un mélange des deux. Points pondérés par question, points négatifs pour les mauvaises réponses, chronomètre et validation des réponses qui affiche aussitôt un indice ou une explication quand un apprenant se trompe. Tout est inclus.',
    },
    outcomes: {
      title: 'Des résultats entièrement personnalisables',
      description:
        'Adaptez les résultats du quiz aux réponses de chacun, pour que chaque quiz soit unique et pertinent.',
    },
    editing: {
      title: 'Modifiez chaque question avant de publier',
      description:
        'L’IA écrit le premier jet, pas la version finale. Réordonnez les questions, reformulez les choix de réponse, changez la bonne réponse ou supprimez celles qui ne conviennent pas. Votre quiz, vos mots.',
    },
    results: {
      title: 'Résultats et retours immédiats',
      description:
        'Vos participants obtiennent leurs résultats tout de suite : ils connaissent leur score ou leur profil dès la fin du quiz.',
    },
    sharing: {
      title: 'Partagez par lien, QR code ou intégration',
      description:
        'Chaque quiz a un lien public et un QR code, et s’intègre à n’importe quel site avec un code de deux lignes. Mettez-le dans un e-mail, un module de formation, un message Slack ou une page produit. Les réponses arrivent dans le même tableau de bord, quel que soit le canal.',
    },
    useCases: {
      title: 'Pour de nombreux usages',
      description:
        'Utilisez les quiz pour l’enseignement, les retours clients ou la formation des équipes : ils servent dans tous les domaines.',
    },
  },

  audience: {
    eyebrow: 'Pour qui',
    title: 'Qui utilise le **créateur de quiz IA**',
    description: 'Conçu pour tous ceux qui ont besoin de quiz rapides, fiables et professionnels, sans travail manuel.',
    teachers: {
      tag: 'Enseignants',
      body: 'Importez le PDF d’un chapitre ou collez le plan de votre cours, et Formester rédige un quiz noté qui correspond à ce que vous avez vraiment enseigné. Corrigez-le automatiquement, activez la validation des réponses pour qu’une mauvaise réponse soit suivie d’un indice ou d’une explication, et repérez dans le tableau de bord l’élève qui décroche dès la quatrième semaine, pas la quatorzième.',
    },
    marketing: {
      tag: 'Marketeurs',
      body: 'Des quiz d’acquisition qui notent le visiteur, l’orientent vers une page de résultat avec son profil et envoient le lead qualifié vers HubSpot, Salesforce ou Mailchimp grâce aux intégrations de Formester. Appliquez votre charte graphique, testez plusieurs versions du texte de la page de résultat et suivez les abandons par question dans les statistiques.',
    },
    hr: {
      tag: 'Équipes RH',
      body: 'Tests de connaissances pendant l’intégration, rappels annuels de conformité et tests de compréhension des règles internes qui prouvent que les gens ont lu ce que vous avez envoyé. Formester suit les tentatives, le temps passé et les notes de réussite pour chaque recrue, avec une logique conditionnelle qui renvoie le salarié vers le bon document en cas d’erreur, avant qu’il ne repasse le test.',
    },
    coaches: {
      tag: 'Coachs et formateurs',
      body: 'Diagnostics avant un appel, quiz d’accueil de type personnalité et points d’étape. La logique de profils oriente chaque client vers une page de résultat personnalisée avec son image, son texte et sa prochaine étape, et les réponses se synchronisent avec votre CRM pour que vous arriviez à chaque séance en sachant déjà ce qu’il a répondu.',
    },
    courses: {
      tag: 'Créateurs de formations',
      body: 'Générez un quiz de diagnostic à partir d’un prompt qui indique le sujet de la formation, un contrôle par module à partir du PDF de chaque chapitre et un quiz de synthèse à partir du programme complet. Combinez notation et profils pour que le même quiz évalue les connaissances et oriente les apprenants vers le module suivant selon leurs erreurs.',
    },
  },

  templates: {
    title: 'Partez d’un modèle de quiz',
    description:
      'Tous les modèles ci-dessous sont entièrement modifiables. Changez les questions et la notation, et appliquez votre marque en un clic. Les modèles sont en anglais.',
    all: 'Tous les modèles de quiz (plus de 50)',
    training: 'Quiz de formation des salariés',
    generalKnowledge: 'QCM de culture générale',
    realEstate: 'Quiz d’acquisition de leads immobiliers',
    finance: 'Quiz de santé financière',
    leadership: 'Quiz sur votre style de leadership',
    vocabulary: 'Quiz de vocabulaire',
    job: 'Quiz d’orientation professionnelle',
  },

  compare: {
    title: 'Créateur de quiz IA ou méthode classique',
    description: 'Quand l’IA vaut le coup, et quand un éditeur glisser-déposer reste le meilleur choix.',
    task: 'Tâche',
    formester: 'Créateur de quiz IA de Formester',
    traditional: 'Créateur de quiz classique',
    time: {
      label: 'Temps jusqu’à la première question',
      formester: 'Moins de 20 secondes à partir d’un prompt ou d’un PDF',
      traditional: '15 à 45 minutes pour écrire 10 questions de zéro',
    },
    writing: {
      label: 'Rédaction des questions',
      formester: 'L’IA rédige, vous modifiez',
      traditional: 'Vous écrivez chaque mot',
    },
    grading: {
      label: 'Logique de notation',
      formester: 'Correction automatique, seuils de réussite, orientation par profil, points pondérés, chronomètre',
      traditional: 'Correction automatique, en général avec des modèles',
    },
    pdf: {
      label: 'Génération à partir d’un PDF',
      formester: 'Oui. Importez le chapitre ou la présentation.',
      traditional: 'Non. Vous lisez la source, puis vous tapez.',
    },
    editing: {
      label: 'Contrôle des modifications',
      formester: 'Chaque question modifiable avant publication',
      traditional: 'Chaque question modifiable',
    },
    validation: {
      label: 'Validation des réponses (retour immédiat, indices)',
      formester: 'Intégrée',
      traditional: 'Souvent un réglage à part',
    },
    bestFor: {
      label: 'Idéal pour',
      formester: 'Premiers jets, tests de connaissances sur de gros contenus, formation à grande échelle',
      traditional: 'Petits quiz sur mesure où chaque mot compte',
    },
    weakness: {
      label: 'Point faible',
      formester: '5 à 10 % des questions générées doivent être reformulées',
      traditional: 'Lent quand le contenu source est volumineux',
    },
    note: 'Les deux existent dans Formester. Commencez un quiz avec l’IA, modifiez-le à la main ou passez-vous de l’IA et partez de zéro. Le tableau de bord est le même dans tous les cas.',
  },

  extras: {
    title: 'Ce que les enseignants, les formateurs et les marketeurs aiment dans nos quiz',
    limit: {
      title: 'Limitez les réponses',
      description_markdown:
        'Fixez un nombre maximal d’envois, une date de clôture ou un seuil de réussite qui masque le quiz une fois atteint. Pratique pour les tests chronométrés, les collectes de leads réservées aux 100 premiers répondants et les sessions de formation qui doivent se terminer un jour précis. [En savoir plus sur la limitation des formulaires →](/features/form-limiter/)',
      imageAlt: 'Écran de limitation des formulaires de Formester',
    },
    qrCode: {
      title: 'Un QR code pour chaque quiz',
      description_markdown:
        'Chaque quiz publié a son QR code. Imprimez-le sur un support papier, affichez-le sur une diapositive au fond de la salle, ajoutez-le en bas d’un e-mail. Le QR code mène au même quiz que le lien de partage. En savoir plus sur le [générateur de QR code →](/features/qr-code-generator/)',
      imageAlt: 'Écran du générateur de QR code de Formester',
    },
    translate: {
      title: 'Traduisez le quiz automatiquement',
      description_markdown:
        'Générez un quiz en français, puis publiez des versions dans d’autres langues grâce à la traduction par IA, sans refaire la logique. Les scores, les profils et les statistiques de toutes les langues sont regroupés : vous analysez un seul quiz, pas plusieurs. En savoir plus sur les [traductions multilingues →](/features/multi-language-form-translations/)',
      imageAlt: 'Capture d’écran de la fonctionnalité de traduction multilingue de Formester',
    },
    offline: {
      title: 'Des quiz qui fonctionnent sans internet',
      description_markdown:
        'Installez l’application Formester sur un ordinateur portable, une tablette ou un téléphone, et le quiz fonctionne sans connexion. Les réponses sont stockées sur l’appareil et, dès qu’il se reconnecte, chaque envoi se synchronise automatiquement avec le tableau de bord. Pratique pour le terrain, les événements sur place ou les salles de formation au Wi-Fi capricieux. En savoir plus sur les [formulaires hors ligne →](/features/offline-forms/)',
      imageAlt: 'Illustration de quiz hors ligne',
    },
  },

  developers: {
    eyebrow: 'Pour les développeurs et les agents IA',
    title: 'Les données de vos quiz, prêtes pour l’IA que vous utilisez déjà',
    description:
      'Connectez Claude, ChatGPT ou n’importe quel agent IA directement à vos envois. Ou interrogez l’API REST pour récupérer ce dont vous avez besoin.',
    mcp: {
      badge: 'Connectez n’importe quel agent IA',
      title: 'Serveur MCP pour Claude, ChatGPT et tout modèle compatible MCP',
      tags: ['Claude', 'ChatGPT', 'Agents personnalisés'],
      description:
        'Formester propose un serveur MCP que tout modèle compatible MCP peut lire avec une seule connexion. Posez vos questions en langage courant : « Montrez-moi tous ceux qui ont eu moins de 60 % au quiz d’intégration de cette semaine », « Quelle question les élèves ont-ils le plus souvent ratée ? », « Résumez les retours des envois de la formation d’hier ». Pas d’export CSV, pas de copier-coller, pas de code d’intégration.',
      link: 'Guide du serveur MCP (en anglais)',
    },
    api: {
      badge: 'API REST v2',
      title: 'Ou développez directement sur l’API REST',
      tags: ['Jeton en libre-service', 'Portée sur toute l’organisation', 'Offre Business ou supérieure'],
      description:
        'Portée sur toute l’organisation, jeton en libre-service en deux clics sur app.formester.com/api et accès complet en lecture aux formulaires et aux envois. La v1 existe toujours pour les anciennes intégrations par formulaire, mais les nouveaux projets doivent démarrer sur la v2.',
      link: 'Documentation de l’API (en anglais)',
    },
  },

  privacy: {
    eyebrow: 'Confidentialité et propriété des données',
    title: 'Votre contenu ne sert à entraîner aucune IA. Ni la vôtre, ni la nôtre, ni celle des autres.',
    paragraphs: [
      'Quand vous importez un PDF, collez un prompt ou générez un quiz, ce contenu sert uniquement à générer votre quiz. Conformément à la section 4.4 de notre DPA, Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. L’intégration Google Gemini qui alimente nos fonctionnalités d’IA respecte la même limite.',
      'Chiffrement en transit et au repos, hébergement sur Heroku et AWS, sauvegardes automatiques chiffrées conservées 90 jours et suppression complète des données sur demande. Nous sommes conformes au RGPD, au UK GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001, et nous vous le disons clairement, sans détour.',
    ],
    quoteLabel: 'Ce que dit le DPA',
    quote:
      '« Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. »',
    quoteSource:
      'Section 4.4 du Data Processing Agreement (DPA) de Formester, en vigueur depuis janvier 2026. Traduit de l’anglais.',
    dpaLink: 'Lire le DPA →',
    securityLink: 'Présentation de la sécurité →',
  },

  testimonials: {
    title: 'Témoignages',
    note: 'Les témoignages ont été traduits de l’anglais.',
    jilson:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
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
    title: 'Générez votre premier quiz. Gratuit, sans carte bancaire.',
    description: 'Ou essayez d’abord le générateur ci-dessus, sans inscription.',
    button: 'Commencer gratuitement',
  },

  moreTools: {
    title: 'Plus d’outils IA de Formester',
    forms: {
      title: 'Générateur de formulaire IA',
      description: 'Générez n’importe quel formulaire à partir d’un prompt, d’un PDF ou d’une liste de questions.',
    },
    surveys: {
      title: 'Générateur de sondages IA',
      description: 'NPS, CSAT, engagement des salariés, à partir d’un brief d’une ligne.',
    },
    multilingual: {
      title: 'Formulaires multilingues par IA',
      description: 'Écrivez une fois, publiez automatiquement dans plus de 180 langues.',
    },
    workflows: {
      title: 'Automatisation des workflows',
      description: 'Déclenchez logique, orientation et notifications à partir des réponses aux formulaires.',
    },
  },

  faq: {
    title: 'Questions fréquentes sur le générateur de quiz IA',
    items: [
      {
        question: 'Le créateur de quiz IA est-il vraiment gratuit ?',
        answer: `Oui. La génération de quiz par IA et la création de quiz sont incluses dans toutes les offres, y compris l’offre Free à 0 $/mois. L’offre Free comprend des formulaires illimités, des réponses illimitées, tous les types de champs, la correction automatique des quiz, l’analyse des abandons et l’encaissement de paiements. Les quiz de l’offre Free affichent la marque Formester (retirée avec l’offre Personal, à ${personalMonthly.price}/mois). L’accès à l’API commence avec l’offre Business. Le détail complet est sur la page des tarifs.`,
      },
      {
        question: 'Qu’est-ce qu’un quiz à profils ?',
        answer:
          'Un quiz à profils donne un résultat personnalisé selon les réponses. Au lieu d’un simple score, chacun reçoit des recommandations ou des conseils adaptés.',
      },
      {
        question: 'Qu’est-ce qu’un quiz noté ?',
        answer:
          'Un quiz noté attribue des points aux réponses et affiche un score final. Il est utile pour les tests, les évaluations et les contrôles de connaissances.',
      },
      {
        question: 'Comment Formester génère-t-il des questions à partir de mon contenu ?',
        answer:
          'Collez un prompt qui indique le sujet (« Bases de l’algèbre pour la 3e, 10 questions ») ou importez le PDF du chapitre, de la présentation ou de l’article sur lequel portera le quiz. Formester lit la source, en extrait les faits à tester et rédige des questions avec les choix de réponse, la bonne réponse et des explications facultatives. Vous relisez, modifiez et publiez ensuite. Rien n’est mis en ligne sans votre validation.',
      },
      {
        question: 'Puis-je personnaliser les résultats et la notation ?',
        answer:
          'Oui. Vous pouvez définir les règles de notation, ajuster les points et personnaliser les profils selon les réponses, en fonction de votre objectif.',
      },
      {
        question: 'Puis-je modifier les quiz générés par l’IA ?',
        answer:
          'Oui. Vous pouvez modifier les questions, les réponses, la notation, le design et la logique à tout moment, avant ou après la publication.',
      },
      {
        question: 'Quels types de quiz puis-je créer ?',
        answer:
          'Vous pouvez créer des quiz notés, des quiz à profils, des quiz de personnalité, des évaluations et des quiz de feedback, pour tous les usages.',
      },
      {
        question: 'Comment partager ou intégrer le quiz ?',
        answer:
          'Chaque quiz est livré avec trois options : un lien public à envoyer partout, un QR code pour les supports papier ou les sessions en présentiel, et un code d’intégration qui insère le quiz dans n’importe quelle page web. Les réponses arrivent dans le même tableau de bord, quel que soit le canal.',
      },
      {
        question: 'Mes quiz fonctionnent-ils sur mobile ?',
        answer:
          'Oui. Tous les quiz sont adaptés au mobile et fonctionnent sans accroc sur ordinateur, tablette et téléphone.',
      },
      {
        question: 'Que puis-je fournir au générateur de quiz IA ?',
        answer:
          'Un prompt court, une liste de questions que vous avez déjà ou un PDF du contenu source. Tapez le sujet et laissez l’IA rédiger les questions, collez votre propre liste pour que l’IA mette les questions en forme et leur attribue des points, ou importez le document à partir duquel le quiz doit être créé.',
      },
      {
        question: 'Quels types de questions l’IA génère-t-elle ?',
        answer:
          'Choix multiple, choix unique, listes déroulantes, questions avec image et questions avec vidéo. Un même quiz peut mélanger tous ces types, et chaque question peut avoir sa propre valeur en points, une explication de la bonne réponse affichée grâce à la validation des réponses, et une place dans une section chronométrée ou non.',
      },
      {
        question: 'Puis-je modifier chaque question générée par l’IA ?',
        answer:
          'Oui. Chaque question s’ouvre dans l’éditeur avec le passage source à côté. Reformulez, changez la bonne réponse, ajoutez des distracteurs, supprimez la question ou ajoutez-en une que l’IA a oubliée. La relecture est l’étape par défaut : pas besoin de la chercher.',
      },
      {
        question: 'Quiz noté ou quiz à profils : lequel choisir ?',
        answer:
          'Choisissez un quiz noté quand les bonnes et les mauvaises réponses comptent : tests de formation, certifications des salariés, contrôles en classe. Choisissez un quiz à profils quand l’objectif est d’orienter la personne vers un résultat selon ses réponses : quiz d’acquisition de leads, tests de personnalité, recommandations de produits. Formester permet de combiner les deux dans un même quiz si vous le souhaitez : un quiz marketing peut noter le lead et l’orienter vers la bonne offre en même temps.',
      },
      {
        question: 'Quelle est la souplesse de la notation ?',
        answer:
          'Points par question, catégories pondérées, seuils de réussite, chronomètre et embranchements conditionnels selon le score ou des réponses précises. L’orientation par profil vous permet d’associer n’importe quelle combinaison de réponses à une page de résultat personnalisée, avec son texte, son image et son appel à l’action. La validation des réponses peut afficher aussitôt un indice ou une explication quand un apprenant se trompe.',
      },
      {
        question: 'Peut-on répondre au quiz sur mobile ?',
        answer:
          'Oui. Chaque quiz est responsive par défaut, et les participants peuvent le terminer sur téléphone, tablette ou ordinateur. Le mode hors ligne enregistre les réponses quand le Wi-Fi est instable et les synchronise dès que l’appareil se reconnecte.',
      },
      {
        question: 'Les questions générées par l’IA sont-elles fiables ?',
        answer:
          'Des recherches publiées (BMC Medical Education, 2025) montrent que les questions à choix multiple générées par IA atteignent un niveau de discrimination correct dans environ 38 % des cas au premier jet, et qu’environ 6 % contiennent une erreur factuelle. C’est pourquoi Formester s’appuie sur le contenu que vous avez importé pour chaque question, affiche le passage source à côté de la question pendant la relecture et ne publie rien avant que vous cliquiez sur Publish.',
      },
      {
        question: 'Le contenu que j’importe sert-il à entraîner l’IA ?',
        answer:
          'Non. Conformément à la section 4.4 de notre Data Processing Agreement (DPA), Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. La même limite s’applique à l’intégration Google Gemini qui alimente nos fonctionnalités d’IA. Les PDF, prompts et réponses aux quiz que vous importez restent dans votre compte, chiffrés en transit et au repos, et peuvent être entièrement supprimés sur demande. Lisez le DPA et la présentation de la sécurité.',
      },
      {
        question: 'Puis-je connecter mon quiz à Claude ou ChatGPT pour interroger les réponses ?',
        answer:
          'Oui. Formester propose un serveur MCP (Model Context Protocol) que tout agent IA compatible MCP (Claude, ChatGPT, agents personnalisés) peut lire avec une seule connexion. Posez directement à votre assistant IA des questions en langage courant comme « Quels élèves ont eu moins de 60 % cette semaine ? » ou « Montrez-moi tous ceux qui se sont trompés à la Q4 ». Il existe aussi une API REST publique (v2) avec un jeton en libre-service sur app.formester.com/api pour les intégrations directes. Consultez la documentation de l’API et le guide du serveur MCP (en anglais).',
      },
    ],
  },
}
