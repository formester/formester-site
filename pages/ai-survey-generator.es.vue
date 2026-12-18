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
                  Tres encuestas reales que redactó en menos de un minuto
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  El mismo generador, tres puntos de partida: un prompt, un PDF y una plantilla. Desplázate dentro de
                  cada tarjeta para ver las preguntas que salieron.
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
                      <p class="fmstr-cmp-survey-previews__meta"><b>Resultado:</b> {{ card.output }}</p>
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
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder"
                    >Abrir este borrador en el editor →</a
                  >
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
                  Todo lo que el generador acepta, publica y conecta
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Tres puntos de partida, tres formatos de salida, seis formas de enviarla y una lista de integraciones
                  nativas que puedes leer de un vistazo.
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
                    Detecta el sesgo antes de publicar
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      Las preguntas sugestivas, cargadas, dobles, absolutas o prescriptivas se señalan antes de enviar
                      la encuesta. El generador no pretende ser perfecto. La última revisión se hace en el editor, con
                      los avisos de sesgo junto a cada pregunta dudosa.
                    </p>
                    <p>
                      Cada borrador llega al editor antes de publicarse. Reescribe la pregunta, cambia la escala, quita
                      el campo o cambia el orden. La IA se encarga del 80% más obvio y tú dedicas tu tiempo al 20% que
                      necesita criterio humano.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">Qué señala el editor</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Cinco tipos de sesgo que detecta la IA</h3>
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
                  Con los dos puedes publicar encuestas. Solo uno distingue una escala de Likert de una pregunta
                  sugestiva. Ocho filas sobre cuándo vale la pena cada uno.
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
              <p class="fmstr-cmp-comparison-table__caption">La IA es quien edita. La estrategia sigue siendo tuya.</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="El proceso es el mismo si empiezas con un prompt, un PDF o una de las más de 100 plantillas."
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
                  Tres cosas que hace nuestro generador de encuestas y una hoja en blanco no
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Crea encuestas al instante con una IA que genera preguntas relevantes a partir de tu prompt y te
                  ahorra trabajo manual.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Te ahorra la hoja en blanco</h3>
                  <p class="fmstr-cmp-benefits__body">
                    La mayoría de las encuestas se llevan 90 minutos de redacción, no porque las preguntas sean
                    difíciles, sino porque lo difícil es elegir por dónde empezar. Pega tu idea, recibe un borrador y
                    edítalo. La primera pregunta útil llega en menos de 30 segundos.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Toma como base las preguntas que funcionan</h3>
                  <p class="fmstr-cmp-benefits__body">
                    El generador se basa en patrones de CSAT, NPS, eNPS y encuestas de pulso que logran tasas de
                    respuesta del 20 al 30% en encuestas a clientes y del 76% en la encuesta promedio a empleados, según
                    referencias del sector de 2025. Usa los patrones, reescribe las preguntas y publica la encuesta.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Detecta el sesgo antes de publicar</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Las preguntas sugestivas, dobles, absolutas o prescriptivas se señalan antes de enviar la encuesta.
                    El generador no pretende ser perfecto. Cerca de un tercio de las preguntas de encuesta redactadas
                    con IA pasa los controles psicométricos sin cambios, según un estudio de 2025 en Current Psychology.
                    Por eso cada borrador llega al editor antes de publicarse.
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
                  Hecho para el equipo que tiene que enviar la encuesta el lunes
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Seis tipos de equipos abren este generador cada semana. Cada uno empieza desde un punto distinto y
                  todos publican con el mismo proceso. Las plantillas están en inglés.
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
                  Más de 100 plantillas de encuestas que ya pasan el control de sesgo
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Cada plantilla es una encuesta real que hemos publicado o que sigue una referencia publicada. Elige
                  una, pega un prompt para adaptarla y envíala. Las plantillas están en inglés.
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
                <a :href="lp('/templates/categories/survey-forms/')">Ver las más de 100 plantillas de encuestas →</a>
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
                      Los Datos del Cliente que envías a Formester no se usan para entrenar modelos de IA, mostrar
                      anuncios, hacer analítica ni alimentar acciones de marketing. Está escrito en la sección 4.4 de
                      nuestro Data Processing Addendum (DPA), no escondido en un artículo de ayuda. El motor de IA que
                      redacta tus preguntas es Google Gemini, y aparece en la lista de subencargados de nuestro DPA para
                      que puedas comprobarlo en 30 segundos.
                    </p>
                    <p>
                      Tu cuenta está cifrada en reposo, tus respuestas viajan por TLS y los datos de pago tienen una
                      capa adicional de AES-256 a través de Stripe. Cumplimos con el RGPD, el RGPD del Reino Unido y la
                      CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO 27001, y lo decimos en la página de
                      seguridad en lugar de insinuar lo contrario. Para trabajos que requieren HIPAA, firmamos un BAA en
                      el <a :href="lp('/enterprise/')">plan Enterprise</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">Sección 4.4 del DPA · enero de 2026</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    “Formester no usará los Datos del Cliente con fines de analítica, publicidad, marketing ni
                    entrenamiento de modelos de inteligencia artificial o aprendizaje automático, salvo en lo
                    estrictamente necesario para prestar los Servicios.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Formester Data Processing Addendum (DPA), vigente desde enero de 2026. Traducido del inglés.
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
                  Cada encuesta de Formester incluye una API REST y un servidor MCP, así que las respuestas no se quedan
                  en un CSV. Lleva el NPS a tu agente de éxito del cliente. Envía el eNPS a tu copiloto de RR. HH. Nadie
                  más en esta lista ofrece MCP.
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
                    directamente. Pregúntale a Claude “¿qué dijeron los detractores el trimestre pasado?”, o haz que un
                    agente propio avise al ejecutivo de cuenta de turno cuando llega un CSAT bajo. La misma integración
                    sirve para copilotos de RR. HH. que siguen el eNPS en tiempo real.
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
                    <span class="fmstr-cmp-api-mcp__chip">Plan Business o superior</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Lleva las respuestas a tu almacén de datos, envía desde tu CRM enlaces a encuestas prellenadas o
                    crea tu propio proceso de analítica. Obtén tu token en app.formester.com/api en dos clics. Sin
                    tickets de soporte y sin esperas.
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
                  El mismo motor, aplicado a otras cuatro cosas que seguramente también necesitas crear hoy.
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
import { personalMonthly } from '@/constants/plan.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/encuestas-con-ia/'
const TITLE = 'Encuestas con IA, desde un prompt o un PDF | Formester'
const DESCRIPTION =
  'Crea encuestas con IA gratis: pega un prompt o sube un PDF y recibe las preguntas en segundos. Compártelas con un enlace, un código QR o insertadas en tu sitio.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Encuestas con IA:', highlight: false, color: '#000000' },
  { text: 'la IA redacta tus preguntas', highlight: true, color: '#000000' },
  { text: 'a partir de un prompt o un PDF', highlight: false, color: '#000000' },
]
const heroDescription =
  'Pega un prompt, sube un PDF o elige una plantilla. El generador de encuestas con IA de Formester prepara la lógica de las preguntas, las escalas de respuesta y los recorridos, y te entrega una encuesta que puedes enviar en dos clics.'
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
  { text: 'Más de 100 plantillas de encuestas' },
  { text: 'Más de 1.000 integraciones' },
]

