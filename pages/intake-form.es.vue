<template>
  <div class="if-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Crear mi formulario"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos de todo el mundo confían en nosotros`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Plantillas"
      description="Elige la que más se parezca a tu trabajo y cambia las preguntas, los colores y el logo. Todas las plantillas son gratis. Las plantillas están en inglés."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Mira todas las
      <NuxtLink :to="lp('/templates/categories/intake-forms/')"
        >plantillas de fichas y formularios para clientes (en inglés)</NuxtLink
      >. ¿Recopilas datos de pacientes? También ofrecemos
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')">formularios que cumplen con la HIPAA (en inglés)</NuxtLink>
      con un BAA firmado.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Ejemplo" :title="sampleTitle" :description="sampleDescription" />
        <div class="if-sample__grid">
          <div class="if-sample__form">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/fc78cc6d3e815b12_sample-client-intake-form.webp"
              alt="Ejemplo de ficha de cliente hecha en Formester y completada para una panadería, con empresa, servicio, objetivo del proyecto, rango de presupuesto, fecha de inicio, carga de archivos y firma"
              width="900"
              height="2331"
              loading="lazy"
            />
          </div>
          <ul class="if-sample__list">
            <li v-for="item in sampleQuestions" :key="item.question" class="if-sample__item">
              <h3 class="if-sample__question">{{ item.question }}</h3>
              <p class="if-sample__why">{{ item.why }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo crear una ficha de cliente online"
      description="Describe tu formulario en el creador de formularios con IA de Formester, usa una plantilla o empieza con un formulario en blanco. Puedes cambiar cada pregunta antes de que la vea un cliente."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="pdf-to-online-form" class="if-pdf page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Del papel a internet" :title="pdfTitle" :description="pdfDescription" />
        <div class="if-pdf__grid">
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/36a6a3a22d85204c_paper-intake-form.webp"
              alt="Una ficha de cliente en papel de un estudio de interiorismo, con un recuadro vacío para cada respuesta"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>El PDF que subimos</figcaption>
          </figure>
          <LucideIcon name="arrow-right" :size="28" class="if-pdf__arrow" />
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/c5f8a7e3e22f71f2_online-intake-form-from-pdf.webp"
              alt="La misma ficha online en Formester, con campos para nombre, apellido, correo y teléfono"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>El formulario online que Formester creó a partir de él</figcaption>
          </figure>
        </div>
        <div class="if-pdf__action">
          <FButton variant="secondary" size="lg" @click="hero.fillPrompt(PDF_PROMPT)">Pruébalo con tu PDF</FButton>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="answers"
      eyebrow="Cuando ya la completaron"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Comparación"
      colThem="Google Forms"
      colThem2="PDF por correo"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      ¿También estás viendo otras herramientas? Lee nuestra lista del
      <NuxtLink :to="lp('/blog/best-client-intake-form-software/')"
        >mejor software para fichas de clientes (en inglés)</NuxtLink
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
      heading="Ten los datos antes de la primera llamada"
      description="Crea tu ficha de cliente gratis, envía un enlace y guarda las respuestas de todos tus clientes en un solo lugar."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/ficha-de-cliente/'
const META_TITLE = 'Ficha de cliente online: créala gratis | Formester'
const META_DESCRIPTION =
  'Describe tu ficha de cliente o sube un PDF. La IA crea el formulario, tú lo ajustas y compartes el enlace. Empieza gratis.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const PDF_PROMPT = 'Convierte mi PDF en un formulario online. Mantén las mismas preguntas.'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Crea tu ', highlight: false, color: '#000000', bold: false },
  { text: 'ficha de cliente', highlight: true, color: '#000000', bold: false },
  { text: ' online gratis', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Di qué necesitas saber de un nuevo cliente, proyecto o proveedor, y la IA crea la ficha de cliente. También puedes subir el PDF que usas ahora.'
const heroPlaceholder =
  'Describe tu ficha. Ejemplo: una ficha de cliente para un estudio de diseño que pregunte por servicios, presupuesto y fecha de inicio.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Nuevo cliente',
    text: 'Crea una ficha de cliente para un estudio de diseño. Pide nombre, correo, empresa, el servicio que necesita, objetivos del proyecto, rango de presupuesto, fecha de inicio, una carga de archivos para el logo o el brief y una firma.',
  },
  {
    id: 2,
    label: 'Solicitud de proyecto',
    text: 'Crea un formulario de solicitud de proyecto para pedidos de otros equipos. Pide el nombre y el correo de quien lo solicita, el nombre del proyecto, el problema que resuelve, la fecha límite, el presupuesto y los archivos que haya.',
  },
  {
    id: 3,
    label: 'Nuevo proveedor',
    text: 'Crea una ficha de proveedor. Pide nombre de la empresa, persona de contacto, correo, teléfono, dirección comercial, servicios que ofrece, sitio web, una carga de archivos para documentos y una firma.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plan Free' },
  { id: 2, text: 'Sin tarjeta de crédito' },
  { id: 3, text: 'Tus clientes no necesitan cuenta' },
]

const templatesTitle = plain('Plantillas gratis de fichas de cliente')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Ver plantilla' })
const templateCards = [
  template(
    'Ficha de cliente',
    'Para agencias, consultores y coaches. Pide datos de contacto, empresa, paquete y fecha de inicio.',
    'client-intake-form',
  ),
  template(
    'Solicitud de proyecto',
    'Para nuevas solicitudes de proyecto. Reúne los datos clave, el presupuesto y los plazos en un solo lugar.',
    'project-intake-form-12251',
  ),
  template(
    'Ficha de proveedor',
    'Para nuevos proveedores. Reúne datos de contacto, servicios y acuerdos.',
    'vendor-intake-form-12268',
  ),
  template(
    'Solicitud de marketing',
    'Para solicitudes de campañas. Pregunta por el proyecto, sus objetivos y el presupuesto.',
    'marketing-intake-form-12264',
  ),
  template(
    'Ficha de cliente para abogados',
    'Para despachos de lesiones personales. Reúne los datos de la lesión y del caso.',
    'personal-injury-intake-form-12255',
  ),
  template(
    'Ficha de comprador inmobiliario',
    'Para agentes inmobiliarios. Pregunta a los compradores por su presupuesto y el tipo de vivienda que quieren.',
    'real-estate-buyer-intake-form-12262',
  ),
  template(
    'Ficha de candidato',
    'Para equipos de selección. Reúne los datos de cada candidato en un formulario.',
    'recruiting-intake-form-12257',
  ),
  template(
    'Ficha de cliente para coaching',
    'Para coaches y entrenadores. Pregunta por el objetivo del cliente y su nivel de actividad.',
    'coaching-intake-form',
  ),
  template(
    'Ficha de cliente para peluquería',
    'Para peluquerías. Pregunta por el historial del cabello y lo que le gusta al cliente.',
    'salon-client-intake-form-12260',
  ),
]

const sampleTitle = plain('Un ejemplo de ficha de cliente y el porqué de cada pregunta')
const sampleDescription =
  'Los clientes abandonan los formularios largos. Pregunta solo lo que necesitas antes de la primera llamada y deja el resto para después.'
const sampleQuestions = [
  {
    question: 'Nombre y correo',
    why: 'Los necesitas para responder. Hazlos obligatorios para no recibir nunca una ficha que no puedas contestar.',
  },
  {
    question: 'Empresa',
    why: 'Puedes buscar el negocio antes de hablar. Déjala opcional, porque algunos clientes no tienen empresa.',
  },
  {
    question: '¿En qué necesitas ayuda?',
    why: 'Pon tus servicios como opciones. El cliente responde con un toque y tú puedes ordenar las solicitudes por servicio.',
  },
  {
    question: '¿Qué debería lograr este proyecto para ti?',
    why: 'Un cliente puede pedir un sitio web nuevo cuando lo que quiere son más reservas. Esta pregunta te dice cuál es el objetivo real.',
  },
  {
    question: 'Rango de presupuesto',
    why: 'Ofrece rangos, así pueden responder sin dar una cifra exacta. Sabrás pronto si el trabajo te conviene.',
  },
  {
    question: '¿Cuándo te gustaría empezar?',
    why: 'Puedes revisar tu agenda antes de decir que sí.',
  },
  {
    question: 'Archivos que nos ayuden',
    why: 'Pide el logo, el brief o las fotos ahora, y no tendrás que perseguirlos por correo.',
  },
  {
    question: 'Firma',
    why: 'Agrégala cuando el cliente tenga que aceptar algo, como tus condiciones. Si no, quítala.',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear una ficha gratis', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Escribe tus preguntas',
    description:
      'Empieza por los datos de contacto y luego pregunta por el trabajo. Usa una pregunta de opciones cuando ya conozcas las respuestas probables y marca como obligatorias las que no te pueden faltar.',
    rawHtml: shot(
      '9e397fa6a4f34ffc_step-1-questions',
      1180,
      600,
      'Una ficha de cliente nuevo en el editor de Formester, con las opciones de la pregunta sobre la ayuda que necesita',
    ),
  },
  {
    id: 2,
    title: 'Pide archivos y una firma',
    description:
      'Agrega un campo de carga de archivos para los documentos y un campo de firma si el cliente tiene que firmar. Los dos están en el plan Free, con 100 MB de almacenamiento.',
    rawHtml: shot(
      '60ff30ead3b48eed_step-2-files-signature',
      1180,
      600,
      'Campos de carga de archivos y firma en una ficha de cliente en el editor de Formester',
    ),
  },
  {
    id: 3,
    title: 'Elige quién recibe un correo',
    description:
      'Agrega a las personas que deben enterarse cuando llega una ficha nueva. En un plan de pago puedes añadir una regla para que las solicitudes de branding vayan a una persona y las de sitios web a otra.',
    rawHtml: shot(
      '89016df0ac4730d1_step-3-emails',
      1100,
      336,
      'Notificaciones por correo en Formester, con una persona que recibe un correo justo después de cada envío',
    ),
  },
  {
    id: 4,
    title: 'Publica y envía el enlace',
    description:
      'Para publicar necesitas una cuenta gratis. Luego copia el enlace en tus correos, inserta el formulario en tu sitio web o imprime un código QR para la recepción.',
    rawHtml: shot(
      '2437b1ffd114d17a_step-4-share',
      1040,
      489,
      'La pestaña para compartir en Formester con el enlace de la ficha, un botón para generar el código QR e iconos de redes sociales',
    ),
  },
]

const pdfTitle = plain('Convierte tu ficha en PDF en un formulario online')
const pdfDescription =
  'Una ficha en papel hay que imprimirla, completarla y volver a pasarla a la computadora. Adjunta tu PDF o una foto de la ficha en el creador de formularios con IA de Formester y la IA convierte las preguntas en campos que se pueden completar desde el celular.'

const answersTitle = plain('Guarda las respuestas de todos tus clientes en un solo lugar')
const answersRows = [
  {
    title: 'Una fila para cada cliente',
    body: 'Abre Resultados en Formester para ver a todos los que completaron la ficha. Busca un nombre, filtra por servicio o exporta la lista como archivo CSV.',
    bullets: [
      { text: 'Envía una respuesta automática para que el cliente sepa que recibiste su ficha.' },
      { text: 'Usa un flujo de trabajo para enviar un correo de bienvenida y un cuestionario de seguimiento.' },
      { text: 'Guarda cada ficha como PDF con tu propio diseño, en el plan Business.' },
    ],
    link: lp('/workflow-templates/client-intake-form-onboarding/'),
    linkText: 'Ver el flujo de trabajo para nuevos clientes (en inglés)',
    mediaHtml: shot(
      '2fa30f60df48edf0_answers',
      1700,
      376,
      'Respuestas de la ficha de cliente en Formester, con una fila por cliente que muestra nombre, correo, empresa y el servicio que necesita',
    ),
  },
]

const compareTitle = plain('¿Formester, Google Forms o un PDF?')
const compareDescription =
  'Google Forms va bien para unas pocas preguntas cortas. Se queda corto cuando los clientes tienen que enviar archivos o firmar algo.'
const compareRows = [
  {
    feature: 'El cliente envía archivos',
    us: 'En el formulario, sin cuenta',
    them: 'En el formulario, tras iniciar sesión en Google',
    them2: 'Como archivos adjuntos aparte en el correo',
  },
  {
    feature: 'El cliente firma',
    us: 'Campo de firma, también en el plan Free',
    them: 'No tiene pregunta de firma',
    them2: 'Imprime y escanea, o usa una app de PDF',
  },
  {
    feature: 'Tus respuestas',
    us: 'Una tabla en la que puedes buscar y filtrar',
    them: 'Un resumen y una hoja de Google Sheets',
    them2: 'Un archivo distinto por cada cliente',
  },
  {
    feature: 'Diseño',
    us: 'Tus propios colores, fuentes y logo',
    them: 'Imagen de encabezado, color del tema y fuentes',
    them2: 'Todo lo que puedas diseñar',
  },
]

const testimonialsHeading = plain('Lo que dicen de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Con Formester es facilísimo crear formularios y compartir el enlace con nuestros clientes, miembros y personal para que los completen.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment:
      '… clientes que de verdad DISFRUTAN al completar y enviar formularios en línea. … Tu organización se verá profesional y tus clientes te lo agradecerán.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Probé otras 5 o 6 soluciones … En diseño y flexibilidad de los formularios, Formester fue mejor que todas.',
  },
  {
    id: 4,
    name: 'J Smith',
    position: 'Trustpilot review',
    comment:
      'Han creado, por mucho, el mejor creador de formularios en línea que he encontrado, ¡y he usado muchos en la última década!',
  },
  {
    id: 5,
    name: 'Linda S.',
    position: 'PhD Researcher (Capterra review)',
    comment: 'Ya no tengo que pasar horas creando formularios, porque la IA lo hace por mí.',
  },
  {
    id: 6,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Pude personalizar por completo mi formulario de cotización según mis necesidades. Me cuesta imaginar un mejor programa para crear formularios.',
  },
  {
    id: 7,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Este programa es justo lo que necesitábamos para nuestro formulario de configuración y precios. Es facilísimo de crear y muy fácil de usar.',
  },
  {
    id: 8,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'No me gusta hablar con una máquina o una IA, pero aquí hablas con una persona en tiempo real … ¡Lo recomiendo muchísimo!',
  },
]

const faqTitle = plain('Preguntas sobre la ficha de cliente')
const faqList = [
  {
    id: 1,
    header: '¿Qué es una ficha de cliente?',
    body: 'Una ficha de cliente reúne los datos que necesitas antes de empezar a trabajar con alguien. Suele pedir los datos de contacto, lo que necesita el cliente, su presupuesto y cuándo quiere empezar. También se le llama formulario para clientes, formulario de alta de cliente o cuestionario para clientes.',
  },
  {
    id: 2,
    header: '¿Es gratis crear una ficha de cliente con Formester?',
    body: 'Sí. El plan Free de Formester incluye formularios ilimitados, respuestas ilimitadas, firmas y 100 MB de almacenamiento. Los formularios gratis muestran una pequeña insignia “Made with Formester”, que puedes quitar en un plan de pago.',
  },
  {
    id: 3,
    header: '¿Puedo crear una ficha de cliente en Formester sin registrarme?',
    body: 'En esta página de Formester puedes crear una ficha y ver la vista previa sin tener cuenta. Para publicarla y recibir respuestas necesitas una cuenta gratis. No hace falta tarjeta de crédito.',
  },
  {
    id: 4,
    header: '¿Los clientes necesitan una cuenta de Formester para completar la ficha?',
    body: 'No. Los clientes abren tu enlace de Formester en un celular o una computadora, completan la ficha y la envían. No inician sesión ni instalan nada.',
  },
  {
    id: 5,
    header: '¿Formester puede convertir un documento de Word en una ficha online?',
    body: 'Sí, si antes guardas el documento de Word como PDF. El creador de formularios con IA de Formester lee archivos PDF e imágenes de hasta 10 MB cada uno, pero no archivos de Word.',
  },
  {
    id: 6,
    header: '¿Una ficha de Formester puede mostrar preguntas distintas a cada cliente?',
    body: 'Sí, en cualquier plan de pago. La lógica condicional de Formester muestra u oculta una pregunta según una respuesta anterior. Por ejemplo, solo quien elige “Sitio web” ve la pregunta sobre su sitio actual.',
  },
  {
    id: 7,
    header: '¿Los clientes pueden guardar una ficha de Formester y terminarla después?',
    body: 'Sí, en el plan Business. Formester guarda lo que han completado hasta el momento y pueden volver para terminar la ficha.',
  },
  {
    id: 8,
    header: '¿Puedo usar Formester para fichas de pacientes?',
    body: 'Sí. Formester ofrece formularios que cumplen con la HIPAA, con un Business Associate Agreement (BAA) firmado, en el plan Enterprise. Habla con nosotros antes de recopilar datos de pacientes y lo configuramos contigo.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear una ficha gratis', type: 'Primary', showArrow: true }]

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
    name: 'Creador de fichas de cliente de Formester',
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
      { '@type': 'ListItem', position: 2, name: 'Ficha de cliente', item: PAGE_URL },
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
