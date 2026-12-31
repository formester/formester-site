<template>
  <div>
    <HeroV2
      :description="c0_description"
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

    <TrustSeals showTrustBadges :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Crea un formulario para subir archivos en tres pasos"
      description="Agrega el campo, define qué pueden subir las personas y recibe cada archivo en tu panel."
      background="#f9fafb"
      :steps="c2_steps"
      :buttons="c2_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Qué incluye"
      description="Crea el formulario, define las reglas y deja que las personas adjunten archivos. Cada archivo llega junto con su envío, listo cuando lo necesites."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid eyebrow="Dónde ayuda" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Empieza a recibir archivos en tus formularios"
      description="Agrega un campo de carga de archivos, define los tipos y el límite de tamaño y publica. Los archivos llegan de forma segura a tu panel, listos para descargar."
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

const PAGE_URL = 'https://formester.com/es/formulario-para-subir-archivos/'
const TITLE = 'Crear un formulario para subir archivos | Formester'
const DESCRIPTION =
  'Crea un formulario para subir archivos y recibe documentos e imágenes con cada envío. Define tipos y tamaño, admite varios archivos y descárgalos en tu panel.'

const c0_description =
  'Crea un formulario para subir archivos: agrega un campo de carga a cualquier formulario y deja que las personas adjunten documentos, imágenes y más con su envío. Define los tipos permitidos y el límite de tamaño, y encuentra cada archivo en tu panel.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Archivos</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nombre completo</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px dashed #b9a6ec;background:#fbfaff;border-radius:12px;padding:20px 14px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;'><span style='width:38px;height:38px;border-radius:50%;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/><path d='M4 20h16'/></svg></span><div style='font-size:13px;font-weight:600;color:#101828;'>Arrastra archivos aquí o <span style='color:#6434d0;'>explora</span></div><div style='font-size:11px;color:#98a2b3;'>PDF, PNG, JPG · hasta 25 MB</div></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>2,4 MB</div></div><span style='width:20px;height:20px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>JPG</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>headshot.jpg</div><div style='height:5px;border-radius:999px;background:#eaecf0;margin-top:5px;overflow:hidden;'><span style='display:block;height:100%;width:68%;background:#6434d0;border-radius:999px;'></span></div></div><span style='font-size:10px;color:#697586;'>68%</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Enviar</div></div></div>"
