import { USER_COUNT } from '../../../constants/userCount.fr.js'

export default {
  meta: {
    title: 'Créer un questionnaire en ligne gratuit | Formester',
    description:
      'Créez un questionnaire en ligne gratuit. Décrivez-le ou importez un PDF, et l’IA rédige les questions. Questionnaires et réponses illimités avec l’offre Free.',
    keywords:
      'créer un questionnaire en ligne gratuit, créer un questionnaire, questionnaire en ligne, questionnaire ia, créateur de questionnaire, échelle de likert, créer un formulaire en ligne',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Accueil',
    breadcrumb: 'Créer un questionnaire',
    appName: 'Créateur de questionnaires Formester',
    appDescription:
      'Créateur de questionnaires en ligne avec IA, modèles et rapports de réponses. L’offre Free inclut des questionnaires illimités, des réponses illimitées et tous les types de questions. La logique commence avec l’offre Personal.',
  },

  hero: {
    title: 'Créez votre questionnaire en ligne gratuit',
    description:
      'Décrivez ce que vous voulez demander, collez des questions que vous avez déjà ou importez un PDF ou une image. L’IA crée un brouillon de questionnaire que vous pouvez modifier, puis partager par lien, par QR code ou sur votre site. L’offre gratuite ne limite ni le nombre de questionnaires ni le nombre de réponses.',
    button: 'Créer un questionnaire gratuit',
    placeholder: 'Décrivez votre questionnaire, collez vos questions ou ajoutez un PDF ou une image…',
    suggestionsTitle: 'Essayez l’une des demandes les plus courantes',
    templatesLink: 'Vous préférez un modèle tout prêt ? Voir les modèles de questionnaire (en anglais)',
    suggestions: {
      students: {
        label: 'Avis des élèves sur le trimestre',
        text: 'Créez un questionnaire d’avis des élèves sur ce trimestre, avec des échelles de notation et une question ouverte.',
      },
      patients: {
        label: 'Admission patient avec antécédents',
        text: 'Créez un questionnaire d’admission des patients avec les symptômes, les antécédents médicaux et les coordonnées.',
      },
      research: {
        label: 'Recherche anonyme avec consentement',
        text: 'Créez un questionnaire anonyme pour mon projet de recherche, avec une question de consentement et des items sur une échelle de Likert.',
      },
      employees: {
        label: 'Charge de travail des salariés',
        text: 'Créez un sondage anonyme auprès des salariés sur la charge de travail, le soutien de l’équipe et l’évolution professionnelle, avec des échelles de notation.',
      },
      market: {
        label: 'Étude de marché pour un nouveau produit',
        text: 'Créez un questionnaire d’étude de marché sur un nouveau produit : qui l’achète, à quelle fréquence et quel prix semble juste.',
      },
      customers: {
        label: 'Satisfaction client, de 0 à 10',
        text: 'Créez un sondage de satisfaction client avec une question de recommandation de 0 à 10 et un champ de commentaire libre.',
      },
    },
    footer: [
      'Offre gratuite, sans carte bancaire',
      'Sans code',
      `Plus de ${USER_COUNT} utilisateurs nous font confiance`,
    ],
  },

  trustBadges: {
    title: `Plus de ${USER_COUNT} entreprises dans le monde font confiance à Formester`,
  },

  steps: {
    title: 'Comment créer un questionnaire en ligne gratuit',
    description:
      'Partez d’un prompt, d’un fichier, d’un modèle ou d’un questionnaire vierge. Suivez ensuite ces quatre étapes.',
    start: {
      title: 'Commencez avec l’IA ou un modèle',
      description_markdown:
        'Décrivez votre questionnaire, collez des questions que vous avez déjà ou [importez un PDF](/features/convert-pdf-to-fillable-form/) ou une image. L’IA rédige un brouillon avec les types de questions adaptés, comme des échelles de notation pour les opinions et des choix pour les faits. Vous pouvez aussi choisir un modèle ou partir d’une page blanche.',
      imageAlt: 'Ouvrir l’onglet « Create with AI » dans Formester',
    },
    edit: {
      title: 'Modifiez les questions',
      description_markdown:
        'Reformulez, réordonnez ou supprimez n’importe quelle question. Ajoutez les types oubliés par le brouillon, comme une question de classement ou une grille matricielle. Ensuite, [ajoutez votre logo et choisissez un thème](/features/branding-kit/) pour que le questionnaire soit aux couleurs de votre marque.',
      imageAlt: 'Décrire le formulaire',
    },
    preview: {
      title: 'Prévisualisez et testez',
      description_markdown:
        'Ouvrez l’aperçu et répondez vous-même, sur un téléphone et sur un ordinateur portable. Indiquez les questions obligatoires. Vous pouvez aussi [limiter le nombre de réponses ou fixer une date de clôture](/features/form-limiter/).',
      imageAlt: 'Ajouter vos questions (facultatif)',
    },
    share: {
      title: 'Partagez et lisez les réponses',
      description:
        'Publiez, puis partagez le lien, imprimez le QR code ou intégrez le questionnaire à votre site. Les réponses apparaissent dans votre tableau de bord au fur et à mesure des envois, avec un graphique pour chaque question.',
      imageAlt: 'Personnaliser le formulaire',
    },
  },

  free: {
    title: 'Ce qui est gratuit dans le créateur de questionnaires Formester',
    description:
      'Vous pouvez créer, partager et analyser un questionnaire sans payer. Voici ce que couvre l’offre gratuite, et ce qui est payant.',
    unlimited: {
      title: 'Questionnaires et réponses illimités',
      description:
        'Créez autant de questionnaires que nécessaire et recueillez toutes les réponses que vous recevez. Le nombre de questions par questionnaire n’est pas limité non plus.',
    },
    ai: {
      title: 'Une IA qui lit vos fichiers',
      description:
        'Créez 2 questionnaires par jour avec l’IA. Importez un PDF ou une image (PNG, JPG, GIF ou WebP) jusqu’à 10 Mo, et l’IA le transforme en questions.',
    },
    questionTypes: {
      title: 'Tous les types de questions',
      description:
        'Échelles de notation, classement, grilles matricielles, choix d’images, import de fichiers et signatures : tout est inclus dans l’offre gratuite.',
    },
    sharing: {
      title: 'Partage et rapports',
      description:
        'Partagez par lien, par QR code ou sur votre site. Consultez un graphique pour chaque question, voyez où les gens abandonnent et téléchargez les réponses dans un fichier CSV.',
    },
    integrations: {
      title: 'Intégrations',
      description_markdown:
        'Envoyez les réponses vers une feuille Google Sheets, ainsi que vers [Slack](/integrations/slack/), [Notion](/integrations/notion/), Mailchimp ou Zapier.',
    },
    paid: {
      title: 'Ce qui nécessite une offre payante',
      description_markdown:
        'La logique qui affiche ou masque des questions et le retrait de la marque Formester commencent avec l’[offre Personal](/pricing/). [Voir les réponses inachevées](/features/partial-submissions/) et l’export PDF font partie de l’offre Business.',
    },
  },

  questionTypes: {
    eyebrow: 'Types de questions',
    title: 'Les types de questions, et quand utiliser chacun',
    description:
      'Choisissez le type qui correspond à la réponse dont vous avez besoin. L’IA peut tous les utiliser : texte court et long, choix unique et choix multiple, choix d’images, liste déroulante, échelle de notation, notation par étoiles, classement, grille matricielle, nombre, date, [import de fichiers](/features/file-upload-forms/) et [signature](/features/electronic-signature/).',
    rating: {
      title: 'Échelle de notation',
      description:
        'Utilisez-la pour mesurer à quel point quelqu’un est d’accord ou satisfait. Une échelle en 5 points est facile à remplir. Gardez des libellés équilibrés, avec autant de points positifs que négatifs.',
    },
    choice: {
      title: 'Choix unique et choix multiple',
      description:
        'Utilisez-les pour les faits et les catégories fixes, comme la tranche d’âge ou les fonctionnalités utilisées. On y répond vite et ils se prêtent bien aux graphiques. Sur téléphone, gardez une liste courte.',
    },
    text: {
      title: 'Texte libre',
      description:
        'Utilisez-le quand vous voulez des réponses formulées par les gens eux-mêmes, ou quand vous ne connaissez pas encore les options. Chaque question ouverte demande un effort, alors limitez-vous à quelques-unes par questionnaire.',
    },
    ranking: {
      title: 'Classement',
      description:
        'Utilisez-le quand vous devez savoir ce qui compte le plus parmi plusieurs options. Les gens font glisser les options pour les mettre dans l’ordre, alors limitez la liste à cinq environ.',
    },
  },

  design: {
    title: 'Logique, design et partage',
    description: 'Adaptez le questionnaire aux personnes qui y répondent, puis diffusez-le là où elles se trouvent.',
    logic: {
      title: 'Une logique pour sauter des questions',
      description_markdown:
        '[Affichez ou masquez des questions](/features/conditional-logic/) selon les réponses précédentes, pour que chacun ne voie que ce qui le concerne. La logique commence avec l’offre Personal. Vous pouvez alors aussi demander à l’IA d’ajouter les règles pour vous.',
    },
    brand: {
      title: 'Votre marque, quelle que soit l’offre',
      description:
        'Ajoutez votre logo et choisissez un thème. Affichez une question à la fois avec les questionnaires en mode carte, faciles à remplir sur téléphone. Le retrait de la marque Formester commence avec l’offre Personal.',
    },
    share: {
      title: 'Diffusez-le là où sont les gens',
      description_markdown:
        'Partagez un lien, [imprimez un QR code](/features/qr-code-generator/) pour une salle ou un flyer, ou [intégrez le questionnaire](/features/embed-forms/) à votre site. Clôturez-le à une date donnée ou après un nombre de réponses défini.',
    },
  },

  answers: {
    title: 'Consultez et exploitez les réponses',
    description:
      'Chaque réponse est enregistrée dans votre compte Formester. Lisez-la sur place ou envoyez-la vers les outils que vous utilisez déjà.',
    charts: {
      title: 'Un graphique pour chaque question',
      description_markdown:
        'Chaque question a [son propre graphique](/features/form-analytics/) : vous voyez d’un coup d’œil comment les gens ont répondu. Les données d’abandon montrent la question où les gens s’arrêtent.',
    },
    download: {
      title: 'Téléchargez ou synchronisez les réponses',
      description_markdown:
        'Téléchargez toutes les réponses dans un fichier CSV pour Excel, SPSS ou R. Ou envoyez les nouvelles réponses vers [Google Sheets](/integrations/google-sheets/) dès qu’elles arrivent.',
    },
    act: {
      title: 'Agissez sur chaque réponse',
      description_markdown:
        '[Recevez un e-mail à chaque envoi](/features/email-notification-for-form-submission/), publiez les réponses dans Slack ou [lancez un workflow](/features/workflows/). [Zapier](/integrations/zapier/) et les webhooks relient Formester à des milliers d’autres applications.',
    },
  },

  templates: {
    title: 'Modèles de questionnaire gratuits',
    description:
      'Partez de l’un de nos plus de 70 modèles gratuits de sondages et de questionnaires, puis adaptez les questions. Les modèles sont en anglais.',
    button: 'Plus de modèles',
  },

  teams: {
    eyebrow: 'Qui crée avec Formester',
    title: 'Qui crée des questionnaires avec Formester',
    description: 'Chaque carte mène à un modèle en anglais que vous pouvez copier et modifier.',
    research: {
      title: 'Chargés d’études de marché',
      description:
        'Notoriété de marque, tests de concept produit et études de segments clients. Utilisez des échelles de notation et des grilles matricielles, puis téléchargez les réponses dans un fichier CSV.',
      button: 'Modèle d’étude de marché',
    },
    hr: {
      title: 'RH et gestion des talents',
      description:
        'Baromètres d’engagement, points d’étape pendant l’intégration, entretiens de départ et retours sur les formations. Consultez les résultats de chaque question au fil des réponses.',
      button: 'Modèle d’engagement',
    },
    customerSuccess: {
      title: 'Succès client',
      description:
        '[NPS (en anglais)](/blog/how-to-make-a-net-promoter-score-survey/), CSAT et suivi après un ticket de support. Envoyez un e-mail aux clients satisfaits et un autre aux mécontents, selon leur note.',
      button: 'Modèle CSAT',
    },
    marketing: {
      title: 'Marketing et génération de leads',
      description:
        'Questionnaires de qualification des leads et de préférences de contenu. Ajoutez un [score calculé](/features/calculating-fields/) pour classer vos leads, et envoyez les réponses vers [Mailchimp](/integrations/mailchimp/) ou votre CRM.',
      button: 'Modèles de génération de leads',
    },
    events: {
      title: 'Équipes événementiel et opérations',
      description:
        'Questions avant l’événement, retours sur les sessions et sondages après l’événement. Imprimez un QR code pour que les participants répondent sur leur téléphone, sur place.',
      button: 'Modèle de retour sur un événement',
    },
    academic: {
      title: 'Chercheurs et étudiants',
      description:
        'Questionnaires pour les cours, enquêtes de terrain pour un mémoire ou une thèse et retours sur les cours. L’offre gratuite n’a pas de limite de réponses, et les réponses se téléchargent en CSV pour SPSS ou R.',
      button: 'Modèles d’évaluation',
    },
  },

  privacy: {
    eyebrow: 'Confidentialité et propriété des données',
    title:
      'Les données de vos questionnaires vous appartiennent. Nous ne les utilisons pas pour entraîner des modèles d’IA.',
    paragraphs: [
      'Vos prompts, fichiers, questions et réponses sont vos données. Notre Data Processing Addendum (DPA) indique que nous ne les utilisons pas pour entraîner des modèles d’IA, diffuser des publicités ou faire du marketing.',
      'Les données sont chiffrées au repos et transmises via TLS. Formester respecte le RGPD, le UK GDPR et le CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001. Pour les données de santé, nous signons un BAA HIPAA avec l’[offre Enterprise](/enterprise/).',
    ],
    quoteLabel: 'Section 4.4 du DPA · janvier 2026',
    quote:
      '« Formester n’utilisera pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de modèles d’intelligence artificielle ou d’apprentissage automatique, sauf si cela est strictement nécessaire pour fournir les Services. »',
    quoteSource: 'Data Processing Addendum (DPA) de Formester, en vigueur depuis janvier 2026. Traduit de l’anglais.',
    dpaLink: 'Lire le DPA →',
    securityLink: 'Présentation de la sécurité →',
  },

  testimonials: {
    title: 'Ce que disent les clients de Formester',
    note: 'Les témoignages ont été traduits de l’anglais.',
    jilson:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
    costanza:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
    deepika:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
    alex: 'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
    chris:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
    michele:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },

  compare: {
    eyebrow: 'Questionnaire ou sondage ?',
    title: 'Questionnaire, sondage ou formulaire : quelle différence ?',
    description:
      'On emploie souvent ces trois mots pour la même chose. La différence vous indique par quel modèle commencer. Pour aller plus loin, lisez [sondage ou questionnaire (en anglais)](/blog/survey-vs-questionnaire/).',
    questionnaire: 'Questionnaire',
    survey: 'Sondage',
    form: 'Formulaire',
    whatItIs: {
      label: 'Ce que c’est',
      questionnaire: 'La liste des questions.',
      survey: 'L’étude complète : qui vous interrogez, combien de personnes, et ce que montrent les réponses.',
      form: 'Une page qui recueille des informations pour une tâche précise.',
    },
    usedFor: {
      label: 'Sert à',
      questionnaire: 'Connaître les opinions, les habitudes et la situation des gens.',
      survey: 'Tirer des conclusions sur un groupe plus large.',
      form: 'Inscriptions, réservations, candidatures et paiements.',
    },
    startHere: {
      label: 'Par où commencer',
      questionnaire: 'Modèles de questionnaire (en anglais)',
      survey: 'Générateur de sondages IA',
      form: 'Générateur de formulaire IA',
    },
    example:
      'Par exemple, un formulaire d’antécédents médicaux est un questionnaire. Une étude qui le fait remplir à 400 patients est un sondage. Une page pour prendre rendez-vous chez le médecin est un formulaire.',
  },

  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        question: 'Comment créer mon propre questionnaire en ligne gratuitement ?',
        answer:
          'Tapez ce que vous voulez demander dans le champ en haut de cette page, ou ajoutez un PDF ou une image des questions que vous avez déjà. L’IA crée un brouillon que vous pouvez modifier, ou vous pouvez partir d’un modèle. L’offre gratuite de Formester inclut des questionnaires et des réponses illimités, sans carte bancaire. Quand c’est prêt, partagez-le par lien, par QR code ou sur votre site.',
      },
      {
        question: 'L’IA peut-elle créer un questionnaire ?',
        answer:
          'Oui. Décrivez le sujet et le public qui répondra, et l’IA rédige les questions et choisit un type pour chacune. Vous pouvez aussi importer un PDF ou une photo d’un questionnaire papier, et l’IA le transforme en questionnaire en ligne. Relisez le brouillon et modifiez-le avant de le partager.',
      },
      {
        question: 'ChatGPT peut-il créer un sondage ?',
        answer:
          'ChatGPT peut rédiger des questions de sondage sous forme de texte, mais il ne peut pas les mettre en ligne ni recueillir les réponses. Collez ces questions dans le champ IA de Formester, et il les transforme en questionnaire que les gens peuvent remplir.',
      },
      {
        question: 'Quelle application utiliser pour créer un questionnaire ?',
        answer:
          'Vous pouvez utiliser Formester dans votre navigateur, sans rien installer. Les gens peuvent répondre sur n’importe quel téléphone ou ordinateur. D’autres créateurs de formulaires en ligne conviennent aussi, comme Google Forms ou Typeform.',
      },
      {
        question: 'Formester permet-il de sauter des questions selon les réponses ?',
        answer:
          'Oui, à partir de l’offre Personal. La logique affiche ou masque des questions selon les réponses précédentes, pour que chacun ne voie que ce qui le concerne.',
      },
      {
        question: 'Quelle est la différence entre un questionnaire et un sondage ?',
        answer:
          'Le questionnaire est la liste des questions. Le sondage est l’étude complète qui l’utilise : qui vous interrogez, combien de personnes, et ce que montrent les réponses. Un formulaire d’antécédents médicaux est un questionnaire, et une étude qui le fait remplir à 400 patients est un sondage.',
      },
      {
        question: 'Mes données servent-elles à entraîner une IA ?',
        answer:
          'Non. Notre Data Processing Addendum (DPA) indique que nous n’utilisons pas vos questions ni vos réponses pour entraîner des modèles d’IA, diffuser des publicités ou faire du marketing.',
      },
    ],
  },

  cta: {
    title: 'Créez votre questionnaire gratuit',
    description:
      'L’offre gratuite inclut des questionnaires et des réponses illimités, tous les types de questions et le créateur IA. Sans carte bancaire.',
    button: 'Commencer gratuitement',
  },
}
