<template>
  <div>
    <HeroV2
      description="Agrega un campo de firma a cualquier formulario y recoge una firma electrónica gratis con validez legal junto con cada envío, para firmar documentos online. Ideal para contratos, acuerdos, consentimientos y aprobaciones."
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
      label="Con la confianza de organizaciones líderes"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Anatomía"
      description="Una firma en un formulario de Formester es más que una imagen: cada una se guarda con los datos que la hacen válida y rastreable."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por qué la usan los equipos"
      description="Recoge firmas junto con el envío del formulario, sin imprimir, sin escanear y sin perseguir a nadie para que firme en papel."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Recoge firmas electrónicas en tres pasos"
      description="Agrega el campo, publica el formulario y deja que las notificaciones lleguen a ti."
      background="#f9fafb"
      :steps="c4_steps"
      :buttons="c4_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Casos de uso" columns="4" :title="c5_title" :cards="c5_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para empezar"
      heading="Empieza a recoger firmas en tus formularios"
      description="Agrega el campo de firma, publica y recoge firmas electrónicas con validez legal en cada envío."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/firma-electronica-gratis/'
const META_TITLE = 'Firma electrónica gratis en formularios online | Formester'
const META_DESCRIPTION =
  'Firma electrónica gratis en tus formularios: recoge firmas con validez legal en cada envío para firmar documentos online. Cifrada, apta para celular.'

const c0_mockupHtml =
  "<div style='max-width:540px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Contrato de servicios</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nombre completo</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:12px;color:#475467;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;'><span>Firma</span><span style='font-size:10px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;'>Firma aquí</span></div><div style='background:#fbfaff;border:1px dashed #d6c9f5;border-radius:8px;height:54px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:42px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Enviar y firmar</div></div></div>"
