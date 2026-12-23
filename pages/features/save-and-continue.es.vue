<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Disponible en el plan Business"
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
      eyebrow="Por qué usarlo"
      description="Guardar y continuar quita la presión de terminar de una sola vez: las personas empiezan formularios más largos, conservan sus respuestas y vuelven para completarlos."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Guardar y continuar en cuatro pasos simples"
      description="Actívalo en tu formulario y quienes responden podrán pausar y seguir cuando lo necesiten, sin crear una cuenta."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Casos de uso" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      note="Los testimonios se tradujeron del inglés."
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Disponible en el plan Business"
      heading="Ayuda a más personas a terminar tus formularios más largos"
      description="Activa guardar y continuar, comparte tu formulario y deja que cada persona siga cuando esté lista."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Los formularios y solicitudes largos no tienen que llenarse de una sola vez. Con guardar y continuar, las personas guardan su avance, reciben un enlace para continuar y siguen justo donde lo dejaron, con todas sus respuestas intactas.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Solicitud de membresía</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Paso 3 de 6</span><span style='font-weight:600;color:#472594;'>50% completado</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nombre completo</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Organización</div><div style='font-size:13px;color:#101828;'>Acme Co.</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Años de experiencia</div><div style='font-size:13px;color:#98a2b3;'>En curso…</div></div><div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;border:1px solid #6434d0;color:#472594;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;gap:7px;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Guardar y continuar más tarde</span><span style='flex:1;background:#6434d0;color:#fff;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;'>Siguiente</span></div><div style='margin-top:4px;display:flex;align-items:flex-start;gap:10px;border:1px solid #d3f0e0;background:#ecfdf3;border-radius:12px;padding:11px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#fff;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#054f31;'>Enlace para continuar enviado a jordan@acme.co</div><div style='display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:#175cd3;background:#fff;border:1px solid #d3f0e0;border-radius:999px;padding:4px 10px;max-width:100%;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='#175cd3' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg><span style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</span></div></div></div></div></div>"