const c0_title = [
  {
    id: 4747,
    text: 'Formulario para subir archivos: ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4746,
    text: 'recibe los archivos dentro del formulario',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1554,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1555,
    link: 'https://youtu.be/LwGDJm9m5rU',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 85,
  text: 'Formulario para subir archivos',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_steps = [
  {
    id: 147,
    title: 'Agrega un campo de carga de archivos',
    description:
      'En el editor, abre Agregar elementos y suelta el campo de carga de archivos en un formulario nuevo o existente.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/></svg></span>Carga de archivos<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Agregar</span></div>",
    image: null,
  },
  {
    id: 145,
    title: 'Define los tipos permitidos y el límite de tamaño',
    description:
      'Elige qué tipos de archivo pueden adjuntar las personas, fija un tamaño máximo y permite varios archivos si lo necesitas.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>JPG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ cualquier tipo</span></div><span style='display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#6434d0;background:#f0ebfa;border-radius:999px;padding:4px 10px;align-self:flex-start;'>Máx. 25 MB · varios archivos</span></div>",
    image: null,
  },
  {
    id: 146,
    title: 'Recibe y consulta los archivos',
    description:
      'Publica el formulario. Cada archivo subido se guarda de forma segura junto con el envío y queda listo para descargar desde tu panel.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>Jordan Lee · 2,4 MB</div></div><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg>Descargar</span></div>",
    image: null,
  },
]
const c2_buttons = []
const c3_title = [
  {
    id: 4743,
    text: 'Todo lo que necesitas para',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4740,
    text: 'recibir archivos online',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 577,
    tag: 'Cualquier archivo',
    tagColor: 'violet',
    title: 'Acepta cualquier tipo de archivo',
    body: 'Recibe PDF, imágenes, documentos, hojas de cálculo o cualquier otro archivo. Limita los tipos permitidos cuando lo necesites.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>DOCX</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ más</span></div>",
    icon: null,
  },
  {
    id: 578,
    tag: 'Límites',
    tagColor: 'amber',
    title: 'Fija límites de tamaño',
    body: 'Define un tamaño máximo de archivo para que los envíos sean manejables y solo recibas lo que puedes usar.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>↥</span>Hasta 25 MB por archivo</div>",
    icon: null,
  },
  {
    id: 579,
    tag: 'Varios',
    tagColor: 'blue',
    title: 'Permite varios archivos',
    body: 'Deja que las personas adjunten varios archivos en un solo campo, ideal para portafolios, series de fotos y paquetes de documentos.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>JPG</span>cover.jpg</div><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#697586;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>brief.pdf</div></div>",
    icon: null,
  },
  {
    id: 581,
    tag: 'Seguro',
    tagColor: 'green',
    title: 'Almacenados de forma segura',
    body: 'Los archivos subidos se transmiten y almacenan de forma segura, quedan unidos al envío correcto y solo tú puedes verlos.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span>Cifrado y privado</div>",
    icon: null,
  },
  {
    id: 580,
    tag: 'Panel',
    tagColor: 'violet',
    title: 'Descarga desde tu panel',
    body: 'Encuentra cada archivo junto a su envío y descárgalo cuando quieras, sin buscar en tu bandeja ni perseguir adjuntos.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:8px;padding:7px 10px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>resume.pdf<span style='margin-left:auto;display:inline-flex;align-items:center;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg></span></div>",
    icon: null,
  },
  {
    id: 582,
    tag: 'En cualquier lugar',
    tagColor: 'rose',
    title: 'Funciona en cualquier dispositivo',
    body: 'Las personas suben archivos directamente desde un celular, una tableta o una computadora: arrastrar y soltar en el escritorio, tocar para adjuntar en el celular.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Escritorio</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Celular</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Tableta</span></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4742,
    text: 'Hecho para formularios que',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4741,
    text: 'necesitan un adjunto',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 585,
    tag: 'Contratación',
    tagColor: 'violet',
    title: 'Solicitudes de empleo',
    body: 'Recibe currículos, cartas de presentación y portafolios con cada solicitud, todo unido al candidato.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 583,
    tag: 'Creatividad',
    tagColor: 'blue',
    title: 'Portafolios y fotos',
    body: 'Deja que postulantes y participantes suban imágenes, archivos de diseño y reels directamente desde el formulario.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 584,
    tag: 'Soporte',
    tagColor: 'amber',
    title: 'Documentos y trámites',
    body: 'Reúne formularios firmados, identificaciones, recibos y documentos de respaldo sin intercambiar correos de ida y vuelta.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 586,
    tag: 'Servicios',
    tagColor: 'green',
    title: 'Cotizaciones y briefs de proyecto',
    body: 'Pide a tus clientes que adjunten especificaciones, referencias y recursos cuando soliciten una cotización o inicien un proyecto.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4744,
    text: 'Equipos que reciben archivos con Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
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
      'Llevaba mucho tiempo buscando un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y varios me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y su uso es muy fluido. ¡Lo recomiendo mucho!',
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
      'Estoy migrando mis formularios desde Paperform, donde fui usuaria por más de 4 años. ¡Me encanta el software hasta ahora! Ya reemplacé los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los sitios de mi esposo con formularios de Formester.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas de este producto. Además, el fundador está disponible para resolver preguntas y dudas, algo que no pasa todos los días.',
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
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma está llena de funciones… Lo que realmente los distingue es su excepcional servicio al cliente (responden normalmente en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendado!\n',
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
      'Formester es una de las mejores herramientas de encuestas subestimadas que existen… Es extremadamente personalizable… Su soporte es genial… Se lo recomiendo totalmente a quien busque una alternativa a los creadores de formularios de siempre.',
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
    id: 4745,
    text: 'Preguntas frecuentes sobre el formulario para subir archivos',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 'no-google-account',
    header: '¿Los clientes pueden subir archivos sin una cuenta de Google?',
    body: 'Sí. Los clientes pueden subir archivos en un formulario público de Formester sin una cuenta de Google ni una cuenta de Formester. Google Forms exige iniciar sesión en Google para subir archivos. Con Formester, los clientes adjuntan los archivos directamente a su envío sin iniciar sesión.',
    body_markdown: null,
    list: [],
    linkText: 'Comparar Formester con Google Forms',
    linkUrl: lp('/google-forms-alternative/'),
  },
  {
    id: 'free-plan-storage',
    header: '¿El plan Free de Formester incluye la carga de archivos?',
    body: 'Sí. El plan Free de Formester incluye la carga de archivos con 100 MB de almacenamiento. El plan Personal incluye 1 GB y el plan Business incluye 50 GB.',
    body_markdown: null,
    list: [],
    linkText: 'Ver precios',
    linkUrl: lp('/pricing/'),
  },
  {
    id: 2353,
    header: '¿Cómo agrego un campo de carga de archivos a un formulario?',
    body: 'En el editor de Formester, abre Agregar elementos y suelta el campo de carga de archivos. Define los tipos de archivo permitidos y el límite de tamaño, y publica: quienes respondan podrán adjuntar archivos al enviar el formulario.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2354,
    header: '¿Qué tipos de archivo pueden subir las personas?',
    body: 'Cualquier tipo de archivo: PDF, imágenes, documentos, hojas de cálculo y más. También puedes limitar el campo a tipos concretos para que solo adjunten lo que necesitas.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2355,
    header: '¿Puedo limitar el tamaño de los archivos?',
    body: 'Sí. Fija un tamaño máximo de archivo en el campo para que los envíos sean manejables y solo recibas archivos que puedes usar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2352,
    header: '¿Se puede subir más de un archivo?',
    body: 'Sí. Permite varios archivos en el campo para que las personas adjunten varios a la vez, útil para portafolios, series de fotos y paquetes de documentos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2356,
    header: '¿Adónde van los archivos subidos?',
    body: 'Cada archivo se guarda de forma segura junto con su envío en tu panel, donde puedes verlo y descargarlo cuando quieras, sin buscar en tu bandeja.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2357,
    header: '¿Son seguros los archivos subidos?',
    body: 'Sí. Los archivos se transmiten y almacenan de forma segura, quedan unidos al envío correcto y solo tú puedes verlos.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1552,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1553,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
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
      content: '2026-06-15T10:45:48.195Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: TITLE,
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
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: TITLE,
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
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: TITLE,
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'formulario para subir archivos, formulario con carga de archivos, crear formulario para subir archivos',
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
        name: '¿Los clientes pueden subir archivos sin una cuenta de Google?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Los clientes pueden subir archivos en un formulario público de Formester sin una cuenta de Google ni una cuenta de Formester. Google Forms exige iniciar sesión en Google para subir archivos. Con Formester, los clientes adjuntan los archivos directamente a su envío sin iniciar sesión.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿El plan Free de Formester incluye la carga de archivos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. El plan Free de Formester incluye la carga de archivos con 100 MB de almacenamiento. El plan Personal incluye 1 GB y el plan Business incluye 50 GB.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Cómo agrego un campo de carga de archivos a un formulario?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'En el editor de Formester, abre Agregar elementos y suelta el campo de carga de archivos. Define los tipos de archivo permitidos y el límite de tamaño, y publica: quienes respondan podrán adjuntar archivos al enviar el formulario.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Qué tipos de archivo pueden subir las personas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Cualquier tipo de archivo: PDF, imágenes, documentos, hojas de cálculo y más. También puedes limitar el campo a tipos concretos para que solo adjunten lo que necesitas.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo limitar el tamaño de los archivos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Fija un tamaño máximo de archivo en el campo para que los envíos sean manejables y solo recibas archivos que puedes usar.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Se puede subir más de un archivo?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Permite varios archivos en el campo para que las personas adjunten varios a la vez, útil para portafolios, series de fotos y paquetes de documentos.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Adónde van los archivos subidos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Cada archivo se guarda de forma segura junto con su envío en tu panel, donde puedes verlo y descargarlo cuando quieras, sin buscar en tu bandeja.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Son seguros los archivos subidos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Los archivos se transmiten y almacenan de forma segura, quedan unidos al envío correcto y solo tú puedes verlos.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
