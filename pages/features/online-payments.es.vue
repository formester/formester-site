<template>
  <div>
    <HeroV2
      description="Crea un formulario de pago: añade un campo de pago a cualquier formulario y cobra con Stripe, PayPal o Authorize.Net. Checkout seguro y compatible con PCI, sin comisiones extra de Formester."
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
      label="Organizaciones líderes confían en nosotros"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Qué incluye"
      description="Crea el formulario, cobra el pago y gestiona el pedido, todo en un solo lugar, sin juntar varias herramientas."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      heading="Pagos seguros en los que tus clientes pueden confiar"
      :stats="c3_stats"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="Cómo funciona" :title="c4_title" :rows="c4_rows" class="page-component-item" />

    <CardGrid
      eyebrow="Casos de uso reales"
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Los testimonios se tradujeron del inglés."
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Empieza a cobrar en tus formularios"
      description="Añade un campo de pago, conecta Stripe, PayPal o Authorize.Net y publica."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import { USER_COUNT } from '@/constants/userCount.es'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_mockupHtml =
  "<div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Pago</span></div><div style='padding:18px;text-align:left;'><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;'><span>Entrada al taller × 1</span><span style='color:#101828;'>US$50,00</span></div><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;border-bottom:1px solid #eaecf0;'><span>Material adicional</span><span style='color:#101828;'>US$20,00</span></div><div style='display:flex;justify-content:space-between;align-items:center;padding:11px 0;'><span style='font-size:13px;font-weight:600;color:#101828;'>Total</span><span style='font-size:18px;font-weight:700;color:#6434d0;letter-spacing:-.02em;'>US$70,00</span></div><div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;margin-bottom:10px;'><span style='width:26px;height:18px;border-radius:4px;background:linear-gradient(135deg,#6434d0,#7c4ce0);'></span><span style='font-size:13px;color:#101828;letter-spacing:1px;'>•••• •••• •••• 4242</span><span style='margin-left:auto;font-size:12px;color:#98a2b3;'>12/26</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Pagar US$70,00</div><div style='display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:11px;color:#697586;'><span style='font-weight:600;color:#475467;'>Stripe</span><span>·</span><span style='font-weight:600;color:#475467;'>PayPal</span><span>·</span><span style='font-weight:600;color:#475467;'>Authorize.net</span><span style='margin-left:4px;color:#027a48;'>· Cumple con PCI</span></div></div></div>"
