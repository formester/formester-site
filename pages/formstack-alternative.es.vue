<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Sin tarjeta de crédito · Documentos PDF en Business, desde US$45/mes con facturación anual"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${USER_COUNT} usuarios de todo el mundo confían en nosotros`"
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
          US$540, con facturación anual). Formester Personal, a US$12 al mes con facturación anual, quita nuestra marca
          y agrega lógica avanzada. Mira los <NuxtLink :to="lp('/pricing/')">precios de Formester</NuxtLink>. Todos los
          precios están en dólares estadounidenses (USD).
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Por qué cambian los equipos"
      description="Formstack limita los formularios, los envíos y los usuarios en cada plan. Formester limita mucho menos."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="approvals"
      eyebrow="Aprobaciones"
      :title="approvalsTitle"
      :description="approvalsDescription"
      :rows="approvalRows"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documentos"
      background="var(--gray-25, #fcfcfd)"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Herramientas de documentos"
      description="Elige Docupilot si solo necesitas documentos. Elige Formester si necesitas el formulario y el PDF juntos."
      colUs="Formester"
      colThem="Formstack Documents"
      colThem2="Docupilot"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="move-documents"
      eyebrow="Pasa tus documentos"
      description="Formester no importa plantillas de Formstack Documents. Subes cada documento en PDF y luego colocas en él los campos de tu formulario. El Editor de PDF forma parte de Formester Business, a US$45 al mes con facturación anual."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="moveDocsTitle"
      :cards="moveDocsCards"
      class="page-component-item"
    />

    <JotformAlternativeComparisonTable v-bind="featureComparison" class="page-component-item" />

    <CardGrid
      id="integrations"
      eyebrow="Integraciones"
      description="Es probable que hoy tus formularios alimenten una hoja de cálculo, un canal de chat o un CRM. Conecta esas mismas herramientas a Formester antes de dejar Formstack."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="integrationsTitle"
      :cards="integrationCards"
      class="page-component-item"
    />

    <JotformAlternativePickGuide v-bind="pickGuide" class="page-component-item" />

    <JotformAlternativeMoveSteps id="switch" v-bind="moveSteps" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comparaciones relacionadas"
      description="¿Sigues comparando? Estas guías cubren Formstack y sus competidores."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para empezar"
      heading="Prueba Formester antes de renovar Formstack"
      description="Importa uno de tus formularios de Formstack y envía una respuesta de prueba. No necesitas tarjeta de crédito."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.es'
import { ACCENTS } from '@/constants/workflow-steps'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const FORMSTACK_IMPORT_URL = 'https://app.formester.com/forms/create/import/formstack?locale=es'
const PAGE_URL = 'https://formester.com/es/alternativa-a-formstack/'
const META_TITLE = 'Alternativa gratis a Formstack: formularios y PDF | Formester'
const META_DESCRIPTION =
  'Alternativa gratis a Formstack con formularios ilimitados y aprobaciones. PDF autocompletados por US$45/mes, frente a US$250/mes de Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Formstack figures: formstack.com/pricing, checked 29 Dec 2026.
// Docupilot figures: docupilot.com/pricing, checked 29 Dec 2026.
// Formester figures: constants/plan.js (formester.com/pricing). Workflow run quotas per plan:
// formester-app db/migrate/20260831090000_add_workflow_plan_gating.rb (Free 100, Personal 1,000, Business 10,000).

