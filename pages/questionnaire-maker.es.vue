<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Crear encuesta gratis"
      placeholder="Describe tu encuesta, pega tus preguntas o agrega un PDF o una imagen…"
      suggestionsTitle="Prueba una de las más pedidas"
      :templatesUrl="lp('/templates/categories/survey-forms/')"
      templatesText="¿Prefieres una ya hecha? Mira las plantillas de cuestionarios (en inglés)"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <FeatureShowcase
      description="Empieza con un prompt, un archivo, una plantilla o un cuestionario en blanco. Después sigue estos cuatro pasos."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Puedes crear, compartir y analizar una encuesta sin pagar. Esto es lo que incluye el plan Free y lo que se paga aparte."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-types" aria-labelledby="fmstr-cmp-question-types-heading">
            <div class="fmstr-cmp-question-types__inner">
              <header class="fmstr-cmp-question-types__header">
                <span class="fmstr-cmp-question-types__eyebrow">Tipos de preguntas</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  Tipos de preguntas y cuándo usar cada uno
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  Elige el tipo que corresponde a la respuesta que necesitas. La IA puede usarlos todos: texto corto y
                  largo, opción única y múltiple, elección con imágenes, lista desplegable, escala de calificación,
                  estrellas, ordenar por preferencia, matriz, número, fecha,
                  <a :href="lp('/features/file-upload-forms/')">carga de archivos</a> y
                  <a :href="lp('/features/electronic-signature/')">firma</a>.
                </p>
              </header>

              <div class="fmstr-cmp-question-types__grid">
                <article v-for="type in questionTypes" :key="type.title" class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon"
                    :class="`fmstr-cmp-question-types__icon--${type.color}`"
                    aria-hidden="true"
                  >
                    <component :is="type.icon" :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">{{ type.title }}</h3>
                  <p class="fmstr-cmp-question-types__desc">{{ type.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <ThreeColBenefits
      description="Adapta el cuestionario a las personas que lo responden y ponlo donde están."
      :title="designTitle"
      :itemList="designItems"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Cada respuesta se guarda en tu cuenta de Formester. Léela ahí o envíala a las herramientas que ya usas."
      :title="answersTitle"
      :itemList="answersItems"
      class="page-component-item"
    />

    <TemplateSection
      slug="questionnaire-maker"
      description="Empieza con una de las más de 70 plantillas gratuitas de encuestas y cuestionarios y cambia las preguntas según lo que necesites. Las plantillas están en inglés."
      :title="templatesTitle"
      :button="templatesButton"
      :specificTemplate="templates"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-who-builds-questionnaires"
            aria-labelledby="fmstr-cmp-who-builds-questionnaires-heading"
          >
            <div class="fmstr-cmp-who-builds-questionnaires__inner">
              <header class="fmstr-cmp-who-builds-questionnaires__header">
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">Quién usa Formester</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  Quién crea encuestas y cuestionarios con Formester
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">
                  Cada tarjeta lleva a una plantilla en inglés que puedes copiar y editar.
                </p>
              </header>

              <div class="fmstr-cmp-who-builds-questionnaires__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">{{ team.title }}</h3>
                  <MarkdownContent :content="team.desc" class="fmstr-cmp-who-builds-questionnaires__desc" />
                  <a class="fmstr-cmp-who-builds-questionnaires__cta" :href="lp(team.path)">
                    {{ team.cta }}
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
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
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Privacidad y propiedad de los datos</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Los datos de tus encuestas son tuyos. No entrenamos IA con ellos.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      Tus prompts, archivos, preguntas y respuestas son datos tuyos. Nuestro Data Processing Addendum
                      (DPA) dice que no los usamos para entrenar modelos de IA, mostrar anuncios ni hacer marketing.
                    </p>
                    <p>
                      Los datos están cifrados en reposo y se envían por TLS. Formester cumple con el RGPD, el RGPD del
                      Reino Unido y la CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO 27001. Para datos de
                      salud, firmamos un BAA de HIPAA en el <a :href="lp('/enterprise/')">plan Enterprise</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">Sección 4.4 del DPA</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">
                    “Formester no usará los Datos del Cliente con fines de analítica, publicidad, marketing ni
                    entrenamiento de modelos de inteligencia artificial o aprendizaje automático, salvo en lo
                    estrictamente necesario para prestar los Servicios.”
                  </blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">
                    Formester Data Processing Addendum (DPA). Traducido del inglés.
                  </p>
                  <div class="fmstr-cmp-qm-privacy__links">
                    <a :href="lp('/dpa/')">Leer el DPA →</a>
                    <a :href="lp('/security/')">Resumen de seguridad →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">¿Cuestionario o encuesta?</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Cuestionario, encuesta o formulario: ¿cuál es la diferencia?
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  Muchas veces se usan las tres palabras para lo mismo. La diferencia te dice con qué plantilla empezar.
                  Lee más en <a :href="lp('/blog/survey-vs-questionnaire/')">encuesta o cuestionario (en inglés)</a>, o
                  compara opciones en nuestra guía sobre el
                  <a :href="lp('/blog/best-questionnaire-software/')">mejor software de cuestionarios (en inglés)</a>.
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">Cuestionario</th>
                      <th>Encuesta</th>
                      <th>Formulario</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in compareRows" :key="row.label">
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">{{ row.label }}</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">{{ row.questionnaire }}</td>
                      <td>{{ row.survey }}</td>
                      <td>{{ row.form }}</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Empieza aquí</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a :href="lp('/templates/categories/survey-forms/')">Plantillas de cuestionarios (en inglés)</a>
                      </td>
                      <td><a :href="lp('/ai-survey-generator/')">Generador de encuestas con IA</a></td>
                      <td>
                        <a :href="lp('/ai-form-generator/') + '#ai-form-builder'">Generador de formularios con IA</a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">
                Por ejemplo, un formulario de antecedentes médicos es un cuestionario. Un estudio que se lo entrega a
                400 pacientes es una encuesta. Una página para reservar una cita médica es un formulario.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Preguntas frecuentes" :faqList="faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import MarkdownContent from '@/components/MarkdownContent.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBeaker from '@/components/icons/IconBeaker.vue'
import IconCalendarBlank from '@/components/icons/IconCalendarBlank.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconListDots from '@/components/icons/IconListDots.vue'
import IconMessageSquare from '@/components/icons/IconMessageSquare.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconSquareCheck from '@/components/icons/IconSquareCheck.vue'
import IconTarget from '@/components/icons/IconTarget.vue'
import IconUsersDuo from '@/components/icons/IconUsersDuo.vue'
import { USER_COUNT } from '@/constants/userCount.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/crear-encuestas/'
const TITLE = 'Crear encuestas y cuestionarios online gratis | Formester'
const DESCRIPTION =
  'Crea encuestas y cuestionarios online gratis. Descríbelos o sube un PDF y la IA escribe las preguntas. Encuestas y respuestas ilimitadas en el plan Free.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [{ text: 'Crear encuestas y cuestionarios online gratis', highlight: false, color: '#000000' }]
const heroDescription =
  'Describe qué quieres preguntar, pega preguntas que ya tienes o sube un PDF o una imagen. Nuestro generador de cuestionarios con IA prepara un borrador que puedes editar. Después compartes la encuesta con un enlace o un código QR, o la insertas en tu sitio. El plan Free no tiene límite de cuestionarios ni de respuestas.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    icon: 'graduation-cap',
    label: 'Opinión de estudiantes sobre el curso',
    text: 'Crea un cuestionario para que los estudiantes opinen sobre este período de clases, con escalas de calificación y una pregunta abierta.',
  },
  {
    icon: 'stethoscope',
    label: 'Ingreso de pacientes',
    text: 'Crea un cuestionario de ingreso de pacientes con síntomas, antecedentes médicos y datos de contacto.',
  },
  {
    icon: 'flask-conical',
    label: 'Investigación con consentimiento',
    text: 'Crea un cuestionario anónimo para mi proyecto de investigación, con una pregunta de consentimiento y preguntas con escala de Likert.',
  },
  {
    icon: 'users',
    label: 'Carga de trabajo y apoyo en el equipo',
    text: 'Crea una encuesta anónima para empleados sobre carga de trabajo, apoyo del equipo y desarrollo, con escalas de calificación.',
  },
  {
    icon: 'shopping-bag',
    label: 'Estudio de mercado de un producto',
    text: 'Crea un cuestionario de estudio de mercado sobre un producto nuevo: quién lo compra, con qué frecuencia y qué precio le parece justo.',
  },
  {
    icon: 'smile',
    label: 'Satisfacción del cliente, de 0 a 10',
    text: 'Crea una encuesta de satisfacción del cliente con una pregunta de recomendación de 0 a 10 y un campo de comentarios abierto.',
  },
]
const heroFooterItems = [
  { text: 'Plan Free, sin tarjeta de crédito' },
  { text: 'Sin programar' },
  { text: `Más de ${USER_COUNT} usuarios confían en nosotros` },
]

