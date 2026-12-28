<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Generar mi encuesta"
      placeholder="Encuesta trimestral de compromiso para un equipo de ventas de 40 personas. 8 preguntas, mezcla de escala de Likert y preguntas abiertas"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">Míralo en acción</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Ejemplos de encuestas para empezar
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  Un generador de encuestas con IA escribe las preguntas a partir de una descripción corta. Así puede
                  quedar una encuesta si empiezas con un prompt, un PDF o una plantilla.
                </p>
              </header>
              <div class="fmstr-cmp-survey-previews__grid">
                <div v-for="card in previewCards" :key="card.name" class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ card.cat }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ card.name }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ card.sourceLabel }}:</b> {{ card.source }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Sirve para:</b> {{ card.output }}</p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ card.questions.length }} preguntas</span><span>{{ card.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">P{{ i + 1 }} · {{ q.type }}</div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ q.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ card.foot }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Crear mi propia encuesta →</a>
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
          <section class="fmstr-cmp-attributes" aria-labelledby="fmstr-cmp-attributes-title">
            <div class="fmstr-cmp-attributes__container">
              <header class="fmstr-cmp-attributes__header">
                <span class="fmstr-cmp-attributes__eyebrow">Qué acepta</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  Qué puedes darle a la IA y qué recibes
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Empieza con un prompt, un archivo o tus propias preguntas y recibe una encuesta que puedes editar y
                  compartir.
                </p>
              </header>
              <div class="fmstr-cmp-attributes__rows">
                <div v-for="row in attributeRows" :key="row.label" class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><component :is="row.icon" :size="20"
                    /></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>{{ row.label }}</strong
                      ><span>{{ row.sub }}</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>{{ row.text }}</p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span v-for="chip in row.chips" :key="chip" class="fmstr-cmp-attributes__chip">{{ chip }}</span>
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
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Calidad de las preguntas</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Revisa las preguntas antes de enviarlas
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      La forma de redactar una pregunta puede cambiar la respuesta. La IA puede escribir una pregunta
                      sesgada igual que una persona, así que lee el borrador una vez antes de compartirlo.
                    </p>
                    <p>
                      Cada borrador se abre primero en el editor. Puedes cambiar la redacción o la escala de una
                      pregunta, quitarla o moverla. También puedes decirle a la IA qué cambiar.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">En qué fijarte</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Redacción que sesga las respuestas</h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li v-for="pattern in biasPatterns" :key="pattern.name" class="fmstr-cmp-asg-quality-control__item">
                      <IconCheck class="fmstr-cmp-asg-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>{{ pattern.name }}</strong
                        >{{ pattern.text }}</span
                      >
                    </li>
                  </ul>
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <header class="fmstr-cmp-comparison-table__header">
                <span class="fmstr-cmp-comparison-table__eyebrow">Frente a frente</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Generador de encuestas con IA o creador de encuestas tradicional
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Con los dos terminas con una encuesta. La diferencia es cuánto escribes tú.
                </p>
              </header>
              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Qué necesitas</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">
                          Generador de encuestas con IA de Formester
                        </th>
                        <th scope="col">Creador de encuestas tradicional</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in comparisonRows" :key="row.label">
                        <td class="fmstr-cmp-comparison-table__row-label">{{ row.label }}</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">{{ row.ai }}</td>
                        <td>{{ row.manual }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p class="fmstr-cmp-comparison-table__caption">Tú decides qué preguntar. La IA te ayuda a redactarlo.</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="El proceso es el mismo con un prompt, un PDF o una plantilla."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">Por qué nuestro generador</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  ¿Por qué usar IA para crear encuestas?
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Te ayuda cuando sabes qué quieres averiguar, pero no cómo preguntarlo.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">No empiezas con una hoja en blanco</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Decidir qué preguntar primero suele ser lo más lento. Describe tu idea, recibe un borrador y cambia
                    lo que no encaje.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Conoce los tipos de encuesta más comunes</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Pide por su nombre una encuesta CSAT, NPS, eNPS o de pulso. Por ejemplo, una encuesta NPS con una
                    pregunta de seguimiento sobre la calificación.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Tú tienes la última palabra</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Nada se comparte hasta que lo publicas. Lee el borrador, corrige la redacción que no te guste y
                    quita las preguntas que no necesites.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">Quién usa Formester</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">
                  Encuestas para cada equipo
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Esto es lo que puede preguntar cada equipo, con una plantilla para empezar. Las plantillas están en
                  inglés.
                </p>
              </header>
              <div class="fmstr-cmp-persona-grid__grid">
                <article v-for="persona in personas" :key="persona.title" class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><component :is="persona.icon" :size="20"
                  /></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">{{ persona.title }}</h3>
                  <p class="fmstr-cmp-persona-grid__body">{{ persona.body }}</p>
                  <a class="fmstr-cmp-persona-grid__link" :href="lp(persona.path)">{{ persona.link }} →</a>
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <header class="fmstr-cmp-templates-grid__header">
                <span class="fmstr-cmp-templates-grid__eyebrow">Plantillas</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Empieza con una plantilla de encuesta gratis
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Elige una, cambia las preguntas y compártela. Las plantillas están en inglés.
                </p>
              </header>
              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  :href="lp(template.path)"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><component :is="template.icon" :size="20"
                  /></span>
                  <span class="fmstr-cmp-templates-grid__name">{{ template.name }}</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>
              <div class="fmstr-cmp-templates-grid__footer">
                <a :href="lp('/templates/categories/survey-forms/')">Ver todas las plantillas de encuestas →</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-trust" aria-labelledby="fmstr-cmp-privacy-data-trust-heading">
            <div class="fmstr-cmp-privacy-data-trust__container">
              <div class="fmstr-cmp-privacy-data-trust__inner">
                <div class="fmstr-cmp-privacy-data-trust__text">
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Privacidad y datos</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Los datos de tus encuestas son tuyos. No entrenamos IA con ellos.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      No usamos los datos de tus encuestas para entrenamiento, publicidad, analítica ni marketing. Está
                      escrito en nuestro Data Processing Agreement (DPA). Las solicitudes de IA pasan por OpenRouter,
                      que aparece en la lista de subencargados del mismo acuerdo.
                    </p>
                    <p>
                      Tus datos están cifrados en reposo y viajan por TLS, y Stripe se encarga de los datos de pago.
                      Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Todavía no tenemos las certificaciones
                      SOC 2 ni ISO 27001, y así lo dice nuestra página de seguridad. Para trabajos que requieren HIPAA,
                      firmamos un BAA. <a :href="lp('/enterprise/')">Habla con nosotros sobre HIPAA</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">De nuestro DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    “Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de
                    productos.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Formester Data Processing Agreement (DPA). Traducido del inglés.
                  </p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">Pensado para trabajar con IA</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  Las respuestas de tus encuestas, listas para la IA que ya usas
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Conecta tus encuestas con otras herramientas de IA mediante nuestro servidor MCP, o con tus propios
                  sistemas mediante la API REST.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Conecta Formester con Claude, ChatGPT o cualquier modelo compatible con MCP
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Agentes propios</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Conecta Formester con cualquier modelo compatible con MCP y deja que lea tus respuestas
                    directamente. Pregúntale a Claude “¿qué dijeron los detractores el trimestre pasado?”, o pídele una
                    lista de los clientes que dieron una calificación baja.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Leer la documentación de MCP (en inglés) →</a
                  >
                </article>
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">O desarrolla directamente sobre la API REST</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Token de autoservicio</span>
                    <span class="fmstr-cmp-api-mcp__chip">Acceso por organización</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Lleva las respuestas a tu almacén de datos, envía desde tu CRM enlaces a encuestas prellenadas o
                    crea tu propio proceso de analítica. Puedes crear tu propio token de la API.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Leer la documentación de la API (en inglés) →</a
                  >
                </article>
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
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">Más de Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  Más herramientas de IA de Formester
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">
                  Usa la IA también para crear formularios, quizzes, traducciones y lógica.
                </p>
              </header>
              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in moreTools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><component :is="tool.icon" :size="24"
                  /></span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-cross-sell__link">Ver más →</span>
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
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconCardSplit from '@/components/icons/IconCardSplit.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartTrend from '@/components/icons/IconChartTrend.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconDocList from '@/components/icons/IconDocList.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGradCap from '@/components/icons/IconGradCap.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconLock from '@/components/icons/IconLock.vue'
import IconMessageTail from '@/components/icons/IconMessageTail.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconSmile from '@/components/icons/IconSmile.vue'
import IconStar from '@/components/icons/IconStar.vue'
import IconUser from '@/components/icons/IconUser.vue'
import { USER_COUNT } from '@/constants/userCount.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/encuestas-con-ia/'
const TITLE = 'Creador de encuestas con IA gratis | Formester'
const DESCRIPTION =
  'Crea encuestas con IA gratis: pega un prompt o sube un PDF y recibe las preguntas. Compártelas con un enlace, un código QR o insertadas en tu sitio.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Creador de encuestas con IA:', highlight: false, color: '#000000' },
  { text: 'redacta tus preguntas', highlight: true, color: '#000000' },
  { text: 'a partir de un prompt o un PDF', highlight: false, color: '#000000' },
]
const heroDescription =
  'Crea encuestas con IA: describe lo que quieres saber o sube un PDF o una imagen. El generador de encuestas con IA de Formester escribe las preguntas, las opciones de respuesta y las escalas de calificación. Tú editas el borrador y lo compartes.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Encuesta CSAT',
    text: 'Crea una encuesta CSAT de 6 preguntas para clientes de un SaaS, con NPS y una pregunta abierta.',
  },
  {
    label: 'Compromiso del equipo',
    text: 'Crea una encuesta trimestral de compromiso para un equipo de ventas de 40 personas, con 8 preguntas de escala de Likert.',
  },
  {
    label: 'Reconocimiento de marca',
    text: 'Crea una encuesta de reconocimiento de marca para compradores de la generación Z, con 7 preguntas, entre ellas una de recuerdo espontáneo.',
  },
]
const heroFooterItems = [
  { text: 'Formularios ilimitados' },
  { text: 'Sin tarjeta de crédito' },
  { text: `Más de ${USER_COUNT} usuarios confían en nosotros` },
  { text: 'Gratis para siempre' },
  { text: 'Respuestas ilimitadas' },
  { text: 'Más de 650 plantillas gratis' },
  { text: 'Más de 1.000 integraciones' },
]

