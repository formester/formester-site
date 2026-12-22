<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Generar preguntas"
      placeholder="Pega apuntes de clase, un fragmento de una política o material de una capacitación. Generamos las preguntas a partir de lo que pegaste, no de lo que suponemos que es el tema."
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-three-real-inputs" aria-labelledby="fmstr-cmp-three-real-inputs-heading">
            <div class="fmstr-cmp-three-real-inputs__inner">
              <header class="fmstr-cmp-three-real-inputs__header">
                <span class="fmstr-cmp-three-real-inputs__eyebrow">En la práctica</span>
                <h2 id="fmstr-cmp-three-real-inputs-heading" class="fmstr-cmp-three-real-inputs__heading">
                  Míralo funcionar con tres ejemplos reales
                </h2>
                <p class="fmstr-cmp-three-real-inputs__intro">
                  Tres materiales de partida, tres exámenes distintos, la misma herramienta. Abajo están las primeras
                  preguntas que generó cada uno, traducidas del inglés. Haz clic para responder la versión completa.
                </p>
              </header>

              <div class="fmstr-cmp-three-real-inputs__grid">
                <div v-for="card in demoCards" :key="card.title" class="fmstr-cmp-three-real-inputs__wrap">
                  <article class="fmstr-cmp-three-real-inputs__card">
                    <header class="fmstr-cmp-three-real-inputs__card-head">
                      <span class="fmstr-cmp-three-real-inputs__kind">{{ card.kind }}</span>
                      <h3 class="fmstr-cmp-three-real-inputs__card-title">{{ card.title }}</h3>
                      <div class="fmstr-cmp-three-real-inputs__meta">
                        <span><strong>Fuente:</strong> {{ card.source }}</span>
                        <span><strong>Resultado:</strong> {{ card.output }}</span>
                      </div>
                      <div class="fmstr-cmp-three-real-inputs__pills">
                        <span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.count }}</strong> preguntas</span
                        ><span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.seconds }} s</strong> generación</span
                        >
                      </div>
                    </header>
                    <div class="fmstr-cmp-three-real-inputs__body">
                      <p class="fmstr-cmp-three-real-inputs__body-intro">{{ card.intro }}</p>
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-three-real-inputs__qn">
                        <div class="fmstr-cmp-three-real-inputs__qn-head">
                          <span class="fmstr-cmp-three-real-inputs__qn-num"
                            >Pregunta {{ i + 1 }} de {{ card.count }}</span
                          >
                          <div class="fmstr-cmp-three-real-inputs__qn-tags">
                            <span
                              class="fmstr-cmp-three-real-inputs__qn-tag"
                              :class="
                                q.options
                                  ? 'fmstr-cmp-three-real-inputs__qn-tag--mcq'
                                  : 'fmstr-cmp-three-real-inputs__qn-tag--short'
                              "
                              >{{ q.options ? 'Opción múltiple' : 'Respuesta corta' }}</span
                            >
                          </div>
                        </div>
                        <p class="fmstr-cmp-three-real-inputs__qn-text">{{ q.text }}</p>
                        <ul v-if="q.options" class="fmstr-cmp-three-real-inputs__qn-opts">
                          <li
                            v-for="(option, j) in q.options"
                            :key="option"
                            class="fmstr-cmp-three-real-inputs__qn-opt"
                            :class="{ 'fmstr-cmp-three-real-inputs__qn-opt--correct': j === q.correct }"
                          >
                            <span class="fmstr-cmp-three-real-inputs__qn-letter">{{ 'ABCD'[j] }}</span
                            ><span class="fmstr-cmp-three-real-inputs__qn-bullet"><IconCheck /></span>{{ option }}
                          </li>
                        </ul>
                        <template v-else>
                          <div class="fmstr-cmp-three-real-inputs__qn-short-input">{{ q.input }}</div>
                          <div class="fmstr-cmp-three-real-inputs__qn-answer-note">
                            <IconCheck />
                            <span><strong>Respuesta modelo:</strong> {{ q.answer }}</span>
                          </div>
                        </template>
                      </div>
                    </div>
                    <footer class="fmstr-cmp-three-real-inputs__foot">
                      <span class="fmstr-cmp-three-real-inputs__more"
                        ><strong>{{ card.moreCount }}</strong> {{ card.moreText }}</span
                      >
                    </footer>
                  </article>
                  <a class="fmstr-cmp-three-real-inputs__btn" :href="m.links.signup">
                    Hacer el examen completo (en inglés) <ArrowRight aria-hidden="true" />
                  </a>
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
          <section class="fmstr-cmp-inputs" aria-labelledby="fmstr-cmp-inputs-heading">
            <div class="fmstr-cmp-inputs__inner">
              <header class="fmstr-cmp-inputs__header">
                <span class="fmstr-cmp-inputs__eyebrow">De un vistazo</span>
                <h2 id="fmstr-cmp-inputs-heading" class="fmstr-cmp-inputs__heading">
                  Material de partida y tipos de preguntas
                </h2>
                <p class="fmstr-cmp-inputs__subhead">Lo que puedes darle a la IA y lo que te devuelve.</p>
              </header>

              <div class="fmstr-cmp-inputs__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs__row">
                  <div class="fmstr-cmp-inputs__label">
                    <span class="fmstr-cmp-inputs__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs__label-text">
                      <span class="fmstr-cmp-inputs__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs__body">
                    <p class="fmstr-cmp-inputs__desc">{{ row.desc }}</p>
                    <div v-if="row.pills" class="fmstr-cmp-inputs__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs__pill">{{ pill }}</span>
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
          <section class="fmstr-cmp-tc-quality-control" aria-labelledby="fmstr-cmp-tc-quality-control-heading">
            <div class="fmstr-cmp-tc-quality-control__container">
              <div class="fmstr-cmp-tc-quality-control__inner">
                <div class="fmstr-cmp-tc-quality-control__text">
                  <span class="fmstr-cmp-tc-quality-control__eyebrow">Calidad de las preguntas</span>
                  <h2 id="fmstr-cmp-tc-quality-control-heading" class="fmstr-cmp-tc-quality-control__heading">
                    Exámenes con preguntas listas para usar, sin revisarlas línea por línea
                  </h2>
                  <div class="fmstr-cmp-tc-quality-control__body">
                    <p>
                      Cuando la IA redacta un examen, elige el tipo adecuado para cada pregunta, escribe distractores
                      creíbles en lugar de opciones de relleno y define la clave de respuestas sobre la marcha. Las
                      preguntas de opción múltiple tienen cuatro opciones, de las que dos son candidatas reales, no una
                      correcta y tres bromas. Las de respuesta corta llevan un criterio claro de lo que se acepta. Las
                      de verdadero o falso evitan la trampa de la doble negación. Son las pequeñas decisiones que quien
                      diseña un examen suele tomar a mano en cada pregunta.
                    </p>
                    <p>
                      Cada borrador llega al editor de Formester, nunca como un resultado cerrado. Reescribe el
                      enunciado, cambia un distractor, ajusta la dificultad, vuelve a generar una sola pregunta o
                      corrige la clave de respuestas. La IA se encarga del 80% más obvio, y en el editor tú aplicas tu
                      criterio al 20% restante.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-tc-quality-control__card">
                  <span class="fmstr-cmp-tc-quality-control__pill">De qué se encarga la IA automáticamente</span>
                  <h3 class="fmstr-cmp-tc-quality-control__card-title">Cinco decisiones que no tienes que tomar</h3>
                  <ul class="fmstr-cmp-tc-quality-control__list">
                    <li v-for="check in qualityChecks" :key="check.name" class="fmstr-cmp-tc-quality-control__item">
                      <IconCheck class="fmstr-cmp-tc-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-tc-quality-control__item-text"
                        ><strong>{{ check.name }}</strong
                        >{{ check.text }}</span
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

    <FeatureShowcase
      description="Crea y publica rápidamente un examen completo con IA. Sigue estos pasos sencillos para generar preguntas, personalizar tu examen y empezar a recibir respuestas sin trabajo manual."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-why-pick-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Por qué Formester</span>
                <h2 id="fmstr-cmp-tc-why-pick-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Por qué docentes y capacitadores eligen Formester como generador de exámenes con IA
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Esto es lo que obtienes al crear un test o un examen con Formester.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconShieldCheck :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Generador de exámenes con IA en el plan Free</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Genera un examen completo con un prompt, el PDF de un temario o una lista de preguntas antes de
                    decidir si quieres pagar. También puedes
                    <a :href="lp('/ai-form-generator/#ai-form-builder')"
                      >convertir ese mismo material en un formulario editable con IA</a
                    >. Sin tarjeta de crédito y sin período de prueba que venza.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconCheckboxTick :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">La clave de respuestas se crea con las preguntas</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    La calificación se prepara al mismo tiempo que las preguntas. Edita un enunciado, cambia un
                    distractor o corrige la clave ahí mismo. La puntuación se calcula al enviar. Sin hojas de cálculo,
                    sin rúbricas a mano y sin rehacer la hoja de respuestas a medianoche antes de la clase.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconRowsStack :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Varios tipos de preguntas en un mismo examen</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Opción múltiple, verdadero o falso, lista desplegable y respuesta corta caben en el mismo examen. La
                    IA elige el tipo adecuado para cada pregunta en lugar de poner 20 de opción múltiple seguidas.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPenLine :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Todos los borradores se pueden editar</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Lo que genera la IA es el primer borrador, nunca la última palabra. Reescribe un enunciado, vuelve a
                    generar una pregunta, cambia la dificultad, sustituye un distractor o parte de una plantilla. Nada
                    queda fijo.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPathRoute :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Recorridos según la puntuación con lógica condicional</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Lleva a material de refuerzo a quien saque menos de 60%, a
                    <a :href="lp('/blog/how-to-pre-fill-forms-for-certificates-and-feedback/')"
                      >un certificado (en inglés)</a
                    >
                    a quien apruebe y al siguiente módulo a quien lo haga perfecto. El plan Personal incluye toda la
                    lógica condicional.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconMessageCircle :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Los datos de los estudiantes son solo de los estudiantes</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Las respuestas de los exámenes no se usan para entrenar modelos de IA, mostrar anuncios ni alimentar
                    analítica. Está escrito en la sección 4.4 de nuestro DPA. Cumplimos con el RGPD, el RGPD del Reino
                    Unido y la CCPA. Datos cifrados en reposo, TLS en tránsito y listos para auditoría a pedido.
                  </p>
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
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-exam-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Creador de exámenes</span>
                <h2 id="fmstr-cmp-tc-exam-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Úsalo como un examen, no solo como un quiz
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Un quiz de práctica puede ser informal. Un examen parcial o de certificación, no. Cuando la nota
                  cuenta, necesitas un reloj, una forma justa de tratar las respuestas al azar y un horario fijo para
                  hacerlo. Formester te da todo eso en el mismo examen que acabas de generar. ¿Quieres un quiz de
                  práctica más ligero? Prueba el <a :href="lp('/ai-quiz-maker/')">creador de quizzes con IA</a>.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Un temporizador que empieza donde tú quieras</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Activa <strong>Envíos con tiempo límite</strong> en la configuración del formulario y da dos horas,
                    40 minutos o el tiempo que necesites. Elige la página en la que empieza a correr el reloj, para que
                    la página de instrucciones no consuma tiempo del examen.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Puntos negativos por responder al azar</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Dale un punto a la opción correcta y resta uno por la incorrecta. Quien responde al azar pierde
                    puntos, así que la nota muestra lo que realmente sabe.
                    <a
                      :href="
                        lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')
                      "
                      >Mira cómo configurar un examen con tiempo y puntos negativos (en inglés)</a
                    >.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Secciones y un horario fijo de examen</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Pon cada materia en su propia página, como matemáticas, ciencias e inglés. Después
                    <a :href="lp('/features/form-limiter/')">programa cuándo se abre y se cierra el examen</a>, para que
                    nadie entregue fuera de plazo. En ensayos y respuestas cortas, la
                    <a :href="lp('/ai-grading-software/')">calificación con IA</a> sugiere una puntuación que puedes
                    aceptar o cambiar.
                  </p>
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
          <section class="fmstr-cmp-who-uses-formester" aria-labelledby="fmstr-cmp-who-uses-formester-heading">
            <div class="fmstr-cmp-who-uses-formester__inner">
              <header class="fmstr-cmp-who-uses-formester__header">
                <h2 id="fmstr-cmp-who-uses-formester-heading" class="fmstr-cmp-who-uses-formester__heading">
                  Quién usa el generador de exámenes con IA de Formester
                </h2>
                <p class="fmstr-cmp-who-uses-formester__subhead">
                  Cada examen tiene una función. Así encaja Formester en las que más vemos. Las plantillas están en
                  inglés.
                </p>
              </header>

              <div class="fmstr-cmp-who-uses-formester__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-uses-formester__card">
                  <span class="fmstr-cmp-who-uses-formester__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-uses-formester__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-who-uses-formester__desc">{{ team.desc }}</p>
                  <a v-if="team.cta" class="fmstr-cmp-who-uses-formester__cta" :href="lp(team.path)">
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
          <section class="fmstr-cmp-tc-api-mcp" aria-labelledby="fmstr-cmp-tc-api-mcp-title">
            <div class="fmstr-cmp-tc-api-mcp__container">
              <header class="fmstr-cmp-tc-api-mcp__header">
                <span class="fmstr-cmp-tc-api-mcp__eyebrow">Para desarrolladores</span>
                <h2 id="fmstr-cmp-tc-api-mcp-title" class="fmstr-cmp-tc-api-mcp__title">
                  Los resultados de tus exámenes, listos para la IA que ya usas
                </h2>
                <p class="fmstr-cmp-tc-api-mcp__intro">
                  Puedes obtener los resultados con nuestro servidor MCP, o con la API REST en el plan Business, así que
                  las notas no se quedan en un CSV. Lleva los resultados a tu LMS. Envía los datos de cada pregunta a un
                  copiloto para la enseñanza.
                </p>
              </header>

              <div class="fmstr-cmp-tc-api-mcp__grid">
                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">
                    Conecta Formester con Claude, ChatGPT o cualquier modelo compatible con MCP
                  </h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Agentes propios</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Conecta Formester con cualquier modelo compatible con MCP y deja que lea directamente los resultados
                    de tus exámenes. Pregúntale a Claude “¿qué preguntas les costaron más a los estudiantes este
                    período?”, o haz que un agente propio agrupe a los participantes por rango de puntuación y prepare
                    un plan de refuerzo para el 25% con las notas más bajas.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Leer la documentación de MCP (en inglés) →</a
                  >
                </article>

                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge fmstr-cmp-tc-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">O desarrolla directamente sobre la API REST</h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Token de autoservicio</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Plan Business o superior</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Envía las notas a tu LMS, lleva el rendimiento por pregunta a tu libro de calificaciones o crea tu
                    propio proceso de analítica que señale a los estudiantes con dificultades. Obtén tu token en
                    app.formester.com/api en dos clics. Sin tickets de soporte y sin esperas.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Leer la documentación de la API (en inglés) →</a
                  >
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
                      Cuando subes un PDF, pegas un prompt o generas un examen, ese contenido se usa para generar tu
                      examen y para nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del
                      Cliente para analítica, publicidad, marketing ni entrenamiento de productos. La integración con
                      Google Gemini que usamos para las funciones de IA tiene el mismo límite.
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
                    Sección 4.4 del Data Processing Agreement (DPA) de Formester. Traducido del inglés.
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

    <CallToActionSection class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-from-formester" aria-labelledby="fmstr-cmp-more-from-formester-heading">
            <div class="fmstr-cmp-more-from-formester__inner">
              <header class="fmstr-cmp-more-from-formester__header">
                <h2 id="fmstr-cmp-more-from-formester-heading" class="fmstr-cmp-more-from-formester__heading">
                  Más de Formester para docentes y capacitadores
                </h2>
                <p class="fmstr-cmp-more-from-formester__subhead">
                  Crea algo más que exámenes. Plantillas y guías para completar tus evaluaciones. Las plantillas están
                  en inglés.
                </p>
              </header>

              <div class="fmstr-cmp-more-from-formester__grid">
                <a
                  v-for="link in moreLinks"
                  :key="link.path"
                  class="fmstr-cmp-more-from-formester__card"
                  :href="lp(link.path)"
                >
                  <span class="fmstr-cmp-more-from-formester__icon" aria-hidden="true">
                    <component :is="link.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-more-from-formester__label">{{ link.label }}</span>
                  <ArrowRight :size="18" class="fmstr-cmp-more-from-formester__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqWithCategories :title="faqTitle" :categories="faqCategories" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqWithCategories from '@/components/features/FaqWithCategories.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBookOpen from '@/components/icons/IconBookOpen.vue'
