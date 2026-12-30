<template>
  <div>
    <IntegrationsDirectory
      eyebrow="Intégrations"
      description="Grâce aux intégrations, chaque envoi peut mettre à jour une feuille de calcul, alerter votre équipe, créer un lead ou encaisser un paiement, automatiquement. Sans code, prêt en quelques minutes."
      searchPlaceholder="Rechercher : Sheets, Slack, Stripe…"
      directoryEyebrow="Parcourir"
      directoryDescription="Cherchez par nom ou parcourez toute la liste : chaque intégration native se connecte en quelques minutes, sans code."
      metaText="35 intégrations natives · plus de 8 000 autres via Zapier · Configuration sans code"
      showMarquee
      wedgeTitle="Votre outil n’y est pas ?"
      wedgeBody="Zapier, n8n et les webhooks connectent Formester à plus de 8 000 applis. Vous préférez une intégration native ? Dites-le-nous : vos demandes orientent notre feuille de route."
      :title="c0_title"
      :buttons="c0_buttons"
      :integrations="c0_integrations"
      :directoryTitle="c0_directoryTitle"
      :wedgeButtons="c0_wedgeButtons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comment ça marche"
      description="Toutes les intégrations formulaire se trouvent dans l’onglet Automatiser de votre formulaire et se configurent de la même façon."
      columns="3"
      :title="c1_title"
      :cards="c1_cards"
      class="page-component-item"
    />

    <FaqSection centered :title="c2_title" :faqList="c2_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour toujours · sans carte bancaire"
      heading="Ne transférez plus vos données de formulaire à la main"
      description="Créez un formulaire, connectez vos outils et laissez chaque envoi arriver tout seul au bon endroit."
      :buttons="c3_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsDirectory from '@/components/integrations/IntegrationsDirectory.vue'

const lp = useLocalePath()

