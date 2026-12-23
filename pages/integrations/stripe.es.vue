<template>
  <div>
    <HeroV2
      description="Vende productos, acepta reservas y recibe donaciones con un formulario de pago con Stripe. Stripe procesa el pago de forma segura; tú solo publicas el formulario."
      trustText="✓ Checkout seguro de Stripe · ✓ Totales dinámicos con cálculos · ✓ Varias monedas"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :mockupHtml="c0_mockupHtml"
      layout="split"
      :title="c0_title"
      :buttons="c0_buttons"
      :badge="c0_badge"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos en todo el mundo confían en nosotros`"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por qué conectarlos"
      description="No tienes que crear una página de pago: el cobro ocurre dentro del formulario."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Configura tu formulario de pago con Stripe en 3 pasos"
      description="Agrega la integración, inicia sesión, coloca el campo de pago y empieza a cobrar."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialWall
      description="Opiniones reales de G2, Trustpilot, Product Hunt y Capterra."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c4_title"
      :pickedReviews="c4_pickedReviews"
      :excludedReviews="c4_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Explora más integraciones" :integrations="c5_integrations" class="page-component-item" />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Empieza a cobrar con tus formularios"
      description="Conecta Stripe y convierte cualquier formulario en un checkout: pedidos, reservas, donaciones y más."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/stripe.svg' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Checkout · Stripe</span></div><div style='padding:14px;text-align:center;'><div class='iw__anim' style='display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#ecfdf3;margin-bottom:8px;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#11c15b' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></div><div style='font-size:13px;font-weight:700;color:#101828;'>Pago exitoso</div><div style='font-size:20px;font-weight:700;color:#101828;margin:4px 0 8px;'>US$49,00</div><div style='border-top:1px solid #f2f4f7;'><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Artículo</span><span style='color:#101828;font-weight:500;text-align:right;'>Entrada VIP × 1</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Método</span><span style='color:#101828;font-weight:500;text-align:right;'>Tarjeta •••• 4242 · Stripe</span></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Pago recibido<small>ahora mismo · US$49,00</small></span></div></div></div>"
const c0_title = [
  {
    id: 5247,
    text: 'Cobra en tus formularios con ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5248,
    text: 'Stripe',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1842,
    link: 'https://help.formester.com/en/article/stripe-1nl4445/',
    text: 'Ver la guía (en inglés)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1843,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 180,
  text: 'Stripe',
  tag: 'Integraciones',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5245,
    text: 'Del formulario al ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5243,
    text: 'pedido pagado',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5242,
    text: ' en un solo paso',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 916,
    tag: 'Ingresos',
    tagColor: 'violet',
    title: 'Vende directo en tus formularios',
    body: 'Los formularios de pedido, inscripción y donación cobran como parte del envío, sin redirigir a una tienda aparte.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 915,
    tag: 'Flexibilidad',
    tagColor: 'blue',
    title: 'Totales dinámicos',
    body: 'Combina el campo de pago con campos de cálculo para que el monto se actualice según cantidades, opciones y extras.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 918,
    tag: 'Monedas',
    tagColor: 'green',
    title: 'USD, EUR, CAD y más',
    body: 'Cobra en la moneda que tus clientes esperan, con un botón de pago personalizable.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 917,
    tag: 'Seguridad',
    tagColor: 'amber',
    title: 'La seguridad de Stripe',
    body: 'Los datos de la tarjeta van directo a la pasarela de Stripe, que cumple con PCI. Nunca pasan por los datos de tu formulario.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 344,
    title: 'Agrega Stripe desde la pestaña Pago',
    description: 'Desde tu panel, abre Integraciones → Pago, busca Stripe y haz clic en Agregar integración.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Correo</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Pago</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Acepta pagos con tarjeta de forma segura con la plataforma de pagos confiable y escalable de Stripe.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Agregar integración</span></div></div></div></div>",
    image: null,
  },
  {
    id: 343,
    title: 'Inicia sesión para conectar',
    description:
      'Inicia sesión con tu cuenta de Stripe para vincularla. Asegúrate de que la cuenta esté verificada para que funcionen los depósitos.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:12px 14px;'><div style='display:flex;align-items:center;gap:8px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;color:#11c15b;border:1px solid #a6f4c5;border-radius:999px;padding:3px 10px;line-height:1;'>Conectado</span></div><div style='font-size:10px;color:#697586;margin-top:8px;'>Correo de la cuenta: <b style='color:#101828;'>tu@tuempresa.com</b></div></div></div></div>",
    image: null,
  },
  {
    id: 342,
    title: 'Agrega el campo de pago, publica y prueba',
    description:
      'Agrega un campo de cálculo para el total, coloca el elemento de pago de Stripe y vincúlalo a ese campo con @. Luego haz una transacción en modo de prueba antes de empezar a cobrar.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Campo de pago de Stripe</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Monto</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>@total_pedido</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Moneda</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>USD<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Texto del botón</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>Pagar ahora</div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Guardar</span></div></div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5244,
    text: 'Lo que dicen los equipos sobre Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_pickedReviews = []
const c4_excludedReviews = []
const c5_integrations = [
  {
    id: 300,
    name: 'PayPal',
    description: 'Acepta pagos de PayPal directo en tus formularios.',
    link: lp('/integrations/paypal/'),
  },
  {
    id: 301,
    name: 'Authorize.net',
    description: 'Acepta pagos con tarjeta mediante el checkout alojado de Authorize.net.',
    link: lp('/integrations/authorize-net/'),
  },
  {
    id: 302,
    name: 'Google Sheets',
    description: 'Sincroniza cada envío de formulario con Google Sheets en tiempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 304,
    name: 'HubSpot CRM',
    description: 'Lleva los leads nuevos de tus formularios a HubSpot CRM al instante.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 303,
    name: 'Zapier',
    description: 'Conecta tus formularios con más de 8.000 apps mediante Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 305,
    name: 'Slack',
    description: 'Recibe avisos al instante en Slack cuando se envía un formulario.',
    link: lp('/integrations/slack/'),
  },
]
const c6_title = [
  {
    id: 5246,
    text: 'Preguntas frecuentes sobre la integración con Stripe',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2817,
    header: '¿Qué hace la integración con Stripe?',
    body: 'Agrega a tu formulario un paso de pago seguro con Stripe, para que puedas cobrar productos, servicios, donaciones o inscripciones como parte del envío.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2814,
    header: '¿Cómo agrego pagos con Stripe a un formulario?',
    body: 'Agrega Stripe desde Integraciones → Pago e inicia sesión para conectarlo. Luego agrega un campo de cálculo para el total, coloca el elemento de pago de Stripe vinculado con @, elige una moneda y publica.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2813,
    header: '¿El monto puede cambiar según las respuestas?',
    body: 'Sí. Vincula el monto del pago a un campo de cálculo y se actualizará de forma dinámica según las cantidades, los artículos elegidos o las opciones.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2815,
    header: '¿Qué monedas se admiten?',
    body: 'Puedes cobrar en USD, CAD, EUR y otras monedas principales, que eliges en cada campo de pago.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2816,
    header: '¿Cómo hago pruebas antes de empezar a cobrar?',
    body: 'Usa el modo de prueba de Stripe para hacer transacciones de ejemplo y verificar tus cálculos con distintas combinaciones de artículos antes de activar los pagos reales.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2818,
    header: '¿Qué es Formester?',
    body: 'Formester es un creador de formularios online para hacer formularios, encuestas y quizzes con un editor de arrastrar y soltar o con IA. Se conecta con las herramientas que tu equipo ya usa, como Google Sheets, Slack, HubSpot, Zapier y más, para que los datos de tus formularios lleguen a donde los necesitas.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1840,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1841,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formulario de pago con Stripe: integración | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/formulario-de-pago-stripe/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:12.576Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Cobra con Stripe de forma segura dentro de tus formularios. Totales dinámicos, varias monedas y checkout personalizable, listo en minutos con Formester.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulario de pago con Stripe: integración | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/formulario-de-pago-stripe/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulario de pago con Stripe: integración | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Cobra con Stripe de forma segura dentro de tus formularios. Totales dinámicos, varias monedas y checkout personalizable, listo en minutos con Formester.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Integración de Formester con Stripe',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/formulario-de-pago-stripe/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulario de pago con Stripe: integración | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Cobra con Stripe de forma segura dentro de tus formularios. Totales dinámicos, varias monedas y checkout personalizable, listo en minutos con Formester.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integración de Formester con Stripe',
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
      content: ['integración Stripe', 'formulario de pago Stripe', 'cobrar con Stripe', 'Formester Stripe'],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c6_faqList.map((faq) => ({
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
      { '@type': 'ListItem', position: 3, name: 'Stripe', item: 'https://formester.com/es/formulario-de-pago-stripe/' },
    ],
  },
])
</script>
