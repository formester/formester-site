<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Crear formulario"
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
      description="Elige la que más se parezca a lo que te suelen escribir y cambia las preguntas, los colores y el logo. Las plantillas están en inglés."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Mira todas las
      <NuxtLink :to="lp('/templates/categories/contact-forms/')"
        >plantillas de formularios de contacto (en inglés)</NuxtLink
      >
      o busca ideas de diseño en estos
      <NuxtLink :to="lp('/blog/contact-form-design-tips-best-practices-and-examples/')"
        >ejemplos de formularios de contacto (en inglés)</NuxtLink
      >.
    </p>

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo crear un formulario de contacto para tu web"
      description="Empieza con el cuadro de arriba o con una plantilla. Después define quién recibe las respuestas y agrega el formulario a tu sitio."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="websites"
      eyebrow="Funciona con tu sitio web"
      description="Copia el código de la pestaña Embed y pégalo en tu página. El formulario se adapta a celulares y computadoras."
      columns="3"
      :title="websitesTitle"
      :cards="websiteCards"
      class="page-component-item"
    />
    <p class="if-note">
      ¿Escribes tu propio HTML? Compara las otras formas de
      <NuxtLink :to="lp('/blog/how-to-create-a-contact-form/')">crear un formulario de contacto (en inglés)</NuxtLink>.
    </p>

    <AlternatingRows
      id="responses"
      eyebrow="Después de que alguien te escribe"
      background="var(--gray-25, #fcfcfd)"
      :title="responsesTitle"
      :rows="responsesRows"
      class="page-component-item"
    />
    <p class="if-note cfg-note">
      En el plan Business también puedes enviar
      <a :href="lp('/integrations/asana/') + '#capabilities'">solicitudes de proyecto a Asana (en inglés)</a> como
      tareas nuevas.
    </p>

    <ComparisonTable
      id="compare"
      eyebrow="Comparación"
      colThem="Jotform"
      colThem2="Contact Form 7"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Mira la comparación completa entre <NuxtLink :to="lp('/jotform-alternative/')">Formester y Jotform</NuxtLink> o
      compara
      <NuxtLink :to="lp('/blog/best-contact-form-plugins-for-wordpress/')"
        >plugins de formularios de contacto para WordPress (en inglés)</NuxtLink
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
      badge="Empieza gratis"
      heading="Agrega un formulario de contacto a tu web hoy mismo"
      description="Crea tu formulario gratis, elige quién recibe las respuestas y pégalo en tu página."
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
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/crear-formulario-de-contacto/'
const META_TITLE = 'Crear formulario de contacto gratis para tu web | Formester'
const META_DESCRIPTION =
  'Crear un formulario de contacto para tu web es gratis. Describe lo que necesitas, elige quién recibe cada respuesta y agrégalo a WordPress, Wix u otro sitio.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const IMAGE_BASE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]
const image = (file, width, height, alt, className = 'if-shot') =>
  `<img src='${IMAGE_BASE}${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='${className}' />`

const heroTitle = [
  { text: 'Crear un ', highlight: false, color: '#000000', bold: false },
  { text: 'formulario de contacto', highlight: true, color: '#000000', bold: false },
  { text: ' online para tu web', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Cuenta por qué te escriben y la IA crea el formulario de contacto. Agrégalo gratis a tu sitio web y recibe un correo cuando alguien te escriba.'
const heroPlaceholder =
  'Describe tu formulario de contacto. Ejemplo: Un formulario de contacto para una empresa de plomería. Pide nombre, teléfono, dirección y qué hay que reparar.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Sitio de empresa',
    text: 'Crea un formulario de contacto para el sitio web de una pequeña empresa. Pide nombre, correo y teléfono (opcional). Agrega una pregunta sobre el tema con Ventas, Soporte y Otro. Termina con un cuadro para el mensaje y un botón que diga Enviar mensaje.',
  },
  {
    id: 2,
    label: 'Solicitud de presupuesto',
    text: 'Crea un formulario para pedir presupuesto a una empresa de remodelación de casas. Pide nombre, correo, teléfono, el servicio que se necesita, un rango de presupuesto y cuándo debe empezar el trabajo. Agrega un cuadro para los detalles del proyecto y una carga de archivos para fotos.',
  },
  {
    id: 3,
    label: 'Atención al cliente',
    text: 'Crea un formulario de contacto de soporte para una tienda en línea. Pide nombre, correo, número de pedido y el tipo de problema: Entrega, Devolución, Artículo dañado u Otro. Agrega un cuadro para el mensaje y una carga de archivos para fotos.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plan Free' },
  { id: 2, text: 'Sin tarjeta de crédito' },
  { id: 3, text: 'Sin programar' },
]