const c0_title = [
  {
    id: 5266,
    text: 'Connectez vos formulaires aux ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5271,
    text: 'outils',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5267,
    text: ' que vous utilisez déjà',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1858,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1859,
    link: '#integrations-grid',
    text: 'Parcourir les intégrations',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_integrations = [
  {
    id: 29,
    name: 'Google Sheets',
    description: 'Synchronisez chaque envoi de formulaire avec Google Sheets en temps réel.',
    link: lp('/integrations/google-sheets/'),
    category: 'Tableurs et données',
    badge: 'Populaire',
    iconUrl: null,
  },
  {
    id: 30,
    name: 'Google Drive',
    description: 'Enregistrez les fichiers et PDF de vos envois directement dans le dossier Drive de votre choix.',
    link: lp('/integrations/google-drive/'),
    category: 'Tableurs et données',
    badge: null,
    iconUrl: null,
  },
  {
    id: 32,
    name: 'Notion',
    description: 'Synchronisez automatiquement les envois avec une base de données Notion.',
    link: lp('/integrations/notion/'),
    category: 'Tableurs et données',
    badge: null,
    iconUrl: null,
  },
  {
    id: 33,
    name: 'Monday.com',
    description: 'Envoyez automatiquement les réponses vers vos tableaux Monday.com.',
    link: lp('/integrations/monday/'),
    category: 'Gestion du travail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 102,
    name: 'Asana',
    description: 'Créez automatiquement des tâches Asana à partir des envois de formulaires.',
    link: lp('/integrations/asana/'),
    category: 'Gestion du travail',
    badge: 'Nouveau',
    iconUrl: null,
  },
  {
    id: 35,
    name: 'Slack',
    description: 'Recevez une notification Slack instantanée à chaque nouvel envoi.',
    link: lp('/integrations/slack/'),
    category: 'Communication et e-mail',
    badge: 'Populaire',
    iconUrl: null,
  },
  {
    id: 34,
    name: 'Gmail',
    description: 'Envoyez des e-mails Gmail depuis vos formulaires avec votre propre adresse.',
    link: lp('/integrations/gmail/'),
    category: 'Communication et e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 31,
    name: 'Outlook',
    description: 'Envoyez des e-mails Outlook depuis vos formulaires avec votre propre SMTP.',
    link: lp('/integrations/outlook/'),
    category: 'Communication et e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 36,
    name: 'Sendgrid',
    description: 'Envoyez des e-mails à votre image depuis vos formulaires avec votre compte Sendgrid.',
    link: '/features/smtp-integration/#sendgrid',
    category: 'Communication et e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 37,
    name: 'Mailgun',
    description: 'Envoyez des e-mails de formulaire personnalisés avec Mailgun.',
    link: '/features/smtp-integration/#mailgun',
    category: 'Communication et e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 60,
    name: 'Mailchimp',
    description: 'Ajoutez ou mettez à jour les contacts de votre audience Mailchimp à chaque envoi.',
    link: lp('/integrations/mailchimp/'),
    category: 'Communication et e-mail',
    badge: 'Nouveau',
    iconUrl: null,
  },
  {
    id: 38,
    name: 'Amazon SES',
    description: 'Envoyez des e-mails de formulaire fiables, à grande échelle, avec Amazon SES.',
    link: '/features/smtp-integration/#amazon-ses',
    category: 'Communication et e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 46,
    name: 'HubSpot CRM',
    description: 'Envoyez instantanément vos nouveaux leads vers HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
    category: 'CRM et ventes',
    badge: null,
    iconUrl: null,
  },
  {
    id: 103,
    name: 'Pipedrive',
    description: 'Envoyez les réponses vers Pipedrive sous forme de personnes et d’affaires liées.',
    link: lp('/integrations/pipedrive/'),
    category: 'CRM et ventes',
    badge: 'Nouveau',
    iconUrl: null,
  },
  {
    id: 39,
    name: 'GoHighLevel',
    description: 'Synchronisez automatiquement les envois avec votre CRM GoHighLevel.',
    link: lp('/integrations/gohighlevel/'),
    category: 'CRM et ventes',
    badge: null,
    iconUrl: null,
  },
  {
    id: 57,
    name: 'Salesforce',
    description: 'Envoyez vos nouveaux leads directement dans Salesforce, associés à l’objet de votre choix.',
    link: lp('/integrations/salesforce/'),
    category: 'CRM et ventes',
    badge: null,
    iconUrl: null,
  },
  {
    id: 40,
    name: 'Automotive CRM (ADF/XML)',
    description:
      'Envoyez les réponses sous forme de leads ADF/XML vers VinSolutions, DealerSocket, ELEAD, ProMax et d’autres.',
    link: lp('/integrations/automotive-crm/'),
    category: 'CRM et ventes',
    badge: null,
    iconUrl: null,
  },
  {
    id: 41,
    name: 'Stripe',
    description: 'Encaissez gratuitement des paiements Stripe sécurisés, directement dans vos formulaires.',
    link: lp('/integrations/stripe/'),
    category: 'Paiements',
    badge: 'Populaire',
    iconUrl: null,
  },
  {
    id: 42,
    name: 'PayPal',
    description: 'Acceptez facilement les paiements PayPal de vos répondants, directement dans vos formulaires.',
    link: lp('/integrations/paypal/'),
    category: 'Paiements',
    badge: null,
    iconUrl: null,
  },
  {
    id: 43,
    name: 'Authorize.net',
    description: 'Acceptez les paiements par carte via la page de paiement hébergée d’Authorize.net.',
    link: lp('/integrations/authorize-net/'),
    category: 'Paiements',
    badge: null,
    iconUrl: null,
  },
  {
    id: 44,
    name: 'Google Analytics',
    description: 'Suivez les événements de vos formulaires et le comportement des utilisateurs en temps réel.',
    link: lp('/integrations/google-analytics/'),
    category: 'Statistiques et suivi',
    badge: null,
    iconUrl: null,
  },
  {
    id: 45,
    name: 'Google Tag Manager',
    description: 'Ajoutez des balises GTM à vos formulaires et connectez plus de 100 outils d’analyse.',
    link: lp('/integrations/google-tag-manager/'),
    category: 'Statistiques et suivi',
    badge: null,
    iconUrl: null,
  },
  {
    id: 47,
    name: 'Facebook Pixel',
    description: 'Suivez les vues et les actions sur vos formulaires avec l’intégration Meta Pixel.',
    link: lp('/integrations/facebook-pixel/'),
    category: 'Statistiques et suivi',
    badge: null,
    iconUrl: null,
  },
  {
    id: 48,
    name: 'Zapier',
    description: 'Connectez vos formulaires à des milliers d’applis avec Zapier',
    link: lp('/integrations/zapier/'),
    category: 'Automatisation et développeurs',
    badge: 'Populaire',
    iconUrl: null,
  },
  {
    id: 49,
    name: 'Webhook',
    description: 'Envoyez instantanément les données de vos formulaires vers n’importe quel outil avec les webhooks.',
    link: lp('/integrations/webhook/'),
    category: 'Automatisation et développeurs',
    badge: null,
    iconUrl: null,
  },
  {
    id: 51,
    name: 'n8n',
    description: 'Choisissez en toute liberté comment les données de vos formulaires circulent entre vos applis.',
    link: lp('/integrations/n8n/'),
    category: 'Automatisation et développeurs',
    badge: 'Nouveau',
    iconUrl: null,
  },
  {
    id: 50,
    name: 'Ottokit (Formerly SureTriggers)',
    description: 'Automatisez les workflows de vos formulaires avec Ottokit.',
    link: lp('/integrations/ottokit/'),
    category: 'Automatisation et développeurs',
    badge: null,
    iconUrl: null,
  },
  {
    id: 52,
    name: 'Pabbly Connect',
    description: 'Automatisez vos tâches et transférez les données de vos formulaires sans rien faire à la main.',
    link: lp('/integrations/pabbly-connect/'),
    category: 'Automatisation et développeurs',
    badge: null,
    iconUrl: null,
  },
  {
    id: 53,
    name: 'Calendly',
    description: 'Laissez vos répondants prendre rendez-vous dans vos formulaires avec Calendly.',
    link: lp('/integrations/calendly/'),
    category: 'Prise de rendez-vous',
    badge: null,
    iconUrl: null,
  },
  {
    id: 55,
    name: 'reCAPTCHA',
    description: 'Bloquez les envois indésirables avec reCAPTCHA, déjà intégré.',
    link: lp('/integrations/recaptcha/'),
    category: 'Sécurité et antispam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 56,
    name: 'Cloudflare Turnstile',
    description: 'Bloquez le spam tout en gardant des formulaires rapides et agréables à remplir.',
    link: lp('/integrations/cloudflare-turnstile/'),
    category: 'Sécurité et antispam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 54,
    name: 'TrustedForm',
    description: 'Enregistrez avec chaque lead un lien vers son certificat TrustedForm.',
    link: '/features/trustedform-certified-online-forms/',
    category: 'Sécurité et antispam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 67,
    name: 'Databricks',
    description:
      'Synchronisez automatiquement les réponses de vos sondages avec votre espace Databricks en temps réel.',
    link: lp('/integrations/databricks/'),
    category: 'Tableurs et données',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Databricks_Logo_SVG_001_cb5d249917.svg',
  },
  {
    id: 100,
    name: 'Make',
    description:
      'Créez des automatisations visuelles en plusieurs étapes qui envoient vos données vers plus de 2 000 applis.',
    link: lp('/integrations/make/'),
    category: 'Automatisation et développeurs',
    badge: null,
    iconUrl:
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_make_logo_acdfd09214.png?updatedAt=2026-07-21T19%3A05%3A09.378Z',
  },
  {
    id: 101,
    name: 'Airtable',
    description: 'Envoyez chaque réponse directement dans votre base Airtable, comme nouvel enregistrement.',
    link: lp('/integrations/airtable/'),
    category: 'Tableurs et données',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/airtable_logo_d278b0c038.png',
  },
]
const c0_directoryTitle = [
  {
    id: 5273,
    text: 'Compatible avec les outils que vous ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5272,
    text: 'utilisez déjà',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_wedgeButtons = [
  {
    id: 1860,
    link: 'https://zapier.com/apps/formester-1/integrations',
    text: 'Voir les applis Zapier (en anglais)',
    type: 'Secondary',
    showArrow: false,
  },
  {
    id: 1861,
    link: 'https://forms.acornglobus.com/f/request-integration',
    text: 'Demander une intégration',
    type: 'Primary',
    showArrow: true,
  },
]
const c1_title = [
  {
    id: 5270,
    text: 'Chaque intégration, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5269,
    text: 'trois étapes',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c1_cards = [
  {
    id: 932,
    tag: 'Étape 1',
    tagColor: 'violet',
    title: 'Choisissez une intégration',
    body: 'Ouvrez l’onglet Automatiser de votre formulaire et choisissez l’outil à connecter.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 931,
    tag: 'Étape 2',
    tagColor: 'blue',
    title: 'Connectez votre compte',
    body: 'Connectez-vous et autorisez l’accès une seule fois. Ni clé API ni code pour les intégrations natives.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 933,
    tag: 'Étape 3',
    tagColor: 'green',
    title: 'Vos données circulent',
    body: 'Dès lors, chaque envoi part vers vos outils au moment où il arrive.',
    mockHtml: null,
    icon: null,
  },
]
const c2_title = [
  {
    id: 5268,
    text: 'Questions sur les intégrations',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_faqList = [
  {
    id: 2835,
    header: 'À quoi servent concrètement les intégrations de formulaires ?',
    body: 'Elles relient vos formulaires aux logiciels que vous utilisez déjà : CRM, tableurs, outils d’e-mail, passerelles de paiement. Quand quelqu’un envoie un formulaire, les données partent automatiquement vers vos outils connectés, sans export manuel ni copier-coller.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2834,
    header: 'Faut-il savoir coder ?',
    body: 'Non. Chaque intégration native se configure en quelques clics depuis l’onglet Automatiser de votre formulaire : vous vous connectez, vous autorisez l’accès, c’est fait. Les webhooks et l’API sont là si votre équipe veut du sur-mesure.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2836,
    header: 'Les intégrations sont-elles gratuites ?',
    body: 'Les intégrations essentielles comme Google Sheets, Slack et les webhooks sont disponibles avec l’offre Free. Quelques intégrations avancées font partie des offres payantes : la page de chaque intégration indique l’offre requise.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2837,
    header: 'Que se passe-t-il si une intégration cesse de fonctionner ?',
    body: 'Vos envois sont toujours d’abord stockés en sécurité dans Formester : rien n’est perdu. Reconnectez l’intégration depuis l’onglet Automatiser ; si le problème persiste, notre équipe de support est disponible 24 h/24 et 7 j/7.',
    body_markdown: '',
    list: [],
  },
]
const c3_buttons = [
  {
    id: 1856,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1857,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Intégrations formulaire : plus de 8 000 applis | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/integrations/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-07-22T07:02:17.826Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Connectez Formester à Google Sheets, Slack, HubSpot, Stripe et plus de 8 000 applis via Zapier. Intégrations natives, sans code, synchronisées à chaque envoi.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Intégrations formulaire : plus de 8 000 applis | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/integrations/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Intégrations formulaire : plus de 8 000 applis | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Connectez Formester à Google Sheets, Slack, HubSpot, Stripe et plus de 8 000 applis via Zapier. Intégrations natives, sans code, synchronisées à chaque envoi.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Intégrations de formulaires Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/integrations/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Intégrations formulaire : plus de 8 000 applis | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Connectez Formester à Google Sheets, Slack, HubSpot, Stripe et plus de 8 000 applis via Zapier. Intégrations natives, sans code, synchronisées à chaque envoi.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Intégrations de formulaires Formester',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'intégrations formulaire',
        'intégrations créateur de formulaires',
        'connecter un formulaire à une application',
        'intégrations Formester',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c2_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Intégrations', item: 'https://formester.com/fr/integrations/' },
    ],
  },
])
</script>
