import { USER_COUNT } from '../../../constants/userCount.fr.js'

export default {
  meta: {
    title: 'Générateur de QCM et d’examens IA gratuit | Formester',
    description:
      'Générateur de QCM et d’examens IA gratuit : transformez un PDF, un prompt ou une URL en test chronométré avec corrigé, points négatifs et notation automatique.',
    keywords:
      'générateur de qcm, créer un qcm, créer un test en ligne, créer un examen en ligne, qcm en ligne, générateur de questions, test en ligne, examen en ligne',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Accueil',
    breadcrumb: 'Générateur de QCM',
    appName: 'Générateur de QCM IA de Formester',
    appDescription:
      'Transformez un PDF, un prompt ou une URL en test noté en quelques secondes. Générez les questions, le corrigé et les règles de notation avec l’IA, puis modifiez, publiez et notez automatiquement au même endroit.',
  },

  hero: {
    title: 'Créez un QCM ou un examen en ligne avec l’IA : d’un PDF ou d’un prompt à **un test noté**',
    description:
      'Créez un test ou un examen en ligne. Importez un PDF ou vos notes, ou tapez un prompt comme « test de conformité RH, 15 questions, à partir du règlement joint ». En quelques secondes, vous avez un test complet avec son corrigé, prêt à chronométrer, noter et partager.',
    button: 'Générer les questions',
    placeholder:
      'Collez des notes de cours, un extrait de règlement ou un support de formation. Nous générons les questions à partir de ce que vous avez collé, pas de ce que nous devinons du sujet.',
    suggestions: {
      first: {
        label: 'Contrôle de biologie',
        text: 'Créez un contrôle de biologie sur la cellule avec 20 questions à choix multiple et 5 questions à réponse courte.',
      },
      compliance: {
        label: 'Test de conformité RH',
        text: 'Créez un test de conformité RH de 15 questions avec notation automatique.',
      },
      javascript: {
        label: 'Test de JavaScript',
        text: 'Créez un test de JavaScript de 30 minutes pour un recrutement, avec 8 questions à choix multiple et notation automatique.',
      },
    },
    footer: [
      'Créez des tests en quelques secondes',
      'Aucune configuration technique',
      `Utilisé par plus de ${USER_COUNT} enseignants, formateurs et équipes formation`,
    ],
  },

  trustBadges: {
    title: `Plus de ${USER_COUNT} entreprises, enseignants et marketeurs dans le monde font confiance à Formester`,
  },

  demos: {
    eyebrow: 'En pratique',
    title: 'Voyez-le à l’œuvre sur trois exemples réels',
    description:
      'Trois documents sources, trois tests différents, le même outil. Ci-dessous, les premières questions produites par chaque génération, traduites de l’anglais. Cliquez pour passer la version complète.',
    sourceLabel: 'Source :',
    outputLabel: 'Résultat :',
    questions: 'questions',
    seconds: (seconds) => `${seconds} s`,
    generation: 'de génération',
    questionNumber: (number, count) => `Question ${number} sur ${count}`,
    multipleChoice: 'Choix multiple',
    shortAnswer: 'Réponse courte',
    modelAnswer: 'Réponse type :',
    button: 'Passer le test complet (en anglais)',
    biology: {
      kind: 'En classe',
      title: 'Contrôle de biologie : la cellule',
      source: 'Prompt IA simple',
      output: '20 QCM et 5 questions à réponse courte',
      description:
        'Aperçu des trois premières questions. Le test complet compte 20 QCM et 5 questions à réponse courte, avec un corrigé et des points par question.',
      organelle: {
        question:
          'Quel organite est le principal responsable de la production d’ATP de la cellule par phosphorylation oxydative ?',
        options: ['Le noyau', 'La mitochondrie', 'L’appareil de Golgi', 'Le réticulum endoplasmique lisse'],
      },
      plantCell: {
        question:
          'Une cellule végétale placée dans de l’eau distillée gonfle, mais n’éclate pas. Quelle structure l’explique le mieux ?',
        options: [
          'La membrane plasmique',
          'La vacuole centrale',
          'La paroi rigide en cellulose',
          'L’enveloppe du chloroplaste',
        ],
      },
      membrane: {
        question:
          'Expliquez le lien entre la structure repliée de la membrane mitochondriale interne et son rôle dans la production d’ATP. En deux ou trois phrases.',
        placeholder:
          'Les élèves tapent leur réponse ici. La relecture assistée par IA propose une note selon la grille d’évaluation.',
        answer:
          'Les crêtes replient la membrane interne, ce qui lui donne une grande surface par rapport à son volume. Elle peut ainsi accueillir davantage de complexes de la chaîne respiratoire et d’ATP synthases, ce qui augmente la production d’ATP de chaque mitochondrie.',
      },
      moreCount: '22 questions de plus',
      more: 'dans le test complet, dont quatre autres questions à réponse courte.',
    },
    compliance: {
      kind: 'Entreprise',
      title: 'Test de conformité sur le harcèlement au travail',
      source: 'Prompt IA simple',
      output: '20 QCM et 5 questions à réponse courte',
      description:
        'Aperçu des trois premières questions. Le test complet compte 20 QCM et 5 questions à réponse courte, notés automatiquement selon le corrigé.',
      definition: {
        question:
          'Laquelle de ces situations correspond le mieux au harcèlement au travail selon un règlement d’entreprise classique ?',
        options: [
          'Un seul compliment poli sur la présentation d’un collègue',
          'Des remarques déplacées répétées sur l’apparence ou l’identité d’un collègue',
          'Demander à un collègue comment s’est passé son week-end',
          'Être en désaccord avec la méthode d’un collègue pendant une réunion',
        ],
      },
      firstStep: {
        question:
          'Si vous êtes témoin de ce que vous pensez être du harcèlement au travail, la première chose à faire est de :',
        options: [
          'Confronter seul à seul la personne mise en cause',
          'Publier un message sur l’incident sur un réseau social public',
          'Le signaler via le canal de signalement interne prévu',
          'Attendre de voir si le comportement se reproduit avant d’agir',
        ],
      },
      teamLead: {
        question:
          'Un chef d’équipe entend un membre de son équipe faire à plusieurs reprises des remarques déplacées sur l’accent d’un collègue. Décrivez les deux étapes qu’il doit suivre, dans l’ordre. En deux ou trois phrases.',
        placeholder:
          'Les salariés tapent leur réponse ici. La relecture assistée par IA propose une note, que les RH peuvent modifier avant la publication des résultats.',
        answer:
          'D’abord, faire cesser le comportement sur le moment en le nommant et en demandant qu’il s’arrête. Ensuite, le signaler via le canal de signalement interne prévu dans un délai d’un jour ouvré, pour que les RH puissent enquêter.',
      },
      moreCount: '22 questions de plus',
      more: 'dans le test complet, dont quatre autres mises en situation à réponse courte.',
    },
    football: {
      kind: 'Sport',
      title: 'Contrôle après entraînement, football U15',
      source: 'Notes collées d’une semaine d’entraînement',
      output: '10 QCM, 5 minutes chrono',
      description:
        'Aperçu des trois premières questions. Le quiz complet compte 10 QCM, chronométrés à cinq minutes, pour repérer qui a assimilé les notions tactiques de la semaine.',
      wingers: {
        question: 'Dans un 4-3-3, le rôle principal des deux ailiers dans le jeu est de :',
        options: [
          'Défendre l’axe du milieu de terrain à la perte du ballon',
          'Revenir défendre uniquement sur les coups de pied arrêtés',
          'Étirer la défense adverse sur la largeur et centrer dans la surface',
          'Redescendre dans la ligne de quatre pour former une défense à cinq',
        ],
      },
      pressing: {
        question:
          'Lors de l’exercice de pressing de mercredi, le signal pour que les trois attaquants pressent la défense adverse était :',
        options: [
          'Chaque fois que le gardien adverse a le ballon',
          'Une passe en retrait vers un défenseur ou un contrôle raté',
          'Quand l’attaquant adverse décroche pour venir chercher le ballon',
          'Chaque fois que l’arbitre siffle',
        ],
      },
      underPressure: {
        question:
          'Vous récupérez le ballon dans votre moitié de terrain et deux adversaires vous pressent en même temps. D’après les consignes de la semaine, la première option doit être de :',
        options: [
          'Dégager en touche pour repartir à zéro',
          'Essayer de dribbler les deux adversaires',
          'Faire un une-deux avec le coéquipier libre le plus proche pour casser le pressing',
          'Envoyer un long ballon devant, peu importe où sont les coéquipiers',
        ],
      },
      moreCount: '7 questions de plus',
      more: 'dans le quiz complet, chacune liée à un exercice fait cette semaine.',
    },
  },

  inputs: {
    eyebrow: 'En bref',
    title: 'Entrées et types de questions',
    description: 'La vraie liste des fonctionnalités. Rien de caché dans une page de tarifs.',
    upload: {
      title: 'Ce que vous pouvez importer',
      label: 'Documents sources',
      description:
        'PDF, DOCX, PPTX, TXT, texte collé, prompts, URL et liens de cours sur YouTube. Jusqu’à 100 pages ou 50 Mo par fichier avec l’offre gratuite. 500 pages avec les offres payantes.',
      pills: ['PDF', 'DOCX', 'PPTX', 'TXT', 'URL', 'YouTube', 'Prompt'],
    },
    questionTypes: {
      title: 'Les types de questions obtenus',
      label: 'Formats produits',
      description:
        'Choix multiple, vrai ou faux, texte à trous, réponse courte, association, réponse numérique et question ouverte. Mélangez les types dans un même test, attribuez des points à chaque question et extrayez le corrigé avant de publier.',
      pills: ['QCM', 'Vrai ou faux', 'Texte à trous', 'Réponse courte', 'Association', 'Numérique', 'Ouverte'],
    },
    languages: {
      title: 'Langues',
      label: 'Résultat',
      description:
        'Plus de 180 langues, dont l’anglais, l’espagnol, le français, l’hindi, l’arabe, le mandarin, le japonais, l’allemand, le portugais et le turc.',
    },
  },

  quality: {
    eyebrow: 'Qualité des questions',
    title: 'Des tests aux questions utilisables, pas des questions à vérifier ligne par ligne',
    paragraphs: [
      'Quand l’IA rédige un test, elle choisit le bon type pour chaque question, écrit des distracteurs plausibles plutôt que des choix évidents à éliminer, et établit le corrigé au fur et à mesure. Les questions à choix multiple ont quatre options dont deux sont vraiment crédibles, et non une bonne réponse et trois blagues. Les réponses courtes ont un critère d’acceptation clair. Les vrai ou faux évitent les pièges de la double négation. Ce sont les petites décisions qu’un concepteur de tests prend normalement à la main pour chaque question.',
      'Chaque brouillon s’ouvre dans l’éditeur Formester, jamais sous une forme figée. Reformulez l’énoncé, changez un distracteur, modifiez la difficulté, régénérez une seule question ou modifiez le corrigé. L’IA s’occupe des 80 % évidents. L’éditeur est l’endroit où les 20 % restants reçoivent un jugement humain.',
    ],
    listLabel: 'Ce que l’IA gère automatiquement',
    listTitle: 'Cinq décisions que vous n’avez plus à prendre.',
    wrongAnswers: {
      name: 'Des distracteurs plausibles',
      text: ' pour chaque question à choix multiple, au lieu de choix évidents que le candidat élimine d’un coup d’œil.',
    },
    answerKey: {
      name: 'Un corrigé établi au fil de la rédaction',
      text: ', ce qui vous évite de refaire le corrigé après avoir modifié les questions.',
    },
    difficulty: {
      name: 'Un mélange de difficultés',
      text: ' dans tout le test (facile, moyen, difficile), pour que les notes se répartissent comme dans un vrai test.',
    },
    questionTypes: {
      name: 'Des types de questions variés',
      text: ' entre QCM, vrai/faux, réponse courte et association, au lieu de 20 QCM d’affilée.',
    },
    cueWords: {
      name: 'Les mots indices signalés',
      text: ' (« toujours », « jamais », « toutes les réponses ci-dessus ») qui trahissent la réponse avant même que le candidat lise les options.',
    },
  },

  steps: {
    title: 'Comment créer un test en quelques secondes',
    description:
      'Créez et lancez rapidement un test complet grâce à l’IA. Suivez ces étapes simples pour générer les questions, personnaliser votre test et commencer à recevoir des réponses sans travail manuel.',
    generate: {
      title: 'Générez le test avec l’IA',
      description_markdown:
        'Connectez-vous, cliquez sur **New Form** et choisissez **AI Quiz**. Tapez votre prompt, par exemple « Test sur le changement climatique », et cliquez sur **Generate**.',
      imageAlt: 'Capture d’écran du créateur de quiz IA de Formester',
    },
    customize: {
      title: 'Personnalisez votre test',
      description_markdown:
        'Modifiez la mise en page, ajoutez ou supprimez des questions, ou changez leur type. Vous pouvez **[intégrer des images et des vidéos (en anglais)](/blog/how-to-upload-photo-to-online-form/)**, ou des questions vrai/faux et à choix multiple.',
      imageAlt: 'Capture d’écran de l’éditeur de formulaires de Formester',
    },
    design: {
      title: 'Concevez votre test',
      description_markdown:
        'Parcourez le résultat. Régénérez une seule question, changez un distracteur, modifiez une bonne réponse ou ajustez les points. Ajoutez une introduction, une limite de temps, une note de réussite et des embranchements. Appliquez un [thème prédéfini](/features/branding-kit/) de votre charte graphique pour que le test ait l’air de venir de votre école, pas d’un SaaS par défaut.',
      imageAlt: 'Écran de design de Formester',
    },
    scoring: {
      title: 'Définissez la notation ou les profils',
      description_markdown:
        'Pour automatiser la notation, allez dans l’onglet **« Advanced »**. Utilisez la fonctionnalité **« Scored Quiz »** pour attribuer des points à chaque réponse de chaque question.\n\nSi vous voulez afficher des pages de remerciement différentes selon les réponses, utilisez la fonctionnalité **[« Outcome Quiz » (en anglais)](/blog/how-to-create-an-outcome-quiz/)**.',
      imageAlt: 'Écran de notation de Formester',
    },
    publish: {
      title: 'Publiez et partagez',
      description_markdown:
        'Une fois satisfait du design et du fonctionnement du test, cliquez sur **Publish.** Allez ensuite dans l’onglet **Share** pour régler les paramètres de partage.\n\nVous pouvez y **[limiter la date, l’heure et le nombre d’envois](/features/form-limiter/)**. Pour partager le test, il suffit de copier le lien et de l’envoyer aux candidats via les réseaux sociaux.',
      imageAlt: 'Écran de publication de Formester',
    },
    analyze: {
      title: 'Analysez les résultats',
      description_markdown:
        'Pour analyser les résultats du test, ouvrez l’onglet **Results** et consultez les réponses des participants. Vous pouvez ensuite exporter les résultats dans un fichier CSV ou **[les connecter à Google Sheets](/integrations/google-sheets/)**.',
      imageAlt: 'Capture d’écran des statistiques de Formester',
    },
  },

  whyPick: {
    eyebrow: 'Pourquoi choisir Formester',
    title: 'Pourquoi les enseignants et les formateurs choisissent Formester pour générer leurs tests avec l’IA',
    description:
      'Six raisons qui font revenir les enseignants et les responsables formation, tirées de l’usage réel du produit, pas d’une liste de fonctionnalités.',
    freePlan: {
      title: 'Un générateur de tests IA dans l’offre gratuite',
      description:
        'Générez un test complet à partir d’un prompt, du PDF d’un programme ou d’une liste de questions avant de décider de payer. Vous pouvez aussi [transformer ce même contenu en formulaire modifiable avec l’IA](/ai-form-generator/#ai-form-builder). Sans carte bancaire, sans fin d’essai, sans filigrane sur le test imprimé.',
    },
    answerKey: {
      title: 'Un corrigé établi au fil de la rédaction',
      description:
        'La notation se construit en même temps que les questions. Modifiez un énoncé, changez un distracteur, ajustez le corrigé sur place. Les notes sont calculées à l’envoi. Pas de tableur, pas de grille manuelle, pas de feuille de réponses à refaire à minuit la veille du cours.',
    },
    questionTypes: {
      title: 'Des types de questions variés dans un même test',
      description:
        'Choix multiple, vrai/faux, réponse courte et association cohabitent dans le même test. L’IA choisit le bon type pour chaque question au lieu d’enchaîner 20 QCM d’affilée.',
    },
    editable: {
      title: 'Chaque brouillon est modifiable',
      description:
        'Ce que produit l’IA est un premier jet, jamais le dernier mot. Reformulez un énoncé, régénérez une seule question, changez la difficulté, remplacez un distracteur ou partez d’un modèle. Rien n’est figé.',
    },
    routing: {
      title: 'Orientation selon la note avec la logique conditionnelle',
      description:
        'Envoyez le candidat vers une remise à niveau s’il obtient moins de 60 %, vers [un certificat (en anglais)](/blog/how-to-pre-fill-forms-for-certificates-and-feedback/) s’il réussit et vers le module suivant s’il fait un sans-faute. L’offre Personal débloque toute la logique conditionnelle.',
    },
    privacy: {
      title: 'Les données des élèves restent les leurs',
      description:
        'Les réponses aux tests ne servent pas à entraîner des modèles d’IA, à diffuser de la publicité ou à alimenter des analyses. C’est écrit dans la section 4.4 de notre DPA. Conforme au RGPD, au UK GDPR et au CCPA. Chiffrement au repos, TLS en transit, prêt pour un audit sur demande.',
    },
  },

  exam: {
    eyebrow: 'Créateur d’examens',
    title: 'Faites-en un vrai examen, pas seulement un quiz',
    description:
      'Un quiz d’entraînement peut être souple. Un partiel ou un examen de certification, non. Quand la note compte, il vous faut un chronomètre, une façon équitable de noter les réponses données au hasard et une plage horaire fixe. Formester vous donne tout cela dans le test que vous venez de générer. Vous préparez plutôt un quiz d’entraînement plus léger ? Essayez le [créateur de quiz IA](/ai-quiz-maker/).',
    timer: {
      title: 'Un chronomètre qui démarre où vous voulez',
      before: 'Activez',
      setting: 'Timed Submissions',
      after:
        'dans les paramètres du formulaire et donnez aux élèves deux heures, 40 minutes ou le temps qu’il faut. Choisissez la page où le chronomètre démarre, pour que la page de consignes ne prenne pas sur le temps de l’examen.',
    },
    negativeMarking: {
      title: 'Des points négatifs contre les réponses au hasard',
      description:
        'Donnez un point à la bonne option et moins un point à une mauvaise option. Les élèves qui répondent au hasard perdent des points, et la note reflète ce qu’ils savent vraiment. [Voir comment créer un examen chronométré avec points négatifs (en anglais)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
    },
    sections: {
      title: 'Des sections et une plage horaire fixe',
      description:
        'Mettez chaque matière sur sa propre page, par exemple maths, sciences et anglais. Ensuite, [programmez l’ouverture et la fermeture de l’examen](/features/form-limiter/), pour que personne n’envoie ses réponses après l’heure limite. Pour les rédactions et les réponses courtes, la [correction par IA](/ai-grading-software/) propose une note que vous pouvez accepter ou modifier.',
    },
  },

  audience: {
    title: 'Qui utilise le générateur de tests IA de Formester',
    description:
      'Chaque test a un rôle à jouer. Voici comment Formester répond aux besoins que nous voyons le plus souvent. Les modèles sont en anglais.',
    teachers: {
      title: 'Enseignants et professeurs',
      description:
        'Importez le chapitre que vous venez de traiter. Repartez avec un contrôle de vingt questions, classé selon la taxonomie de Bloom et relié aux numéros de page que vous avez importés. Exportez vers Google Forms, Canvas ou Moodle avant la sonnerie.',
      button: 'Voir nos modèles de quiz',
    },
    corporate: {
      title: 'Formation en entreprise et formateurs',
      description:
        'Importez le règlement de quarante pages sur le harcèlement que personne ne lit. Obtenez un test de conformité de quinze questions rédigé à partir de ce règlement, pas d’un modèle générique. Adaptez les questions selon la famille de métiers, notez automatiquement et envoyez le résultat (réussite ou échec) directement dans votre LMS, pour que les RH n’aient à relancer personne.',
      button: 'Voir nos modèles de formulaires de formation',
    },
    recruiters: {
      title: 'Recruteurs et équipes de recrutement',
      description:
        'Présélectionnez les candidats avec un test de compétences propre au poste, créé à partir de votre fiche de poste ou de votre grille d’entretien. Notez les réponses courtes avec une relecture assistée par IA. Sélectionnez les meilleurs candidats sur un seul écran.',
      button: 'Voir nos modèles d’évaluation des compétences',
    },
    coaches: {
      title: 'Coachs et organisateurs de bootcamps',
      description:
        'Importez les notes des séances de la semaine. Obtenez un contrôle de compréhension de dix questions, à partager sur Slack ou WhatsApp, avec le suivi en direct de qui l’a terminé. Vous repérez les deux personnes qui n’ont pas compris la même notion avant l’entraînement de la semaine suivante.',
    },
    students: {
      title: 'Élèves, étudiants et autodidactes',
      description:
        'Collez une semaine de notes de cours. Obtenez un test d’entraînement avec des explications, que vous pouvez repasser et mélanger, et où vous pouvez marquer les questions que vous ratez encore. Gratuit pour toujours avec l’offre de base.',
    },
  },

  developers: {
    eyebrow: 'Pour les développeurs',
    title: 'Les résultats de vos tests, prêts pour l’IA que vous utilisez déjà.',
    description:
      'Chaque test Formester est livré avec une API REST et un serveur MCP : les notes ne s’arrêtent pas à un fichier CSV. Envoyez les résultats vers votre LMS. Transmettez les données de chaque question à un copilote pédagogique. Aucun autre outil de cette liste ne propose MCP.',
    mcp: {
      badge: 'Serveur MCP',
      title: 'Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.',
      chips: ['Claude', 'ChatGPT', 'Agents personnalisés'],
      description:
        'Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement les résultats de vos tests. Demandez à Claude « quelles questions ont posé le plus de difficultés aux élèves ce trimestre ? », ou demandez à un agent personnalisé de regrouper les candidats par tranche de notes et de préparer un plan de remise à niveau pour les 25 % les plus faibles.',
      button: 'Lire la documentation MCP (en anglais) →',
    },
    restApi: {
      badge: 'API REST v2',
      title: 'Ou développez directement sur l’API REST.',
      chips: ['Jeton en libre-service', 'Webhooks', 'Offre Business ou supérieure'],
      description:
        'Envoyez les notes vers votre LMS, importez les résultats par question dans un carnet de notes ou créez votre propre workflow d’analyse qui repère les élèves en difficulté. Obtenez votre jeton en deux clics sur app.formester.com/api. Pas de ticket au support, pas d’attente.',
      button: 'Lire la documentation de l’API (en anglais) →',
    },
  },

  extras: {
    title: 'Conçu pour le jour de l’examen, pas pour une démo',
    autoresponder: {
      title: 'Réponse automatique par e-mail',
      description_markdown:
        'Avec la **[réponse automatique par e-mail](/features/autoresponder-email/)**, vous envoyez automatiquement des notifications personnalisées aux candidats par e-mail via SMTP.\n\nVous pouvez aussi configurer votre propre adresse pour être averti dès qu’un nouvel envoi arrive.',
      imageAlt: 'Capture d’écran de la réponse automatique par e-mail de Formester',
    },
    qrCode: {
      title: 'Générateur de QR code',
      description_markdown:
        'Pour créer un QR code unique pour ce test, utilisez le **[générateur de QR code intégré](/features/qr-code-generator/)**, puis partagez-le. \n\nCette fonctionnalité se trouve dans les paramètres **« Share »**. Il suffit de télécharger le QR code généré et de le partager avec les candidats.',
      imageAlt: 'Capture d’écran du générateur de QR code de Formester',
    },
    offline: {
      title: 'Fonctionne hors ligne quand le Wi-Fi lâche',
      description_markdown:
        'Activez les [formulaires hors ligne](/features/offline-forms/) et le test continue de fonctionner quand internet tombe. Les envois sont stockés sur l’appareil et se synchronisent dès que la connexion revient. Idéal pour les formations sur le terrain, les évaluations hors site et toutes les salles de classe où le routeur choisit le pire moment pour lâcher.',
      imageAlt: 'Capture d’écran de la fonctionnalité hors ligne de Formester',
    },
    submissions: {
      title: 'Des contrôles d’envoi adaptés aux horaires de cours',
      description_markdown:
        'Avec la limitation des formulaires, définissez la plage exacte pendant laquelle votre test est en ligne et plafonnez le nombre total d’envois, pour éviter un afflux après la sonnerie. La [vérification de l’e-mail](/features/email-verification/) garantit que chaque envoi vient d’une adresse réelle que vous attendez. La protection anti-spam bloque les robots avant qu’ils n’occupent une place.',
      imageAlt: 'Des contrôles d’envoi adaptés aux horaires de cours',
    },
  },

  privacy: {
    eyebrow: 'Confidentialité et propriété des données',
    title: 'Votre contenu ne sert à entraîner aucune IA. Ni la vôtre, ni la nôtre, ni celle des autres.',
    paragraphs: [
      'Quand vous importez un PDF, collez un prompt ou générez un test, ce contenu sert uniquement à générer votre test. Conformément à la section 4.4 de notre DPA, Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. L’intégration Google Gemini qui alimente nos fonctionnalités d’IA respecte la même limite.',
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
    title: 'Ce que les utilisateurs pensent de Formester',
    note: 'Les témoignages ont été traduits de l’anglais.',
    thibaud: 'J’aime beaucoup Formester. C’est clair et simple, et ça fait bien ce que c’est censé faire.',
    jilson:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
    costanza:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
    deepika:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
    chris:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
    michele:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
    alex: 'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
  },

  more: {
    title: 'Plus de Formester pour les enseignants et les formateurs',
    description:
      'Créez plus que des tests. Des modèles et des guides pour compléter votre processus d’évaluation. Les modèles sont en anglais.',
    quizMaker: 'Notre créateur de quiz qui se corrige tout seul',
    questionnaire: 'Créateur de questionnaires en ligne',
    quizTemplates: 'Modèles de quiz prêts à l’emploi',
    schools: 'Formulaires pour les écoles et les universités',
    training: 'Formulaires de formation',
    skills: 'Modèle d’évaluation des compétences des salariés',
    teacherTools: 'Les meilleurs créateurs de quiz pour les enseignants (en anglais)',
    assessments: 'Formester pour la formation et les évaluations',
  },

  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        category: 'Questions générales',
        question: 'Qu’est-ce qu’un générateur de tests IA ?',
        answer:
          'Un générateur de tests IA est un outil qui vous aide à créer automatiquement des tests complets. Il suffit de saisir un sujet ou un prompt court, et le système crée les questions, les choix de réponse et les règles de notation. Vous gagnez du temps et n’avez plus à rédiger chaque question à la main.',
      },
      {
        category: 'Questions générales',
        question: 'Puis-je utiliser Formester pour créer des examens ?',
        answer:
          'Oui. Générez les questions à partir de votre programme, de vos notes ou d’un PDF, puis découpez l’examen en sections, une par page. Fixez une limite de temps, ajoutez des points négatifs si vous voulez décourager les réponses au hasard et [programmez l’ouverture et la fermeture de l’examen](/features/form-limiter/). Formester note les questions objectives à l’envoi, et la [correction par IA](/ai-grading-software/) aide pour les réponses rédigées.',
      },
      {
        category: 'Questions générales',
        question: 'Existe-t-il un outil gratuit pour créer un examen en ligne pour les enseignants ?',
        answer:
          'Oui. Formester est gratuit pour commencer. Les enseignants peuvent générer un examen à partir de notes ou d’un PDF, ajouter un chronomètre et des sections, et le partager par lien. Les questions objectives sont notées automatiquement, et la [correction par IA](/ai-grading-software/) propose des notes pour les réponses rédigées.',
      },
      {
        category: 'Questions générales',
        question: 'Quelle est la différence entre un créateur de tests et un créateur de quiz ?',
        answer:
          'Un quiz est en général court et à faible enjeu. Un test ou un examen compte dans la note : il lui faut un chronomètre, des règles de notation et une plage horaire fixe. Formester fait les deux. Pour de courts quiz d’entraînement, voyez le [créateur de quiz IA](/ai-quiz-maker/).',
      },
      {
        category: 'Questions générales',
        question: 'Comment fonctionne un générateur de tests IA ?',
        answer:
          'Vous tapez un sujet comme « test d’algèbre de base » ou « quiz de formation à la sécurité au travail ». L’IA analyse votre demande et génère des questions pertinentes avec des choix de réponse. Vous pouvez ensuite modifier les questions, ajuster la difficulté, définir les points et publier le test.',
      },
      {
        category: 'Questions générales',
        question: 'Qui peut utiliser un générateur de tests IA ?',
        answer:
          'Les enseignants, les élèves et étudiants, les formateurs, les équipes RH et les entreprises. Tous ceux qui ont besoin d’évaluations rapides, fiables et notées automatiquement.',
      },
      {
        category: 'Questions générales',
        question: 'Puis-je créer un test sans coder ?',
        answer:
          'Oui. Vous pouvez créer et publier un test en ligne complet sans écrire une ligne de code. Tout se fait dans une interface simple : vous saisissez un sujet, relisez les questions générées et personnalisez ce qu’il faut.',
      },
      {
        category: 'Questions générales',
        question: 'Quels formats de fichier puis-je importer ?',
        answer:
          'PDF et TXT, jusqu’à 100 pages ou 50 Mo par fichier avec l’offre gratuite. Vous pouvez aussi coller du texte, indiquer une URL ou reprendre des formulaires d’autres plateformes comme Jotform, Typeform ou Google Forms. Combinez plusieurs sources si votre test doit couvrir plus d’un document.',
      },
      {
        category: 'Questions générales',
        question: 'Le générateur de tests IA est-il gratuit ?',
        answer:
          'Oui. Le générateur de tests IA de Formester est gratuit. Aucune carte bancaire n’est demandée à l’inscription, et vous pouvez générer et publier des tests avec l’offre gratuite. Les offres payantes débloquent votre propre image de marque, des intégrations avancées et des limites de réponses plus élevées.',
      },
      {
        category: 'Questions générales',
        question: 'Combien de questions puis-je générer à partir d’un seul fichier ?',
        answer: 'Vous pouvez générer un nombre illimité de questions.',
      },
      {
        category: 'Questions générales',
        question: 'Puis-je modifier les questions générées par l’IA ?',
        answer:
          'Oui. Reformulez n’importe quel énoncé, changez un distracteur, modifiez une bonne réponse, ajustez les points ou régénérez une seule question sans toucher au reste. Rien n’est publié avant que vous cliquiez sur **Publish**.',
      },
      {
        category: 'Questions générales',
        question: 'Quels types de questions sont pris en charge ?',
        answer:
          'Choix multiple, vrai ou faux, texte à trous, réponse courte, association, réponse numérique et question ouverte.',
      },
      {
        category: 'Questions générales',
        question: 'Génère-t-il un corrigé et des règles de notation ?',
        answer:
          'Oui. Chaque test généré est livré avec un corrigé, des points par question et des points partiels facultatifs pour les questions en plusieurs parties. Notez automatiquement les questions objectives et corrigez les réponses courtes avec une [relecture assistée par IA](/features/quiz-maker-features/). Modifiez n’importe quelle note et laissez un commentaire à l’élève.',
      },
      {
        category: 'Questions générales',
        question: 'Les questions générées par l’IA sont-elles fiables ?',
        answer:
          'Chaque question est vérifiée par rapport au document que vous avez importé, et signalée si on ne peut pas y répondre à partir de ce contenu.',
      },
      {
        category: 'Créer des tests',
        question: 'Comment créer un QCM avec l’IA ?',
        answer:
          'Écrivez dans le champ ci-dessus le sujet et le nombre de questions voulu, par exemple dix questions à choix multiple sur la Révolution française. L’IA génère les questions avec les choix de réponse et le corrigé. Vous relisez ensuite tout dans l’éditeur, remplacez les distracteurs, ajustez les points et partagez le test par lien ou par QR code.',
      },
      {
        category: 'Créer des tests',
        question: 'Puis-je fixer une limite de temps pour mon test ?',
        answer:
          'Oui. Activez **Timed Submissions** dans **Form Behavior**, indiquez le temps en heures, minutes ou secondes et choisissez la page où le chronomètre démarre. Pour les examens, vous pouvez associer le chronomètre aux points négatifs. Ce guide montre les deux : [comment créer un examen chronométré avec points négatifs (en anglais)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
      },
      {
        category: 'Créer des tests',
        question: 'L’IA génère-t-elle aussi les bonnes réponses ?',
        answer: 'Oui. Le générateur de tests IA de Formester crée les questions et propose aussi les bonnes réponses.',
      },
      {
        category: 'Créer des tests',
        question: 'Les candidats peuvent-ils faire une pause et reprendre plus tard ?',
        answer:
          'Oui, les élèves peuvent enregistrer leur progression et reprendre plus tard. Pratique pour les longs tests ou les connexions instables.',
      },
      {
        category: 'Créer des tests',
        question: 'Puis-je prévisualiser mon test avant de le partager ?',
        answer:
          'Oui. Avant de publier, vous pouvez prévisualiser votre test généré par IA pour voir exactement ce que verront les candidats.',
      },
      {
        category: 'Créer des tests',
        question: 'À qui appartiennent les tests que je crée ?',
        answer:
          'À vous. Formester n’entraîne aucun modèle avec vos fichiers ni avec les tests que vous générez. Vous pouvez supprimer un test, un fichier source ou un espace de travail entier à tout moment.',
      },
      {
        category: 'Logiciels et outils',
        question: 'Quel est le meilleur générateur de tests IA pour les enseignants ?',
        answer:
          'Formester fait partie des meilleurs. Il crée des tests avec l’IA, note les réponses automatiquement, accepte le multimédia et reste simple à utiliser.',
      },
      {
        category: 'Logiciels et outils',
        question: 'Quel outil permet de créer son propre quiz ?',
        answer:
          'Le créateur de quiz IA de Formester vous aide à créer votre propre quiz rapidement. Tapez un sujet, et il génère les questions, les réponses et la notation.',
      },
      {
        category: 'Logiciels et outils',
        question: 'Quel est le meilleur logiciel pour créer des tests ?',
        answer:
          'Formester fait partie des meilleurs outils pour créer des tests. Il propose la génération de tests par IA, la notation automatique, le fonctionnement hors ligne et des statistiques détaillées.',
      },
    ],
  },
}