const trustbadgesTitle = [
  {
    text: `Más de ${USER_COUNT} usuarios de todo el mundo confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'Desde un prompt',
    name: 'Encuesta trimestral de satisfacción del cliente',
    sourceLabel: 'Prompt',
    source:
      '“Encuesta trimestral de satisfacción del cliente para un equipo de SaaS. Mezcla de escala de Likert y preguntas abiertas. 8 preguntas.”',
    output: 'saber por qué un cliente dio una calificación baja',
    duration: '~3 min',
    foot: 'Desplázate para ver las 8 preguntas.',
    questions: [
      {
        type: 'Likert 1 a 5',
        text: 'En una escala del 1 al 5, ¿cómo fue tu experiencia más reciente con nosotros?',
      },
      { type: 'Abierta', text: '¿Qué fue lo mejor de esa experiencia?' },
      { type: 'Abierta', text: '¿Hubo algo que no cumplió tus expectativas? ¿Qué fue?' },
      { type: 'Opción múltiple', text: '¿Qué función usaste más este mes?' },
      {
        type: 'NPS 0 a 10',
        text: '¿Qué tan probable es que nos recomiendes a un colega?',
      },
      {
        type: 'Seguimiento',
        text: '¿Qué habría hecho que hoy fuera un 10/10? (en el editor, agrega una regla para mostrarla solo si la P1 es 3 o menos)',
      },
      { type: 'Sí / No', text: '¿Nuestro equipo respondió con suficiente rapidez?' },
      { type: 'Opcional', text: '¿Hay algo más que quieras contarnos?' },
    ],
  },
  {
    cat: 'Desde un PDF',
    name: 'Compromiso trimestral, área de ventas',
    sourceLabel: 'Fuente',
    source: 'Resumen de OKR del segundo trimestre (PDF, 4 páginas)',
    output: 'ver cómo se siente el equipo cada trimestre',
    duration: '~5 min',
    foot: 'Desplázate para ver las 12 preguntas.',
    questions: [
      {
        type: 'eNPS 0 a 10',
        text: 'En una escala del 0 al 10, ¿qué tan probable es que nos recomiendes como lugar para trabajar?',
      },
      { type: 'Abierta', text: '¿Qué es lo que más ha complicado tu trabajo este trimestre sin que debiera ser así?' },
      {
        type: 'Opción múltiple',
        text: '¿Cuál de los OKR crees que tu equipo tiene más probabilidades de cumplir?',
      },
      { type: 'Likert', text: 'Tengo los recursos que necesito para hacer bien mi trabajo.' },
      {
        type: 'Likert',
        text: 'Mi jefe o jefa me da la retroalimentación que necesito para crecer.',
      },
      {
        type: 'Abierta',
        text: 'Si pudieras cambiar una cosa de cómo manejamos las ventas, ¿cuál sería?',
      },
      { type: 'Opción múltiple', text: '¿Con qué frecuencia trabajas con otros equipos?' },
      {
        type: 'Likert',
        text: 'Entiendo cómo mi trabajo contribuye a las prioridades de la empresa.',
      },
      { type: 'Likert', text: 'En mi área, las decisiones se toman con transparencia.' },
      { type: 'Likert', text: 'Me siento en confianza para plantear inquietudes a la dirección.' },
      { type: 'Selección múltiple', text: '¿Cuáles de estos beneficios valoras más?' },
      { type: 'Opcional', text: '¿Hay algo más que debamos saber?' },
    ],
  },
  {
    cat: 'Desde una plantilla',
    name: 'Validación de una función nueva, grupo beta',
    sourceLabel: 'Plantilla',
    source: 'Opiniones de clientes (biblioteca de Formester)',
    output: 'decidir qué corregir antes del lanzamiento completo',
    duration: '~4 min',
    foot: 'Desplázate para ver las 10 preguntas.',
    questions: [
      {
        type: 'Opción múltiple',
        text: '¿Con qué frecuencia usaste la función nueva en los últimos 14 días?',
      },
      { type: 'Abierta', text: '¿Qué tarea esperabas que esta función resolviera por ti?' },
      {
        type: 'Abierta',
        text: 'Si quitáramos esta función mañana, ¿qué harías en su lugar?',
      },
      { type: 'Likert 1 a 5', text: '¿Qué tan satisfecho o satisfecha estás hoy con la función?' },
      {
        type: 'Seguimiento',
        text: '¿Qué parte te resultó incómoda? (en el editor, agrega una regla para mostrarla solo si la P4 es 3 o menos)',
      },
      { type: 'Selección múltiple', text: '¿En qué flujos de trabajo la usaste?' },
      { type: 'Abierta', text: '¿Qué haría que la usaras todos los días?' },
      {
        type: 'NPS',
        text: '¿Qué tan probable es que le cuentes a un colega sobre esta función?',
      },
      { type: 'Sí / No', text: '¿Pagarías más por una versión avanzada?' },
      { type: 'Opcional', text: '¿Hay algo más que debamos corregir?' },
    ],
  },
]

const attributeRows = [
  {
    icon: IconFileFold,
    label: 'Material de partida',
    sub: 'Qué acepta la IA',
    text: 'Escribe un prompt, pega preguntas que ya tienes o sube un PDF o una imagen. La IA lee el archivo y escribe las preguntas de la encuesta a partir de él.',
    chips: ['Prompt', 'Pegar preguntas', 'Subir PDF', 'Subir imagen'],
  },
  {
    icon: IconCircleLines,
    label: 'Tipos de preguntas',
    sub: 'Qué genera la IA',
    text: 'Opción única, opción múltiple, lista desplegable, escalas de calificación, estrellas, clasificación, matriz, fechas y preguntas abiertas. Si quieres un tipo en particular, pídelo en el prompt.',
    chips: [
      'Opción múltiple',
      'Opción única',
      'Lista desplegable',
      'Clasificación',
      'Matriz',
      'Preguntas abiertas',
      'Escala de calificación',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Compartir',
    sub: 'Dónde puedes compartirla',
    text: 'Enlace público, código QR (PNG, JPEG o SVG, con color personalizable) o insertada con seis diseños. Funciona en Webflow, WordPress, Wix, Shopify, Canva y cualquier HTML propio.',
    chips: [
      'Enlace',
      'Código QR',
      'Estándar',
      'Ventana emergente',
      'Barra lateral',
      'Pestaña lateral',
      'Popover',
      'Pantalla completa',
    ],
  },
  {
    icon: IconChartLine,
    label: 'Integraciones',
    sub: 'A dónde van los datos',
    text: 'Conecta HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly y n8n, y más de 1.000 apps más con Zapier. Envía cada respuesta a tu CRM o usa webhooks para pasarla a tus propios sistemas.',
    chips: [
      'HubSpot',
      'Google Sheets',
      'Slack',
      'Stripe',
      'PayPal',
      'Calendly',
      'n8n',
      'Webhooks',
      'Zapier (más de 1.000)',
    ],
  },
]

const biasPatterns = [
  { name: 'Preguntas sugestivas', text: ' que empujan a la persona hacia una respuesta concreta (“¿No crees que…?”).' },
  {
    name: 'Preguntas cargadas',
    text: ' que dan por hecho algo que la persona no ha confirmado (“¿Qué es lo que más te gusta de nuestra app?”).',
  },
  { name: 'Preguntas dobles', text: ' que preguntan dos cosas a la vez (“¿Fue rápido y fácil?”).' },
  {
    name: 'Términos absolutos',
    text: ' como “siempre”, “nunca” o “todos”, con los que casi nadie está totalmente de acuerdo.',
  },
  { name: 'Escalas desequilibradas', text: ' con más opciones buenas que malas (“bueno, muy bueno, excelente”).' },
]

const comparisonRows = [
  {
    label: 'Escribir las preguntas',
    ai: 'La IA las escribe a partir de tu prompt, PDF o imagen',
    manual: 'Escribes cada pregunta por tu cuenta',
  },
  {
    label: 'Tiempo hasta el primer borrador',
    ai: 'Por lo general, menos de un minuto',
    manual: 'Lo que tardes en escribirlo',
  },
  {
    label: 'Tipos de preguntas',
    ai: 'Se eligen según tu prompt y puedes cambiar cualquiera',
    manual: 'Eliges y configuras cada una',
  },
  {
    label: 'Lógica y recorridos',
    ai: 'Describes la regla en el editor y la IA la configura (desde el plan Personal)',
    manual: 'Se crea a mano, regla por regla',
  },
  {
    label: 'Adaptarla a tu marca',
    ai: 'Agrega tu sitio web y Formester toma tu logo, tus colores y tus fuentes',
    manual: 'Configuras el logo, los colores y las fuentes por tu cuenta',
  },
  { label: 'Traducción', ai: 'Traducción con IA a más de 80 idiomas', manual: 'Traduces cada pregunta por tu cuenta' },
  {
    label: 'Usar tu propio documento',
    ai: 'Lee tu PDF y escribe preguntas a partir de él',
    manual: 'Copias los detalles por tu cuenta',
  },
  {
    label: 'Ideal para',
    ai: 'Encuestas del día a día en las que quieres empezar rápido',
    manual: 'Cuestionarios clínicos o legales en los que la redacción exacta es fija',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const stepsTitle = [{ text: 'Cómo crear una encuesta con IA en cuatro pasos', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Describe tu encuesta',
    description_markdown:
      'Escribe un prompt, sube un PDF o una imagen, o elige una plantilla. Di para quién es la encuesta, qué quieres saber y cuántas preguntas necesitas. Cuanto más le cuentes, menos tendrás que editar.',
    cardImage: strapiImage(
      'ai_survey1_d2f9d4b592.svg',
      'Captura del generador de encuestas con IA de Formester',
      450,
      384,
    ),
  },
  {
    id: 2,
    title: 'Personaliza y diseña',
    description_markdown:
      'Usa el editor de arrastrar y soltar para cambiar preguntas, quitar las que no quieres o agregar otras. Incluye imágenes, videos o elementos de tu marca. Ajusta los temas, las fuentes y el diseño a tu estilo.',
    cardImage: strapiImage(
      'a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
      'Reescribe cualquier pregunta, cambia tipos de preguntas, agrega imágenes o videos y aplica tu kit de marca (logotipo, colores, fuentes) de una vez. Agrega lógica condicional para que detractores y promotores reciban automáticamente preguntas de seguimiento distintas',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Envíala como enlace, código QR o insertada en tu sitio',
    description_markdown:
      'Comparte un enlace público, imprime un código QR o inserta la encuesta en tu sitio web. También puedes enviar cada respuesta a herramientas como HubSpot, Google Sheets y Slack.',
    cardImage: strapiImage('Component_926_734dda95ed.svg', 'Captura de los envíos parciales en Formester', 682, 522),
  },
  {
    id: 4,
    title: 'Analiza los resultados',
    description_markdown: `Mira en la **[analítica de formularios](${lp('/features/form-analytics/')})** cuántas personas terminaron tu encuesta y dónde la dejaron las demás. Exporta las respuestas en CSV cuando quieras revisarlas a fondo.`,
    cardImage: strapiImage('Component_925_1_ee09d93084.svg', 'Captura de los envíos parciales en Formester', 682, 522),
  },
]

const extrasTitle = [{ text: 'Más funciones para tus encuestas', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Encuestas sin conexión',
    description_markdown: `Las personas pueden **[completar tu encuesta sin conexión](${lp('/features/offline-forms/')})**. Sus respuestas se sincronizan cuando se vuelven a conectar.`,
    cardImage: strapiImage(
      'offiline_forms_hero_illustration_d85eb96a5d.svg',
      'Captura de los formularios sin conexión de Formester',
      484,
      433,
    ),
  },
  {
    id: 2,
    title: 'Generador de códigos QR',
    description_markdown: `Cada encuesta tiene su propio **[código QR](${lp('/features/qr-code-generator/')})**. Imprímelo en un cartel, un recibo o un folleto, y las personas lo escanean para abrir la encuesta.`,
    cardImage: strapiImage(
      'Component_925_3_35ae251d81.svg',
      'Captura de cómo compartir un código QR personalizado en Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Respuesta automática por correo',
    description_markdown: `Envía un correo de agradecimiento o de confirmación después de cada respuesta con la **[respuesta automática por correo](${lp('/features/autoresponder-email/')})**. Tú también puedes recibir un correo por cada respuesta nueva.`,
    cardImage: strapiImage(
      'easy_email_builder_illus_f925072ee7.svg',
      'Captura de la respuesta automática por correo de Formester',
      442,
      320,
    ),
  },
  {
    id: 4,
    title: 'Conéctate con más de 1.000 apps',
    description_markdown: `Agrega cada respuesta a una hoja de Google Sheets, publícala en Slack o crea un contacto en HubSpot. **[Ver todas las integraciones](${lp('/integrations/')})**.`,
    cardImage: strapiImage(
      'Component_925_14616b0736.svg',
      'Captura de la pantalla para publicar un formulario en Formester',
      682,
      521,
    ),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Equipos de RR. HH.',
    body: 'Haz encuestas trimestrales de compromiso, eNPS, entrevistas de salida y seguimiento de la incorporación. Sube los valores de tu empresa en PDF y pide preguntas basadas en ellos.',
    link: 'Plantilla de compromiso de empleados',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Valida tu posicionamiento y tus mensajes, mide el reconocimiento de marca y reúne opiniones después de una campaña. Agrega tu logo y tus colores para que la encuesta se vea como tu marca.',
    link: 'Plantilla de reconocimiento de marca',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Gerentes de producto',
    body: 'Comprueba si una función es útil antes de crearla, valida nombres y averigua qué crear después. Sube tu plan de producto en PDF para recibir preguntas sobre él.',
    link: 'Plantilla de opiniones de clientes',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Éxito del cliente',
    body: 'Envía encuestas NPS, CSAT y de seguimiento de soporte. Usa la lógica condicional para preguntar a los clientes insatisfechos qué salió mal.',
    link: 'Plantilla de satisfacción del cliente',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Investigación',
    body: 'Haz estudios de mercado, encuestas de selección de participantes y seguimiento de grupos a lo largo del tiempo. Empieza con un borrador y ajusta la redacción a tu método.',
    link: 'Plantilla de comportamiento del consumidor',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Docentes y capacitadores',
    body: 'Opiniones sobre el curso, evaluación de docentes, evaluación después de una capacitación y reflexión de fin de período. Agrega puntos a las preguntas cuando necesites un quiz.',
    link: 'Plantilla de evaluación de cursos',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const templates = [
  {
    icon: IconStar,
    name: 'Encuesta de satisfacción del cliente (CSAT)',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSmile,
    name: 'Encuesta Net Promoter Score (NPS), guía en inglés',
    path: '/blog/how-to-make-a-net-promoter-score-survey/',
  },
  {
    icon: IconLock,
    name: 'Encuesta de compromiso de empleados',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageTail,
    name: 'Encuesta de opiniones de clientes',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconCardSplit,
    name: 'Encuesta de reconocimiento de marca',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGradCap,
    name: 'Encuesta de evaluación de cursos',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const testimonialsHeading = [{ text: 'Testimonios', highlight: false }]
// Translated from the English reviews on pages/ai-survey-generator.vue (same wording as the other Spanish
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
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

const moreTools = [
  {
    icon: IconDocList,
    name: 'Generador de formularios con IA',
    desc: 'Crea cualquier formulario (captación de leads, inscripción, ingreso) con un prompt o un PDF.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconCircleLines,
    name: 'Creador de quizzes con IA',
    desc: 'Quizzes con calificación automática, puntos ponderados, temporizadores y recorridos por resultado.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formularios multilingües con IA',
    desc: 'Traduce un formulario a más de 80 idiomas.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconPathRoute,
    name: 'Lógica condicional con IA',
    desc: 'Crea recorridos con lógica condicional a partir de una descripción en lenguaje normal.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
]

const faqTitle = [{ text: 'Preguntas frecuentes', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: '¿Cómo ayuda la IA a crear encuestas?',
    body: 'Describes lo que quieres saber y la IA escribe las preguntas, las opciones de respuesta y las escalas de calificación. Después editas el borrador en lugar de escribir cada pregunta por tu cuenta.',
  },
  {
    header: '¿Puedo editar las preguntas de la encuesta que genera la IA?',
    body: 'Sí. Puedes personalizar las preguntas por completo, agregar otras y ajustar el diseño en cualquier momento.',
  },
  {
    header: '¿Puedo usarla para crear un cuestionario con IA?',
    body: 'Sí. Pide un cuestionario en tu prompt y lo escribe de la misma forma. Puedes compartirlo con un enlace o un código QR, y las respuestas se guardan en tu panel.',
  },
  {
    header: '¿Es gratis crear encuestas con la IA de Formester?',
    body: 'Sí. Puedes crear, compartir y recibir respuestas gratis, sin tarjeta de crédito. Algunas funciones requieren un plan de pago, y la página de precios indica cuáles.',
  },
  {
    header: '¿Puedo convertir mi encuesta en un quiz o una votación?',
    body: 'Sí. Agrega puntos a las preguntas para convertir la encuesta en un quiz, con temporizador si lo necesitas. Para una votación, deja una sola pregunta y compártela.',
  },
  {
    header: '¿Qué acepta el generador de encuestas con IA?',
    body: 'Puedes escribir un prompt, pegar preguntas que ya tienes o subir un PDF o una imagen. Los archivos de Word y PowerPoint se deben guardar antes como PDF.',
  },
  {
    header: '¿Qué tipos de preguntas genera la IA?',
    body: 'Opción única, opción múltiple, lista desplegable, escalas de calificación, estrellas, clasificación, matriz, fechas y preguntas abiertas cortas o largas. En el editor puedes cambiar cualquier pregunta a otro tipo.',
  },
  {
    header: '¿Qué incluye el plan gratuito?',
    body: 'Formularios y respuestas ilimitados, el generador de encuestas con IA, todos los tipos de preguntas y el análisis de abandono. Las encuestas gratuitas muestran la marca de Formester.',
  },
  {
    header: '¿Qué hace Formester con los datos que le doy a la IA?',
    body: 'No usamos tus datos para entrenamiento, publicidad, analítica ni marketing, y así lo dice nuestro Data Processing Agreement (DPA). Las solicitudes de IA pasan por OpenRouter, que aparece en la lista de subencargados de ese acuerdo. Los datos viajan por TLS y están cifrados en reposo.',
  },
  {
    header: '¿Cómo comparto una encuesta creada con IA?',
    body: 'Comparte un enlace público, descarga un código QR en PNG, JPEG o SVG, o inserta la encuesta en tu sitio web. Se puede insertar en Webflow, WordPress, Wix, Shopify, Canva y cualquier sitio que acepte HTML propio.',
  },
  {
    header: '¿Puedo hacer una encuesta en otro idioma?',
    body: 'Sí. Escribe tu prompt en tu idioma y la IA escribe las preguntas en ese idioma. La traducción con IA también admite más de 80 idiomas, y puedes editar cualquier pregunta traducida.',
  },
  {
    header: '¿Qué integraciones se activan automáticamente con cada respuesta nueva?',
    body: 'Formester se conecta con HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 y GTM. Los webhooks pueden enviar las respuestas nuevas, actualizadas y eliminadas a tus propios sistemas. Zapier conecta más de 1.000 apps más.',
  },
  {
    header: '¿Qué tan precisas son las preguntas de encuesta generadas con IA?',
    body: 'Tómalas como un primer borrador. A la IA se le puede escapar el contexto o puede redactar una pregunta que empuje hacia una respuesta, así que lee cada una antes de compartir la encuesta.',
  },
  {
    header: '¿Se puede completar una encuesta sin conexión?',
    body: 'Sí. Las personas pueden completar tu encuesta sin internet, y sus respuestas se sincronizan cuando el dispositivo se vuelve a conectar. Es útil para trabajo de campo, encuestas en tiendas y eventos con mal wifi.',
  },
]

const cta = {
  title: [{ text: '¿Quieres crear tu próxima encuesta?' }],
  description: 'Describe lo que quieres saber, edita el borrador y compártelo. Es gratis y sin tarjeta de crédito.',
  // Without a link the button opens the Spanish sign-up.
  buttons: [{ text: 'Crear una encuesta gratis' }],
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
        'creador de encuestas, creador de encuestas con IA, encuestas con IA, IA para crear encuestas, crear encuesta con IA, generador de encuestas con IA, preguntas para encuestas',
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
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
        { '@type': 'ListItem', position: 2, name: 'Encuestas con IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Generador de encuestas con IA de Formester',
      inLanguage: 'es',
      description:
        'Generador de encuestas con IA gratuito que convierte un prompt, un PDF, una imagen o tu propia lista de preguntas en una encuesta. Edita las preguntas y comparte la encuesta con un enlace, un código QR o insertada en tu sitio.',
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
        ratingCount: '33',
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

<style scoped src="../assets/css/pages/ai-survey-generator.css"></style>
