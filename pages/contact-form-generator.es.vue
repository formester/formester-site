<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-hero">
          <div class="fmstr-cmp-cfg-hero__container">
            <span class="fmstr-cmp-cfg-hero__badge">Gratis para siempre. Sin tarjeta de crédito</span>
            <h1 class="fmstr-cmp-cfg-hero__h1">
              Crear un <span class="fmstr-cmp-cfg-hero__h1-accent">formulario de contacto</span> para tu web, gratis y
              en dos minutos
            </h1>
            <p class="fmstr-cmp-cfg-hero__sub">
              Crea un formulario de contacto para tu sitio web, copia una línea de código para insertarlo y pégala donde
              quieras. Respuestas ilimitadas en el plan Free. Incluye protección contra spam, respuesta automática y
              enrutamiento de correos.
            </p>
            <div class="fmstr-cmp-cfg-hero__ctas">
              <a class="fmstr-cmp-cfg-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=es"
                >Empezar gratis
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-hero__cta-secondary" href="#3-ways">Mira cómo funciona</a>
            </div>
            <div class="fmstr-cmp-cfg-hero__footer">
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Más de {{ TEAM_COUNT }} equipos confían en Formester</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Respuestas ilimitadas en el plan Free</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Listo en 2 minutos</span
              >
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals
      label="Con la confianza de organizaciones líderes"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cfg-3ways" aria-labelledby="fmstr-cmp-cfg-3ways-h2">
            <div class="fmstr-cmp-cfg-3ways__container">
              <div class="fmstr-cmp-cfg-3ways__header">
                <div class="fmstr-cmp-cfg-3ways__eyebrow">Cómo funciona</div>
                <h2 class="fmstr-cmp-cfg-3ways__h2" id="fmstr-cmp-cfg-3ways-h2">
                  Tres formas de crear tu formulario de contacto
                </h2>
                <p class="fmstr-cmp-cfg-3ways__sub">
                  Elige el punto de partida que se ajuste a tu forma de trabajar. Todos terminan en un formulario que
                  puedes insertar en cualquier sitio.
                </p>
              </div>

              <div class="fmstr-cmp-cfg-3ways__grid">
                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 12h18M3 17h12" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Empieza con una plantilla</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Abre una plantilla de formulario de contacto ya hecha en el editor. Cambia los campos, conecta tu
                    correo y publica. En línea en dos minutos.
                  </p>
                  <p class="fmstr-cmp-cfg-3ways__example">
                    Ideal si tu sitio sale en línea esta semana y quieres ahorrarte las decisiones de diseño.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="13" x2="15" y2="13" />
                      <line x1="9" y1="17" x2="15" y2="17" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Genera con IA</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Escribe qué datos debe recoger tu formulario de contacto. Nuestra IA elige los tipos de campo
                    adecuados, configura la validación y agrega la lógica de enrutamiento. Listo en 30 segundos.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Crea desde cero</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Arrastra campos a un lienzo en blanco. Controlas cada tipo de campo, el orden, las reglas de
                    validación y el diseño. Para cuando el diseño tiene que ser exacto.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-inputs" aria-labelledby="fmstr-cmp-cfg-inputs-heading">
          <div class="fmstr-cmp-cfg-inputs__container">
            <header class="fmstr-cmp-cfg-inputs__header">
              <h2 id="fmstr-cmp-cfg-inputs-heading" class="fmstr-cmp-cfg-inputs__heading">
                Todos los tipos de campo que necesita tu formulario de contacto
              </h2>
              <p class="fmstr-cmp-cfg-inputs__sub">
                Desde texto corto hasta carga de archivos y firma, todos los campos están en el plan Free. Arrastra y
                suelta para reordenar, o agrega lógica condicional para mostrar campos según las respuestas anteriores.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-inputs__grid">
              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Campos de texto</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Nombre, correo, teléfono, mensaje, URL, dirección. Todos se validan al momento y se adaptan a
                  cualquier pantalla. El correo verifica el dominio y el teléfono usa el formato con código de país.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M9 13h6M9 17h4" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Campos de opción</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Lista desplegable, opción única, casillas, escala de calificación, matriz. Dirige los envíos según
                  cualquier opción: soporte a Slack, ventas al CRM,
                  <a :href="lp('/integrations/asana/#capabilities')">solicitudes de proyecto a Asana (en inglés)</a>,
                  comentarios a Notion.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Campos avanzados</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Carga de archivos con límites de tamaño y tipo, selector de fecha y hora, firma electrónica para
                  consentimiento y contacto, carga de imágenes con vista previa.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-quality-control" aria-labelledby="fmstr-cmp-cfg-quality-control-heading">
          <div class="fmstr-cmp-cfg-quality-control__container">
            <div class="fmstr-cmp-cfg-quality-control__inner">
              <div class="fmstr-cmp-cfg-quality-control__text">
                <span class="fmstr-cmp-cfg-quality-control__eyebrow">Control de calidad</span>
                <h2 id="fmstr-cmp-cfg-quality-control-heading" class="fmstr-cmp-cfg-quality-control__heading">
                  Protección contra spam y validación integradas desde el diseño, no añadidas después
                </h2>
                <div class="fmstr-cmp-cfg-quality-control__body">
                  <p>
                    Cuando la IA redacta un formulario, elige el tipo de campo adecuado para cada pregunta. “¿Cuál es tu
                    correo?” recibe validación de correo. “¿Cómo nos calificarías?” recibe una escala de calificación
                    del 1 al 5. “Elige la opción más cercana” recibe opción múltiple. “¿Cuándo podemos contactarte?”
                    recibe un selector de fecha. Son esas pequeñas decisiones que quien diseña un formulario suele tomar
                    a mano en cada campo.
                  </p>
                  <p>
                    Cada borrador llega al editor de Formester, nunca como un resultado fijo. Cambia un tipo de campo,
                    agrega validación, haz condicional una pregunta, agrupa campos relacionados o reescribe las
                    etiquetas. La IA resuelve el 80% más obvio; el editor es donde el 20% restante recibe criterio
                    humano.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-quality-control__card">
                <span class="fmstr-cmp-cfg-quality-control__pill">Lo que la IA hace automáticamente</span>
                <h3 class="fmstr-cmp-cfg-quality-control__card-title">
                  Cinco capas de protección, activadas por defecto
                </h3>
                <ul class="fmstr-cmp-cfg-quality-control__list">
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Validación de correo</strong> en cada campo de correo, antes de que la respuesta llegue a
                      tu bandeja de entrada.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Formato de teléfono</strong> con códigos de país, sin que nadie tenga que adivinar el
                      formato correcto.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Selectores de fecha</strong> para las preguntas de fecha, en lugar de un campo de texto
                      libre que devuelve “el próximo martes”.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Campos obligatorios</strong> en las preguntas que el formulario de verdad necesita, y
                      opcionales en el resto.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Agrupación de campos</strong> para que los datos de contacto queden juntos, las preguntas
                      de puntuación también y las abiertas al final.</span
                    >
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-who-uses" aria-labelledby="fmstr-cmp-cfg-who-uses-heading">
          <div class="fmstr-cmp-cfg-who-uses__container">
            <header class="fmstr-cmp-cfg-who-uses__header">
              <h2 id="fmstr-cmp-cfg-who-uses-heading" class="fmstr-cmp-cfg-who-uses__heading">
                Quién usa nuestro generador de formularios de contacto
              </h2>
              <p class="fmstr-cmp-cfg-who-uses__sub">
                Equipos que convierten prompts en formularios activos cada semana
              </p>
            </header>

            <div class="fmstr-cmp-cfg-who-uses__grid">
              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z" />
                    <path d="M16 8a4 4 0 0 1 0 8" />
                    <path d="M19 5a8 8 0 0 1 0 14" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Pequeños negocios</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Pon un formulario de contacto en tu sitio en dos minutos. Recibe las consultas por correo, envía una
                  confirmación automática y mantén fuera el spam sin configuración extra.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                    <circle cx="9.5" cy="7" r="3.5" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Agencias</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Crea un formulario de contacto para el sitio de cada cliente e insértalo en WordPress, Webflow o
                  Framer. Dirige las consultas de cada cliente a su propia bandeja de entrada, Google Sheets o CRM.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Profesionales independientes</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Añade un formulario de contacto a tu sitio de portafolio gratis, con formularios y respuestas
                  ilimitados. Cobra un anticipo desde el mismo formulario con un campo de Stripe, PayPal o Razorpay.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="12" cy="18" r="3" />
                    <path d="M8.5 8 11 16M15.5 8 13 16" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Equipos de soporte</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Dale a tus clientes un único lugar para contactarte. Envía cada mensaje a Slack o a tu CRM, y deja que
                  la respuesta automática confirme la recepción en el mismo momento del envío.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M9 11a4 4 0 1 0-3-7" />
                    <path d="M5 21v-4a4 4 0 0 1 4-4h2" />
                    <path d="M16 11a4 4 0 1 1 3-7" />
                    <path d="M19 21v-4a4 4 0 0 0-4-4h-2" />
                    <circle cx="12" cy="14" r="1" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Equipos de marketing</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Captura leads desde páginas de destino y envíalos a tu CRM o a Google Sheets. Exporta las respuestas a
                  CSV, XLSX o PDF para tus informes.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" :href="lp('/features/workflows/')"
                  >Automatiza el seguimiento de leads (en inglés) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Investigadores</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Permite que participantes y colaboradores contacten con tu laboratorio o equipo de estudio desde un
                  solo formulario. Exporta cada mensaje a CSV o XLSX, o sincronízalo con Google Sheets en tiempo real.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M8 3v4M16 3v4" />
                    <path d="M8 14h2M8 17h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Organizadores de eventos</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Reúne preguntas de asistentes, propuestas de ponentes y solicitudes de patrocinadores en un solo
                  formulario. La respuesta automática confirma cada mensaje y tú lo diriges a la persona adecuada.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Organizaciones sin fines de lucro</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Permite que voluntarios, donantes y aliados te contacten sin costo. El plan Free incluye formularios y
                  respuestas ilimitados, así que un presupuesto pequeño nunca limita tu alcance.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-api-mcp" aria-labelledby="fmstr-cmp-cfg-api-mcp-title">
          <div class="fmstr-cmp-cfg-api-mcp__container">
            <header class="fmstr-cmp-cfg-api-mcp__header">
              <span class="fmstr-cmp-cfg-api-mcp__eyebrow">Para desarrolladores</span>
              <h2 id="fmstr-cmp-cfg-api-mcp-title" class="fmstr-cmp-cfg-api-mcp__title">
                Tus envíos, listos para el CRM que ya usas
              </h2>
              <p class="fmstr-cmp-cfg-api-mcp__intro">
                Cada formulario de Formester incluye una API REST y un servidor MCP, así que los envíos no se quedan en
                un CSV. Pasa los leads a tu agente. Envía las solicitudes a tu copiloto de contratación. El servidor MCP
                permite que cualquier modelo de IA compatible con MCP trabaje con los datos de tu formulario.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-api-mcp__grid">
              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="12" cy="18" r="2.5" />
                    <path d="M8 7l3 9M16 7l-3 9" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge">Servidor MCP</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">
                  Conecta Formester a Claude, ChatGPT o cualquier modelo compatible con MCP
                </h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Claude</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">ChatGPT</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Agentes personalizados</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Conecta Formester a cualquier modelo compatible con MCP y deja que lea directamente los envíos de tus
                  formularios. Pregúntale a Claude “¿qué leads del formulario del webinar de esta semana encajan
                  mejor?”, o haz que un agente personalizado puntúe las solicitudes de empleo según la descripción del
                  puesto y señale a los mejores candidatos para el reclutador.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                  >Lee la documentación de MCP (en inglés) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="13" y1="4" x2="11" y2="20" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge fmstr-cmp-cfg-api-mcp__badge--alt">REST API v2</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">O crea directamente sobre la API REST</h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Token de autoservicio</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Webhooks</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Plan Business o superior</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Lleva los envíos a tu data warehouse, devuelve desde tu CRM enlaces a formularios con campos
                  prellenados o crea un flujo de enriquecimiento a medida. Token de autoservicio en
                  app.formester.com/api con dos clics. Sin tickets de soporte y sin esperas.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                  >Lee la documentación de la API (en inglés) &rarr;</a
                >
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-cfg-privacy-data-ownership"
          aria-labelledby="fmstr-cmp-cfg-privacy-data-ownership-heading"
        >
          <div class="fmstr-cmp-cfg-privacy-data-ownership__container">
            <div class="fmstr-cmp-cfg-privacy-data-ownership__inner">
              <div class="fmstr-cmp-cfg-privacy-data-ownership__text">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__eyebrow">Privacidad y propiedad de los datos</span>
                <h2
                  id="fmstr-cmp-cfg-privacy-data-ownership-heading"
                  class="fmstr-cmp-cfg-privacy-data-ownership__heading"
                >
                  Los envíos de tus formularios son tus datos. No son nuestros ni de nuestros proveedores.
                </h2>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__body">
                  <p>
                    Cuando subes un PDF, pegas un prompt o generas un formulario, ese contenido se usa para generar tu
                    formulario y nada más. Según la sección 4.4 de nuestro DPA, Formester no usa los Datos del Cliente
                    para analítica, publicidad, marketing ni entrenamiento de productos. La integración con Google
                    Gemini que usamos para las funciones de IA respeta el mismo límite.
                  </p>
                  <p>
                    Cifrado en tránsito y en reposo, alojado en Heroku y AWS, con copias de seguridad cifradas
                    automáticas con 90 días de retención y eliminación completa de los datos si la pides. Cumplimos con
                    el RGPD, el RGPD del Reino Unido y la CCPA. Todavía no tenemos las certificaciones SOC 2 ni ISO
                    27001, y te lo decimos con claridad en lugar de darle vueltas.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-privacy-data-ownership__card">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__pill">Qué dice el DPA</span>
                <blockquote class="fmstr-cmp-cfg-privacy-data-ownership__quote">
                  “Formester no usa los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de
                  productos.”
                </blockquote>
                <hr class="fmstr-cmp-cfg-privacy-data-ownership__divider" />
                <p class="fmstr-cmp-cfg-privacy-data-ownership__cite">
                  Sección 4.4, Formester Data Processing Agreement. Traducido del inglés.
                </p>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__links">
                  <a :href="lp('/dpa/')">Leer el DPA (en inglés) →</a>
                  <a :href="lp('/security/')">Resumen de seguridad (en inglés) →</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <Trustbadges :title="c8_title" :badges="c8_badges" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-more-tools" aria-labelledby="fmstr-cmp-cfg-more-tools-heading">
          <div class="fmstr-cmp-cfg-more-tools__inner">
            <h2 id="fmstr-cmp-cfg-more-tools-heading" class="fmstr-cmp-cfg-more-tools__heading">
              Más generadores de Formester
            </h2>

            <div class="fmstr-cmp-cfg-more-tools__grid">
              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-form-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 0 4 2.5 2.5 0 0 0 2 4v.5A2.5 2.5 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V4.5A2.5 2.5 0 0 0 9.5 2Z"
                    />
                    <path
                      d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1 0 4 2.5 2.5 0 0 1-2 4v.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 14.5 2Z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Generador de formularios con IA</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Describe un formulario, pega una URL o sube un PDF y obtén un formulario editable.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-survey-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="3" y1="20" x2="21" y2="20" />
                    <rect x="5" y="11" width="3.5" height="9" rx="0.5" />
                    <rect x="10.25" y="6" width="3.5" height="14" rx="0.5" />
                    <rect x="15.5" y="13" width="3.5" height="7" rx="0.5" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Generador de encuestas con IA</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Redacta preguntas, escalas y bifurcaciones de encuesta a partir de un prompt.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-powered-multilingual-forms/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a13.5 13.5 0 0 1 0 18" />
                    <path d="M12 3a13.5 13.5 0 0 0 0 18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Formularios multilingües</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Traduce un formulario con IA y deja que quienes responden elijan su idioma (en inglés).
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/features/workflows/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Automatización de flujos de trabajo</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Activa automatizaciones cuando se envía un formulario (en inglés).
                </p>
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-faq">
          <div class="fmstr-cmp-cfg-faq__container">
            <div class="fmstr-cmp-cfg-faq__header">
              <h2 class="fmstr-cmp-cfg-faq__h2">Preguntas frecuentes</h2>
            </div>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                ¿El generador de formularios de contacto es realmente gratis?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí. Formularios y respuestas ilimitados en el plan Free. Sin prueba que caduque, sin tarjeta al
                registrarte y sin límite de formularios.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                ¿Puedo insertar el formulario en WordPress, Webflow o Framer?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí, en las tres. Copia el código para insertar desde el menú de publicación y pégalo en un bloque de
                HTML personalizado (WordPress), en un elemento Embed (Webflow) o en un elemento Embed (Framer). El
                formulario se carga dentro de la página y se adapta a cualquier pantalla.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">¿A dónde van los envíos por defecto?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Al correo asociado a tu cuenta de Formester, a menos que los dirijas a otro lado. Puedes agregar Google
                Sheets, Slack o cualquier integración de CRM con un clic. Si usas Pipedrive, la
                <a :href="lp('/integrations/pipedrive/#capabilities')"
                  >integración nativa puede crear una persona y una negociación vinculada (en inglés)</a
                >
                a partir de los envíos que cumplan los requisitos.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">¿Puedo frenar el spam sin agregar reCAPTCHA?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí. El campo trampa (honeypot), la limitación de frecuencia, la lista de palabras bloqueadas y el
                bloqueo por país están activados por defecto y no requieren configuración. reCAPTCHA v3 es un
                complemento opcional para formularios con un volumen muy alto.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                ¿El formulario puede responder automáticamente a quien lo envió?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí. Activa el correo de respuesta automática en la pestaña de notificaciones. Quien envía el formulario
                recibe al instante un correo de confirmación personalizable, y puedes adjuntar un PDF con sus
                respuestas.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">¿El formulario funciona en celulares?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí. Todos los formularios se adaptan a cualquier pantalla por defecto. Los campos se apilan, los botones
                cambian de tamaño y el diseño se mantiene legible desde 360 px.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">¿Puedo cobrar pagos en el mismo formulario?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí. Agrega un campo de Stripe, PayPal o Razorpay para pagos únicos o recurrentes. El cobro de pagos está
                incluido en el plan Free.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">¿Puedo exportar las respuestas a CSV?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sí. Exporta las respuestas de cualquier formulario a CSV, XLSX o PDF desde el panel, o conecta Google
                Sheets para sincronizarlas en tiempo real.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">¿Mis datos están seguros?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Cada envío se cifra en tránsito (TLS 1.3) y en reposo (AES-256). Formester cumple con el RGPD, el RGPD
                del Reino Unido y la CCPA. Para datos sujetos a HIPAA, firmamos un BAA en el
                <a :href="lp('/enterprise/')">plan Enterprise (en inglés)</a>.
              </div>
            </details>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-final-cta">
          <div class="fmstr-cmp-cfg-final-cta__container">
            <span class="fmstr-cmp-cfg-final-cta__eyebrow">Gratis para siempre</span>
            <h2 class="fmstr-cmp-cfg-final-cta__h2">Publica tu formulario de contacto en dos minutos</h2>
            <p class="fmstr-cmp-cfg-final-cta__sub">
              Respuestas ilimitadas, protección contra spam y enrutamiento de correos en el plan Free. Sin tarjeta de
              crédito. En tu sitio antes de que termine este café.
            </p>
            <div class="fmstr-cmp-cfg-final-cta__ctas">
              <a class="fmstr-cmp-cfg-final-cta__cta-primary" href="https://app.formester.com/users/sign_up?locale=es"
                >Empezar gratis
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-final-cta__cta-secondary" :href="lp('/pricing/')">Ver precios</a>
            </div>
            <p class="fmstr-cmp-cfg-final-cta__meta">
              Plan gratis para siempre &bull; Sin tarjeta de crédito &bull; Listo en 2 minutos
            </p>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import * as englishPlans from '@/constants/plan'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/crear-formulario-de-contacto/'