const c0_title = [
  {
    id: 4824,
    text: 'Crea un formulario de pago ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4825,
    text: 'y cobra sin salir de él',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1586,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1587,
    link: 'https://youtu.be/y1yigKeFmF4',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 93,
  text: 'Pagos online',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4818,
    text: 'Automatiza el cobro de pagos y el',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4819,
    text: 'procesamiento de pedidos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 633,
    tag: 'Pasarelas',
    tagColor: 'violet',
    title: 'Stripe, PayPal y Authorize.Net',
    body: 'Conecta en minutos la pasarela que ya usas y empieza a recibir pagos seguros desde cualquier lugar del mundo.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/stripe.svg' width='22' height='22' alt='Stripe' style='border-radius:5px;'/>Stripe<span style='margin-left:auto;font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Conectado</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/paypal.svg' width='22' height='22' alt='PayPal' style='border-radius:5px;'/>PayPal</div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/authorize-net.webp' width='22' height='22' alt='Authorize.net' style='border-radius:5px;'/>Authorize.net</div></div>",
    icon: null,
  },
  {
    id: 634,
    tag: 'Todo en uno',
    tagColor: 'blue',
    title: 'Formularios, pagos y pedidos juntos',
    body: 'Crea el formulario, cobra el pago y gestiona el pedido sin saltar de una herramienta a otra.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;color:#6434d0;display:flex;align-items:center;justify-content:center;font-weight:700;'>F</span><span style='font-size:18px;color:#d0d5dd;'>→</span><span style='width:30px;height:30px;border-radius:8px;background:#eff8ff;color:#175cd3;display:flex;align-items:center;justify-content:center;font-weight:700;'>$</span><span style='font-size:12px;color:#697586;margin-left:4px;'>Formulario → Pago → Pedido</span></div>",
    icon: null,
  },
  {
    id: 635,
    tag: 'Seguimiento',
    tagColor: 'green',
    title: 'Sigue los pagos en tiempo real',
    body: 'Revisa cada transacción, detecta los pagos fallidos y controla tu flujo de caja desde un solo panel.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#101828;'><span>Acme Co</span><span>US$70,00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Pagado</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#697586;'><span>J. Lee</span><span>US$50,00</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Fallido</span></div></div>",
    icon: null,
  },
]
const c3_stats = [
  {
    id: 100,
    value: '3',
    label: 'pasarelas: Stripe, PayPal y Authorize.Net',
  },
  {
    id: 98,
    value: 'PCI',
    label: 'checkout compatible',
  },
  {
    id: 99,
    value: 'US$0',
    label: 'de comisiones extra de Formester',
  },
  {
    id: 101,
    value: `${USER_COUNT}+`,
    label: 'usuarios en todo el mundo',
  },
]
const c4_title = [
  {
    id: 4816,
    text: 'Cómo crear un formulario de pago: del campo al',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4817,
    text: 'pago completo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 98,
    kicker: 'Crea',
    title: 'Añade un campo de pago a cualquier formulario',
    body: 'Agrega un elemento de pago a un formulario nuevo o existente, define el monto o deja que quien responde lo elija, y elige tu pasarela.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='display:flex;align-items:center;gap:9px;margin-bottom:11px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:8px;padding:5px 10px;'>+ Agregar elementos</span><span style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#98a2b3;'>Pago</span></div><div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;box-shadow:0 4px 12px rgba(100,52,208,.18);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Stripe<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Arrastrando</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Paypal</div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Authorize.net</div></div><div style='text-align:center;color:#b9a6ec;font-size:18px;line-height:1;margin:9px 0;'>↓</div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 12px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:11px;color:#697586;margin-bottom:7px;'>Monto a pagar</div><div style='display:flex;align-items:center;gap:7px;'><span style='font-size:12.5px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 9px;'>USD ▾</span><span style='flex:1;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 10px;'>90,00</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:7px 16px;'>Pagar</span></div></div></div>",
  },
  {
    id: 99,
    kicker: 'Gestiona',
    title: 'Sigue y concilia cada transacción',
    body: 'Cada envío incluye el estado del pago, el monto y la pasarela, así que conciliar es solo mirar tu panel.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#697586;margin-bottom:10px;'>Pagos</div><div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Taller · Acme</span><span style='font-weight:600;'>US$70,00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Pagado</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Donación · M. Roe</span><span style='font-weight:600;'>US$25,00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Pagado</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#697586;'><span>Pedido · J. Lee</span><span style='font-weight:600;'>US$50,00</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Fallido</span></div></div></div>",
  },
]
const c5_title = [
  {
    id: 4822,
    text: 'Para qué cobran',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4823,
    text: 'los equipos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 636,
    tag: 'Eventos',
    tagColor: 'blue',
    title: 'Registro a eventos',
    body: 'Cobra las entradas y las cuotas de inscripción en el momento en que alguien se registra, sin un paso de pago aparte.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 639,
    tag: 'Pedidos',
    tagColor: 'green',
    title: 'Pedidos de productos',
    body: 'Convierte un formulario de pedido en un checkout con Stripe, PayPal o Authorize.Net y procesa más pedidos online.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 637,
    tag: 'Membresías',
    tagColor: 'violet',
    title: 'Renovaciones de membresía',
    body: 'Deja que los miembros renueven y paguen en un solo formulario, para que las suscripciones estén al día sin tanto ir y venir.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 638,
    tag: 'Organizaciones sin fines de lucro',
    tagColor: 'amber',
    title: 'Recaudación de donaciones',
    body: 'Recibe donaciones online seguras y ofrece a quienes te apoyan una forma rápida y confiable de donar.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 640,
    tag: 'Servicios',
    tagColor: 'rose',
    title: 'Solicitudes de servicio',
    body: 'Cobra junto con la solicitud, para que los clientes reserven y paguen en un solo paso.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4820,
    text: 'Así cobran los negocios con Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, comentarios y encuestas, y no podría ser más sencillo.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Llevaba mucho tiempo buscando un producto para enviar newsletters y encuestas a mi base de datos. Probé muchos tipos de software y varios me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y se usa sin ningún problema. ¡Lo recomiendo mucho!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estoy migrando mis formularios desde Paperform, donde fui usuaria por más de 4 años. ¡Hasta ahora me encanta el software! Ya reemplacé los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo con formularios de Formester.',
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester es una de las mejores herramientas de encuestas subestimadas que hay… Es muy personalizable… Su soporte es excelente… Se la recomiendo totalmente a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no son desarrolladores y lo bastante sofisticado para quienes sí lo son. Poder elegir entre simplicidad y complejidad es una de las fortalezas de este producto. Además, el fundador está disponible para resolver preguntas y dudas, algo que no pasa todos los días.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma tiene muchísimas funciones… Lo que realmente los distingue es su excelente servicio al cliente (suelen responder en 10 minutos). El precio también es muy razonable… ¡Muy recomendado!\n',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
      },
    },
  },
]
const c7_title = [
  {
    id: 4821,
    text: 'Preguntas frecuentes sobre pagos online',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2405,
    header: '¿Cómo cobro pagos en un formulario?',
    body: 'Agrega un elemento de pago a cualquier formulario, conecta tu pasarela (Stripe, PayPal o Authorize.Net), define el monto y publica. Quien responde paga al enviar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2401,
    header: '¿Qué pasarelas de pago son compatibles?',
    body: 'Formester es compatible con Stripe, PayPal y Authorize.Net, así que puedes usar el procesador que ya tienes.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2402,
    header: '¿Formester cobra comisiones extra por transacción?',
    body: 'No. Formester no añade ninguna comisión por transacción: solo pagas la tarifa de procesamiento estándar de tu proveedor de pagos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2400,
    header: '¿Los pagos son seguros y cumplen con PCI?',
    body: 'Sí. Los pagos se procesan a través de tu pasarela con un checkout seguro y compatible con PCI, así que los datos de la tarjeta los maneja el proveedor y no se guardan en tu formulario.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2403,
    header: '¿Qué puedo cobrar con un formulario de pago?',
    body: 'Todo lo que puedas poner en un formulario: cuotas de eventos e inscripciones, pedidos de productos, donaciones, renovaciones de membresía y solicitudes de servicio de pago.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2404,
    header: '¿Puedo cobrar pagos online en el plan gratuito?',
    body: 'Sí, puedes empezar a cobrar gratis. Solo pagas las comisiones de procesamiento estándar de tu pasarela de pago.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1584,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1585,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Crear formulario de pago online con Stripe y PayPal',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/crear-formulario-de-pago/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:47.584Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Crea un formulario de pago y cobra con Stripe, PayPal o Authorize.Net. Checkout seguro y compatible con PCI, sin comisiones extra de Formester.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Crear formulario de pago online con Stripe y PayPal',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/crear-formulario-de-pago/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Crear formulario de pago online con Stripe y PayPal',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Crea un formulario de pago y cobra con Stripe, PayPal o Authorize.Net. Checkout seguro y compatible con PCI, sin comisiones extra de Formester.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/crear-formulario-de-pago/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Crear formulario de pago online con Stripe y PayPal',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Crea un formulario de pago y cobra con Stripe, PayPal o Authorize.Net. Checkout seguro y compatible con PCI, sin comisiones extra de Formester.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    url: 'https://formester.com',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
    '@type': 'Organization',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        name: '¿Cómo cobro pagos en un formulario?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Agrega un elemento de pago a cualquier formulario, conecta tu pasarela (Stripe, PayPal o Authorize.Net), define el monto y publica. Quien responde paga al enviar.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Qué pasarelas de pago son compatibles?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Formester es compatible con Stripe, PayPal y Authorize.Net, así que puedes usar el procesador que ya tienes.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Formester cobra comisiones extra por transacción?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'No. Formester no añade ninguna comisión por transacción: solo pagas la tarifa de procesamiento estándar de tu proveedor de pagos.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Los pagos son seguros y cumplen con PCI?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Los pagos se procesan a través de tu pasarela con un checkout seguro y compatible con PCI, así que los datos de la tarjeta los maneja el proveedor y no se guardan en tu formulario.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Qué puedo cobrar con un formulario de pago?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Todo lo que puedas poner en un formulario: cuotas de eventos e inscripciones, pedidos de productos, donaciones, renovaciones de membresía y solicitudes de servicio de pago.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo cobrar pagos online en el plan gratuito?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí, puedes empezar a cobrar gratis. Solo pagas las comisiones de procesamiento estándar de tu pasarela de pago.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
