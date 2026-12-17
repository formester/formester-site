import { businessMonthly, personalMonthly, personalYearly } from '../../../constants/plan.fr.js'
import { TEAM_COUNT } from '../../../constants/userCount.fr.js'

export default {
  meta: {
    title: 'Générateur de formulaire IA gratuit | Formester',
    description: `Prompt, PDF, image ou URL : créez et publiez un formulaire en 30 s. Modifiez chaque champ. Réponses illimitées en version gratuite. Déjà plus de ${TEAM_COUNT} équipes.`,
    keywords:
      'générateur de formulaire, générateur de formulaire ia, créer un formulaire avec l’ia, formulaire ia, créateur de formulaire, créer un formulaire en ligne gratuit',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Accueil',
    breadcrumb: 'Générateur de formulaire IA',
    appName: 'Générateur de formulaire IA de Formester',
    appDescription:
      'Le générateur de formulaire IA de Formester transforme un prompt, un PDF, une URL ou une image en formulaire en ligne modifiable en 30 secondes. L’offre Free inclut des formulaires et des réponses illimités.',
    howTo: 'Comment transformer un PDF en formulaire à remplir',
  },

  hero: {
    title: '**Générateur de formulaire IA** gratuit : créez, modifiez et publiez un formulaire en 30 secondes',
    description:
      'Décrivez ce dont vous avez besoin, collez une URL ou importez un PDF ou une image. Formester génère un formulaire modifiable en 30 secondes, que vous publiez ensuite pour recevoir des réponses. L’offre Free inclut des formulaires et des réponses illimités.',
    button: 'Générer mon formulaire',
    placeholder:
      'Décrivez le formulaire dont vous avez besoin. Exemple : un sondage de satisfaction client avec une note sur 5 étoiles, un champ libre pour les commentaires et une case pour accepter d’être recontacté',
    suggestions: {
      jobApplication: {
        label: 'Formulaire de candidature',
        text: 'Créez un formulaire de candidature pour un poste de développeur React senior, avec import du CV et une liste déroulante pour les prétentions salariales.',
      },
      churn: {
        label: 'Sondage de résiliation',
        text: 'Créez un sondage de résiliation de 5 questions pour les utilisateurs d’un SaaS B2B qui ont résilié ce mois-ci.',
      },
      eventFeedback: {
        label: 'Retour sur un événement',
        text: 'Créez un formulaire de retour après un événement, avec une note en étoiles pour chaque session et un champ demandant ce que nous devrions supprimer.',
      },
    },
    footer: [
      `Utilisé par plus de ${TEAM_COUNT} équipes`,
      'Noté 4,7/5 sur G2',
      'Gratuit pour toujours',
      'Sans carte bancaire',
    ],
  },

  steps: {
    eyebrow: 'De l’idée au formulaire en ligne',
    title: 'Un vrai formulaire, entièrement modifiable',
    description:
      'Partez d’un prompt, d’un PDF, d’une image ou d’une URL. Formester crée un vrai formulaire que vous pouvez modifier et publier.',
    edit: {
      title: 'Des champs modifiables, pas un brouillon de texte',
      description:
        'Vérifiez les types de champs, les validations et la logique conditionnelle dans l’éditeur Formester.',
    },
    publish: {
      title: 'Publiez là où vous travaillez',
      description:
        'Partagez un lien, intégrez le formulaire, encaissez des paiements ou envoyez les réponses vers votre CRM.',
    },
    imageAlt: 'L’IA de Formester crée un vrai formulaire modifiable à partir d’un prompt saisi',
  },

  pdf: {
    eyebrow: 'Du PDF au formulaire',
    title: 'Transformez n’importe quel PDF en formulaire à remplir',
    description:
      'Beaucoup des formulaires dont les équipes ont besoin existent déjà en PDF : dossiers d’admission, fiches d’inscription, formulaires de consentement, candidatures. Au lieu de les recréer champ par champ, [importez le fichier](/features/convert-pdf-to-fillable-form/).',
    upload: {
      name: 'Importez votre PDF',
      text: 'Importez votre PDF. Il peut s’agir d’un document mis en page ou d’un formulaire papier scanné.',
    },
    detect: {
      name: 'L’IA détecte les champs',
      text: 'L’IA détecte les champs et recrée chacun d’eux sous forme de champ interactif : zones de texte, cases à cocher, listes déroulantes.',
    },
    publish: {
      name: 'Publiez',
      text: 'Publiez. Les répondants remplissent le formulaire via un lien, et les envois arrivent dans votre tableau de bord plutôt que dans votre boîte mail.',
    },
    imageAlt: 'Import d’un PDF que l’IA de Formester convertit en formulaire à remplir',
    note: 'Formester peut aussi envoyer automatiquement à chaque répondant [une copie PDF de son envoi](/features/form-to-pdf/). Les formulaires d’admission et les candidatures signés retournent ainsi d’eux-mêmes dans votre circuit de documents.',
  },

  compare: {
    eyebrow: 'Comparatif',
    title: 'Formester face à Jotform, Fillout et Google Forms',
    description: 'Comparez les limites actuelles des offres gratuites et les tarifs.',
    logoAlts: {
      formester: 'Logo Formester',
      jotform: 'Logo Jotform',
      fillout: 'Logo Fillout',
      googleForms: 'Logo Google Forms',
    },
    responses: {
      label: 'Réponses avec l’offre gratuite',
      formester: 'Illimitées',
      jotform: '100 par mois',
      fillout: '1 000 par mois',
      googleForms: 'Pas de plafond fixe (limité par le stockage Drive)',
    },
    forms: {
      label: 'Formulaires avec l’offre gratuite',
      formester: 'Illimités',
      jotform: '5',
      fillout: 'Illimités',
      googleForms: 'Pas de limite fixe',
    },
    paidPlan: {
      label: 'Première offre payante',
      formester: `${personalMonthly.price}/mois (${personalYearly.price} en paiement annuel)`,
      jotform: '34 $/mois en paiement annuel',
      fillout: 'À partir de 15 $/mois en paiement annuel',
      googleForms: '6 $ par utilisateur/mois (Workspace)',
    },
    paidFeatures: {
      label: 'Ce qu’apporte la première offre payante',
      formester: 'Retrait de la marque, logique conditionnelle, GA4 et GTM',
      jotform: 'Plafonds plus élevés : 1 000 envois, 25 formulaires',
      fillout: 'Plafonds plus élevés : 2 000 réponses par mois',
      googleForms: 'Plus de stockage et de contrôles d’administration',
    },
    note: 'Toutes les offres Formester, y compris Free, incluent des formulaires, des réponses et des champs illimités. Les offres payantes ajoutent des fonctionnalités. Chez la plupart des concurrents, les offres payantes ajoutent du volume. Tarifs vérifiés en août 2026.',
  },

  teams: {
    title: 'Des modèles pour chaque équipe. Créez le vôtre avec l’IA.',
    description:
      'Pour le marketing, les RH, l’enseignement et les opérations : choisissez un modèle éprouvé, puis laissez l’IA adapter les questions, les champs et le parcours à votre façon de travailler. Les modèles sont en anglais.',
    marketing: {
      title: 'Marketing',
      description:
        'Capture de leads, inscriptions à des événements et retours sur vos campagnes. Créez un formulaire dédié à chaque campagne le temps de rédiger le brief, puis envoyez les réponses directement dans votre CRM.',
      button: 'Voir les modèles de génération de leads →',
    },
    hr: {
      title: 'Équipes RH',
      description:
        'Candidatures, questionnaires d’intégration et feedback à 360°. Collez la fiche de poste et l’IA rédige le formulaire de candidature, avec l’import du CV et la liste déroulante des prétentions salariales.',
      button: 'Voir les modèles de candidature →',
    },
    teachers: {
      title: 'Enseignants',
      description:
        'Quiz, devoirs et retours des élèves. Générez en quelques secondes des évaluations alignées sur votre programme avec le créateur de quiz IA.',
      button: 'Voir les modèles de quiz →',
    },
    trainers: {
      title: 'Formateurs et coachs',
      description:
        'Analyse des besoins de formation, diagnostic des compétences manquantes et retours après chaque session. Transformez un programme de formation en évaluation préalable avec un seul prompt.',
      button: 'Voir les modèles de formation →',
    },
    founders: {
      title: 'Fondateurs',
      description:
        'Entretiens clients, retours produit et sondages de résiliation. Générez le sondage, partagez le lien et consultez l’analyse des abandons le jour même.',
      button: 'Voir les modèles de feedback →',
    },
    researchers: {
      title: 'Chercheurs',
      description:
        'Instruments d’enquête, [formulaires de consentement](/consent-form-generator/) et sélection des participants. Associez-le au générateur de sondages IA pour concevoir des questions dignes d’une étude scientifique.',
      button: 'Voir les modèles d’évaluation →',
    },
    events: {
      title: 'Organisateurs d’événements',
      description:
        'Inscriptions, appels à intervenants et retours après l’événement. Créez tous les formulaires de votre événement avec trois prompts, puis suivez les réponses en direct.',
      button: 'Voir les modèles d’inscription →',
    },
    nonprofits: {
      title: 'Associations',
      description:
        'Inscription des bénévoles, fiches donateurs et demandes de subvention. Générez en quelques secondes des formulaires prêts pour la conformité à partir du PDF qui liste les exigences du financeur.',
      button: 'Voir les modèles de dons →',
    },
  },

  developers: {
    eyebrow: 'Pour les développeurs',
    title: 'Les données de vos formulaires, prêtes pour l’IA que vous utilisez déjà.',
    description:
      'Chaque formulaire Formester est livré avec une API REST et un serveur MCP : vos envois ne s’arrêtent pas à un fichier CSV. Envoyez vos leads à votre agent. Transmettez les candidatures à votre copilote de recrutement. Aucun autre outil de cette liste ne propose MCP.',
    mcp: {
      badge: 'Serveur MCP',
      title: 'Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.',
      chips: ['Claude', 'ChatGPT', 'Agents personnalisés'],
      description:
        'Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement les envois de vos formulaires. Demandez à Claude « quels leads du formulaire du webinaire de cette semaine correspondent le mieux à notre client idéal ? », ou demandez à un agent personnalisé de noter les candidatures selon la fiche de poste et de signaler les meilleurs profils au recruteur.',
      button: 'Lire la documentation MCP (en anglais) →',
    },
    api: {
      badge: 'API REST v2',
      title: 'Ou développez directement sur l’API REST.',
      chips: ['Jeton en libre-service', 'Webhooks', 'Offre Business ou supérieure'],
      description:
        'Importez les envois dans votre entrepôt de données, renvoyez depuis votre CRM des liens de formulaires préremplis ou créez votre propre pipeline d’enrichissement. Obtenez votre jeton en deux clics sur app.formester.com/api. Pas de ticket au support, pas d’attente.',
      button: 'Lire la documentation de l’API (en anglais) →',
    },
  },

  privacy: {
    eyebrow: 'Confidentialité et propriété des données',
    title: 'Votre contenu ne sert à entraîner aucune IA. Ni la vôtre, ni la nôtre, ni celle des autres.',
    paragraphs: [
      'Quand vous importez un PDF, collez un prompt ou générez un formulaire, ce contenu sert uniquement à générer votre formulaire. Conformément à la section 4.4 de notre DPA, Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. L’intégration Google Gemini qui alimente nos fonctionnalités d’IA respecte la même limite.',
      'Le contenu de vos formulaires est chiffré en transit et au repos, avec des sauvegardes chiffrées et une suppression sur demande. Formester vous aide à respecter le RGPD, le UK GDPR et le CCPA, ainsi que la loi HIPAA avec un BAA signé dans l’offre Enterprise.',
    ],
    quoteLabel: 'Ce que dit le DPA',
    quote:
      '« Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. »',
    quoteSource:
      'Section 4.4 du Data Processing Agreement (DPA) de Formester, en vigueur depuis janvier 2026. Traduit de l’anglais.',
    dpaLink: 'Lire le DPA →',
    securityLink: 'Présentation de la sécurité →',
  },

  features: {
    title: 'Ce que l’IA fait pour vous',
    button: 'En savoir plus →',
    quiz: {
      title: 'Créateur de quiz IA',
      description:
        'Décrivez le sujet et l’IA rédige les questions, choisit les formats et configure la correction automatique. Ajoutez une note de passage, des points pondérés ou des points négatifs sans toucher à une formule.',
    },
    logic: {
      title: 'Logique conditionnelle par IA',
      description:
        'Créer des embranchements obligeait autrefois à tracer chaque parcours à la main. Dites à l’IA « s’ils répondent non, passer à la fin » et elle met la logique en place pour vous : chaque répondant ne voit que les questions qui le concernent.',
    },
    translation: {
      title: 'Traduction par IA',
      description:
        'Traduisez un formulaire dans plus de 180 langues en un clic. L’IA traduit chaque champ, vous pouvez retoucher n’importe quel texte ensuite, et vous gérez un seul formulaire au lieu d’une copie par langue.',
    },
    test: {
      title: 'Générateur de QCM IA',
      description:
        'Indiquez le sujet et le niveau de difficulté dans le prompt, et il renvoie un test noté avec questions, options et feedback. Ajoutez une limite de temps et un nombre maximal de tentatives avant de le partager.',
    },
    survey: {
      title: 'Générateur de sondages IA',
      description:
        'Indiquez la décision que vous devez prendre et l’IA rédige le sondage qui vous aidera à la prendre : ordre des questions, types d’échelles et une question ouverte là où elle a vraiment sa place.',
    },
    poll: {
      title: 'Sondages express par IA',
      description: 'Tapez la question à trancher et obtenez un sondage prêt à partager, avec un résumé des résultats.',
    },
  },

  testimonials: {
    title: 'Ce que les équipes disent de Formester',
    note: 'Les témoignages ont été traduits de l’anglais.',
    shawn: {
      position: 'Avis Trustpilot · avril 2026',
      comment:
        'Le créateur de formulaires IA rend la configuration très facile : il a fait 75 % de mon formulaire, et les 25 % restants ont été des ajustements. Avec l’automatisation par agents IA après chaque envoi, c’est un ensemble formidable.',
    },
    natasha: {
      position: 'Avis Trustpilot · juin 2026',
      comment:
        'Ils ont trouvé une solution créative pour que mon formulaire ait exactement l’apparence et le fonctionnement que je voulais. Ils répondent très vite et sont d’une grande aide !',
    },
    helene: {
      position: 'Avis Trustpilot · août 2025',
      comment: 'L’offre gratuite est la meilleure de toutes les options que j’ai comparées. L’IA est aussi très utile.',
    },
  },

  cta: {
    title: 'Besoin d’un formulaire ? Générez-le maintenant.',
    description:
      'Partez d’un formulaire généré, adaptez-le à vos besoins, puis publiez-le quand il est prêt. L’offre Free inclut des formulaires et des réponses illimités.',
    button: 'Générer un formulaire',
  },

  moreTools: {
    title: 'Plus d’outils IA de Formester',
    quiz: {
      title: 'Créateur de quiz IA',
      description: 'Générez des évaluations avec corrigé en quelques secondes.',
    },
    survey: {
      title: 'Générateur de sondages IA',
      description: 'Des questionnaires d’enquête rigoureux à partir d’un brief.',
    },
    multilingual: {
      title: 'Formulaires multilingues par IA',
      description: 'Traduisez automatiquement n’importe quel formulaire dans plus de 50 langues.',
    },
    workflows: {
      title: 'Automatisation des workflows',
      description: 'Lancez de l’IA, des e-mails et des webhooks après chaque envoi.',
    },
  },

  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        question: 'Qu’est-ce qu’un générateur de formulaire IA ?',
        answer:
          'Un générateur de formulaire IA transforme une description en langage courant, un PDF, une image ou un bloc de texte en formulaire structuré à remplir. Au lieu de glisser des champs sur une page, vous décrivez le formulaire dont vous avez besoin (« un formulaire de candidature pour un développeur front-end, avec import du CV et un champ LinkedIn ») et l’IA rédige les questions, choisit les types de champs et configure la logique conditionnelle pour vous.',
      },
      {
        question: 'Comment fonctionne le générateur de formulaire IA ?',
        answer:
          'Vous lui donnez un point de départ : une description écrite, une liste de questions que vous avez déjà ou un PDF. L’IA le lit, rédige les champs, choisit le bon type de question pour chacun et assemble un formulaire en ligne. Vous pouvez ensuite modifier n’importe quel champ, changer le style du formulaire ou demander à l’IA de faire les changements pour vous. La plupart des formulaires sont prêts en 30 secondes.',
      },
      {
        question: 'Un générateur de formulaire IA est-il gratuit ?',
        answer:
          'Oui. Aucune carte bancaire à l’inscription, et l’offre gratuite ne limite ni le nombre de formulaires ni le nombre de réponses. Les offres payantes ajoutent votre propre image de marque, la logique conditionnelle et l’accès à l’API. Consultez les tarifs pour le détail des offres.',
      },
      {
        question: 'Puis-je modifier un formulaire généré ?',
        answer:
          'Oui. Vous décrivez le formulaire et le générateur vous renvoie une version qui fonctionne : il n’y a rien à apprendre avant de commencer. Les modifications se font ensuite par glisser-déposer, et si vous préférez ne pas toucher à l’éditeur, vous pouvez dire à l’IA ce qu’il faut changer.',
      },
      {
        question: 'Puis-je personnaliser les formulaires générés par l’IA ?',
        answer:
          'Oui. Chaque formulaire généré s’ouvre dans l’éditeur standard, où vous pouvez ajouter ou supprimer des champs, changer la mise en page, appliquer votre charte graphique et ajuster le design jusqu’au CSS personnalisé.',
      },
      {
        question: 'ChatGPT peut-il créer un formulaire ?',
        answer:
          'ChatGPT peut rédiger des questions et des libellés de champs, mais il ne peut pas héberger un formulaire en ligne que vous partagez avec vos répondants, qui collecte les réponses ou qui se connecte à votre CRM. Un générateur de formulaire IA comme Formester fait les deux : il génère les questions et les publie sous forme de formulaire en ligne à une URL partageable, avec un back-end qui stocke les réponses.',
      },
      {
        question: 'Puis-je transformer un PDF, une image ou une URL en formulaire ?',
        answer:
          'Oui. Importez un PDF non remplissable, par exemple une déclaration fiscale scannée ou une fiche d’inscription à imprimer : l’IA de Formester détecte les champs, les recrée sous forme de champs interactifs et publie le résultat comme formulaire en ligne à remplir. Rien à reconstruire à la main.',
      },
      {
        question: 'Quelle IA choisir pour créer des formulaires ?',
        answer:
          'Parmi les outils conçus pour générer des formulaires par IA, on trouve Formester, Jotform, Fillout, Makeform, Weavely et Typeform. Les assistants généralistes comme ChatGPT et Gemini peuvent suggérer le contenu d’un formulaire, mais ne publient pas de formulaires en ligne. Pour choisir, vérifiez que la génération est gratuite sans inscription, que plusieurs points de départ sont acceptés (prompt, PDF, image, URL) et que l’outil se connecte directement à votre CRM et à vos outils d’automatisation.',
      },
      {
        question: 'L’IA peut-elle remplir un formulaire à ma place ?',
        answer:
          'L’IA de Formester génère le formulaire. Le remplir est un autre processus. Si vous voulez préremplir un formulaire à partir de données existantes (par exemple, une adresse de livraison tirée d’une fiche CRM), vous pouvez connecter Formester à votre CRM grâce à nos intégrations. Pour les formulaires destinés aux répondants, c’est la personne qui remplit le formulaire qui saisit ses réponses.',
      },
      {
        question: 'Combien coûte le générateur de formulaire IA ?',
        answer: `Rien pour commencer. L’offre gratuite coûte 0 $ pour toujours, avec des formulaires et des réponses illimités. L’offre Personal coûte ${personalMonthly.price} par mois et retire la marque Formester. L’offre Business coûte ${businessMonthly.price} par mois et ajoute l’accès à l’API et les exports PDF. Aucune offre ne facture par formulaire ou par réponse.`,
      },
      {
        question: 'En quoi Formester diffère-t-il du générateur de formulaires IA de Jotform ?',
        answer:
          'Les deux génèrent des formulaires à partir d’un prompt. La différence se voit sur l’offre gratuite : celle de Jotform permet 5 formulaires et 100 envois par mois, alors que celle de Formester n’a aucun plafond, ni sur l’un ni sur l’autre. En revanche, Jotform propose un catalogue de modèles et d’intégrations bien plus large, ce qui compte pour les workflows complexes des grandes entreprises. Si vous choisissez selon ce que vous obtenez sans payer, Formester est la meilleure option.',
      },
      {
        question: 'Que puis-je utiliser pour générer un formulaire ?',
        answer:
          'Un prompt en langage courant, une liste de questions que vous avez déjà, un PDF, une image ou une URL publique. Le PDF peut être un document mis en page ou un formulaire papier scanné. Dans les deux cas, l’IA lit la structure et la reconstruit avec des champs interactifs.',
      },
      {
        question: 'Formester entraîne-t-il des modèles d’IA avec les données de mes formulaires ?',
        answer:
          'Non. Les données clients ne servent ni à l’analyse, ni à la publicité, ni à l’entraînement de modèles, que ce soient les nôtres ou ceux de tiers. Cela couvre vos prompts, le contenu de vos formulaires et les envois de vos répondants. Les données sont chiffrées en transit et au repos, et Formester est conforme au RGPD, au UK GDPR et au CCPA.',
      },
      {
        question: 'Les répondants ont-ils besoin d’un compte pour remplir mon formulaire ?',
        answer:
          'Non. Vous partagez un lien, un QR code ou une intégration, et n’importe qui peut remplir le formulaire dans son navigateur. Les envois anonymes sont possibles si vous préférez ne collecter aucune identité.',
      },
    ],
  },
}
