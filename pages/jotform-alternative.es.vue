<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-hero" aria-labelledby="fmstr-cmp-jot-hero-heading">
            <div class="fmstr-cmp-jot-hero__inner">
              <span class="fmstr-cmp-jot-hero__eyebrow">Alternativa a Jotform gratis</span>

              <h1 id="fmstr-cmp-jot-hero-heading" class="fmstr-cmp-jot-hero__heading">
                La alternativa a Jotform con
                <span class="fmstr-cmp-jot-hero__heading-accent">generador de formularios con IA</span> en el plan
                gratis
              </h1>

              <p class="fmstr-cmp-jot-hero__sub">
                Si buscas una alternativa a Jotform, Formester incluye en el plan gratis la generación de formularios
                con IA, las PWA sin conexión y los pagos, con formularios y respuestas sin límite. El plan gratis de
                Jotform se queda en 5 formularios y 100 respuestas al mes, y su plan Gold cuesta US$99 al mes.
              </p>

              <div class="fmstr-cmp-jot-hero__cta-row">
                <a
                  href="https://app.formester.com/users/sign_up?locale=es"
                  class="fmstr-cmp-jot-hero__btn fmstr-cmp-jot-hero__btn--primary"
                  >Prueba Formester gratis</a
                >
                <a :href="lp('/pricing/')" class="fmstr-cmp-jot-hero__btn fmstr-cmp-jot-hero__btn--ghost"
                  >Ver precios</a
                >
              </div>

              <div class="fmstr-cmp-jot-hero__meta">
                <svg
                  class="fmstr-cmp-jot-hero__meta-check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Gratis para siempre</span>
                <span class="fmstr-cmp-jot-hero__meta-dot" aria-hidden="true"></span>
                <span>Sin tarjeta de crédito</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-jot-trust"
          :aria-label="`Más de ${TEAM_COUNT} equipos confían en nosotros y eligieron la alternativa a Jotform`"
        >
          <div class="fmstr-cmp-jot-trust__inner">
            <span class="fmstr-cmp-jot-trust__line">Más de {{ TEAM_COUNT }} equipos confían en nosotros</span>

            <a
              href="https://www.g2.com/products/formester/reviews"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester en G2: 4,8 estrellas"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,8</span>
              <span class="fmstr-cmp-jot-trust__platform">G2</span>
            </a>

            <a
              href="https://www.capterra.com/p/formester/reviews/"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester en Capterra: 4,7 estrellas"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,7</span>
              <span class="fmstr-cmp-jot-trust__platform">Capterra</span>
            </a>

            <a
              href="https://www.trustpilot.com/review/formester.com"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester en Trustpilot: 4,8 estrellas"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,8</span>
              <span class="fmstr-cmp-jot-trust__platform">Trustpilot</span>
            </a>

            <a
              href="https://www.producthunt.com/products/formester"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester en Product Hunt"
            >
              <span class="fmstr-cmp-jot-trust__platform">&starf; Product Hunt</span>
            </a>
          </div>
        </section>
      </div>
    </section>

    <StandoutFeatureDetail :title="c2_title" :itemList="c2_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-glance" aria-labelledby="fmstr-cmp-jot-glance-heading">
            <div class="fmstr-cmp-jot-glance__container">
              <header class="fmstr-cmp-jot-glance__header">
                <span class="fmstr-cmp-jot-glance__eyebrow">De un vistazo</span>
                <h2 id="fmstr-cmp-jot-glance-heading" class="fmstr-cmp-jot-glance__heading">
                  Formester frente a Jotform, en cinco puntos.
                </h2>
                <p class="fmstr-cmp-jot-glance__sub">
                  Lo que más pesa en la decisión, antes de leer el resto de esta comparación de alternativas a Jotform.
                </p>
              </header>

              <div class="fmstr-cmp-jot-glance__table-wrap">
                <table class="fmstr-cmp-jot-glance__table">
                  <thead>
                    <tr>
                      <th>Característica</th>
                      <th class="fmstr-cmp-jot-glance__col-formester">Formester</th>
                      <th>Jotform</th>
                      <th>Veredicto</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Límite de respuestas en el plan gratis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sin límite</td>
                      <td class="fmstr-cmp-jot-glance__cell">100 al mes</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        Gana Formester
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Límite de formularios en el plan gratis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sin límite</td>
                      <td class="fmstr-cmp-jot-glance__cell">5</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        Gana Formester
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Generador de formularios con IA en el plan gratis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sí</td>
                      <td class="fmstr-cmp-jot-glance__cell">Sí</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-tied">Empate</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Cobro de pagos integrado en el plan gratis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sí</td>
                      <td class="fmstr-cmp-jot-glance__cell">No (solo en planes de pago)</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        Gana Formester
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">API REST + servidor MCP</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">
                        API REST (Business) + MCP (todos los planes)
                      </td>
                      <td class="fmstr-cmp-jot-glance__cell">API REST + APIs Enterprise</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-tied">
                        Enfoque distinto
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-why-leave" aria-labelledby="fmstr-cmp-jot-why-leave-heading">
            <div class="fmstr-cmp-jot-why-leave__container">
              <header class="fmstr-cmp-jot-why-leave__header">
                <span class="fmstr-cmp-jot-why-leave__eyebrow">La lectura sincera</span>
                <h2 id="fmstr-cmp-jot-why-leave-heading" class="fmstr-cmp-jot-why-leave__heading">
                  Por qué los equipos dejan Jotform.
                </h2>
                <p class="fmstr-cmp-jot-why-leave__sub">
                  Cuatro motivos que nos han dado los equipos que se pasan a Formester.
                </p>
              </header>

              <div class="fmstr-cmp-jot-why-leave__grid">
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">Un precio que se percibe caro a gran escala.</h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Una comparación de Reddit que se cita mucho: unos US$9.000 al año por 10 usuarios en Jotform.
                    Formester Business cuesta US$45 al mes con pago anual (US$540 al año) por 25 puestos y respuestas
                    ilimitadas.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Límites del plan gratis que frenan a los equipos reales.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Jotform Free: 100 envíos al mes, 5 formularios, 100 MB de almacenamiento y sin puestos de equipo.
                    Cualquier equipo con varias campañas llega al límite desde el primer día.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Marca de Jotform y presión para mejorar de plan en los niveles bajos.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    La marca de Jotform aparece solo en el plan gratis Starter, con avisos frecuentes para mejorar el
                    plan y quitarla. Quitar la marca se desbloquea en Bronze, a US$34 al mes con pago anual, y no antes.
                    Los usuarios del plan gratis se quejan de que esos avisos interrumpen la creación del formulario.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Confusión sobre dónde se guardan los datos, en la UE o en EE. UU., fuera de los planes Enterprise.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Jotform ofrece centros de datos en la UE, pero la opción está explicada de forma desigual en sus
                    páginas de precios y solo queda del todo clara en Enterprise. Los equipos de la UE cuentan que les
                    cuesta confirmar dónde están sus datos.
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
          <section class="fmstr-cmp-jot-free" aria-labelledby="fmstr-cmp-jot-free-heading">
            <div class="fmstr-cmp-jot-free__container">
              <header class="fmstr-cmp-jot-free__header">
                <span class="fmstr-cmp-jot-free__eyebrow">Plan gratis</span>
                <h2 id="fmstr-cmp-jot-free-heading" class="fmstr-cmp-jot-free__heading">
                  Plan gratis: Formester frente a Jotform, lado a lado.
                </h2>
                <p class="fmstr-cmp-jot-free__sub">Lo que permite de verdad cada plan gratis, punto por punto.</p>
              </header>

              <div class="fmstr-cmp-jot-free__table-wrap">
                <table class="fmstr-cmp-jot-free__table">
                  <thead>
                    <tr>
                      <th>Función</th>
                      <th class="fmstr-cmp-jot-free__col-formester">Formester Free</th>
                      <th>Jotform Free</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Límite mensual de respuestas</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sin límite</td>
                      <td>100</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Formularios permitidos</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sin límite</td>
                      <td>5</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Almacenamiento de carga de archivos</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">100 MB</td>
                      <td>100 MB</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Generador de formularios con IA</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sí (prompt, lista de preguntas y PDF)</td>
                      <td>Sí</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Lógica condicional</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Limitada; completa en Personal</td>
                      <td>Sí (con límites)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Cobro de pagos integrado</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sí (Stripe, PayPal, Authorize.Net)</td>
                      <td>No (solo en planes de pago)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Modo de formulario sin conexión</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sí (instalación como PWA)</td>
                      <td>Sí (app móvil)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Quitar la marca</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Personal+</td>
                      <td>Bronze y superiores</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Firma electrónica</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Campo de carga de archivos</td>
                      <td>Sí (Jotform Sign)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">API REST</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Webhooks gratis; API completa en Business</td>
                      <td>Sí</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Servidor MCP para agentes de IA</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sí (todos los planes)</td>
                      <td>Sí (MCP remoto en mcp.jotform.com)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-pricing" aria-labelledby="fmstr-cmp-jot-pricing-heading">
            <div class="fmstr-cmp-jot-pricing__container">
              <header class="fmstr-cmp-jot-pricing__header">
                <span class="fmstr-cmp-jot-pricing__eyebrow">Precios</span>
                <h2 id="fmstr-cmp-jot-pricing-heading" class="fmstr-cmp-jot-pricing__heading">
                  Precios de Jotform y Formester, plan por plan.
                </h2>
                <p class="fmstr-cmp-jot-pricing__sub">
                  Se muestra el pago anual donde corresponde. Todos los precios están en dólares estadounidenses (USD).
                </p>
              </header>

              <div class="fmstr-cmp-jot-pricing__table-wrap">
                <table class="fmstr-cmp-jot-pricing__table">
                  <thead>
                    <tr>
                      <th>Nivel</th>
                      <th class="fmstr-cmp-jot-pricing__col-formester">Formester</th>
                      <th>Jotform</th>
                      <th>Nota</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Free</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        US$0 · respuestas y formularios sin límite, generador con IA, pagos
                      </td>
                      <td>US$0 · 100 respuestas al mes, 5 formularios, 100 MB</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        Formester ofrece formularios sin límite en el plan gratis
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Plan de pago inicial</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        Personal · US$12 al mes con pago anual, respuestas sin límite
                      </td>
                      <td>Bronze · US$34 al mes con pago anual (US$39 al mes con pago mensual), 1.000 respuestas</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        Formester cuesta unos US$22 menos al mes con pago anual
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Plan intermedio</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        Business · US$45 al mes con pago anual, respuestas sin límite, 25 puestos, API REST + MCP
                      </td>
                      <td>Silver · US$39 al mes con pago anual, 2.500 respuestas</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        Formester no tiene límite de respuestas; Silver se queda en 2.500 al mes
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Plan superior</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">Enterprise · a medida</td>
                      <td>Gold · US$99 al mes con pago anual; Enterprise por encima</td>
                      <td class="fmstr-cmp-jot-pricing__note">Escala de otra manera</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-paid" aria-labelledby="fmstr-cmp-jot-paid-heading">
            <div class="fmstr-cmp-jot-paid__container">
              <header class="fmstr-cmp-jot-paid__header">
                <span class="fmstr-cmp-jot-paid__eyebrow">Funciones de pago</span>
                <h2 id="fmstr-cmp-jot-paid-heading" class="fmstr-cmp-jot-paid__heading">
                  Funciones de pago de Jotform y Formester, punto por punto.
                </h2>
                <p class="fmstr-cmp-jot-paid__sub">
                  Lo que se desbloquea en los planes de pago de cada herramienta, agrupado según el motivo por el que
                  los equipos que buscan una alternativa mejoran de plan.
                </p>
              </header>

              <div class="fmstr-cmp-jot-paid__table-wrap">
                <table class="fmstr-cmp-jot-paid__table">
                  <thead>
                    <tr>
                      <th>Función</th>
                      <th class="fmstr-cmp-jot-paid__col-formester">
                        Formester (Personal US$12 / Business US$45 al mes, con pago anual)
                      </th>
                      <th>Jotform (Bronze US$34 / Silver US$39 / Gold US$99 al mes, con pago anual)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Volumen y puestos</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Límite mensual de respuestas en el plan de pago inicial</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sin límite (Personal)</td>
                      <td>1.000 (Bronze)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Límite mensual de respuestas en el plan intermedio</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sin límite (Business)</td>
                      <td>2.500 (Silver) / 10.000 (Gold)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Puestos de equipo (plan intermedio)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">25 (Business)</td>
                      <td>1 usuario en Bronze, Silver y Gold; varios usuarios solo en Enterprise</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Almacenamiento de archivos (plan intermedio)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">50 GB (Business)</td>
                      <td>1 GB (Bronze) / 10 GB (Silver) / 100 GB (Gold)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Lógica y comportamiento del formulario</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Profundidad de la lógica condicional</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Reglas completas por campo (Personal y superiores)
                      </td>
                      <td>Sí; lógica inteligente desde Bronze</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Cálculos y puntuación</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Puntuación automática de quizzes (gratis); cálculos en planes de pago
                      </td>
                      <td>Sí; cálculos avanzados en planes de pago</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Formularios en varios idiomas</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Sí; traducción con IA a más de 180 idiomas en Business
                      </td>
                      <td>Sí; más de 130 idiomas</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Marca y distribución</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Quitar la marca</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Personal (US$12 al mes con pago anual)</td>
                      <td>Bronze y superiores</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Dominio o subdominio propio</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Subdominio propio en Personal; dominio completo en Business
                      </td>
                      <td>Sobre todo en Enterprise</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Apps nativas para iOS y Android</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Instalación como PWA (gratis)</td>
                      <td>Sí (Jotform Mobile Forms)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Recogida de respuestas sin conexión</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sí (PWA, gratis)</td>
                      <td>Sí (app móvil y PDF rellenables)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Desarrolladores e IA</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">API REST</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Webhooks gratis; API REST completa en Business
                      </td>
                      <td>Sí (desde Bronze)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Servidor MCP (Claude, ChatGPT y agentes)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sí (todos los planes)</td>
                      <td>Sí (MCP remoto)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Firma electrónica</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Campo de carga de archivos</td>
                      <td>Sí (Jotform Sign)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Cumplimiento y seguridad</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">RGPD / RGPD del Reino Unido / CCPA</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sí</td>
                      <td>Sí; centros de datos en la UE</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">SOC 2 Tipo II</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Aún sin certificación</td>
                      <td>Sí (Enterprise)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">HIPAA</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Plan Enterprise</td>
                      <td>Sí en Gold (US$99 al mes con pago anual) y Enterprise; BAA disponible</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">ISO 27001</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Aún sin certificación</td>
                      <td>Sin confirmar</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Cifrado en reposo y TLS en tránsito</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sí; AES-256 con Stripe en los pagos</td>
                      <td>Sí; formularios cifrados desde Gold</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-lio" aria-labelledby="fmstr-cmp-jot-lio-heading">
            <div class="fmstr-cmp-jot-lio__container">
              <header class="fmstr-cmp-jot-lio__header">
                <span class="fmstr-cmp-jot-lio__eyebrow">Donde la comparación se vuelve concreta</span>
                <h2 id="fmstr-cmp-jot-lio-heading" class="fmstr-cmp-jot-lio__heading">
                  Lógica, integraciones y uso sin conexión: Formester frente a Jotform.
                </h2>
                <p class="fmstr-cmp-jot-lio__sub">
                  Las tres cosas que, según los equipos que buscan una alternativa a Jotform, pesaron de verdad en el
                  cambio. Comportamiento concreto, no casillas de una lista de funciones.
                </p>
              </header>

              <div class="fmstr-cmp-jot-lio__grid">
                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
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
                      <path d="M6 3v6a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v4"></path>
                      <circle cx="6" cy="3" r="2"></circle>
                      <circle cx="18" cy="21" r="2"></circle>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Lógica condicional que de verdad bifurca.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Reglas por campo para mostrar, ocultar, exigir o redirigir según varios campos, con cálculos y
                    redirección al enviar. El motor completo se desbloquea en Personal, a US$12 al mes con pago anual.
                    Jotform ofrece condiciones inteligentes desde Bronze, a US$34 al mes con pago anual, con lógica más
                    profunda en los planes superiores.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Reglas por campo, cálculos y redirección al enviar (Personal y superiores)</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Condiciones inteligentes (desde Bronze); lógica más profunda en Silver y Gold</span
                      >
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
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
                      <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
                      <path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Integraciones y conexión con agentes de IA.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Integración nativa con HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly,
                    OttoKit, GA4 y GTM. Los webhooks funcionan en todos los planes. API REST v2 en Business, más un
                    servidor MCP que se conecta a Claude o ChatGPT. Jotform también tiene más de 100 integraciones,
                    Jotform Sign y su propio servidor MCP remoto: la diferencia es el alcance, no que exista.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Más de 11 nativas, webhooks, Zapier, API REST y servidor MCP</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Más de 100 integraciones, Jotform Sign, más de 40 pasarelas de pago y servidor MCP remoto</span
                      >
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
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
                      <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                      <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
                      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
                      <line x1="12" y1="20" x2="12.01" y2="20"></line>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Formularios sin conexión que se instalan como apps.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Los formularios de Formester se instalan como PWA en celulares, tabletas y laptops. Los equipos en
                    campo recogen respuestas sin conexión, los envíos quedan en cola en el dispositivo y se sincronizan
                    en cuanto vuelve la red. Va en el plan gratis y no hay que instalar nada desde una tienda de apps.
                    Jotform ofrece el envío sin conexión con las apps nativas de iOS y Android de Jotform Mobile Forms,
                    en planes de pago.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Instalación como PWA, recogida sin conexión y sincronización automática (desde el plan
                        gratis)</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Sí, con Jotform Mobile Forms (apps nativas para iOS y Android)</span
                      >
                    </div>
                  </div>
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
          <section class="fmstr-cmp-jot-api-mcp" aria-labelledby="fmstr-cmp-jot-api-mcp-title">
            <div class="fmstr-cmp-jot-api-mcp__container">
              <header class="fmstr-cmp-jot-api-mcp__header">
                <span class="fmstr-cmp-jot-api-mcp__eyebrow">Para desarrolladores</span>
                <h2 id="fmstr-cmp-jot-api-mcp-title" class="fmstr-cmp-jot-api-mcp__title">
                  Los datos de tus formularios, listos para la IA que ya usas.
                </h2>
                <p class="fmstr-cmp-jot-api-mcp__intro">
                  Todos los planes de Formester incluyen un servidor MCP, y el plan Business añade acceso a la API REST.
                  Los envíos no se quedan en un CSV. Es la alternativa a Jotform pensada para equipos que usan agentes
                  de IA sobre sus datos.
                </p>
              </header>

              <div class="fmstr-cmp-jot-api-mcp__grid">
                <article class="fmstr-cmp-jot-api-mcp__card">
                  <span class="fmstr-cmp-jot-api-mcp__icon" aria-hidden="true">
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
                      <circle cx="6" cy="6" r="2.5"></circle>
                      <circle cx="18" cy="6" r="2.5"></circle>
                      <circle cx="12" cy="18" r="2.5"></circle>
                      <path d="M8 7l3 9M16 7l-3 9"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-jot-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-jot-api-mcp__card-title">
                    Conecta Formester a Claude, ChatGPT o cualquier modelo compatible con MCP.
                  </h3>
                  <div class="fmstr-cmp-jot-api-mcp__chips">
                    <span class="fmstr-cmp-jot-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Agentes propios</span>
                  </div>
                  <p class="fmstr-cmp-jot-api-mcp__body">
                    Conecta Formester a cualquier modelo compatible con MCP y deja que lea directamente los envíos de
                    tus formularios. Pregúntale a Claude “¿cuáles de los contactos del formulario de esta semana encajan
                    mejor?”, o haz que un agente propio puntúe las solicitudes de empleo según la descripción del puesto
                    y señale a los mejores candidatos para el reclutador.
                  </p>
                  <a class="fmstr-cmp-jot-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lee la documentación de MCP (en inglés) →</a
                  >
                </article>

                <article class="fmstr-cmp-jot-api-mcp__card">
                  <span class="fmstr-cmp-jot-api-mcp__icon" aria-hidden="true">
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
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                      <line x1="13" y1="4" x2="11" y2="20"></line>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-jot-api-mcp__badge fmstr-cmp-jot-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-jot-api-mcp__card-title">O crea directamente sobre la API REST.</h3>
                  <div class="fmstr-cmp-jot-api-mcp__chips">
                    <span class="fmstr-cmp-jot-api-mcp__chip">Token de autoservicio</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Plan Business o superior</span>
                  </div>
                  <p class="fmstr-cmp-jot-api-mcp__body">
                    Lleva los envíos de tus formularios a tu almacén de datos, genera desde tu CRM enlaces de
                    formularios ya rellenados o arma un flujo propio de enriquecimiento de datos. El token de
                    autoservicio está en app.formester.com/api, a dos clics. Sin tickets de soporte ni esperas.
                  </p>
                  <a class="fmstr-cmp-jot-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Lee la documentación de la API (en inglés) →</a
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
          <section class="fmstr-cmp-jot-why-pick" aria-labelledby="fmstr-cmp-jot-why-pick-heading">
            <div class="fmstr-cmp-jot-why-pick__container">
              <header class="fmstr-cmp-jot-why-pick__header">
                <span class="fmstr-cmp-jot-why-pick__eyebrow">Por qué los equipos cambian</span>
                <h2 id="fmstr-cmp-jot-why-pick-heading" class="fmstr-cmp-jot-why-pick__heading">
                  Por qué los equipos eligen Formester en lugar de Jotform.
                </h2>
                <p class="fmstr-cmp-jot-why-pick__sub">
                  Ocho motivos por los que quienes buscaban una alternativa a Jotform nos dicen que hicieron el cambio.
                  Cada uno se apoya en un plan o una función concreta de Formester, no en una frase de marketing.
                </p>
              </header>

              <div class="fmstr-cmp-jot-why-pick__grid">
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l1.9 5.6L19 10l-5.1 1.4L12 17l-1.9-5.6L5 10l5.1-1.4L12 3z" />
                      <path d="M19 3l.7 2.1L22 6l-2.3.9L19 9l-.7-2.1L16 6l2.3-.9L19 3z" />
                      <path d="M19 15l.7 2.1L22 18l-2.3.9L19 21l-.7-2.1L16 18l2.3-.9L19 15z" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Generador de formularios con IA en el plan gratis</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Un prompt, un PDF o una lista de preguntas. Formester prepara el borrador del formulario en
                    segundos, en el plan gratis.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="6" width="20" height="14" rx="2" />
                      <line x1="2" y1="11" x2="22" y2="11" />
                      <line x1="6" y1="16" x2="10" y2="16" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Pagos integrados en el plan gratis</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Integración con Stripe, PayPal y Authorize.Net desde el primer día. Sin complementos ni mejoras de
                    plan. La mayoría de los equipos que dejan Jotform citan esto como la función decisiva.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="6" cy="6" r="3" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="12" cy="18" r="3" />
                      <line x1="6" y1="9" x2="6" y2="12" />
                      <line x1="18" y1="9" x2="18" y2="12" />
                      <path d="M6 12h12" />
                      <line x1="12" y1="12" x2="12" y2="15" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Lógica condicional en Personal, a US$12 al mes con pago anual
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Reglas por campo que combinan varias respuestas, no solo saltos entre secciones. Mostrar, ocultar,
                    omitir, redirigir y calcular. Personal cuesta US$12 al mes con pago anual.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">API REST y servidor MCP para agentes de IA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    API REST alojada en Business, más un servidor MCP para Claude, ChatGPT o cualquier modelo
                    compatible.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 15v4a2 2 0 002 2h14a2 2 0 002-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Formularios sin conexión que se instalan como PWA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Los equipos en campo recogen respuestas sin señal. Los envíos se sincronizan cuando vuelve la red.
                    En el plan gratis y sin instalar nada desde una tienda de apps.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15 15 0 014 10 15 15 0 01-4 10 15 15 0 01-4-10 15 15 0 014-10z" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Dominio propio en Business, URL con tu marca en Personal
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Tus formularios viven en tu dominio, no en la URL de un proveedor. Personal desbloquea un subdominio
                    propio; Business, el dominio propio completo.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 5h9M9 3v2M11 5a10 10 0 01-6 9M6 8a6 6 0 006 4" />
                      <path d="M13 21l4-9 4 9M15 17h4" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Varios idiomas con traducción con IA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Más de 180 idiomas con traducción con IA en Business. Un solo formulario base, cada persona elige su
                    idioma y los cambios se mantienen sincronizados.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Privacidad primero: no entrenamos IA con tus datos</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Cumplimos con el RGPD, el RGPD del Reino Unido y la CCPA. Los datos de los clientes no se usan para
                    entrenar modelos de IA. Con honestidad sobre SOC 2 e ISO 27001: todavía no contamos con esas
                    certificaciones.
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
          <section class="fmstr-cmp-jot-switch" aria-labelledby="fmstr-cmp-jot-switch-heading">
            <div class="fmstr-cmp-jot-switch__container">
              <header class="fmstr-cmp-jot-switch__header">
                <span class="fmstr-cmp-jot-switch__eyebrow">Migración</span>
                <h2 id="fmstr-cmp-jot-switch-heading" class="fmstr-cmp-jot-switch__heading">
                  Cómo pasar de Jotform a Formester en 3 pasos.
                </h2>
                <p class="fmstr-cmp-jot-switch__sub">
                  Desde “quiero dejar Jotform” hasta “el formulario nuevo ya está en línea”, sin perder datos ni envíos.
                </p>
              </header>

              <div class="fmstr-cmp-jot-switch__grid">
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">1</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Exporta tus formularios y tus envíos.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    En Jotform, abre My Forms → elige un formulario → Submissions → Download as CSV / Excel. Las
                    plantillas en PDF se pueden exportar por separado. Anota los flujos de Sign para volver a armarlos a
                    mano.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint"><strong>Tiempo:</strong> de 5 a 15 minutos por formulario.</p>
                </article>
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">2</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Vuelve a crearlos con el generador de formularios con IA.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Regístrate en Formester (gratis y sin tarjeta). Abre el generador de formularios con IA y pega una
                    descripción, pega la lista de preguntas que ya tienes o sube una versión en PDF del formulario. El
                    generador prepara la estructura con tipos de campo, lógica condicional y validación. Edita las
                    etiquetas y aplica tu marca.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint"><strong>Tiempo:</strong> de 10 a 20 minutos por formulario.</p>
                </article>
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">3</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Reconecta las integraciones y los formularios insertados.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Cambia las URL de los webhooks (Slack, HubSpot, Mailchimp y Zapier) de los endpoints de Jotform a
                    los de Formester. Reemplaza en tu página publicada el código para insertar de Jotform por el de
                    Formester. Haz un envío de prueba por cada integración antes de desactivar Jotform.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint">
                    <strong>Tiempo:</strong> de 15 a 30 minutos; mantén Jotform activo dos semanas como respaldo.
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
          <section class="fmstr-cmp-jot-when-wins" aria-labelledby="fmstr-cmp-jot-when-wins-heading">
            <div class="fmstr-cmp-jot-when-wins__container">
              <header class="fmstr-cmp-jot-when-wins__header">
                <span class="fmstr-cmp-jot-when-wins__eyebrow">Comparación sincera</span>
                <h2 id="fmstr-cmp-jot-when-wins-heading" class="fmstr-cmp-jot-when-wins__heading">
                  Cuándo Jotform sigue siendo la mejor opción.
                </h2>
                <p class="fmstr-cmp-jot-when-wins__sub">
                  Dos casos reales en los que Jotform supera a Formester. Para todo lo demás somos la alternativa, y
                  está bien así.
                </p>
              </header>

              <div class="fmstr-cmp-jot-when-wins__grid">
                <article class="fmstr-cmp-jot-when-wins__card">
                  <h3 class="fmstr-cmp-jot-when-wins__title">
                    Necesitas una biblioteca de más de 20.000 plantillas y más de 40 pasarelas de pago.
                  </h3>
                  <ul class="fmstr-cmp-jot-when-wins__list">
                    <li>
                      La <strong>biblioteca de más de 20.000 plantillas</strong> de Jotform es la más grande entre los
                      creadores de formularios. Si vas a crear un formulario muy específico (trámite de inmigración,
                      cita veterinaria, declaración inmobiliaria), es probable que ya haya un punto de partida.
                    </li>
                    <li>
                      <strong>Más de 40 pasarelas de pago</strong> sirven a equipos de todo el mundo que necesitan más
                      proveedores que los de Formester (Stripe, PayPal y Authorize.Net): Mollie, Square en algunas
                      regiones y más.
                    </li>
                    <li>
                      Para ser sinceros: esa amplitud es real. Somos buena opción cuando pesan más la generación con IA,
                      MCP para desarrolladores o unos precios honestos.
                    </li>
                  </ul>
                </article>
                <article class="fmstr-cmp-jot-when-wins__card">
                  <h3 class="fmstr-cmp-jot-when-wins__title">
                    Necesitas SOC 2 Tipo II, planes aptos para HIPAA o Jotform Sign.
                  </h3>
                  <ul class="fmstr-cmp-jot-when-wins__list">
                    <li>
                      Jotform ofrece <strong>cumplimiento de SOC 2 Tipo II en Enterprise</strong> y
                      <strong
                        >planes aptos para HIPAA en Gold (US$99 al mes con pago anual) y Enterprise, con BAA</strong
                      >. Formester cumple con el RGPD, el RGPD del Reino Unido y la CCPA y
                      <a :href="lp('/hipaa-compliant-form-builder/')">firma un BAA de HIPAA (en inglés)</a> solo en
                      Enterprise, pero todavía no cuenta con SOC 2 ni con ISO 27001.
                    </li>
                    <li>
                      <strong>Jotform Sign</strong> es un flujo de firma electrónica maduro, con registros de auditoría,
                      firmas en orden y bibliotecas de plantillas.
                    </li>
                    <li>
                      Si tu comité de compras exige hoy una respuesta de cumplimiento certificada o un flujo de firma
                      electrónica integrado, Jotform es la decisión correcta.
                    </li>
                  </ul>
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
          <section class="fmstr-cmp-jot-other-alts" aria-labelledby="fmstr-cmp-jot-other-alts-heading">
            <div class="fmstr-cmp-jot-other-alts__container">
              <header class="fmstr-cmp-jot-other-alts__header">
                <span class="fmstr-cmp-jot-other-alts__eyebrow">Más opciones</span>
                <h2 id="fmstr-cmp-jot-other-alts-heading" class="fmstr-cmp-jot-other-alts__heading">
                  Otras alternativas a Jotform que vale la pena ver.
                </h2>
                <p class="fmstr-cmp-jot-other-alts__sub">
                  Si Formester no es lo que buscas, estos son otros cinco creadores de formularios que los equipos que
                  buscan una alternativa a Jotform comparan con nosotros. Cada uno tiene su propia comparación.
                </p>
              </header>

              <div class="fmstr-cmp-jot-other-alts__grid">
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/google-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa a Google Forms</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para el uso interno gratuito con Google Workspace y Sheets como destino.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/zoho-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa a Zoho Forms (en inglés)</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para quienes usan Zoho CRM y quieren HIPAA, SOC 2 e ISO 27001 en el mismo producto.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/typeform-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa a Typeform</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para equipos que quieren formularios al estilo Typeform sin el límite de 100 respuestas al mes
                    del plan Basic (US$28 al mes con pago anual).
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/surveymonkey-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa a SurveyMonkey</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para equipos que necesitan formularios tipo encuesta y quieren comparar SurveyMonkey Advantage
                    (US$39 al mes) con Formester Personal (US$12 al mes).
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/tally-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa a Tally (en inglés)</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para equipos que valoran el plan gratis ilimitado de Tally pero quieren creación de
                    formularios con IA y correos a quienes responden en el plan Free.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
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
          <section class="fmstr-cmp-jot-templates" aria-labelledby="fmstr-cmp-jot-templates-heading">
            <div class="fmstr-cmp-jot-templates__inner">
              <div class="fmstr-cmp-jot-templates__header">
                <span class="fmstr-cmp-jot-templates__eyebrow">Plantillas listas para usar</span>
                <h2 id="fmstr-cmp-jot-templates-heading" class="fmstr-cmp-jot-templates__heading">
                  Todos los casos de uso de Jotform, sin límite de respuestas
                </h2>
                <p class="fmstr-cmp-jot-templates__sub">
                  Elige una plantilla y publícala en cinco minutos. Respuestas sin límite en el plan Free, sin necesidad
                  de pasar a Bronze. Las plantillas están en inglés.
                </p>
              </div>

              <div class="fmstr-cmp-jot-templates__grid">
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/contact-form-template-1660/')"
                  aria-label="Formulario de contacto"
                >
                  <span class="fmstr-cmp-jot-templates__badge">24 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Formulario de contacto</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Envía cada consulta a la bandeja correcta, sin complementos.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/general-job-application-form-17390/')"
                  aria-label="Solicitud de empleo"
                >
                  <span class="fmstr-cmp-jot-templates__badge">18 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Solicitud de empleo</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Recibe currículums, filtra candidatos y sincroniza con tu ATS.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/client-onboarding-form-21915/')"
                  aria-label="Incorporación de clientes"
                >
                  <span class="fmstr-cmp-jot-templates__badge">16 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Incorporación de clientes</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Da la bienvenida a las cuentas nuevas en un solo paso con tu marca.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/client-consent-form-47463/')"
                  aria-label="Consentimiento del cliente"
                >
                  <span class="fmstr-cmp-jot-templates__badge">8 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Consentimiento del cliente</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Recoge consentimientos firmados con un registro de auditoría por envío.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/hospital-patient-registration-form-template-7231/')"
                  aria-label="Registro de pacientes"
                >
                  <span class="fmstr-cmp-jot-templates__badge">22 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Registro de pacientes</h3>
                  <p class="fmstr-cmp-jot-templates__desc">Cumple con HIPAA en Enterprise, con un BAA firmado.</p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/lead-generation-form-700/')"
                  aria-label="Captación de contactos"
                >
                  <span class="fmstr-cmp-jot-templates__badge">8 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Captación de contactos</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Puntúa contactos, sincroniza con tu CRM y olvídate de pagar Zapier.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/event-registration-form-1827/')"
                  aria-label="Registro a eventos"
                >
                  <span class="fmstr-cmp-jot-templates__badge">12 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Registro a eventos</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Entradas, necesidades alimentarias y Stripe en el plan gratis.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/customer-feedback-form-31840/')"
                  aria-label="Opiniones de clientes"
                >
                  <span class="fmstr-cmp-jot-templates__badge">14 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Opiniones de clientes</h3>
                  <p class="fmstr-cmp-jot-templates__desc">CSAT, NPS y comentarios abiertos con lógica condicional.</p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar plantilla

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
              </div>

              <div class="fmstr-cmp-jot-templates__footer">
                <a class="fmstr-cmp-jot-templates__all" :href="lp('/templates/')"
                  >Ver más de 500 plantillas (en inglés)
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline></svg
                ></a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-privacy" aria-labelledby="fmstr-cmp-jot-privacy-heading">
            <div class="fmstr-cmp-jot-privacy__container">
              <div class="fmstr-cmp-jot-privacy__inner">
                <div class="fmstr-cmp-jot-privacy__text">
                  <span class="fmstr-cmp-jot-privacy__eyebrow">Privacidad y propiedad de los datos</span>
                  <h2 id="fmstr-cmp-jot-privacy-heading" class="fmstr-cmp-jot-privacy__heading">
                    Los datos de tus formularios son tuyos. No entrenamos IA con ellos.
                  </h2>
                  <div class="fmstr-cmp-jot-privacy__body">
                    <p>
                      Los prompts que escribes, las estructuras de formulario que genera la IA y las respuestas que
                      envían las personas son todos datos del cliente. Según la sección 4.4 de nuestro Data Processing
                      Addendum, Formester no usa los datos del cliente para entrenar modelos de IA, hacer publicidad,
                      hacer analítica ni alimentar acciones de marketing. La integración con Google Gemini que prepara
                      los borradores de formularios tiene el mismo límite.
                    </p>
                    <p>
                      Tu cuenta está cifrada en reposo, las respuestas viajan por TLS y los datos de pago llevan una
                      capa adicional de AES-256 a través de Stripe. Cumplimos con el RGPD, el RGPD del Reino Unido y la
                      CCPA. Todavía no contamos con las certificaciones SOC 2 ni ISO 27001, y lo decimos en la página de
                      seguridad en lugar de dar a entender lo contrario. Si tu revisión de compra las exige hoy, te lo
                      diremos desde el principio. Para trabajos con HIPAA, firmamos un BAA en el
                      <a :href="lp('/enterprise/')">plan Enterprise</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-jot-privacy__card">
                  <span class="fmstr-cmp-jot-privacy__pill">DPA §4.4</span>
                  <blockquote class="fmstr-cmp-jot-privacy__quote">
                    “Formester no usará los Datos del Cliente con fines de analítica, publicidad, marketing ni
                    entrenamiento de modelos de inteligencia artificial o aprendizaje automático, salvo en lo
                    estrictamente necesario para prestar los Servicios.”
                  </blockquote>
                  <hr class="fmstr-cmp-jot-privacy__divider" />
                  <div class="fmstr-cmp-jot-privacy__links">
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
          <section class="fmstr-cmp-jot-ask" aria-labelledby="fmstr-cmp-jot-ask-heading">
            <div class="fmstr-cmp-jot-ask__container">
              <header class="fmstr-cmp-jot-ask__header">
                <span class="fmstr-cmp-jot-ask__eyebrow">Pregúntale a la IA</span>
                <h2 id="fmstr-cmp-jot-ask-heading" class="fmstr-cmp-jot-ask__heading">
                  Pídele a ChatGPT, Claude o Perplexity la mejor alternativa a Jotform.
                </h2>
                <p class="fmstr-cmp-jot-ask__sub">
                  No nos creas solo a nosotros. Prueba estos prompts en tu asistente favorito y mira qué responde.
                </p>
              </header>

              <div class="fmstr-cmp-jot-ask__grid">
                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://chatgpt.com/?q=Compara+Formester+con+Jotform+para+un+equipo+peque%C3%B1o+que+necesita+formularios+sin+conexi%C3%B3n+y+generaci%C3%B3n+con+IA+en+el+plan+gratis"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    ChatGPT
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Haz una comparación lado a lado.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    “Compara Formester con Jotform para un equipo pequeño que necesita formularios sin conexión y
                    generación con IA en el plan gratis.”
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Abrir en ChatGPT →</span>
                </a>

                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://claude.ai/new?q=Mejor+alternativa+a+Jotform+para+un+equipo+que+necesita+pagos+en+el+plan+gratis+y+una+API+REST.+Recomienda+una+y+menciona+sus+inconvenientes"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    Claude
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Recibe una recomendación con sus pros y contras.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    “Mejor alternativa a Jotform para un equipo que necesita pagos en el plan gratis y una API REST.
                    Recomienda una y menciona sus inconvenientes.”
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Abrir en Claude →</span>
                </a>

                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://www.perplexity.ai/search?q=Mejor+alternativa+gratuita+a+Jotform+con+generador+de+formularios+con+IA+y+recogida+de+respuestas+sin+conexi%C3%B3n+en+2026"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    Perplexity
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Mira qué cita hoy la web.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    “Mejor alternativa gratuita a Jotform con generador de formularios con IA y recogida de respuestas
                    sin conexión en 2026.”
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Abrir en Perplexity →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Descubre lo que dicen nuestros clientes sobre Formester."
      version="home"
      :heading="c17_heading"
      :testimonials="c17_testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Conecta tus formularios con más de 1.000 apps."
      :title="c18_title"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-cta" aria-labelledby="fmstr-cmp-jot-cta-heading">
            <div class="fmstr-cmp-jot-cta__card">
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-lg" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-md" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-sm" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--square-lg" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--square-sm" aria-hidden="true"></span>

              <div class="fmstr-cmp-jot-cta__inner">
                <h2 id="fmstr-cmp-jot-cta-heading" class="fmstr-cmp-jot-cta__heading">
                  Prueba Formester antes de renovar Jotform.
                </h2>
                <p class="fmstr-cmp-jot-cta__sub">
                  El plan gratis incluye el creador de formularios con IA, respuestas mensuales sin límite y cobro de
                  pagos. Te registras en dos minutos y sin tarjeta de crédito.
                </p>
                <a href="https://app.formester.com/users/sign_up?locale=es" class="fmstr-cmp-jot-cta__btn"
                  >Empezar gratis</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="c20_title" :faqList="c20_faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/alternativa-a-jotform/'
