<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="✓ Integración nativa · ✓ Disponible en el plan Free · ✓ Lista en 2 minutos"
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
      description="Deja de copiar respuestas a mano. Formester mantiene un registro ordenado y al día en la hoja de cálculo que tu equipo ya usa."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Conecta tu formulario a Google Sheets en 3 pasos"
      description="Del formulario a la hoja de cálculo en unos dos minutos. Sin código y sin Zapier."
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
      heading="Sincroniza tus formularios con Google Sheets hoy"
      description="Conéctalos en minutos con el plan gratis. Sigue la guía paso a paso y empieza a recopilar datos ordenados automáticamente."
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

const c0_description =
  'Conecta tu formulario de Formester a Google Sheets y cada envío llega solo a tu hoja de cálculo, sin copiar datos a mano ni exportar archivos CSV. Configúralo en menos de dos minutos.'
const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle> .gsw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .gsw *{box-sizing:border-box;} .gsw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .gsw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .gsw__logo img{width:30px;height:30px;object-fit:contain;} .gsw__flow{display:flex;align-items:center;gap:5px;} .gsw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:gswd 1.6s linear infinite;} .gsw__dot:nth-child(2){animation-delay:.2s}.gsw__dot:nth-child(3){animation-delay:.4s} @keyframes gswd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .gsw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .gsw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .gsw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .gsw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r{display:grid;grid-template-columns:34px 1.2fr 1.5fr .9fr;font-size:11.5px;color:#475467;border-bottom:1px solid #f2f4f7;} .gsw__r>span{padding:8px 11px;border-right:1px solid #f2f4f7;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r>span:first-child{background:#f9fafb;color:#98a2b3;text-align:center;font-weight:600;} .gsw__r>span:last-child{border-right:none;} .gsw__r--head>span{background:#e7f4ec;color:#0f6b3c;font-weight:700;font-size:11px;} .gsw__r--head>span:first-child{background:#e7f4ec;color:#0f6b3c;} .gsw__r--new>span{background:#f2fbf6;color:#101828;} .gsw__r--new>span:first-child{color:#0f6b3c;} .gsw__r--new{animation:gswnew 5s ease-in-out infinite;} @keyframes gswnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} .gsw__tabs{display:flex;align-items:stretch;gap:1px;padding:0 10px;background:#fff;border-top:1px solid #e7eaee;} .gsw__plus{display:inline-flex;align-items:center;justify-content:center;width:16px;color:#5f6368;font-size:13px;line-height:1;margin-right:5px;} .gsw__tabs span.tab{display:inline-flex;align-items:center;font-size:10px;padding:7px 11px;color:#5f6368;line-height:1;} .gsw__tabs .on{background:#e4e9f7;color:#1f2a50;font-weight:700;} .gsw__caret{font-size:7px;margin-left:5px;color:#44507e;} @media(max-width:600px){.gsw__toast{right:-4px !important;bottom:-30px !important;}} .gsw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:gswnew 5s ease-in-out infinite;} .gsw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .gsw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} \u003C/style> <div class='gsw'> <div class='gsw__pair'> <span class='gsw__logo'><img src='/formester-icon.svg' alt='Formester'/></span> <span class='gsw__flow'><span class='gsw__dot'></span><span class='gsw__dot'></span><span class='gsw__dot'></span></span> <span class='gsw__logo'><img src='/integrations/google-sheets.png' alt='Google Sheets'/></span> </div> <div class='gsw__win'> <div class='gsw__bar'><span class='gsw__cdot' style='background:#ff6058'></span><span class='gsw__cdot' style='background:#ffbd2e'></span><span class='gsw__cdot' style='background:#27c93f'></span><span class='gsw__title'>Inscripciones al evento · Google Sheets</span></div> <div class='gsw__r gsw__r--head'><span></span><span>Nombre</span><span>Correo</span><span>Entrada</span></div> <div class='gsw__r'><span>1</span><span>Priya Sharma</span><span>priya@lumen.co</span><span>Estándar</span></div> <div class='gsw__r'><span>2</span><span>Daniel Reyes</span><span>daniel@corewave.io</span><span>VIP</span></div> <div class='gsw__r'><span>3</span><span>Mia Okafor</span><span>mia@habitat.org</span><span>Estándar</span></div> <div class='gsw__r gsw__r--new'><span>4</span><span>Jonas Keller</span><span>jonas@verge.dev</span><span>VIP</span></div> <div class='gsw__tabs'><span class='gsw__plus'>+</span><span class='tab on'>Respuestas<span class='gsw__caret'>&#9662;</span></span><span class='tab'>Resumen</span></div> </div> <div class='gsw__toast'><span class='gsw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Nueva respuesta sincronizada<small>ahora mismo · fila 4</small></span></div> </div></div>"
const c0_title = [
  {
    id: 5164,
    text: 'Envía las respuestas de tus formularios a ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5165,
    text: 'Google Sheets',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1786,
    link: 'https://help.formester.com/en/article/google-sheets-integration-qd98d2/',
    text: 'Ver la guía (en inglés)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1787,
    link: 'https://youtu.be/Hdezp07UgDo',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 166,
  text: 'Google Sheets',
  tag: 'Integraciones',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5161,
    text: 'Los datos de tu formulario, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5160,
    text: 'ordenados automáticamente',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 859,
    tag: 'Sincronización en tiempo real',
    tagColor: 'violet',
    title: 'Datos sincronizados al instante',
    body: 'Cada respuesta llega a Google Sheets en cuanto se envía, así tus datos están siempre al día sin copiarlos a mano.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 860,
    tag: 'Seguimiento de leads',
    tagColor: 'blue',
    title: 'Seguimiento de leads en vivo',
    body: 'Organiza consultas, solicitudes de demo y registros en una hoja de cálculo en vivo para dar seguimiento más rápido y tener un pipeline ordenado.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 861,
    tag: 'Precisión',
    tagColor: 'green',
    title: 'Registros sin errores',
    body: 'Evita errores de escritura y datos perdidos: los envíos sincronizados crean filas precisas y ordenadas, sin errores humanos.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 862,
    tag: 'Reportes',
    tagColor: 'amber',
    title: 'Reportes automáticos',
    body: 'Analiza las respuestas al instante con fórmulas, tablas dinámicas y paneles, sin exportar datos a mano.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 297,
    title: 'Agrega Google Sheets desde la pestaña Automatizar',
    description:
      'Abre tu formulario, ve a Automatizar → Integraciones, busca Google Sheets y haz clic en Agregar integración.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Respuesta automática</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integraciones</span><span>Webhooks</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/google-sheets.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Google Sheets</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Sincroniza automáticamente los datos de tu formulario con la hoja de cálculo.</div><div style='display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#697586;text-decoration:underline;'>Ver tutorial</span><span style='color:#6434d0;font-weight:700;'>+ Agregar integración</span></div></div></div></div>",
    image: null,
  },
  {
    id: 298,
    title: 'Conecta tu cuenta de Google',
    description:
      'Elige una cuenta o agrega una nueva: inicia sesión con Google y permite el acceso una sola vez. Sin claves de API ni código.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:6px;'>Cuenta de Google</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#697586;display:flex;justify-content:space-between;align-items:center;'>Seleccionar cuenta de Google<span style='font-size:8px;color:#697586;'>&#9650;</span></div><div style='border:1px solid #eaecf0;border-radius:8px;margin-top:6px;overflow:hidden;box-shadow:0 4px 10px rgba(15,14,26,.05);'><div style='padding:8px 11px;font-size:10.5px;color:#101828;border-bottom:1px solid #f2f4f7;'>tu@empresa.com</div><div style='padding:8px 11px;font-size:10.5px;color:#6434d0;font-weight:700;'>+ Agregar una cuenta nueva</div></div></div></div>",
    image: null,
  },
  {
    id: 296,
    title: 'Elige una hoja de cálculo e intégrala',
    description:
      'Crea una hoja de cálculo nueva o pega la URL de una existente. También puedes sincronizar envíos anteriores. Haz clic en Integrar y cada respuesta llega como una fila ordenada.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Elige una opción</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin-bottom:5px;'><span style='width:12px;height:12px;border-radius:50%;border:1.5px solid #cdd5df;flex-shrink:0;'></span>Crear una hoja de cálculo nueva</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:9px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;flex-shrink:0;box-sizing:border-box;'></span>Usar una hoja de cálculo existente</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:4px;'>URL de la hoja de cálculo<span style='color:#e02b2b;'>*</span></div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>https://docs.google.com/spreadsheets/d/1AtrHw</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin:9px 0 11px;'><span style='width:13px;height:13px;border-radius:4px;background:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span>Agregar los envíos existentes a la hoja</div><div style='display:flex;gap:8px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Integrar</span><span style='font-size:10.5px;font-weight:600;color:#475467;border:1px solid #eaecf0;border-radius:7px;padding:7px 14px;line-height:1;'>Cancelar</span></div></div></div>",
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
    id: 219,
    name: 'Slack',
    description: 'Recibe un mensaje de Slack en cualquier canal en cuanto se envía un formulario.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 218,
    name: 'Zapier',
    description:
      'Envía las respuestas de tus formularios a más de 8.000 apps con flujos de trabajo automáticos de Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 217,
    name: 'Hubspot CRM',
    description: 'Convierte automáticamente los envíos de formularios en contactos y negocios de HubSpot.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 222,
    name: 'Google Analytics',
    description: 'Mide las vistas, los inicios y los envíos completos de tus formularios en Google Analytics 4.',
    link: lp('/integrations/google-analytics/'),
  },
  {
    id: 220,
    name: 'Webhook',
    description: 'Manda cada envío a cualquier endpoint para crear flujos de trabajo a medida.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 221,
    name: 'Stripe',
    description: 'Recibe pagos, donaciones y suscripciones directo en tus formularios.',
    link: lp('/integrations/stripe/'),
  },
]
const c6_title = [
  {
    id: 5162,
    text: 'Preguntas frecuentes sobre la integración con Google Sheets',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2739,
    header: '¿Qué es un creador de formularios para Google Sheets?',
    body: 'Es un creador de formularios que sincroniza las respuestas con Google Sheets automáticamente, para que no tengas que copiar los datos a mano. Formester lleva cada envío directo a la hoja de cálculo que elijas.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2740,
    header: '¿Cómo envío los datos de un formulario a Google Sheets?',
    body: 'Usa la integración de Formester con Google Sheets para vincular tu formulario a una hoja de cálculo: abre la pestaña Automatizar del formulario, elige Google Sheets, conecta tu cuenta de Google y selecciona una hoja.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2741,
    header: '¿Puedo vincular un formulario de contacto a Google Sheets gratis?',
    body: 'Sí. Con Formester puedes enviar los datos de tu formulario de contacto a Google Sheets en el plan gratis.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2742,
    header: '¿Puedo sincronizar varios formularios con la misma hoja de Google Sheets?',
    body: 'Sí. Puedes conectar varios formularios y organizar sus respuestas en distintas pestañas de la misma hoja de cálculo.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2744,
    header: '¿Qué pasa si elimino una fila en Google Sheets?',
    body: 'El envío sigue seguro en Formester, pero no se restaura en Google Sheets. Tu panel de Formester sigue siendo la fuente de referencia.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2743,
    header: '¿Qué hago si mi formulario deja de enviar datos a Google Sheets?',
    body: 'Vuelve a conectar la integración desde la pestaña Automatizar del formulario. Si el problema continúa, escribe a nuestro equipo de soporte y te ayudamos a resolverlo.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2745,
    header: '¿Qué es Formester?',
    body: 'Formester es un creador de formularios online para hacer formularios, encuestas y quizzes con un editor de arrastrar y soltar o con IA. Se conecta con las herramientas que tu equipo ya usa, como Google Sheets, Slack, HubSpot, Zapier y más, para que los datos de tus formularios lleguen a donde los necesitas.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1784,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1785,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formulario conectado a Google Sheets | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/formulario-google-sheets/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:16:45.288Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Conecta tu formulario a Google Sheets y sincroniza cada envío en tiempo real. Sin copiar datos ni exportar archivos. Configúralo gratis en menos de dos minutos.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulario conectado a Google Sheets | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/formulario-google-sheets/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulario conectado a Google Sheets | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Conecta tu formulario a Google Sheets y sincroniza cada envío en tiempo real. Sin copiar datos ni exportar archivos. Configúralo gratis en menos de dos minutos.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Integración de Formester con Google Sheets',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/formulario-google-sheets/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulario conectado a Google Sheets | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Conecta tu formulario a Google Sheets y sincroniza cada envío en tiempo real. Sin copiar datos ni exportar archivos. Configúralo gratis en menos de dos minutos.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integración de Formester con Google Sheets',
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
        'formulario Google Sheets',
        'enviar respuestas de formulario a Google Sheets',
        'formulario a hoja de cálculo',
        'Formester Google Sheets',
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Google Sheets',
        item: 'https://formester.com/es/formulario-google-sheets/',
      },
    ],
  },
])
</script>