import IconBriefcase from '@/components/icons/IconBriefcase.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCoach from '@/components/icons/IconCoach.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconListBullets from '@/components/icons/IconListBullets.vue'
import IconMessageCircle from '@/components/icons/IconMessageCircle.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconPenLine from '@/components/icons/IconPenLine.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconShieldCheck from '@/components/icons/IconShieldCheck.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconTableLayout from '@/components/icons/IconTableLayout.vue'
import IconTranslate from '@/components/icons/IconTranslate.vue'
import IconUploadTray from '@/components/icons/IconUploadTray.vue'
import IconUserCheck from '@/components/icons/IconUserCheck.vue'
import { USER_COUNT } from '@/constants/userCount.es'
import * as englishPlans from '@/constants/plan'

const m = useMessages()
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/generador-de-examenes/'
const TITLE = 'Generador de exámenes y tests con IA gratis | Formester'
const DESCRIPTION =
  'Generador de exámenes con IA gratis: convierte un PDF, tus apuntes o un prompt en un test con clave de respuestas, puntos negativos y calificación automática.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Generador de exámenes y tests con IA: de un PDF o un prompt a', highlight: false, color: '#000000' },
  { text: 'un examen con puntuación', highlight: true, color: '#000000' },
]
const heroDescription =
  'Crea un test o un examen online. Sube un PDF o tus apuntes, o escribe un prompt como “examen de cumplimiento de RR. HH., 15 preguntas, a partir de la política adjunta”. En segundos tienes un examen completo con la clave de respuestas escrita, listo para ponerle tiempo, calificarlo y compartirlo.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Examen de biología',
    text: 'Crea un examen de biología sobre la célula con 20 preguntas de opción múltiple y 5 de respuesta corta.',
  },
  {
    label: 'Examen de cumplimiento',
    text: 'Crea un examen de cumplimiento de recursos humanos con 15 preguntas y calificación automática.',
  },
  {
    label: 'Prueba de JavaScript',
    text: 'Crea una prueba de JavaScript de 30 minutos para un proceso de selección, con 8 preguntas de opción múltiple y calificación automática.',
  },
]
const heroFooterItems = [
  { text: 'Crea exámenes en segundos' },
  { text: 'Sin configuración técnica' },
  { text: `Lo usan más de ${USER_COUNT} docentes, capacitadores y equipos de formación` },
]

