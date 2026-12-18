<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Generar mi quiz"
      placeholder="Fotosíntesis para 8.º grado: 10 preguntas de opción múltiple con explicaciones"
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Qué le das, qué tipos de preguntas crea y a dónde llega tu quiz
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Qué puedes usar como base, qué obtienes y dónde puede estar tu quiz.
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
                    <p class="fmstr-cmp-inputs-question-types__desc">{{ row.desc }}</p>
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-quality" aria-labelledby="fmstr-cmp-question-quality-heading">
            <div class="fmstr-cmp-question-quality__container">
              <div class="fmstr-cmp-question-quality__inner">
                <div class="fmstr-cmp-question-quality__text">
                  <span class="fmstr-cmp-question-quality__eyebrow">Calidad de las preguntas</span>
                  <h2 id="fmstr-cmp-question-quality-heading" class="fmstr-cmp-question-quality__heading">
                    El modelo escribe el primer borrador. Tú publicas la versión final.
                  </h2>
                  <div class="fmstr-cmp-question-quality__body">
                    <p>
                      Formester funciona con Google Gemini, basa cada pregunta en el contenido que subiste, te muestra
                      el pasaje original junto a cada pregunta durante la revisión, señala las respuestas que el modelo
                      marcó como correctas cuando el texto original es ambiguo y nada queda fijo hasta que haces clic en
                      publicar. El contenido que subes no se usa para entrenar ningún modelo de terceros. La revisión no
                      es opcional, y es a propósito.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-question-quality__card">
                  <span class="fmstr-cmp-question-quality__pill">Por qué importa revisar</span>
                  <blockquote class="fmstr-cmp-question-quality__quote">
                    “Las preguntas de examen generadas con IA necesitan revisión humana antes de usarse.”
                  </blockquote>
                  <hr class="fmstr-cmp-question-quality__divider" />
                  <p class="fmstr-cmp-question-quality__cite">
                    <IconShield :size="14" />
                    <span
                      >Investigaciones independientes muestran una y otra vez que las preguntas generadas con IA
                      necesitan revisión humana antes de usarse con estudiantes o personas en formación. En Formester,
                      la revisión es el paso normal, no algo que se agrega al final.</span
                    >
                  </p>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  Cómo crear un quiz en menos de un minuto
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Cuatro pasos para pasar de cero a un quiz listo para enviar.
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
          <section
            class="fmstr-cmp-why-teams-pick-formester"
            aria-labelledby="fmstr-cmp-why-teams-pick-formester-heading"
          >
            <div class="fmstr-cmp-why-teams-pick-formester__inner">
              <header class="fmstr-cmp-why-teams-pick-formester__header">
                <h2 id="fmstr-cmp-why-teams-pick-formester-heading" class="fmstr-cmp-why-teams-pick-formester__heading">
                  Por qué los equipos eligen Formester entre los otros diez creadores de quizzes con IA
                </h2>
                <p class="fmstr-cmp-why-teams-pick-formester__subhead">
                  Generar el quiz es lo fácil. Te quedas por lo que pasa después.
                </p>
              </header>
              <div class="fmstr-cmp-why-teams-pick-formester__grid">
                <article v-for="card in whyCards" :key="card.title" class="fmstr-cmp-why-teams-pick-formester__card">
                  <span
                    class="fmstr-cmp-why-teams-pick-formester__icon"
                    :class="`fmstr-cmp-why-teams-pick-formester__icon--${card.color}`"
                    aria-hidden="true"
                  >
                    <component :is="card.icon" :size="card.size || 22" />
                  </span>
                  <h3 class="fmstr-cmp-why-teams-pick-formester__title">{{ card.title }}</h3>
                  <p class="fmstr-cmp-why-teams-pick-formester__desc">{{ card.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Para quién es"
      description="Para quien necesita quizzes rápidos, confiables y profesionales sin trabajo manual."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-start-from-template" aria-labelledby="fmstr-cmp-start-from-template-heading">
            <div class="fmstr-cmp-start-from-template__inner">
              <header class="fmstr-cmp-start-from-template__header">
                <h2 id="fmstr-cmp-start-from-template-heading" class="fmstr-cmp-start-from-template__heading">
                  Empieza con una plantilla de quiz
                </h2>
                <p class="fmstr-cmp-start-from-template__sub">
                  Todas las plantillas de abajo se pueden editar por completo. Cambia las preguntas, ajusta la
                  puntuación y pon tu marca con un clic. Las plantillas están en inglés.
                </p>
              </header>
              <div class="fmstr-cmp-start-from-template__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  class="fmstr-cmp-start-from-template__card"
                  :href="lp(template.path)"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <component :is="template.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">{{ template.name }}</span>
                  <ArrowRight :size="16" class="fmstr-cmp-start-from-template__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-ai-vs-traditional" aria-labelledby="fmstr-cmp-ai-vs-traditional-heading">
            <div class="fmstr-cmp-ai-vs-traditional__inner">
              <header class="fmstr-cmp-ai-vs-traditional__header">
                <h2 id="fmstr-cmp-ai-vs-traditional-heading" class="fmstr-cmp-ai-vs-traditional__heading">
                  Crear un quiz con IA o de la forma tradicional
                </h2>
                <p class="fmstr-cmp-ai-vs-traditional__sub">
                  Cuándo vale la pena la IA y cuándo sigue ganando un editor de arrastrar y soltar.
                </p>
              </header>
              <div class="fmstr-cmp-ai-vs-traditional__table-wrap">
                <table class="fmstr-cmp-ai-vs-traditional__table">
                  <thead>
                    <tr>
                      <th>Tarea</th>
                      <th class="fmstr-cmp-ai-vs-traditional__th--us">Quizzes con IA de Formester</th>
                      <th>Creador de quizzes tradicional</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in comparisonRows" :key="row.label">
                      <td class="fmstr-cmp-ai-vs-traditional__row-label">{{ row.label }}</td>
                      <td class="fmstr-cmp-ai-vs-traditional__us-cell">{{ row.ai }}</td>
                      <td>{{ row.manual }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-ai-vs-traditional__caption">
                Las dos formas están en Formester. Empieza un quiz con IA, edítalo a mano o crea todo desde cero sin IA.
                El panel es el mismo en ambos casos.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp-developers" aria-labelledby="fmstr-cmp-api-mcp-developers-heading">
            <div class="fmstr-cmp-api-mcp-developers__inner">
              <header class="fmstr-cmp-api-mcp-developers__header">
                <span class="fmstr-cmp-api-mcp-developers__eyebrow">Para desarrolladores y agentes de IA</span>
                <h2 id="fmstr-cmp-api-mcp-developers-heading" class="fmstr-cmp-api-mcp-developers__heading">
                  Los datos de tu quiz, listos para la IA que ya usas
                </h2>
                <p class="fmstr-cmp-api-mcp-developers__sub">
                  Conecta Claude, ChatGPT o cualquier agente de IA directamente a tus envíos. O usa la API REST y toma
                  lo que necesites.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp-developers__grid">
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge">Conecta cualquier agente de IA</span>
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">
                    Servidor MCP para Claude, ChatGPT y cualquier modelo compatible con MCP
                  </h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Agentes propios</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Formester incluye un servidor MCP que cualquier modelo compatible puede leer con una sola conexión.
                    Haz preguntas en lenguaje normal: “Muéstrame a quienes sacaron menos de 60% en el quiz de
                    incorporación de esta semana”, “¿Qué pregunta fallaron más los estudiantes?”, “Resume los
                    comentarios de los envíos de capacitación de ayer”. Sin exportar CSV, sin copiar y pegar, sin código
                    intermedio.
                  </p>
                  <a
                    class="fmstr-cmp-api-mcp-developers__cta"
                    href="https://docs.formester.com/formester-mcp-server.html"
                  >
                    Guía del servidor MCP (en inglés)
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge fmstr-cmp-api-mcp-developers__badge--alt"
                    >API REST v2</span
                  >
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">O desarrolla directamente sobre la API REST</h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Token de autoservicio</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Acceso por organización</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Plan Business o superior</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Acceso a nivel de organización, token en dos clics en app.formester.com/api y lectura completa de
                    formularios y envíos. La v1 sigue disponible para integraciones antiguas por formulario, pero los
                    proyectos nuevos deberían empezar con la v2.
                  </p>
                  <a class="fmstr-cmp-api-mcp-developers__cta" href="https://docs.formester.com/formester-api.html">
                    Documentación de la API (en inglés)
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
          <section class="fmstr-cmp-privacy-data-ownership" aria-labelledby="fmstr-cmp-privacy-data-ownership-heading">
            <div class="fmstr-cmp-privacy-data-ownership__container">
              <div class="fmstr-cmp-privacy-data-ownership__inner">
                <div class="fmstr-cmp-privacy-data-ownership__text">
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">Privacidad y propiedad de los datos</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Tu contenido no se usa para entrenar ninguna IA. Ni la tuya, ni la nuestra, ni la de terceros.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Cuando subes un PDF, pegas un prompt o generas un quiz, ese contenido se usa para generar tu quiz
                      y para nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del Cliente para
                      analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google Gemini
                      que usamos para las funciones de IA tiene el mismo límite.
                    </p>
                    <p>
                      Datos cifrados en tránsito y en reposo, alojados en Heroku y AWS, con copias de seguridad cifradas
                      automáticas que se conservan 90 días y eliminación completa a pedido. Cumplimos con el RGPD, el
                      RGPD del Reino Unido y la CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO 27001, y
                      preferimos decírtelo directamente en lugar de dar rodeos.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Qué dice el DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    “Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de
                    productos.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Sección 4.4 del Data Processing Agreement (DPA) de Formester, vigente desde enero de 2026. Traducido
                    del inglés.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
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

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Más herramientas de IA de Formester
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

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartPieLine from '@/components/icons/IconChartPieLine.vue'
import IconCheckCircleSolid from '@/components/icons/IconCheckCircleSolid.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconCursorClick from '@/components/icons/IconCursorClick.vue'
import IconDocSquare from '@/components/icons/IconDocSquare.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGridRounded from '@/components/icons/IconGridRounded.vue'
import IconHelpCircle from '@/components/icons/IconHelpCircle.vue'
import IconHome from '@/components/icons/IconHome.vue'
import IconIdCard from '@/components/icons/IconIdCard.vue'
import IconNodesTriangle from '@/components/icons/IconNodesTriangle.vue'
import IconPalette from '@/components/icons/IconPalette.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShield from '@/components/icons/IconShield.vue'
import IconSparkle from '@/components/icons/IconSparkle.vue'
import IconStarOutline from '@/components/icons/IconStarOutline.vue'
import IconTableGrid from '@/components/icons/IconTableGrid.vue'
import IconUserProfile from '@/components/icons/IconUserProfile.vue'
import IconZap from '@/components/icons/IconZap.vue'
import { USER_COUNT } from '@/constants/userCount.es'
import { personalMonthly } from '@/constants/plan.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/crear-quiz/'
const TITLE = 'Crear quiz con IA gratis | Formester'
const DESCRIPTION =
  'Crea un quiz con IA gratis: convierte un prompt o un PDF en un quiz con puntuación o de resultados en segundos. Para docentes, capacitadores, RR. HH. y marketing.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crea un quiz con IA: de un prompt o un PDF a', highlight: false, color: '#000000' },
  { text: 'un quiz con puntuación', highlight: true, color: '#000000' },
  { text: 'en 30 segundos', highlight: false, color: '#000000' },
]
const heroDescription =
  'Crea quizzes más rápido con IA. Solo escribe un tema y nuestro generador de quizzes con IA prepara las preguntas, las respuestas y la puntuación por ti.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Quiz de ciencias, 8.º grado',
    text: 'Crea un quiz sobre la fotosíntesis para 8.º grado con 10 preguntas de opción múltiple y puntuación.',
  },
  {
    label: 'Quiz de resultados',
    text: 'Crea un quiz de resultados de 5 preguntas, “¿qué plan va contigo?”, que pida el correo.',
  },
  {
    label: 'Quiz de cumplimiento',
    text: 'Crea un quiz sobre acoso laboral con 10 preguntas, 80% como nota mínima y certificado.',
  },
]
const heroFooterItems = [
  { text: 'Sin programar' },
  { text: `Más de ${USER_COUNT} usuarios` },
  { text: 'Sin tarjeta de crédito' },
]

