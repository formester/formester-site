<template>
  <div class="features-page">
    <featureHero />
    <featureContainer v-for="feature in features1" :key="feature.heading" :feature="feature" />
    <Testimonials :testimonials="randomTestimonials" />
    <featureContainer v-for="feature in features2" :key="feature.heading" :feature="feature" />
    <ThreeStepsCreateForm />
    <TemplateSection />
    <CallToActionSection />
  </div>
</template>

<script setup>
import featureHero from '@/components/features/featureHero.vue'
import featureContainer from '@/components/features/featureContainer.vue'
import { allTestimonials } from '@/constants/testimonials'
import Testimonials from '@/components/Testimonial.vue'
import TemplateSection from '@/components/TemplateSection.vue'
import getSiteMeta from '@/utils/getSiteMeta'

const PAGE_URL = 'https://formester.com/es/funciones/'
const TITLE = 'Funciones de formularios para crear mejor | Formester'
const DESCRIPTION =
  'Descubre las funciones de formularios de Formester: sencillez y versatilidad para crear formularios atractivos y eficientes sin esfuerzo.'

const features1 = [
  {
    heading: 'Backend para formularios HTML',
    description:
      'Hacer que tus formularios HTML funcionen nunca fue tan fácil. Apunta tu formulario a nuestro endpoint y empieza a recibir envíos en cuestión de minutos. Si eres usuario avanzado, tienes control total sobre el aspecto de tu formulario web.',
    img: 'html-form',
    contents: [
      {
        title: 'Control total',
        description:
          'Olvídate de que tu formulario no combine con tu sitio. Con Formester lo controlas todo. Dale estilo a los formularios y déjalos como quieras. Sin insertar nada ni usar JavaScript.',
        img: 'control',
      },
      {
        title: 'Notificaciones en tiempo real',
        description:
          'Recibe una notificación en tiempo real con cada envío del formulario y mantente al tanto de tu negocio. Puedes configurar Formester para avisarte por Slack, Gmail o donde prefieras.',
        img: 'notification',
      },
      {
        title: 'Inserción sencilla',
        description:
          'Si buscas un formulario que funcione desde el primer momento, Formester es para ti. Copia nuestro fragmento de código y listo. Crear un formulario que funcione en tu sitio web toma menos de 5 minutos.',
        img: 'embedding',
      },
    ],
    link: 'html-form-backend',
  },
  {
    heading: 'Respuesta automática',
    description:
      'Envía respuestas personalizadas a tus clientes de forma automática cuando envían el formulario. Los correos son fáciles de crear con nuestro editor intuitivo. También puedes personalizarlos para que salgan desde tu cuenta de correo personal.',
    img: 'auto-responder',
    contents: [
      {
        title: 'Marca blanca',
        description:
          'Haz que tus correos se sientan personales usando la dirección de correo de tu empresa. También puedes elegir entre correos en HTML o en texto.',
        img: 'label',
      },
      {
        title: 'Respuesta personalizada',
        description:
          'Las notificaciones pueden incluir campos de los envíos. Haz que cada persona se sienta única con mensajes que parecen escritos por alguien real y no por un bot.',
        img: 'response',
      },
      {
        title: 'Seguimiento en tiempo real',
        description:
          'Mira cómo interactúa la gente con tu respuesta automática. Analiza métricas útiles como la tasa de apertura y los clics en enlaces para entender el comportamiento de tus usuarios. Usa estos datos para mejorar tu comunicación.',
        img: 'tracking',
      },
    ],
    link: 'autoresponder-email',
    bgPink: true,
  },
  {
    heading: 'Protección contra spam',
    description:
      'Los formularios web son un blanco fácil para el spam. Usa nuestro reCAPTCHA de un clic para frenarlo y mantener limpia tu lista, o configura tu propio Google reCAPTCHA para tener más control.',
    img: 'spam-protection',
    contents: [
      {
        title: 'reCAPTCHA de un clic',
        description:
          'Con nuestro reCAPTCHA de un clic, evita el spam en cuestión de minutos. Enviamos a la persona a una página limpia de Formester donde se verifica que es humana.',
        img: 'one-click-recaptcha',
      },
      {
        title: 'reCAPTCHA personalizado',
        description:
          'Mantén a la persona en la misma página y aumenta las probabilidades de conversión. Siempre hemos creído en mantener las cosas simples, pero con el control suficiente para quienes lo necesitan.',
        img: 'custom-recaptcha',
      },
      {
        title: 'Filtros inteligentes',
        description:
          'Nuestra base de datos es más inteligente cada día. Usamos aprendizaje automático para predecir los envíos de spam. Cada uno de tus formularios mejora nuestras predicciones.',
        img: 'filter',
      },
    ],
    link: 'spam-protection',
  },
]

