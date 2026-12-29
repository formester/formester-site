<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Crear mi formulario"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Más de ${USER_COUNT} usuarios en todo el mundo`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Plantillas"
      description="Elige la que más se parezca a lo que inspeccionas y cambia las preguntas, los colores y el logo. Todas las plantillas son gratis. Las plantillas están en inglés."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Ver todas las
      <NuxtLink :to="lp('/templates/categories/inspection-forms/')"
        >plantillas de formularios de inspección (en inglés)</NuxtLink
      >.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Ejemplo" :title="sampleTitle" :description="sampleDescription" />
        <div class="insp-sample">
          <div v-for="part in sampleParts" :key="part.image" class="insp-sample__part">
            <div class="insp-sample__frame">
              <img
                :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${part.image}.webp`"
                :alt="part.alt"
                width="900"
                :height="part.height"
                loading="lazy"
              />
            </div>
            <ul class="if-sample__list">
              <li v-for="item in part.questions" :key="item.question" class="if-sample__item">
                <h3 class="if-sample__question">{{ item.question }}</h3>
                <p class="if-sample__why">{{ item.why }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="offline" class="insp-offline page-component-item">
      <div class="if-inner insp-offline__grid">
        <div>
          <SectionHeader
            eyebrow="Funciona sin conexión"
            align="left"
            spacing="none"
            :title="offlineTitle"
            :description="offlineDescription"
          />
          <ol class="insp-offline__steps">
            <li v-for="step in offlineSteps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </li>
          </ol>
          <p class="insp-offline__more">
            Lee más sobre los <NuxtLink :to="lp('/features/offline-forms/')">formularios sin conexión</NuxtLink> o
            compara los
            <NuxtLink :to="lp('/blog/best-offline-form-builders/')"
              >mejores creadores de formularios sin conexión (en inglés)</NuxtLink
            >.
          </p>
        </div>
        <div class="insp-offline__phones">
          <figure v-for="phone in offlinePhones" :key="phone.image">
            <img
              :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${phone.image}.webp`"
              :alt="phone.alt"
              width="720"
              height="1451"
              loading="lazy"
            />
            <figcaption>{{ phone.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo crear un formulario de inspección"
      description="Describe tu formulario en el creador de formularios con IA de Formester, usa una plantilla o empieza con un formulario en blanco. Puedes cambiar cada pregunta antes de que la vea tu equipo."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="answers"
      eyebrow="Antes y después de la visita"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Comparación"
      colThem="Google Forms"
      colThem2="Lista en papel"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      ¿Estás viendo otras herramientas? Lee nuestra lista del
      <NuxtLink :to="lp('/blog/best-field-service-form-software/')"
        >mejor software de formularios para trabajo de campo (en inglés)</NuxtLink
      >.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Empezar gratis"
      heading="Haz tu próxima inspección sin papel"
      description="Crea tu formulario de inspección gratis, comparte un enlace con tu equipo y guarda todos los informes en un solo lugar."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.es'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/app-de-inspeccion/'
const META_TITLE = 'App de inspección: formularios sin conexión | Formester'
const META_DESCRIPTION =
  'Crea tu app de inspección gratis: formularios con lista de verificación, fotos y firmas que tu equipo completa en el celular, incluso sin internet.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'App de inspección', highlight: true, color: '#000000', bold: false },
  { text: ' gratis para crear tus formularios', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Di qué inspecciona tu equipo y la IA crea el formulario. Los inspectores lo completan en el celular, incluso sin internet, y todos los informes se guardan en un solo lugar.'
const heroPlaceholder =
  'Describe tu formulario. Ejemplo: una inspección semanal de seguridad en un almacén, con lista de verificación, fotos y una firma.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Seguridad en obra',
    text: 'Crea un formulario de inspección de seguridad en obra. Pide la obra, el inspector y la fecha. Agrega una lista con Cumple, No cumple y N/A para salidas, extintores, iluminación, almacenamiento, equipos y equipo de protección. Después pide cada problema encontrado, fotos, el resultado general y una firma.',
  },
  {
    id: 2,
    label: 'Vehículo',
    text: 'Crea un formulario de inspección de vehículos para una flota de reparto. Pide el conductor, el número del vehículo, la fecha y el kilometraje. Agrega una lista con Cumple y No cumple para llantas, frenos, luces, espejos y líquidos. Después pide notas, fotos de los daños y una firma.',
  },
  {
    id: 3,
    label: 'Vivienda en alquiler',
    text: 'Crea un formulario de inspección de entrada para una vivienda en alquiler. Pide la dirección, el nombre del inquilino y la fecha. Agrega una valoración del estado de cada habitación, un campo de notas, fotos y firmas del inquilino y del propietario.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plan Free' },
  { id: 2, text: 'Sin tarjeta de crédito' },
  { id: 3, text: 'Funciona sin conexión' },
]

const templatesTitle = plain('Plantillas gratis de formularios de inspección')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Ver plantilla' })
const templateCards = [
  template(
    'Informe de inspección',
    'Para viviendas, obras y equipos. Registra qué revisaste, qué estaba mal y quién lo va a arreglar.',
    'inspection-report-template',
  ),
  template(
    'Lista de inspección de vehículos',
    'Para flotas y conductores. Incluye revisiones antes y después del viaje.',
    'vehicle-inspection-checklist',
  ),
  template(
    'Inspección de obra',
    'Para equipos de construcción. Registra el equipo de protección y los riesgos en la obra.',
    'job-site-inspection-form-25351',
  ),
  template(
    'Inspección de entrada a la vivienda',
    'Para propietarios y administradores. Registra el estado de la vivienda el día de la entrada.',
    'move-in-inspection-checklist',
  ),
  template(
    'Inspección contra incendios',
    'Para edificios y lugares de trabajo. Registra la revisión de equipos, notas de seguridad y fotos.',
    'fire-inspection-form-2567',
  ),
  template(
    'Inspección de extintores',
    'Para equipos de seguridad y mantenimiento. Una lista corta para cada extintor.',
    'fire-extinguisher-inspection-form-25350',
  ),
  template(
    'Inspección de montacargas',
    'Para almacenes. Comprueba que el montacargas es seguro antes del turno.',
    'forklift-inspection-form-25347',
  ),
  template(
    'Inspección de arneses',
    'Para quienes trabajan en altura. Registra el estado de cada arnés.',
    'safety-harness-inspection-form-17383',
  ),
  template(
    'Inspección de techos',
    'Para techadores y propietarios. Registra el estado de un techo.',
    'roof-inspection-form-25348',
  ),
]

const sampleTitle = plain('Un ejemplo de formulario de inspección y el porqué de cada pregunta')
const sampleDescription =
  'Quien no estuvo en el lugar debe poder leer el informe y saber qué estaba mal y quién lo está arreglando. El ejemplo está en inglés.'
const sampleParts = [
  {
    image: 'd443cac6f20c37b4_sample-1-checklist',
    height: 1235,
    alt: 'Parte superior de un informe de inspección hecho en Formester para un almacén, con un punto que no cumple en la lista',
    questions: [
      {
        question: 'Lugar, inspector y fecha',
        why: 'Los necesitas para encontrar el informe después. Márcalos como obligatorios, para que no llegue ningún informe sin ellos.',
      },
      {
        question: 'Lista de verificación',
        why: 'Pon todos los puntos en una tabla con Cumple, No cumple y N/A. El inspector toca una vez por punto, y N/A muestra que no se saltó nada por error.',
      },
      {
        question: 'Nombres cortos para cada punto',
        why: 'La mayoría de los inspectores leerá la lista en un celular, y los nombres cortos caben en una línea.',
      },
    ],
  },
  {
    image: '95748ed8a9ee6007_sample-2-findings',
    height: 1235,
    alt: 'Un hallazgo del informe de inspección, con el lugar del problema, lo que vio el inspector, la gravedad, quién lo arregla y la fecha límite',
    questions: [
      {
        question: 'Hallazgos',
        why: 'Cada problema tiene su propia entrada. Si hay más de uno, el inspector agrega otra con un botón.',
      },
      {
        question: '¿Qué tan grave es?',
        why: 'Alta, media o baja le dice a tu equipo qué arreglar primero.',
      },
      {
        question: '¿Quién lo arregla y para cuándo?',
        why: 'Un problema sin nombre ni fecha se olvida fácilmente.',
      },
    ],
  },
  {
    image: '910fb1f245514aa5_sample-3-sign-off',
    height: 1235,
    alt: 'Final del informe de inspección, con carga de fotos, el resultado general y las firmas del inspector y del responsable del lugar',
    questions: [
      {
        question: 'Fotos de los problemas',
        why: 'Quien hace la reparación ve qué está mal antes de llegar. Los inspectores pueden agregar varias fotos a la vez.',
      },
      {
        question: 'Resultado general',
        why: 'Después puedes filtrar por este dato y ver todos los lugares que no cumplieron.',
      },
      {
        question: 'Firmas',
        why: 'Muestran quién hizo la inspección y que el responsable o el propietario vio el informe.',
      },
    ],
  },
]

const offlineTitle = plain('Inspecciona todo el día sin internet')
const offlineDescription =
  'En sótanos, azoteas y lugares remotos muchas veces no hay señal. Formester guarda cada informe en el celular hasta que se pueda enviar.'
const offlineSteps = [
  {
    title: 'Antes de salir',
    body: 'Activa la opción Work offline en los ajustes del formulario y ábrelo en cada celular mientras tengas internet.',
  },
  {
    title: 'En el lugar',
    body: 'Completa y envía un informe tras otro. El número de la esquina muestra cuántos están en espera.',
  },
  {
    title: 'De nuevo con conexión',
    body: 'Abre el formulario otra vez y los informes en espera se envían a tus resultados.',
  },
]
const offlinePhones = [
  {
    image: '3f6970f6db43cfee_offline-1-fill-in',
    alt: 'Un informe de inspección que se completa en un celular en modo avión, con dos informes anteriores en espera de envío',
    caption: 'Completar un informe sin señal',
  },
  {
    image: '196c3fc256fb5675_offline-2-saved',
    alt: 'Un celular en modo avión que muestra que el informe está guardado y se enviará cuando haya internet',
    caption: '3 informes en espera de envío',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear un formulario gratis', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Agrega tu lista de verificación',
    description:
      'Usa un campo Matrix para la lista. Escribe una fila por cada cosa que inspeccionas y usa Cumple, No cumple y N/A como columnas.',
    rawHtml: shot(
      'df2a0409a82debd0_step-1-checklist',
      1180,
      600,
      'Un informe de inspección en el editor de Formester, con los ajustes de la lista abiertos',
    ),
  },
  {
    id: 2,
    title: 'Pregunta por cada problema',
    description:
      'Pon las preguntas sobre un problema en un campo Repeater Field, para que el inspector agregue todos los que encuentre. Después agrega un campo File Upload para las fotos y un campo Signature para la firma. El plan Free incluye 100 MB de almacenamiento.',
    rawHtml: shot(
      'cf4387130dcdb073_step-2-findings',
      1180,
      600,
      'Las preguntas sobre hallazgos de un informe de inspección en el editor de Formester',
    ),
  },
  {
    id: 3,
    title: 'Activa Work offline',
    description:
      'Esta opción guarda los informes sin internet. Está en los ajustes del formulario, en Navigation and display.',
    rawHtml: shot(
      '0dc1a21ef94aeb0d_step-3-work-offline',
      1000,
      620,
      'Ajustes de navegación en Formester, con la opción Work offline activada',
    ),
  },
  {
    id: 4,
    title: 'Compártelo con tus inspectores',
    description:
      'Para publicar necesitas una cuenta gratis. Envía el enlace a tu equipo, o imprime el código QR y pégalo en la máquina, el vehículo o la puerta que inspeccionan.',
    rawHtml: shot(
      '5940199698b37c0a_step-4-share',
      1040,
      486,
      'La pestaña para compartir en Formester, con el enlace del formulario y un botón para generar el código QR',
    ),
  },
]

const answersTitle = plain('Deja atrás el portapapeles y el archivador')
const answersRows = [
  {
    title: 'Empieza con la lista en papel que usas ahora',
    body: 'Adjunta un PDF o una foto de tu lista en el cuadro de arriba de esta página. La IA convierte las preguntas en campos que tu equipo puede completar en el celular.',
    bullets: [
      { text: 'Revisa las preguntas y cambia lo que quieras antes de publicar.' },
      {
        text: '¿Aún no tienes una lista? Nuestra plantilla de informe de inspección también viene en PDF en blanco y en Word, en inglés.',
      },
    ],
    link: lp('/templates/inspection-report-template/'),
    linkText: 'Ver la plantilla de informe de inspección (en inglés)',
    mediaHtml: shot(
      '5848fd0d81a370e6_paper-inspection-report',
      1100,
      898,
      'La primera página de un informe de inspección en papel sin completar, con una lista de zonas para marcar',
    ),
  },
  {
    title: 'Ve todas las inspecciones en una tabla',
    body: 'Abre los resultados en Formester para ver cada lugar, inspector, fecha y resultado. Busca un lugar, filtra por resultado o exporta la lista en un archivo CSV.',
    bullets: [
      { text: 'Recibe un correo en cuanto llega un informe.' },
      {
        text: 'Usa un flujo de trabajo para avisar a las personas indicadas cuando una inspección no cumple y enviar un formulario de acción correctiva.',
      },
      { text: 'Guarda cada informe en PDF con tu propio diseño, en el plan Business.' },
    ],
    link: lp('/workflow-templates/inspection-checklist-corrective-action/'),
    linkText: 'Ver el flujo de acción correctiva (en inglés)',
    mediaHtml: shot(
      'c7208172f18f3008_inspection-results',
      1500,
      384,
      'Informes de inspección en Formester, con una fila por lugar que muestra el inspector, la fecha y el resultado general',
    ),
  },
]

const compareTitle = plain('¿Formester, Google Forms o papel?')
const compareDescription =
  'El papel sirve para una sola revisión. Un formulario online ayuda cuando tienes varios lugares, varios inspectores o informes antiguos que buscar.'
const compareRows = [
  {
    feature: 'Sin internet',
    us: 'Guarda los informes en el celular y los envía después',
    them: 'Necesita conexión',
    them2: 'Funciona en cualquier lugar',
  },
  {
    feature: 'Fotos',
    us: 'En el formulario, sin cuenta',
    them: 'En el formulario, tras iniciar sesión en Google',
    them2: 'Aparte del informe',
  },
  {
    feature: 'Firma',
    us: 'Campo de firma, también en el plan Free',
    them: 'No tiene pregunta de firma',
    them2: 'Se firma a mano',
  },
  {
    feature: 'Encontrar un informe antiguo',
    us: 'Una tabla en la que puedes buscar y filtrar',
    them: 'Un resumen y una hoja de Google Sheets',
    them2: 'Buscar en la carpeta',
  },
]

const testimonialsHeading = plain('Lo que dicen de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Por fin encontré Formester y me alegro. En diseño y flexibilidad de los formularios, Formester fue mejor que todas las demás opciones.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment: 'Formester es lo mejor. Tu organización se verá profesional y tus clientes te lo agradecerán.',
  },
  {
    id: 3,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Este programa es justo lo que necesitábamos para nuestro formulario de configuración y precios. Es facilísimo de crear y muy fácil de usar.',
  },
  {
    id: 4,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Formester pensó de verdad en todo lo que puede ayudar tanto al usuario como a la empresa. ¡Muchísimas gracias!',
  },
  {
    id: 5,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Formester es una empresa increíblemente profesional. Son muy serviciales y ayudan a resolver cualquier problema con rapidez.',
  },
  {
    id: 6,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'No conozco muchas empresas que lo hagan como el equipo de Formester. Son maravillosos y una verdadera bendición para nosotros.',
  },
]

