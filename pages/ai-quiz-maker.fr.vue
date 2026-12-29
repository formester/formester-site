<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Créer un quiz gratuit"
      placeholder="Décrivez votre quiz, collez des questions ou ajoutez un PDF ou une image…"
      suggestionsTitle="Essayez l’un de ces prompts de quiz"
      :templatesUrl="lp('/templates/categories/quizzes/')"
      templatesText="Vous préférez un modèle tout prêt ? Voir plus de 50 modèles de quiz"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      description="Créez vos quiz en toute confiance. Formester est très bien noté sur les principales plateformes d’avis pour son générateur de quiz IA, sa facilité d’utilisation et sa notation automatique."
      :title="trustbadgesTitle"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Créez, partagez et notez vos quiz sans vous heurter à une limite de réponses trop basse. Voici ce que comprend l’offre Free et ce qui commence avec les offres payantes."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  Comment créer un quiz avec l’IA en 3 étapes
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Passez d’un prompt ou d’un PDF à un quiz noté, prêt à partager, sans écrire chaque question à la main.
                </p>
              </header>

              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article v-for="(step, i) in buildSteps" :key="step.title" class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">{{ step.title }}</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">{{ step.desc }}</p>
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
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Entrées, types de questions et réglages du générateur de questions IA
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Ce que vous pouvez donner au générateur de questions IA, comment fonctionne la notation et où vont les
                  résultats.
                </p>
              </header>

              <div class="fmstr-cmp-inputs-question-types__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <!-- desc is a list of text pieces; a piece with a path is a link. -->
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      <template v-for="(piece, i) in row.desc" :key="i"
                        ><a v-if="piece.path" :href="lp(piece.path)">{{ piece.text }}</a
                        ><template v-else>{{ piece }}</template></template
                      >
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs-question-types__pill">{{
                        pill
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <CardGrid
      eyebrow="Pour qui"
      description="Découvrez comment les enseignants, les équipes marketing, les équipes RH, les coachs et les étudiants utilisent le créateur de quiz IA de Formester."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <TemplateSection
      description="Partez de l’un de nos plus de 50 modèles de quiz prêts à l’emploi, puis adaptez les questions, la notation ou le design dans l’éditeur. Les modèles sont en anglais."
      :title="templatesTitle"
      :button="templatesButton"
      :categories="templateCategories"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Plus d’outils IA et de quiz de Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools-aqm__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.path"
                  class="fmstr-cmp-more-ai-tools-aqm__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import { USER_COUNT } from '@/constants/userCount.fr'
import { businessMonthly, free, personalMonthly, personalYearly } from '@/constants/plan.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/creer-un-quiz/'
const TITLE = 'Créer un quiz en ligne gratuit avec l’IA | Formester'
const DESCRIPTION =
  'Créez des quiz illimités gratuitement avec l’IA : un prompt, un PDF ou une image devient un quiz noté ou à profils, à partager par lien ou QR code.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Créez un quiz avec l’IA gratuitement :', highlight: false, color: '#000000' },
  { text: 'd’un prompt ou d’un PDF à un quiz noté', highlight: true, color: '#000000' },
]
const heroDescription =
  'Créez des quiz notés ou à profils avec le générateur de quiz IA gratuit de Formester. Saisissez un sujet, collez vos propres questions ou importez un PDF ou une image, puis modifiez et partagez le quiz : la notation se fait automatiquement.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Quiz de SVT, 4e',
    text: 'Créez un quiz sur la photosynthèse pour une classe de 4e avec 10 questions à choix multiples et une notation.',
  },
  {
    label: 'Quiz à profils',
    text: 'Créez un quiz à profils de 5 questions qui recommande des produits et demande l’adresse e-mail.',
  },
  {
    label: 'Quiz de conformité',
    text: 'Créez un quiz sur la sécurité au travail avec 10 questions à choix multiples et un seuil de réussite de 80 %.',
  },
]
const heroFooterItems = [
  { text: 'Quiz illimités gratuits' },
  { text: `Plus de ${USER_COUNT} utilisateurs actifs` },
  { text: 'Sans carte bancaire' },
]