const features2 = [
  {
    heading: 'Analítica potente',
    description:
      'Entiende cómo interactúa la gente con tu formulario. Obtén ideas para mejorar la interacción y aumentar la conversión. Identifica tendencias para ver dónde abandonan los usuarios y qué te funciona.',
    img: 'powerful-analytics',
    contents: [
      {
        title: 'Conoce a tus clientes',
        description:
          'Los datos se pueden filtrar por fuente de tráfico, dispositivo, ubicación, navegador, sistema operativo y otros factores clave. Con tu cuenta de analítica puedes analizar el comportamiento y las estadísticas de los usuarios a lo largo del tiempo.',
        img: 'knowing-your-customers',
      },
      {
        title: 'Sigue tu tráfico analizándolo',
        description:
          'En el panel de tráfico ves con detalle de dónde vienen tus visitantes, qué plataformas tecnológicas usan y desde qué dispositivos interactúan con tu formulario.',
        img: 'analyzing-traffic',
      },
      {
        title: 'Obtén información clave',
        description:
          'La tasa de conversión es crucial. Cuando es baja, tienes muchas vistas pero poca interacción. Eso indica que tus preguntas son demasiado largas o que hay margen de mejora.',
        img: 'insight',
      },
    ],
    link: 'form-analytics',
  },
  {
    heading: 'Lógica condicional',
    description:
      'Muestra u oculta preguntas y salta páginas enteras según las respuestas anteriores, para que cada persona vea solo lo que le corresponde. Define las reglas en pocos clics, sin código.',
    img: 'conditional-logic',
    contents: [
      {
        title: 'Saltar a otras páginas',
        description:
          'Para recopilar los datos más precisos en tu investigación, puedes hacer preguntas que no aplican a todas las personas y permitirles saltar las páginas irrelevantes de tu encuesta.',
        img: 'skip-to-other-pages',
      },
      {
        title: 'Saltar a preguntas de seguimiento',
        description:
          'Para obtener mejores resultados, permite que quienes responden se salten las preguntas irrelevantes de tu encuesta.',
        img: 'skip-to-follow-up-questions',
      },
      {
        title: 'Lógica de salto',
        description:
          'Muestra solo las preguntas que cada persona debe responder. Solo tienes que definir las condiciones y elegir en la lista desplegable los campos que quieres ocultar.',
        img: 'skip-logic',
      },
    ],
    link: 'conditional-logic',
    bgPink: true,
  },
  {
    heading: 'Firma digital',
    description:
      'Agrega la firma electrónica a tu formulario en línea fácilmente con Formester. La firma electrónica se ha vuelto muy popular en los últimos años porque es una forma cómoda y eficiente de firmar documentos. Las firmas manuscritas tradicionales casi siempre se pueden reemplazar por firmas electrónicas.',
    img: 'digital-signature',
    contents: [
      {
        title: 'Rapidez y eficiencia',
        description:
          'Conseguir una firma más rápido es una de sus mayores ventajas. Firmar este formulario de forma electrónica toma solo unos minutos.',
        img: 'speed-efficiency',
      },
      {
        title: 'Documentos profesionales',
        description:
          'Crea documentos de aspecto profesional con la marca y el logo de tu empresa. Con la función de dominio personalizado puedes personalizarlos aún más.',
        img: 'professional-document',
      },
      {
        title: 'Compartir fácilmente',
        description:
          'Con un clic, envía documentos a una o a cien personas en menos de un minuto. Reciben el documento en su bandeja de entrada con un enlace para firmarlo y completarlo.',
        img: 'easy-sharing',
      },
    ],
    link: 'electronic-signature',
  },
]

// Same six testimonials as the English page, translated (names, jobs and companies stay English).
const translatedQuotes = {
  1: 'Estoy migrando mis formularios desde Paperform, donde fui usuaria por más de 4 años. ¡Hasta ahora me encanta el software! Ya reemplacé los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los sitios de mi esposo por formularios de Formester.',
  2: 'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, comentarios y encuestas, y no podría ser más simple.',
  3: 'En Rumie usamos Formester para recoger comentarios de nuestros educadores y voluntarios. Es intuitivo, rápido y fácil de compartir.',
  4: 'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas de este producto. Además, el fundador está disponible para resolver preguntas y dudas, algo que no pasa todos los días.',
  5: 'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos programas y varios me parecieron difíciles de usar y lentos de aprender. Formester fue muy fácil de configurar y su usabilidad es excelente. ¡Lo recomiendo mucho!',
  6: 'Me gusta mucho Formester. Es limpio y directo, y hace bien lo que tiene que hacer.',
}
let randomTestimonials = await allTestimonials
const randIndex = Math.floor(Math.random() * (randomTestimonials.length - 2))
randomTestimonials = randomTestimonials
  .slice(randIndex, randIndex + 2)
  .map((t) => ({ ...t, content: translatedQuotes[t.id] ?? t.content }))

// Meta data
const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Logo de Formester',
  }
  return getSiteMeta(metaData)
})

// SEO
useLocalizedHead()

useHead({
  title: TITLE,
  meta: [...meta.value],
  link: [
    {
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
})

// JSON-LD
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': 'https://acornglobus.com',
    name: 'Formester',
    description:
      'Regístrate y prueba el mejor creador de formularios sin código. Crea formularios HTML atractivos con el creador de formularios HTML en línea de Formester, fácil de usar. ¡Empieza hoy!',
    logo: 'https://formester.com/logo.png',
    url: 'https://formester.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delaware',
      addressCountry: 'Estados Unidos',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://acornglobus.com',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: 'https://formester.com/es/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Funciones',
        item: PAGE_URL,
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/features.css"></style>