const c0_title = [
  {
    id: 4871,
    text: 'Permite ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4870,
    text: 'guardar el formulario',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 4872,
    text: ' y continuar más tarde',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1607,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar a crear',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1606,
    link: 'https://youtu.be/8t1hNh3s8bk',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 98,
  text: 'Guardar y continuar',
  tag: 'Business',
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4867,
    text: 'Formularios largos,',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4865,
    text: 'terminados a su ritmo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 675,
    tag: 'Finalización',
    tagColor: 'violet',
    title: 'Menos formularios abandonados',
    body: 'Cuando las personas pueden hacer una pausa y volver, es mucho más probable que terminen en lugar de abandonar a la mitad.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 677,
    tag: 'Continuidad',
    tagColor: 'blue',
    title: 'Las respuestas se conservan',
    body: 'Todo lo que ya escribieron queda guardado, así que nunca tienen que volver a llenar lo mismo.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 676,
    tag: 'Comodidad',
    tagColor: 'green',
    title: 'Continuar desde cualquier lugar',
    body: 'Un enlace permite seguir otro día o desde otro dispositivo, justo donde lo dejaron.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 680,
    tag: 'Extensión',
    tagColor: 'amber',
    title: 'Hecho para formularios largos',
    body: 'Las solicitudes, inscripciones y encuestas detalladas se sienten manejables cuando se pueden completar en varias sesiones.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 678,
    tag: 'Experiencia',
    tagColor: 'rose',
    title: 'Menos prisa',
    body: 'Las personas pueden reunir información o verificar datos antes de continuar, y eso da respuestas más precisas y mejor pensadas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 679,
    tag: 'Calidad de los datos',
    tagColor: 'violet',
    title: 'Respuestas más completas',
    body: 'Quienes vuelven suelen terminar todas las secciones, así que recibes envíos más ricos y útiles.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 161,
    title: 'Activa guardar y continuar',
    description:
      'En el editor, activa guardar y continuar en tu formulario para que las personas vean una opción de guardar mientras lo llenan.',
    rawHtml:
      "<div style='display:inline-flex;align-items:center;gap:9px;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;background:#fff;'><span style='width:32px;height:19px;border-radius:999px;background:#6434d0;position:relative;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span>Guardar y continuar · Activado</div>",
    image: null,
  },
  {
    id: 158,
    title: 'Las personas guardan su avance',
    description:
      'A mitad del formulario, la persona elige Guardar y continuar más tarde, y sus respuestas hasta ese momento quedan guardadas de forma segura.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Paso 3 de 6</span><span style='font-weight:600;color:#472594;'>50%</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><span style='align-self:flex-start;display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:9px;padding:8px 12px;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Guardar y continuar más tarde</span></div>",
    image: null,
  },
  {
    id: 160,
    title: 'Reciben un enlace para continuar',
    description:
      'Se crea un enlace único, que muchas veces se envía por correo y que lleva directo a su avance guardado.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:28px;height:28px;border-radius:7px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#101828;'>Enlace para continuar</div><div style='font-size:11px;color:#697586;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</div></div><span style='font-size:11px;font-weight:600;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Enviado por correo</span></div>",
    image: null,
  },
  {
    id: 159,
    title: 'Terminan después, donde lo dejaron',
    description:
      'Cuando estén listas, el enlace vuelve a abrir el formulario con todas las respuestas en su lugar. Completan lo que falta y lo envían.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;display:inline-flex;align-items:center;gap:7px;border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#475467;'><span style='width:18px;height:18px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span>Avance recuperado</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:9px;padding:9px 16px;'>Enviar</span></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4864,
    text: 'Dónde guardar y continuar',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4866,
    text: 'vale la pena',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 671,
    tag: 'Solicitudes',
    tagColor: 'violet',
    title: 'Solicitudes de membresía y empleo',
    body: 'Deja que los postulantes reúnan documentos y datos en varias sesiones en lugar de abandonar un formulario largo.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 674,
    tag: 'Inscripción',
    tagColor: 'green',
    title: 'Inscripción a eventos y programas',
    body: 'Las personas se inscriben a su ritmo y vuelven para confirmar datos o agregar asistentes antes de enviar.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 673,
    tag: 'Encuestas',
    tagColor: 'blue',
    title: 'Encuestas largas e investigación',
    body: 'Logra encuestas detalladas completas: quienes responden pueden pausar y seguir sin perder sus respuestas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 672,
    tag: 'Incorporación',
    tagColor: 'amber',
    title: 'Registro de clientes y pacientes',
    body: 'Los formularios de ingreso con muchas secciones se completan cuando los clientes pueden guardar y continuar cuando les convenga.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4868,
    text: 'Los equipos reciben respuestas más completas con Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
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
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'El generador de formularios con IA de Formester cambió lo rápido que creamos formularios. El creador de arrastrar y soltar junto con las plantillas generadas por IA me permite armar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones lo hacen muy versátil, y las opciones de personalización permiten que cada formulario coincida con nuestra marca. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos.',
    createdAt: '2025-06-29T23:23:10.541Z',
    updatedAt: '2026-05-03T09:30:00.533Z',
    publishedAt: '2026-05-03T09:30:00.530Z',
    companyLogo: {
      id: 3652,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma tiene muchísimas funciones… Lo que de verdad los distingue es su atención al cliente (suelen responder en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendado!',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester es una de las mejores herramientas de encuestas subestimadas que hay… Es muy personalizable… Su soporte es genial… Se lo recomiendo a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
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
]
const c6_title = [
  {
    id: 4869,
    text: 'Preguntas frecuentes sobre guardar y continuar',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2430,
    header: '¿Qué es guardar y continuar?',
    body: 'Permite que quienes responden guarden su avance a mitad de un formulario y lo retomen después desde un enlace, con todas las respuestas que ya escribieron en su lugar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2431,
    header: '¿Cómo vuelven las personas a un formulario guardado?',
    body: 'Al guardar, se crea un enlace único, que muchas veces se envía a su correo y que vuelve a abrir el formulario justo donde lo dejaron.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2432,
    header: '¿Se conservan sus respuestas cuando salen?',
    body: 'Sí. Todo lo que escribieron antes de guardar se conserva, así que nunca tienen que volver a llenar lo mismo.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2433,
    header: '¿Pueden terminar en otro dispositivo?',
    body: 'Sí. El enlace para continuar funciona en cualquier dispositivo, así que alguien puede empezar en su celular y terminar después en una computadora.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2434,
    header: '¿Para qué tipos de formularios es mejor?',
    body: 'Es ideal para formularios largos, como solicitudes, inscripciones, formularios de ingreso y encuestas detalladas, donde terminar de una sola vez no siempre es práctico.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2435,
    header: '¿Guardar y continuar está disponible en todos los planes?',
    body: 'Guardar y continuar está disponible en el plan Business. Consulta los detalles en la página de precios.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1604,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar a crear',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1605,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formularios con guardar y continuar más tarde | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/formulario-guardar-y-continuar/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:48.793Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Deja que guarden su avance en formularios y encuestas largos y sigan después desde un enlace. Las respuestas se conservan y más personas terminan.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formularios con guardar y continuar más tarde | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/formulario-guardar-y-continuar/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formularios con guardar y continuar más tarde | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Deja que guarden su avance en formularios y encuestas largos y sigan después desde un enlace. Las respuestas se conservan y más personas terminan.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formularios con guardar y continuar más tarde | Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/formulario-guardar-y-continuar/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formularios con guardar y continuar más tarde | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Deja que guarden su avance en formularios y encuestas largos y sigan después desde un enlace. Las respuestas se conservan y más personas terminan.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formularios con guardar y continuar más tarde | Formester',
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
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['guardar y continuar'],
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
        name: '¿Qué es guardar y continuar?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Permite que quienes responden guarden su avance a mitad de un formulario y lo retomen después desde un enlace, con todas las respuestas que ya escribieron en su lugar.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Cómo vuelven las personas a un formulario guardado?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Al guardar, se crea un enlace único, que muchas veces se envía a su correo y que vuelve a abrir el formulario justo donde lo dejaron.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Se conservan sus respuestas cuando salen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Todo lo que escribieron antes de guardar se conserva, así que nunca tienen que volver a llenar lo mismo.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Pueden terminar en otro dispositivo?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. El enlace para continuar funciona en cualquier dispositivo, así que alguien puede empezar en su celular y terminar después en una computadora.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Para qué tipos de formularios es mejor?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Es ideal para formularios largos, como solicitudes, inscripciones, formularios de ingreso y encuestas detalladas, donde terminar de una sola vez no siempre es práctico.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Guardar y continuar está disponible en todos los planes?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Guardar y continuar está disponible en el plan Business. Consulta los detalles en la página de precios.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