const c0_title = [
  { id: 4702, text: 'Firma electrónica gratis ', highlight: false, color: '#475467', bold: false },
  { id: 4703, text: 'directo en tu formulario', highlight: true, color: '#475467', bold: false },
]
const c0_buttons = [
  { id: 1535, link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { id: 1534, link: 'https://youtu.be/HilFL6niZzk', text: 'Ver demo', type: 'Secondary', showArrow: false },
]
const c0_badge = {
  id: 80,
  text: 'Firma electrónica',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:380px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='font-size:12px;font-weight:600;color:#101828;'>Contrato de servicios</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Firmado</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:13px;'><div><div style='font-size:11px;color:#697586;margin-bottom:6px;'>Firma</div><div style='background:#fbfaff;border:1px solid #eee9fb;border-radius:8px;height:50px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:36px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='display:flex;align-items:center;gap:9px;'><span style='width:28px;height:28px;border-radius:50%;background:#6434d0;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;'>JL</span><div><div style='font-size:12.5px;font-weight:600;color:#101828;'>Jordan Lee</div><div style='font-size:11px;color:#697586;'>jordan@acme.co</div></div></div><div style='display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f2f4f7;padding-top:11px;'><span style='font-size:11.5px;color:#697586;'>Firmado el 12 jun 2026 · 14:14</span><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#027a48;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg>Con validez legal</span></div></div></div>"
const c2_title = [
  { id: 4698, text: 'Qué guarda cada envío', highlight: false, color: '#475467', bold: false },
  { id: 4697, text: 'firmado', highlight: true, color: '#475467', bold: false },
]
const c2_pins = [
  {
    id: 70,
    label: 'La firma',
    body: 'Dibujada con el mouse, el trackpad o el dedo, o escrita: se guarda como parte del envío.',
  },
  {
    id: 69,
    label: 'Identidad del firmante',
    body: 'El nombre y el correo del firmante se guardan junto con cada firma.',
  },
  {
    id: 72,
    label: 'Marca de tiempo',
    body: 'La fecha y la hora exactas en que se firmó el documento se guardan automáticamente.',
  },
  {
    id: 71,
    label: 'Segura y válida',
    body: 'Cifrada y legalmente vinculante, para que los contratos y consentimientos se sostengan después.',
  },
]
const c3_title = [
  { id: 4696, text: 'Más rápida y segura que', highlight: false, color: '#475467', bold: false },
  { id: 4695, text: 'la firma en papel', highlight: true, color: '#475467', bold: false },
]
const c3_cards = [
  {
    id: 527,
    tag: 'Rapidez',
    tagColor: 'violet',
    title: 'Firma y envía en un solo paso',
    body: 'Agrega un campo de firma electrónica a cualquier formulario y recoge la firma con cada envío, sin pasos extra.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 529,
    tag: 'Seguridad',
    tagColor: 'green',
    title: 'Cifrada y legalmente vinculante',
    body: 'Las firmas están cifradas y tienen validez legal, y son mucho más difíciles de falsificar o perder que un formulario en papel.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 528,
    tag: 'Celular',
    tagColor: 'blue',
    title: 'Firma desde cualquier dispositivo',
    body: 'Las personas firman con el mouse, el trackpad o el dedo, en un celular, una tableta o una computadora.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 530,
    tag: 'Diseño',
    tagColor: 'violet',
    title: 'Se adapta al estilo de tu formulario',
    body: 'Ajusta el tamaño, el color y la posición del campo para que firmar se sienta parte de tu marca.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 532,
    tag: 'Compartir',
    tagColor: 'amber',
    title: 'Envía a una persona o a cientos',
    body: 'Comparte un enlace con un clic; los destinatarios reciben el documento en su bandeja de entrada para firmarlo y completarlo.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 531,
    tag: 'Alertas',
    tagColor: 'rose',
    title: 'Entérate en el momento en que se firma',
    body: 'Recibe una notificación al completarse, y el firmante recibe una confirmación con una copia.',
    mockHtml: null,
    icon: null,
  },
]
const c4_steps = [
  {
    id: 134,
    title: 'Agrega un campo de firma',
    description: 'En el editor, abre Agregar elementos y coloca el campo de firma donde lo necesites.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;font-weight:700;'>✒</span>Firma<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Agregar</span></div>",
    image: null,
  },
  {
    id: 136,
    title: 'Guarda y publica',
    description:
      'Cuando el formulario esté listo, haz clic en Guardar y Publicar, y luego comparte el enlace o insértalo en tu sitio.',
    rawHtml:
      "<div style='display:flex;gap:8px;align-items:center;'><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:8px 16px;'>Publicar</span><span style='flex:1;min-width:0;overflow-wrap:anywhere;border:1px solid #d0d5dd;border-radius:8px;padding:8px 12px;font-size:12px;color:#697586;'>formester.com/f/agreement</span></div>",
    image: null,
  },
  {
    id: 135,
    title: 'Recibe avisos y analiza',
    description:
      'Recibe un correo con cada nueva respuesta firmada, exporta a Excel o Google Sheets, o revisa las estadísticas en Formester.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:12px;font-weight:600;color:#101828;'>Acuerdo firmado · Jordan Lee</div></div>",
    image: null,
  },
]
const c4_buttons = []
const c5_title = [
  { id: 4694, text: 'Hecha para documentos que', highlight: false, color: '#475467', bold: false },
  { id: 4699, text: 'necesitan una firma', highlight: true, color: '#475467', bold: false },
]
const c5_cards = [
  {
    id: 533,
    tag: 'Negocios',
    tagColor: 'violet',
    title: 'Contratos y acuerdos',
    body: 'Cierra ventas más rápido: tus clientes firman acuerdos de servicio desde cualquier lugar, con un registro legalmente vinculante.',
    mockHtml: null,
    icon: null,
    link: lp('/contract-generator/'),
    linkText: 'Generador de contratos',
  },
  {
    id: 534,
    tag: 'Consentimiento',
    tagColor: 'green',
    title: 'Formularios de consentimiento',
    body: 'Reúne el consentimiento de padres o clientes para eventos y procedimientos, en regla y documentado.',
    link: lp('/consent-form-generator/'),
    linkText: 'Crear un formulario de consentimiento',
    mockHtml: null,
    icon: null,
  },
  {
    id: 536,
    tag: 'Legal',
    tagColor: 'blue',
    title: 'Documentos legales',
    body: 'Declaraciones juradas, exenciones de responsabilidad y otros formularios legales se firman rápido y se guardan de forma segura.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 535,
    tag: 'Incorporación',
    tagColor: 'amber',
    title: 'Incorporación de clientes',
    body: 'Envía contratos y acuerdos para firmar y empieza cada relación de trabajo de forma profesional.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  { id: 4700, text: 'Equipos que firman con Formester', highlight: false, color: '#475467', bold: false },
]
// Translated from the English reviews on pages/features/electronic-signature.vue; the section says so.
// Job titles stay as each person wrote them.
const c6_testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y muchos me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y su usabilidad es impecable. ¡Lo recomiendo mucho!',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estoy migrando mis formularios desde Paperform, donde fui usuaria por más de 4 años. ¡Hasta ahora me encanta el software! Ya reemplacé los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo con formularios de Formester',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma tiene muchísimas funciones… Lo que realmente los distingue es su excelente atención al cliente (responden normalmente en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendado!',
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester es una de las mejores herramientas de encuestas subestimadas… Es muy personalizable… Su soporte es genial… Sin duda se la recomiendo a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
  },
]
const c7_title = [
  {
    id: 4701,
    text: 'Preguntas frecuentes sobre la firma electrónica',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2320,
    header: '¿Qué es un campo de firma electrónica?',
    body: 'Es un elemento del formulario que permite a quienes responden firmar, dibujando o escribiendo, como parte de su envío. Así recoges la firma y los datos del formulario juntos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2321,
    header: '¿Las firmas recogidas con Formester son legalmente vinculantes?',
    body: 'Sí. Cada firma tiene validez legal y se guarda con la identidad del firmante y una marca de tiempo, lo que respalda contratos, consentimientos y acuerdos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2322,
    header: '¿Es segura?',
    body: 'Las firmas se cifran y se guardan de forma segura, y son mucho más difíciles de falsificar o perder que un formulario en papel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2323,
    header: '¿Se puede firmar desde el celular?',
    body: 'Sí. El campo de firma funciona en cualquier dispositivo: se puede firmar con el mouse, el trackpad o el dedo en un celular, una tableta o una computadora.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2324,
    header: '¿Para qué puedo usar los formularios con firma electrónica?',
    body: 'Para contratos y acuerdos, formularios de consentimiento, documentos legales como exenciones de responsabilidad y declaraciones juradas, e incorporación de clientes: todo lo que necesite una firma.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2325,
    header: '¿El campo de firma electrónica está disponible en el plan Free?',
    body: 'Sí, puedes agregar un campo de firma y empezar a recoger firmas gratis.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  { id: 1532, link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { id: 1533, link: lp('/pricing/'), text: 'Ver precios', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:55.705Z' },
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: META_TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    { hid: 'keywords', name: 'keywords', content: [] },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    url: 'https://formester.com/es/',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
    '@type': 'Organization',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c7_faqList.map((faq) => ({
      name: faq.header,
      '@type': 'Question',
      acceptedAnswer: { text: faq.body, '@type': 'Answer' },
    })),
  },
])
</script>