const trustbadgesTitle = [
  {
    text: `Plus de ${USER_COUNT} enseignants, formateurs, équipes RH et marketeurs font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const freeTitle = [{ text: 'Ce qui est gratuit dans le créateur de quiz IA de Formester', highlight: false }]
const freeItems = [
  {
    id: 9101,
    title: 'Quiz et réponses illimités',
    icon: 'infinity',
    description:
      'Créez autant de quiz que nécessaire et recevez un nombre illimité de réponses avec l’offre Free. Le nombre de questions par quiz n’est pas limité non plus.',
  },
  {
    id: 9102,
    title: 'L’IA à partir de prompts, de PDF et d’images',
    icon: 'scan-text',
    description:
      'Générez jusqu’à 2 quiz par jour par IA avec l’offre Free. Importez des PDF ou des images jusqu’à 10 Mo avec Free, ou jusqu’à 25 Mo avec Personal et Business.',
  },
  {
    id: 9103,
    title: 'Notation automatique et correction en temps réel',
    icon: 'list-checks',
    description:
      'Créez des quiz notés, des quiz à profils ou des formats mixtes avec des points pondérés, des points négatifs et des explications immédiates des réponses, le tout gratuitement.',
  },
  {
    id: 9104,
    title: 'Partage, QR codes et rapports',
    icon: 'share-2',
    description:
      'Publiez par lien public, QR code ou intégration sur votre site. Consultez les scores totaux, le temps passé par champ et les abandons par page, et exportez les réponses en CSV.',
  },
  {
    id: 9105,
    title: 'Intégrations',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Connectez Google Sheets, [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp, Zapier et des webhooks. HubSpot est disponible à partir de l’offre Personal ; Salesforce et l’API REST v2, à partir de l’offre Business.`,
  },
  {
    id: 9106,
    title: 'Ce qui commence avec les offres payantes',
    icon: 'crown',
    description_markdown: `La suppression de la marque Formester, les comptes à rebours, la logique conditionnelle avancée et la charte graphique commencent avec [l’offre Personal (${personalMonthly.price} par mois, ou ${personalYearly.price} par mois en paiement annuel)](${lp('/pricing/')}). Les [envois partiels](${lp('/features/partial-submissions/')}), la traduction en 109 langues et les certificats PDF personnalisés commencent avec l’offre Business (${businessMonthly.price} par mois).`,
  },
]