const trustbadgesTitle = [
  {
    text: `Más de ${USER_COUNT} empresas de todo el mundo confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Same shape as the CMS media fields FeatureShowcase and ThreeColBenefits read.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Cómo crear una encuesta online gratis', highlight: false }]
const steps = [
  {
    id: 493,
    title: 'Empieza con IA o con una plantilla',
    description_markdown: `Describe tu encuesta, pega preguntas que ya tienes o [sube un PDF](${lp('/features/convert-pdf-to-fillable-form/')}) o una imagen. La IA escribe un borrador con los tipos de preguntas adecuados, como escalas de calificación para las opiniones y opciones para los datos. También puedes elegir una plantilla o empezar en blanco.`,
    cardImage: strapiImage(
      `${S3}Component_934_f8fc4b4797.png`,
      'Ir a la pestaña “Crear con IA” en Formester',
      682,
      521,
    ),
  },
  {
    id: 491,
    title: 'Edita las preguntas',
    description_markdown: `Cambia la redacción, el orden o borra cualquier pregunta. Agrega los tipos que falten en el borrador, como una pregunta de ordenar por preferencia o una matriz. Después [agrega tu logotipo y elige un tema](${lp('/features/branding-kit/')}) para que el cuestionario se vea como tu marca.`,
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg`,
      'Describir el formulario',
      682,
      521,
    ),
  },
  {
    id: 498,
    title: 'Revísala y pruébala',
    description_markdown: `Abre la vista previa y respóndela tú, en un celular y en una laptop. Marca las preguntas obligatorias. También puedes [limitar el número de respuestas o definir una fecha de cierre](${lp('/features/form-limiter/')}).`,
    cardImage: strapiImage(`${S3}Component_942_1cfab7e277.png`, 'Agregar tus preguntas (opcional)', 682, 521),
  },
  {
    id: 492,
    title: 'Compártela y lee las respuestas',
    description:
      'Publica y después comparte el enlace, imprime el código QR o inserta el cuestionario en tu sitio web. Las respuestas aparecen en tu panel a medida que las personas las envían, con un gráfico para cada pregunta.',
    cardImage: strapiImage(`${S3}Component_931_6d1d4e253f.png`, 'Personalizar el formulario', 682, 521),
  },
]