const TITLE = 'Crear formulario de contacto gratis en 2 minutos | Formester'
const DESCRIPTION =
  'Crea un formulario de contacto gratis con formularios y respuestas ilimitados, protección contra spam y envío a tu correo. Sin tarjeta. Listo en dos minutos.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const c1_title = []
const c1_logos = []
const c8_title = []
const c8_badges = []

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

const faqList = [
  {
    name: '¿El generador de formularios de contacto es realmente gratis?',
    text: 'Sí. Formularios y respuestas ilimitados en el plan Free. Sin prueba que caduque, sin tarjeta al registrarte y sin límite de formularios.',
  },
  {
    name: '¿Puedo insertar el formulario en WordPress, Webflow o Framer?',
    text: 'Sí, en las tres. Copia el código para insertar desde el menú de publicación y pégalo en un bloque de HTML personalizado (WordPress), en un elemento Embed (Webflow) o en un elemento Embed (Framer). El formulario se carga dentro de la página y se adapta a cualquier pantalla.',
  },
  {
    name: '¿A dónde van los envíos por defecto?',
    text: 'Al correo asociado a tu cuenta de Formester, a menos que los dirijas a otro lado. Puedes agregar Google Sheets, Slack o cualquier integración de CRM con un clic. Si usas Pipedrive, la integración nativa puede crear una persona y una negociación vinculada (en inglés) a partir de los envíos que cumplan los requisitos.',
  },
  {
    name: '¿Puedo frenar el spam sin agregar reCAPTCHA?',
    text: 'Sí. El campo trampa (honeypot), la limitación de frecuencia, la lista de palabras bloqueadas y el bloqueo por país están activados por defecto y no requieren configuración. reCAPTCHA v3 es un complemento opcional para formularios con un volumen muy alto.',
  },
  {
    name: '¿El formulario puede responder automáticamente a quien lo envió?',
    text: 'Sí. Activa el correo de respuesta automática en la pestaña de notificaciones. Quien envía el formulario recibe al instante un correo de confirmación personalizable, y puedes adjuntar un PDF con sus respuestas.',
  },
  {
    name: '¿El formulario funciona en celulares?',
    text: 'Sí. Todos los formularios se adaptan a cualquier pantalla por defecto. Los campos se apilan, los botones cambian de tamaño y el diseño se mantiene legible desde 360 px.',
  },
  {
    name: '¿Puedo cobrar pagos en el mismo formulario?',
    text: 'Sí. Agrega un campo de Stripe, PayPal o Razorpay para pagos únicos o recurrentes. El cobro de pagos está incluido en el plan Free.',
  },
  {
    name: '¿Puedo exportar las respuestas a CSV?',
    text: 'Sí. Exporta las respuestas de cualquier formulario a CSV, XLSX o PDF desde el panel, o conecta Google Sheets para sincronizarlas en tiempo real.',
  },
  {
    name: '¿Mis datos están seguros?',
    text: 'Cada envío se cifra en tránsito (TLS 1.3) y en reposo (AES-256). Formester cumple con el RGPD, el RGPD del Reino Unido y la CCPA. Para datos sujetos a HIPAA, firmamos un BAA en el plan Enterprise.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-15T09:47:57.031Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulario de contacto, crear formulario de contacto, formulario de contacto gratis, generador de formularios de contacto, formulario de contacto para página web, formulario de contacto online',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
        name: 'Formester',
        '@type': 'Organization',
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Crear formulario de contacto gratis en 2 minutos',
        '@type': 'WebPage',
        headline: 'Crea tu formulario de contacto gratis en dos minutos',
        isPartOf: { '@id': 'https://formester.com/#organization' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'es',
        description: DESCRIPTION,
        dateModified: '2026-07-13',
        datePublished: '2026-07-13',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/es/', name: 'Inicio', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: 'Formulario de contacto', '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map(({ name, text }) => ({
          name,
          '@type': 'Question',
          acceptedAnswer: { text, '@type': 'Answer' },
        })),
      },
      {
        '@id': 'https://formester.com/#software',
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        offers: [
          { plan: englishPlans.free, name: 'Free' },
          { plan: englishPlans.personalMonthly, name: 'Personal' },
        ].map(({ plan, name }) => ({
          url: 'https://formester.com/es/precios/',
          name,
          '@type': 'Offer',
          price: amount(plan),
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: { '@id': 'https://formester.com/#organization' },
        description:
          'Creador de formularios online confiable, con formularios y respuestas ilimitados en el plan Free.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
          worstRating: '1',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/contact-form-generator.css"></style>
