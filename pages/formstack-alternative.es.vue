<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Formularios y respuestas ilimitados en todos los planes · Documentos PDF en Business, desde US$45/mes"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos de todo el mundo confían en nosotros`"
      showTrustBadges
      class="page-component-item"
    />

    <section id="pricing" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader eyebrow="Precios" :title="pricingTitle" :description="pricingDescription" />
        <table class="fsa-table">
          <thead>
            <tr>
              <th scope="col"><span class="fsa-sr">Detalle del plan</span></th>
              <th v-for="col in pricingCols" :key="col.key" scope="col" :class="{ 'fsa-us': col.us }">
                <span class="fsa-brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in pricingRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in pricingCols"
                :key="col.key"
                :data-label="`${col.brand} ${col.plan}`"
                :class="{ 'fsa-us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Pasar de Formstack Suite a Formester Business ahorra US$2.460 al año a precio de lista (US$3.000 frente a
          US$540, con facturación anual). Mira los <NuxtLink :to="lp('/pricing/')">precios de Formester</NuxtLink> para
          ver los planes actuales. Todos los precios están en dólares estadounidenses (USD).
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Por qué cambian los equipos"
      description="Dónde más se distancian los límites de los planes de Formstack de los de Formester."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documentos"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Formstack Documents frente a Formester"
      description="Lo que hace falta en cada plataforma para rellenar un PDF con cada envío de un formulario."
      colUs="Formester"
      colThem="Formstack Documents"
      background="var(--gray-25, #fcfcfd)"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="features"
      eyebrow="Funciones"
      description="Las funciones de formularios que los equipos usan a diario, con el plan de Formester que incluye cada una."
      columns="3"
      :title="featuresTitle"
      :cards="featureCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="switch"
      badge="Cambiar"
      heading="Pasa tus formularios de Formstack en pocos minutos"
      description="No tienes que rehacer tus formularios a mano. Formester los lee desde Formstack y recrea las preguntas, las páginas y la lógica."
      :buttons="switchButtons"
      :steps="switchSteps"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Los testimonios se tradujeron del inglés."
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comparaciones relacionadas"
      description="¿Sigues comparando? Estas guías cubren Formstack y sus competidores (en inglés)."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para empezar"
      heading="Pasa tus formularios de Formstack gratis"
      description="Importa un formulario de Formstack, revísalo y comparte el nuevo enlace. Agrega documentos PDF cuando los necesites."
      :buttons="ctaButtons"
      trustText="Documentos PDF en Business, desde US$45/mes con facturación anual"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/alternativa-a-formstack/'