const freeTitle = [{ text: 'Qué es gratis en el creador de encuestas de Formester', highlight: false }]
const freeItems = [
  {
    id: 9001,
    title: 'Cuestionarios y respuestas ilimitados',
    icon: 'infinity',
    description:
      'Crea todos los cuestionarios que necesites y recibe todas las respuestas que lleguen. Tampoco hay límite de preguntas por cuestionario.',
  },
  {
    id: 9002,
    title: 'IA que lee tus archivos',
    icon: 'scan-text',
    description:
      'Crea 2 cuestionarios al día con IA. Sube un PDF o una imagen (PNG, JPG, GIF o WebP) de hasta 10 MB y la IA lo convierte en preguntas.',
  },
  {
    id: 9003,
    title: 'Todos los tipos de preguntas',
    icon: 'list-checks',
    description:
      'Las escalas de calificación, ordenar por preferencia, las matrices, la elección con imágenes, la carga de archivos y las firmas están en el plan Free.',
  },
  {
    id: 9004,
    title: 'Compartir e informes',
    icon: 'share-2',
    description:
      'Comparte con un enlace o un código QR, o inserta el cuestionario en tu sitio. Mira un gráfico de cada pregunta, en qué punto abandonan las personas, y descarga las respuestas en un archivo CSV.',
  },
  {
    id: 9005,
    title: 'Integraciones',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Envía las respuestas a una hoja de Google Sheets y a [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp o Zapier.`,
  },
  {
    id: 9006,
    title: 'Qué necesita un plan de pago',
    icon: 'crown',
    description_markdown: `Desde el [plan Personal](${lp('/pricing/')}) puedes saltar páginas, usar reglas Y/O y quitar la marca de Formester. [Ver respuestas sin terminar](${lp('/features/partial-submissions/')}) y exportar a PDF es parte de Business.`,
  },
]

const designTitle = [{ text: 'Lógica, diseño y formas de compartir', highlight: false }]
// The icons are decorative, so the alt text falls back to each card's title.
const designItems = [
  {
    id: 9101,
    title: 'Lógica que oculta preguntas',
    description_markdown: `[Muestra u oculta preguntas](${lp('/features/conditional-logic/')}) según las respuestas anteriores, para que las personas solo vean lo que les corresponde. Esto está en el plan Free. El plan Personal agrega saltos entre páginas y reglas Y/O, y ahí también puedes pedirle a la IA que agregue las reglas por ti.`,
    cardImage: strapiImage(`${S3}flexible_289850105c.svg`, '', 69, 69),
  },
  {
    id: 9102,
    title: 'Tu marca, en cualquier plan',
    description:
      'Agrega tu logotipo y elige un tema. Muestra una pregunta a la vez con cuestionarios en formato de tarjetas, fáciles de responder en el celular. Quitar la marca de Formester empieza en Personal.',
    cardImage: strapiImage(`${S3}legal_document_signatures_3d7c2e2658.svg`, '', 69, 69),
  },
  {
    id: 9103,
    title: 'Compártelo donde están las personas',
    description_markdown: `Comparte un enlace, [imprime un código QR](${lp('/features/qr-code-generator/')}) para una sala o un folleto, o [inserta el cuestionario](${lp('/features/embed-forms/')}) en tu sitio web. Ciérralo en una fecha concreta o después de cierto número de respuestas.`,
    cardImage: strapiImage(`${S3}connected_cefd076a47.svg`, '', 69, 69),
  },
]

const answersTitle = [{ text: 'Consulta y usa las respuestas', highlight: false }]
const answersItems = [
  {
    id: 9201,
    title: 'Un gráfico para cada pregunta',
    description_markdown: `Cada pregunta tiene [su propio gráfico](${lp('/features/form-analytics/')}), así ves de un vistazo cómo respondieron. Los datos de abandono muestran en qué pregunta se detienen las personas.`,
    cardImage: strapiImage(`${S3}robust_analytics_cd40e12719.svg`, '', 69, 68),
  },
  {
    id: 9202,
    title: 'Descarga o sincroniza las respuestas',
    description_markdown: `Descarga todas las respuestas en un archivo CSV para Excel, SPSS o R. O envía las respuestas nuevas a [Google Sheets](${lp('/integrations/google-sheets/')}) a medida que llegan.`,
    cardImage: strapiImage(`${S3}integrations_f083da9aaf.svg`, '', 69, 69),
  },
  {
    id: 9203,
    title: 'Actúa con cada respuesta',
    description_markdown: `[Recibe un correo cuando alguien responde](${lp('/features/email-notification-for-form-submission/')}), publica las respuestas en Slack o [inicia un flujo de trabajo](${lp('/features/workflows/')}). [Zapier](${lp('/integrations/zapier/')}) y los webhooks conectan Formester con miles de apps más.`,
    cardImage: strapiImage(`${S3}payment_processing_3f1b353410.svg`, '', 68, 68),
  },
]

const questionTypes = [
  {
    icon: IconChartColumns,
    color: 'blue',
    title: 'Escala de calificación',
    desc: 'Úsala para medir qué tan de acuerdo o satisfecha está una persona. Una escala de 5 puntos es fácil de responder. Mantén las etiquetas equilibradas, con tantos puntos positivos como negativos.',
  },
  {
    icon: IconSquareCheck,
    color: 'green',
    title: 'Opción única y opción múltiple',
    desc: 'Úsalas para datos y categorías fijas, como el grupo de edad o las funciones que alguien usa. Se responden rápido y son fáciles de graficar. En el celular, mantén la lista corta.',
  },
  {
    icon: IconPen,
    color: 'orange',
    title: 'Texto abierto',
    desc: 'Úsalo cuando quieras respuestas con las palabras de cada persona o cuando todavía no conozcas las opciones. Cada una requiere esfuerzo, así que usa solo unas pocas por cuestionario.',
  },
  {
    icon: IconListDots,
    color: 'violet',
    title: 'Ordenar por preferencia',
    desc: 'Úsalo cuando necesites saber qué importa más entre varias opciones. Las personas arrastran las opciones para ordenarlas, así que deja la lista en unas cinco.',
  },
]

// desc is Markdown, so the cards can link inside the text.
const teams = [
  {
    icon: IconBeaker,
    title: 'Investigación de mercado',
    desc: 'Estudios de reconocimiento de marca, pruebas de concepto de producto y estudios de segmentos de clientes. Usa escalas de calificación y matrices, y descarga las respuestas en un archivo CSV.',
    cta: 'Plantilla de estudio de mercado',
    path: '/templates/market-research-survey-701/',
  },
  {
    icon: IconUsersDuo,
    title: 'Recursos humanos',
    desc: 'Encuestas de compromiso, seguimiento de la incorporación, entrevistas de salida y opiniones sobre capacitaciones. Lee los resultados de cada pregunta a medida que llegan las respuestas.',
    cta: 'Plantilla de compromiso',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageSquare,
    title: 'Éxito del cliente',
    desc: `[NPS (en inglés)](${lp('/blog/how-to-make-a-net-promoter-score-survey/')}), CSAT y seguimiento después de un ticket de soporte. Envía un correo a los clientes contentos y otro a los descontentos, según su puntuación.`,
    cta: 'Plantilla de CSAT',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconTarget,
    title: 'Marketing y generación de leads',
    desc: `Cuestionarios para calificar leads y conocer qué contenido prefieren. Agrega una [puntuación calculada](${lp('/features/calculating-fields/')}) para ordenar los leads y envía las respuestas a [Mailchimp](${lp('/integrations/mailchimp/')}) o a tu CRM.`,
    cta: 'Plantillas para captar leads',
    path: '/templates/categories/lead-generation/',
  },
  {
    icon: IconCalendarBlank,
    title: 'Eventos y operaciones',
    desc: 'Preguntas antes del evento, opiniones sobre cada sesión y encuestas al terminar. Imprime un código QR para que las personas respondan desde su celular en el lugar.',
    cta: 'Plantilla de opinión sobre eventos',
    path: '/templates/event-feedback-survey-698/',
  },
  {
    icon: IconMortarboard,
    title: 'Investigación académica y estudiantes',
    desc: 'Cuestionarios para trabajos de clase, trabajo de campo para tesis y opiniones sobre el curso. El plan Free no tiene límite de respuestas, y las respuestas se descargan en un archivo CSV para SPSS o R.',
    cta: 'Plantillas de evaluación',
    path: '/templates/categories/analysis-and-assessment/',
  },
]

const templatesTitle = [{ text: 'Plantillas de encuestas y cuestionarios gratis', highlight: false }]
const templatesButton = { link: lp('/templates/categories/survey-forms/'), text: 'Más plantillas' }
const templates = [
  { text: 'client-onboarding-questionnaire' },
  { text: 'interview-questionnaire-form-31420' },
  { text: 'medical-questionnaire-25366' },
]

const testimonialsHeading = [{ text: 'Lo que dicen los clientes de Formester', highlight: false }]
// Translated from the English reviews on pages/questionnaire-maker.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Además, los formularios son muy fáciles de usar y funcionan en celular y en computadora. También nos permite crear nuestros propios temas. En las encuestas se pueden subir archivos. Me encanta lo sencillo que es crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
  },
]

const compareRows = [
  {
    label: 'Qué es',
    questionnaire: 'La lista de preguntas.',
    survey: 'El estudio completo: a quién le preguntas, a cuántas personas y qué muestran las respuestas.',
    form: 'Una página que reúne datos para una tarea.',
  },
  {
    label: 'Para qué sirve',
    questionnaire: 'Conocer opiniones, hábitos y datos de las personas.',
    survey: 'Sacar conclusiones sobre un grupo más grande.',
    form: 'Registros, reservas, solicitudes y pagos.',
  },
]

const faqList = [
  {
    header: '¿Cómo puedo crear una encuesta o un cuestionario gratis?',
    body: 'Escribe qué quieres preguntar en el cuadro de arriba, o agrega un PDF o una imagen con preguntas que ya tienes. La IA prepara un borrador que puedes editar, o puedes empezar con una plantilla. El plan Free de Formester tiene cuestionarios y respuestas ilimitados, y no necesitas tarjeta de crédito. Cuando esté lista, compártela con un enlace o un código QR, o insértala en tu sitio.',
  },
  {
    header: '¿Un generador de cuestionarios con IA puede crear un cuestionario a partir de mi tema o de un PDF?',
    body: 'Sí. Describe el tema y quién va a responder, y el generador de cuestionarios con IA de Formester escribe las preguntas y elige un tipo para cada una. También puedes subir un PDF o una foto de un cuestionario en papel, y la IA lo convierte en uno online. Lee el borrador y edítalo antes de compartirlo.',
  },
  {
    header: '¿ChatGPT puede crear una encuesta?',
    body: 'ChatGPT puede escribir las preguntas de una encuesta como texto, pero no puede ponerlas en línea ni recibir respuestas. Pega esas preguntas en el cuadro de IA de Formester y las convierte en un cuestionario que las personas pueden completar.',
  },
  {
    header: '¿Qué app puedo usar para crear una encuesta?',
    body: 'Puedes usar Formester en tu navegador, así que no hay nada que instalar. Las personas pueden responder en cualquier celular o computadora. También sirven otros creadores de formularios online, como Google Forms o Typeform.',
  },
  {
    header: '¿Formester tiene lógica para omitir preguntas?',
    body: 'Sí. En todos los planes, las reglas muestran u ocultan preguntas según las respuestas anteriores, para que las personas solo vean lo que les corresponde. Puedes saltar páginas completas a partir del plan Personal.',
  },
  {
    header: '¿Cuál es la diferencia entre un cuestionario y una encuesta?',
    body: 'Un cuestionario es la lista de preguntas. Una encuesta es el estudio completo que lo usa: a quién le preguntas, a cuántas personas y qué muestran las respuestas. Un formulario de antecedentes médicos es un cuestionario, y un estudio que se lo entrega a 400 pacientes es una encuesta.',
  },
  {
    header: '¿Usan mis datos para entrenar la IA?',
    body: 'No. Nuestro Data Processing Addendum (DPA) dice que no usamos tus preguntas ni tus respuestas para entrenar modelos de IA, mostrar anuncios ni hacer marketing.',
  },
]

// Only the first button renders; without a link it opens the Spanish sign-up.
const cta = {
  title: [{ text: 'Crea tu encuesta gratis' }],
  description:
    'El plan Free tiene cuestionarios y respuestas ilimitados, todos los tipos de preguntas y el creador con IA. Sin tarjeta de crédito.',
  buttons: [{ text: 'Empezar gratis' }],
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
      content:
        'crear encuesta, crear encuestas, encuestas online, crear encuesta gratis, creador de encuestas, crear cuestionario, cuestionario online',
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
      headline: heroTitle[0].text,
      description: DESCRIPTION,
      inLanguage: 'es',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
        { '@type': 'ListItem', position: 2, name: 'Crear encuestas', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Creador de encuestas y cuestionarios de Formester',
      inLanguage: 'es',
      description:
        'Creador de encuestas y cuestionarios online con IA, plantillas e informes de respuestas. El plan Free incluye cuestionarios ilimitados, respuestas ilimitadas, todos los tipos de preguntas y lógica básica. La lógica avanzada empieza en el plan Personal.',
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
            billingIncrement: 'P1M',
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

<style scoped src="../assets/css/pages/questionnaire-maker.css"></style>
