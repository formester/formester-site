<template>
  <div>
    <HeroV2
      fullHeight
      description="Crea formularios sencillos o automatiza flujos de varios pasos para solicitudes, aprobaciones, pagos y documentos. Gratis y sin código."
      trustText="Respuestas ilimitadas · Soporte humano cuando lo necesites"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :title="heroTitle"
      :buttons="signupButtons"
      class="page-component-item"
    />

    <FeatureShowcase class="page-component-item" />

    <TrustSeals
      label="Empresas líderes confían en nosotros"
      :heading="`Más de ${USER_COUNT} empresas trabajan con Formester`"
      description="Los equipos usan Formester para recopilar datos, crear documentos y automatizar el trabajo que viene después."
      showTrustBadges
      compact
      style="background-color: #fbfcfe"
      class="page-component-item"
    />

    <AiFormBuilderMotionSection class="page-component-item" />

    <CardCarousel
      badge="Para todos los equipos"
      heading="Un solo creador de formularios. Todos tus procesos."
      description="Descubre cómo Formester puede ayudar a tu negocio a crecer y escalar de forma eficiente."
      :usecases="usecases"
      class="page-component-item"
    />

    <IntegrationsShowcase title="Se conecta con tus herramientas." class="page-component-item" />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza en un minuto"
      heading="Publica tu próximo formulario antes de que se enfríe el café."
      description="Formularios y respuestas ilimitados en todos los planes, con soporte humano cuando lo necesites."
      :trustText="`Más de ${USER_COUNT} empresas · Respuestas ilimitadas · Soporte en vivo`"
      :buttons="signupButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
// Spanish home page (FMST-2786), translated from pages/index.vue. When the
// English page changes, `node scripts/check-translations.mjs` lists this page.
import CardCarousel from '@/components/v2/CardCarousel.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/v2/FeatureShowcase.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import AiFormBuilderMotionSection from '@/components/v2/AiFormBuilderMotionSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import { USER_COUNT } from '@/constants/userCount.es'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/es/'
const TITLE = 'Crear formularios online gratis | Formester'
const DESCRIPTION =
  'Crea formularios online gratis con IA, recibe respuestas ilimitadas y automatiza solicitudes, aprobaciones, pagos y PDF. Sin código ni tarjeta de crédito.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const m = useMessages()

const heroTitle = [
  { id: 1, text: 'Crea formularios online para ', highlight: false },
  { id: 2, text: 'cada proceso de tu negocio', highlight: true },
]

const signupButtons = [
  { id: 1, link: m.value.links.signup, text: 'Crear un formulario gratis', type: 'Primary', showArrow: true },
]

const usecases = [
  {
    id: 13,
    category: 'Recursos humanos',
    description:
      'Recopila documentos, configura la nómina y automatiza encuestas de bienvenida, también con varios departamentos.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#CA8A04"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF9C3',
  },
  {
    id: 15,
    category: 'Marketing',
    description: 'Genera leads, recibe inscripciones a eventos y mide la satisfacción de tus clientes con encuestas.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#D97706"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
  {
    id: 18,
    category: 'Educación',
    description:
      'Crea quizzes, encuestas y formularios de opinión para estudiantes y equipos con un editor sencillo de arrastrar y soltar elementos.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#16A34A"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#DCFCE7',
  },
  {
    id: 14,
    category: 'TI y operaciones',
    description: 'Agiliza los tickets internos, el seguimiento de errores y las solicitudes de equipos.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#7C3AED"><rect x="2" y="3" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="2" y="11" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="5.5" r="1" fill="currentColor"/><circle cx="6" cy="13.5" r="1" fill="currentColor"/></svg>',
    iconBg: '#EDE9FE',
  },
  {
    id: 16,
    category: 'Salud',
    description:
      'Recopila de forma segura formularios de ingreso de pacientes, consentimientos y solicitudes de citas.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#0D9488"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#CCFBF1',
  },
  {
    id: 17,
    category: 'Bienes raíces',
    description:
      'Gestiona solicitudes de alquiler, el ingreso de inquilinos e informes de inspección en un solo lugar.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#B45309"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
]

const testimonialsHeading = [{ id: 1, text: 'Lo que dicen nuestros usuarios sobre Formester', highlight: false }]

// Translated from the English reviews on pages/index.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchísimos programas y muchos eran difíciles de usar y me costó aprender a manejarlos. En cambio, Formester fue súper fácil de configurar, ¡y se usa sin ningún problema! ¡Lo recomiendo mucho!',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
  },
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace bien lo que tiene que hacer.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    comment:
      'El generador de formularios con IA de Formester transformó la rapidez con la que creamos formularios. Con el editor de arrastrar y soltar y las plantillas generadas con IA, puedo armar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones lo hacen increíblemente versátil, y las opciones de personalización permiten que cada formulario encaje a la perfección con nuestra marca. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos.',
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    comment:
      'Llevamos más de treinta años en el negocio y nunca estuvimos contentos con nuestros formularios hasta que encontramos Formester. Ahora nuestros clientes disfrutan de completar y enviar formularios online. Si buscas una plataforma para crear formularios online, no busques más: Formester es la mejor. ¡Tus clientes te lo van a agradecer!',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la lanzaron en cuestión de horas. Un soporte excelente, claramente mejor que el de Jotform.',
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    comment:
      'Uso Formester para crear mis formularios y estoy muy impresionado con el resultado. La plataforma tiene muchísimas funciones. Lo que de verdad la distingue es su servicio al cliente excepcional (suelen responder en menos de 10 minutos). El precio también es muy razonable. ¡Muy recomendable!',
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    comment:
      'Formester es una de las mejores herramientas de encuestas, y de las más subestimadas. Se puede personalizar muchísimo y su soporte es increíble. La recomiendo sin dudar a quien busque una alternativa a los creadores de formularios de siempre.',
  },
]

