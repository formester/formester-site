<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Crear mi votación ahora. Sin registro para empezar."
      placeholder="Describe la votación que necesitas…"
      badgeText="PRUÉBALO AHORA. NO NECESITAS REGISTRARTE."
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <ThreeColBenefits
      :description="c3_description"
      :title="c3_title"
      :itemList="c3_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-why-teams-pick" aria-labelledby="fmstr-cmp-why-teams-pick-title">
            <div class="fmstr-cmp-why-teams-pick__container">
              <div class="fmstr-cmp-why-teams-pick__header">
                <h2 id="fmstr-cmp-why-teams-pick-title" class="fmstr-cmp-why-teams-pick__title">
                  Por qué los equipos prefieren este creador de votaciones a Google Forms.
                </h2>
                <p class="fmstr-cmp-why-teams-pick__intro">
                  Una votación tiene que cumplir tres cosas: conseguir respuestas rápido, conseguirlas de las personas
                  indicadas y tenerlas donde puedas actuar con ellas. Así se ve cada una, en orden.
                </p>
              </div>

              <div class="fmstr-cmp-why-teams-pick__grid">
                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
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
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"></path>
                      <circle cx="12" cy="12" r="4"></circle>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">Recuento en vivo que se actualiza con cada voto.</h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Mira cómo cambia el gráfico de resultados en el panel a medida que las personas responden. Sin
                    recargar y sin esperar. La misma vista sirve en la pantalla de una reunión durante un evento en
                    vivo, en el celular del anfitrión después del evento y dentro de un informe insertado que le envías
                    a un interesado.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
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
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                      <polyline points="16 6 12 2 8 6"></polyline>
                      <line x1="12" y1="2" x2="12" y2="15"></line>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Seis formas de compartir, incluida la que usa tu audiencia.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Enlace público, código QR, seis modos de inserción (en línea, ventana emergente, barra lateral,
                    pestaña lateral, popover y pantalla completa) y opciones nativas para compartir en sitio web,
                    correo, Shopify, WordPress, Webflow, Canva y Wix. Elige la que coincide con la forma en que tu
                    audiencia ya abre los enlaces.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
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
                      <rect x="3" y="11" width="18" height="11" rx="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Limita las respuestas, restringe por IP o ciérrala en una fecha.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Una votación gratis sin controles es una votación que se llena de votos falsos. Define un tope de
                    respuestas, restringe por IP o por correo para que la misma persona no vote dos veces, programa la
                    apertura y el cierre, o protege el enlace con contraseña. El plan Free incluye las cuatro opciones.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      :description="c5_description"
      steps
      :title="c5_title"
      :itemList="c5_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-personas" aria-labelledby="fmstr-cmp-personas-title">
            <div class="fmstr-cmp-personas__container">
              <div class="fmstr-cmp-personas__header">
                <h2 id="fmstr-cmp-personas-title" class="fmstr-cmp-personas__title">
                  Hecho para las votaciones que de verdad haces.
                </h2>
                <p class="fmstr-cmp-personas__intro">
                  Un creador de votaciones gratis solo sirve si se adapta a cómo ya trabaja tu equipo. Estos son seis
                  casos comunes que vemos y las personas que los usan.
                </p>
              </div>

              <div class="fmstr-cmp-personas__grid">
                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <path d="M3 11l18-5v12L3 14v-3z"></path>
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Equipos de marketing con votaciones de opinión rápida.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Prueba un eslogan, el nombre de una función o cuál de tres mensajes poner en una landing page. Una
                    pregunta, tres opciones, el enlace en un tuit o una publicación de LinkedIn y resultados en una
                    hora.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Anfitriones de eventos con votaciones en vivo.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Proyecta un código QR en la pantalla, deja que los asistentes voten desde el celular y muestra el
                    recuento en vivo mientras se actualiza la diapositiva. Sirve para preguntas y respuestas de una
                    conferencia, votaciones en grupos pequeños y opiniones al final de la sesión.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      ></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Equipos de éxito del cliente con votaciones de NPS y CSAT.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Envía un enlace de un toque cuando se cierra un ticket de soporte, después de la incorporación o
                    tras una llamada de renovación. La puntuación llega al panel y la pregunta de seguimiento opcional
                    aparece solo si la puntuación baja de 7.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Gerentes de producto con votaciones de funciones.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Incluye una votación en un correo de novedades o en un foro de la comunidad. Cinco funciones
                    candidatas, los votantes las ordenan por preferencia y los resultados llegan directo al documento de
                    planificación mediante Webhooks.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Equipos de comunicación interna con votaciones de clima.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Dos preguntas, anónimas, enviadas todos los viernes. Insértala en la intranet de la empresa,
                    restringe por dominio de correo y mira las tendencias semana a semana en la pestaña de analíticas.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Docentes con votaciones en el aula.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Una pregunta por diapositiva, de opción múltiple o de calificación. Los estudiantes escanean un
                    código QR en el proyector, votan desde cualquier dispositivo y el docente ve en tiempo real cómo se
                    distribuyen las respuestas.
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
          <section class="fmstr-cmp-privacy" aria-labelledby="fmstr-cmp-privacy-heading">
            <div class="fmstr-cmp-privacy__container">
              <div class="fmstr-cmp-privacy__inner">
                <div class="fmstr-cmp-privacy__text">
                  <span class="fmstr-cmp-privacy__eyebrow">Los datos de tu votación son tuyos</span>
                  <h2 id="fmstr-cmp-privacy-heading" class="fmstr-cmp-privacy__heading">
                    Haz una votación que se quede en una votación.
                  </h2>
                  <div class="fmstr-cmp-privacy__body">
                    <p>
                      Cuando recopilas votos, los votos son tuyos. No usamos los Datos del Cliente para entrenar modelos
                      de IA, dirigir publicidad, hacer analítica ni mejorar nuestro producto. Ese compromiso está en
                      nuestro Data Processing Agreement (DPA), sección 4.4, y cubre el generador de preguntas con IA
                      igual que los envíos de formularios.
                    </p>
                    <p>
                      Las votaciones se cifran en tránsito con TLS, los datos de pago (si cobras por participar en una
                      votación) se cifran con AES-256 en la capa de Stripe, y la base de datos funciona en Heroku con
                      conmutación por error entre servidor principal y de reserva, y copias de seguridad cifradas de 90
                      días. La infraestructura cumple con el RGPD, el RGPD del Reino Unido y la CCPA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy__card">
                  <span class="fmstr-cmp-privacy__pill">Versión en lenguaje sencillo</span>
                  <blockquote class="fmstr-cmp-privacy__quote">
                    “Formester no usará los Datos del Cliente para analítica, publicidad, marketing ni entrenamiento de
                    modelos de IA o aprendizaje automático. Los subencargados operan bajo el mismo límite.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy__divider" />
                  <p class="fmstr-cmp-privacy__cite">
                    Formester Data Processing Agreement (DPA), sección 4.4. Traducido del inglés.
                  </p>
                  <div class="fmstr-cmp-privacy__links">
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <div class="fmstr-cmp-comparison-table__header">
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Creador de votaciones gratis frente a una herramienta de encuestas de pago.
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  La mayoría de las páginas de “votaciones gratis” que salen en Google son widgets sin funciones o
                  herramientas de encuestas completas con un muro de pago. Esta es la comparación sincera.
                </p>
              </div>

              <div class="fmstr-cmp-comparison-table__scroll">
                <table class="fmstr-cmp-comparison-table__table">
                  <thead>
                    <tr>
                      <th class="fmstr-cmp-comparison-table__row-label" scope="col">Lo que necesitas</th>
                      <th class="fmstr-cmp-comparison-table__th--us" scope="col">
                        Creador de votaciones gratis (Formester)
                      </th>
                      <th scope="col">Herramienta solo de widget</th>
                      <th scope="col">Herramienta de encuestas de pago, plan gratis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Crear una votación sin registrarte para verla
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sí, en esta página
                      </td>
                      <td>Sí</td>
                      <td>Normalmente no, primero hay que registrarse</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Respuestas mensuales gratis</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ilimitadas, en todos los planes
                      </td>
                      <td>De 100 a 200 es lo habitual</td>
                      <td>De 10 a 50 es lo habitual</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Generador de preguntas con IA en el plan gratis
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sí
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >No
                      </td>
                      <td>Casi nunca</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Insertar la votación en tu sitio</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >6 modos (en línea, ventana emergente, barra lateral, pestaña lateral, popover, pantalla
                        completa)
                      </td>
                      <td>1 modo</td>
                      <td>De 1 a 2 modos</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Código QR por votación (JPEG / SVG / PNG)</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sí
                      </td>
                      <td>A veces</td>
                      <td>Casi nunca en el plan gratis</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Limitar respuestas, restringir por IP, proteger con contraseña
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Las tres en el plan gratis
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >No
                      </td>
                      <td>Normalmente de pago</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Resultados en vivo mientras se vota</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sí
                      </td>
                      <td>Sí</td>
                      <td>Normalmente no en el plan gratis</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        HubSpot / Sheets / Slack / Stripe / Webhooks nativos
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sí, en el plan gratis
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >No
                      </td>
                      <td>Solo de pago</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Acceso de agentes de IA / servidor MCP</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sí, desde el plan Business
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >No
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >No
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-real-polls" aria-labelledby="fmstr-cmp-real-polls-title">
            <div class="fmstr-cmp-real-polls__container">
              <div class="fmstr-cmp-real-polls__header">
                <h2 id="fmstr-cmp-real-polls-title" class="fmstr-cmp-real-polls__title">
                  Mira cómo funciona en tres votaciones reales.
                </h2>
                <p class="fmstr-cmp-real-polls__intro">
                  Tres equipos que hicieron una votación en Formester el trimestre pasado y lo que obtuvieron.
                </p>
              </div>

              <div class="fmstr-cmp-real-polls__grid">
                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Éxito del cliente</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">CSAT después de la renovación</h3>
                      <p class="fmstr-cmp-real-polls__meta"><b>Fuente:</b> Equipo de éxito del cliente, SaaS B2B</p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Resultado:</b> 1 pregunta, comentario opcional, anónima
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">5 preguntas</span>
                        <span class="fmstr-cmp-real-polls__pill">45 s para completarla</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          ¿Cómo calificarías la llamada de renovación? (escala de 1 a 5)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          ¿Hay algo que deberíamos haber hecho de otra manera? (texto abierto, opcional)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">¿Nos recomendarías a un colega? (sí / no / no sé)</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">2 preguntas condicionales más</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/customer-satisfaction-survey-696/')"
                    >Usar esta plantilla (en inglés) →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Evento en vivo</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Pulso de la audiencia en vivo</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Fuente:</b> Equipo de marketing, organizador de una conferencia virtual
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Resultado:</b> QR proyectado en el escenario, recuento en vivo a la vista de la sala
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">3 preguntas</span>
                        <span class="fmstr-cmp-real-polls__pill">30 s para completarla</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          ¿Cuál de estas funciones es la más importante para ti? (3 opciones, opción múltiple)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          ¿Qué tan probable es que uses lo que mostramos hoy? (escala de 1 a 10)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">¿Quieres la grabación? (sí / no, pide el correo)</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Gráfico en tiempo real en pantalla</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/event-feedback-survey-698/')"
                    >Usar esta plantilla (en inglés) →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Comunicación interna</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Pulso del viernes</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Fuente:</b> Equipo de comunicación interna, área de ingeniería de 80 personas
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Resultado:</b> Insertada en la intranet, restringida por correo de la empresa
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">2 preguntas</span>
                        <span class="fmstr-cmp-real-polls__pill">20 s para completarla</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          ¿Cómo estuvo tu semana? (buena / normal / difícil, anónima)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">¿Algo te está bloqueando? (texto abierto, opcional)</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Gráfico de tendencia de 12 semanas</div>
                  </article>
                  <a
                    class="fmstr-cmp-real-polls__cta"
                    :href="lp('/templates/employee-engagement-survey-template-17645/')"
                    >Usar esta plantilla (en inglés) →</a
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
          <section class="fmstr-cmp-poll-attributes" aria-labelledby="fmstr-cmp-poll-attributes-title">
            <div class="fmstr-cmp-poll-attributes__container">
              <div class="fmstr-cmp-poll-attributes__header">
                <h2 id="fmstr-cmp-poll-attributes-title" class="fmstr-cmp-poll-attributes__title">
                  Qué acepta este creador de votaciones, qué produce y dónde se publica.
                </h2>
                <p class="fmstr-cmp-poll-attributes__intro">
                  Referencia para leer de un vistazo. Úsala antes de elegir un plan gratis que se te quede corto.
                </p>
              </div>

              <dl class="fmstr-cmp-poll-attributes__list">
                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <path d="M14 3v5h5M21 8v13H3V3h11l7 5z"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Entradas</strong>
                      <span>Lo que puedes agregar</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Un prompt de texto para la IA, una lista de preguntas que escribiste y pegas, un PDF (de hasta 100
                      MB en el plan gratis) o una plantilla de la biblioteca para empezar.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Prompt</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Lista pegada</span>
                      <span class="fmstr-cmp-poll-attributes__chip">PDF</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Plantilla</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9 12l2 2 4-4"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Tipos de pregunta</strong>
                      <span>Lo que puede preguntar la votación</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Opción única, opción múltiple, lista desplegable, verdadero/falso (se entrega como opción única),
                      calificación (de 1 a 5 / de 1 a 10), ordenar por preferencia y texto abierto. La elección con
                      imágenes y la matriz existen como campos manuales (la IA no los genera automáticamente).
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Única</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Múltiple</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Desplegable</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Calificación</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Orden</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Texto abierto</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Compartir</strong>
                      <span>Cómo la compartes</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Enlace público, código QR (JPEG / SVG / PNG), seis modos de inserción (en línea, ventana
                      emergente, barra lateral, pestaña lateral, popover, pantalla completa) y opciones nativas para
                      compartir en sitio web, correo, Shopify, WordPress, Webflow, Canva y Wix.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Enlace</span>
                      <span class="fmstr-cmp-poll-attributes__chip">QR</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Inserción x 6</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Nativas x 7</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Integraciones</strong>
                      <span>Lo que puedes conectar</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit,
                      Webhooks (3 eventos), GA4 y GTM de forma nativa. Además, Zapier para más de 1.000 aplicaciones
                      más.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">HubSpot</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Sheets</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Slack</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Stripe</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Webhooks</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Zapier</span>
                    </div>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-agents-api" aria-labelledby="fmstr-cmp-agents-api-title">
            <div class="fmstr-cmp-agents-api__container">
              <div class="fmstr-cmp-agents-api__header">
                <span class="fmstr-cmp-agents-api__eyebrow">Agentes + API</span>
                <h2 id="fmstr-cmp-agents-api-title" class="fmstr-cmp-agents-api__title">
                  Los datos de tus votaciones, listos para la IA que ya usas.
                </h2>
                <p class="fmstr-cmp-agents-api__intro">
                  La mayoría de las herramientas de votaciones terminan en el panel. Formester ofrece un servidor MCP y
                  una API REST pública para que el agente en el que ya confías pueda leer las respuestas, crear tickets
                  nuevos o enviar los resultados al resto de tus herramientas.
                </p>
              </div>

              <div class="fmstr-cmp-agents-api__grid">
                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Conecta Claude o ChatGPT a los datos de tus votaciones.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Claude</span>
                    <span class="fmstr-cmp-agents-api__chip">ChatGPT</span>
                    <span class="fmstr-cmp-agents-api__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Dale al agente un token con los permisos adecuados. Pídele que resuma la votación de clima de la
                    semana pasada, que marque los comentarios que mencionan “burnout” o que compare las puntuaciones de
                    CSAT de dos segmentos. El agente lee con los mismos permisos que usa la API, así que ve lo que tú
                    autorizaste.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Leer la documentación de MCP (en inglés) →</a
                  >
                </article>

                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge fmstr-cmp-agents-api__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Envía y recupera las respuestas de tus votaciones por programación.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Token de autoservicio</span>
                    <span class="fmstr-cmp-agents-api__chip">Permisos a nivel de organización</span>
                    <span class="fmstr-cmp-agents-api__chip">Plan Business o superior</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Recupera los envíos de una votación, genera enlaces con datos rellenados y activa webhooks con los
                    eventos de envío. El token se emite por autoservicio en app.formester.com/api. La v1 (a nivel de
                    formulario) está obsoleta; la v2 (a nivel de organización) es el camino a seguir.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-api.html"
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <div class="fmstr-cmp-templates-grid__header">
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Más de 100 plantillas de votaciones listas. Elige una y publícala en dos minutos.
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Seis de las plantillas de votaciones más usadas de la biblioteca de Formester: CSAT, NPS, compromiso
                  del equipo, opiniones de un evento y conocimiento de marca. Todas se abren en el editor con la lógica
                  de las preguntas ya configurada. Las plantillas están en inglés.
                </p>
              </div>

              <div class="fmstr-cmp-templates-grid__grid">
                <a :href="lp('/templates/customer-satisfaction-survey-696/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      ></polygon>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Encuesta de satisfacción del cliente (CSAT)</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">CSAT de una pregunta con seguimiento opcional.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/customer-feedback-survey-17647/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Encuesta de opinión de clientes</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Cinco preguntas después de la compra, con seguimiento condicional.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/employee-engagement-survey-template-17645/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Encuesta de compromiso de los empleados</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Anónima, de diez preguntas, con frecuencia semanal.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/event-feedback-survey-698/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Encuesta de opinión de un evento</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Tres preguntas, con QR para compartir en el escenario.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/conference-feedback-survey-27598/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <path d="M3 3h18v4H3zM3 11h12v4H3zM3 19h18v2H3z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Encuesta de opinión de una conferencia</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Ranking de varias sesiones con texto abierto.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/brand-awareness-survey-template-1659/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <circle cx="12" cy="12" r="10"></circle>
                      <path
                        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                      ></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Encuesta de conocimiento de marca</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Conocimiento, recuerdo y recomendación.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>
              </div>

              <div class="fmstr-cmp-templates-grid__footer">
                <a class="fmstr-cmp-templates-grid__footer-link" :href="lp('/templates/categories/survey-forms/')"
                  >Ver más de 100 plantillas de votaciones (en inglés) →</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      note="Los testimonios se tradujeron del inglés."
      version="home"
      :heading="c14_heading"
      :testimonials="c14_testimonials"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="c15_ctaValue" class="page-component-item" />

    <FaqSection :title="c16_title" :faqList="c16_faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-title">
            <div class="fmstr-cmp-more-ai-tools__container">
              <div class="fmstr-cmp-more-ai-tools__header">
                <h2 id="fmstr-cmp-more-ai-tools-title" class="fmstr-cmp-more-ai-tools__title">
                  Más herramientas de IA de Formester.
                </h2>
              </div>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-form-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                      <path d="M9 9h6M9 13h6M9 17h3"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Generador de formularios con IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Crea cualquier formulario web a partir de un prompt, un PDF o una plantilla.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-survey-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                      <path d="M8 21h8M12 17v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Generador de encuestas con IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">Genera encuestas completas con lógica condicional.</p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-quiz-maker/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Creador de quizzes con IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Puntúa los quizzes automáticamente con umbrales de aprobado y reprobado.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/build-conditional-logic-forms-with-ai/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <circle cx="6" cy="6" r="3"></circle>
                      <circle cx="18" cy="6" r="3"></circle>
                      <circle cx="12" cy="18" r="3"></circle>
                      <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">IA para lógica condicional</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Lógica con ramificaciones, explicada con palabras sencillas.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.es'