const trustbadgesTitle = [
  {
    text: `Más de ${USER_COUNT} empresas, docentes y profesionales de marketing de todo el mundo confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Example tests: the first questions of each, translated from the English page. `correct` is the
// index of the right option; questions without options are open questions with a model answer.
const demoCards = [
  {
    kind: 'Clase',
    title: 'Examen parcial de biología: la célula',
    seconds: 42,
    source: 'Prompt simple de IA',
    output: '20 preguntas de opción múltiple y 5 de respuesta corta',
    count: 25,
    intro:
      'Vista previa de las tres primeras preguntas. El examen completo tiene 20 preguntas de opción múltiple y 5 de respuesta corta, con clave de respuestas y puntos por pregunta.',
    questions: [
      {
        text: '¿Qué orgánulo es el principal responsable de producir el ATP de la célula mediante la fosforilación oxidativa?',
        options: ['El núcleo', 'La mitocondria', 'El aparato de Golgi', 'El retículo endoplasmático liso'],
        correct: 1,
      },
      {
        text: 'Se coloca una célula vegetal en agua destilada y se observa que se hincha, pero no estalla. ¿Qué estructura lo explica mejor?',
        options: [
          'La membrana plasmática',
          'La vacuola central',
          'La pared celular rígida de celulosa',
          'La envoltura del cloroplasto',
        ],
        correct: 2,
      },
      {
        text: 'Explica cómo se relaciona la estructura plegada de la membrana interna de la mitocondria con su función en la producción de ATP. De dos a tres oraciones.',
        input:
          'Aquí escriben su respuesta los estudiantes. La revisión asistida por IA sugiere una puntuación según la rúbrica.',
        answer:
          'Las crestas pliegan la membrana interna, de modo que su superficie es grande en relación con el volumen. Así caben más complejos de la cadena de transporte de electrones y más ATP sintasa, y cada mitocondria produce más ATP.',
      },
    ],
    moreCount: '22 preguntas más',
    moreText: 'en el examen completo, incluidas cuatro más de respuesta corta.',
  },
  {
    kind: 'Empresa',
    title: 'Examen de cumplimiento de RR. HH. contra el acoso',
    seconds: 28,
    source: 'Prompt simple de IA',
    output: '20 preguntas de opción múltiple y 5 de respuesta corta',
    count: 25,
    intro:
      'Vista previa de las tres primeras preguntas. El examen completo tiene 20 preguntas de opción múltiple y 5 de respuesta corta, y se califica automáticamente con la clave de respuestas.',
    questions: [
      {
        text: '¿Cuál de las siguientes opciones describe mejor el acoso laboral según una política habitual de empresa?',
        options: [
          'Un único cumplido amable sobre la presentación de un colega',
          'Comentarios repetidos y no deseados sobre la apariencia o la identidad de un colega',
          'Preguntarle a un colega cómo estuvo su fin de semana',
          'No estar de acuerdo con el enfoque de un colega en una reunión',
        ],
        correct: 1,
      },
      {
        text: 'Si presencias algo que crees que es acoso en el trabajo, el primer paso recomendado es:',
        options: [
          'Enfrentar a solas a la persona señalada',
          'Publicar el incidente en una red social pública',
          'Denunciarlo por el canal interno designado',
          'Esperar a ver si la conducta se repite antes de actuar',
        ],
        correct: 2,
      },
      {
        text: 'Una líder de equipo escucha a una de las personas a su cargo hacer repetidamente comentarios no deseados sobre el acento de un colega. Describe, en orden, los dos pasos que debería seguir. De dos a tres oraciones.',
        input:
          'Aquí escriben su respuesta los empleados. La revisión asistida por IA sugiere una puntuación y RR. HH. puede cambiarla antes de publicar los resultados.',
        answer:
          'Primero, detener la conducta en el momento: nombrarla y pedir que pare. Segundo, denunciarla por el canal interno designado en el plazo de un día hábil para que RR. HH. pueda investigar.',
      },
    ],
    moreCount: '22 preguntas más',
    moreText: 'en el examen completo, incluidas cuatro más de respuesta corta.',
  },
  {
    kind: 'Entrenamiento',
    title: 'Fútbol sub-15: repaso después del entrenamiento',
    seconds: 11,
    source: 'Notas pegadas de una semana de entrenamiento',
    output: '10 preguntas de opción múltiple, 5 minutos',
    count: 10,
    intro:
      'Vista previa de las tres primeras preguntas. El quiz completo tiene 10 preguntas de opción múltiple y cinco minutos de tiempo, y está pensado para ver quién entendió los conceptos tácticos de la semana.',
    questions: [
      {
        text: 'En un 4-3-3, la tarea principal de los dos extremos en juego abierto es:',
        options: [
          'Defender el centro del campo cuando perdemos la posesión',
          'Retroceder solo en las jugadas a balón parado',
          'Abrir la defensa rival hacia las bandas y enviar centros al área',
          'Sumarse a la línea de cuatro para formar una de cinco',
        ],
        correct: 2,
      },
      {
        text: 'En el ejercicio de presión del miércoles, la señal para que los tres de arriba presionaran a la defensa rival era:',
        options: [
          'Cada vez que el portero rival tiene el balón',
          'Un pase atrás a un defensa o un mal primer control',
          'Cuando el delantero rival baja a recibir',
          'Siempre que el árbitro pita',
        ],
        correct: 1,
      },
      {
        text: 'Recibes el balón en tu propio campo y dos rivales te presionan al mismo tiempo. Según los puntos trabajados esta semana, la primera opción debería ser:',
        options: [
          'Echarlo fuera para volver a empezar con un saque de banda',
          'Intentar regatear a los dos rivales',
          'Hacer una pared con el compañero libre más cercano para superar la presión',
          'Lanzar un balón largo sin importar dónde están los compañeros',
        ],
        correct: 2,
      },
    ],
    moreCount: '7 preguntas más',
    moreText: 'en el quiz completo, cada una ligada a un ejercicio que hizo el equipo esta semana.',
  },
]

const inputRows = [
  {
    icon: IconUploadTray,
    name: 'Qué puedes subir',
    meta: 'Material de partida',
    desc: 'PDF, imágenes (PNG, JPG, GIF o WebP), un prompt o apuntes y preguntas que pegues. Hasta 10 archivos a la vez. Cada archivo puede pesar 10 MB en el plan Free y 25 MB en Personal y Business.',
    pills: ['PDF', 'Imágenes', 'Prompt', 'Texto pegado'],
  },
  {
    icon: IconListBullets,
    name: 'Qué tipos de preguntas recibes',
    meta: 'Formatos de salida',
    desc: 'La IA escribe preguntas de opción múltiple, verdadero o falso, lista desplegable y selección de imágenes, y todas se califican automáticamente. En el mismo examen puedes agregar preguntas de completar espacios, de respuesta corta y abiertas. Define los puntos y revisa la clave de respuestas antes de publicar.',
    pills: [
      'Opción múltiple',
      'Verdadero o falso',
      'Completar espacios',
      'Respuesta corta',
      'Lista desplegable',
      'Selección de imágenes',
      'Abierta',
    ],
  },
  {
    icon: IconTranslate,
    name: 'Idiomas',
    meta: 'Resultado',
    desc: 'Muchos idiomas, entre ellos inglés, español, francés, hindi, árabe, mandarín, japonés, alemán, portugués y turco.',
  },
]

const qualityChecks = [
  {
    name: 'Distractores creíbles',
    text: ' en cada pregunta de opción múltiple, en lugar de opciones de relleno que se descartan a simple vista.',
  },
  {
    name: 'Clave de respuestas definida al escribir las preguntas',
    text: ', para que no tengas que rehacerla después de editarlas.',
  },
  {
    name: 'Mezcla de dificultad',
    text: ' en todo el examen (fácil, media y difícil), para que las notas se distribuyan como en un examen de verdad.',
  },
  {
    name: 'Variedad de preguntas',
    text: ' entre opción múltiple, verdadero o falso y respuesta corta, en lugar de 20 de opción múltiple seguidas.',
  },
  {
    name: 'Palabras que dan pistas, señaladas',
    text: ' (“siempre”, “nunca”, “todas las anteriores”), porque delatan la respuesta antes de leer las opciones.',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Cómo crear un examen en segundos', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Genera el examen con IA',
    description_markdown:
      'Inicia sesión, haz clic en **Nuevo formulario** y elige **Quiz con IA**. Escribe tu prompt, por ejemplo “Genera un examen sobre el cambio climático”, y haz clic en **Generar**.',
    cardImage: strapiImage(
      `${S3}Component_960_490ea62b2d.png`,
      'Captura del creador de quizzes con IA de Formester',
      682,
      521,
    ),
  },
  {
    id: 2,
    title: 'Personaliza tu examen',
    description_markdown: `Edita el diseño, agrega o quita preguntas, o cambia el tipo de pregunta. Puedes **[insertar imágenes y videos (en inglés)](${lp('/blog/how-to-upload-photo-to-online-form/')})**, o preguntas de verdadero o falso y de opción múltiple.`,
    cardImage: strapiImage(
      `${S3}Component_962_333e109cae.png`,
      'Captura del editor de formularios de Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Diseña tu examen',
    description_markdown: `Revisa el resultado. Vuelve a generar una sola pregunta, cambia un distractor, corrige una respuesta o ajusta los puntos. Agrega una introducción, un límite de tiempo, una nota mínima y lógica condicional. Aplica un [tema ya preparado](${lp('/features/branding-kit/')}) de tu kit de marca para que el examen parezca de tu escuela y no de un software genérico.`,
    cardImage: strapiImage(
      `${S3}Component_963_97f9f9c3f3.png`,
      'Captura de la pantalla de diseño de Formester',
      682,
      521,
    ),
  },
  {
    id: 4,
    title: 'Configura la puntuación o los resultados',
    description_markdown: `Para automatizar la puntuación, ve a la pestaña **“Avanzado”**. Usa la función **“Quiz con puntuación”** para asignar puntos a cada respuesta de cada pregunta.\n\nSi quieres mostrar páginas de agradecimiento distintas según las respuestas, usa la función **[“Quiz de resultados” (en inglés)](${lp('/blog/how-to-create-an-outcome-quiz/')})**.`,
    cardImage: strapiImage(
      `${S3}Component_964_71104b60cc.png`,
      'Captura de la configuración de puntos de Formester',
      682,
      521,
    ),
  },
  {
    id: 5,
    title: 'Publica y comparte',
    description_markdown: `Cuando te guste el diseño y el funcionamiento del examen, haz clic en **Publicar**. Después ve a la pestaña **Compartir** para ajustar las opciones.\n\nAhí puedes **[limitar la fecha, la hora y la cantidad de envíos](${lp('/features/form-limiter/')})**. Para compartir el examen, solo copia el enlace y envíalo a quienes lo van a hacer por redes sociales.`,
    cardImage: strapiImage(
      `${S3}Component_965_30b36ae0c5.png`,
      'Captura de la pantalla para publicar en Formester',
      682,
      521,
    ),
  },
  {
    id: 6,
    title: 'Analiza los resultados',
    description_markdown: `Para analizar los resultados, ve a la pestaña **Resultados** y consulta las respuestas de los participantes. Después puedes exportarlas a un archivo CSV o **[conectar Google Sheets](${lp('/integrations/google-sheets/')})**.`,
    cardImage: strapiImage(`${S3}Component_966_de4d539da9.png`, 'Captura de la analítica de Formester', 682, 521),
  },
]

const teams = [
  {
    icon: IconMortarboard,
    title: 'Docentes y profesores universitarios',
    desc: 'Sube el capítulo que acabas de enseñar. Sal con un examen parcial de veinte preguntas, etiquetado según la taxonomía de Bloom y vinculado a los números de página que subiste. Expórtalo a Google Forms, Canvas o Moodle antes de que suene el timbre.',
    cta: 'Ver nuestras plantillas de quiz',
    path: '/templates/categories/quizzes/',
  },
  {
    icon: IconBriefcase,
    title: 'Capacitación en empresas',
    desc: 'Sube la política contra el acoso de cuarenta páginas que nadie lee. Recibe un examen de cumplimiento de quince preguntas escrito de verdad a partir de la política, no de una plantilla genérica. Cambia las preguntas según el puesto, califica automáticamente y envía el aprobado o no aprobado directo a tu LMS para que RR. HH. no tenga que perseguir a nadie.',
    cta: 'Ver nuestras plantillas de formularios de capacitación',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    title: 'Reclutamiento y selección',
    desc: 'Evalúa candidatos con una prueba de habilidades específica para el puesto, creada a partir de tu descripción del puesto o tu rúbrica de entrevista. Califica las respuestas cortas con revisión asistida por IA. Haz tu preselección en una sola vista.',
    cta: 'Ver nuestras plantillas de evaluación de habilidades',
    path: '/templates/categories/analysis-and-assessment/',
  },
  {
    icon: IconCoach,
    title: 'Coaches y bootcamps',
    desc: 'Sube las notas de la sesión de la semana. Recibe una comprobación de diez preguntas para compartir por Slack o WhatsApp y sigue en vivo quién la termina. Vas a detectar a las dos personas que no entendieron el mismo concepto antes de la práctica de la próxima semana.',
  },
  {
    icon: IconBookOpen,
    title: 'Estudiantes y autodidactas',
    desc: 'Pega los apuntes de una semana de clases. Recibe un examen de práctica con explicaciones. Puedes repetirlo, cambiar el orden de las preguntas y marcar las que todavía respondes mal. Gratis para siempre en el plan básico.',
  },
]

const extrasTitle = [{ text: 'Hecho para el día del examen, no para el día de la demo', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Respuesta automática por correo',
    description_markdown: `Con la **[respuesta automática por correo](${lp('/features/autoresponder-email/')})** puedes enviar automáticamente avisos personalizados por correo SMTP a quienes hacen el examen.\n\nTambién puedes configurar tu propio correo para recibir avisos al instante cuando llegan envíos nuevos.`,
    cardImage: strapiImage(
      `${S3}auto_responder_01eff49b50.svg`,
      'Captura de la respuesta automática por correo de Formester',
      632,
      500,
    ),
  },
  {
    id: 2,
    title: 'Generador de códigos QR',
    description_markdown: `Si quieres crear un código QR único para este examen, usa el **[generador de códigos QR integrado](${lp('/features/qr-code-generator/')})** y compártelo con los demás.\n\nEncuentras esta función en la configuración de **“Compartir”**. Solo descarga el código QR generado y compártelo con quienes hacen el examen.`,
    cardImage: {
      imageAlt: 'Captura del generador de códigos QR de Formester',
      imageUrl: `${S3}Component_925_3_badbf13f4c.png`,
      image: null,
    },
  },
  {
    id: 3,
    title: 'Funciona sin conexión cuando falla el wifi',
    description_markdown: `Activa los [formularios sin conexión](${lp('/features/offline-forms/')}) y el examen sigue funcionando aunque se caiga internet. Los envíos quedan en cola en el dispositivo y se sincronizan en cuanto vuelve la conexión. Útil para capacitaciones en campo, evaluaciones fuera de la oficina y cualquier salón donde el router elige el peor momento para fallar.`,
    cardImage: strapiImage(
      `${S3}offiline_forms_hero_illustration_d85eb96a5d.svg`,
      'Captura de la función sin conexión de Formester',
      484,
      433,
    ),
  },
  {
    id: 4,
    title: 'Control de envíos pensado para el horario real de una clase',
    description_markdown: `Define el horario exacto en que tu examen está disponible y limita el total de envíos para que no te llegue una avalancha después del timbre. La [verificación de correo](${lp('/features/email-verification/')}) comprueba que cada envío venga de una dirección real que esperas. La protección contra spam bloquea los bots antes de que ocupen un lugar.`,
    cardImage: strapiImage(
      `${S3}Share_and_Track_Formester_Quiz_Generator_73dd55145a.png`,
      'Control de envíos pensado para el horario real de una clase',
      1582,
      1138,
    ),
  },
]

const testimonialsHeading = [{ text: 'Qué opinan los usuarios de Formester', highlight: false }]
// Translated from the English reviews on pages/test-creator.vue (same wording as the other Spanish
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace bien lo que tiene que hacer.',
  },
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
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
  },
]

const moreLinks = [
  {
    icon: IconShieldTick,
    label: 'Nuestro creador de quizzes con calificación automática',
    path: '/features/quiz-maker-features/',
  },
  { icon: IconListBullets, label: 'Crear encuestas y cuestionarios online', path: '/questionnaire-maker/' },
  { icon: IconTableLayout, label: 'Plantillas de quiz listas para usar', path: '/templates/categories/quizzes/' },
  {
    icon: IconMortarboard,
    label: 'Formularios para escuelas y universidades',
    path: '/templates/categories/academic-educational-forms/',
  },
  {
    icon: IconBriefcase,
    label: 'Formularios de capacitación',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    label: 'Plantilla de evaluación de habilidades de empleados',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconBookOpen,
    label: 'Los mejores creadores de quizzes para docentes (en inglés)',
    path: '/blog/best-online-quiz-maker-for-teachers/',
  },
  {
    icon: IconCompass,
    label: 'Formester para capacitación y evaluaciones',
    path: '/use-case/formester-for-training-and-assessments/',
  },
]

const faqTitle = [{ text: 'Preguntas frecuentes', highlight: false }]
// FaqWithCategories renders body_markdown when it's set and falls back to body. The structured data
// below always uses the plain body.
const faqCategories = [
  {
    title: [{ text: 'Preguntas generales' }],
    faqList: [
      {
        header: '¿Qué es un generador de exámenes con IA?',
        body: 'Un generador de exámenes con IA es una herramienta que te ayuda a crear exámenes completos automáticamente. Solo escribes un tema o un prompt corto, y el sistema crea las preguntas, las opciones y las reglas de puntuación por ti. Ahorra tiempo y te evita escribir cada pregunta a mano.',
      },
      {
        header: '¿Puedo usar Formester para crear exámenes?',
        body: 'Sí. Genera las preguntas a partir de tu temario, tus apuntes o un PDF y divide el examen en secciones de una página cada una. Define un límite de tiempo, agrega puntos negativos si quieres desalentar las respuestas al azar y programa cuándo se abre y se cierra el examen. Formester califica las preguntas objetivas al enviar, y la calificación con IA ayuda con las respuestas escritas.',
        body_markdown: `Sí. Genera las preguntas a partir de tu temario, tus apuntes o un PDF y divide el examen en secciones de una página cada una. Define un límite de tiempo, agrega puntos negativos si quieres desalentar las respuestas al azar y [programa cuándo se abre y se cierra el examen](${lp('/features/form-limiter/')}). Formester califica las preguntas objetivas al enviar, y la [calificación con IA](${lp('/ai-grading-software/')}) ayuda con las respuestas escritas.`,
      },
      {
        header: '¿Hay un creador de exámenes online gratis para docentes?',
        body: 'Sí. Empezar con Formester es gratis. Los docentes pueden generar un examen a partir de apuntes o un PDF, dividirlo en secciones y compartirlo como un enlace. Las preguntas objetivas se califican automáticamente, y la calificación con IA sugiere puntuaciones para las respuestas escritas. El temporizador está en los planes Personal y Business.',
        body_markdown: `Sí. Empezar con Formester es gratis. Los docentes pueden generar un examen a partir de apuntes o un PDF, dividirlo en secciones y compartirlo como un enlace. Las preguntas objetivas se califican automáticamente, y la [calificación con IA](${lp('/ai-grading-software/')}) sugiere puntuaciones para las respuestas escritas. El temporizador está en los planes Personal y Business.`,
      },
      {
        header: '¿Cuál es la diferencia entre un examen y un quiz?',
        body: 'Un quiz suele ser corto y tener poco peso. Un test o examen cuenta para la nota, así que necesita un temporizador, reglas de puntuación y un horario fijo. Con Formester puedes hacer los dos. Para quizzes de práctica cortos, mira el creador de quizzes con IA.',
        body_markdown: `Un quiz suele ser corto y tener poco peso. Un test o examen cuenta para la nota, así que necesita un temporizador, reglas de puntuación y un horario fijo. Con Formester puedes hacer los dos. Para quizzes de práctica cortos, mira el [creador de quizzes con IA](${lp('/ai-quiz-maker/')}).`,
      },
      {
        header: '¿Cómo funciona un generador de exámenes con IA?',
        body: 'Escribes un tema, como “examen de álgebra básica” o “quiz de seguridad laboral”. La IA analiza lo que escribiste y genera preguntas relevantes con opciones de respuesta. Después puedes editar las preguntas, ajustar la dificultad, definir los puntos y publicar el examen.',
      },
      {
        header: '¿Quién puede usar una IA para hacer exámenes?',
        body: 'Docentes, estudiantes, capacitadores, equipos de RR. HH. y empresas. Le sirve a cualquiera que necesite evaluaciones rápidas, confiables y con puntuación automática.',
      },
      {
        header: '¿Puedo crear un test sin programar?',
        body: 'Sí. Puedes crear y publicar un test online completo sin escribir código. Todo funciona en una interfaz sencilla donde escribes un tema, revisas las preguntas generadas y personalizas lo que necesites.',
      },
      {
        header: '¿Qué formatos de archivo puedo subir?',
        body: 'Puedes subir PDF e imágenes (PNG, JPG, GIF o WebP), hasta 10 archivos a la vez. Cada archivo puede pesar 10 MB en el plan Free y 25 MB en Personal y Business. También puedes escribir un prompt o pegar tus apuntes o una lista de preguntas.',
      },
      {
        header: '¿El generador de exámenes con IA es gratis?',
        body: 'Sí. Te registras sin tarjeta de crédito y puedes generar y publicar exámenes en el plan Free. Incluye 2 generaciones con IA al día, exámenes y respuestas ilimitados y calificación automática. El plan Personal agrega temporizador y lógica condicional, y quita la marca de Formester.',
      },
      {
        header: '¿Cuántas preguntas puedo generar con un solo archivo?',
        body: 'No hay límite de preguntas por examen. Indica en el prompt cuántas quieres y agrega más en el editor. El plan Free incluye 2 generaciones con IA al día.',
      },
      {
        header: '¿Puedo editar las preguntas que genera la IA?',
        body: 'Sí. Reescribe cualquier enunciado, cambia un distractor, corrige una respuesta, ajusta los puntos o vuelve a generar una sola pregunta sin tocar las demás. Nada se publica hasta que tú lo publicas.',
      },
      {
        header: '¿Qué tipos de preguntas admite?',
        body: 'La IA escribe preguntas de opción múltiple, verdadero o falso, lista desplegable y selección de imágenes, y todas se califican automáticamente. También puedes agregar preguntas de completar espacios, de respuesta corta y abiertas.',
      },
      {
        header: '¿Genera claves de respuestas y reglas de calificación?',
        body: 'Sí. La IA marca la respuesta correcta y define los puntos de cada pregunta que puede calificar, y puedes cambiar ambas cosas antes de publicar. La puntuación se calcula en cuanto el estudiante envía el examen. Para las respuestas cortas puedes usar la revisión asistida por IA.',
        body_markdown: `Sí. La IA marca la respuesta correcta y define los puntos de cada pregunta que puede calificar, y puedes cambiar ambas cosas antes de publicar. La puntuación se calcula en cuanto el estudiante envía el examen. Para las respuestas cortas puedes usar la [revisión asistida por IA](${lp('/features/quiz-maker-features/')}).`,
      },
      {
        header: '¿Qué tan precisas son las preguntas que genera la IA?',
        body: 'Las preguntas salen del material que le das, pero la IA puede equivocarse. Revisa cada pregunta y su respuesta antes de publicar. Puedes editarlas todas.',
      },
    ],
  },
  {
    title: [{ text: 'Crear exámenes' }],
    faqList: [
      {
        header: '¿Cómo creo preguntas de opción múltiple con IA?',
        body: 'Escribe en el cuadro de arriba el tema y cuántas preguntas quieres, por ejemplo diez preguntas de opción múltiple sobre la Revolución francesa. La IA genera las preguntas con sus opciones y la clave de respuestas. Después revisas todo en el editor, cambias los distractores, ajustas los puntos y compartes el test con un enlace o un código QR.',
      },
      {
        header: '¿Puedo poner un límite de tiempo a mi examen?',
        body: 'Sí, en los planes Personal y Business. Activa “Envíos con tiempo límite” en “Comportamiento del formulario”, define el tiempo en horas, minutos o segundos y elige la página en la que empieza a correr el reloj. En los exámenes puedes combinar el temporizador con puntos negativos. Esta guía muestra las dos cosas: cómo crear un examen con tiempo y puntos negativos (en inglés).',
        body_markdown: `Sí, en los planes Personal y Business. Activa **Envíos con tiempo límite** en **Comportamiento del formulario**, define el tiempo en horas, minutos o segundos y elige la página en la que empieza a correr el reloj. En los exámenes puedes combinar el temporizador con puntos negativos. Esta guía muestra las dos cosas: [cómo crear un examen con tiempo y puntos negativos (en inglés)](${lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')}).`,
      },
      {
        header: '¿La IA también genera las respuestas correctas?',
        body: 'Sí. El generador de exámenes con IA de Formester no solo crea las preguntas, también sugiere las respuestas correctas.',
      },
      {
        header: '¿Se puede pausar el examen y seguir más tarde?',
        body: 'Sí, en el plan Business. Los estudiantes pueden guardar su avance y terminar más tarde, algo útil en exámenes largos.',
      },
      {
        header: '¿Puedo ver el examen antes de compartirlo?',
        body: 'Sí. Antes de publicar, puedes abrir una vista previa del examen generado con IA y ver exactamente cómo lo verán quienes lo hagan.',
      },
      {
        header: '¿De quién son los exámenes que creo?',
        body: 'Tuyos. Formester no entrena modelos con los archivos que subes ni con los exámenes que generas. Puedes eliminar un examen, un archivo o un espacio de trabajo completo cuando quieras.',
      },
    ],
  },
  {
    title: [{ text: 'Software y herramientas' }],
    faqList: [
      {
        header: '¿Cuál es el mejor generador de exámenes con IA para docentes?',
        body: 'Elige uno que escriba preguntas a partir de tus apuntes o tu PDF, te deje editar cada pregunta y califique las respuestas por ti. Formester hace las tres cosas y puedes empezar gratis. Si buscas sobre todo juegos en vivo para la clase, te conviene más una herramienta como Kahoot.',
      },
      {
        header: '¿Qué herramienta sirve para crear tu propio quiz?',
        body: 'El creador de quizzes con IA de Formester te ayuda a crear tu propio quiz rápidamente. Solo escribe un tema y genera las preguntas, las respuestas y la puntuación.',
      },
      {
        header: '¿Cuál es el mejor software para crear exámenes?',
        body: 'Depende del examen. Si quieres un examen con puntuación a partir de un PDF o un prompt, Formester escribe las preguntas, define la clave de respuestas y califica. Si necesitas vigilar a los estudiantes por cámara web, te hará falta otra herramienta de supervisión.',
      },
    ],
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
        'generador de exámenes, generador de exámenes con IA, crear test, creador de test, crear examen online, IA para hacer exámenes, preguntas de opción múltiple',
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
        { '@type': 'ListItem', position: 2, name: 'Generador de exámenes', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Generador de exámenes con IA de Formester',
      inLanguage: 'es',
      description:
        'Convierte un PDF, tus apuntes o un prompt en un examen con puntuación en segundos. Genera preguntas, clave de respuestas y reglas de calificación con IA, y después edita, publica y califica automáticamente en un solo lugar.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/es/precios/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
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
      mainEntity: faqCategories
        .flatMap((category) => category.faqList)
        .map(({ header, body }) => ({
          '@type': 'Question',
          name: header,
          acceptedAnswer: { '@type': 'Answer', text: body },
        })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/test-creator.css"></style>