const faqTitle = plain('Preguntas sobre formularios de inspección')
const faqList = [
  {
    id: 1,
    header: '¿Qué es un formulario de inspección?',
    body: 'Un formulario de inspección es una lista de cosas que revisar en un lugar, un vehículo o un equipo. El inspector marca cada punto, anota los problemas y firma. El formulario completo es el informe de inspección.',
  },
  {
    id: 2,
    header: '¿Es gratis crear formularios de inspección con Formester?',
    body: 'Sí. El plan Free de Formester incluye formularios ilimitados, respuestas ilimitadas, firmas, formularios sin conexión y 100 MB de almacenamiento. Si tus inspectores toman muchas fotos, quizá necesites el espacio extra de un plan de pago.',
  },
  {
    id: 3,
    header: '¿Puedo usar Formester como app de inspección en el celular?',
    body: 'Sí. Un formulario de Formester se abre en el navegador del celular y, con Work offline activado, los inspectores pueden agregarlo a la pantalla de inicio y abrirlo como una app. No hay que descargar nada de una tienda de apps.',
  },
  {
    id: 4,
    header: '¿Cuántas inspecciones puedo hacer sin conexión con Formester antes de necesitar internet?',
    body: 'En Formester puedes guardar varios informes seguidos sin conexión. El formulario muestra cuántos están en espera. Ábrelo otra vez cuando tengas conexión y espera a que se envíen antes de borrar los datos del navegador.',
  },
  {
    id: 5,
    header: '¿Varios inspectores pueden usar el mismo formulario de Formester?',
    body: 'Sí. Comparte un enlace y cada inspector completa el formulario en su propio celular. No necesitan una cuenta de Formester, y todos los informes van a la misma tabla.',
  },
  {
    id: 6,
    header: '¿Un formulario de Formester puede mostrar más preguntas cuando algo no cumple?',
    body: 'Sí, en todos los planes, incluido Free. La lógica condicional de Formester muestra u oculta una pregunta según una respuesta anterior. Por ejemplo, las preguntas sobre reparaciones aparecen solo cuando el resultado general es “No cumple”.',
  },
  {
    id: 7,
    header: '¿Puedo guardar un informe de inspección de Formester en PDF?',
    body: 'Sí, en el plan Business. Puedes diseñar el PDF con tu propio logo y formato, y Formester lo completa con las respuestas de cada inspección.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear un formulario gratis', type: 'Primary', showArrow: true }]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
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
    name: 'App de inspección de Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'App de inspección', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