const templatesTitle = plain('Formularios de contacto gratis para tu web')
const template = (title, body, slug, file, height, alt) => ({
  title,
  body,
  mockHtml: image(file, 1600, height, alt, 'cfg-form'),
  link: lp(`/templates/${slug}/`),
  linkText: 'Ver plantilla',
})
const templateCards = [
  template(
    'Formulario de contacto simple',
    'Para cualquier sitio donde una sola persona lee las respuestas.',
    'contact-form-template-1660',
    '38272d57e842cdd3_simple-contact-form.es',
    1300,
    'Formulario de contacto simple con nombre, correo, teléfono, una pregunta y un cuadro para detalles',
  ),
  template(
    'Formulario de contacto con temas',
    'Para equipos que responden preguntas de ventas, soporte y prensa.',
    'contact-form',
    '0be56801457b9936_contact-form-with-topics.es',
    1302,
    'Formulario de contacto con una lista de temas, para que la persona correcta lea la respuesta',
  ),
  template(
    'Formulario de consulta',
    'Para empresas con varios departamentos o sucursales.',
    'inquiry-form',
    'cca888e94c2b096c_inquiry-form-by-department.es',
    1318,
    'Formulario de consulta donde el visitante elige un departamento y una sucursal',
  ),
  template(
    'Formulario de presupuesto',
    'Para servicios en los que el precio depende del trabajo.',
    'quote-form',
    '43c56e39a17786d7_quote-request-form.es',
    1282,
    'Formulario de presupuesto con el servicio, el presupuesto, la fecha y los detalles del proyecto',
  ),
  template(
    'Formulario para pedir una llamada',
    'Para visitantes que prefieren hablar por teléfono.',
    'call-back-form-template',
    'fbd8e2417a42beee_callback-request-form.es',
    1076,
    'Formulario para pedir una llamada con teléfono, fecha y hora',
  ),
  template(
    'Formulario de soporte',
    'Para problemas con un producto, con espacio para una foto.',
    'technical-support-form-3069',
    '7361eeb2d0419157_support-contact-form.es',
    1450,
    'Formulario de soporte técnico con el producto, la versión, el problema y una foto',
  ),
]

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear formulario gratis', type: 'Primary' }]
// Real screenshots from the Formester app (demo data).
const howSteps = [
  {
    id: 1,
    title: 'Revisa las preguntas',
    description:
      'Nombre, correo y mensaje bastan para la mayoría de los sitios. Agrega una pregunta sobre el tema si ventas y soporte los responden personas distintas.',
    rawHtml: image(
      'c533c5f4d2f661a6_step-1-questions',
      1300,
      760,
      'Un formulario de contacto en el editor de Formester, con los ajustes de la pregunta sobre el tema abiertos',
    ),
  },
  {
    id: 2,
    title: 'Elige quién recibe las respuestas',
    description:
      'Recibes un correo por cada respuesta nueva. Para enviarlo también a tu equipo, abre Automate, luego Email Notifications, y agrega sus direcciones.',
    rawHtml: image(
      '52599de590344ea1_step-2-emails',
      1300,
      400,
      'Notificaciones por correo en Formester con una persona que recibe cada respuesta al instante',
    ),
  },
  {
    id: 3,
    title: 'Escribe una respuesta automática',
    description:
      'La respuesta automática le dice a la gente que recibiste su mensaje y cuándo vas a contestar. Se envía desde tu propia cuenta de correo, así que conéctala primero.',
    rawHtml: image(
      '3f9142df199bd5bf_step-3-reply',
      1300,
      1009,
      'Una respuesta automática en Formester que da las gracias y dice que habrá respuesta en un día hábil',
    ),
  },
  {
    id: 4,
    title: 'Agrégalo a tu sitio web',
    description:
      'Publica el formulario y abre la pestaña Embed. Muéstralo en la página, como ventana emergente o como barra lateral, haz clic en View code y copia el código.',
    rawHtml: image(
      'cbc1fcf1adc41f8b_step-4-embed',
      1300,
      760,
      'La pestaña Embed de Formester con una vista previa del formulario de contacto y una lista de creadores de sitios',
    ),
  },
]