const buildSteps = [
  {
    title: 'Saisissez un prompt ou importez un fichier',
    desc: 'Décrivez votre sujet et le nombre de questions, collez une liste de questions existantes ou importez un PDF ou une image de votre chapitre, de vos diapositives ou de vos supports de formation. L’IA du créateur de quiz rédige à partir de votre contenu les questions, les choix de réponse et un corrigé.',
  },
  {
    title: 'Relisez, modifiez et réglez la notation',
    desc: 'Ouvrez le brouillon dans l’éditeur de quiz pour vérifier chaque question avant de publier. Reformulez les questions, ajustez les points, activez les points négatifs ou la correction en temps réel des réponses, ou ajoutez des champs à trous et à réponse courte.',
  },
  {
    title: 'Partagez et analysez les résultats',
    desc: 'Publiez un lien public, téléchargez un QR code ou intégrez le quiz à votre site. Chaque réponse apparaît dans votre tableau de bord avec le score total, le temps passé par champ, le taux de complétion et l’analyse des abandons par page.',
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'Ce que Formester lit',
    meta: 'Entrées',
    desc: [
      'Partez d’un prompt en texte libre, d’une liste de questions collée, d’un PDF ou d’une image (PNG, JPG, GIF ou WebP). Dans l’aperçu public, vous pouvez joindre jusqu’à 10 fichiers de 10 Mo chacun. Dans votre compte, les imports pour l’IA vont jusqu’à 10 Mo avec l’offre Free et 25 Mo avec Personal et Business.',
    ],
    pills: ['Prompt', 'Liste de questions', 'PDF', 'Images', '10 Mo gratuit / 25 Mo payant'],
  },
  {
    icon: IconCircleLines,
    name: 'Types de questions et notation',
    meta: 'Noté, à profils et mixte',
    desc: [
      'L’IA rédige quatre types de questions notées automatiquement : choix multiples, choix unique (y compris vrai ou faux), liste déroulante et choix d’image. Besoin de questions à trous ou de questions ouvertes ? Ajoutez des champs de réponse courte et de paragraphe directement dans l’éditeur. Points pondérés, points négatifs, orientation selon le résultat et explications immédiates des réponses sont inclus dans l’offre Free.',
    ],
    pills: ['Choix multiples', 'Choix unique', 'Liste déroulante', 'Choix d’image', 'Texte à trous', 'Points négatifs'],
  },
  {
    icon: IconShareUp,
    name: 'Où diffuser votre quiz',
    meta: 'Partage et intégration',
    desc: [
      'Chaque quiz comprend un lien de partage public, un QR code à télécharger et un code d’intégration pour votre site, votre blog ou votre plateforme de formation. Les participants peuvent répondre sur ordinateur, tablette ou téléphone, sans installer d’application.',
    ],
    pills: ['Lien public', 'QR code', 'Intégration au site', 'Adapté au mobile'],
  },
  {
    icon: IconChartLine,
    name: 'Analyses, confidentialité et intégrations',
    meta: 'Rapports et workflows',
    desc: [
      'Suivez les scores des quiz, le temps passé par champ, le taux de complétion et les abandons par page dans un seul tableau de bord. Connectez Google Sheets, Slack, Mailchimp, Notion, Zapier et des webhooks grâce aux ',
      { text: 'intégrations de Formester', path: '/integrations/' },
      ', plus HubSpot avec l’offre Personal, et Salesforce, les ',
      { text: 'envois partiels', path: '/features/partial-submissions/' },
      ', les certificats PDF personnalisés et l’API REST v2 avec l’offre Business. Le contenu de vos quiz n’est pas utilisé pour entraîner des modèles d’IA. Tous les détails figurent dans notre ',
      { text: 'présentation de la sécurité (en anglais)', path: '/security/' },
      ' et dans l’',
      { text: 'accord de traitement des données (en anglais)', path: '/dpa/' },
      '.',
    ],
    pills: [
      'Notation automatique',
      'Orientation selon le résultat',
      'Abandons par page',
      'Webhooks et MCP',
      'Hébergé sur AWS',
    ],
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [{ text: 'Partagez, traduisez et utilisez vos quiz hors ligne', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Limitez les réponses et fixez des dates',
    description_markdown: `Fixez une date de début, une date de clôture ou un nombre maximal d’envois pour que votre quiz se ferme à temps. Pratique pour les créneaux de cours, les campagnes réservées aux 100 premiers prospects et les sessions de formation. Les comptes à rebours sont disponibles à partir de l’offre Personal. [En savoir plus sur les limites du formulaire →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage('Component_937_1232837894.png', 'Les limites du formulaire dans Formester', 1364, 1042),
  },
  {
    id: 2,
    title: 'Un QR code pour chaque quiz',
    description_markdown: `Chaque quiz publié comprend un QR code à télécharger. Imprimez-le sur une fiche de cours, affichez-le sur une diapositive ou ajoutez-le en bas d’un e-mail pour que les participants le scannent et commencent sur leur téléphone. [En savoir plus sur le générateur de QR code →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'Le générateur de QR code de Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Traduisez vos quiz en 109 langues',
    description_markdown: `Générez un quiz en anglais et publiez des versions traduites dans 109 langues prises en charge avec l’offre Business, sans refaire la notation. Les scores, les profils et les analyses de toutes les langues sont réunis dans un seul tableau de bord. [En savoir plus sur les traductions multilingues →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Capture d’écran des traductions multilingues de Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Des quiz hors ligne pour les enseignants et les classes',
    description_markdown: `Utilisez Formester comme créateur de quiz hors ligne gratuit pour les enseignants, le travail de terrain ou les salles de formation au Wi-Fi peu fiable. Les réponses sont enregistrées sur l’appareil et se synchronisent automatiquement avec votre tableau de bord dès que la connexion revient. [En savoir plus sur les formulaires hors ligne →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Illustration de quiz hors ligne', 311, 250),
  },
]

const personasTitle = [
  { text: 'Qui utilise le ', highlight: false, color: '#475467' },
  { text: 'créateur de quiz IA', highlight: true, color: '#475467' },
  { text: ' de Formester', highlight: false, color: '#475467' },
]
const personas = [
  {
    id: 729,
    tag: 'Enseignants',
    tagColor: 'violet',
    title: 'Des quiz en classe et hors ligne à partir de vos notes de cours',
    body: 'Importez le PDF d’un chapitre ou collez le plan d’un cours pour préparer un quiz noté qui correspond à vos supports. Utilisez Formester comme créateur de quiz hors ligne gratuit pour les enseignants quand la connexion Wi-Fi de la classe se coupe, et activez les explications immédiates pour que les élèves voient pourquoi une réponse est juste.',
  },
  {
    id: 727,
    tag: 'Marketing',
    tagColor: 'blue',
    title: 'Quiz de génération de leads et de recommandation de produits',
    body: 'Créez des quiz à profils qui orientent les visiteurs vers des recommandations adaptées et captent des leads, avec des réponses illimitées gratuites. Appliquez votre charte graphique, synchronisez les leads avec HubSpot à partir de l’offre Personal ou connectez Salesforce avec l’offre Business, et suivez les abandons par page dans les analyses.',
  },
  {
    id: 728,
    tag: 'Équipes RH',
    tagColor: 'green',
    title: 'Onboarding et contrôles de conformité aux politiques internes',
    body: 'Transformez les livrets d’accueil et les PDF de sécurité en contrôles de connaissances notés. Suivez le taux de complétion, le temps passé par champ et le score de réussite de chaque nouvelle recrue, et ajoutez une logique conditionnelle avancée à partir de l’offre Personal pour renvoyer les salariés vers les supports à revoir quand ils se trompent à une question.',
  },
  {
    id: 730,
    tag: 'Coachs et formateurs',
    tagColor: 'amber',
    title: 'Diagnostics avant l’appel et points d’étape en formation',
    body: 'Réalisez des évaluations rapides avant un atelier ou une séance de coaching. La logique de profils associe les réponses à des pages de résultat personnalisées avec les prochaines étapes, et les intégrations envoient les réponses vers votre CRM ou votre tableur avant le début de la séance.',
  },
  {
    id: 731,
    tag: 'Étudiants et créateurs de cours',
    tagColor: 'rose',
    title: 'Tests d’entraînement et évaluations par module',
    body: 'Transformez des diapositives de cours, des fiches de révision ou des programmes en PDF en quiz d’entraînement avec des questions à choix multiples, à liste déroulante et à trous. Combinez notation et logique de profils dans un même quiz pour évaluer les connaissances et orienter chaque apprenant vers le module suivant.',
  },
]

const templatesTitle = [{ text: 'Modèles de quiz gratuits', highlight: false }]
const templatesButton = { link: lp('/templates/categories/quizzes/'), text: 'Plus de modèles' }
const templateCategories = [
  {
    id: 'education',
    label: 'Éducation et classe',
    slugs: ['general-knowledge-mcq-quiz-27608', 'vocabulary-quiz-27609', 'parts-of-speech-quiz-46205'],
  },
  {
    id: 'marketing',
    label: 'Marketing et génération de leads',
    slugs: ['product-recommendation-quiz', 'real-estate-lead-magnet-quiz-46232', 'b2b-product-finder-46217'],
  },
  {
    id: 'training-hr',
    label: 'Formation et RH',
    slugs: ['employee-training-quiz-assessing-key-skills-46228', 'leadership-style-quiz', 'company-value-quiz-2785'],
  },
  {
    id: 'trivia',
    label: 'Culture générale et jeux',
    slugs: ['funny-trivia-quiz-14818', 'word-quiz-27612', 'earth-day-knowledge-quiz-46184'],
  },
  {
    id: 'industry',
    label: 'Finance et secteurs d’activité',
    slugs: [
      'financial-wellness-quiz-46204',
      'real-estate-practice-quiz-46195',
      'sales-qualified-lead-score-calculator-46230',
    ],
  },
]

const testimonialsHeading = [{ text: 'Ce que disent nos clients', highlight: false }]
// Translated from the English reviews on pages/ai-quiz-maker.vue (same wording as the other French
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
  },
]

const faqTitle = [{ text: 'Questions fréquentes sur notre générateur de quiz IA', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Quel créateur de quiz IA choisir pour des formulaires à partager, la classe et la génération de leads ?',
    body: 'Formester est conçu pour les équipes et les enseignants qui veulent un créateur de quiz IA gratuit capable d’aller plus loin que des fiches de révision. Vous générez un quiz à partir d’un prompt, d’un PDF ou d’une image, vous personnalisez la notation automatique ou l’orientation selon le résultat, vous l’intégrez sur n’importe quel site et vous recevez des réponses illimitées avec l’offre Free.',
  },
  {
    header: 'En quoi Formester est-il différent de ChatGPT pour créer un quiz ?',
    body: 'ChatGPT rédige des questions en texte brut, qu’il faut encore copier dans un autre outil pour noter et partager le quiz. Formester transforme directement votre prompt ou votre PDF en quiz en ligne prêt à partager, avec notation automatique, correction en temps réel des réponses, QR codes, intégration aux sites web et tableau de bord des réponses.',
  },
  {
    header: 'Le créateur de quiz IA de Formester est-il gratuit, et quelles sont les limites ?',
    body: `Oui. L’offre Free (${free.price} par mois) comprend des quiz illimités, des réponses illimitées, 2 générations de quiz par IA par jour, des imports de PDF ou d’images pour l’IA jusqu’à 10 Mo, la notation automatique, la logique conditionnelle de base, les quiz à profils, les liens publics, les QR codes, l’intégration et l’export CSV. Personal (${personalMonthly.price} par mois, ou ${personalYearly.price} par mois en paiement annuel) supprime la marque Formester et ajoute les comptes à rebours, la logique conditionnelle avancée, la charte graphique et HubSpot. Business (${businessMonthly.price} par mois) ajoute les envois partiels, la traduction en 109 langues, Salesforce, les certificats PDF personnalisés et l’API REST v2. Tous les prix sont en dollars américains.`,
  },
  {
    header: 'Quels fichiers et types de questions le générateur de questions IA prend-il en charge ?',
    body: 'Vous pouvez saisir un sujet comme prompt, coller des questions existantes ou importer des PDF et des images (PNG, JPG, GIF ou WebP) jusqu’à 10 Mo avec Free ou 25 Mo avec Personal et Business. L’IA génère quatre types notés automatiquement : choix multiples, choix unique (y compris vrai ou faux), liste déroulante et choix d’image. Vous pouvez aussi ajouter des questions à trous, à réponse courte et à texte libre dans l’éditeur.',
  },
  {
    header: 'Puis-je modifier les questions, la notation et les explications de l’IA avant de partager ?',
    body: 'Oui. Chaque brouillon s’ouvre dans l’éditeur de quiz de Formester : vous modifiez la formulation, changez les bonnes réponses, ajoutez ou supprimez des questions, définissez des points pondérés ou des points négatifs et activez des indices ou des explications immédiates avant de publier.',
  },
  {
    header: 'Quelle est la différence entre un quiz noté et un quiz à profils ?',
    body: 'Un quiz noté attribue des points aux réponses et calcule un score total ou indique si le participant a réussi ou échoué, idéal pour les contrôles en classe et la formation des salariés. Un quiz à profils associe les réponses à des pages de résultat personnalisées, idéal pour les recommandations de produits et les quiz de génération de leads. Formester vous permet de combiner les deux dans le même quiz.',
  },
  {
    header: 'Les participants peuvent-ils répondre aux quiz sur mobile ou hors ligne ?',
    body: 'Oui. Chaque quiz s’adapte automatiquement aux téléphones, tablettes et ordinateurs. Le mode hors ligne enregistre les réponses sur l’appareil quand la connexion Wi-Fi se coupe et les synchronise avec votre tableau de bord dès que la connexion revient.',
  },
  {
    header:
      'Le contenu de mes quiz sert-il à entraîner des modèles d’IA, et comment les données sont-elles protégées ?',
    body: 'Non. Formester n’utilise pas vos PDF importés, vos prompts ni les réponses à vos quiz pour entraîner des modèles d’IA. Les données sont hébergées sur Amazon Web Services (AWS), chiffrées en transit et au repos, avec des sauvegardes automatiques et chiffrées de la base de données conservées 14 jours, et une suppression complète sur demande.',
  },
]

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'Générateur de formulaire IA',
    desc: 'Générez n’importe quel formulaire à partir d’un prompt, d’un PDF, d’une image ou d’une liste de questions collée.',
    path: '/ai-form-generator/',
  },
  {
    icon: IconCheckboxTick,
    name: 'Générateur de QCM et d’examens',
    desc: 'Créez des examens notés plus longs avec minuteur, seuil de réussite et sections structurées.',
    path: '/test-creator/',
  },
  {
    icon: IconCircleLines,
    name: 'Fonctionnalités de quiz (en anglais)',
    desc: 'Découvrez la notation automatique, l’orientation selon le résultat, les points négatifs et la correction en temps réel.',
    path: '/features/quiz-maker-features/',
  },
  {
    icon: IconChartLine,
    name: 'Générateur de sondages IA',
    desc: 'Créez des sondages NPS, CSAT et de feedback à partir d’une courte description.',
    path: '/ai-survey-generator/',
  },
]

const cta = {
  title: [{ text: 'Créez votre premier quiz gratuitement' }],
  // Without a link the button opens the French sign-up.
  buttons: [{ text: 'Commencer gratuitement' }],
}

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'créer un quiz, créer un quiz en ligne, créer un quiz avec ia, générateur de quiz, générateur de quiz ia, quiz en ligne gratuit, qcm en ligne',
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
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle.map((segment) => segment.text).join(' '),
      description: DESCRIPTION,
      inLanguage: 'fr',
      dateModified: '2026-12-22',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Créer un quiz avec l’IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Créateur de quiz IA de Formester',
      inLanguage: 'fr',
      description: DESCRIPTION,
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/fr/tarifs/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        }),
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      inLanguage: 'fr',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
