<template>
  <div>
    <HeroV2
      description="Conecta tus formularios con HubSpot: cada envío crea o actualiza un contacto, con tus campos asignados a las propiedades correctas. Sin exportar, sin copiar y pegar y sin perder leads."
      trustText="✓ Integración nativa · ✓ Asignación de campos incluida · ✓ Lista en minutos"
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
      description="Conéctalos una vez y tu pipeline de ventas se llena solo con cada formulario."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Conecta tus formularios con HubSpot en 3 pasos"
      description="Autentícate, asigna tus campos y deja que el pipeline se llene solo."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Los testimonios se tradujeron del inglés."
      :heading="c4_heading"
      :testimonials="c4_testimonials"
      class="page-component-item"
    />

    <IntegrationsGrid title="Explora más integraciones" :integrations="c5_integrations" class="page-component-item" />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Llena tu pipeline de HubSpot automáticamente"
      description="Conecta tus formularios con HubSpot y no vuelvas a copiar un lead a mano."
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
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/hubspot.png' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Contactos · HubSpot</span></div><div style='padding:12px 14px;'><div style='display:flex;align-items:center;gap:10px;margin-bottom:9px;'><span style='width:34px;height:34px;border-radius:50%;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>JK</span><div><div style='font-size:12px;font-weight:700;color:#101828;'>Jonas Keller</div><div style='font-size:10px;color:#697586;'>jonas@verge.dev</div></div><span style='margin-left:auto;'><span style='display:inline-flex;font-size:9.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;line-height:1;'>Contacto nuevo</span></span></div><div class='iw__anim' style='border:1px solid #eaecf0;border-radius:8px;'><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Origen del lead</span><span style='color:#101828;font-weight:500;text-align:right;'>Formulario de Formester</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Etapa del ciclo de vida</span><span style='color:#101828;font-weight:500;text-align:right;'>Lead</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Teléfono</span><span style='color:#101828;font-weight:500;text-align:right;'>+1 (415) 555-0182</span></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Contacto creado<small>ahora mismo · Jonas Keller</small></span></div></div></div>"
const c0_title = [
  {
    id: 5182,
    text: 'Convierte los envíos de formularios en contactos de ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5183,
    text: 'HubSpot',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1798,
    link: 'https://help.formester.com/en/article/hubspot-crm-integration-7n4t91/',
    text: 'Ver la guía (en inglés)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1799,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 169,
  text: 'HubSpot CRM',
  tag: 'Integraciones',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5178,
    text: 'Los leads llegan a tu CRM ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5179,
    text: 'en un abrir y cerrar de ojos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 871,
    tag: 'Velocidad',
    tagColor: 'violet',
    title: 'Captura de leads al instante',
    body: 'Los envíos nuevos se convierten en contactos de HubSpot en cuanto llegan, listos para darles seguimiento.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 873,
    tag: 'Precisión',
    tagColor: 'blue',
    title: 'Campos asignados a tu manera',
    body: 'Asigna una sola vez los campos del formulario a las propiedades de HubSpot, nombre con nombre y correo con correo, y cada registro llega limpio.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 872,
    tag: 'Sin duplicados',
    tagColor: 'green',
    title: 'Crea o actualiza',
    body: 'Los contactos existentes se actualizan en lugar de duplicarse, según tu asignación de campos.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 874,
    tag: 'Pipeline',
    tagColor: 'amber',
    title: 'Datos listos para ventas',
    body: 'Tu equipo trabaja los leads en HubSpot como siempre, y el formulario se encarga de ingresar los datos.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 307,
    title: 'Agrega HubSpot desde la pestaña Automatizar',
    description: 'Abre tu formulario, ve a Automatizar → Integraciones → HubSpot y haz clic en Conectar.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Respuesta automática</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integraciones</span><span>Webhooks</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/hubspot.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>HubSpot CRM</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Sincroniza automáticamente los datos de tu formulario con HubSpot CRM.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Agregar integración</span></div></div></div></div>",
    image: null,
  },
  {
    id: 305,
    title: 'Conecta tu cuenta y asigna los campos',
    description:
      'Agrega tu cuenta de HubSpot, elige qué crear (por ejemplo, un contacto) y asigna cada campo del formulario a una propiedad de HubSpot.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Asignación de campos</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Nombre completo</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Nombre del contacto</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Correo de trabajo</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Correo</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Teléfono</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Número de teléfono</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Sincronizar</span></div></div></div></div>",
    image: null,
  },
  {
    id: 306,
    title: 'Publica y prueba',
    description: 'Publica los cambios, envía una respuesta de prueba y mira cómo aparece el contacto en HubSpot.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:7px 13px;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg>Contacto creado en HubSpot</div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_heading = []
const c4_testimonials = [
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y varios me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar, ¡y es muy cómodo de usar! ¡Lo recomiendo mucho!',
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
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace bien lo que tiene que hacer.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
]
const c5_integrations = [
  {
    id: 236,
    name: 'GoHighLevel',
    description: 'Sincroniza los envíos de tus formularios con tu CRM de GoHighLevel automáticamente.',
    link: lp('/integrations/gohighlevel/'),
  },
  {
    id: 235,
    name: 'Google Sheets',
    description: 'Sincroniza cada envío de formulario con Google Sheets en tiempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 237,
    name: 'Slack',
    description: 'Recibe avisos al instante en Slack cuando se envía un formulario.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 238,
    name: 'Zapier',
    description: 'Conecta tus formularios con más de 8.000 apps mediante Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 239,
    name: 'Mailchimp',
    description: 'Agrega o actualiza contactos en tu público de Mailchimp con los envíos de tus formularios.',
    link: lp('/integrations/mailchimp/'),
  },
  {
    id: 240,
    name: 'Pipedrive',
    description: 'Manda los envíos de tus formularios a Pipedrive como personas y tratos vinculados.',
    link: lp('/integrations/pipedrive/'),
  },
]
const c6_title = [
  {
    id: 5180,
    text: 'Preguntas frecuentes sobre la integración con HubSpot',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2757,
    header: '¿Qué hace la integración con HubSpot CRM?',
    body: 'Lleva cada envío de formulario a tu cuenta de HubSpot y crea o actualiza un contacto, con los campos del formulario asignados a las propiedades de HubSpot.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2758,
    header: '¿Cómo conecto HubSpot con mi formulario?',
    body: 'Abre la pestaña Automatizar del formulario, ve a Integraciones → HubSpot, haz clic en Conectar y autentícate, elige qué crear, asigna tus campos y luego guarda, sincroniza y publica.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2759,
    header: '¿Puedo controlar a dónde va cada campo?',
    body: 'Sí. Durante la configuración asignas cada campo del formulario a una propiedad de HubSpot, así los registros llegan tal como tu equipo los espera.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2760,
    header: '¿Creará contactos duplicados?',
    body: 'Los contactos se crean o se actualizan según tu asignación de campos, así que los existentes se actualizan en lugar de duplicarse.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2762,
    header: '¿Qué hago si la sincronización deja de funcionar?',
    body: 'Vuelve a conectar la integración desde la pestaña Automatizar. Tus envíos siempre quedan guardados de forma segura en Formester.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2761,
    header: '¿Qué es Formester?',
    body: 'Formester es un creador de formularios online para hacer formularios, encuestas y quizzes con un editor de arrastrar y soltar o con IA. Se conecta con las herramientas que tu equipo ya usa, como Google Sheets, Slack, HubSpot, Zapier y más, para que los datos de tus formularios lleguen a donde los necesitas.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1796,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1797,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formularios para HubSpot: integración con tu CRM | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/formularios-hubspot/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:16:53.540Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Lleva los envíos de tus formularios directo a HubSpot CRM. Crea contactos automáticamente con los campos asignados, sin código y en pocos minutos.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formularios para HubSpot: integración con tu CRM | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/formularios-hubspot/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formularios para HubSpot: integración con tu CRM | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Lleva los envíos de tus formularios directo a HubSpot CRM. Crea contactos automáticamente con los campos asignados, sin código y en pocos minutos.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Integración de Formester con HubSpot CRM',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/formularios-hubspot/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formularios para HubSpot: integración con tu CRM | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Lleva los envíos de tus formularios directo a HubSpot CRM. Crea contactos automáticamente con los campos asignados, sin código y en pocos minutos.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integración de Formester con HubSpot CRM',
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
        'integración HubSpot',
        'formularios HubSpot',
        'formulario de captura de leads para HubSpot',
        'Formester HubSpot',
      ],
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
      { '@type': 'ListItem', position: 3, name: 'HubSpot CRM', item: 'https://formester.com/es/formularios-hubspot/' },
    ],
  },
])
</script>