const websitesTitle = plain('Agrega un formulario de contacto a cualquier web')
const websiteCards = [
  {
    title: 'WordPress',
    body: 'Instala el plugin de Formester o pega el código en una página.',
    link: lp('/blog/how-to-add-a-wordpress-contact-form-without-a-plugin/'),
    linkText: 'Guía de WordPress (en inglés)',
  },
  {
    title: 'Wix',
    body: 'Usa la app de Formester para Wix o pega el código.',
    link: lp('/blog/how-to-embed-online-forms-in-wix-website/'),
    linkText: 'Guía de Wix (en inglés)',
  },
  {
    title: 'Shopify',
    body: 'Pega el código en una sección Custom Liquid de tu tienda.',
    link: lp('/blog/how-to-add-custom-forms-in-shopify/'),
    linkText: 'Guía de Shopify (en inglés)',
  },
  {
    title: 'Webflow',
    body: 'Arrastra un elemento Embed a la página y pega el código.',
    link: lp('/blog/how-to-add-a-form-to-webflow/'),
    linkText: 'Guía de Webflow (en inglés)',
  },
  {
    title: 'Canva',
    body: 'Elige Embed en Elements y pega el código.',
    link: lp('/blog/how-to-add-a-contact-us-form-to-canva-website/'),
    linkText: 'Guía de Canva (en inglés)',
  },
  {
    title: 'Cualquier otro sitio',
    body: 'Pega el código donde tu sitio acepte HTML o comparte un enlace al formulario.',
    link: lp('/features/embed-forms/'),
    linkText: 'Ver cómo insertar un formulario',
  },
]

const responsesTitle = plain('Todas las respuestas en un solo lugar')
const responsesRows = [
  {
    title: 'Encuentra cualquier respuesta después',
    body: 'Los correos se pierden en la bandeja de entrada. Formester también guarda cada respuesta en una tabla, así todo tu equipo ve quién escribió y qué preguntó.',
    bullets: [
      { text: 'Busca un nombre o filtra por tema.' },
      { text: 'Descarga la lista como archivo CSV.' },
      { text: 'Activa reCAPTCHA o Cloudflare Turnstile para bloquear el spam, también en el plan Free.' },
    ],
    link: lp('/features/spam-protection/'),
    linkText: 'Ver cómo bloquear el spam (en inglés)',
    mediaHtml: image(
      'a32d9a98aef9b6f9_results',
      1300,
      450,
      'Respuestas de un formulario de contacto en Formester, con nombre, correo, tema y mensaje en cada fila',
    ),
  },
  {
    title: 'Envía las respuestas a las herramientas que usas',
    body: 'Conecta el formulario una vez y cada respuesta nueva se agrega sola. No tienes que copiar nombres ni correos a mano.',
    bullets: [
      { text: 'Google Sheets, Slack, Notion y Mailchimp funcionan en el plan Free.' },
      { text: 'HubSpot está incluido en los planes de pago.' },
      { text: 'Usa Zapier para conectar otras apps.' },
    ],
    link: lp('/blog/how-to-send-contact-form-data-to-google-sheets-free/'),
    linkText: 'Enviar respuestas a Google Sheets (en inglés)',
    mediaHtml: image(
      '20443b22c6b5f96e_integrations',
      1300,
      760,
      'La pestaña de integraciones de Formester con Airtable, Asana, Google Drive, Google Sheets y HubSpot',
    ),
  },
]

const compareTitle = plain('¿Formester, Jotform o Contact Form 7?')
const compareDescription =
  'Jotform tiene un plan gratuito con límites mensuales. Contact Form 7 es un plugin gratuito si tu sitio usa WordPress.'