import * as englishPlans from '@/constants/plan'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/votacion-online/'
const TITLE = 'Crear votación online gratis en 30 segundos | Formester'
const DESCRIPTION =
  'Crea una votación online gratis para eventos, clientes o equipos. Lista en 30 segundos, compártela con enlace, QR o inserción y mira los resultados en vivo.'

// "$13" -> "13", for the FAQ text.
const amount = (plan) => plan.price.replace('$', '')

const c0_description =
  'Escribe tu pregunta, agrega las opciones y publica una votación online en menos de un minuto. El plan Free no tiene límite de votaciones ni de respuestas, así que nunca se te queda corto. Resultados en vivo, código QR y seis modos de inserción, todo en el plan gratis.'
const c0_title = [
  {
    id: 4944,
    text: 'Crea una ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  {
    id: 4946,
    text: 'votación online atractiva',
    highlight: true,
    color: '#000000',
    bold: false,
  },
  {
    id: 4947,
    text: ' gratis en segundos.',
    highlight: false,
    color: '#000000',
    bold: false,
  },
]
const c0_suggestions = [
  {
    id: 44,
    text: 'Crea una votación de 1 pregunta con 3 opciones para probar un eslogan para un tuit.',
    label: 'Votación de eslogan',
  },
  {
    id: 43,
    text: 'Crea una votación en vivo para las preguntas y respuestas de una conferencia, con un código QR y resultados en tiempo real.',
    label: 'Votación en vivo',
  },
  {
    id: 45,
    text: 'Crea una votación de funciones con 5 funciones candidatas y voto por orden de preferencia.',
    label: 'Votación de funciones',
  },
]
const c0_footerItems = [
  {
    id: 2669,
    text: '✓ Respuestas ilimitadas, gratis',
  },
  {
    id: 2670,
    text: '✓ Resultados en vivo, en tiempo real',
  },
  {
    id: 2671,
    text: '✓ Seis modos de inserción + QR',
  },
  {
    id: 2672,
    text: `✓ ${TEAM_COUNT} equipos usan Formester`,
  },
]
const c1_title = []
const c1_logos = [
  {
    id: 4097,
    imageAlt: 'Tedx Paris Organizer',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_3c0e17bf72.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4098,
    imageAlt: 'Vue Jobs',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vue_jobs_9705e4cfbe.svg',
    width: 110,
    height: null,
    image: null,
  },
  {
    id: 4099,
    imageAlt: 'Mayple',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/mayple_67fe487816.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4101,
    imageAlt: 'Equipal',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/equipment_connect_b753319419.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4100,
    imageAlt: 'Vue Conference Toronto',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_black_43e8b6a164.png',
    width: null,
    height: null,
    image: null,
  },
]
const c2_title = [
  {
    id: 4945,
    text: `Más de ${USER_COUNT} empresas de todo el mundo confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_description =
  'Crea y gestiona votaciones online atractivas con funciones de IA, personalización sencilla y analíticas detalladas. El creador de votaciones con IA gratis de Formester te ayuda a diseñar, compartir y seguir tus votaciones sin esfuerzo, para que más personas participen y tomes mejores decisiones.'
const c3_title = [
  {
    id: 4949,
    text: 'Ventajas de nuestro creador de votaciones con IA gratis',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c3_itemList = [
  {
    id: 2500,
    title: 'Votaciones creadas con IA',
    description:
      'Genera preguntas para tu votación al instante con nuestro generador de votaciones con IA. Ahorra tiempo y crea votaciones online relevantes sin empezar de cero.',
    description_markdown:
      'Deja que la IA escriba las preguntas de tu votación al instante. Ahorra tiempo y crea votaciones relevantes sin empezar de cero.',
    icon: null,
    cardImage: {
      id: 4107,
      imageAlt: 'star icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2318,
        name: 'rocket icon.svg',
        alternativeText: 'rocket icon',
        caption: 'rocket icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'Rocket_3a244016f9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.26,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Rocket_3a244016f9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:38.688Z',
        updatedAt: '2025-02-28T02:41:08.277Z',
      },
    },
  },
  {
    id: 2511,
    title: 'Marca propia',
    description:
      'Personaliza tus votaciones online con tu logotipo, los colores de tu marca y tus estilos para mantener una imagen coherente y profesional.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4109,
      imageAlt: 'star icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2333,
        name: 'form icon.svg',
        alternativeText: 'form icon',
        caption: 'form icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_756dc56363',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_756dc56363.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:59:30.068Z',
        updatedAt: '2025-01-20T09:59:11.286Z',
      },
    },
  },
  {
    id: 2506,
    title: 'Funciones avanzadas',
    description:
      'Crea votaciones más inteligentes con ramificaciones según la lógica, límites de respuestas y control total de los ajustes de tu votación.\n',
    description_markdown:
      'Usa ramificaciones de preguntas según la lógica, límites de respuestas y control del formulario para crear votaciones más inteligentes.\n\n',
    icon: null,
    cardImage: {
      id: 4108,
      imageAlt: 'workflow icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2329,
        name: 'lightning icon.svg',
        alternativeText: 'lightning icon',
        caption: 'lightning icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_1_b405fd6170',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.01,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_1_b405fd6170.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:58:22.595Z',
        updatedAt: '2025-01-20T09:58:53.385Z',
      },
    },
  },
  {
    id: 2509,
    title: 'Formas fáciles de compartir',
    description:
      'Comparte tu votación online gratis con un enlace, en redes sociales, con un código para insertarla o con un código QR, y llega rápido a más participantes.\n',
    description_markdown:
      'Comparte las votaciones creadas con IA con un enlace, en redes sociales, insertadas o con códigos QR, para recibir respuestas más rápido.\n\n',
    icon: null,
    cardImage: {
      id: 4113,
      imageAlt: 'share icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2316,
        name: 'share icon.svg',
        alternativeText: 'share icon',
        caption: 'share icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'share_d2999e5244',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.17,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/share_d2999e5244.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:25.463Z',
        updatedAt: '2025-02-28T02:40:50.459Z',
      },
    },
  },
  {
    id: 2503,
    title: 'Trabajo en equipo',
    description:
      'Invita a tu equipo a crear, editar y gestionar votaciones en conjunto. Ideal para empresas, agencias y equipos de marketing.\n',
    description_markdown:
      'Invita a otras personas a crear, editar y revisar votaciones en conjunto. Perfecto para equipos y agencias.\n\n',
    icon: null,
    cardImage: {
      id: 4110,
      imageAlt: 'user icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2315,
        name: 'users.svg',
        alternativeText: 'verified icon',
        caption: 'verified icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'users_5ce268193d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.13,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/users_5ce268193d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:18.034Z',
        updatedAt: '2024-12-11T03:15:19.241Z',
      },
    },
  },
  {
    id: 2504,
    title: 'Analíticas detalladas de la votación',
    description:
      'Sigue las respuestas, las tasas de finalización y los abandonos para mejorar el rendimiento y crear mejores votaciones con el tiempo.\n',
    description_markdown:
      'Sigue las tasas de respuesta, los abandonos y los datos de finalización para mejorar tus próximas votaciones.',
    icon: null,
    cardImage: {
      id: 4111,
      imageAlt: 'analytics icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2312,
        name: 'workflow icon.svg',
        alternativeText: 'workflow icon',
        caption: 'workflow icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_2_1d92a30aa9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.64,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_2_1d92a30aa9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:35:14.433Z',
        updatedAt: '2025-03-04T03:25:35.730Z',
      },
    },
  },
]
const c5_description =
  'Crea y publica una votación online profesional en minutos con el creador de votaciones con IA de Formester. Empieza con IA o con plantillas, personaliza el diseño y empieza a recibir respuestas sin programar.'
const c5_title = [
  {
    id: 4950,
    text: 'Cómo crear una votación online con Formester en cuatro pasos',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c5_itemList = [
  {
    id: 2507,
    title: 'Escribe tu pregunta o pega tu tema',
    description:
      'Usa el creador de arriba, escribe un prompt en el generador con IA o empieza con una plantilla de votación (CSAT, NPS, opiniones de un evento, clima del equipo, conocimiento de marca). La IA completa las opciones de respuesta y tú puedes editarlas, reordenarlas o reemplazarlas.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4114,
      imageAlt: 'Ir a la pestaña “Create with AI” en Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2010,
        name: 'a screenshot of creating a form in formester.svg',
        alternativeText: 'captura de pantalla de la creación de un formulario en Formester',
        caption: 'a screenshot of creating a form in formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_406e118d52',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 61.51,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_406e118d52.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:20.713Z',
        updatedAt: '2024-09-06T10:56:44.322Z',
      },
    },
  },
  {
    id: 2505,
    title: 'Define las reglas',
    description:
      'Elige el tipo de pregunta, decide si las respuestas son anónimas, limita el número de respuestas, define una fecha de cierre y escoge si los votantes ven los resultados en vivo. Nada de esto requiere un plan de pago.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 4112,
      imageAlt: 'Describir la votación',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2055,
        name: 'Component 926 (1).svg',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_926_1_d3d6c9d4a9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 134.64,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_1_d3d6c9d4a9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-09T01:20:09.980Z',
        updatedAt: '2024-09-09T01:20:09.980Z',
      },
    },
  },
  {
    id: 2508,
    title: 'Publícala y compártela con un enlace, un QR o insertada',
    description:
      'Copia el enlace público, descarga un código QR en JPEG, SVG o PNG, o toma uno de los seis códigos de inserción para ponerlo en tu sitio, en tu presentación, en un artículo de tu centro de ayuda o en tu correo.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4115,
      imageAlt: 'Personalizar la votación',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2335,
        name: 'Component 931.png',
        alternativeText: 'captura de pantalla de la pantalla de publicación de Formester',
        caption: 'a screenshot of formester publish ui',
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_931_6d1d4e253f.png',
            hash: 'small_Component_931_6d1d4e253f',
            mime: 'image/png',
            name: 'small_Component 931.png',
            path: null,
            size: 45.05,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_931_6d1d4e253f.png',
            hash: 'thumbnail_Component_931_6d1d4e253f',
            mime: 'image/png',
            name: 'thumbnail_Component 931.png',
            path: null,
            size: 12.17,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_931_6d1d4e253f',
        ext: '.png',
        mime: 'image/png',
        size: 13.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_931_6d1d4e253f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:02:06.083Z',
        updatedAt: '2024-12-11T03:44:03.282Z',
      },
    },
  },
  {
    id: 2510,
    title: 'Analiza los resultados y actúa',
    description:
      'Abre el panel, mira cómo se actualizan en tiempo real el número de respuestas y un gráfico por opción, filtra por fecha o por origen, marca el spam, exporta a CSV o envía los datos a HubSpot, Google Sheets, Slack o tu CRM mediante Webhooks.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4116,
      imageAlt: 'Compartir y recibir respuestas',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2341,
        name: 'Component 926.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Component_926_628193a9ba.png',
            hash: 'large_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'large_Component 926.png',
            path: null,
            size: 102.67,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_926_628193a9ba.png',
            hash: 'small_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'small_Component 926.png',
            path: null,
            size: 38.5,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Component_926_628193a9ba.png',
            hash: 'medium_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'medium_Component 926.png',
            path: null,
            size: 68.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_926_628193a9ba.png',
            hash: 'thumbnail_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'thumbnail_Component 926.png',
            path: null,
            size: 11.63,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_926_628193a9ba',
        ext: '.png',
        mime: 'image/png',
        size: 22.19,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_628193a9ba.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:04:10.169Z',
        updatedAt: '2024-11-05T19:04:10.169Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 4948,
    text: 'Crea votaciones avanzadas',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c9_itemList = [
  {
    id: 2499,
    title: 'Ramificación de preguntas',
    description:
      'Usa la lógica condicional para guiar a las personas según sus respuestas. Crea recorridos personalizados, muestra las preguntas que corresponden y obtén datos más útiles con votaciones online más inteligentes.',
    description_markdown: `Usa la **[lógica condicional](${lp('/features/conditional-logic/')})** para guiar a las personas según sus respuestas. Crea recorridos personalizados, muestra las preguntas que corresponden y obtén datos más útiles con votaciones online más inteligentes.`,
    icon: null,
    cardImage: {
      id: 4103,
      imageAlt: 'interfaz de la lógica condicional de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2336,
        name: 'Component 942.png',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_942_1cfab7e277.png',
            hash: 'small_Component_942_1cfab7e277',
            mime: 'image/png',
            name: 'small_Component 942.png',
            path: null,
            size: 32.92,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_942_1cfab7e277.png',
            hash: 'thumbnail_Component_942_1cfab7e277',
            mime: 'image/png',
            name: 'thumbnail_Component 942.png',
            path: null,
            size: 9.36,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_942_1cfab7e277',
        ext: '.png',
        mime: 'image/png',
        size: 11.22,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_942_1cfab7e277.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:02:15.599Z',
        updatedAt: '2024-11-05T19:02:15.599Z',
      },
    },
  },
  {
    id: 2498,
    title: 'Recuperación de envíos parciales',
    description:
      'Con los envíos parciales activados, puedes ver las respuestas de las personas aunque no terminen la votación. Así no pierdes datos valiosos de quienes se van antes de tiempo. Tienes una imagen más completa de lo que piensa la gente, sin perder respuestas.',
    description_markdown: `Con los **[envíos parciales](${lp('/features/partial-submissions/')})** activados, puedes ver las respuestas de las personas aunque no terminen la votación. Así no pierdes datos valiosos de quienes se van antes de tiempo. Tienes una imagen más completa de lo que piensa la gente, sin perder respuestas.`,
    icon: null,
    cardImage: {
      id: 4102,
      imageAlt: 'interfaz de los envíos parciales de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1998,
        name: "a screenshot of formester's partial submission.svg",
        alternativeText: 'captura de pantalla de los envíos parciales de Formester',
        caption: "a screenshot of formester's partial submission",
        width: 682,
        height: 522,
        formats: null,
        hash: 'Component_926_734dda95ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 170.65,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_734dda95ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:47:36.803Z',
        updatedAt: '2024-09-06T10:48:14.042Z',
      },
    },
  },
  {
    id: 2502,
    title: 'Respuesta automática por correo',
    description:
      'Envía correos automáticos cuando alguien responde una votación. Agradece su participación o comparte información de seguimiento. Es una forma sencilla de mantener el contacto y de lograr que tu audiencia participe más.',
    description_markdown: `Envía correos automáticos cuando alguien responde una votación con la **[respuesta automática por correo](${lp('/features/autoresponder-email/')})**. Agradece su participación o comparte información de seguimiento. Es una forma sencilla de mantener el contacto y de lograr que tu audiencia participe más.`,
    icon: null,
    cardImage: {
      id: 4104,
      imageAlt: 'interfaz de la respuesta automática por correo de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2381,
        name: "a screenshot of formester's email autoresponder ui.svg",
        alternativeText: 'captura de pantalla de la respuesta automática por correo de Formester',
        caption: "a screenshot of formester's email autoresponder ui",
        width: 682,
        height: 522,
        formats: null,
        hash: 'a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 209.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-11T03:27:24.204Z',
        updatedAt: '2024-11-11T04:25:47.541Z',
      },
    },
  },
  {
    id: 2501,
    title: 'Limitador de formulario',
    description:
      'Limita el número de respuestas, define una fecha de cierre firme y restringe por IP o por correo para que nadie vote dos veces. Sirve para votaciones con tiempo limitado (una votación de marca de 24 horas), con cupo limitado (los primeros 200 votos participan en el sorteo) y para votaciones que exigen integridad (un voto por persona).',
    description_markdown: `Define límites de tiempo y de respuestas con el **[limitador de formulario](${lp('/features/form-limiter/')})** en tus votaciones online. Ayuda cuando haces votaciones con fecha límite o exclusivas. Define un tope de respuestas para mantener el control y recopilar solo los datos que necesitas.`,
    icon: null,
    cardImage: {
      id: 4105,
      imageAlt: 'interfaz del limitador de formulario de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2022,
        name: 'a screenshot of setting form response limits in formester.svg',
        alternativeText: 'captura de pantalla de la configuración de límites de respuestas en Formester',
        caption: 'a screenshot of setting form response limits in formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_926_1_2340a59b8c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 159.72,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_1_2340a59b8c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T11:00:40.675Z',
        updatedAt: '2024-09-06T11:02:38.112Z',
      },
    },
  },
  {
    id: 2497,
    title: 'Generador de códigos QR',
    description:
      'Descarga un código QR en JPEG, SVG o PNG, cambia su color al de tu marca y ponlo en una diapositiva, un volante impreso o un inserto de empaque. La misma URL de la votación respalda todos los QR, así que la pestaña de analíticas sabe qué versión trajo los votos.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4106,
      imageAlt: 'interfaz del generador de códigos QR de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2013,
        name: 'a screenshot of sharing a custom qr code in formester.svg',
        alternativeText: 'captura de pantalla de cómo compartir un código QR personalizado en Formester',
        caption: 'a screenshot of sharing a custom qr code in formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_3_35ae251d81',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 110.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_3_35ae251d81.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:21.303Z',
        updatedAt: '2024-09-06T10:58:02.629Z',
      },
    },
  },
]
const c14_heading = [
  {
    id: 4951,
    text: 'Lo que dicen los clientes de Formester',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c14_testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace muy bien lo que tiene que hacer.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y varios eran difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y su facilidad de uso es impecable. ¡Lo recomiendo mucho!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
]
const c15_ctaValue = {
  id: 67,
  description: 'Accede a IA avanzada, formularios ilimitados y más. Mira los precios para ver los detalles.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: '¿Listo para crear tu formulario perfecto?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,

      text: 'Empezar gratis',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c16_title = [
  {
    id: 4952,
    text: 'Preguntas frecuentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c16_faqList = [
  {
    id: 2519,
    header: '¿El creador de votaciones gratis es realmente gratis?',
    body: `Sí. El plan Free incluye formularios ilimitados (votaciones incluidas) con respuestas ilimitadas, todos los tipos de campo, el generador de preguntas con IA y el panel de resultados en vivo. En las votaciones gratis se muestra la marca de Formester; quitarla empieza en el plan Personal (US$${amount(englishPlans.personalMonthly)} al mes).`,
    body_markdown: null,
    list: [],
  },
  {
    id: 2518,
    header: '¿Puedo crear una votación sin registrarme?',
    body: 'Puedes crear y ver una votación en esta misma página sin cuenta. Para publicarla (y que otras personas voten) necesitas una cuenta gratis, para que podamos guardar las respuestas en tu panel. Registrarte toma unos 20 segundos y nunca te pedimos tarjeta de crédito.\n',
    body_markdown: null,
    list: [],
  },
  {
    id: 2523,
    header: '¿Hay un límite de respuestas en el plan gratis?',
    body: 'No. El plan Free incluye respuestas ilimitadas en todas tus votaciones y formularios juntos, sin tope por votación.\n',
    body_markdown: null,
    list: [],
  },
  {
    id: 2517,
    header: '¿Cómo comparto una votación cuando ya está lista?',
    body: 'De seis formas. Un enlace público, un código QR descargable (JPEG, SVG o PNG), seis modos de inserción (en línea, ventana emergente, barra lateral, pestaña lateral, popover y pantalla completa) y opciones nativas para compartir en sitio web, correo, Shopify, WordPress, Webflow, Canva y Wix.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2520,
    header: '¿Qué tipos de preguntas genera la IA?',
    body: 'Opción única, opción múltiple, lista desplegable, verdadero/falso (se entrega como opción única con las opciones Verdadero y Falso), calificación (de 1 a 5 o de 1 a 10), ordenar por preferencia y texto abierto. La elección con imágenes y la matriz existen como campos manuales que agregas tú.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2524,
    header: '¿Puedo hacer una votación anónima?',
    body: 'Sí. El modo anónimo se activa con un solo interruptor. No se guarda ninguna IP, ningún correo ni ningún identificador con la respuesta. También puedes hacer la votación sin anonimato y pedir un campo de correo si quieres dar seguimiento.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2521,
    header: '¿Puedo mostrar los resultados en vivo a los votantes mientras votan?',
    body: 'Sí. El interruptor de resultados en vivo muestra el recuento actual a cada votante justo después de votar. Tu panel se actualiza en tiempo real, sin recargar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2522,
    header: '¿Sirve la votación para consultar al público en vivo en eventos?',
    body: 'Sirve para votaciones asincrónicas con el público (publicas un QR, los asistentes votan y los resultados llegan al panel). No es una herramienta de votación para presentaciones en vivo como Slido. Si necesitas que los resultados cambien una diapositiva durante una charla en vivo, Slido y Mentimeter son lo indicado; si necesitas una votación rápida con el público que el anfitrión pueda leer en el celular, Formester sirve.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2526,
    header: '¿Puedo conectar los resultados a HubSpot, Slack o Google Sheets?',
    body: 'Sí. Hay integraciones nativas con HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, Webhooks (tres eventos), GA4 y Google Tag Manager. Además, Zapier para más de 1.000 aplicaciones más. Los Webhooks se activan con cada voto nuevo.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2525,
    header: '¿Qué idiomas admite el creador de votaciones?',
    body: 'La traducción con IA cubre más de 180 idiomas. También puedes traducir campo por campo si quieres un texto perfecto. La misma votación, varias versiones de idioma y un solo panel.',
    body_markdown: null,
    list: [],
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-07-13T04:48:34.271Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'votación online, crear votación, votaciones en línea, encuesta rápida, crear votación gratis, creador de votaciones con IA',
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_',
        ],
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: '49D, Jugsalai',
            addressCountry: 'India',
            addressLocality: 'Jamshedpur',
          },
          {
            '@type': 'PostalAddress',
            addressRegion: 'Delaware',
            streetAddress: '2035 Sunset Lake',
            addressCountry: 'USA',
          },
        ],
        contactPoint: {
          url: 'https://formester.com/contact',
          '@type': 'ContactPoint',
          email: 'support@formester.com',
          contactType: 'customer support',
        },
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Creador de votaciones con IA de Formester',
        '@type': 'SoftwareApplication',
        description:
          'Formester es un creador de votaciones con IA gratis que te permite crear, personalizar y compartir votaciones online sin programar. Genera las preguntas con IA, recibe respuestas y analiza los resultados en un solo panel.',
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#product`,
        name: 'Creador de votaciones de Formester',
        '@type': 'Product',
        brand: {
          name: 'Formester',
          '@type': 'Brand',
        },
        description:
          'Crea votaciones online gratis con IA en Formester. Haz votaciones atractivas, personaliza el diseño, compártelas donde quieras y analiza las respuestas con analíticas detalladas.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingValue: '4.7',
          reviewCount: '33',
        },
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: '¿Cuál es el mejor creador de votaciones gratis para votaciones online?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Formester es un creador de votaciones online gratis que te permite crear y compartir votaciones sin programar. Puedes usar IA para generar las preguntas, personalizar el diseño y recibir las respuestas en un solo panel.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Cómo creo una votación con un creador de votaciones con IA?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ingresa a Formester, elige el generador de votaciones con IA o una plantilla lista, agrega tu tema y la herramienta crea las preguntas al instante. Personaliza la votación y publícala para empezar a recibir respuestas.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Formester es un creador de votaciones online gratis?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Formester ofrece un creador de votaciones gratis con el que puedes crear, compartir y recibir respuestas. Las funciones avanzadas, como analíticas, marca propia e integraciones, están en los planes de pago.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Puedo compartir mi votación online donde quiera?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Cuando termines tu votación, puedes compartirla con un enlace, insertarla en tu sitio web, publicarla en redes sociales o generar un código QR para recibir respuestas desde cualquier dispositivo.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Puedo personalizar el diseño y la marca de mi votación?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Puedes personalizar los colores, las fuentes, el logotipo, el diseño y el estilo de las preguntas para que coincidan con tu marca y tus votaciones online se vean profesionales.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿El creador de votaciones con IA ofrece analíticas y resultados?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Formester ofrece analíticas detalladas de la votación, como el número de respuestas, la tasa de finalización y datos sobre los participantes, para que entiendas los resultados y mejores tus próximas votaciones.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Puedo limitar las respuestas de mi votación online?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Puedes definir límites de respuestas, fechas límite y controles de acceso para gestionar cuántas personas pueden responder tu votación y cuándo se cierra.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'El mejor creador de votaciones con IA gratis para votaciones online',
        '@type': 'WebPage',
        about: {
          '@id': `${PAGE_URL}#software`,
        },
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
