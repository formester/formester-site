<template>
  <div>
    <HeroV2
      description="Con la integración de Formester con Slack, cada envío nuevo se publica directo en el canal o mensaje directo que elijas. Tu equipo responde en minutos, no en días."
      trustText="✓ Integración nativa · ✓ En un canal o mensaje directo · ✓ Lista en minutos"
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
      description="Deja de revisar paneles. Los envíos llegan al lugar donde tu equipo ya conversa."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Configura las notificaciones en Slack en 4 pasos"
      description="Conéctalo una vez y administra todas las notificaciones de tus formularios desde la app de Formester en Slack."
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
      heading="Lleva los avisos de tus formularios a donde está tu equipo"
      description="Conecta Slack en minutos y no vuelvas a perderte un envío."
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
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/slack.png' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>#leads-nuevos · Slack</span></div><div style='padding:12px 14px;'><div style='font-size:10px;font-weight:700;color:#697586;margin-bottom:8px;'># leads-nuevos</div><div style='display:flex;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><img src='/formester-icon.svg' alt='' style='width:17px;'/></span><div style='flex:1;'><div style='font-size:11px;'><b style='color:#101828;'>Formester</b> <span style='font-size:9px;color:#98a2b3;'>APP · ahora mismo</span></div><div class='iw__anim' style='border:1px solid #eaecf0;border-left:3px solid #6434d0;border-radius:8px;padding:8px 11px;margin-top:6px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:4px;'>Envío nuevo: Formulario de contacto</div><div style='font-size:10.5px;color:#475467;line-height:1.6;'>Nombre&nbsp;&nbsp;<b>Jonas Keller</b><br/>Correo&nbsp;&nbsp;<b>jonas@verge.dev</b><br/>Plan&nbsp;&nbsp;<b>Team</b></div></div></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Mensaje publicado<small>ahora mismo · #leads-nuevos</small></span></div></div></div>"
const c0_title = [
  {
    id: 5239,
    text: 'Recibe un aviso en ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5241,
    text: 'Slack',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5240,
    text: ' con cada envío de formulario',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1839,
    link: 'https://help.formester.com/en/article/slack-integration-aierxk/',
    text: 'Ver la guía (en inglés)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1838,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 179,
  text: 'Slack',
  tag: 'Integraciones',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5237,
    text: 'Tu equipo se entera ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5236,
    text: 'al instante',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 911,
    tag: 'Velocidad',
    tagColor: 'violet',
    title: 'Responde en minutos',
    body: 'Los leads, solicitudes y registros aparecen en Slack en cuanto se envían. Un seguimiento más rápido cierra más ventas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 912,
    tag: 'Visibilidad',
    tagColor: 'blue',
    title: 'Todo el equipo lo ve',
    body: 'Publica en un canal compartido para que nada dependa de que una sola persona revise su bandeja.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 913,
    tag: 'Destino',
    tagColor: 'green',
    title: 'Canal o mensaje directo',
    body: 'Envía los avisos de cada formulario al canal correcto, o directo a una persona como mensaje directo.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 914,
    tag: 'Cero esfuerzo',
    tagColor: 'amber',
    title: 'Sin revisar a mano',
    body: 'Ya no hace falta actualizar la página de resultados. Cada envío se anuncia solo.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 341,
    title: 'Agrega Slack desde tu panel',
    description: 'Desde tu panel, abre Integraciones → Mensajería, busca Slack y haz clic en Agregar integración.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Todas</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Mensajería</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/slack.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Slack</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Recibe avisos al instante en tu canal con cada envío nuevo.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Agregar integración</span></div></div></div></div>",
    image: null,
  },
  {
    id: 339,
    title: 'Conecta tu espacio de trabajo de Slack',
    description:
      'Elige qué organización de Formester quieres conectar, haz clic en Conectar con Slack y permite el acceso de la app de Formester en Slack.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Elige una organización</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Organización</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>Organización de Acme Inc<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Conectar con Slack</span></div></div></div></div>",
    image: null,
  },
  {
    id: 338,
    title: 'Abre la app de Formester en Slack',
    description: 'En Slack, abre la app de Formester y ve a Administrar notificaciones.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='display:flex;align-items:center;gap:8px;margin-bottom:9px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;'><img src='/formester-icon.svg' alt='' style='width:13px;'/></span><span style='font-size:12px;font-weight:700;color:#101828;'>Formester</span><span style='font-size:8.5px;font-weight:700;color:#697586;background:#f2f4f7;border-radius:4px;padding:2px 5px;line-height:1;'>APP</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:7px;'>Administrar notificaciones</div><div style='display:flex;justify-content:space-between;align-items:center;border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;margin-bottom:8px;'>Formulario de contacto<span style='color:#697586;'>→&nbsp;# leads-nuevos</span></div><span style='display:inline-flex;font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 14px;line-height:1;'>+ Agregar notificación</span></div></div></div>",
    image: null,
  },
  {
    id: 340,
    title: 'Agrega una notificación',
    description:
      'Haz clic en Agregar notificación e indica dos cosas: qué formulario y qué chat o canal debe recibir sus envíos. Desde ese momento, las respuestas nuevas se publican automáticamente.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Agregar notificación</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Seleccionar formulario</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>Formulario de contacto<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Mandar los envíos a</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'># leads-nuevos<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Agregar</span></div></div></div></div>",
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
    id: 294,
    name: 'Google Sheets',
    description: 'Sincroniza cada envío de formulario con Google Sheets en tiempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 295,
    name: 'Zapier',
    description: 'Conecta tus formularios con más de 8.000 apps mediante Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 296,
    name: 'HubSpot CRM',
    description: 'Lleva los leads nuevos de tus formularios a HubSpot CRM al instante.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 297,
    name: 'Webhook',
    description: 'Envía los datos de tus formularios a cualquier herramienta al instante con webhooks.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 298,
    name: 'Asana',
    description: 'Crea tareas en Asana automáticamente con los envíos de tus formularios.',
    link: lp('/integrations/asana/'),
  },
  {
    id: 299,
    name: 'Monday.com',
    description: 'Manda los envíos de tus formularios a tus tableros de Monday.com automáticamente.',
    link: lp('/integrations/monday/'),
  },
]
const c6_title = [
  {
    id: 5238,
    text: 'Preguntas frecuentes sobre la integración con Slack',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2812,
    header: '¿Qué hace la integración con Slack?',
    body: 'Publica un mensaje en el canal o mensaje directo de Slack que elijas cada vez que alguien envía tu formulario, para que tu equipo pueda reaccionar de inmediato.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2808,
    header: '¿Cómo conecto Slack con mi formulario?',
    body: 'Desde tu panel, abre Integraciones → Mensajería y haz clic en Agregar integración debajo de Slack. Elige tu organización de Formester, permite el acceso en Slack, luego abre la app de Formester en Slack y agrega una notificación: selecciona el formulario y el chat o canal que debe recibirla.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2809,
    header: '¿Puedo enviar distintos formularios a distintos canales?',
    body: 'Sí. Cada notificación une un formulario con un chat o canal, y puedes agregar todas las notificaciones que necesites desde la app de Formester en Slack.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2810,
    header: '¿Qué hago si dejan de aparecer los avisos?',
    body: 'Revisa tus notificaciones en la app de Formester en Slack o vuelve a conectar la integración desde la página Integraciones de tu panel. En cualquier caso, tus envíos siempre quedan guardados de forma segura en Formester.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2811,
    header: '¿Qué es Formester?',
    body: 'Formester es un creador de formularios online para hacer formularios, encuestas y quizzes con un editor de arrastrar y soltar o con IA. Se conecta con las herramientas que tu equipo ya usa, como Google Sheets, Slack, HubSpot, Zapier y más, para que los datos de tus formularios lleguen a donde los necesitas.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1836,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1837,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Integración con Slack para formularios online | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/integracion-slack/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:10.523Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Recibe notificaciones en Slack con cada envío de formulario, en cualquier canal o mensaje directo. Sin código: conecta Formester con Slack en unos dos minutos.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Integración con Slack para formularios online | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/integracion-slack/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Integración con Slack para formularios online | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Recibe notificaciones en Slack con cada envío de formulario, en cualquier canal o mensaje directo. Sin código: conecta Formester con Slack en unos dos minutos.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Integración de Formester con Slack',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/integracion-slack/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Integración con Slack para formularios online | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Recibe notificaciones en Slack con cada envío de formulario, en cualquier canal o mensaje directo. Sin código: conecta Formester con Slack en unos dos minutos.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integración de Formester con Slack',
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
      content: ['integración Slack', 'notificaciones Slack', 'avisos en Slack para formularios', 'Formester Slack'],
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
      { '@type': 'ListItem', position: 3, name: 'Slack', item: 'https://formester.com/es/integracion-slack/' },
    ],
  },
])
</script>
