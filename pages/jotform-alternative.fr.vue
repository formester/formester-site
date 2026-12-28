<template>
  <div>
    <JotformAlternativeHero v-bind="hero" />
    <JotformAlternativeTrustBar v-bind="trustBar" />
    <JotformAlternativeComparisonTable v-bind="comparison" />
    <JotformAlternativeReasons v-bind="reasons" />
    <JotformAlternativePickGuide v-bind="pickGuide" />
    <JotformAlternativeMoveSteps v-bind="moveSteps" />
    <TestimonialsV2
      version="home"
      :heading="testimonialsHeading"
      note="Les témoignages ont été traduits de l’anglais."
      :testimonials="testimonials"
    />
    <IntegrationsShowcase v-bind="integrations" />
    <JotformAlternativeClosingBanner v-bind="closingBanner" />
    <FaqSection v-bind="faq" />
    <JotformAlternativeOtherAlternatives v-bind="otherAlternatives" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import IconCalendar from '@/components/icons/IconCalendar.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import IconWifiOff from '@/components/icons/IconWifiOff.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

// The compare section on this page replaces the shared MoreComparisons strip.
definePageMeta({ hideMoreComparisons: true })

const PAGE_URL = 'https://formester.com/fr/alternative-jotform/'
const PRICING_URL = 'https://formester.com/fr/tarifs/'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const JOTFORM_IMPORT_URL = 'https://app.formester.com/forms/create/import/jotform'
const PAGE_TITLE = 'Alternative Jotform gratuite : formulaires et réponses illimités'
const PAGE_HEADING = [
  { text: 'Une alternative Jotform gratuite ' },
  { text: 'sans limite de réponses', highlight: true },
]
const PAGE_DESCRIPTION =
  'Formester, alternative gratuite à Jotform : formulaires et réponses illimités, paiements dans l’offre Free. Comparez les prix et importez vos formulaires.'
const SOCIAL_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const lp = useLocalePath()

const hero = {
  eyebrow: 'Formester vs Jotform',
  heading: PAGE_HEADING,
  subheading:
    'L’offre Free de Formester donne des formulaires illimités, des réponses illimitées et l’encaissement de paiements. L’offre gratuite de Jotform s’arrête à 5 formulaires et 100 envois par mois.',
  primaryCta: { text: 'Essayer Formester gratuitement', href: SIGN_UP_URL },
  secondaryCta: { text: 'Voir les tarifs', href: lp('/pricing/') },
  notes: ['Gratuit pour toujours', 'Sans carte bancaire'],
}

const trustBar = {
  line: `Plus de ${TEAM_COUNT} équipes font confiance à Formester`,
  seals: [
    {
      name: 'G2',
      rating: '4,8',
      href: 'https://www.g2.com/products/formester/reviews',
      label: 'Formester sur G2 : 4,8 étoiles',
    },
    {
      name: 'Capterra',
      rating: '5,0',
      href: 'https://www.capterra.com/p/166904/Formester/',
      label: 'Formester sur Capterra : 5,0 étoiles',
    },
    {
      name: 'Trustpilot',
      rating: '4,7',
      href: 'https://www.trustpilot.com/review/formester.com',
      label: 'Formester sur Trustpilot : 4,7 étoiles',
    },
    {
      name: 'Product Hunt',
      href: 'https://www.producthunt.com/products/formester',
      label: 'Formester sur Product Hunt',
    },
  ],
}

