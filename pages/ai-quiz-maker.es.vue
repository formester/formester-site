<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Crear quiz gratis"
      placeholder="Describe tu quiz, pega preguntas o agrega un PDF o una imagen…"
      suggestionsTitle="Prueba uno de estos prompts de quiz"
      :templatesUrl="lp('/templates/categories/quizzes/')"
      templatesText="¿Prefieres uno ya hecho? Ver más de 50 plantillas de quiz"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      description="Crea quizzes con confianza. Formester tiene muy buenas calificaciones en las principales plataformas de reseñas por su generador de quizzes con IA, su facilidad de uso y su puntuación automática."
      :title="trustbadgesTitle"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Crea, comparte y califica quizzes sin toparte con un límite bajo de respuestas. Esto es lo que incluye el plan Free y lo que empieza en los planes de pago."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  Cómo crear un quiz con IA en 3 pasos
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Pasa de un prompt o un PDF a un quiz calificado que puedes compartir, sin escribir cada pregunta a
                  mano.
                </p>
              </header>

              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article v-for="(step, i) in buildSteps" :key="step.title" class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">{{ step.title }}</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">{{ step.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Entradas, tipos de preguntas y controles del generador de preguntas con IA
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Mira qué le puedes dar al generador de preguntas con IA, cómo funciona la puntuación y adónde van los
                  resultados.
                </p>
              </header>

              <div class="fmstr-cmp-inputs-question-types__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <!-- desc is a list of text pieces; a piece with a path is a link. -->
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      <template v-for="(piece, i) in row.desc" :key="i"
                        ><a v-if="piece.path" :href="lp(piece.path)">{{ piece.text }}</a
                        ><template v-else>{{ piece }}</template></template
                      >
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs-question-types__pill">{{
                        pill
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <CardGrid
      eyebrow="Para quién es"
      description="Así usan el creador de quizzes con IA de Formester docentes, equipos de marketing, equipos de RR. HH., coaches y estudiantes."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <TemplateSection
      description="Empieza con una de las más de 50 plantillas de quiz listas para usar y luego ajusta las preguntas, la puntuación o el diseño en el editor. Las plantillas están en inglés."
      :title="templatesTitle"
      :button="templatesButton"
      :categories="templateCategories"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Más herramientas de IA y de quizzes de Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools-aqm__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.path"
                  class="fmstr-cmp-more-ai-tools-aqm__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import { USER_COUNT } from '@/constants/userCount.es'
import { businessMonthly, free, personalMonthly, personalYearly } from '@/constants/plan.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/crear-quiz/'
const TITLE = 'Crear quiz con IA gratis | Formester'
const DESCRIPTION =
  'Crea quizzes ilimitados gratis con IA. Convierte un prompt, un PDF o una imagen en un quiz con puntuación o de resultados y compártelo por enlace o QR.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crea un quiz con IA gratis:', highlight: false, color: '#000000' },
  { text: 'de un prompt o un PDF a un quiz con puntuación', highlight: true, color: '#000000' },
]
const heroDescription =
  'Crea quizzes con puntuación o de resultados con el generador de quizzes con IA gratis de Formester. Escribe un tema, pega tus propias preguntas o sube un PDF o una imagen. Después edita y comparte el quiz, y la calificación se hace sola.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Quiz de ciencias, 8.º grado',
    text: 'Crea un quiz sobre la fotosíntesis para 8.º grado con 10 preguntas de opción múltiple y puntuación.',
  },
  {
    label: 'Quiz de resultados',
    text: 'Crea un quiz de resultados de 5 preguntas que recomiende productos y pida el correo.',
  },
  {
    label: 'Quiz de cumplimiento',
    text: 'Crea un quiz de seguridad laboral con 10 preguntas de opción múltiple y 80% como nota mínima.',
  },
]
const heroFooterItems = [
  { text: 'Quizzes ilimitados gratis' },
  { text: `Más de ${USER_COUNT} usuarios activos` },
  { text: 'Sin tarjeta de crédito' },
]