// Real product screenshots, injected as raw HTML so they carry width/height and lazy loading.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Editor de PDF de Formester con campos de formulario colocados en una plantilla de contrato',
  true,
)}</div>`

const heroBadge = { text: 'Alternativa a Formstack', tag: '', link: null }
const heroTitle = [
  { text: 'La alternativa gratis a Formstack con ', highlight: false, color: '#475467', bold: false },
  { text: 'formularios y aprobaciones', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Empieza gratis con formularios ilimitados, respuestas ilimitadas y aprobaciones por correo. Formester Business agrega PDF que se rellenan solos, por US$45 al mes y con 25 miembros del equipo. Formstack Suite, el plan con aprobaciones y documentos, empieza en US$250 al mes con 3 usuarios creadores.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Importa tus formularios de Formstack', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Precios de Formstack frente a ', highlight: false, color: '#475467', bold: false },
  { text: 'precios de Formester', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack tiene dos planes que puedes comprar en línea. Solo Formstack Suite incluye aprobaciones y documentos.'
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
  { label: 'Envíos', values: ['1.000 por formulario', '5.000 por formulario', 'Ilimitados', 'Ilimitados'] },
  { label: 'Almacenamiento de archivos', values: ['2 GB', '10 GB', '100 MB', '50 GB'] },
  {
    label: 'Aprobaciones',
    values: ['No incluido', 'Incluido', '100 ejecuciones de flujos/mes', '10.000 ejecuciones de flujos/mes'],
  },
  {
    label: 'Documentos a partir de los envíos',
    values: ['No incluido', '250 entregas/mes', 'No incluido', 'PDF, sin límite mensual'],
  },
  {
    label: 'HIPAA',
    values: ['Complemento de pago', 'Complemento de pago', 'No incluido', 'Solo en el plan Enterprise'],
  },
  {
    label: 'Pruébalo gratis',
    values: ['Prueba de 14 días', 'La prueba es de Forms', 'Gratis para siempre', 'Empieza con Free'],
  },
]

// Section: why teams switch. Each card links to the page that proves it.
const whyTitle = [
  { text: 'Por qué los equipos cambian ', highlight: false, color: '#475467', bold: false },
  { text: 'de Formstack', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Todos los planes',
    tagColor: 'violet',
    title: 'Sin límites de formularios ni respuestas',
    body: 'Formstack Forms llega hasta 25 formularios y 1.000 envíos por formulario. Todos los planes de Formester, incluido Free, tienen formularios y respuestas ilimitados.',
    link: lp('/pricing/'),
    linkText: 'Compara los planes de Formester',
  },
  {
    tag: 'Plan Business',
    tagColor: 'blue',
    title: 'Espacio para todo el equipo',
    body: 'Formstack Forms incluye 1 usuario creador y Suite incluye 3. Formester Business incluye 25 miembros del equipo, que pueden editar juntos el mismo formulario.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Colaboración en tiempo real (en inglés)',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Documentos PDF por US$45, no US$250',
    body: 'Formstack incluye los documentos en Suite, a US$250 al mes. Formester incluye un Editor de PDF en Business, a US$45 al mes con facturación anual.',
    link: '#documents',
    linkText: 'Mira cómo funcionan los documentos de Formester',
  },
  {
    tag: 'Todos los planes',
    tagColor: 'amber',
    title: 'Aprobaciones en el plan gratuito',
    body: 'Formstack incluye aprobaciones a partir de Suite. Formester envía solicitudes de aprobación por correo en todos los planes, con 100 ejecuciones de flujos de trabajo al mes en Free.',
    link: '#approvals',
    linkText: 'Mira cómo funcionan las aprobaciones de Formester',
  },
]

// Section: approvals. Facts and mockup style from pages/features/approvals.vue.
const approvalsTitle = [
  { text: 'Alternativa a las aprobaciones de Formstack, ', highlight: false, color: '#475467', bold: false },
  { text: 'incluida en todos los planes', highlight: true, color: '#475467', bold: false },
]
const approvalsDescription =
  'Para enviar un formulario a aprobación en Formstack necesitas Suite, a US$250 al mes. Formester tiene un paso de aprobación en todos los planes, incluido Free. Free cubre 100 ejecuciones de flujos de trabajo al mes, Personal 1.000 y Business 10.000.'

const mockCard = (inner, maxWidth = 440) => `<div class='fsa-mock' style='max-width:${maxWidth}px;'>${inner}</div>`
const mockRow = (label, value) => `<div class='fsa-mock__row'><span>${label}</span><strong>${value}</strong></div>`
const mockButtons = `<div class='fsa-mock__buttons'><span class='fsa-mock__btn fsa-mock__btn--yes'>Aprobar</span><span class='fsa-mock__btn fsa-mock__btn--no'>Rechazar</span></div>`
const mockNode = (accent, label, detail) =>
  `<div class='fsa-mock__node' style='border-left-color:${ACCENTS[accent].fg};'><strong>${label}</strong><span>${detail}</span></div>`
const mockLine = `<div class='fsa-mock__line'></div>`

const approvalRows = [
  {
    kicker: 'Enviar',
    title: 'Envía cada solicitud a la persona indicada',
    body: 'Cuando alguien envía una solicitud de compra, su gerente debería recibirla de inmediato. En Formester, agregas un paso de aprobación al flujo de trabajo del formulario e indicas quién decide. Todas las personas de la lista reciben el correo, y la primera respuesta es la que cuenta.',
    bullets: [
      { text: 'Envía las solicitudes desde tu propia cuenta de Gmail, Outlook o SMTP' },
      { text: 'Incluye las respuestas del formulario en el correo, para que quien aprueba tenga los detalles' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>De: finanzas@tuempresa.com</div><div class='fsa-mock__title'>Se necesita aprobación: solicitud de compra de Maya Patel</div>${mockRow('Artículo', '2 escritorios de pie')}${mockRow('Proveedor', 'Office Supply Co.')}${mockRow('Total', 'US$1.240')}${mockButtons}`,
    ),
    link: lp('/features/approvals/'),
    linkText: 'Aprobaciones de formularios en Formester',
  },
  {
    kicker: 'Decidir',
    title: 'Quien aprueba decide desde el correo',
    body: 'Las personas que aprueban no necesitan una cuenta de Formester. Hacen clic en un botón del correo y confirman en una página web.',
    bullets: [
      { text: 'Usa Aprobar y Rechazar, o agrega tu propia opción, como Pedir cambios' },
      { text: 'Deja el comentario como opcional, obligatorio o desactivado' },
      { text: 'Activa el inicio de sesión cuando solo deban responder personas de tu organización' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Tu respuesta</div><div class='fsa-mock__choices'><span class='fsa-mock__choice fsa-mock__choice--on'>Aprobar</span><span class='fsa-mock__choice'>Pedir cambios</span><span class='fsa-mock__choice'>Rechazar</span></div><div class='fsa-mock__meta'>Comentario (opcional)</div><div class='fsa-mock__input'>De acuerdo, pero la próxima vez pídelo al proveedor habitual.</div>`,
    ),
  },
  {
    kicker: 'Escalar',
    title: 'Agrega una segunda aprobación para las solicitudes más grandes',
    body: 'Para un gasto de US$50 puede bastar con un gerente. Para uno de US$5.000, puedes enviar la solicitud a finanzas después de que el gerente la acepte. Si alguien la rechaza, Formester puede enviar un correo a quien la pidió, con el motivo.',
    bullets: [
      { text: 'Conecta los pasos de aprobación en el orden que necesites' },
      { text: 'Mira quién decidió, cuándo y qué escribió' },
    ],
    mediaHtml: mockCard(
      [
        mockNode('trigger', 'Formulario enviado', 'Reembolso de gastos'),
        mockNode('approval', 'Aprobación', 'Gerente'),
        mockNode('logic', 'Condición', 'Si el total es de US$5.000 o más'),
        mockNode('approval', 'Aprobación', 'Finanzas'),
        mockNode('email', 'Enviar correo', 'Avisar a quien hizo la solicitud'),
      ].join(mockLine),
      360,
    ),
    link: lp('/features/workflows/'),
    linkText: 'Flujos de trabajo de Formester (en inglés)',
  },
]

// Section: documents. Facts from the PDF Editor on formester-app origin/master (Business plan only).
const docsTitle = [
  { text: 'Una alternativa a Formstack Documents (WebMerge) ', highlight: false, color: '#475467', bold: false },
  { text: 'que vive dentro de tus formularios', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents antes se llamaba WebMerge. Rellena documentos con los datos que recopilas, y Formstack Suite incluye 250 entregas de documentos al mes. En Formester, cada formulario tiene su propio Editor de PDF, así que creas el formulario y su PDF en un solo lugar. El Editor de PDF forma parte de Formester Business, a US$45 al mes con facturación anual.'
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
      { text: 'Vista previa del PDF con respuestas reales antes de enviarlo' },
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
    title: 'El PDF se envía automáticamente',
    body: 'Elige PDF conectado al configurar dónde se envían las respuestas del formulario. Se adjunta a tu notificación o a la respuesta automática para quien respondió, se ofrece en la página de agradecimiento, se guarda en Google Drive o se envía como enlace en un webhook o en un paso de un flujo de trabajo. También puedes descargar muchos a la vez desde Resultados.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/bd22d89e9868cf36_pdf-connected-template.webp',
      800,
      641,
      'Resumen en PDF de la admisión de un cliente, generado con las respuestas de un formulario de Formester',
    ),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Convierte cualquier formulario en PDF (en inglés)',
  },
]

const docsCompareTitle = [
  { text: 'Formstack Documents frente a ', highlight: false, color: '#475467', bold: false },
  { text: 'Docupilot y Formester', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Precio al mes',
    us: 'US$45 con facturación anual, en Business',
    them: 'US$250 con facturación anual, en Suite',
    them2: 'Desde US$29, prueba gratuita de 14 días',
  },
  { feature: 'Documentos al mes', us: 'Sin límite mensual', them: '250', them2: '100 en el plan de US$29' },
  {
    feature: 'Crea',
    us: 'PDF',
    them: 'PDF, Word, Excel, PowerPoint, HTML, XML y JPG',
    them2: 'PDF, Word, PowerPoint, HTML y PNG',
  },
  {
    feature: 'Creador de formularios incluido',
    us: 'Sí, formularios ilimitados',
    them: 'Sí, 100 formularios en Suite',
    them2: 'Sí, formularios básicos para rellenar sus plantillas',
  },
]

// Section: move documents. Formstack template types: formstack.com/products/documents, checked 29 Dec 2026.
const moveDocsTitle = [
  { text: 'Pasa tus plantillas de WebMerge ', highlight: false, color: '#475467', bold: false },
  { text: 'a Formester', highlight: true, color: '#475467', bold: false },
]
const moveDocsCards = [
  {
    tag: 'Paso 1',
    title: 'Busca tus archivos originales de Formstack Documents',
    body: 'Formstack Documents, antes llamado WebMerge, funciona con plantillas de Word, PowerPoint, PDF y CSV. Busca el archivo original de cada una. Empieza por el documento que envías con más frecuencia.',
  },
  {
    tag: 'Paso 2',
    title: 'Guarda cada plantilla de WebMerge como PDF',
    body: 'El Editor de PDF de Formester parte de un PDF. Abre tu archivo de Word o PowerPoint, borra los campos de combinación antiguos, como {$FirstName}, y guárdalo como PDF.',
  },
  {
    tag: 'Paso 3',
    title: 'Coloca los campos de tu formulario de Formester en el PDF',
    body: 'Abre el Editor de PDF en tu formulario de Formester y sube el PDF. Coloca cada campo del formulario donde va la respuesta. Los campos de combinación de Formstack Documents no se transfieren.',
    link: lp('/features/document-generation/'),
    linkText: 'Generación de documentos en Formester (en inglés)',
  },
  {
    tag: 'Paso 4',
    title: 'Elige adónde envía Formester el PDF',
    body: 'Envía el PDF terminado por correo, ofrécelo como descarga o guárdalo en Google Drive. Envía una respuesta de prueba y compara el resultado con tu documento anterior antes de cancelar Formstack.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'De formulario a PDF en Formester (en inglés)',
  },
]

// Section: features. Formester plans from constants/plan.js. Formstack: formstack.com/pricing, /features and
// /integrations, checked 29 Dec 2026. Rows Formstack doesn't state publicly are left out.
const featureComparison = {
  heading: 'Formester y Formstack: comparación de funciones',
  intro:
    'Los precios están en dólares estadounidenses al mes, con facturación anual. Una marca de verificación muestra dónde Formester te da más o cuesta menos.',
  betterLabel: 'Mejor aquí:',
  columns: {
    feature: 'Función',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Formstack', logo: '/img/compare-logos/formstack.png' },
  },
  groups: [
    {
      title: 'Crear formularios',
      rows: [
        {
          label: 'Lógica condicional',
          ours: [
            { text: 'Lógica condicional', href: lp('/features/conditional-logic/') },
            ' en todos los planes. Saltos entre páginas y reglas Y/O desde Personal, US$12',
          ],
          theirs: 'Mostrar u ocultar campos',
        },
        {
          label: 'Creador de formularios con IA',
          ours: [
            { text: 'Generador de formularios con IA', href: lp('/ai-form-generator/') },
            ' en todos los planes, 2 formularios al día en Free',
          ],
          theirs: 'Sí',
        },
        {
          label: 'Pagos',
          ours: [
            { text: 'Pagos en línea', href: lp('/features/online-payments/') },
            ' en todos los planes, con Stripe, PayPal y Authorize.Net',
          ],
          theirs: 'Stripe, PayPal, Authorize.Net, Braintree y otros',
        },
        {
          label: 'Firmas',
          ours: [
            { text: 'Campo de firma', href: lp('/features/electronic-signature/') },
            ' en todos los planes, incluido Free',
          ],
          theirs: 'Firmas electrónicas ilimitadas en Suite, US$250',
        },
        {
          label: 'Guardar y continuar',
          ours: [{ text: 'Guardar y continuar', href: lp('/features/save-and-continue/') }, ' en Business, US$45'],
          theirs: 'Sí',
        },
        {
          label: 'Envíos parciales',
          ours: [
            { text: 'Envíos parciales (en inglés)', href: lp('/features/partial-submissions/') },
            ' en Business, US$45',
          ],
          theirs: 'Sí',
        },
      ],
    },
    {
      title: 'Después de cada envío',
      rows: [
        {
          label: 'Aprobaciones',
          ours: [
            { text: 'Pasos de aprobación', href: lp('/features/approvals/') },
            ' en todos los planes, incluido Free',
          ],
          theirs: 'Desde Suite, US$250',
          oursIsBetter: true,
        },
        {
          label: 'Documentos PDF',
          ours: [
            { text: 'Editor de PDF (en inglés)', href: lp('/features/document-generation/') },
            ' en Business, US$45, sin límite mensual',
          ],
          theirs: 'Desde Suite, US$250, con 250 entregas al mes',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Conexiones, seguridad y soporte',
      rows: [
        {
          label: 'Integraciones',
          ours: [
            'Slack, Gmail, Notion, Zapier y 1 hoja de Google Sheets en Free. HubSpot en Personal. Salesforce en Business. ',
            { text: 'Ver todas las integraciones', href: lp('/integrations/') },
          ],
          theirs: 'Más de 300 integraciones',
        },
        {
          label: 'Salesforce',
          ours: 'Envía respuestas a Salesforce, en Business, US$45',
          theirs: 'Integración, más productos aparte creados dentro de Salesforce',
        },
        {
          label: 'Acceso a la API',
          ours: 'Business, US$45',
          theirs: 'Complemento de pago, o Enterprise con precio personalizado',
        },
        {
          label: 'HIPAA',
          ours: [
            { text: 'Formularios HIPAA (en inglés)', href: lp('/hipaa-compliant-form-builder/') },
            ' en Enterprise, con un BAA firmado',
          ],
          theirs: 'Complemento de pago para Forms y Suite',
        },
        {
          label: 'Soporte',
          ours: 'Soporte por chat en todos los planes, incluido Free',
          theirs:
            'Asistente de IA 24/7. Agentes humanos de lunes a viernes, de 8 a. m. a 4 p. m. (hora del Este de EE. UU.)',
        },
      ],
    },
  ],
  notes: [
    [
      'Formester también tiene ',
      { text: 'formularios sin conexión', href: lp('/features/offline-forms/') },
      ' y ',
      { text: 'campos prellenados (en inglés)', href: lp('/features/pre-fill-fields/') },
      ' en todos los planes, y ',
      { text: 'traducciones del formulario (en inglés)', href: lp('/features/multi-language-form-translations/') },
      ' en Business.',
    ],
  ],
}

// Section: integrations. Each card links to a page that already shows up for "formstack <tool> integration" searches.
const integrationsTitle = [
  { text: 'Reemplaza tus integraciones de Formstack ', highlight: false, color: '#475467', bold: false },
  { text: 'con Formester', highlight: true, color: '#475467', bold: false },
]
const integrationCards = [
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Google Sheets',
    body: 'Agrega cada respuesta de Formester a una hoja de cálculo como una fila nueva. Free conecta 1 hoja, y los planes de pago no tienen límite.',
    link: lp('/integrations/google-sheets/'),
    linkText: 'Integración con Google Sheets',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Slack',
    body: 'Publica las respuestas nuevas de Formester en un canal de Slack, para que tu equipo las vea sin abrir otra aplicación.',
    link: lp('/integrations/slack/'),
    linkText: 'Integración con Slack',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Gmail',
    body: 'Envía los correos de Formester desde tu propia dirección de Gmail, incluidas las solicitudes de aprobación.',
    link: lp('/integrations/gmail/'),
    linkText: 'Integración con Gmail (en inglés)',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Salesforce',
    body: 'Crea un lead, un contacto u otro registro de Salesforce a partir de cada respuesta de Formester.',
    link: lp('/integrations/salesforce/'),
    linkText: 'Integración con Salesforce (en inglés)',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'Asana',
    body: 'Crea una tarea de Asana a partir de cada respuesta de Formester, con las respuestas ya incluidas.',
    link: lp('/integrations/asana/'),
    linkText: 'Integración con Asana (en inglés)',
  },
  {
    tag: 'Plan Free',
    tagColor: 'violet',
    title: 'Webhooks y Zapier',
    body: 'Envía las respuestas de Formester a tu propio sistema con un webhook, o a miles de aplicaciones con Zapier. Free incluye 1 webhook.',
    link: lp('/integrations/webhook/'),
    linkText: 'Integración con webhooks (en inglés)',
  },
]

// Section: which to pick.
const pickGuide = {
  heading: 'Formester o Formstack: ¿cuál te conviene?',
  intro:
    'Elige Formester si quieres formularios, aprobaciones y PDF sin pagar Suite. Formstack te conviene más si tu equipo trabaja dentro de Salesforce o necesita un producto de firma.',
  cards: [
    {
      icon: IconListChecks,
      title: 'Necesitas aprobaciones con poco presupuesto',
      paragraphs: [
        'Elige Formester. Las aprobaciones están en todos los planes, desde 100 ejecuciones de flujos de trabajo al mes en Free. Formstack incluye aprobaciones a partir de Suite, a US$250 al mes.',
      ],
    },
    {
      icon: IconFileCheck,
      title: 'Conviertes los envíos en PDF',
      paragraphs: [
        'Elige Formester Business, a US$45 al mes con facturación anual. Un cliente rellena tu formulario de admisión y Formester le envía por correo el acuerdo terminado en PDF. No hay límite mensual de PDF.',
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Más de tres personas crean formularios',
      paragraphs: [
        'Elige Formester Business, que incluye 25 miembros del equipo. Formstack Suite incluye 3 usuarios creadores, y puedes pagar para agregar más.',
      ],
    },
    {
      icon: IconHeart,
      title: 'Recopilas datos de salud',
      paragraphs: [
        [
          'Los dos pueden servirte. Formstack vende HIPAA como complemento de Forms y Suite. Formester firma un Business Associate Agreement (BAA) en Enterprise, que tiene precio personalizado. Lee sobre los ',
          { text: 'formularios HIPAA de Formester (en inglés)', href: lp('/hipaa-compliant-form-builder/') },
          '.',
        ],
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Cuándo quedarte en Formstack',
    reasons: [
      'Necesitas un proveedor con SOC 2 o ISO 27001. Formester todavía no tiene ninguna de las dos.',
      'Tu equipo crea y gestiona formularios dentro de Salesforce. Formester Business puede enviar respuestas a Salesforce, pero los formularios se crean en Formester.',
      'Necesitas los documentos terminados como archivos de Word. Formester solo crea PDF.',
      'Envías contratos para que los firmen. Suite incluye Formstack Sign con firmas electrónicas ilimitadas. Formester tiene un campo de firma dentro del formulario.',
    ],
  },
}

// Section: switch. Steps match the app's import screen (import-form-layout.vue) and lib/migrator/formstack.rb.
const moveSteps = {
  badge: 'Cámbiate',
  heading: 'Pasa tus formularios de Formstack a Formester',
  intro:
    'No tienes que rehacer a mano tus formularios de Formstack. Formester copia las preguntas, las páginas y la lógica, un formulario a la vez.',
  buttons: [{ id: 'start', text: 'Empezar gratis', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Elige Importar desde Formstack',
      description: [
        'En Formester, crea un formulario nuevo, haz clic en ',
        { strong: 'Importar formulario' },
        ' y luego en ',
        { strong: 'Importar desde Formstack' },
        '. También puedes ir directo a la ',
        { text: 'página de importación de Formstack', href: FORMSTACK_IMPORT_URL, newTab: true },
        '.',
      ],
      visual: { button: 'Importar desde Formstack' },
    },
    {
      title: 'Pega tu token de acceso de Formstack y elige un formulario',
      description: [
        'Para esto, tu plan de Formstack necesita acceso a la API. Formester usa el token para la importación y nunca lo guarda. Elige tu formulario de la lista y haz clic en ',
        { strong: 'Generar formulario' },
        '. ¿No tienes acceso a la API? Sube tu formulario en PDF o descríbelo, y ',
        { text: 'la IA lo crea por ti', href: lp('/ai-form-generator/') },
        '.',
      ],
      visual: {
        fields: [
          { label: 'Token de acceso personal de Formstack', value: '••••••••••••7c1e' },
          { label: 'Seleccionar un formulario', value: 'Admisión de clientes', select: true },
        ],
        button: 'Generar formulario',
      },
    },
    {
      title: 'Revisa tu nuevo formulario de Formester',
      description:
        'Formester copia tus preguntas, saltos de página, campos obligatorios y reglas para mostrar u ocultar. También se pasan los campos de firma, calificación, matriz, tabla y carga de archivos. Agrega de nuevo los campos de pago y de producto, y luego actualiza las reglas que los usan. Las reglas que usan Y u O funcionan desde Formester Personal, a US$12 al mes con facturación anual.',
      visual: {
        items: [
          { text: 'Preguntas y páginas', status: 'Importado', done: true },
          { text: 'Reglas para mostrar u ocultar', status: 'Importado', done: true },
          { text: 'Campos de pago y de producto', status: 'Rehacer', done: false },
        ],
      },
    },
    {
      title: 'Comparte el nuevo formulario de Formester',
      description:
        'Configura tus aprobaciones y PDF en Formester y envía una respuesta de prueba. Descarga tus envíos anteriores de Formstack antes de cancelar, porque la importación copia solo el formulario. Después reemplaza el enlace o el código insertado de Formstack en tu sitio.',
      visual: {
        items: [
          { text: 'Respuesta de prueba recibida', status: 'Listo', done: true },
          { text: 'Envíos anteriores descargados', status: 'Listo', done: true },
          { text: 'Formulario nuevo en tu sitio', status: 'Listo', done: true },
        ],
      },
    },
  ],
}

const testimonialsHeading = [
  { text: 'Lo que dicen los equipos ', highlight: false, color: '#475467', bold: false },
  { text: 'en G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  // Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026.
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

const relatedTitle = [
  { text: 'Compara los competidores de Formstack ', highlight: false, color: '#475467', bold: false },
  { text: 'y sus alternativas', highlight: true, color: '#475467', bold: false },
]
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

const faqTitle = [
  { text: 'Preguntas sobre la alternativa a Formstack', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: '¿Hay una alternativa gratuita a Formstack?',
    body: 'Sí. Formester tiene un plan gratuito con formularios y respuestas ilimitados, un campo de firma y pagos con Stripe, PayPal o Authorize.Net. También incluye el creador de formularios con IA y 100 ejecuciones de flujos de trabajo al mes para aprobaciones. Los documentos PDF están en Formester Business, a US$45 al mes con facturación anual.',
  },
  {
    id: 2,
    header: '¿Cuál es la mejor alternativa a Formstack?',
    body: 'Depende de para qué uses Formstack. Formester es para equipos que necesitan formularios, aprobaciones y PDF autocompletados en un solo plan, a US$45 al mes con facturación anual. Docupilot es para equipos que solo necesitan documentos. Vale la pena mirar FormAssembly si tu equipo trabaja en Salesforce.',
  },
  {
    id: 3,
    header: '¿Cuánto cuesta Formstack?',
    body: 'Formstack Forms cuesta US$83 al mes con facturación anual, o US$99 con pago mensual. Formstack Suite cuesta US$250 al mes con facturación anual, o US$299 con pago mensual. Formstack no tiene plan gratuito, pero ofrece una prueba gratuita de 14 días de Formstack Forms.',
  },
  {
    id: 4,
    header: '¿Cómo se llama ahora Formstack? ¿Formstack es lo mismo que Intellistack?',
    body: 'Intellistack es la empresa detrás de Formstack. Cambió su nombre de Formstack a Intellistack en junio de 2025. Sus productos siguen usando el nombre Formstack, incluidos Formstack Forms, Formstack Documents y Formstack Sign.',
  },
  {
    id: 5,
    header: '¿Qué desventajas tiene Formstack?',
    body: 'Las principales desventajas de Formstack son su precio y los límites de sus planes. Formstack no tiene plan gratuito. Formstack Forms permite 1 usuario creador, 25 formularios y 1.000 envíos por formulario. Las aprobaciones y los documentos requieren Suite, a US$250 al mes con facturación anual.',
  },
  {
    id: 6,
    header: '¿Puedo pasar mis formularios de Formstack a Formester?',
    body: 'Sí. En Formester, elige Importar formulario y luego Importar desde Formstack, pega tu token de acceso de Formstack y elige un formulario. Para el token, tu plan de Formstack necesita acceso a la API. Si no lo tienes, sube tu formulario en PDF y la IA de Formester lo crea por ti. El plan Free incluye 2 formularios con IA al día.',
  },
  {
    id: 7,
    header: '¿Formester tiene aprobaciones como Formstack?',
    body: 'Sí. Formester tiene un paso de aprobación que envía un correo a cada persona que aprueba, y esas personas no necesitan una cuenta. Puedes agregar varios niveles, como un gerente y luego finanzas. Las aprobaciones están en todos los planes de Formester, con 100 ejecuciones de flujos de trabajo al mes en Free y 10.000 en Business.',
  },
  {
    id: 8,
    header: '¿Cuál es una buena alternativa a Formstack Documents (WebMerge)?',
    body: 'Formester es una buena alternativa a Formstack Documents si creas PDF a partir de las respuestas de un formulario. Subes tu propio PDF o diseñas uno, y luego colocas en él los campos del formulario. Cada envío rellena el PDF, y Formester lo envía por correo, lo guarda en Google Drive o lo ofrece como descarga. Forma parte de Formester Business, a US$45 al mes con facturación anual.',
  },
  {
    id: 9,
    header: '¿Formester cumple con HIPAA como Formstack?',
    body: 'Sí, en el plan Enterprise de Formester, que incluye un Business Associate Agreement (BAA) firmado. Formstack vende HIPAA como complemento de sus planes Forms y Suite.',
  },
  {
    id: 10,
    header: '¿Cuál es mejor, Formstack o Jotform?',
    body: 'Jotform es mejor si quieres un plan gratuito o una biblioteca grande de plantillas. Formstack es mejor si tu equipo trabaja dentro de Salesforce o necesita los documentos terminados como archivos de Word.',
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
    { property: 'article:modified_time', content: '2026-12-29' },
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