const trustbadgesTitle = [
  {
    text: `Más de ${USER_COUNT} empresas de todo el mundo confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'Desde un prompt',
    name: 'CSAT trimestral, correo posterior a la compra',
    sourceLabel: 'Prompt',
    source:
      '“Encuesta trimestral de satisfacción del cliente para un equipo de SaaS. Mezcla de escala de Likert y preguntas abiertas. 8 preguntas.”',
    output: '8 preguntas, puntuación lista para CSAT, lógica condicional en la P6',
    duration: '~3 min',
    foot: 'Se ven las 8 preguntas. Desplázate para ver la lógica.',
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
        type: 'Condicional',
        text: '¿Qué habría hecho que hoy fuera un 10/10? (se muestra si la P1 es 3 o menos)',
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
    output: '12 preguntas, puntuación eNPS, tres grupos de temas',
    duration: '~5 min',
    foot: '12 preguntas, tres grupos de temas etiquetados automáticamente.',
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
      { type: 'Opción múltiple', text: '¿Con qué frecuencia colaboras con otros equipos cercanos?' },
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
    output: '10 preguntas, recorridos según la frecuencia de uso',
    duration: '~4 min',
    foot: '10 preguntas, con recorridos según la frecuencia de uso.',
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
        type: 'Condicional',
        text: '¿Qué parte te resultó incómoda? (se muestra si la P4 es 3 o menos)',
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
    text: 'Un prompt en texto simple, una lista de preguntas que ya tienes o un PDF con el brief. La IA lee el archivo y redacta una encuesta a partir de él, en lugar de devolvértelo copiado.',
    chips: ['Prompt', 'Pegar preguntas', 'Subir PDF'],
  },
  {
    icon: IconCircleLines,
    label: 'Tipos de preguntas',
    sub: 'Qué genera la IA',
    text: 'Opción múltiple, opción única y lista desplegable. Verdadero o falso se crea como opción única con Verdadero y Falso como las dos opciones. Las preguntas abiertas, las escalas, las calificaciones, el NPS y las fechas se agregan en el editor con un clic.',
    chips: [
      'Opción múltiple',
      'Opción única',
      'Lista desplegable',
      'Verdadero o falso',
      'Abierta (editor)',
      'Escala NPS / CSAT',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Compartir',
    sub: 'Dónde se publica la encuesta',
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
    text: 'Integraciones nativas con HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly y n8n, además de webhooks (envío creado, actualizado o eliminado) y Zapier para todo lo demás. Activa flujos de trabajo con cada envío, manda las respuestas directo a un CRM o redirige automáticamente según la respuesta.',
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
  {
    name: 'Preguntas sugestivas',
    text: ' que empujan a la persona hacia una respuesta concreta (“¿No crees que…?”).',
  },
  {
    name: 'Preguntas cargadas',
    text: ' que dan por hecho algo que la persona no ha confirmado (“¿Con qué frecuencia…?”).',
  },
  { name: 'Preguntas dobles', text: ' que preguntan dos cosas a la vez (“¿Fue rápido y fácil?”).' },
  {
    name: 'Términos absolutos',
    text: ' como “siempre”, “nunca” o “todos”, que obligan a responder blanco o negro.',
  },
  {
    name: 'Escalas prescriptivas',
    text: ' en las que las propias etiquetas llevan un juicio de valor (“excelente / malo”).',
  },
]

const comparisonRows = [
  {
    label: 'Tiempo hasta el primer borrador',
    ai: '~30 segundos con un prompt o un PDF',
    manual: 'De 60 a 90 minutos escribiendo a mano',
  },
  {
    label: 'Detección de sesgos',
    ai: 'Señala preguntas sugestivas, dobles, absolutas y prescriptivas antes de publicar',
    manual: 'Ninguna',
  },
  {
    label: 'Variedad de tipos de preguntas',
    ai: 'Opción múltiple, opción única, lista desplegable, escala, calificación, NPS, verdadero o falso, abierta',
    manual: 'Los mismos, configurados a mano en cada pregunta',
  },
  {
    label: 'Lógica y recorridos',
    ai: 'La lógica condicional sugerida se aplica sola (lleva a detractores y promotores por caminos distintos)',
    manual: 'Se crea a mano, regla por regla',
  },
  {
    label: 'Coherencia con tu marca',
    ai: 'La IA reescribe con tu tono de voz cuando subes tu kit de marca',
    manual: 'Edición manual en cada pregunta',
  },
  {
    label: 'Varios idiomas',
    ai: 'Más de 180 idiomas con traducción con IA, que se mantiene al día cuando editas',
    manual: 'Traducir a mano o pagar por idioma',
  },
  {
    label: 'Borradores basados en tu material',
    ai: 'Lee un PDF con el brief y redacta preguntas a partir de tu propio material',
    manual: 'No puede redactar a partir de un brief',
  },
  {
    label: 'Cuándo gana el tradicional',
    ai: 'Nunca en encuestas del día a día',
    manual: 'Cuestionarios muy regulados (clínicos, avisos legales) en los que la redacción exacta es obligatoria',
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
    title: 'Escribe tu prompt',
    description_markdown:
      'Escribe un prompt, sube un PDF con el brief o elige una plantilla. Sé tan específico como quieras. “Encuesta trimestral de compromiso para un equipo de ventas de 40 personas, 8 preguntas, escala de Likert y dos abiertas” da un mejor borrador que “hazme una encuesta para empleados”.',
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
      'Comparte un enlace público, un código QR para escanear o inserta la encuesta en cualquier sitio con seis diseños (estándar, ventana emergente, barra lateral, pestaña lateral, popover y pantalla completa). Las integraciones nativas con HubSpot, Google Sheets, Slack, Stripe y Calendly se activan con cada envío.',
    cardImage: strapiImage('Component_926_734dda95ed.svg', 'Captura de los envíos parciales en Formester', 682, 522),
  },
  {
    id: 4,
    title: 'Analiza los resultados',
    description_markdown: `Sigue las respuestas en tiempo real en el panel de **[analítica de formularios](${lp('/features/form-analytics/')})**. Exporta los resultados a CSV o Google Sheets para analizarlos más a fondo. Usa los envíos parciales para ver las respuestas incompletas o abandonadas.`,
    cardImage: strapiImage('Component_925_1_ee09d93084.svg', 'Captura de los envíos parciales en Formester', 682, 522),
  },
]

const extrasTitle = [{ text: 'Funciones avanzadas para tus encuestas con IA', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Encuestas sin conexión',
    description_markdown: `¿Sin internet? No hay problema. Las personas pueden **[completar encuestas sin conexión](${lp('/features/offline-forms/')})**. Cuando vuelve la conexión, las respuestas se sincronizan automáticamente.`,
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
    description_markdown: `Cada encuesta tiene un **[código QR único](${lp('/features/qr-code-generator/')})**, así las personas pueden abrirla y completarla con solo escanearlo.`,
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
    description_markdown: `Envía automáticamente correos de confirmación, de agradecimiento o de seguimiento a quienes responden con la **[respuesta automática por correo](${lp('/features/autoresponder-email/')})**. También puedes recibir avisos al instante cuando llegan respuestas nuevas.`,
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
    description_markdown: `Conecta Google Sheets, Slack, HubSpot, Zapier y más para **[automatizar flujos de trabajo](${lp('/integrations/')})** y sacar conclusiones sin esfuerzo.`,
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
    body: 'Haz encuestas trimestrales de compromiso, eNPS, entrevistas de salida y seguimiento de la incorporación. Sube como PDF una descripción de puesto o el documento de valores, y la IA mantiene el mismo lenguaje durante todo el ciclo.',
    link: 'Plantilla de compromiso de empleados',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Valida tu posicionamiento y tus mensajes, mide el reconocimiento de marca y reúne opiniones después de una campaña. La IA reescribe las preguntas con el tono de tu marca para que no suenen a empresa de estudios de mercado.',
    link: 'Plantilla de reconocimiento de marca',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Gerentes de producto',
    body: 'Comprueba si una función es útil antes de crearla, valida nombres y encuentra la pregunta que tu hoja de ruta ya necesita. Pega un PRD y la encuesta llega a las personas correctas en menos de una hora.',
    link: 'Plantilla de opiniones de clientes',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Éxito del cliente',
    body: 'NPS, CSAT, puntuación de riesgo de cancelación y encuestas después de resolver un caso. La lógica condicional lleva automáticamente a detractores y promotores al seguimiento correcto.',
    link: 'Plantilla de satisfacción del cliente',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Investigación',
    body: 'Haz estudios de mercado, encuestas de selección de participantes y seguimiento de grupos a lo largo del tiempo. La IA te ayuda a evitar los cuatro sesgos más comunes (preguntas sugestivas, dobles, absolutas y prescriptivas) antes de publicar.',
    link: 'Plantilla de comportamiento del consumidor',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Docentes y capacitadores',
    body: 'Opiniones sobre el curso, evaluación de docentes, evaluación después de una capacitación y reflexión de fin de período. Convierte la misma encuesta en un quiz con un clic cuando necesites puntuar las respuestas.',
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
    desc: 'Un formulario de origen, más de 180 idiomas, siempre al día.',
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
    body: 'La IA de Formester genera preguntas adecuadas, mejora la estructura y crea encuestas listas para usar a partir de lo que le das.',
  },
  {
    header: '¿Puedo editar las preguntas de la encuesta que genera la IA?',
    body: 'Sí. Puedes personalizar las preguntas por completo, agregar otras y ajustar el diseño en cualquier momento.',
  },
  {
    header: '¿Es gratis crear encuestas con la IA de Formester?',
    body: 'Sí. Puedes usar gratis las funciones básicas de encuestas con IA. Las herramientas avanzadas están en los planes de pago.',
  },
  {
    header: '¿Puedo convertir mi encuesta en un quiz o una votación?',
    body: 'Sí, las dos cosas. En el mismo editor, una encuesta se convierte en un quiz con puntuación, con puntos ponderados, nota mínima y temporizador. Con un clic, se convierte en una votación de una sola pregunta para insertar en redes sociales o en un popover con pestaña lateral.',
  },
  {
    header: '¿Qué acepta el generador de encuestas con IA?',
    body: 'Tres cosas. Un prompt en texto simple (escribe lo que necesitas con tus palabras), una lista de preguntas (Formester las reordena, edita y estructura) o un PDF con el brief (la IA lee el archivo y redacta preguntas a partir de tu propio material). Hoy no acepta DOCX, PowerPoint, imágenes ni URL públicas.',
  },
  {
    header: '¿Qué tipos de preguntas genera la IA?',
    body: 'Opción múltiple, opción única y lista desplegable. Verdadero o falso se crea como opción única con Verdadero y Falso como las dos opciones. Las preguntas abiertas, las escalas, las calificaciones, el NPS y las fechas se agregan en el editor con un clic.',
  },
  {
    header: '¿Qué incluye realmente el plan gratuito?',
    body: 'Formularios ilimitados, respuestas ilimitadas, el generador de encuestas con IA, todos los tipos de campo, análisis de abandono y cobro de pagos. Las encuestas del plan gratuito muestran la marca de Formester. Puedes quitarla desde el plan Personal, por US$13 al mes (dólares estadounidenses).',
  },
  {
    header: '¿Qué hace Formester con los datos que le doy a la IA?',
    body: 'Los Datos del Cliente no se usan para entrenar modelos de IA, mostrar anuncios, hacer marketing ni alimentar analítica, según la sección 4.4 de nuestro DPA. El motor de IA es Google Gemini, que aparece en la lista de subencargados del mismo DPA. Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Los datos viajan por TLS, están cifrados en reposo y los de pago tienen una capa adicional de AES-256 a través de Stripe.',
  },
  {
    header: '¿Cómo comparto una encuesta creada con IA?',
    body: 'Tienes tres opciones: un enlace público (con contraseña opcional), un código QR (se descarga en PNG, JPEG o SVG y puedes cambiar el color) o un código para insertarla con seis diseños: estándar, ventana emergente, barra lateral, pestaña lateral, popover y pantalla completa. El enlace lo puedes enviar por correo, redes sociales o tu sitio web. La encuesta insertada funciona en Webflow, WordPress, Wix, Shopify, Canva o cualquier HTML propio.',
  },
  {
    header: '¿Puedo hacer una encuesta en otro idioma?',
    body: 'Sí. La traducción con IA admite más de 180 idiomas a partir de una sola encuesta, y las traducciones se mantienen al día si editas la original. También puedes traducir a mano campo por campo si quieres controlar por completo la redacción.',
  },
  {
    header: '¿Qué integraciones se activan automáticamente con cada respuesta nueva?',
    body: 'Nativas: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 y GTM. Los webhooks se activan cuando un envío se crea, se actualiza o se elimina. Zapier cubre todo lo demás con más de 1.000 apps. También puedes prellenar encuestas con datos de Google Sheets, Airtable, Notion, Excel y la mayoría de los CRM.',
  },
  {
    header: '¿Qué tan precisas son las preguntas de encuesta generadas con IA?',
    body: 'Un estudio de 2025 en BMC Medical Education encontró que el 22% de las preguntas redactadas con IA en las que hay que elegir la mejor respuesta se podía usar tal cual, el 47% necesitaba cambios menores y el 31% había que rehacerlo por completo. Otro estudio de 2025, en Current Psychology, encontró que cerca de dos tercios de las preguntas de encuesta generadas con IA mostraban buenas propiedades psicométricas (cargas factoriales superiores a 0,40) y que un tercio equivalía a instrumentos establecidos escritos por personas. Dicho con honestidad: la IA te da rápido un buen borrador. El editor te da una encuesta que vale la pena enviar.',
  },
  {
    header: '¿Se puede completar una encuesta sin conexión?',
    body: 'Sí. Con el modo sin conexión de Formester, las personas pueden completar una encuesta sin internet. Las respuestas se sincronizan automáticamente cuando el dispositivo se vuelve a conectar. Útil para trabajo de campo, encuestas en tiendas, congresos y recolección de datos en zonas rurales.',
  },
]

const cta = {
  title: [{ text: '¿Quieres crear tu próxima encuesta?' }],
  description: 'Accede a IA avanzada, formularios ilimitados y más. Consulta los detalles en la página de precios.',
  // Without a link the button opens the Spanish sign-up.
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
        'encuestas con IA, IA para crear encuestas, crear encuesta con IA, generador de encuestas con IA, preguntas para encuestas',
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
        'Generador de encuestas con IA gratuito que convierte un prompt, un PDF o una lista de preguntas en una encuesta que funciona. Edítala antes de publicar, envíala en más de 180 idiomas y recibe respuestas con o sin conexión.',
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
