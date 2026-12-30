<template>
  <div>
    <IntegrationsDirectory
      eyebrow="Integrationen"
      description="Mit den Formular-Integrationen von Formester kann jede Einreichung automatisch eine Tabelle aktualisieren, Ihr Team benachrichtigen, einen Lead anlegen oder eine Zahlung einziehen. Ohne Code, in wenigen Minuten eingerichtet."
      searchPlaceholder="Integrationen suchen: Sheets, Slack, Stripe…"
      directoryEyebrow="Übersicht"
      directoryDescription="Suchen Sie nach Namen oder scrollen Sie durch die ganze Liste. Jede native Integration ist in wenigen Minuten verbunden, ganz ohne Code."
      metaText="35 native Integrationen · über 8.000 weitere via Zapier · Einrichtung ohne Code"
      showMarquee
      wedgeTitle="Ihr Tool ist nicht dabei?"
      wedgeBody="Zapier, n8n und Webhooks verbinden Formester mit über 8.000 Apps. Und wenn Sie eine native Anbindung möchten, sagen Sie uns Bescheid: Ihre Wünsche prägen unsere Roadmap."
      :title="c0_title"
      :buttons="c0_buttons"
      :integrations="c0_integrations"
      :directoryTitle="c0_directoryTitle"
      :wedgeButtons="c0_wedgeButtons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="So funktioniert es"
      description="Alle Integrationen finden Sie im Tab „Automatisieren“ Ihres Formulars. Die Einrichtung läuft immer gleich ab."
      columns="3"
      :title="c1_title"
      :cards="c1_cards"
      class="page-component-item"
    />

    <FaqSection centered :title="c2_title" :faqList="c2_faqList" class="page-component-item" />

    <CtaDark
      badge="Dauerhaft kostenlos · ohne Kreditkarte"
      heading="Schluss mit dem Übertragen von Formulardaten per Hand"
      description="Erstellen Sie ein Formular, verbinden Sie Ihre Tools, und jede Einreichung findet ihren Weg von selbst."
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
    text: 'Verbinden Sie Ihre Formulare mit ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5271,
    text: 'den Tools',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5267,
    text: ', die Sie schon nutzen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1858,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1859,
    link: '#integrations-grid',
    text: 'Integrationen ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_integrations = [
  {
    id: 29,
    name: 'Google Sheets',
    description: 'Übertragen Sie jede Formulareinreichung in Echtzeit an Google Sheets.',
    link: lp('/integrations/google-sheets/'),
    category: 'Tabellen & Daten',
    badge: 'Beliebt',
    iconUrl: null,
  },
  {
    id: 30,
    name: 'Google Drive',
    description: 'Laden Sie Dateien und PDFs aus Einreichungen direkt in einen Drive-Ordner Ihrer Wahl hoch.',
    link: lp('/integrations/google-drive/'),
    category: 'Tabellen & Daten',
    badge: null,
    iconUrl: null,
  },
  {
    id: 32,
    name: 'Notion',
    description: 'Übertragen Sie Formulareinreichungen automatisch in eine Notion-Datenbank.',
    link: lp('/integrations/notion/'),
    category: 'Tabellen & Daten',
    badge: null,
    iconUrl: null,
  },
  {
    id: 33,
    name: 'Monday.com',
    description: 'Senden Sie Formulareinreichungen automatisch an Ihre Monday.com-Boards.',
    link: lp('/integrations/monday/'),
    category: 'Arbeitsorganisation',
    badge: null,
    iconUrl: null,
  },
  {
    id: 102,
    name: 'Asana',
    description: 'Erstellen Sie aus Formulareinreichungen automatisch Asana-Aufgaben.',
    link: lp('/integrations/asana/'),
    category: 'Arbeitsorganisation',
    badge: 'Neu',
    iconUrl: null,
  },
  {
    id: 35,
    name: 'Slack',
    description: 'Erhalten Sie sofort eine Slack-Benachrichtigung, wenn ein neues Formular abgesendet wird.',
    link: lp('/integrations/slack/'),
    category: 'Kommunikation & E-Mail',
    badge: 'Beliebt',
    iconUrl: null,
  },
  {
    id: 34,
    name: 'Gmail',
    description: 'Senden Sie Gmail-E-Mails aus Ihren Formularen, mit Ihrer eigenen Adresse.',
    link: lp('/integrations/gmail/'),
    category: 'Kommunikation & E-Mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 31,
    name: 'Outlook',
    description: 'Senden Sie Outlook-E-Mails aus Ihren Formularen, über Ihren eigenen SMTP-Server.',
    link: lp('/integrations/outlook/'),
    category: 'Kommunikation & E-Mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 36,
    name: 'Sendgrid',
    description: 'Senden Sie E-Mails in Ihrem Branding aus Formularen, über Ihr Sendgrid-Konto.',
    link: '/features/smtp-integration/#sendgrid',
    category: 'Kommunikation & E-Mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 37,
    name: 'Mailgun',
    description: 'Versenden Sie personalisierte Formular-E-Mails mit Mailgun.',
    link: '/features/smtp-integration/#mailgun',
    category: 'Kommunikation & E-Mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 60,
    name: 'Mailchimp',
    description:
      'Fügen Sie Kontakte aus Formulareinreichungen zu Ihrer Mailchimp-Zielgruppe hinzu oder aktualisieren Sie sie.',
    link: lp('/integrations/mailchimp/'),
    category: 'Kommunikation & E-Mail',
    badge: 'Neu',
    iconUrl: null,
  },
  {
    id: 38,
    name: 'Amazon SES',
    description: 'Versenden Sie zuverlässig große Mengen an Formular-E-Mails mit Amazon SES.',
    link: '/features/smtp-integration/#amazon-ses',
    category: 'Kommunikation & E-Mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 46,
    name: 'HubSpot CRM',
    description: 'Übertragen Sie neue Leads aus Formularen sofort an HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
    category: 'CRM & Vertrieb',
    badge: null,
    iconUrl: null,
  },
  {
    id: 103,
    name: 'Pipedrive',
    description: 'Senden Sie Formulareinreichungen als verknüpfte Personen und Deals an Pipedrive.',
    link: lp('/integrations/pipedrive/'),
    category: 'CRM & Vertrieb',
    badge: 'Neu',
    iconUrl: null,
  },
  {
    id: 39,
    name: 'GoHighLevel',
    description: 'Übertragen Sie Formulareinreichungen automatisch an Ihr GoHighLevel-CRM.',
    link: lp('/integrations/gohighlevel/'),
    category: 'CRM & Vertrieb',
    badge: null,
    iconUrl: null,
  },
  {
    id: 57,
    name: 'Salesforce',
    description:
      'Übertragen Sie neue Leads aus Formularen direkt an Salesforce und ordnen Sie sie einem beliebigen Objekt zu.',
    link: lp('/integrations/salesforce/'),
    category: 'CRM & Vertrieb',
    badge: null,
    iconUrl: null,
  },
  {
    id: 40,
    name: 'Automotive CRM (ADF/XML)',
    description: 'Senden Sie Einreichungen als ADF/XML-Leads an VinSolutions, DealerSocket, ELEAD, ProMax und weitere.',
    link: lp('/integrations/automotive-crm/'),
    category: 'CRM & Vertrieb',
    badge: null,
    iconUrl: null,
  },
  {
    id: 41,
    name: 'Stripe',
    description: 'Nehmen Sie sichere Stripe-Zahlungen kostenlos direkt in Ihren Formularen an.',
    link: lp('/integrations/stripe/'),
    category: 'Zahlungen',
    badge: 'Beliebt',
    iconUrl: null,
  },
  {
    id: 42,
    name: 'PayPal',
    description: 'Nehmen Sie PayPal-Zahlungen ganz einfach direkt über Ihre Formulare an.',
    link: lp('/integrations/paypal/'),
    category: 'Zahlungen',
    badge: null,
    iconUrl: null,
  },
  {
    id: 43,
    name: 'Authorize.net',
    description: 'Nehmen Sie Kartenzahlungen über den gehosteten Checkout von Authorize.net an.',
    link: lp('/integrations/authorize-net/'),
    category: 'Zahlungen',
    badge: null,
    iconUrl: null,
  },
  {
    id: 44,
    name: 'Google Analytics',
    description: 'Verfolgen Sie Formular-Ereignisse und das Nutzerverhalten in Echtzeit.',
    link: lp('/integrations/google-analytics/'),
    category: 'Analyse & Tracking',
    badge: null,
    iconUrl: null,
  },
  {
    id: 45,
    name: 'Google Tag Manager',
    description: 'Fügen Sie Formularen GTM-Tags hinzu und verbinden Sie über 100 Analyse-Tools.',
    link: lp('/integrations/google-tag-manager/'),
    category: 'Analyse & Tracking',
    badge: null,
    iconUrl: null,
  },
  {
    id: 47,
    name: 'Facebook Pixel',
    description: 'Verfolgen Sie Formularaufrufe und Aktionen mit der Meta-Pixel-Integration.',
    link: lp('/integrations/facebook-pixel/'),
    category: 'Analyse & Tracking',
    badge: null,
    iconUrl: null,
  },
  {
    id: 48,
    name: 'Zapier',
    description: 'Verbinden Sie Ihre Formulare über Zapier mit Tausenden von Apps.',
    link: lp('/integrations/zapier/'),
    category: 'Automatisierung & Entwicklung',
    badge: 'Beliebt',
    iconUrl: null,
  },
  {
    id: 49,
    name: 'Webhook',
    description: 'Senden Sie Formulardaten per Webhook sofort an jedes Tool.',
    link: lp('/integrations/webhook/'),
    category: 'Automatisierung & Entwicklung',
    badge: null,
    iconUrl: null,
  },
  {
    id: 51,
    name: 'n8n',
    description: 'Steuern Sie ganz flexibel, wie Ihre Formulardaten zwischen Apps fließen.',
    link: lp('/integrations/n8n/'),
    category: 'Automatisierung & Entwicklung',
    badge: 'Neu',
    iconUrl: null,
  },
  {
    id: 50,
    name: 'Ottokit (Formerly SureTriggers)',
    description: 'Automatisieren Sie Ihre Formular-Workflows mit Ottokit.',
    link: lp('/integrations/ottokit/'),
    category: 'Automatisierung & Entwicklung',
    badge: null,
    iconUrl: null,
  },
  {
    id: 52,
    name: 'Pabbly Connect',
    description: 'Automatisieren Sie Aufgaben und übertragen Sie Formulardaten ohne Handarbeit.',
    link: lp('/integrations/pabbly-connect/'),
    category: 'Automatisierung & Entwicklung',
    badge: null,
    iconUrl: null,
  },
  {
    id: 53,
    name: 'Calendly',
    description: 'Lassen Sie Nutzer mit Calendly direkt im Formular Termine buchen.',
    link: lp('/integrations/calendly/'),
    category: 'Terminplanung',
    badge: null,
    iconUrl: null,
  },
  {
    id: 55,
    name: 'reCAPTCHA',
    description: 'Stoppen Sie Spam-Einreichungen mit dem integrierten reCAPTCHA.',
    link: lp('/integrations/recaptcha/'),
    category: 'Sicherheit & Spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 56,
    name: 'Cloudflare Turnstile',
    description: 'Blockieren Sie Spam, und Ihre Formulare bleiben schnell und benutzerfreundlich.',
    link: lp('/integrations/cloudflare-turnstile/'),
    category: 'Sicherheit & Spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 54,
    name: 'TrustedForm',
    description: 'Speichern Sie zu jedem Lead einen Link zum TrustedForm-Zertifikat.',
    link: '/features/trustedform-certified-online-forms/',
    category: 'Sicherheit & Spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 67,
    name: 'Databricks',
    description: 'Übertragen Sie Umfrageantworten automatisch und in Echtzeit in Ihren Databricks-Workspace.',
    link: lp('/integrations/databricks/'),
    category: 'Tabellen & Daten',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Databricks_Logo_SVG_001_cb5d249917.svg',
  },
  {
    id: 100,
    name: 'Make',
    description:
      'Erstellen Sie visuelle, mehrstufige Automatisierungen, die Ihre Formulardaten an über 2.000 Apps senden.',
    link: lp('/integrations/make/'),
    category: 'Automatisierung & Entwicklung',
    badge: null,
    iconUrl:
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_make_logo_acdfd09214.png?updatedAt=2026-07-21T19%3A05%3A09.378Z',
  },
  {
    id: 101,
    name: 'Airtable',
    description: 'Senden Sie jede Formulareinreichung als neuen Datensatz direkt in Ihre Airtable-Base.',
    link: lp('/integrations/airtable/'),
    category: 'Tabellen & Daten',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/airtable_logo_d278b0c038.png',
  },
]
const c0_directoryTitle = [
  {
    id: 5273,
    text: 'Passt zu den Tools, die Sie ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5272,
    text: 'bereits nutzen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_wedgeButtons = [
  {
    id: 1860,
    link: 'https://zapier.com/apps/formester-1/integrations',
    text: 'Zapier-Apps ansehen',
    type: 'Secondary',
    showArrow: false,
  },
  {
    id: 1861,
    link: 'https://forms.acornglobus.com/f/request-integration',
    text: 'Integration anfragen',
    type: 'Primary',
    showArrow: true,
  },
]
const c1_title = [
  {
    id: 5270,
    text: 'Jede Integration in ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5269,
    text: 'drei Schritten',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c1_cards = [
  {
    id: 932,
    tag: 'Schritt 1',
    tagColor: 'violet',
    title: 'Integration auswählen',
    body: 'Öffnen Sie den Tab „Automatisieren“ Ihres Formulars und wählen Sie das Tool, das Sie verbinden möchten.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 931,
    tag: 'Schritt 2',
    tagColor: 'blue',
    title: 'Konto verbinden',
    body: 'Melden Sie sich an und erteilen Sie einmal die Freigabe. Native Integrationen brauchen weder API-Schlüssel noch Code.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 933,
    tag: 'Schritt 3',
    tagColor: 'green',
    title: 'Daten fließen lassen',
    body: 'Ab jetzt landet jede Einreichung in Ihren Tools, sobald sie eingeht.',
    mockHtml: null,
    icon: null,
  },
]
const c2_title = [
  {
    id: 5268,
    text: 'Häufige Fragen zu Formular-Integrationen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_faqList = [
  {
    id: 2835,
    header: 'Was machen Formular-Integrationen eigentlich?',
    body: 'Sie verbinden Ihre Formulare mit der Software, die Sie schon nutzen: CRMs, Tabellen, E-Mail-Tools, Zahlungsanbieter. Sendet jemand ein Formular ab, gehen die Daten automatisch an Ihre verbundenen Tools. Manuelles Exportieren und Kopieren entfällt.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2834,
    header: 'Muss ich programmieren können?',
    body: 'Nein. Jede native Integration richten Sie mit wenigen Klicks im Tab „Automatisieren“ Ihres Formulars ein: anmelden, Zugriff erlauben, fertig. Wenn Ihr Team etwas Individuelles braucht, gibt es Webhooks und die API.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2836,
    header: 'Sind Integrationen kostenlos?',
    body: 'Wichtige Integrationen wie Google Sheets, Slack und Webhooks sind im Free-Tarif enthalten. Einige erweiterte Integrationen gehören zu kostenpflichtigen Tarifen. Auf der Seite jeder Integration steht, welchen Tarif sie braucht.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2837,
    header: 'Was passiert, wenn eine Integration nicht mehr funktioniert?',
    body: 'Ihre Einreichungen werden immer zuerst sicher in Formester gespeichert, es geht also nichts verloren. Verbinden Sie die Integration im Tab „Automatisieren“ neu. Bleibt das Problem bestehen, ist unser Support-Team rund um die Uhr für Sie da.',
    body_markdown: '',
    list: [],
  },
]
const c3_buttons = [
  {
    id: 1856,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1857,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formular-Integrationen für über 8.000 Apps | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/integrationen/',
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
        'Verbinden Sie Formester mit Google Sheets, Slack, HubSpot, Stripe und über 8.000 Apps via Zapier. Native Integrationen ohne Code, für jede Einreichung.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formular-Integrationen für über 8.000 Apps | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/integrationen/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formular-Integrationen für über 8.000 Apps | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Verbinden Sie Formester mit Google Sheets, Slack, HubSpot, Stripe und über 8.000 Apps via Zapier. Native Integrationen ohne Code, für jede Einreichung.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formular-Integrationen von Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/integrationen/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formular-Integrationen für über 8.000 Apps | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Verbinden Sie Formester mit Google Sheets, Slack, HubSpot, Stripe und über 8.000 Apps via Zapier. Native Integrationen ohne Code, für jede Einreichung.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formular-Integrationen von Formester',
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
        'Formular-Integrationen',
        'Integrationen für Formular-Generatoren',
        'Formulare mit Apps verbinden',
        'Formester Integrationen',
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
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Integrationen', item: 'https://formester.com/de/integrationen/' },
    ],
  },
])
</script>