const comparison = {
  heading: 'Formester vs Jotform : tarifs et fonctionnalités',
  intro:
    'Tous les prix sont en dollars américains (USD), par mois, avec facturation annuelle. Une coche indique où Formester offre plus ou coûte moins cher.',
  betterLabel: 'Meilleur ici :',
  columns: {
    feature: 'Ce que vous obtenez',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Jotform', logo: '/img/compare-logos/jotform.png' },
  },
  groups: [
    {
      title: 'Prix et limites',
      rows: [
        {
          label: 'Prix mensuel',
          ours: 'Free 0 $, Personal 12 $, Business 45 $',
          theirs: 'Free 0 $, Bronze 34 $, Silver 39 $, Gold 99 $',
          oursIsBetter: true,
        },
        {
          label: 'Formulaires',
          ours: 'Illimités dans toutes les offres',
          theirs: '5 avec Free, 25 avec Bronze, 50 avec Silver, 100 avec Gold',
          oursIsBetter: true,
        },
        {
          label: 'Réponses par mois',
          ours: 'Illimitées dans toutes les offres',
          theirs: '100 avec Free, 1 000 avec Bronze, 2 500 avec Silver, 10 000 avec Gold',
          oursIsBetter: true,
        },
        {
          label: 'Stockage de fichiers',
          ours: '100 Mo avec Free, 1 Go avec Personal, 50 Go avec Business',
          theirs: '100 Mo avec Free, 1 Go avec Bronze, 10 Go avec Silver, 100 Go avec Gold',
        },
        {
          label: 'Membres d’équipe',
          ours: 'Uniquement avec Business, jusqu’à 25',
          theirs: '1 utilisateur dans toutes les offres inférieures à Enterprise',
          oursIsBetter: true,
        },
        {
          label: 'Retrait de la marque',
          ours: 'Dès Personal, 12 $',
          theirs: 'Dès Bronze, 34 $',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Paiements',
      rows: [
        {
          label: 'Paiements par mois',
          ours: [
            'Illimités dans toutes les offres, avec ',
            { text: 'Stripe, PayPal et Authorize.Net', href: lp('/features/online-payments/') },
          ],
          theirs: '10 avec Free, 100 avec Bronze, 250 avec Silver, 1 000 avec Gold',
          oursIsBetter: true,
        },
        {
          label: 'Passerelles de paiement',
          ours: '3',
          theirs: '30 ou plus',
        },
        {
          label: 'Frais de paiement',
          ours: 'Aucune commission. Votre passerelle applique ses propres frais',
          theirs: 'Aucuns frais de transaction supplémentaires. Votre passerelle applique ses propres frais',
        },
      ],
    },
    {
      title: 'Fonctionnalités des formulaires',
      rows: [
        {
          label: 'Logique conditionnelle',
          ours: [
            { text: 'Logique conditionnelle', href: lp('/features/conditional-logic/') },
            ' pour afficher ou masquer des questions avec Free. Règles ET/OU et sauts de page dès Personal',
          ],
          theirs: 'Toutes les offres, y compris Free',
        },
        {
          label: 'Signatures',
          ours: [
            { text: 'Champ de signature électronique', href: lp('/features/electronic-signature/') },
            ' dans toutes les offres, y compris Free',
          ],
          theirs: 'Champ de signature, plus Jotform Sign (10 documents signés par mois avec Free)',
        },
        {
          label: 'Formulaires hors ligne',
          ours: 'Toutes les offres, dans le navigateur ou installés comme application',
          theirs: 'Via l’application mobile Jotform',
        },
        {
          label: 'Langues',
          ours: [
            {
              text: 'Traductions de formulaires (en anglais)',
              href: lp('/features/multi-language-form-translations/'),
            },
            ' avec Business, et traduction par IA dans plus de 180 langues',
          ],
          theirs: 'Formulaires multilingues',
        },
        {
          label: 'Générateur de formulaire IA',
          ours: [
            { text: 'Générateur de formulaire IA', href: lp('/ai-form-generator/') },
            ' à partir d’un prompt ou d’un PDF dans toutes les offres, 2 par jour avec Free',
          ],
          theirs: 'Oui, y compris avec Free',
        },
        {
          label: 'Domaine personnalisé',
          ours: [
            { text: 'Votre propre domaine (en anglais)', href: lp('/features/custom-subdomains-for-form-url/') },
            ' avec Business, 45 $',
          ],
          theirs: 'Enterprise uniquement, sur devis',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Intégrations et données',
      rows: [
        {
          label: 'Intégrations',
          ours: [
            'Free : Slack, ',
            { text: 'Notion (en anglais)', href: lp('/integrations/notion/') },
            ', Zapier, Mailchimp et 1 feuille Google Sheets. Personal ajoute HubSpot et Business ajoute Salesforce. ',
            { text: 'Voir toutes les intégrations', href: lp('/integrations/') },
          ],
          theirs: 'Plus de 200 intégrations',
        },
        {
          label: 'Google Analytics (GA4) et Tag Manager',
          ours: [
            { text: 'Google Analytics 4 (en anglais)', href: lp('/integrations/google-analytics/') },
            ' et ',
            { text: 'Google Tag Manager (en anglais)', href: lp('/integrations/google-tag-manager/') },
            ' dès Personal',
          ],
          theirs: 'Intégration GA4. Pour Tag Manager, vous intégrez le formulaire sur votre propre site',
        },
        {
          label: 'API et serveur MCP pour les outils d’IA',
          ours: [
            { text: 'Serveur MCP (en anglais)', href: 'https://docs.formester.com/formester-mcp-server.html' },
            ' dans toutes les offres, pour Claude, ChatGPT et d’autres. API REST avec Business',
          ],
          theirs: 'Serveur MCP et API dans toutes les offres',
        },
        {
          label: 'HIPAA',
          ours: 'Enterprise, avec un Business Associate Agreement (BAA) signé',
          theirs: 'Gold et Enterprise',
        },
      ],
    },
  ],
  notes: [
    'En paiement mensuel, Formester coûte 13 $ pour Personal et 49 $ pour Business. Jotform coûte 39 $ pour Bronze, 49 $ pour Silver et 129 $ pour Gold. Formester et Jotform proposent tous deux une offre Enterprise à tarif sur mesure.',
  ],
}

const reasons = {
  heading: 'Pourquoi chercher une alternative à Jotform ?',
  intro:
    'Jotform limite les formulaires, les envois et les utilisateurs dans chaque offre. Pour relever une limite, il faut payer l’offre supérieure.',
  items: [
    {
      icon: IconGridFour,
      title: 'L’offre gratuite de Jotform est limitée',
      text: 'Jotform Free s’arrête à 5 formulaires, 100 envois par mois et 10 paiements par mois. Les envois stockés sont plafonnés à 500 au total, anciens compris.',
    },
    {
      icon: IconDollar,
      title: 'L’offre payante la moins chère de Jotform coûte plus cher que celle de Formester',
      text: 'Jotform Bronze coûte 34 $ par mois en facturation annuelle, ou 39 $ en paiement mensuel. Formester Personal coûte 12 $ par mois en facturation annuelle, avec des réponses illimitées.',
    },
    {
      icon: IconChartColumns,
      title: 'Les offres payantes de Jotform comptent toujours les envois',
      text: 'Jotform Bronze autorise 1 000 envois par mois, Silver 2 500 et Gold 10 000. Un formulaire qui marche bien peut vous obliger à changer d’offre.',
    },
    {
      icon: IconUsers,
      title: 'Les équipes Jotform ont besoin d’Enterprise',
      text: 'Jotform Bronze, Silver et Gold incluent chacune un seul utilisateur. Pour ajouter un collègue, il faut passer à Jotform Enterprise, sur devis.',
    },
  ],
  footer: [
    'Pour mieux connaître Jotform, lisez notre ',
    { text: 'avis sur Jotform (en anglais)', href: lp('/blog/jotform-review/') },
    '.',
  ],
}

const pickGuide = {
  heading: 'Formester ou Jotform : lequel choisir ?',
  intro:
    'Formester est l’alternative à Jotform à choisir si vous ne voulez aucun plafond de formulaires ni de réponses. Jotform convient mieux s’il vous faut la logique avancée gratuite, un circuit de signature ou une très grande bibliothèque de modèles.',
  cards: [
    {
      icon: IconRowsStack,
      title: 'Beaucoup de formulaires ou de réponses',
      paragraphs: [
        'Choisissez Formester si vous manquez sans cesse de formulaires ou d’envois mensuels. Avec l’offre Free de Formester, vous pouvez publier un formulaire de contact, une candidature et une feuille d’inscription, sans plafond de réponses sur aucun formulaire.',
        'Formester limite en revanche le stockage de fichiers : 100 Mo avec Free, 1 Go avec Personal et 50 Go avec Business.',
      ],
    },
    {
      icon: IconCalendar,
      title: 'Inscription à un événement avec paiement',
      paragraphs: [
        'Formester encaisse les paiements d’inscription à un événement dans toutes les offres, sans commission. Ajoutez un champ de paiement au formulaire et connectez Stripe, PayPal ou Authorize.Net.',
        [
          'Partez du ',
          {
            text: 'modèle de formulaire d’inscription à un événement (en anglais)',
            href: 'https://formester.com/templates/event-registration-form-1827/',
          },
          ', ou comparez les outils dans notre ',
          {
            text: 'guide des meilleurs logiciels d’inscription (en anglais)',
            href: lp('/blog/best-registration-software/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconWifiOff,
      title: 'Collecte de données hors ligne sur le terrain',
      paragraphs: [
        [
          'Formester propose des ',
          { text: 'formulaires hors ligne', href: lp('/features/offline-forms/') },
          ' dans toutes les offres. Ouvrez le formulaire une fois avec une connexion, ou installez-le comme application, puis recueillez des réponses sans réseau. Formester enregistre les réponses sur l’appareil et les envoie quand l’appareil se reconnecte.',
        ],
        [
          'Jotform fonctionne aussi hors ligne via son application mobile. Nous comparons d’autres outils dans le ',
          {
            text: 'guide des meilleurs créateurs de formulaires hors ligne (en anglais)',
            href: lp('/blog/best-offline-form-builders/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconHeart,
      title: 'Formulaires qui recueillent des données de santé',
      paragraphs: [
        'Formester signe un Business Associate Agreement (BAA) HIPAA avec l’offre Enterprise uniquement, et Enterprise est à tarif sur mesure. Jotform propose HIPAA avec Gold et Enterprise. Choisissez Jotform Gold, à 99 $ par mois en facturation annuelle, si vous voulez un prix affiché.',
        [
          'Découvrez le ',
          {
            text: 'créateur de formulaires HIPAA de Formester (en anglais)',
            href: lp('/hipaa-compliant-form-builder/'),
          },
          ' et ',
          { text: 'quelles offres Jotform incluent HIPAA (en anglais)', href: lp('/blog/is-jotform-hipaa-compliant/') },
          '.',
        ],
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Équipes qui partagent des formulaires',
      paragraphs: [
        'Formester Business inclut 25 membres d’équipe, des espaces de travail, la collaboration en temps réel et des autorisations qui définissent qui peut modifier ou consulter. Business coûte 45 $ par mois en facturation annuelle.',
        'Les offres Bronze, Silver et Gold de Jotform incluent chacune un seul utilisateur. Une équipe a donc besoin de Jotform Enterprise, sur devis.',
      ],
    },
    {
      icon: IconPen,
      title: 'Formulaires à votre image',
      paragraphs: [
        'Vous pouvez ajouter votre logo avec toutes les offres Formester. Personal, à 12 $ par mois en facturation annuelle, retire la marque Formester et ajoute un kit de marque pour les polices et les couleurs. Business, à 45 $, ajoute votre propre domaine et une URL de formulaire personnalisée.',
        'Jotform affiche sa marque avec l’offre gratuite. Vous pouvez retirer la marque Jotform à partir de Bronze, à 34 $ par mois en facturation annuelle.',
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Quand rester chez Jotform',
    reasons: [
      'Vous avez besoin de la logique avancée dans une offre gratuite. L’offre Free de Formester peut afficher ou masquer des questions, mais les règles ET/OU et les sauts de page commencent avec Personal, à 12 $ par mois en facturation annuelle.',
      'Vous avez besoin d’un circuit de signature. Jotform Sign ajoute des pistes d’audit, la signature dans un ordre défini et des modèles de documents. Formester vous donne un champ de signature dans un formulaire.',
      'Vous voulez partir d’une très grande bibliothèque de modèles. Jotform compte plus de 20 000 modèles.',
      'Vous avez besoin d’un prestataire de paiement autre que Stripe, PayPal ou Authorize.Net. Jotform en prend en charge 30 ou plus.',
    ],
  },
}

const moveSteps = {
  badge: 'Migration',
  heading: 'Comment migrer de Jotform vers Formester',
  intro:
    'Formester intègre un outil d’import Jotform, vous n’avez donc pas à recréer chaque formulaire à la main. L’outil copie un formulaire à la fois et ne prend pas en charge les comptes Jotform Enterprise.',
  buttons: [{ id: 'start', text: 'Essayer Formester gratuitement', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Récupérez votre clé API Jotform',
      description: [
        'Pour lire vos formulaires, Formester a besoin de votre clé API Jotform, un code privé propre à votre compte. Copiez la clé depuis la ',
        { text: 'page API de votre compte Jotform', href: 'https://www.jotform.com/myaccount/api' },
        '. Formester ne conserve jamais la clé.',
      ],
      visual: { fields: [{ label: 'JotForm API Key', value: '••••••••••••4f2a', action: 'Copier' }] },
    },
    {
      title: 'Importez votre formulaire Jotform',
      description: [
        'Dans Formester, cliquez sur ',
        { strong: 'Create New Form' },
        ', puis sur ',
        { strong: 'Import Form' },
        ' et sur ',
        { strong: 'Import from JotForm' },
        ', ou allez directement sur la ',
        { text: 'page d’import Jotform', href: JOTFORM_IMPORT_URL, newTab: true },
        '. Collez votre clé API Jotform, choisissez un formulaire et cliquez sur ',
        { strong: 'Generate Form' },
        '.',
      ],
      visual: {
        fields: [
          { label: 'JotForm Account Region', value: 'Standard (jotform.com)', select: true },
          { label: 'Select a Form', value: 'Inscription à un événement', select: true },
        ],
        button: 'Generate Form',
      },
    },
    {
      title: 'Ajoutez ce que l’import Jotform laisse de côté',
      description:
        'Formester importe les questions, les pages, le style et les règles de logique qu’il sait reproduire. Ajoutez à la main les champs de paiement et les widgets manquants, puis vérifiez les formules, les clés reCAPTCHA et les champs de rendez-vous. Les règles ET/OU et les sauts de page demandent Formester Personal, à 12 $ par mois en facturation annuelle.',
      visual: {
        items: [
          { text: 'Questions et pages', status: 'Importé', done: true },
          { text: 'Couleurs et polices', status: 'Importé', done: true },
          { text: 'Champ de paiement', status: 'À rajouter', done: false },
        ],
      },
    },
    {
      title: 'Passez votre site au formulaire Formester',
      description:
        'Formester n’importe pas les envois Jotform. Téléchargez donc vos envois depuis Jotform au format CSV ou Excel. Remplacez ensuite le code d’intégration Jotform de votre site par celui de Formester. Envoyez une réponse test avant de désactiver le formulaire Jotform.',
      visual: {
        items: [
          { text: 'Anciennes réponses enregistrées en CSV', status: 'Fait', done: true },
          { text: 'Nouveau code d’intégration sur votre site', status: 'Fait', done: true },
          { text: 'Réponse test reçue', status: 'Fait', done: true },
        ],
      },
    },
  ],
}

const otherAlternatives = {
  heading: 'Comparer les meilleures alternatives à Jotform',
  intro: [
    'D’autres alternatives à Jotform sont aussi gratuites au départ. Consultez notre liste des ',
    { text: 'meilleures alternatives à Jotform (en anglais)', href: lp('/blog/best-jotform-alternatives/') },
    ', ou comparez Jotform à un concurrent ci-dessous.',
  ],
  cta: 'Comparer',
  allLink: { text: 'Voir tous les comparatifs (en anglais)', href: lp('/vs/') },
  tiles: [
    {
      href: lp('/blog/google-forms-vs-jotform-the-comparison-everyone-asked-for/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/google-forms.png'],
      title: 'Jotform vs Google Forms',
      text: 'Google Forms convient à ceux qui veulent un outil de formulaires simple et gratuit dans Google Workspace (en anglais).',
    },
    {
      href: lp('/jotform-vs-typeform/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/typeform.png'],
      title: 'Jotform vs Typeform',
      text: 'Typeform convient à ceux qui veulent des formulaires avec une question par écran (en anglais).',
    },
    {
      href: lp('/blog/jotform-vs-surveymonkey-forms-surveys-or-both/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/surveymonkey.png'],
      title: 'Jotform vs SurveyMonkey',
      text: 'SurveyMonkey convient à ceux qui envoient surtout des sondages et des demandes d’avis (en anglais).',
    },
    {
      href: lp('/jotform-vs-formstack/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/formstack.png'],
      title: 'Jotform vs Formstack',
      text: 'Comparez Jotform et Formstack sur les tarifs, HIPAA et les intégrations pour les grandes équipes (en anglais).',
    },
  ],
}

const testimonialsHeading = [
  {
    id: 5724,
    text: 'Témoignages d’utilisateurs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de prospects avant celui-ci, et franchement c’est le seul que je n’ai pas fini par détester. L’IA a fait presque tout le travail et la personnalisation fonctionne vraiment.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo d’Orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et elle a été livrée en quelques heures. Un support formidable, nettement meilleur que celui de Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester est assez simple pour les non-développeurs et assez complet pour les développeurs. Pouvoir choisir entre simplicité et complexité est, à mon avis, l’une des forces de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore ce logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform de mes sites et de ceux de mon mari par des formulaires Formester.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très conviviaux et fonctionnent sur mobile comme sur ordinateur. Il permet aussi de créer nos propres thèmes personnalisés. L’import de fichiers est également possible dans les sondages. J’aime la simplicité avec laquelle je peux créer des formulaires en quelques minutes sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]

const integrations = {
  heading: 'Envoyez vos données Formester vers vos outils',
  description: 'Connectez vos formulaires Formester à plus de 1 000 applications',
}

const closingBanner = {
  heading: 'Essayez Formester avant de renouveler Jotform',
  text: 'Importez un de vos formulaires Jotform et envoyez une réponse test. L’inscription à Formester se fait sans carte bancaire.',
  cta: { text: 'Essayer Formester gratuitement', href: SIGN_UP_URL },
}

const faqs = [
  {
    header: 'Existe-t-il une alternative gratuite à Jotform ?',
    body: 'Oui. Formester est une alternative gratuite à Jotform avec des formulaires et des réponses illimités, l’encaissement de paiements, un champ de signature et des formulaires hors ligne. La logique de base pour afficher ou masquer des questions est aussi gratuite. La logique avancée et le retrait de la marque Formester commencent avec l’offre Personal, à 12 $ par mois en facturation annuelle.',
  },
  {
    header: 'Quel est le meilleur créateur de formulaires gratuit ?',
    body: 'Formester est un très bon premier choix si vous voulez des formulaires illimités, des réponses illimitées et l’encaissement de paiements dans une offre gratuite. Tally mérite un coup d’œil s’il vous faut aussi la logique ET/OU gratuitement.',
  },
  {
    header: 'Quels sont les inconvénients de Jotform ?',
    body: 'Les principaux inconvénients de Jotform sont les limites de ses offres. Jotform Free s’arrête à 5 formulaires et 100 envois par mois, et affiche la marque Jotform sur vos formulaires. Les offres payantes plafonnent aussi les envois : 1 000 par mois avec Bronze, 2 500 avec Silver et 10 000 avec Gold. Bronze, Silver et Gold incluent chacune un seul utilisateur, les équipes ont donc besoin d’Enterprise.',
  },
  {
    header: 'Existe-t-il une version gratuite de Jotform ?',
    body: 'Oui. Jotform propose une offre gratuite avec 5 formulaires, 100 envois par mois, 100 Mo de stockage et 10 paiements par mois.',
  },
  {
    header: 'Google Forms ou Jotform : lequel est le meilleur ?',
    body: 'Google Forms est meilleur pour un sondage simple et gratuit qui envoie les réponses vers Google Sheets. Jotform est meilleur quand le formulaire doit encaisser des paiements ou recueillir des signatures.',
  },
  {
    header: 'SurveyMonkey ou Jotform : lequel est le meilleur ?',
    body: 'SurveyMonkey est meilleur pour les études, car il est conçu pour les sondages et l’analyse des résultats. Jotform est meilleur pour recueillir des commandes, des inscriptions, des paiements et des signatures. Formester gère aussi les paiements et les inscriptions.',
  },
  {
    header: 'Puis-je encaisser des paiements avec l’offre Free de Formester ?',
    body: 'Oui. L’offre Free de Formester accepte les paiements via Stripe, PayPal et Authorize.Net. Ajoutez un champ de paiement, connectez votre passerelle et publiez le formulaire. Formester ne prend aucune commission, et votre passerelle de paiement applique ses frais habituels. L’offre gratuite de Jotform autorise 10 paiements par mois.',
  },
  {
    header: 'Quel est le niveau de sécurité de Formester ?',
    body: 'Formester chiffre vos données pendant leur transmission (TLS) et pendant leur stockage. Les paiements effectués via Stripe sont protégés par un chiffrement AES-256. Une entreprise externe réalise aussi chaque année un test d’intrusion, en essayant de s’introduire pour trouver les points faibles. Le Data Processing Addendum (DPA) de Formester couvre le RGPD, le UK GDPR et le CCPA, et précise que les données clients ne sont pas utilisées pour la publicité, l’analyse ou l’entraînement d’IA. Formester ne détient pas de certification SOC 2 ni ISO 27001. Pour les données de santé, Formester signe un Business Associate Agreement (BAA) HIPAA avec Enterprise, tandis que Jotform propose HIPAA avec Gold et Enterprise.',
  },
  {
    header: 'Quel support Formester propose-t-il ?',
    body: 'Formester propose un support par e-mail et par chat dans toutes les offres, y compris Free. La plupart des réponses arrivent en moins de 10 minutes pendant les heures ouvrées. Business et Enterprise ajoutent une aide personnalisée à la création de formulaires, et Enterprise ajoute une réponse prioritaire et un responsable de compte attitré.',
  },
]

const faq = {
  title: 'Questions sur Jotform et Formester',
  descriptionFallback: false,
  faqList: faqs,
  ctaButton: { text: 'Lire notre présentation de la sécurité (en anglais)', link: lp('/security/') },
}

useLocalizedHead()

useHead({
  title: PAGE_TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-22T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternative jotform',
        'alternative à jotform',
        'alternative gratuite à jotform',
        'alternatives à jotform',
        'créateur de formulaire en ligne',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        '@type': 'WebPage',
        inLanguage: 'fr',
        headline: PAGE_HEADING.map((part) => part.text).join(''),
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        dateModified: '2026-12-22',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/fr/',
            name: 'Accueil',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: PAGE_URL,
            name: 'Alternative Jotform',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'fr',
        offers: [
          {
            url: PRICING_URL,
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: PRICING_URL,
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: PRICING_URL,
            name: 'Business',
            '@type': 'Offer',
            price: '45',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Créateur de formulaires avec formulaires et réponses illimités dans l’offre Free, encaissement de paiements et formulaires hors ligne.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'fr',
        mainEntity: faqs.map((item) => ({
          name: item.header,
          '@type': 'Question',
          acceptedAnswer: { text: item.body, '@type': 'Answer' },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>