<style scoped>
.insp-sample {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
}
.insp-sample__frame {
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-sample__frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}
.insp-offline {
  padding: var(--space-16) var(--space-6);
  background: var(--bg-primary);
}
.insp-offline__grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: var(--space-12);
  align-items: center;
}
.insp-offline__steps {
  margin: var(--space-8) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.insp-offline__steps li {
  position: relative;
  padding-left: 52px;
  counter-increment: step;
}
.insp-offline__steps li + li {
  margin-top: var(--space-6);
}
.insp-offline__steps li::before {
  content: counter(step);
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  border-radius: var(--r-full);
  background: var(--violet-50);
  color: var(--violet-500);
  font-weight: 600;
  line-height: 34px;
  text-align: center;
}
.insp-offline__steps h3 {
  margin: 0 0 var(--space-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--fg-1);
}
.insp-offline__steps p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--fg-2);
}
.insp-offline__more {
  margin: var(--space-8) 0 0;
  color: var(--fg-2);
}
.insp-offline__more a {
  color: var(--violet-500);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.insp-offline__phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  padding: var(--space-8);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-offline__phones figure {
  margin: 0;
}
.insp-offline__phones img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 18px 28px rgb(29 20 51 / 18%));
}
.insp-offline__phones figcaption {
  margin-top: var(--space-4);
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  color: var(--fg-2);
}
@media (max-width: 480px) {
  .insp-offline__phones {
    gap: var(--space-4);
    padding: var(--space-4);
  }
}
@media (max-width: 800px) {
  .insp-sample,
  .insp-offline__grid {
    grid-template-columns: 1fr;
  }
}
</style>
