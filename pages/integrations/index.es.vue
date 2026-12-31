<template>
  <div>
    <IntegrationsDirectory
      eyebrow="Integraciones"
      description="Con las integraciones de formularios, cada envío puede actualizar una hoja de cálculo, avisar a tu equipo, crear un lead o cobrar un pago, de forma automática. Sin código y listo en minutos."
      searchPlaceholder="Buscar integraciones: Sheets, Slack, Stripe…"
      directoryEyebrow="Explorar"
      directoryDescription="Busca por nombre o recorre la lista completa: cada integración nativa se conecta en minutos, sin código."
      metaText="35 integraciones nativas · Más de 8.000 apps adicionales con Zapier · Configuración sin código"
      showMarquee
      wedgeTitle="¿No ves tu herramienta?"
      wedgeBody="Zapier, n8n y los webhooks conectan Formester con más de 8.000 apps. Y si la prefieres nativa, cuéntanos: las solicitudes definen nuestro plan de desarrollo."
      :title="c0_title"
      :buttons="c0_buttons"
      :integrations="c0_integrations"
      :directoryTitle="c0_directoryTitle"
      :wedgeButtons="c0_wedgeButtons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Cómo funciona"
      description="Todas las integraciones están en la pestaña Automatizar de tu formulario y se configuran igual."
      columns="3"
      :title="c1_title"
      :cards="c1_cards"
      class="page-component-item"
    />

    <FaqSection centered :title="c2_title" :faqList="c2_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para siempre · sin tarjeta"
      heading="Deja de mover a mano los datos de tus formularios"
      description="Crea un formulario, conecta tus herramientas y deja que cada envío llegue solo a su destino."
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
    text: 'Conecta tus formularios con ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5271,
    text: 'las herramientas',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5267,
    text: ' que ya usas',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1858,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1859,
    link: '#integrations-grid',
    text: 'Explorar integraciones',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_integrations = [
  {
    id: 29,
    name: 'Google Sheets',
    description: 'Sincroniza cada envío de formulario con Google Sheets en tiempo real.',
    link: lp('/integrations/google-sheets/'),
    category: 'Hojas de cálculo y datos',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 30,
    name: 'Google Drive',
    description: 'Sube los archivos y PDF de cada envío directo a la carpeta de Drive que elijas.',
    link: lp('/integrations/google-drive/'),
    category: 'Hojas de cálculo y datos',
    badge: null,
    iconUrl: null,
  },
  {
    id: 32,
    name: 'Notion',
    description: 'Sincroniza los envíos de tus formularios con una base de datos de Notion automáticamente.',
    link: lp('/integrations/notion/'),
    category: 'Hojas de cálculo y datos',
    badge: null,
    iconUrl: null,
  },
  {
    id: 33,
    name: 'Monday.com',
    description: 'Manda los envíos de tus formularios a tus tableros de Monday.com automáticamente.',
    link: lp('/integrations/monday/'),
    category: 'Gestión del trabajo',
    badge: null,
    iconUrl: null,
  },
  {
    id: 102,
    name: 'Asana',
    description: 'Crea tareas en Asana automáticamente con los envíos de tus formularios.',
    link: lp('/integrations/asana/'),
    category: 'Gestión del trabajo',
    badge: 'Nuevo',
    iconUrl: null,
  },
  {
    id: 35,
    name: 'Slack',
    description: 'Recibe avisos al instante en Slack cuando se envía un formulario.',
    link: lp('/integrations/slack/'),
    category: 'Comunicación y correo',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 34,
    name: 'Gmail',
    description: 'Envía correos de Gmail desde tus formularios con tu propia dirección.',
    link: lp('/integrations/gmail/'),
    category: 'Comunicación y correo',
    badge: null,
    iconUrl: null,
  },
  {
    id: 31,
    name: 'Outlook',
    description: 'Envía correos de Outlook desde tus formularios con tu propio SMTP.',
    link: lp('/integrations/outlook/'),
    category: 'Comunicación y correo',
    badge: null,
    iconUrl: null,
  },
  {
    id: 36,
    name: 'Sendgrid',
    description: 'Envía correos con tu marca desde tus formularios con tu cuenta de Sendgrid.',
    link: '/features/smtp-integration/#sendgrid',
    category: 'Comunicación y correo',
    badge: null,
    iconUrl: null,
  },
  {
    id: 37,
    name: 'Mailgun',
    description: 'Envía correos personalizados desde tus formularios con Mailgun.',
    link: '/features/smtp-integration/#mailgun',
    category: 'Comunicación y correo',
    badge: null,
    iconUrl: null,
  },
  {
    id: 60,
    name: 'Mailchimp',
    description: 'Agrega o actualiza contactos en tu público de Mailchimp con los envíos de tus formularios.',
    link: lp('/integrations/mailchimp/'),
    category: 'Comunicación y correo',
    badge: 'Nuevo',
    iconUrl: null,
  },
  {
    id: 38,
    name: 'Amazon SES',
    description: 'Envía correos de formularios confiables y a gran escala con Amazon SES.',
    link: '/features/smtp-integration/#amazon-ses',
    category: 'Comunicación y correo',
    badge: null,
    iconUrl: null,
  },
  {
    id: 46,
    name: 'HubSpot CRM',
    description: 'Lleva los leads nuevos de tus formularios a HubSpot CRM al instante.',
    link: lp('/integrations/hubspot/'),
    category: 'CRM y ventas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 103,
    name: 'Pipedrive',
    description: 'Manda los envíos de tus formularios a Pipedrive como personas y tratos vinculados.',
    link: lp('/integrations/pipedrive/'),
    category: 'CRM y ventas',
    badge: 'Nuevo',
    iconUrl: null,
  },
  {
    id: 39,
    name: 'GoHighLevel',
    description: 'Sincroniza los envíos de tus formularios con tu CRM de GoHighLevel automáticamente.',
    link: lp('/integrations/gohighlevel/'),
    category: 'CRM y ventas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 57,
    name: 'Salesforce',
    description: 'Lleva los leads nuevos de tus formularios directo a Salesforce, asignados a cualquier objeto.',
    link: lp('/integrations/salesforce/'),
    category: 'CRM y ventas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 40,
    name: 'Automotive CRM (ADF/XML)',
    description: 'Manda los envíos como leads ADF/XML a VinSolutions, DealerSocket, ELEAD, ProMax y más.',
    link: lp('/integrations/automotive-crm/'),
    category: 'CRM y ventas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 41,
    name: 'Stripe',
    description: 'Cobra con Stripe de forma segura dentro de tus formularios, gratis.',
    link: lp('/integrations/stripe/'),
    category: 'Pagos',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 42,
    name: 'PayPal',
    description: 'Acepta pagos de PayPal fácilmente, directo en tus formularios.',
    link: lp('/integrations/paypal/'),
    category: 'Pagos',
    badge: null,
    iconUrl: null,
  },
  {
    id: 43,
    name: 'Authorize.net',
    description: 'Acepta pagos con tarjeta mediante el checkout alojado de Authorize.net.',
    link: lp('/integrations/authorize-net/'),
    category: 'Pagos',
    badge: null,
    iconUrl: null,
  },
  {
    id: 44,
    name: 'Google Analytics',
    description: 'Mide los eventos de tus formularios y el comportamiento de los usuarios en tiempo real.',
    link: lp('/integrations/google-analytics/'),
    category: 'Análisis y seguimiento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 45,
    name: 'Google Tag Manager',
    description: 'Agrega etiquetas de GTM a tus formularios y conéctalos con más de 100 herramientas de análisis.',
    link: lp('/integrations/google-tag-manager/'),
    category: 'Análisis y seguimiento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 47,
    name: 'Facebook Pixel',
    description: 'Mide las vistas y acciones en tus formularios con la integración de Meta Pixel.',
    link: lp('/integrations/facebook-pixel/'),
    category: 'Análisis y seguimiento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 48,
    name: 'Zapier',
    description: 'Conecta tus formularios con miles de apps mediante Zapier',
    link: lp('/integrations/zapier/'),
    category: 'Automatización y desarrolladores',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 49,
    name: 'Webhook',
    description: 'Envía los datos de tus formularios a cualquier herramienta al instante con webhooks.',
    link: lp('/integrations/webhook/'),
    category: 'Automatización y desarrolladores',
    badge: null,
    iconUrl: null,
  },
  {
    id: 51,
    name: 'n8n',
    description: 'Controla con total flexibilidad cómo pasan los datos de tus formularios de una app a otra.',
    link: lp('/integrations/n8n/'),
    category: 'Automatización y desarrolladores',
    badge: 'Nuevo',
    iconUrl: null,
  },
  {
    id: 50,
    name: 'Ottokit (Formerly SureTriggers)',
    description: 'Automatiza los flujos de trabajo de tus formularios con Ottokit.',
    link: lp('/integrations/ottokit/'),
    category: 'Automatización y desarrolladores',
    badge: null,
    iconUrl: null,
  },
  {
    id: 52,
    name: 'Pabbly Connect',
    description: 'Automatiza tareas y mueve los datos de tus formularios sin hacerlo a mano.',
    link: lp('/integrations/pabbly-connect/'),
    category: 'Automatización y desarrolladores',
    badge: null,
    iconUrl: null,
  },
  {
    id: 53,
    name: 'Calendly',
    description: 'Permite agendar reuniones desde tus formularios con Calendly.',
    link: lp('/integrations/calendly/'),
    category: 'Agenda',
    badge: null,
    iconUrl: null,
  },
  {
    id: 55,
    name: 'reCAPTCHA',
    description: 'Frena los envíos de spam con reCAPTCHA integrado.',
    link: lp('/integrations/recaptcha/'),
    category: 'Seguridad y spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 56,
    name: 'Cloudflare Turnstile',
    description: 'Bloquea el spam sin que tus formularios pierdan rapidez ni facilidad de uso.',
    link: lp('/integrations/cloudflare-turnstile/'),
    category: 'Seguridad y spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 54,
    name: 'TrustedForm',
    description: 'Guarda con cada lead un enlace a su certificado de TrustedForm.',
    link: '/features/trustedform-certified-online-forms/',
    category: 'Seguridad y spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 67,
    name: 'Databricks',
    description:
      'Sincroniza automáticamente las respuestas de tus encuestas con tu espacio de trabajo de Databricks en tiempo real.',
    link: lp('/integrations/databricks/'),
    category: 'Hojas de cálculo y datos',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Databricks_Logo_SVG_001_cb5d249917.svg',
  },
  {
    id: 100,
    name: 'Make',
    description:
      'Crea automatizaciones visuales de varios pasos que envían los datos de tus formularios a más de 2.000 apps.',
    link: lp('/integrations/make/'),
    category: 'Automatización y desarrolladores',
    badge: null,
    iconUrl:
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_make_logo_acdfd09214.png?updatedAt=2026-07-21T19%3A05%3A09.378Z',
  },
  {
    id: 101,
    name: 'Airtable',
    description: 'Lleva cada envío de formulario directo a tu base de Airtable como un registro nuevo.',
    link: lp('/integrations/airtable/'),
    category: 'Hojas de cálculo y datos',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/airtable_logo_d278b0c038.png',
  },
]
const c0_directoryTitle = [
  {
    id: 5273,
    text: 'Integraciones de formularios con las herramientas ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5272,
    text: 'que ya usas',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_wedgeButtons = [
  {
    id: 1860,
    link: 'https://zapier.com/apps/formester-1/integrations',
    text: 'Ver apps de Zapier (en inglés)',
    type: 'Secondary',
    showArrow: false,
  },
  {
    id: 1861,
    link: 'https://forms.acornglobus.com/f/request-integration',
    text: 'Solicitar una integración (en inglés)',
    type: 'Primary',
    showArrow: true,
  },
]
const c1_title = [
  {
    id: 5270,
    text: 'Cada integración, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5269,
    text: 'en tres pasos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c1_cards = [
  {
    id: 932,
    tag: 'Paso 1',
    tagColor: 'violet',
    title: 'Elige una integración',
    body: 'Abre la pestaña Automatizar de tu formulario y elige la herramienta que quieres conectar.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 931,
    tag: 'Paso 2',
    tagColor: 'blue',
    title: 'Conecta tu cuenta',
    body: 'Inicia sesión y autoriza una sola vez. Las integraciones nativas no necesitan claves de API ni código.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 933,
    tag: 'Paso 3',
    tagColor: 'green',
    title: 'Mira cómo llegan los datos',
    body: 'Desde ese momento, cada envío pasa a tus herramientas en cuanto llega.',
    mockHtml: null,
    icon: null,
  },
]
const c2_title = [
  {
    id: 5268,
    text: 'Preguntas sobre las integraciones',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_faqList = [
  {
    id: 2835,
    header: '¿Qué hacen exactamente las integraciones de formularios?',
    body: 'Conectan tus formularios con el software que ya usas: CRM, hojas de cálculo, herramientas de correo y pasarelas de pago. Cuando alguien envía un formulario, los datos llegan automáticamente a tus herramientas conectadas, sin exportar ni copiar y pegar a mano.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2834,
    header: '¿Necesito saber programar?',
    body: 'No. Cada integración nativa se configura en unos clics desde la pestaña Automatizar de tu formulario: inicias sesión, autorizas y listo. Los webhooks y la API están ahí si tu equipo quiere algo a medida.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2836,
    header: '¿Las integraciones son gratis?',
    body: 'Las integraciones principales, como Google Sheets, Slack y los webhooks, están disponibles en el plan Free. Algunas integraciones avanzadas son parte de los planes de pago: la página de cada integración indica qué plan necesita.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2837,
    header: '¿Qué pasa si una integración deja de funcionar?',
    body: 'Tus envíos siempre se guardan primero de forma segura en Formester, así que no se pierde nada. Vuelve a conectar la integración desde la pestaña Automatizar; si el problema continúa, nuestro equipo de soporte está disponible 24/7.',
    body_markdown: '',
    list: [],
  },
]
const c3_buttons = [
  {
    id: 1856,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1857,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Integraciones de formularios: más de 8.000 apps | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/integraciones/',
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
        'Conecta Formester con Google Sheets, Slack, HubSpot, Stripe y más de 8.000 apps con Zapier. Integraciones nativas sin código que sincronizan cada envío.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Integraciones de formularios: más de 8.000 apps | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/integraciones/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Integraciones de formularios: más de 8.000 apps | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Conecta Formester con Google Sheets, Slack, HubSpot, Stripe y más de 8.000 apps con Zapier. Integraciones nativas sin código que sincronizan cada envío.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Integraciones de formularios de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/integraciones/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Integraciones de formularios: más de 8.000 apps | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Conecta Formester con Google Sheets, Slack, HubSpot, Stripe y más de 8.000 apps con Zapier. Integraciones nativas sin código que sincronizan cada envío.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integraciones de formularios de Formester',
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
        'integraciones de formularios',
        'integraciones',
        'conectar formularios con apps',
        'integraciones Formester',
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
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Integraciones', item: 'https://formester.com/es/integraciones/' },
    ],
  },
])
</script>
