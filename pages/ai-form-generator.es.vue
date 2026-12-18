<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Generar mi formulario"
      placeholder="Describe el formulario que necesitas. Ejemplo: una encuesta de satisfacción con calificación de 5 estrellas, un campo de comentarios abierto y una casilla para permitir que te contacten"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="editable-form" class="fmstr-cmp-afg-steps" aria-labelledby="fmstr-cmp-afg-steps-h2">
            <div class="fmstr-cmp-afg-steps__container">
              <div class="fmstr-cmp-afg-steps__header">
                <div class="fmstr-cmp-afg-steps__eyebrow">De la idea al formulario publicado</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">
                  Tu formulario es real y lo puedes editar por completo
                </h2>
                <p class="fmstr-cmp-afg-steps__sub">
                  Empieza con un prompt, un PDF, una imagen o una URL. Formester crea un formulario que funciona y que
                  puedes editar y publicar.
                </p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">1</div>
                    <div>
                      <h3>Recibe campos editables, no un borrador de texto</h3>
                      <p>Revisa los tipos de campo, la validación y la lógica condicional en el editor de Formester.</p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">2</div>
                    <div>
                      <h3>Publícalo donde trabajas</h3>
                      <p>Comparte un enlace, inserta el formulario, cobra pagos o envía las respuestas a tu CRM.</p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      alt="La IA de Formester crea un formulario real y editable a partir de un prompt"
                      loading="eager"
                    />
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
          <section id="pdf-to-form" class="fmstr-cmp-afg-pdf" aria-labelledby="fmstr-cmp-afg-pdf-h2">
            <div class="fmstr-cmp-afg-pdf__container">
              <div class="fmstr-cmp-afg-pdf__header">
                <div class="fmstr-cmp-afg-pdf__eyebrow">De PDF a formulario</div>
                <h2 class="fmstr-cmp-afg-pdf__h2" id="fmstr-cmp-afg-pdf-h2">
                  Convierte cualquier PDF en un formulario rellenable
                </h2>
                <p class="fmstr-cmp-afg-pdf__sub">
                  Muchos de los formularios que necesitan los equipos ya existen en PDF: fichas de ingreso, hojas de
                  inscripción, consentimientos, solicitudes. En vez de rehacerlos campo por campo,
                  <a
                    :href="lp('/features/convert-pdf-to-fillable-form/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >sube el archivo</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-afg-pdf__grid">
                <div class="fmstr-cmp-afg-pdf__list">
                  <div v-for="(step, i) in pdfSteps" :key="step.name" class="fmstr-cmp-afg-pdf__step">
                    <div class="fmstr-cmp-afg-pdf__num">{{ i + 1 }}</div>
                    <p>{{ step.text }}</p>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-pdf__panel">
                  <div class="fmstr-cmp-afg-pdf__frame">
                    <img
                      class="fmstr-cmp-afg-pdf__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/pdf_to_form_v2_9968415264.gif"
                      alt="Se sube un PDF y la IA de Formester lo convierte en un formulario rellenable"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="fmstr-cmp-afg-pdf__note">
                Formester también puede enviar automáticamente a cada persona
                <a
                  :href="lp('/features/form-to-pdf/')"
                  style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                  >una copia en PDF de su envío</a
                >. Así, las fichas y solicitudes firmadas vuelven solas a tu flujo de documentos.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-compare">
            <div class="fmstr-cmp-afg-compare__container">
              <div class="fmstr-cmp-afg-compare__header">
                <div class="fmstr-cmp-afg-compare__eyebrow">Comparación</div>
                <h2 class="fmstr-cmp-afg-compare__h2">Formester frente a Jotform, Fillout y Google Forms</h2>
                <p class="fmstr-cmp-afg-compare__sub">
                  Compara los límites actuales de los planes gratuitos y los precios.
                </p>
              </div>
              <div class="fmstr-cmp-afg-compare__scroll">
                <table class="fmstr-cmp-afg-compare__table">
                  <thead>
                    <tr>
                      <th scope="col"></th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/formester.png"
                            alt="Logotipo de Formester"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Formester</span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/jotform.png"
                            alt="Logotipo de Jotform"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            :href="lp('/jotform-alternative/')"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Jotform</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/fillout.png"
                            alt="Logotipo de Fillout"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            :href="lp('/fillout-alternative/')"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Fillout</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/google-forms.png"
                            alt="Logotipo de Google Forms"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Google Forms</span
                        >
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Respuestas en el plan gratuito</th>
                      <td>Ilimitadas</td>
                      <td>100 al mes</td>
                      <td>1.000 al mes</td>
                      <td>Sin límite fijo (depende del espacio en Drive)</td>
                    </tr>
                    <tr>
                      <th scope="row">Formularios en el plan gratuito</th>
                      <td>Ilimitados</td>
                      <td>5</td>
                      <td>Ilimitados</td>
                      <td>Sin límite fijo</td>
                    </tr>
                    <tr>
                      <th scope="row">Primer plan de pago</th>
                      <td>{{ personalMonthly.price }}/mes ({{ personalYearly.price }} con pago anual)</td>
                      <td>US$34/mes con pago anual</td>
                      <td>Desde US$15/mes con pago anual</td>
                      <td>US$6 por usuario/mes (Workspace)</td>
                    </tr>
                    <tr>
                      <th scope="row">Qué da el primer plan de pago</th>
                      <td>Sin marca de Formester, lógica condicional, GA4 y GTM</td>
                      <td>Límites más altos: 1.000 envíos, 25 formularios</td>
                      <td>Límites más altos: 2.000 respuestas al mes</td>
                      <td>Más almacenamiento y controles de administración</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-afg-compare__note">
                Todos los planes de Formester, incluido Free, tienen formularios, respuestas y campos ilimitados. Los
                planes de pago agregan funciones. En la mayoría de las alternativas, los planes de pago suben los
                límites de uso. Precios revisados por última vez en agosto de 2026, en dólares estadounidenses.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="templates" class="fmstr-cmp-afg-who-uses" aria-labelledby="fmstr-cmp-afg-who-uses-heading">
            <div class="fmstr-cmp-afg-who-uses__container">
              <header class="fmstr-cmp-afg-who-uses__header">
                <h2 id="fmstr-cmp-afg-who-uses-heading" class="fmstr-cmp-afg-who-uses__heading">
                  Plantillas para cada equipo. Haz la tuya con IA.
                </h2>
                <p class="fmstr-cmp-afg-who-uses__sub">
                  Para equipos de marketing, recursos humanos, educación y operaciones: elige una plantilla probada y
                  usa la IA para adaptar las preguntas, los campos y el recorrido a tu forma de trabajar. Las plantillas
                  están en inglés.
                </p>
              </header>

              <div class="fmstr-cmp-afg-who-uses__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <component :is="team.icon" :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    <template v-if="team.inlineLink">
                      {{ team.before }}
                      <a
                        :href="lp(team.inlineLink.path)"
                        style="
                          color: #6941c6 !important;
                          text-decoration: underline !important;
                          text-underline-offset: 2px;
                        "
                        >{{ team.inlineLink.text }}</a
                      >{{ team.after }}
                    </template>
                    <template v-else>{{ team.body }}</template>
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" :href="lp(team.cta.path)">{{ team.cta.text }} →</a>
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
          <section class="fmstr-cmp-afg-api-mcp" aria-labelledby="fmstr-cmp-afg-api-mcp-title">
            <div class="fmstr-cmp-afg-api-mcp__container">
              <header class="fmstr-cmp-afg-api-mcp__header">
                <span class="fmstr-cmp-afg-api-mcp__eyebrow">Para desarrolladores</span>
                <h2 id="fmstr-cmp-afg-api-mcp-title" class="fmstr-cmp-afg-api-mcp__title">
                  Los datos de tus formularios, listos para la IA que ya usas.
                </h2>
                <p class="fmstr-cmp-afg-api-mcp__intro">
                  Cada formulario de Formester incluye una API REST y un servidor MCP, así que los envíos no se quedan
                  en un CSV. Lleva leads a tu agente. Envía solicitudes a tu copiloto de contratación. Nadie más en esta
                  lista ofrece MCP.
                </p>
              </header>

              <div class="fmstr-cmp-afg-api-mcp__grid">
                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">
                    Conecta Formester con Claude, ChatGPT o cualquier modelo compatible con MCP.
                  </h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Agentes propios</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Conecta Formester con cualquier modelo compatible con MCP y deja que lea directamente los envíos de
                    tus formularios. Pregúntale a Claude “¿qué leads del formulario del webinar de esta semana encajan
                    mejor?”, o haz que un agente propio puntúe las solicitudes de empleo según el perfil del puesto y
                    destaque las mejores candidaturas para el equipo de selección.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Leer la documentación de MCP (en inglés) →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge fmstr-cmp-afg-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">O desarrolla directamente sobre la API REST.</h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Token de autoservicio</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Plan Business o superior</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Lleva los envíos a tu almacén de datos, envía desde tu CRM enlaces a formularios prellenados o crea
                    tu propio proceso de enriquecimiento. Obtén tu token en app.formester.com/api en dos clics. Sin
                    tickets de soporte y sin esperas.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Leer la documentación de la API (en inglés) →</a
                  >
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
                      Cuando subes un PDF, pegas un prompt o generas un formulario, ese contenido se usa para generar tu
                      formulario y para nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del
                      Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con
                      Google Gemini que usamos para las funciones de IA tiene el mismo límite.
                    </p>
                    <p>
                      El contenido de tus formularios está cifrado en tránsito y en reposo, con copias de seguridad
                      cifradas y eliminación a pedido. Formester te ayuda a cumplir con el RGPD, el RGPD del Reino Unido
                      y la CCPA, y con HIPAA si firmas un BAA en el plan Enterprise.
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-feat" aria-labelledby="fmstr-cmp-afg-feat-h2">
            <div class="fmstr-cmp-afg-feat__container">
              <div class="fmstr-cmp-afg-feat__header">
                <h2 class="fmstr-cmp-afg-feat__h2" id="fmstr-cmp-afg-feat-h2">Lo que la IA hace por ti</h2>
              </div>
              <div class="fmstr-cmp-afg-feat__grid">
                <div v-for="feature in features" :key="feature.title" class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
                    <component :is="feature.icon" :size="20" :stroke-width="1.8" />
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">{{ feature.title }}</h3>
                  <p class="fmstr-cmp-afg-feat__body">{{ feature.body }}</p>
                  <a class="fmstr-cmp-afg-feat__link" :href="lp(feature.path)">Más información &rarr;</a>
                </div>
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
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-heading">
            <div class="fmstr-cmp-more-ai-tools__inner">
              <h2 id="fmstr-cmp-more-ai-tools-heading" class="fmstr-cmp-more-ai-tools__heading">
                Más herramientas de IA de Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.title"
                  class="fmstr-cmp-more-ai-tools__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">{{ tool.title }}</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Preguntas frecuentes" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