const trustbadgesTitle = [
  {
    text: `Más de ${USER_COUNT} docentes, capacitadores y profesionales de RR. HH. y marketing confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'Qué lee Formester',
    meta: 'Material de partida',
    desc: 'Un prompt en texto simple, una lista de preguntas que ya tienes o un PDF con el material (hasta 100 MB en Free, 1 GB en Personal y 50 GB en Business). Escribe el tema y deja que la IA redacte, o sube el capítulo, la presentación o el artículo que quieres evaluar.',
    pills: ['Prompt', 'Lista de preguntas', 'PDF', 'Hasta 50 GB'],
  },
  {
    icon: IconCircleLines,
    name: 'Qué genera la IA',
    meta: 'Tipos de preguntas',
    desc: 'Opción múltiple, opción única, listas desplegables y verdadero o falso (como opción única con Verdadero y Falso como las dos opciones). Mezcla tipos de preguntas en un mismo quiz, dales distinto peso, agrega puntos negativos por respuestas incorrectas y activa la validación de respuestas para que cada error muestre al instante una pista o una explicación.',
    pills: [
      'Opción múltiple',
      'Opción única',
      'Lista desplegable',
      'Verdadero o falso',
      'Puntos negativos',
      'Validación de respuestas',
    ],
  },
  {
    icon: IconShareUp,
    name: 'Dónde vive tu quiz',
    meta: 'Compartir e insertar',
    desc: 'Enlace público, código QR y código para insertar, listos para usar. Envíalo por correo, publícalo en una página de producto, ponlo en un portal de capacitación o imprime el QR en un folleto.',
    pills: ['Enlace', 'Código QR', 'Insertar', 'Correo', 'Imprimir'],
  },
  {
    icon: IconChartLine,
    name: 'Qué recibes',
    meta: 'Puntuación y analítica',
    desc: 'Puntuación por quiz, desglose por pregunta, tiempo dedicado, tasa de finalización, recuperación de envíos parciales y abandono por pregunta. Envía los resultados a HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion o cualquiera de las más de 1.000 apps con las que se conecta Formester, o activa un webhook con cada envío.',
    pills: [
      'Puntuación automática',
      'Aprobado / no aprobado',
      'Según el resultado',
      'Envíos parciales',
      'Webhook',
      'Más de 1.000 integraciones',
    ],
  },
]

const buildSteps = [
  {
    title: 'Trae tu contenido',
    desc: 'Pega un prompt como “Álgebra básica para 9.º grado, 10 preguntas de opción múltiple” o sube un PDF del capítulo, la presentación de capacitación o el artículo que quieres evaluar. Formester lo lee y extrae los datos que vale la pena preguntar.',
  },
  {
    title: 'Elige el formato',
    desc: 'Decide cuántas preguntas quieres y de qué tipo (opción múltiple, opción única, lista desplegable, con imágenes o con video). Con puntuación o de resultados, con o sin límite de tiempo, con o sin validación de respuestas.',
  },
  {
    title: 'Revisa y edita',
    desc: 'El borrador llega al editor de quizzes. Cambia la redacción, corrige una respuesta, agrega una pregunta que la IA pasó por alto, ajusta los puntos y define la nota mínima. Nada se publica hasta que tú lo digas.',
  },
  {
    title: 'Comparte y da seguimiento',
    desc: 'Publica un enlace, genera un QR o inserta el quiz en tu sitio. Cada envío llega al panel con la puntuación, el tiempo, la tasa de finalización y la recuperación de envíos parciales. Envía los resultados a HubSpot, Salesforce, Google Sheets, Slack o cualquiera de las más de 1.000 apps con las que se conecta Formester.',
  },
]

const whyCards = [
  {
    icon: IconSparkle,
    color: 'purple',
    title: 'Crea quizzes atractivos más rápido',
    desc: 'Diseña con IA quizzes divertidos e interactivos que mantengan el interés de tus usuarios, ya sea para aprender o para entretenerse.',
  },
  {
    icon: IconNodesTriangle,
    color: 'orange',
    title: 'Rápido y fácil de configurar',
    desc: 'Con nuestro creador de quizzes de resultados con IA puedes crear quizzes rápidamente, incluso sin experiencia previa.',
  },
  {
    icon: IconChartPieLine,
    color: 'blue',
    title: 'Puntúa a tu manera',
    desc: 'Quizzes con puntuación y nota mínima, quizzes de resultados que llevan a cada persona a un resultado según sus respuestas, o una mezcla de ambos. Puntos ponderados por pregunta, puntos negativos por errores, temporizadores y validación de respuestas que muestra al instante una pista o explicación cuando alguien se equivoca. Todo incluido.',
  },
  {
    icon: IconIdCard,
    color: 'pink',
    title: 'Resultados totalmente personalizables',
    desc: 'Adapta los resultados del quiz a las respuestas de cada persona, para que cada quiz sea único y relevante.',
  },
  {
    icon: IconCheckCircleSolid,
    color: 'violet',
    size: 24,
    title: 'Edita cada pregunta antes de publicar',
    desc: 'La IA escribe el primer borrador, no el final. Reordena preguntas, reescribe opciones, cambia la respuesta correcta o borra las que no encajan. Tu quiz, con tus palabras.',
  },
  {
    icon: IconRocket,
    color: 'magenta',
    title: 'Resultados y retroalimentación al instante',
    desc: 'Tus participantes reciben resultados inmediatos. Conocen su puntuación o su resultado justo después de terminar el quiz.',
  },
  {
    icon: IconGridRounded,
    color: 'green',
    title: 'Comparte con un enlace, un código QR o insértalo',
    desc: 'Cada quiz viene con un enlace público y un código QR, y se inserta en cualquier sitio con un código de dos líneas. Ponlo en un correo, un módulo de capacitación, un mensaje de Slack o una página de producto. En todos los casos, las respuestas llegan al mismo panel.',
  },
  {
    icon: IconCursorClick,
    color: 'rose',
    title: 'Sirve para muchos casos',
    desc: 'Usa quizzes para educación, opiniones de clientes o capacitación de equipos, y aprovéchalos en distintas áreas.',
  },
]

const personasTitle = [
  { text: 'Quién usa el', highlight: false },
  { text: 'creador de quizzes con IA', highlight: true },
]
const personas = [
  {
    tag: 'Docentes',
    tagColor: 'violet',
    title: '',
    body: 'Sube el PDF de un capítulo o pega el esquema de tu clase, y Formester redacta un quiz con calificación que corresponde a lo que realmente enseñaste. Califícalo automáticamente, activa la validación para que cada error traiga una pista o una explicación, y detecta en el panel a quien se está quedando atrás en la semana cuatro, no en la catorce.',
  },
  {
    tag: 'Marketing',
    tagColor: 'blue',
    title: '',
    body: 'Quizzes para captar leads que puntúan a cada visitante, le muestran una página con su resultado y envían el lead calificado a HubSpot, Salesforce o Mailchimp con las integraciones que incluye Formester. Aplica tu kit de marca, prueba distintas versiones del texto de la página de resultados y mira en la analítica en qué pregunta abandonan.',
  },
  {
    tag: 'Recursos humanos',
    tagColor: 'green',
    title: '',
    body: 'Comprobaciones de conocimientos en la incorporación, repasos anuales de cumplimiento y pruebas de comprensión de políticas que demuestran que las personas leyeron lo que enviaste. Formester registra los intentos, el tiempo y las notas de aprobación de cada persona, y con la lógica condicional una pregunta fallada la lleva de vuelta a la política correcta antes de repetir el quiz.',
  },
  {
    tag: 'Coaches y capacitadores',
    tagColor: 'amber',
    title: '',
    body: 'Diagnósticos antes de la llamada, quizzes de personalidad para conocer a cada cliente al inicio y revisiones de avance. La lógica de resultados lleva a cada cliente a una página propia con su imagen, su texto y su siguiente paso, y las respuestas se sincronizan con tu CRM para que llegues a cada sesión sabiendo qué respondió.',
  },
  {
    tag: 'Creadores de cursos',
    tagColor: 'rose',
    title: '',
    body: 'Genera un quiz de diagnóstico con un prompt que nombre el tema del curso, una comprobación por módulo con el PDF de cada capítulo y un quiz final con todo el temario. Combina puntuación y resultados para que el mismo quiz evalúe los conocimientos y lleve a cada estudiante al siguiente módulo según lo que falló.',
  },
]

const templates = [
  { icon: IconTableGrid, name: 'Todas las plantillas de quiz (más de 50)', path: '/templates/categories/quizzes/' },
  {
    icon: IconUserProfile,
    name: 'Quiz de capacitación de empleados',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconHelpCircle,
    name: 'Quiz de cultura general de opción múltiple',
    path: '/templates/general-knowledge-mcq-quiz-27608/',
  },
  {
    icon: IconHome,
    name: 'Quiz inmobiliario para captar leads',
    path: '/templates/real-estate-lead-magnet-quiz-46232/',
  },
  { icon: IconDollar, name: 'Quiz de bienestar financiero', path: '/templates/financial-wellness-quiz-46204/' },
  { icon: IconPalette, name: 'Quiz de estilo de liderazgo', path: '/templates/leadership-style-quiz/' },
  { icon: IconStarOutline, name: 'Quiz de vocabulario', path: '/templates/vocabulary-quiz-27609/' },
  { icon: IconDocSquare, name: 'Quiz de recomendación de empleo', path: '/templates/job-recommendation-quiz-46211/' },
]

const comparisonRows = [
  {
    label: 'Tiempo hasta la primera pregunta',
    ai: 'Menos de 20 segundos con un prompt o un PDF',
    manual: 'De 15 a 45 minutos para escribir 10 preguntas desde cero',
  },
  {
    label: 'Redacción de preguntas',
    ai: 'La IA redacta, tú editas',
    manual: 'Escribes cada palabra',
  },
  {
    label: 'Lógica de calificación',
    ai: 'Puntuación automática, nota mínima, recorridos por resultado, puntos ponderados, temporizadores',
    manual: 'Puntuación automática, normalmente con plantillas',
  },
  {
    label: 'Generar a partir de un PDF',
    ai: 'Sí. Sube el capítulo o la presentación.',
    manual: 'No. Lees el material y luego escribes.',
  },
  {
    label: 'Control de edición',
    ai: 'Cada pregunta se puede editar antes de publicar',
    manual: 'Cada pregunta se puede editar',
  },
  {
    label: 'Validación de respuestas (retroalimentación o pistas al instante)',
    ai: 'Incluida',
    manual: 'Suele configurarse aparte',
  },
  {
    label: 'Ideal para',
    ai: 'Primeros borradores, evaluar mucho contenido, capacitación a gran escala',
    manual: 'Quizzes pequeños a medida donde cada palabra cuenta',
  },
  {
    label: 'Punto débil, con honestidad',
    ai: 'Entre el 5 y el 10% de las preguntas generadas necesita otra redacción',
    manual: 'Lento cuando tienes mucho material',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [
  { text: 'Lo que más gusta de nuestros quizzes a docentes, capacitadores y equipos de marketing', highlight: false },
]
const extras = [
  {
    id: 1,
    title: 'Limita las respuestas',
    description_markdown: `Define un número máximo de envíos, una fecha de cierre o una nota mínima que, al alcanzarse, oculta el quiz. Útil para exámenes con tiempo, captar a las primeras 100 personas o capacitaciones que deben terminar un día concreto. [Más sobre los límites del formulario →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage(
      'Component_937_1232837894.png',
      'Configuración de los límites del formulario en Formester',
      1364,
      1042,
    ),
  },
  {
    id: 2,
    title: 'Código QR en cada quiz',
    description_markdown: `Cada quiz publicado incluye un código QR. Imprímelo en un folleto, ponlo en una diapositiva o en el pie de un correo. El QR lleva al mismo quiz que el enlace para compartir. Más sobre el [generador de códigos QR →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'Generador de códigos QR de Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Traduce el quiz automáticamente',
    description_markdown: `Genera un quiz en inglés y publica versiones en otros idiomas con la traducción con IA, sin rehacer la lógica. Las puntuaciones, los resultados y la analítica de todos los idiomas se juntan, así analizas un solo quiz y no varios. Más sobre las [traducciones a varios idiomas →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Captura de la función de traducción a varios idiomas de Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Quizzes sin conexión que se sincronizan después',
    description_markdown: `Instala la app de Formester en una laptop, una tableta o un celular y el quiz funciona sin conexión. Las respuestas se guardan en el dispositivo y, en cuanto vuelve la conexión, cada envío se sincroniza con el panel automáticamente. Útil para trabajo de campo, eventos presenciales o salas con mal wifi. Más sobre los [formularios sin conexión →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Ilustración de quizzes sin conexión', 311, 250),
  },
]

const testimonialsHeading = [{ text: 'Testimonios', highlight: false }]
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

const cta = {
  title: [{ text: 'Genera tu primer quiz. Gratis y sin tarjeta de crédito.' }],
  description: 'O prueba primero el generador de arriba, sin registrarte.',
  // Without a link the button opens the Spanish sign-up.
  buttons: [{ text: 'Empezar a generar gratis' }],
}

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'Generador de formularios con IA',
    desc: 'Genera cualquier formulario con un prompt, un PDF o una lista de preguntas.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconChartLine,
    name: 'Generador de encuestas con IA',
    desc: 'NPS, CSAT y compromiso de empleados, con una descripción de una línea.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formularios multilingües con IA',
    desc: 'Escribe una vez y publica automáticamente en más de 180 idiomas.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    name: 'Automatización de flujos de trabajo',
    desc: 'Activa lógica, recorridos y notificaciones a partir de las respuestas.',
    path: '/features/workflows/',
  },
]

const faqTitle = [{ text: 'Preguntas frecuentes sobre el generador de quizzes con IA', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: '¿Crear un quiz con IA es realmente gratis?',
    body: 'Sí. Generar y crear quizzes con IA está en todos los planes, incluido Free, que cuesta US$0 al mes. Free incluye formularios y respuestas ilimitados, todos los tipos de campo, puntuación automática, análisis de abandono y cobro de pagos. Los quizzes del plan Free muestran la marca de Formester (se quita en Personal por US$13 al mes). El acceso a la API empieza en el plan Business. Tienes el detalle completo en la página de precios.',
  },
  {
    header: '¿Qué es un quiz de resultados?',
    body: 'Un quiz de resultados da un resultado personalizado según las respuestas. Así cada persona recibe recomendaciones o conclusiones a su medida, y no solo una puntuación.',
  },
  {
    header: '¿Qué es un quiz con puntuación?',
    body: 'Un quiz con puntuación asigna puntos a las respuestas y muestra el total al final. Sirve para exámenes, evaluaciones y comprobaciones de conocimientos.',
  },
  {
    header: '¿Cómo genera Formester las preguntas a partir de mi contenido?',
    body: 'Pega un prompt que nombre el tema (“Álgebra básica para 9.º grado, 10 preguntas”) o sube un PDF del capítulo, la presentación o el artículo que quieres evaluar. Formester lee el material, extrae los datos que vale la pena preguntar y redacta preguntas con opciones, la respuesta correcta y explicaciones opcionales. Después revisas, editas y publicas. Nada se publica sin tu aprobación.',
  },
  {
    header: '¿Puedo personalizar los resultados y la puntuación?',
    body: 'Sí. Puedes definir reglas de puntuación, ajustar los puntos y personalizar los resultados según las respuestas para lograr tu objetivo.',
  },
  {
    header: '¿Puedo editar los quizzes generados con IA?',
    body: 'Sí. Puedes cambiar las preguntas, las respuestas, la puntuación, el diseño y la lógica cuando quieras, antes o después de publicar.',
  },
  {
    header: '¿Qué tipos de quiz puedo crear?',
    body: 'Puedes crear quizzes con puntuación, de resultados, de personalidad, evaluaciones y quizzes de opinión para cualquier uso.',
  },
  {
    header: '¿Cómo comparto o inserto el quiz?',
    body: 'Cada quiz incluye tres opciones: un enlace público que puedes enviar a donde quieras, un código QR para folletos o sesiones presenciales, y un código para insertarlo en cualquier página web. Las respuestas llegan al mismo panel sin importar el canal.',
  },
  {
    header: '¿Mis quizzes funcionan en dispositivos móviles?',
    body: 'Sí. Todos los quizzes se adaptan al celular y funcionan sin problemas en computadora, tableta y celular.',
  },
  {
    header: '¿Qué le puedo dar al generador de quizzes con IA?',
    body: 'Un prompt corto, una lista de preguntas que ya tienes o un PDF con el material. Escribe el tema y deja que la IA redacte las preguntas, pega tu propia lista para que les dé formato y puntuación, o sube el documento en el que se debe basar el quiz.',
  },
  {
    header: '¿Qué tipos de preguntas genera la IA?',
    body: 'Opción múltiple, opción única, listas desplegables, preguntas con imágenes y preguntas con video. Un mismo quiz puede mezclar cualquiera de ellas. Cada pregunta puede tener su propio valor en puntos, una explicación de la respuesta correcta que aparece con la validación de respuestas y un lugar en una sección con o sin límite de tiempo.',
  },
  {
    header: '¿Puedo editar cada pregunta que genera la IA?',
    body: 'Sí. Cada pregunta llega al editor con el pasaje original al lado. Cambia la redacción, corrige la respuesta, agrega distractores, borra la pregunta o agrega una que la IA pasó por alto. La revisión es el paso normal, no tienes que buscarla.',
  },
  {
    header: '¿Quiz con puntuación o quiz de resultados? ¿Cuál me conviene?',
    body: 'Usa un quiz con puntuación cuando importa qué está bien y qué está mal: comprobaciones de capacitación, certificaciones de empleados, exámenes de clase. Usa un quiz de resultados cuando quieres llevar a cada persona a un resultado según sus respuestas: captación de leads, tests de personalidad, recomendadores de productos. En Formester puedes combinar ambos en un mismo quiz. Así, un quiz de marketing puede puntuar el lead y mostrarle la oferta adecuada al mismo tiempo.',
  },
  {
    header: '¿Qué tan flexible es la puntuación del quiz?',
    body: 'Puntos por pregunta, categorías ponderadas, nota mínima, temporizadores y lógica condicional según la puntuación o respuestas concretas. Con los recorridos por resultado puedes asociar cualquier combinación de respuestas a una página de resultado propia, con su texto, su imagen y su botón. La validación de respuestas puede mostrar al instante una pista o explicación cuando alguien elige la respuesta incorrecta.',
  },
  {
    header: '¿Se puede responder el quiz desde el celular?',
    body: 'Sí. Cada quiz se adapta a la pantalla, así que se puede terminar en celular, tableta o computadora. El modo sin conexión guarda las respuestas cuando el wifi falla y las sincroniza cuando el dispositivo se vuelve a conectar.',
  },
  {
    header: '¿Qué tan precisas son las preguntas generadas con IA?',
    body: 'Un estudio publicado (BMC Medical Education, 2025) muestra que las preguntas de opción múltiple generadas con IA alcanzan un buen nivel de discriminación cerca del 38% de las veces en el primer borrador, y que alrededor del 6% contiene un error de hecho. Por eso Formester basa cada pregunta en el contenido que subiste, muestra el pasaje original junto a la pregunta durante la revisión y no publica nada hasta que haces clic en publicar.',
  },
  {
    header: '¿Usan el contenido que subo para entrenar la IA?',
    body: 'No. Según la sección 4.4 de nuestro Data Processing Agreement (DPA), Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google Gemini que usamos para las funciones de IA tiene el mismo límite. Los PDF que subes, tus prompts y las respuestas de tus quizzes se quedan en tu cuenta, cifrados en tránsito y en reposo, y puedes pedir que se eliminen por completo. Consulta el DPA y el resumen de seguridad.',
  },
  {
    header: '¿Puedo conectar mi quiz con Claude o ChatGPT para consultar las respuestas?',
    body: 'Sí. Formester incluye un servidor MCP (Model Context Protocol) que cualquier agente de IA compatible, como Claude, ChatGPT o un agente propio, puede leer con una sola conexión. Haz preguntas en lenguaje normal como “¿Qué estudiantes sacaron menos de 60% esta semana?” o “Muéstrame a quienes fallaron la pregunta 4”, directamente desde tu asistente de IA. También hay una API REST pública (v2) con un token de autoservicio en app.formester.com/api para integraciones directas. Consulta la documentación de la API y la guía del servidor MCP.',
  },
]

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
      description:
        'Convierte cualquier prompt o PDF en un quiz con puntuación, de resultados o de personalidad en 30 segundos. Edita cada pregunta que redacta la IA, comparte el quiz con un enlace, un código QR o insertado en tu sitio, y sigue los resultados en un solo panel.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/es/precios/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plan is billed monthly.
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