const faqList = [
  {
    header: '¿Qué es un creador de formularios online?',
    body: 'Es una herramienta para crear formularios desde el navegador, sin programar. Formester lo hace con IA: te ayuda a crear formularios, encuestas, quizzes y flujos de trabajo, recopilar respuestas, automatizar tareas y conectar tus formularios con tus herramientas favoritas.',
  },
  {
    header: '¿Formester es gratis?',
    body: 'Sí. Formester tiene un plan gratuito para crear y compartir formularios con las funciones esenciales. Puedes mejorar tu plan cuando quieras para tener automatización avanzada, integraciones y límites de uso más altos.',
  },
  {
    header: '¿En qué se diferencia Formester de Google Forms o Typeform?',
    body: 'Formester ofrece funciones avanzadas como creación de formularios con IA, lógica condicional, cobro de pagos, automatización e integraciones más profundas, que van más allá de herramientas básicas como Google Forms y Typeform.',
  },
  {
    header: '¿Puedo crear formularios con IA?',
    body: 'Sí. El creador de formularios con IA de Formester genera formularios completos a partir de prompts sencillos. Después puedes ajustar los campos, la lógica y el diseño en un editor sencillo de arrastrar y soltar elementos.',
  },
  {
    header: '¿Puedo cobrar pagos con mis formularios?',
    body: 'Sí. Puedes crear formularios de pago para cobrar cuotas, pedidos y suscripciones con integraciones de pago seguras. Formester permite cobrar de forma flexible y automatizar los cobros.',
  },
  {
    header: '¿Formester se integra con otras herramientas?',
    body: 'Sí. Formester se integra con herramientas populares como Google Sheets, Zapier, CRM, plataformas de correo y más. Así automatizas flujos de trabajo y gestionas tus datos de forma eficiente.',
  },
  {
    header: '¿Es seguro recopilar datos con Formester?',
    body: 'Sí. Formester usa una infraestructura segura y prácticas de protección de datos para cuidar los envíos de tus formularios. Puedes gestionar permisos, accesos y datos de forma segura.',
  },
  {
    header: '¿Quién puede usar Formester?',
    body: 'Formester está pensado para empresas, equipos de marketing y de recursos humanos, docentes, startups y creadores que quieren hacer formularios inteligentes y automatizar la recopilación de datos sin programar.',
  },
  {
    header: '¿Necesito saber programar para usar Formester?',
    body: 'No. Formester es un creador de formularios online sin código, con una interfaz intuitiva de arrastrar y soltar. Puedes crear formularios, agregar lógica condicional, automatizar flujos de trabajo y gestionar respuestas sin conocimientos técnicos.',
  },
  {
    header: '¿Puedo personalizar el diseño de mis formularios?',
    body: 'Sí. Puedes adaptar tus formularios por completo a tu marca con temas, diseños, colores y ajustes de campos. Así creas formularios profesionales, en línea con tu sitio web y tu identidad de marca.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-12-18T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'crear formularios, crear formularios online, crear formulario online, formularios en línea, formularios web, creador de formularios',
    },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'es',
    },
    {
      '@type': 'Organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'USA',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      url: PAGE_URL,
      name: 'Formester',
      image: 'https://formester.com/logo.svg',
      inLanguage: 'es',
      description:
        'Formester es un creador de formularios online con IA. Ayuda a empresas y creadores a hacer formularios, encuestas y flujos de trabajo con automatización, integraciones y un editor de arrastrar y soltar.',
      offers: {
        '@type': 'Offer',
        url: 'https://formester.com/es/precios/',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped>
.page-component-item:nth-child(odd):not(:first-child):not(.cta-dark) {
  background-color: var(--gray-100);
}

.page-component-item:nth-child(even):not(.cta-dark) {
  background-color: var(--white);
}
</style>