// Spanish AI form generator (FMST-2786), translated from pages/ai-form-generator.vue.
// The sections the English page hides with v-if="false" are left out. Styles are
// shared through assets/css/pages/ai-form-generator.css; unlike the English page,
// this one doesn't load Google Fonts (Inter is self-hosted in main.css).
import { Languages } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBrain from '@/components/icons/IconBrain.vue'
import IconCalendarList from '@/components/icons/IconCalendarList.vue'
import IconChartAxis from '@/components/icons/IconChartAxis.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconChartPie from '@/components/icons/IconChartPie.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconGitBranch from '@/components/icons/IconGitBranch.vue'
import IconGlobeGrid from '@/components/icons/IconGlobeGrid.vue'
import IconGraduationCap from '@/components/icons/IconGraduationCap.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconMegaphone from '@/components/icons/IconMegaphone.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconNodesJoin from '@/components/icons/IconNodesJoin.vue'
import IconPeoplePair from '@/components/icons/IconPeoplePair.vue'
import IconSearchPlus from '@/components/icons/IconSearchPlus.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconZap from '@/components/icons/IconZap.vue'
import { TEAM_COUNT } from '@/constants/userCount.es'
import { businessMonthly, personalMonthly, personalYearly } from '@/constants/plan.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/formularios-con-ia/'
const TITLE = 'Crear formularios con IA gratis | Formester'
const DESCRIPTION = `Crea formularios con IA gratis desde un prompt, un PDF, una imagen o una URL. Publica en 30 segundos con respuestas ilimitadas. Más de ${TEAM_COUNT} equipos lo usan.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crea', highlight: false, color: '#000000', bold: false },
  { text: 'formularios con IA', highlight: true, color: '#000000', bold: false },
  { text: 'gratis: edita y publica en 30 segundos', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Describe lo que necesitas, pega una URL o sube un PDF o una imagen. Formester genera un formulario editable en 30 segundos. Después puedes publicarlo y recibir respuestas. El plan Free incluye formularios y respuestas ilimitados.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Solicitud de empleo',
    text: 'Crea un formulario de solicitud de empleo para un puesto sénior de desarrollo en React, con carga de CV y una lista desplegable de salario.',
  },
  {
    label: 'Encuesta de cancelación',
    text: 'Crea una encuesta de 5 preguntas para usuarios de un SaaS B2B que cancelaron este mes.',
  },
  {
    label: 'Opinión sobre un evento',
    text: 'Crea un formulario de opinión posterior a un evento, con calificación de estrellas para cada sesión y un campo de “qué deberíamos quitar”.',
  },
]
const heroFooterItems = [
  { text: `Más de ${TEAM_COUNT} equipos confían en nosotros` },
  { text: '4,7/5 en G2' },
  { text: 'Gratis para siempre' },
  { text: 'Sin tarjeta de crédito' },
]

// Shared by the visible steps and the HowTo structured data.
const pdfSteps = [
  {
    name: 'Sube tu PDF',
    text: 'Sube tu PDF. Puede ser un documento diseñado o el escaneo de un formulario en papel.',
  },
  {
    name: 'La IA detecta los campos',
    text: 'La IA detecta los campos y recrea cada uno como un elemento interactivo: cuadros de texto, casillas, listas desplegables.',
  },
  {
    name: 'Publica',
    text: 'Publica. Las personas lo completan desde un enlace y los envíos llegan a tu panel, no a tu bandeja de entrada.',
  },
]

const teams = [
  {
    icon: IconMegaphone,
    title: 'Marketing',
    body: 'Captación de leads, inscripción a eventos y opiniones sobre campañas. Crea un formulario para cada campaña en lo que tardas en escribir el brief y envía las respuestas directo a tu CRM.',
    cta: { path: '/templates/categories/lead-generation/', text: 'Ver plantillas de captación de leads' },
  },
  {
    icon: IconUsers,
    title: 'Recursos humanos',
    body: 'Solicitudes de empleo, encuestas de incorporación y evaluaciones 360°. Pega la descripción del puesto y la IA redacta el formulario de solicitud, con carga de CV y lista desplegable de salario incluidas.',
    cta: { path: '/templates/categories/job-application-forms/', text: 'Ver plantillas de solicitud de empleo' },
  },
  {
    icon: IconGraduationCap,
    title: 'Docentes',
    body: 'Quizzes, tareas y opiniones de estudiantes. Genera en segundos evaluaciones alineadas con tu plan de estudios con el creador de quizzes con IA.',
    cta: { path: '/templates/categories/quizzes/', text: 'Ver plantillas de quiz' },
  },
  {
    icon: IconNodesJoin,
    title: 'Capacitadores y coaches',
    body: 'Detección de necesidades de capacitación, diagnóstico de habilidades y opiniones después de cada sesión. Convierte un temario en una evaluación previa con un solo prompt.',
    cta: { path: '/templates/categories/training-forms/', text: 'Ver plantillas de capacitación' },
  },
  {
    icon: IconPeoplePair,
    title: 'Fundadores',
    body: 'Entrevistas con clientes, opiniones sobre el producto y encuestas de cancelación. Genera la encuesta, comparte el enlace y consulta el análisis de abandono el mismo día.',
    cta: { path: '/templates/categories/feedback-forms/', text: 'Ver plantillas de opinión' },
  },
  {
    icon: IconSearchPlus,
    title: 'Investigación',
    before: 'Instrumentos de encuesta,',
    inlineLink: { path: '/consent-form-generator/', text: 'formularios de consentimiento' },
    after:
      ' y selección de participantes. Combínalo con el generador de encuestas con IA para diseñar preguntas con nivel de investigación.',
    cta: { path: '/templates/categories/analysis-and-assessment/', text: 'Ver plantillas de evaluación' },
  },
  {
    icon: IconCalendarList,
    title: 'Organización de eventos',
    body: 'Inscripciones, propuestas de ponentes y opiniones después del evento. Crea todo lo que necesita tu evento con tres prompts y mira cómo llegan las respuestas en vivo.',
    cta: { path: '/templates/categories/registration-forms/', text: 'Ver plantillas de inscripción a eventos' },
  },
  {
    icon: IconHeart,
    title: 'Organizaciones sin fines de lucro',
    body: 'Registro de voluntarios, datos de donantes y solicitudes de subvenciones. Genera en segundos, a partir del PDF de una convocatoria, formularios preparados para cumplir sus requisitos.',
    cta: { path: '/templates/categories/donation-forms/', text: 'Ver plantillas de donación' },
  },
]

const features = [
  {
    icon: IconListChecks,
    title: 'Creador de quizzes con IA',
    body: 'Describe el tema y la IA escribe las preguntas, elige los formatos y configura la puntuación automática. Agrega nota mínima, puntos ponderados o puntos negativos sin tocar una fórmula.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGitBranch,
    title: 'Lógica condicional con IA',
    body: 'Antes había que trazar a mano cada recorrido. Dile a la IA “si responde que no, salta al final” y ella configura la lógica por ti, para que cada persona solo vea las preguntas que le corresponden.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
  {
    icon: Languages,
    title: 'Traducción con IA',
    body: 'Pasa un formulario a más de 180 idiomas con un clic. La IA traduce cada campo, después puedes editar a mano cualquier texto y mantienes un solo formulario en lugar de una copia por idioma.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconFileCheck,
    title: 'Generador de exámenes con IA',
    body: 'Indica en el prompt el tema y la dificultad, y te devuelve un examen con puntuación, preguntas, opciones y retroalimentación. Agrega un temporizador y un límite de intentos antes de compartirlo.',
    path: '/test-creator/',
  },
  {
    icon: IconChartAxis,
    title: 'Generador de encuestas con IA',
    body: 'Di qué decisión quieres tomar y la IA redacta la encuesta que te ayuda a tomarla: el orden de las preguntas, los tipos de escala y un campo abierto donde realmente aporta.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconChartPie,
    title: 'Creador de votaciones con IA',
    body: 'Escribe la pregunta que quieres resolver y recibe una votación lista para compartir, con un resumen de los resultados.',
    path: '/poll-maker/',
  },
]

const testimonialsHeading = [
  { text: 'Lo que dicen los equipos sobre Formester', highlight: false, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Shawn',
    position: 'Reseña en Trustpilot · abril de 2026',
    comment:
      'Con el creador de formularios con IA, todo es facilísimo de configurar: hizo el 75% de mi formulario y el 25% restante fueron ajustes. Junto con la automatización con agentes de IA después de cada envío, es un paquete increíble.',
  },
  {
    id: 2,
    name: 'Natasha',
    position: 'Reseña en Trustpilot · junio de 2026',
    comment:
      'Encontraron una solución creativa para que mi formulario se viera y funcionara exactamente como yo quería. Además, responden muy rápido y ayudan muchísimo.',
  },
  {
    id: 3,
    name: 'Heléne Jordaan',
    position: 'Reseña en Trustpilot · agosto de 2025',
    comment: 'El plan gratuito es el mejor de todas las opciones que comparé. La IA también ayuda mucho.',
  },
]

const cta = {
  title: [{ text: '¿Necesitas un formulario? Genéralo ahora.' }],
  description:
    'Empieza con un formulario generado, hazlo tuyo y publícalo cuando esté listo. El plan Free incluye formularios y respuestas ilimitados.',
  buttons: [{ link: '#ai-form-builder', text: 'Generar un formulario' }],
}

const moreTools = [
  {
    icon: IconBrain,
    title: 'Creador de quizzes con IA',
    desc: 'Genera evaluaciones con clave de respuestas en segundos.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconChartColumns,
    title: 'Generador de encuestas con IA',
    desc: 'Encuestas con nivel de investigación a partir de una descripción.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeGrid,
    title: 'Formularios multilingües con IA',
    desc: 'Traduce automáticamente cualquier formulario a más de 50 idiomas.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    title: 'Automatización de flujos de trabajo',
    desc: 'Ejecuta IA, correos y webhooks después de cada envío.',
    path: '/features/workflows/',
  },
]

const faqList = [
  {
    header: '¿Qué es un generador de formularios con IA?',
    body: 'Un generador de formularios con IA convierte una descripción en lenguaje normal, un PDF, una imagen o un bloque de texto en un formulario estructurado que se puede completar. En lugar de arrastrar campos, describes el formulario que necesitas (“una solicitud de empleo para un puesto de desarrollo frontend, con carga de CV y un campo de LinkedIn”) y la IA crea las preguntas, elige los tipos de campo y configura la lógica condicional por ti.',
  },
  {
    header: '¿Cómo funciona el generador de formularios con IA?',
    body: 'Le das un punto de partida: una descripción escrita, una lista de preguntas que ya tienes o un PDF. La IA lo lee, escribe los campos, elige el tipo de pregunta adecuado para cada uno y arma un formulario que funciona. Después puedes editar cualquier campo, cambiar el diseño o pedirle a la IA que haga los cambios por ti. La mayoría de los formularios se generan en 30 segundos.',
  },
  {
    header: '¿Crear formularios con IA es gratis?',
    body: 'Sí. No pedimos tarjeta de crédito al registrarte y el plan gratuito no limita los formularios ni las respuestas. Los planes de pago agregan tu propia marca, lógica condicional y acceso a la API. Consulta los detalles de cada plan en la página de precios.',
  },
  {
    header: '¿Puedo editar un formulario generado?',
    body: 'Sí. Describes el formulario y el generador te devuelve una versión que funciona, así que no tienes que aprender nada antes de empezar. Después lo editas arrastrando y soltando, y si prefieres no usar el editor, puedes decirle a la IA qué cambiar.',
  },
  {
    header: '¿Puedo personalizar los formularios que genera la IA?',
    body: 'Sí. Cada formulario generado se abre en el editor estándar, donde puedes agregar o quitar campos, cambiar el diseño, aplicar tu kit de marca y ajustar los detalles hasta con CSS propio.',
  },
  {
    header: '¿ChatGPT puede hacer un formulario?',
    body: 'ChatGPT puede redactar preguntas y nombres de campos, pero no puede alojar un formulario en línea para compartir, recopilar respuestas ni conectarse a tu CRM. Un generador de formularios con IA como Formester hace las dos partes: genera las preguntas y las publica como un formulario en una URL que puedes compartir, con un backend que guarda las respuestas.',
  },
  {
    header: '¿Puedo convertir un PDF, una imagen o una URL en un formulario?',
    body: 'Sí. Sube un PDF no rellenable, por ejemplo un formulario de impuestos escaneado o una hoja de inscripción para imprimir. La IA de Formester detecta los campos, los recrea como elementos interactivos y publica el resultado como un formulario online rellenable. Sin rehacer nada a mano.',
  },
  {
    header: '¿Qué IA es mejor para crear formularios?',
    body: 'Entre las herramientas hechas para crear formularios con IA están Formester, Jotform, Fillout, Makeform, Weavely y Typeform. Los asistentes generales como ChatGPT y Gemini pueden sugerir contenido, pero no publican formularios. Al elegir, busca que puedas generar gratis y sin registrarte, que acepte varias fuentes (prompt, PDF, imagen, URL) y que se conecte directamente con tu CRM y tus herramientas de automatización.',
  },
  {
    header: '¿La IA puede completar un formulario por mí?',
    body: 'La IA de Formester genera el formulario. Completarlo es un proceso aparte. Si quieres prellenar un formulario con datos que ya tienes (por ejemplo, la dirección de envío de un registro de tu CRM), puedes conectar Formester con tu CRM mediante nuestras integraciones. En los formularios que envías a otras personas, cada quien escribe sus propias respuestas.',
  },
  {
    header: '¿Cuánto cuesta el generador de formularios con IA?',
    body: 'Empezar no cuesta nada. El plan gratuito cuesta US$0 para siempre, con formularios y respuestas ilimitados. Personal cuesta US$13 al mes y quita la marca de Formester. Business cuesta US$49 al mes y agrega acceso a la API y exportación a PDF. Ningún plan cobra por formulario ni por respuesta.',
  },
  {
    header: '¿En qué se diferencia Formester del generador de formularios con IA de Jotform?',
    body: 'Los dos generan formularios a partir de un prompt. La diferencia se nota en el plan gratuito: el de Jotform permite 5 formularios y 100 envíos al mes, mientras que el de Formester no limita ninguno de los dos. A cambio, Jotform tiene un catálogo mucho más grande de plantillas e integraciones, algo importante en procesos empresariales complejos. Si eliges por lo que recibes sin pagar, Formester es la mejor opción.',
  },
  {
    header: '¿Qué puedo usar para generar un formulario?',
    body: 'Un prompt en lenguaje normal, una lista de preguntas que ya tienes, un PDF, una imagen o una URL pública. Los PDF pueden ser documentos diseñados o escaneos de formularios en papel. En ambos casos, la IA lee la estructura y la recrea con campos interactivos.',
  },
  {
    header: '¿Formester entrena modelos de IA con los datos de mis formularios?',
    body: 'No. Los datos de los clientes no se usan para analítica, publicidad ni entrenamiento de modelos, ni nuestros ni de terceros. Eso incluye tus prompts, el contenido de tus formularios y los envíos que recibes. Los datos están cifrados en tránsito y en reposo, y Formester cumple con el RGPD, el RGPD del Reino Unido y la CCPA.',
  },
  {
    header: '¿Las personas necesitan una cuenta para completar mi formulario?',
    body: 'No. Compartes un enlace, un código QR o lo insertas en tu sitio, y cualquiera puede completarlo en su navegador. También puedes recibir envíos anónimos si prefieres no pedir datos de identidad.',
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
      content:
        'formularios con IA, crear formularios con IA, IA para crear formularios, generador de formularios, creador de formularios gratis',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logotipo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logotipo de Formester' },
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
        { '@type': 'ListItem', position: 2, name: 'Formularios con IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Creador de formularios con IA de Formester',
      inLanguage: 'es',
      description:
        'El creador de formularios con IA de Formester convierte un prompt, un PDF, una URL o una imagen en un formulario editable y en línea en 30 segundos. El plan Free incluye formularios y respuestas ilimitados.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/es/precios/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      })),
      aggregateRating: { '@type': 'AggregateRating', ratingCount: '450', ratingValue: '4.7' },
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
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto-pdf`,
      name: 'Cómo convertir un PDF en un formulario rellenable',
      inLanguage: 'es',
      step: pdfSteps.map((step, i) => ({ '@type': 'HowToStep', position: i + 1, name: step.name, text: step.text })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-form-generator.css"></style>