const trustbadgesTitle = [
  {
    text: `Más de ${USER_COUNT} docentes, capacitadores, equipos de RR. HH. y profesionales de marketing confían en Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const freeTitle = [{ text: 'Qué es gratis en el creador de quizzes con IA de Formester', highlight: false }]
const freeItems = [
  {
    id: 9101,
    title: 'Quizzes y respuestas ilimitados',
    icon: 'infinity',
    description:
      'Crea todos los quizzes que necesites y recibe envíos ilimitados en el plan Free. No hay límite de preguntas por quiz.',
  },
  {
    id: 9102,
    title: 'IA a partir de prompts, PDF e imágenes',
    icon: 'scan-text',
    description:
      'Genera hasta 2 quizzes al día con IA en el plan Free. Sube PDF o imágenes de hasta 10 MB en Free, o de hasta 25 MB en Personal y Business.',
  },
  {
    id: 9103,
    title: 'Puntuación automática y retroalimentación al instante',
    icon: 'list-checks',
    description:
      'Crea quizzes con puntuación, quizzes de resultados o una mezcla de ambos, con puntos ponderados, puntos negativos y explicaciones de las respuestas al instante, todo gratis.',
  },
  {
    id: 9104,
    title: 'Compartir, códigos QR e informes',
    icon: 'share-2',
    description:
      'Publica el quiz con un enlace público o un código QR, o insértalo en tu sitio web. Mira las puntuaciones totales, el tiempo por campo y el abandono por página, y exporta las respuestas a CSV.',
  },
  {
    id: 9105,
    title: 'Integraciones',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Conecta Google Sheets, [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp, Zapier y webhooks. HubSpot está disponible desde el plan Personal; Salesforce y la API REST v2, desde el plan Business.`,
  },
  {
    id: 9106,
    title: 'Qué empieza en los planes de pago',
    icon: 'crown',
    description_markdown: `Quitar la marca de Formester, los temporizadores de cuenta regresiva, la lógica condicional avanzada y el kit de marca empiezan en el [plan Personal (${personalMonthly.price} al mes, o ${personalYearly.price} al mes con pago anual)](${lp('/pricing/')}). Los [envíos parciales](${lp('/features/partial-submissions/')}), la traducción a 109 idiomas y los certificados PDF personalizados empiezan en el plan Business (${businessMonthly.price} al mes).`,
  },
]