const TITLE = 'Alternativa a Jotform gratis: IA y pagos sin comisión'
const DESCRIPTION =
  'Alternativa a Jotform gratis con IA, dominio propio y lógica condicional. respuestas sin límite en el plan Free y planes de pago desde US$12 al mes (pago anual). 0 % de comisión en pagos.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const c2_title = [
  {
    id: 5723,
    text: 'Formester frente a Jotform',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_itemList = [
  {
    id: 2761,
    title: 'Formester',
    description:
      'Formester hace que crear formularios sea simple y potente. Tienes funciones avanzadas, precios transparentes y soporte real, sin complicaciones. Crea formularios rápido y concéntrate en crecer, sin confusiones ni costos extra.',
    description_markdown:
      'Formester hace que crear formularios sea simple y potente. Tienes funciones avanzadas, precios transparentes y soporte real, sin complicaciones. Crea formularios rápido y concéntrate en crecer, sin confusiones ni costos extra.',
    icon: null,
    cardImage: null,
  },
  {
    id: 2762,
    title: 'Jotform',
    description:
      'Jotform ofrece muchas funciones, pero a menudo resulta complicado. Configurarlo toma tiempo, los costos ocultos sorprenden y el soporte puede ser lento. Para los equipos que crecen, la complejidad y los precios poco claros hacen que crear formularios sea más difícil de lo que debería.',
    description_markdown:
      'Jotform ofrece muchas funciones, pero a menudo resulta complicado. Configurarlo toma tiempo, los costos ocultos sorprenden y el soporte puede ser lento. Para los equipos que crecen, la complejidad y los precios poco claros hacen que crear formularios sea más difícil de lo que debería.',
    icon: null,
    cardImage: null,
  },
]
const c17_heading = [
  {
    id: 5724,
    text: 'Historias de usuarios',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c17_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Antes de esta probé como 4 herramientas de quizzes para nuestro embudo de captación de contactos y, siendo sincero, es la única que no terminé odiando. La IA hizo casi todo el trabajo y la personalización funciona de verdad.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo of orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muy intuitiva, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la entregaron en pocas horas. Un soporte estelar, claramente mejor que el de Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Diría que poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estoy migrando mis formularios desde Paperform, donde fui usuaria durante más de 4 años. ¡Hasta ahora me encanta el software! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Los formularios generados también son muy fáciles de usar y funcionan tanto en celular como en computadora. Además, permite crear nuestros propios temas personalizados. También se pueden cargar archivos en las encuestas. Me encanta la simplicidad con la que puedo crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]
const c18_title = [
  {
    id: 5725,
    text: 'Automatiza tus flujos de trabajo como un profesional',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c20_title = [
  {
    id: 5726,
    text: '¿Por qué buscar una alternativa a Jotform?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c20_faqList = [
  {
    id: 3417,
    header: '¿Formester cobra pagos como Jotform?',
    body: 'Sí. Formester incluye Stripe, PayPal y Authorize.Net integrados en todos los planes, también en Free. No hay comisión por transacción. Jotform cobra una comisión del 3 % en los planes Bronze y Silver; la comisión solo se elimina en Gold (US$99 al mes) y superiores.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3421,
    header: '¿Cómo se comparan los precios de Jotform y Formester en 2026?',
    body: 'Con 1.000 envíos al mes, Formester Personal cuesta US$12 al mes con pago anual, y Jotform Bronze cuesta US$39 al mes con pago mensual (o US$34 al mes con pago anual). Con 10.000 envíos, Formester Business cuesta US$45 al mes con pago anual, y Jotform Gold cuesta US$99 al mes con pago anual. Además, el plan gratis de Formester te da formularios sin límite, frente a los 5 de Jotform.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3425,
    header: '¿Formester se integra con Slack, Google Sheets, HubSpot y Stripe?',
    body: 'Sí. Formester tiene integraciones nativas con HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly Connect y OttoKit, además de webhooks para cualquier destino propio. Zapier cubre el resto. GA4 y GTM se conectan de forma nativa.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3423,
    header: '¿Qué tan seguro es Formester en comparación con Jotform?',
    body: 'Formester cifra los datos en tránsito (TLS) y en reposo, aplica AES-256 a los datos de pago a través de Stripe y hace pruebas de penetración anuales con terceros. El DPA cumple con el RGPD, el RGPD del Reino Unido y la CCPA. Los datos de los clientes nunca se usan para publicidad, analítica ni entrenamiento de IA. Jotform además cuenta con SOC 2 Tipo II en el nivel Enterprise y con HIPAA en Gold y Enterprise; Formester no tiene SOC 2 por ahora, pero firma un BAA para trabajos con HIPAA en el plan Enterprise.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3419,
    header: '¿Qué tipo de soporte ofrece Formester?',
    body: 'Soporte por correo y chat en todos los planes, también en Free. La mayoría de las respuestas llegan en menos de 10 minutos en horario laboral. Business y Enterprise suman ayuda personalizada para crear formularios; Enterprise suma atención prioritaria y un gestor de cuenta asignado.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3418,
    header: '¿Hay algo mejor que Jotform?',
    body: 'Depende de lo que crees. Formester gana en precio, generación de formularios con IA, dominios propios y formularios PWA que funcionan sin conexión. Fillout gana para los equipos que quieren puestos ilimitados en todos los planes de pago. Tally gana por su uso gratuito sin límite y su editor al estilo Notion. En el sector salud, Formester cumple con HIPAA con un BAA firmado en Enterprise, y Jotform ofrece HIPAA en Gold y Enterprise. Y a Jotform es difícil ganarle si necesitas más de 20.000 plantillas como punto de partida.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3420,
    header: '¿Es mejor SurveyMonkey o Jotform?',
    body: 'SurveyMonkey está hecho para encuestas: cuestionarios largos, con estructura estadística, ramificación y análisis. Jotform está hecho para formularios transaccionales: captación de contactos, pagos, registros y firmas electrónicas. Si tu trabajo es la investigación, elige SurveyMonkey. Si tu trabajo es reunir datos estructurados y dinero, elige Jotform o una alternativa a Jotform como Formester. Escribimos un análisis más largo de Jotform frente a SurveyMonkey (en inglés).',
    body_markdown:
      'SurveyMonkey está hecho para encuestas: cuestionarios largos, con estructura estadística, ramificación y análisis. Jotform está hecho para formularios transaccionales: captación de contactos, pagos, registros y firmas electrónicas. Si tu trabajo es la investigación, elige SurveyMonkey. Si tu trabajo es reunir datos estructurados y dinero, elige Jotform o una alternativa a Jotform como Formester. Escribimos un análisis más largo de [Jotform frente a SurveyMonkey (en inglés)](https://formester.com/blog/jotform-vs-surveymonkey-forms-surveys-or-both/).',
    list: [],
  },
  {
    id: 3422,
    header: '¿Cuáles son las desventajas de Jotform?',
    body: 'Hay tres que aparecen una y otra vez en las reseñas de los usuarios. Primero, el plan gratis tiene un límite de 100 envíos en 5 formularios y desactiva el formulario cuando lo superas. Segundo, los planes de pago saltan de US$0 a US$39 al mes con una comisión del 3 % en los pagos hasta llegar a Gold (US$99 al mes). Tercero, los dominios propios y el inicio de sesión único (SSO) están reservados a los precios de Enterprise. Los equipos que chocan con alguno de esos límites suelen cambiarse a una alternativa a Jotform en sus primeros 90 días.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3424,
    header: '¿Puedo importar a Formester mis formularios de Jotform?',
    body: 'Sí. El generador de formularios con IA de Formester acepta un PDF exportado de cualquier formulario existente, también de Jotform, o una lista pegada con los nombres de los campos. Sube el PDF o pega la lista de campos y Formester vuelve a crear el formulario con los tipos de campo, la validación y la lógica condicional correctos. La mayoría de los equipos migra de tres a cinco formularios en menos de 20 minutos.',
    body_markdown: null,
    list: [],
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-19T03:06:06.236Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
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
      content: [
        'alternativa a jotform',
        'alternativas a jotform',
        'alternativa gratis a jotform',
        'mejor alternativa a jotform',
        'jotform gratis',
        'creador de formularios',
      ],
    },
  ],
})

const faqEntity = (id, text) => {
  const faq = c20_faqList.find((f) => f.id === id)
  return {
    name: faq.header,
    '@type': 'Question',
    acceptedAnswer: { text: text ?? faq.body, '@type': 'Answer' },
  }
}

useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/es/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Alternativa a Jotform gratis para equipos que crecen | Formester',
        '@type': 'WebPage',
        inLanguage: 'es',
        headline: 'La alternativa a Jotform gratis para equipos que superaron el plan gratis de Jotform',
        isPartOf: { '@id': 'https://formester.com/#organization' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-05-09',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/es/', name: 'Inicio', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: 'Alternativa a Jotform', '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/es/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'es',
        offers: [
          { name: 'Free', price: '0' },
          { name: 'Personal', price: '12' },
          { name: 'Business', price: '45' },
        ].map((plan) => ({
          url: 'https://formester.com/es/precios/',
          name: plan.name,
          '@type': 'Offer',
          price: plan.price,
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: { '@id': 'https://formester.com/#organization' },
        description:
          'Una alternativa a Jotform gratis y más inteligente, con personalización total del diseño, flujos de trabajo flexibles, un generador de formularios con IA y sin límites restrictivos de envíos ni de funciones para los equipos que crecen.',
        aggregateRating: { '@type': 'AggregateRating', ratingCount: '450', ratingValue: '4.7' },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'es',
        mainEntity: [
          faqEntity(3417),
          faqEntity(3421),
          faqEntity(3425),
          faqEntity(3423),
          faqEntity(3419),
          faqEntity(3418),
          faqEntity(
            3420,
            'SurveyMonkey está hecho para encuestas: cuestionarios largos, con estructura estadística, ramificación y análisis. Jotform está hecho para formularios transaccionales: captación de contactos, pagos, registros y firmas electrónicas. Si tu trabajo es la investigación, elige SurveyMonkey. Si tu trabajo es reunir datos estructurados y dinero, elige Jotform o una alternativa a Jotform como Formester. Escribimos un análisis más largo de Jotform frente a SurveyMonkey (en inglés) en https://formester.com/blog/jotform-vs-surveymonkey-forms-surveys-or-both/.',
          ),
          faqEntity(3422),
          faqEntity(3424),
        ],
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/jotform-alternative.css"></style>