const META_TITLE = 'Alternativa a Formstack con formularios y PDF | Formester'
const META_DESCRIPTION =
  'Alternativa a Formstack con formularios, aprobaciones y PDF en un solo plan. Empieza gratis; Business cuesta US$45/mes frente a US$250/mes de Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Capturas reales del producto, inyectadas como HTML para que lleven width/height y carga diferida.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Editor de PDF de Formester con campos de formulario colocados sobre una plantilla de contrato',
  true,
)}</div>`

const heroBadge = { text: 'Alternativa a Formstack', tag: '', link: null }
const heroTitle = [
  { text: 'La alternativa a Formstack con ', highlight: false, color: '#475467', bold: false },
  { text: 'formularios, aprobaciones y documentos PDF', highlight: true, color: '#475467', bold: false },
  { text: ' en un solo plan', highlight: false, color: '#475467', bold: false },
]
const heroDescription =
  'Formstack no tiene plan gratuito. Su plan Forms empieza en US$83/mes para un usuario, y los documentos y las aprobaciones requieren Suite, a US$250/mes. Formester es gratis con formularios y respuestas ilimitados, y Business (US$45/mes, 25 miembros del equipo) agrega PDF autocompletados.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Importa tus formularios de Formstack', type: 'Secondary', showArrow: false },
]

// Sección: precios. Es una tabla única de cuatro columnas, por eso va escrita en la página y no como componente.
const pricingTitle = [
  { text: 'Precios de Formstack frente a ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack vende dos planes de autoservicio, y solo Suite incluye documentos y flujo de aprobaciones.'
const pricingCols = [
  { key: 'fs-forms', brand: 'Formstack', plan: 'Forms' },
  { key: 'fs-suite', brand: 'Formstack', plan: 'Suite' },
  { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
  { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
]
const pricingRows = [
  {
    label: 'Precio al mes, con facturación anual (mensual)',
    values: ['US$83 (US$99)', 'US$250 (US$299)', 'US$0', 'US$45 (US$49)'],
  },
  { label: 'Usuarios que pueden crear formularios', values: ['1', '3', '1', '25 miembros del equipo'] },
  { label: 'Formularios', values: ['25', '100', 'Ilimitados', 'Ilimitados'] },
  {
    label: 'Envíos',
    values: ['1.000 por formulario', '5.000 por formulario', 'Ilimitados', 'Ilimitados'],
  },
  { label: 'Almacenamiento de archivos', values: ['2 GB', '10 GB', '100 MB', '50 GB'] },
  {
    label: 'Flujo de aprobaciones',
    values: [
      'No incluido',
      'Incluido',
      'Flujos de trabajo, 100 ejecuciones/mes',
      'Flujos de trabajo, 10.000 ejecuciones/mes',
    ],
  },
  {
    label: 'Documentos a partir de los envíos',
    values: ['No incluido', '250 entregas/mes', 'No incluido', 'Editor de PDF, sin límite mensual'],
  },
  {
    label: 'Plan gratuito o prueba',
    values: ['Prueba de 14 días', 'Sin prueba gratuita', 'Gratis para siempre', 'Pasa desde Free'],
  },
]

// Sección: por qué cambian los equipos. Cada tarjeta lleva a la página que lo demuestra.
const whyTitle = [
  { text: 'Por qué los equipos cambian ', highlight: false, color: '#475467', bold: false },
  { text: 'de Formstack', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Todos los planes',
    tagColor: 'violet',
    title: 'Sin límites de formularios ni respuestas',
    body: 'Formstack Forms permite 25 formularios y 1.000 envíos por formulario. Todos los planes de Formester, incluido Free, tienen formularios y respuestas ilimitados.',
    link: lp('/pricing/'),
    linkText: 'Compara los planes de Formester',
  },
  {
    tag: 'Plan Business',
    tagColor: 'blue',
    title: 'Espacio para todo el equipo',
    body: 'Business incluye 25 miembros del equipo, frente a 1 creador en Formstack Forms y 3 en Suite. Varias personas pueden editar el mismo formulario al mismo tiempo.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Colaboración en tiempo real (en inglés)',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Documentos sin el precio de Suite',
    body: 'Formstack incluye la generación de documentos en Suite, a US$250/mes. En Formester forma parte de Business, a US$45/mes, integrada en cada formulario.',
    link: '#documents',
    linkText: 'Mira cómo funcionan los documentos',
  },
  {
    tag: 'Todos los planes',
    tagColor: 'amber',
    title: 'Aprobaciones y automatizaciones integradas',
    body: 'Los flujos de trabajo envían un envío a los aprobadores por correo y siguen un camino distinto según cada respuesta. Free incluye 100 ejecuciones de flujos de trabajo al mes.',
    link: lp('/features/workflows/'),
    linkText: 'Explora los flujos de trabajo (en inglés)',
  },
]

// Sección: documentos. Datos del Editor de PDF (solo plan Business).
const docsTitle = [
  { text: 'Una alternativa a Formstack Documents ', highlight: false, color: '#475467', bold: false },
  { text: 'que vive dentro de tus formularios', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents (antes WebMerge) viene con el plan Suite, de US$250/mes, y 250 entregas de documentos al mes. En Formester, cada formulario tiene su propio Editor de PDF, así que creas el formulario y el documento que rellena en un solo lugar. Forma parte del plan Business, US$45/mes con facturación anual.'
const docsRows = [
  {
    kicker: 'Diseño',
    title: 'Empieza con una página en blanco, tu PDF o IA',
    body: 'Abre el Editor de PDF en tu formulario y elige cómo empezar. Sube como base el contrato o el papel membretado que ya usas, o describe el documento y la IA arma un primer borrador vinculado a tus campos.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
      1280,
      545,
      'Opciones de inicio del Editor de PDF: empezar desde cero, subir PDF o crear con IA',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Genera documentos automáticamente a partir de los envíos (en inglés)',
  },
  {
    kicker: 'Relleno',
    title: 'Las respuestas y las firmas rellenan el PDF',
    body: 'Coloca los campos del formulario en la página, donde va cada respuesta. Los campos repetidores y de matriz se imprimen como tablas, y la firma dibujada en el formulario aparece en su recuadro de firma.',
    bullets: [
      { text: 'ID y fecha del envío en cada documento' },
      { text: 'A4, A5 o Carta, con una selección de fuentes y una imagen de fondo' },
      { text: 'Vista previa con un envío real antes de enviarlo' },
    ],
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Un contrato en PDF en blanco junto al mismo PDF rellenado con las respuestas y la firma dibujada de un cliente',
    ),
    link: lp('/contract-generator/'),
    linkText: 'Prueba el generador de contratos',
  },
  {
    kicker: 'Entrega',
    title: 'El PDF sale solo',
    body: 'Elige PDF conectado en cualquier lugar adonde Formester envíe un envío. Se adjunta a tu notificación o a la respuesta automática para quien respondió, se ofrece en la página de agradecimiento, se guarda en Google Drive o se envía como enlace en un webhook o en un paso de un flujo de trabajo. También puedes descargar muchos a la vez desde Resultados.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/bd22d89e9868cf36_pdf-connected-template.webp',
      800,
      641,
      'PDF de resumen de admisión de un cliente generado a partir de un envío de un formulario de Formester',
    ),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Convierte cualquier formulario en PDF (en inglés)',
  },
]

const docsCompareTitle = [
  { text: 'Formularios y documentos, ', highlight: false, color: '#475467', bold: false },
  { text: 'un solo plan', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Plan que necesitas',
    us: 'Business, US$45/mes con facturación anual, 25 miembros del equipo',
    them: 'Suite, US$250/mes con facturación anual, 3 usuarios creadores',
  },
  {
    feature: 'Dónde vive la plantilla',
    us: 'Una pestaña de Editor de PDF en cada formulario',
    them: 'Formstack Documents, un producto aparte dentro de Suite',
  },
  { feature: 'Documentos al mes', us: 'Sin límite mensual', them: '250 entregas en Suite' },
]

// Sección: funciones. Nombres de plan de constants/plan.js.
const featuresTitle = [
  { text: 'Las funciones de formularios que usas, ', highlight: false, color: '#475467', bold: false },
  { text: 'y el plan que las incluye', highlight: true, color: '#475467', bold: false },
]
const featureCards = [
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Lógica condicional',
    body: 'Muestra u oculta preguntas según las respuestas anteriores. Los saltos entre páginas y las reglas Y/O están en el plan Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Lógica condicional',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Pagos',
    body: 'Cobra con Stripe, PayPal o Authorize.Net dentro del formulario.',
    link: lp('/features/online-payments/'),
    linkText: 'Pagos en línea',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Campo de firma',
    body: 'Quienes responden dibujan su firma desde cualquier dispositivo.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Firmas electrónicas',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Guardar y continuar',
    body: 'Quienes responden guardan un formulario largo y lo terminan más tarde.',
    link: lp('/features/save-and-continue/'),
    linkText: 'Guardar y continuar',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Envíos parciales',
    body: 'Mira lo que la gente escribió antes de salir del formulario.',
    link: lp('/features/partial-submissions/'),
    linkText: 'Envíos parciales (en inglés)',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Traducciones del formulario',
    body: 'Ofrece un mismo formulario en varios idiomas.',
    link: lp('/features/multi-language-form-translations/'),
    linkText: 'Formularios en varios idiomas (en inglés)',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Formularios sin conexión',
    body: 'Recoge respuestas sin conexión y sincronízalas después.',
    link: lp('/features/offline-forms/'),
    linkText: 'Formularios sin conexión',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Campos prellenados',
    body: 'Completa respuestas conocidas desde el enlace, para que la gente escriba menos.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Campos prellenados (en inglés)',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Creador de formularios con IA',
    body: 'Describe un formulario y obtén un borrador listo para editar.',
    link: lp('/ai-form-generator/'),
    linkText: 'Generador de formularios con IA',
  },
]

// Sección: cambiar. Los pasos siguen el modal Importar formulario de la app y lib/migrator/formstack.rb.
const switchButtons = [{ link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true }]
const uiChip = (text) => `<span class='fsa-ui-chip'>${text}</span>`
const switchSteps = [
  {
    title: 'Elige Importar desde Formstack',
    description: 'En Formester, crea un formulario nuevo, elige Importar formulario y luego Importar desde Formstack.',
    rawHtml: uiChip('Importar formulario') + uiChip('Importar desde Formstack'),
  },
  {
    title: 'Pega el enlace del formulario y tu token',
    description:
      'Pega el enlace del formulario de Formstack y un token de acceso personal de Formstack, y haz clic en Generar formulario. El token se usa solo para la importación y no se guarda.',
    rawHtml: uiChip('Formstack Personal Access Token') + uiChip('Generar formulario'),
  },
  {
    title: 'Revisa el formulario y agrega documentos',
    description:
      'Las preguntas, los saltos de página y la lógica condicional se pasan, incluidos los campos de firma, calificación, matriz y carga de archivos. Agrega una plantilla de PDF o un flujo de trabajo y comparte el nuevo enlace.',
  },
]

const testimonialsHeading = [
  { text: 'Lo que dicen los equipos ', highlight: false, color: '#475467', bold: false },
  { text: 'en G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'Las opciones de PDF y de envío por correo son sólidas y fáciles de usar. ¡El soporte es inmejorable!',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Su soporte es de primera. Responden rápido a cualquier consulta y también ayudan con dudas técnicas y con la resolución de problemas.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Tener un solo lugar para crear distintos tipos de formularios y recoger respuestas me facilita esta parte de mi trabajo.',
  },
]

const relatedTitle = [{ text: 'Más comparaciones', highlight: false, color: '#475467', bold: false }]
const relatedCards = [
  {
    title: 'Jotform vs Formstack',
    body: 'Las dos herramientas lado a lado, con Formester como tercera opción.',
    link: lp('/jotform-vs-formstack/'),
    linkText: 'Lee la comparación (en inglés)',
  },
  {
    title: 'Las mejores alternativas a Formstack',
    body: 'Alternativas a Formstack comparadas por precio y funciones.',
    link: lp('/blog/best-formstack-alternatives/'),
    linkText: 'Mira la lista (en inglés)',
  },
  {
    title: 'Alternativa a Cognito Forms',
    body: 'Cómo se compara Formester con Cognito Forms.',
    link: lp('/cognito-forms-alternative/'),
    linkText: 'Comparar (en inglés)',
  },
  {
    title: 'Alternativa a Jotform',
    body: 'Cómo se compara Formester con Jotform.',
    link: lp('/jotform-alternative/'),
    linkText: 'Comparar',
  },
]

const faqTitle = [{ text: 'Preguntas frecuentes', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: '¿Formstack es de pago? ¿Tiene plan gratuito?',
    body: 'Sí, Formstack es de pago y no tiene plan gratuito. Ofrece una prueba gratuita de 14 días de Formstack Forms. Forms cuesta US$83 al mes con facturación anual (US$99 al mes con facturación mensual), y Suite cuesta US$250 al mes con facturación anual (US$299 al mes con facturación mensual).',
  },
  {
    id: 2,
    header: '¿Cómo se llama ahora Formstack? ¿Formstack es lo mismo que Intellistack?',
    body: 'La empresa detrás de Formstack cambió su marca a Intellistack en junio de 2025. Sus productos se siguen vendiendo con el nombre Formstack, incluidos Formstack Forms, Formstack Documents y Formstack Sign.',
  },
  {
    id: 3,
    header: '¿Cuál es la mejor alternativa a Formstack?',
    body: 'Depende de para qué uses Formstack. Si necesitas formularios, aprobaciones y documentos PDF autocompletados en un solo plan, Formester cubre los tres, y su plan Business cuesta US$45 al mes con facturación anual, frente a US$250 de Formstack Suite.',
  },
  {
    id: 4,
    header: '¿Hay una alternativa gratuita a Formstack?',
    body: 'Sí. El plan Free de Formester tiene formularios y respuestas ilimitados, pagos con Stripe, PayPal o Authorize.Net, un campo de firma, el creador de formularios con IA y 100 ejecuciones de flujos de trabajo al mes. Los documentos PDF están en el plan Business.',
  },
  {
    id: 5,
    header: '¿Cuál es una buena alternativa a Formstack Documents (WebMerge)?',
    body: 'El Editor de PDF de Formester. Diseñas el documento en una página en blanco, sobre tu propio PDF o con IA, y luego colocas campos del formulario en él. Cada envío lo rellena, y el PDF se manda por correo, se ofrece como descarga, se guarda en Google Drive o se envía por webhook. Forma parte del plan Business, US$45 al mes con facturación anual.',
  },
  {
    id: 6,
    header: '¿Puedo pasar mis formularios de Formstack a Formester?',
    body: 'Sí. Crea un formulario nuevo, elige Importar formulario y luego Importar desde Formstack, y pega el enlace del formulario junto con un token de acceso personal de Formstack. Las preguntas, los saltos de página y la lógica condicional se pasan.',
  },
  {
    id: 7,
    header: '¿Formester admite aprobaciones como Formstack?',
    body: 'Sí. Los flujos de trabajo incluyen un paso de Aprobación que envía un correo a cada aprobador desde tu propia cuenta de correo, y cada resultado puede llevar a un paso siguiente distinto. Los flujos de trabajo están en todos los planes: Free incluye 100 ejecuciones al mes y Business incluye 10.000.',
  },
  {
    id: 8,
    header: '¿Qué es mejor, Formstack o Google Forms?',
    body: 'Google Forms es gratis, pero no tiene pagos, aprobaciones ni documentos PDF. Formstack los tiene, pero todos sus planes son de pago, y los documentos y las aprobaciones requieren Suite. Formester es gratis para empezar, con pagos en el plan Free y documentos PDF en Business.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver precios', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    {
      name: 'keywords',
      content:
        'alternativa a formstack, competidores de formstack, alternativa a formstack documents, alternativa a webmerge',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content: 'Un contrato en PDF antes y después de que el envío de un formulario de Formester lo rellene',
    },
    { property: 'article:modified_time', content: '2026-10-15' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Business, facturación anual', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Alternativa a Formstack', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/formstack-alternative.global.css"></style>

<style scoped src="../assets/css/pages/formstack-alternative.css"></style>