const buildSteps = [
  {
    title: 'Escribe un prompt o sube un archivo',
    desc: 'Describe el tema y cuántas preguntas quieres, pega una lista de preguntas que ya tienes o sube un PDF o una imagen de tu capítulo, tus diapositivas o tus apuntes de capacitación. La IA del creador de quizzes redacta las preguntas, las opciones de respuesta y la clave de respuestas a partir de tu material.',
  },
  {
    title: 'Revisa, edita y define la puntuación',
    desc: 'Abre el borrador en el editor de quizzes para revisar cada pregunta antes de publicar. Cambia la redacción, ajusta los puntos, activa los puntos negativos o la retroalimentación al instante, o agrega campos para completar espacios en blanco y de respuesta corta.',
  },
  {
    title: 'Comparte y revisa los resultados',
    desc: 'Publica un enlace público, descarga un código QR o inserta el quiz en tu sitio. Cada respuesta aparece en tu panel con la puntuación total, el tiempo por campo, la tasa de finalización y el análisis de abandono por página.',
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'Qué lee Formester',
    meta: 'Entradas',
    desc: [
      'Empieza con un prompt en texto simple, una lista de preguntas pegada, un PDF o una imagen (PNG, JPG, GIF o WebP). En la vista previa pública puedes adjuntar hasta 10 archivos de 10 MB cada uno. Dentro de tu cuenta, las cargas para la IA admiten hasta 10 MB en el plan Free y 25 MB en Personal y Business.',
    ],
    pills: ['Prompt', 'Lista de preguntas', 'PDF', 'Imágenes', '10 MB gratis / 25 MB de pago'],
  },
  {
    icon: IconCircleLines,
    name: 'Tipos de preguntas y puntuación',
    meta: 'Con puntuación, de resultados o mixtos',
    desc: [
      'La IA redacta cuatro tipos de preguntas con puntuación automática: opción múltiple, opción única (incluido verdadero o falso), lista desplegable y selección de imagen. ¿Necesitas preguntas para completar espacios en blanco o preguntas abiertas? Agrega campos de respuesta corta y de párrafo directamente en el editor. Los puntos ponderados, los puntos negativos, el direccionamiento por resultado y las explicaciones de las respuestas al instante están en el plan Free.',
    ],
    pills: [
      'Opción múltiple',
      'Opción única',
      'Lista desplegable',
      'Selección de imagen',
      'Completar espacios',
      'Puntos negativos',
    ],
  },
  {
    icon: IconShareUp,
    name: 'Dónde vive tu quiz',
    meta: 'Compartir e insertar',
    desc: [
      'Cada quiz incluye un enlace público para compartir, un código QR descargable y un código para insertarlo en tu sitio web, tu blog o tu portal de aprendizaje. Las personas pueden responder desde la computadora, la tableta o el celular sin instalar ninguna app.',
    ],
    pills: ['Enlace público', 'Código QR', 'Insertar en el sitio web', 'Listo para celulares'],
  },
  {
    icon: IconChartLine,
    name: 'Analítica, privacidad e integraciones',
    meta: 'Informes y flujos de trabajo',
    desc: [
      'Sigue las puntuaciones, el tiempo por campo, la tasa de finalización y el abandono por página en un solo panel. Conecta Google Sheets, Slack, Mailchimp, Notion, Zapier y webhooks con las ',
      { text: 'integraciones de Formester', path: '/integrations/' },
      ', además de HubSpot en el plan Personal y Salesforce, ',
      { text: 'envíos parciales', path: '/features/partial-submissions/' },
      ', certificados PDF personalizados y la API REST v2 en el plan Business. El contenido de tus quizzes no se usa para entrenar modelos de IA. Consulta todos los detalles en nuestro ',
      { text: 'resumen de seguridad (en inglés)', path: '/security/' },
      ' y en el ',
      { text: 'acuerdo de tratamiento de datos (en inglés)', path: '/dpa/' },
      '.',
    ],
    pills: [
      'Puntuación automática',
      'Direccionamiento por resultado',
      'Abandono por página',
      'Webhooks y MCP',
      'Alojado en AWS',
    ],
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [{ text: 'Comparte, traduce y usa quizzes sin conexión', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Limita las respuestas y define fechas',
    description_markdown: `Define una fecha de inicio, una fecha de cierre o un número máximo de envíos para que tu quiz cierre a tiempo. Sirve para periodos de clase, campañas de captación limitadas a los primeros 100 leads y grupos de capacitación. Los temporizadores de cuenta regresiva están disponibles desde el plan Personal. [Más sobre los límites del formulario →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage('Component_937_1232837894.png', 'Los límites del formulario en Formester', 1364, 1042),
  },
  {
    id: 2,
    title: 'Código QR en cada quiz',
    description_markdown: `Cada quiz publicado incluye un código QR descargable. Imprímelo en una hoja para la clase, ponlo en una diapositiva o agrégalo al pie de un correo para que las personas lo escaneen y empiecen desde el celular. [Más sobre el generador de códigos QR →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'El generador de códigos QR de Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Traduce quizzes a 109 idiomas',
    description_markdown: `Genera un quiz en inglés y publica versiones traducidas en 109 idiomas compatibles con el plan Business, sin rehacer la puntuación. Las puntuaciones, los resultados y la analítica de todos los idiomas se reúnen en un solo panel. [Más sobre las traducciones a varios idiomas →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Captura de pantalla de las traducciones a varios idiomas de Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Quizzes sin conexión para docentes y aulas',
    description_markdown: `Usa Formester como creador de quizzes sin conexión gratis para docentes, trabajo de campo o salas de capacitación con wifi poco confiable. Las respuestas se guardan en el dispositivo y se sincronizan automáticamente con tu panel en cuanto vuelve la conexión. [Más sobre los formularios sin conexión →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Ilustración de quizzes sin conexión', 311, 250),
  },
]

const personasTitle = [
  { text: 'Quién usa el ', highlight: false, color: '#475467' },
  { text: 'creador de quizzes con IA', highlight: true, color: '#475467' },
  { text: ' de Formester', highlight: false, color: '#475467' },
]
const personas = [
  {
    id: 729,
    tag: 'Docentes',
    tagColor: 'violet',
    title: 'Quizzes para clase y sin conexión a partir de tus apuntes',
    body: 'Sube el PDF de un capítulo o pega el esquema de tu clase para preparar un quiz calificado que corresponda a tu material. Usa Formester como creador de quizzes sin conexión gratis para docentes cuando falle el wifi del aula, y activa las explicaciones al instante para que los estudiantes vean por qué una respuesta es correcta.',
  },
  {
    id: 727,
    tag: 'Marketing',
    tagColor: 'blue',
    title: 'Quizzes para captar leads y recomendar productos',
    body: 'Crea quizzes de resultados que llevan a cada visitante a recomendaciones a su medida y captan leads, con respuestas ilimitadas gratis. Aplica tu kit de marca, sincroniza los leads con HubSpot desde el plan Personal o conecta Salesforce en el plan Business, y revisa el abandono por página en la analítica.',
  },
  {
    id: 728,
    tag: 'Equipos de RR. HH.',
    tagColor: 'green',
    title: 'Incorporación y comprobaciones de cumplimiento de políticas',
    body: 'Convierte manuales para empleados y PDF de seguridad en comprobaciones de conocimientos con puntuación. Sigue la tasa de finalización, el tiempo por campo y las notas aprobatorias de cada nueva contratación, y agrega lógica condicional avanzada desde el plan Personal para llevar a quien falle una pregunta al material de repaso.',
  },
  {
    id: 730,
    tag: 'Coaches y capacitadores',
    tagColor: 'amber',
    title: 'Diagnósticos antes de la llamada y revisiones de capacitación',
    body: 'Haz evaluaciones rápidas antes de un taller o una sesión de coaching. La lógica de resultados asigna las respuestas a páginas de resultados personalizadas con los siguientes pasos, y las integraciones envían las respuestas a tu CRM o a tu hoja de cálculo antes de que empiece la sesión.',
  },
  {
    id: 731,
    tag: 'Estudiantes y creadores de cursos',
    tagColor: 'rose',
    title: 'Exámenes de práctica y evaluaciones por módulo',
    body: 'Convierte diapositivas de clase, guías de estudio o programas en PDF en quizzes de práctica con preguntas de opción múltiple, de lista desplegable y para completar espacios en blanco. Combina la lógica de puntuación y de resultados en un mismo quiz para evaluar conocimientos y llevar a cada estudiante al siguiente módulo.',
  },
]

const templatesTitle = [{ text: 'Plantillas de quiz gratis', highlight: false }]
const templatesButton = { link: lp('/templates/categories/quizzes/'), text: 'Más plantillas' }
const templateCategories = [
  {
    id: 'education',
    label: 'Educación y aula',
    slugs: ['general-knowledge-mcq-quiz-27608', 'vocabulary-quiz-27609', 'parts-of-speech-quiz-46205'],
  },
  {
    id: 'marketing',
    label: 'Marketing y captación de leads',
    slugs: ['product-recommendation-quiz', 'real-estate-lead-magnet-quiz-46232', 'b2b-product-finder-46217'],
  },
  {
    id: 'training-hr',
    label: 'Capacitación y RR. HH.',
    slugs: ['employee-training-quiz-assessing-key-skills-46228', 'leadership-style-quiz', 'company-value-quiz-2785'],
  },
  {
    id: 'trivia',
    label: 'Cultura general y diversión',
    slugs: ['funny-trivia-quiz-14818', 'word-quiz-27612', 'earth-day-knowledge-quiz-46184'],
  },
  {
    id: 'industry',
    label: 'Finanzas e industrias',
    slugs: [
      'financial-wellness-quiz-46204',
      'real-estate-practice-quiz-46195',
      'sales-qualified-lead-score-calculator-46230',
    ],
  },
]

const testimonialsHeading = [{ text: 'Lo que dicen nuestros clientes', highlight: false }]
// Translated from the English reviews on pages/ai-quiz-maker.vue (same wording as the other Spanish
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Además, los formularios son muy fáciles de usar y funcionan en celular y en computadora. También nos permite crear nuestros propios temas. En las encuestas se pueden subir archivos. Me encanta lo sencillo que es crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
  },
]

const faqTitle = [{ text: 'Preguntas frecuentes sobre nuestro generador de quizzes con IA', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header:
      '¿Qué creador de quizzes con IA es mejor para formularios que se comparten, el aula y la captación de leads?',
    body: 'Formester está hecho para equipos y docentes que buscan un creador de quizzes con IA gratis que vaya más allá de las tarjetas de estudio. Puedes generar un quiz a partir de un prompt, un PDF o una imagen, ajustar la puntuación automática o el direccionamiento por resultado, insertarlo en cualquier sitio y recibir respuestas ilimitadas en el plan Free.',
  },
  {
    header: '¿En qué se diferencia Formester de pedirle a ChatGPT que haga un quiz?',
    body: 'ChatGPT escribe las preguntas como texto simple, que todavía tienes que copiar en otra herramienta para calificar y compartir el quiz. Formester convierte tu prompt o tu PDF directamente en un quiz publicado y listo para compartir, con puntuación automática, retroalimentación al instante, códigos QR, inserción en sitios web y un panel de respuestas.',
  },
  {
    header: '¿El creador de quizzes con IA de Formester es gratis? ¿Cuáles son los límites del plan Free?',
    body: `Sí. El plan Free (${free.price} al mes) incluye quizzes ilimitados, respuestas ilimitadas, 2 quizzes generados con IA al día, cargas de PDF o imágenes para la IA de hasta 10 MB, puntuación automática, lógica condicional básica, quizzes de resultados, enlaces públicos, códigos QR, inserción y exportación a CSV. Personal (${personalMonthly.price} al mes, o ${personalYearly.price} al mes con pago anual) quita la marca de Formester y agrega temporizadores de cuenta regresiva, lógica condicional avanzada, kit de marca y HubSpot. Business (${businessMonthly.price} al mes) agrega envíos parciales, traducción a 109 idiomas, Salesforce, certificados PDF personalizados y la API REST v2.`,
  },
  {
    header: '¿Qué archivos y tipos de preguntas admite el generador de preguntas con IA?',
    body: 'Puedes escribir un tema como prompt, pegar preguntas que ya tienes o subir PDF e imágenes (PNG, JPG, GIF o WebP) de hasta 10 MB en Free o 25 MB en Personal y Business. La IA genera cuatro tipos con puntuación automática: opción múltiple, opción única (incluido verdadero o falso), lista desplegable y selección de imagen. También puedes agregar preguntas para completar espacios en blanco, de respuesta corta y de texto abierto en el editor.',
  },
  {
    header: '¿Puedo editar las preguntas, la puntuación y las explicaciones de la IA antes de compartir?',
    body: 'Sí. Cada borrador se abre en el editor de quizzes de Formester para que edites la redacción, cambies las respuestas correctas, agregues o quites preguntas, definas puntos ponderados o puntos negativos y actives pistas o explicaciones al instante antes de publicar.',
  },
  {
    header: '¿Cuál es la diferencia entre un quiz con puntuación y un quiz de resultados?',
    body: 'Un quiz con puntuación asigna puntos a las respuestas y calcula una puntuación total o un resultado de aprobado o no aprobado, ideal para exámenes en clase y capacitación de empleados. Un quiz de resultados asigna las respuestas a páginas de resultados personalizadas, ideal para recomendar productos y captar leads. Formester te permite combinar ambos en el mismo quiz.',
  },
  {
    header: '¿Se pueden responder los quizzes desde el celular o sin conexión?',
    body: 'Sí. Cada quiz se adapta automáticamente a celulares, tabletas y computadoras. El modo sin conexión guarda las respuestas en el dispositivo cuando se cae el wifi y las sincroniza con tu panel cuando vuelve la conexión.',
  },
  {
    header: '¿Mi contenido se usa para entrenar modelos de IA? ¿Cómo se protegen los datos?',
    body: 'No. Formester no usa tus PDF, prompts ni respuestas de quizzes para entrenar modelos de IA. Los datos se alojan en Amazon Web Services (AWS), con cifrado en tránsito y en reposo, copias de seguridad automáticas y cifradas de la base de datos que se guardan 14 días, y eliminación completa si la pides.',
  },
]

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'Generador de formularios con IA',
    desc: 'Genera cualquier formulario a partir de un prompt, un PDF, una imagen o una lista de preguntas pegada.',
    path: '/ai-form-generator/',
  },
  {
    icon: IconCheckboxTick,
    name: 'Generador de exámenes online',
    desc: 'Crea exámenes calificados más largos con temporizadores, nota mínima y secciones estructuradas.',
    path: '/test-creator/',
  },
  {
    icon: IconCircleLines,
    name: 'Funciones de quiz (en inglés)',
    desc: 'Conoce la puntuación automática, el direccionamiento por resultado, los puntos negativos y la retroalimentación al instante.',
    path: '/features/quiz-maker-features/',
  },
  {
    icon: IconChartLine,
    name: 'Generador de encuestas con IA',
    desc: 'Crea encuestas NPS, CSAT y de opinión a partir de una breve descripción.',
    path: '/ai-survey-generator/',
  },
]

const cta = {
  title: [{ text: 'Crea tu primer quiz gratis' }],
  // Without a link the button opens the Spanish sign-up.
  buttons: [{ text: 'Empieza gratis' }],
}

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'crear quiz, crear quiz online, creador de quiz, quiz con IA, crear quiz con IA, cuestionario con IA',
    },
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
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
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
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle.map((segment) => segment.text).join(' '),
      description: DESCRIPTION,
      inLanguage: 'es',
      dateModified: '2026-12-22',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
        { '@type': 'ListItem', position: 2, name: 'Crear quiz con IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Creador de quizzes con IA de Formester',
      inLanguage: 'es',
      description: DESCRIPTION,
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/es/precios/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        }),
      })),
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
      '@id': `${PAGE_URL}#faq`,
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

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