const compareRows = [
  {
    feature: 'Dónde funciona',
    us: 'Cualquier sitio o como enlace',
    them: 'Cualquier sitio o como enlace',
    them2: 'Sitios con WordPress',
  },
  {
    feature: 'Formularios en el plan gratuito',
    us: 'Ilimitados',
    them: '5',
    them2: 'Sin planes, el plugin es gratis',
  },
  {
    feature: 'Respuestas en el plan gratuito',
    us: 'Ilimitados',
    them: '100 al mes',
    them2: 'Llegan a tu correo',
  },
  {
    feature: 'Respuesta automática',
    us: 'Con tu propio mensaje',
    them: 'Con tu propio mensaje',
    them2: 'Con tu propio mensaje',
  },
  {
    feature: 'Dónde se guardan las respuestas',
    us: 'En una tabla con búsqueda y filtros',
    them: 'En tu cuenta, hasta 500 en el plan gratuito',
    them2: 'Necesita otro plugin, como Flamingo',
  },
]

const testimonialsHeading = plain('Lo que dicen de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester es una solución única, lista para integrar y completa de formulario a correo, que ofrece todas las funciones que necesita mi sitio web.',
  },
  {
    id: 2,
    name: 'Dr. Michele Ross',
    position: 'Founder, Infused Health',
    comment:
      'Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Por fin encontré Formester y me alegro. En diseño y flexibilidad de los formularios, Formester fue mejor que todas las demás opciones.',
  },
]

const faqTitle = plain('Preguntas sobre el formulario de contacto')
const faqList = [
  {
    id: 1,
    header: '¿Qué es un formulario de contacto online?',
    body: 'Un formulario de contacto online es un formulario corto en tu sitio web con el que la gente te envía un mensaje. No tienes que mostrar tu correo y tú eliges qué datos te deben dar.',
  },
  {
    id: 2,
    header: '¿El generador de formularios de contacto de Formester es gratis?',
    body: 'Sí. El plan Free de Formester incluye formularios ilimitados, respuestas ilimitadas, notificaciones por correo y el creador de formularios con IA. Los formularios gratuitos muestran una pequeña etiqueta “Made with Formester”, que puedes quitar en un plan de pago.',
  },
  {
    id: 3,
    header: '¿Puedo crear un formulario de contacto para mi web sin programar?',
    body: 'Sí. Describe el formulario o elige una plantilla en Formester y cámbialo haciendo clic en las preguntas. Para agregarlo a tu sitio web, copias un solo código y lo pegas en tu página.',
  },
  {
    id: 4,
    header: '¿A dónde llegan las respuestas de mi formulario de contacto de Formester?',
    body: 'Formester te envía cada respuesta nueva por correo y la guarda en tus resultados. Puedes agregar más personas a los correos o enviar las respuestas a Google Sheets, Slack y otras herramientas.',
  },
  {
    id: 5,
    header: '¿Cómo evito el spam en mi formulario de contacto?',
    body: 'Agrega reCAPTCHA o Cloudflare Turnstile a tu formulario de Formester. Los dos están en el plan Free. Los planes de pago también tienen protección contra spam con IA, que revisa lo que dice el mensaje.',
  },
  {
    id: 6,
    header: '¿Se puede adjuntar un archivo en un formulario de contacto de Formester?',
    body: 'Sí. Agrega una pregunta de carga de archivos para fotos, capturas de pantalla o documentos. El plan Free incluye 100 MB de almacenamiento para archivos.',
  },
  {
    id: 7,
    header: '¿Puedo usar un formulario de contacto sin tener un sitio web?',
    body: 'Sí. Cada formulario de Formester tiene su propio enlace y código QR. Pon el enlace en la firma de tu correo o en tu perfil de redes sociales, e imprime el código QR en un cartel o una tarjeta de presentación.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear formulario gratis', type: 'Primary', showArrow: true }]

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
    name: 'Generador de formularios de contacto de Formester',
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
      { '@type': 'ListItem', position: 2, name: 'Crear formulario de contacto', item: PAGE_URL },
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
/* Same height for every form picture, whatever the length of the form. */
.if-page :deep(.cfg-form) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.cfg-note {
  max-width: none;
  background: var(--gray-25, #fcfcfd);
}
</style>
