<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-hero">
          <div class="fmstr-cmp-foof-hero__container">
            <div class="fmstr-cmp-foof-hero__content">
              <span class="fmstr-cmp-foof-hero__badge"
                ><span class="fmstr-cmp-foof-hero__badge-dot"></span>Gratis para siempre. Sin Shopify, sin
                tarjeta.</span
              >
              <h1 class="fmstr-cmp-foof-hero__h1">
                Crea un <span class="fmstr-cmp-foof-hero__h1-accent">formulario de pedido online</span> gratis con
                Stripe y PayPal integrados
              </h1>
              <p class="fmstr-cmp-foof-hero__sub">
                Empieza a cobrar pedidos hoy mismo, sin tienda en Shopify, sin desarrollador y sin suscripción mensual.
                Con un formulario de pedido online gratis tienes Stripe, PayPal y Authorize.Net, variantes de producto
                con stock por variante, carga de archivos y campos condicionales, con pedidos pagados ilimitados en el
                plan Free.
              </p>
              <div class="fmstr-cmp-foof-hero__ctas">
                <a class="fmstr-cmp-foof-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=es"
                  >Crear formulario de pedido gratis</a
                >
                <a class="fmstr-cmp-foof-hero__cta-secondary" :href="lp('/templates/categories/order-forms/')"
                  >Ver plantillas de formularios de pedido (en inglés)</a
                >
              </div>
              <p class="fmstr-cmp-foof-hero__tagline">
                <strong>Formularios ilimitados · pedidos ilimitados · sin tarjeta de crédito.</strong>
              </p>
            </div>
            <div class="fmstr-cmp-foof-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-foof-hero__card">
                <div class="fmstr-cmp-foof-hero__card-h">
                  <span class="fmstr-cmp-foof-hero__card-h-brand">pedidos.tupanaderia.com</span>
                  <span class="fmstr-cmp-foof-hero__card-h-step">Paso 1 de 2</span>
                </div>
                <div class="fmstr-cmp-foof-hero__product">
                  <div class="fmstr-cmp-foof-hero__product-img">🥐</div>
                  <div>
                    <p class="fmstr-cmp-foof-hero__product-name">Croissant de almendra</p>
                    <p class="fmstr-cmp-foof-hero__product-meta">Hecho fresco cada día</p>
                    <p class="fmstr-cmp-foof-hero__product-price">US$4,50</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Tamaño</span>
                  <div class="fmstr-cmp-foof-hero__pills">
                    <span class="fmstr-cmp-foof-hero__pill">Pequeño</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--active">Mediano</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--out">Grande · agotado</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Cantidad</span>
                  <div class="fmstr-cmp-foof-hero__qty">
                    <span class="fmstr-cmp-foof-hero__qty-btn">−</span>
                    <span class="fmstr-cmp-foof-hero__qty-val">2</span>
                    <span class="fmstr-cmp-foof-hero__qty-btn">+</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__total">
                  <span class="fmstr-cmp-foof-hero__total-label">Total</span>
                  <span class="fmstr-cmp-foof-hero__total-amt">US$9,00</span>
                </div>
                <div class="fmstr-cmp-foof-hero__pay">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  Pagar US$9,00 con Stripe
                </div>
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--stock">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 7l9-4 9 4M3 7v10l9 4 9-4V7M3 7l9 4 9-4M12 11v10" />
                  </svg>
                </span>
                Quedan 5 en stock
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--paid">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" />
                  </svg>
                </span>
                US$0 de comisión de Formester
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-whats">
          <div class="fmstr-cmp-foof-whats__container">
            <div class="fmstr-cmp-foof-whats__header">
              <h2 class="fmstr-cmp-foof-whats__h2">Todo lo que necesitas para empezar a vender, en el plan Free</h2>
              <p class="fmstr-cmp-foof-whats__sub">
                El plan gratuito de Formester no es una demo recortada. Es el mismo editor que los planes de pago, con
                un tope de uso. Puedes vender en vivo, en tu propia moneda, y despachar pedidos el mismo día en que
                publicas el formulario.
              </p>
            </div>
            <div class="fmstr-cmp-foof-whats__grid">
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Pedidos pagados ilimitados</strong> en formularios activos ilimitados.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Stripe, PayPal y Authorize.Net</strong> integrados y con conexión propia. Sin comisión por
                  transacción de Formester.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Campo Catálogo de productos</strong> con imagen, nombre, descripción y precio unitario por
                  producto.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Variantes de tamaño y color</strong> dentro de una sola tarjeta de producto, más un segundo
                  eje (acabado, sabor, aroma).
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Stock por variante</strong> con un interruptor de <em>desactivar al agotarse</em> que atenúa
                  la opción en tiempo real.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Campo de carga de archivos</strong> con los tipos permitidos que tú defines y un límite de 100
                  MB por archivo en el plan Free.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Lógica condicional</strong> para mostrar u ocultar campos según lo que elija el comprador.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Campos de cálculo</strong> para totales por línea en vivo, códigos de descuento, tasas de
                  impuestos y tarifas fijas de envío.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Analítica de abandono</strong> para ver en qué punto los compradores dejan el formulario,
                  incluso en el plan Free.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Exportación a CSV y aviso por correo</strong> en cada pedido, con variante, cantidad y estado
                  del pago.
                </p>
              </div>
            </div>
            <div class="fmstr-cmp-foof-whats__limits">
              <p class="fmstr-cmp-foof-whats__limits-h">
                <span class="fmstr-cmp-foof-whats__limits-h-icon"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M8 4v5M8 12v.01" /></svg></span
                >Los límites, sin rodeos
              </p>
              <ul>
                <li>
                  <strong>La marca de Formester aparece en el formulario publicado en el plan Free.</strong> Para
                  quitarla necesitas el plan Personal, a US$13 al mes.
                </li>
                <li>
                  <strong>La lógica condicional y el seguimiento con GA4 / GTM</strong> son de pago en la competencia.
                  En Formester Free están incluidos.
                </li>
                <li>
                  <strong>El acceso a la API, los comprobantes de pedido en PDF y la colaboración en equipo</strong>
                  están en el plan Business, a US$49 al mes.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-flow">
          <div class="fmstr-cmp-foof-flow__container">
            <div class="fmstr-cmp-foof-flow__header">
              <h2 class="fmstr-cmp-foof-flow__h2">Crea tu primer formulario de pedido en 4 pasos</h2>
              <p class="fmstr-cmp-foof-flow__sub">
                Del lienzo en blanco a tu primer pedido pagado en menos de 15 minutos.
              </p>
            </div>
            <div class="fmstr-cmp-foof-flow__steps">
              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">1</span>Paso 1
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Arrastra el campo Catálogo de productos</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Abre el editor, busca <strong>Catálogo de productos</strong> en la lista de campos de la izquierda y
                    suéltalo en el lienzo. Ese único campo contiene todo tu catálogo, vendas los productos que vendas.
                    No agregas un campo aparte por producto.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__pal-h">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="2" width="12" height="12" rx="1.5" />
                        <path d="M2 6h12M6 2v12" /></svg
                      >Paleta de campos
                    </div>
                    <div class="fmstr-cmp-foof-flow__pal-list">
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 8h10" /></svg></span
                        >Texto corto
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="3" y="3" width="10" height="10" rx="1.5" /></svg></span
                        >Opción
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item fmstr-cmp-foof-flow__pal-item--hl">
                        <span class="fmstr-cmp-foof-flow__pal-icon" style="background: #fff; color: var(--c-violet-700)"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="3" width="12" height="10" rx="1.5" />
                            <path d="M5 6h6M5 9h4" /></svg></span
                        >Catálogo de productos
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="5" width="12" height="6" rx="1.5" /></svg></span
                        >Pago
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 9.5L7 13.5 13 5.5" /></svg></span
                        >Casilla
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M11 5l-6 6M5 5v6h6" /></svg></span
                        >Carga de archivos
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">2</span>Paso 2
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Agrega productos, variantes y precios</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Haz clic en el campo para abrir el editor de productos. Para cada artículo, agrega nombre, imagen,
                    descripción corta y precio unitario. Agrega variantes donde correspondan: tamaño, color, sabor,
                    acabado.
                    <strong
                      >Las variantes son opciones dentro de una misma tarjeta de producto, no productos
                      distintos.</strong
                    >
                    Una camiseta Studio Tee con tres tamaños y tres colores es una tarjeta, no nueve.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__ed-h">
                      <span class="fmstr-cmp-foof-flow__ed-h-img">🥐</span>
                      <div>
                        <p class="fmstr-cmp-foof-flow__ed-h-name">Croissant de almendra</p>
                        <p class="fmstr-cmp-foof-flow__ed-h-price">US$4,50</p>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variante de tamaño</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Pequeño</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Mediano</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill">Grande</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variante de glaseado</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Miel</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Chocolate</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">3</span>Paso 3
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Define el stock por variante y activa el interruptor de agotado
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Abre la pestaña Inventario de cada producto. Define la cantidad en el producto o en una variante
                    concreta (10 de Pequeño, 5 de Mediano, ilimitado en Grande). Activa
                    <strong>desactivar al agotarse</strong> y la opción se atenúa en el momento en que se reserva la
                    última unidad. Sin medianos vendidos de más, sin correos pidiendo disculpas.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__inv-h">
                      <p class="fmstr-cmp-foof-flow__inv-h-title">Inventario · Croissant de almendra</p>
                      <span class="fmstr-cmp-foof-flow__inv-h-toggle"
                        >Interruptor de agotado<span class="fmstr-cmp-foof-flow__inv-toggle-track"></span
                      ></span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__inv-table">
                      <span class="fmstr-cmp-foof-flow__inv-th">Variante</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Stock</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Estado</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">Pequeño</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">10</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >ACTIVO</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td">Mediano</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">5</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >ACTIVO</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">Grande</span>
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">0</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--out"
                          >AGOTADO</span
                        ></span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">4</span>Paso 4
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Publica, conecta Stripe o PayPal y mira cómo llegan los pedidos
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Conecta tu cuenta de Stripe o PayPal en Integraciones (un clic, sin pegar claves de API). Publica el
                    formulario, comparte el enlace, insértalo o pon un código QR en un volante. Cada pedido aparece en
                    la pestaña Envíos con la variante elegida, la cantidad, los datos del cliente y el estado del pago.
                    <strong>Exporta a CSV cuando necesites mandar a la cocina los pedidos del día.</strong>
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <p class="fmstr-cmp-foof-flow__sub-h">Envíos · Hoy</p>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Anita Sharma</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">2 × Croissant de almendra (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">US$9,00</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAGADO</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Rohit Tewari</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Natural (P)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">US$3,50</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAGADO</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Priya Gupta</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Almendra (P) + 1 × Natural (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">US$8,00</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAGADO</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-wnt">
          <div class="fmstr-cmp-foof-wnt__container">
            <div class="fmstr-cmp-foof-wnt__header">
              <h2 class="fmstr-cmp-foof-wnt__h2">
                Cuándo basta un formulario de pedido gratis y cuándo sí necesitas una tienda
              </h2>
              <p class="fmstr-cmp-foof-wnt__sub">
                Un formulario de pedido no es una tienda. La mayoría de los vendedores no necesita una tienda desde el
                primer día. Dicho con franqueza:
              </p>
            </div>
            <div class="fmstr-cmp-foof-wnt__grid">
              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--good">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="3 8 6.5 11.5 13 5" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    Un formulario de pedido de Formester es la herramienta adecuada cuando:
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Recibes menos de unos 200 pedidos al mes, sobre todo personalizados, por encargo o por tandas (una
                    hornada de los viernes, un lanzamiento mensual de arte, una colecta del curso).
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Tu catálogo es tan pequeño que te lo sabes de memoria: menos de 30 productos (SKU), a menudo menos
                    de 10.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Recibes preventas, anticipos o pagos únicos con más frecuencia que ventas de productos de catálogo.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Ya vendes por redes sociales o por mensaje directo y quieres un enlace de pago, no una tienda.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Necesitas un campo personalizado (una descripción del encargo, la carga de una foto de referencia,
                    una fecha de entrega) que una tienda estándar no ofrece.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Quieres los datos de los pedidos en una hoja de cálculo o un CRM, no en un panel de comercio
                    electrónico aparte.
                  </li>
                </ul>
              </div>

              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--bad">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M11 5L5 11M5 5l6 6" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    Una tienda online de verdad (Shopify, WooCommerce, BigCommerce) es la herramienta adecuada cuando:
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vendes todos los días, con cientos de productos de catálogo que necesitan un buscador y páginas de
                    categorías.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Envías inventario físico y necesitas tarifas de envío calculadas con las API de las paqueterías,
                    impresión de etiquetas e integraciones con almacenes.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Vendes a otros países, con varias monedas, varios idiomas e impuestos locales.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Gestionas suscripciones, cobros recurrentes o membresías a gran escala.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Necesitas un catálogo pensado para SEO, donde cada producto sea su propia página indexable.
                  </li>
                </ul>
              </div>
            </div>
            <p class="fmstr-cmp-foof-wnt__final">
              Si tu negocio está en la segunda lista, monta una tienda de verdad. Si estás en la primera,
              <strong>un formulario de pedido gratis te permite cobrar en una tarde en lugar de un fin de semana</strong
              >, y puedes pasar a una tienda cuando el volumen lo justifique.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cmp">
          <div class="fmstr-cmp-foof-cmp__container">
            <div class="fmstr-cmp-foof-cmp__header">
              <h2 class="fmstr-cmp-foof-cmp__h2">Formularios de pedido gratis: comparativa</h2>
              <p class="fmstr-cmp-foof-cmp__sub">
                Las cifras son las del plan gratuito real de cada proveedor, vigentes a junio de 2026.
              </p>
            </div>
            <div class="fmstr-cmp-foof-cmp__scroll">
              <table class="fmstr-cmp-foof-cmp__table">
                <thead>
                  <tr>
                    <th>Función</th>
                    <th class="fmstr-cmp-foof-cmp__col-us">Formester (Free)</th>
                    <th>Google Forms</th>
                    <th>Jotform (Starter gratis)</th>
                    <th>Typeform (gratis)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Stripe / PayPal integrados</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Stripe, PayPal, Authorize.Net</td>
                    <td>Ninguno, requiere complemento o enlace de pago</td>
                    <td>Stripe, PayPal, Square (Bronze o superior)</td>
                    <td>Solo Stripe, en planes de pago</td>
                  </tr>
                  <tr>
                    <td>Variantes de producto (tamaño, color)</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Dentro de una tarjeta de producto, integradas</td>
                    <td>Sin campo de producto propio</td>
                    <td>Lista de productos con variantes</td>
                    <td>Elección con imágenes, no un campo de producto real</td>
                  </tr>
                  <tr>
                    <td>Stock por variante + interruptor de agotado</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Sí, incluido en el plan gratuito</td>
                    <td>No</td>
                    <td>Límites de stock desde Bronze</td>
                    <td>Sin control de stock propio</td>
                  </tr>
                  <tr>
                    <td>Carga de archivos por el comprador</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">100 MB en el plan gratuito</td>
                    <td>Sí, requiere iniciar sesión en Google</td>
                    <td>100 MB en el plan gratuito, 1 GB por cuenta</td>
                    <td>10 MB en el plan gratuito</td>
                  </tr>
                  <tr>
                    <td>Límite de pedidos en el plan gratuito</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Respuestas ilimitadas, formularios ilimitados</td>
                    <td>Ilimitado, sin pagos integrados</td>
                    <td>100 al mes, 10 envíos con pago</td>
                    <td>10 respuestas al mes</td>
                  </tr>
                  <tr>
                    <td>Marca eliminada en el plan gratuito</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">No (Personal, US$13 al mes)</td>
                    <td>No aplica</td>
                    <td>No (planes de pago)</td>
                    <td>No (planes de pago)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-foof-cmp__src">
              Fuentes: páginas de precios de cada proveedor; cifras vigentes a junio de 2026.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-uc">
          <div class="fmstr-cmp-foof-uc__container">
            <div class="fmstr-cmp-foof-uc__header">
              <h2 class="fmstr-cmp-foof-uc__h2">
                Seis negocios que ya funcionan con un formulario de pedido gratis de Formester
              </h2>
              <p class="fmstr-cmp-foof-uc__sub">Todos usan el plan Free, sin límite de pedidos.</p>
            </div>
            <div class="fmstr-cmp-foof-uc__grid">
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🥐</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pedidos de panadería y pasteles personalizados</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Preventas de croissants para el viernes, pasteles de fin de semana con variantes de tamaño y
                  cobertura, y stock por sabor para no prometer babka que no puedes hornear. Los clientes pagan antes de
                  encender el horno.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎨</span>
                <h3 class="fmstr-cmp-foof-uc__title">Encargos de arte e impresiones por encargo</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Un campo para el encargo personalizado, la carga de una imagen de referencia, una variante de precio
                  base y un anticipo que se cobra al enviar. El saldo completo se cobra con un segundo enlace, cuando ya
                  definiste la pieza.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">📸</span>
                <h3 class="fmstr-cmp-foof-uc__title">Reservas de sesiones de fotografía</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Paquetes A / B / C como variantes, un campo adicional para ediciones extra, un selector de fecha para
                  la sesión y un anticipo del 50 % con Stripe. La reserva y el anticipo se hacen en un solo formulario.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">👕</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pedidos de camisetas y merchandising personalizados</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Variantes de tamaño y color en una sola tarjeta de producto, stock por tamaño para que los medianos no
                  se te acaben sin avisar, y carga opcional de un logotipo para estampados personalizados. Una
                  exportación a CSV va directo a la imprenta.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🍱</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pedidos anticipados de comida para oficinas o escuelas</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  El menú del martes se publica el domingo por la noche, los padres o compañeros eligen platos
                  principales y guarniciones con cantidad, pagan al enviar y la cocina recibe un CSV el martes a las 9
                  de la mañana.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎒</span>
                <h3 class="fmstr-cmp-foof-uc__title">Colectas escolares y pedidos de la asociación de padres</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Aportaciones por niveles con tope de stock por nivel para que las recompensas de edición limitada se
                  cierren solas, campos de nombre del padre y de curso para la entrega, y un solo enlace para compartir
                  en el chat del grupo.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-tpl">
          <div class="fmstr-cmp-foof-tpl__container">
            <div class="fmstr-cmp-foof-tpl__header">
              <h2 class="fmstr-cmp-foof-tpl__h2">Plantillas gratis de formato de pedido, listas para clonar</h2>
              <p class="fmstr-cmp-foof-tpl__sub">
                Abre cualquier plantilla, elige “Usar plantilla” y la hoja de pedido aparece en tu cuenta con el campo
                de producto, las variantes y la lógica condicional ya configurados. Cambia los productos por los tuyos y
                publica. Las plantillas están en inglés.
              </p>
            </div>
            <div class="fmstr-cmp-foof-tpl__grid">
              <a :href="lp('/templates/product-order-form-33229/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--gen">
                  <span class="fmstr-cmp-foof-tpl__emoji">🛍️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">BASE</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Product Order</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Product Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    La plantilla base con Catálogo de productos, variantes, stock y Stripe ya conectados.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar esta plantilla →</span>
                </div></a
              >

              <a :href="lp('/templates/bakery-order-form-33214/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--bake">
                  <span class="fmstr-cmp-foof-tpl__emoji">🥐</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill" style="color: #7c2d12">COMIDA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Bakery</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Bakery Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Horario de recogida, stock por sabor, variantes de tamaño y glaseado.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar esta plantilla →</span>
                </div></a
              >

              <a :href="lp('/templates/apparel-order-form-32860/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--apparel">
                  <span class="fmstr-cmp-foof-tpl__emoji">👕</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">ROPA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Apparel</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Apparel Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Variantes de tamaño y color en una sola tarjeta de camiseta, stock por tamaño.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar esta plantilla →</span>
                </div></a
              >

              <a :href="lp('/templates/custom-sweatshirt-order-form-32862/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--sweat">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎽</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">POR ENCARGO</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Custom Sweatshirt</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Custom Sweatshirt Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Carga de logotipo, cobro de anticipo, flujo de trabajo por encargo.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar esta plantilla →</span>
                </div></a
              >

              <a :href="lp('/templates/fundraiser-order-form-32857/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--fund">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎗️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">COLECTA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Fundraiser</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Fundraiser Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Aportaciones por niveles, stock por nivel, campos de envío de recompensas.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar esta plantilla →</span>
                </div></a
              >

              <a :href="lp('/templates/photo-order-form-33236/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--school">
                  <span class="fmstr-cmp-foof-tpl__emoji">📸</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">ESCUELA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Picture Day</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Photo Order Form</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">Variantes de paquete, extras y opciones de entrega.</p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar esta plantilla →</span>
                </div></a
              >
            </div>
            <div class="fmstr-cmp-foof-tpl__more-wrap">
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-tpl__more"
                >Ver todos los formularios de pedido (en inglés)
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
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cta">
          <div class="fmstr-cmp-foof-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-foof-cta__container">
            <span class="fmstr-cmp-foof-cta__eyebrow"
              ><span class="fmstr-cmp-foof-cta__eyebrow-dot"></span>TU PRIMER PEDIDO EN MENOS DE UN MINUTO</span
            >
            <h2 class="fmstr-cmp-foof-cta__h2">Cobra tu primer pedido hoy mismo</h2>
            <p class="fmstr-cmp-foof-cta__sub">
              Gratis con pedidos ilimitados, sin tarjeta de crédito, y Stripe y PayPal se conectan en menos de un
              minuto.
            </p>
            <p class="fmstr-cmp-foof-cta__meta">
              Formularios ilimitados incluidos · la marca se quita en el plan Personal, a US$13 al mes. Todos los
              precios están en dólares estadounidenses (USD).
            </p>
            <div class="fmstr-cmp-foof-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=es" class="fmstr-cmp-foof-cta__primary"
                >Crear formulario de pedido gratis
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
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-cta__secondary"
                >Ver plantillas de formularios de pedido (en inglés)</a
              >
            </div>
            <div class="fmstr-cmp-foof-cta__stats">
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">Ilimitados</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Pedidos gratis</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">3</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Pasarelas de pago</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">US$0</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Comisión de Formester</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">100MB</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Carga de archivos</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-faq">
          <div class="fmstr-cmp-foof-faq__container">
            <div class="fmstr-cmp-foof-faq__header">
              <h2 class="fmstr-cmp-foof-faq__h2">Preguntas frecuentes sobre el formulario de pedido gratis</h2>
              <p class="fmstr-cmp-foof-faq__sub">
                Respuestas claras sobre comisiones, procesadores de pago, inventario y lo que incluye el plan gratuito.
              </p>
            </div>
            <div class="fmstr-cmp-foof-faq__list">
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Cobrar pagos con este formulario es realmente gratis?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sí, por parte del creador de formularios. Formester no cobra comisión por transacción ni un porcentaje
                  sobre los pedidos. Tú pagas la comisión estándar de Stripe o PayPal en cada cobro (la fijan Stripe y
                  PayPal, no Formester) y Formester sigue siendo gratis sin importar cuántos pedidos pagados recibas.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Necesito una cuenta de Stripe o PayPal?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sí. Formester no procesa el dinero, lo hace el procesador de pagos. Conectas una cuenta existente de
                  Stripe, PayPal o Authorize.Net en la pestaña Integraciones. Si no tienes una, Stripe y PayPal te
                  permiten abrirla en unos 10 minutos; solo necesitas una cuenta bancaria y una identificación básica,
                  personal o de tu negocio.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Cuáles son las comisiones de los procesadores de pago?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Stripe y PayPal publican una tarifa estándar (por lo general, alrededor de 2,9 % más 30 centavos por
                  cada cobro exitoso con tarjeta en Estados Unidos, con tarifas distintas en otros países y para ciertos
                  tipos de cuenta). La cifra exacta depende de tu país, del tipo de tarjeta y de tu cuenta. Formester no
                  se queda con nada encima, así que pagas la tarifa publicada por el procesador.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Puedo vender productos digitales?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sí, con un rodeo. Formester no aloja descargas digitales. Usa el formulario de pedido para cobrar y
                  luego envía el archivo digital como adjunto en la respuesta automática, o pega un enlace de Google
                  Drive / Dropbox / S3 en la página de agradecimiento o en el correo de confirmación. Para ventas
                  digitales de gran volumen, con claves de licencia o DRM, conviene más una herramienta hecha para eso.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Cómo controlo el inventario?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Abre la pestaña Inventario de cualquier producto del campo Catálogo de productos. Define una cantidad
                  de stock en el producto o en una variante concreta. Activa <em>desactivar al agotarse</em> y la opción
                  se atenúa en el momento en que se reserva la última unidad. El stock se actualiza en tiempo real, así
                  que dos compradores en el mismo formulario no pueden quedarse con la última unidad.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿El formulario puede calcular impuestos y envío?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sí, con el bloque Campos de cálculo. Agrega una tasa de impuesto en porcentaje, una tarifa fija de
                  envío o una tarifa escalonada según el valor total del pedido. También puedes agregar códigos de
                  descuento (porcentaje o monto fijo). El total se actualiza en vivo mientras el comprador completa el
                  formulario, así que el monto del botón de pago coincide con el monto cobrado.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Hay un límite de pedidos que puedo recibir?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  No. El plan Free incluye envíos ilimitados, así que cada pedido llega a tu panel. Los planes de pago
                  añaden funciones como quitar la marca, la lógica condicional y el acceso a la API.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  ¿Los clientes pueden pedir varios artículos en un solo envío?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sí. El campo Catálogo de productos está pensado para pedidos con varios artículos. El comprador elige
                  un producto, elige las variantes, define la cantidad, lo agrega al pedido y sigue comprando. El
                  resumen del pedido muestra cada línea, el subtotal, los descuentos e impuestos y el total. Un solo
                  pago cobra todo el pedido.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-rel">
          <div class="fmstr-cmp-foof-rel__container">
            <div class="fmstr-cmp-foof-rel__header">
              <h2 class="fmstr-cmp-foof-rel__h2">Funciones y guías relacionadas</h2>
              <p class="fmstr-cmp-foof-rel__sub">Páginas a fondo sobre todo lo que toca el formulario de pedido.</p>
            </div>
            <div class="fmstr-cmp-foof-rel__grid">
              <a :href="lp('/features/product-order-form/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M3 9h18M7 14h4" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Función de formulario de pedido de productos (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">La página completa sobre el formulario de pedido de productos.</p>
                </div></a
              >
              <a :href="lp('/features/online-payments/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Función de pagos online (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">
                    Todas las integraciones con procesadores de pago y cómo se conectan.
                  </p>
                </div></a
              >
              <a :href="lp('/integrations/stripe/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #635bff;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                    font-weight: 700;
                    font-size: 11.5px;
                    letter-spacing: -0.04em;
                    color: #fff;
                  "
                  >stripe</span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Integración con Stripe (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Cómo es el proceso para conectar Stripe.</p>
                </div></a
              >
              <a :href="lp('/integrations/paypal/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #003087;
                    color: #fff;
                    font-style: italic;
                    font-weight: 900;
                    font-size: 17px;
                    letter-spacing: -0.04em;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                  "
                  ><span style="color: #fff">P</span><span style="color: #009cde">P</span></span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Integración con PayPal (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Cómo es el proceso para conectar PayPal.</p>
                </div></a
              >
              <a :href="lp('/features/calculating-fields/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0M8 19h2M12 19h2M16 19h0" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Campos de cálculo (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Totales por línea en vivo, descuentos, impuestos y envío.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 7h6l4 5-4 5H4M14 12h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Lógica condicional (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Muestra y oculta campos según las elecciones del comprador.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Formularios con carga de archivos (en inglés)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">
                    Imágenes de referencia, descripciones del encargo, archivos de diseño.
                  </p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Precios</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Límites de respuestas y qué añade cada plan de pago.</p>
                </div></a
              >
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/formulario-de-pedido/'
const TITLE = 'Formulario de pedido online gratis con Stripe y PayPal'
const DESCRIPTION =
  'Crea un formulario de pedido online gratis con Stripe y PayPal. Variantes, stock por variante, carga de archivos y 100 pedidos gratis al mes. Sin tienda.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-13T04:48:48.837Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulario de pedido, formulario de pedido online, formulario de pedido gratis, formato de pedido, hoja de pedido, crear formulario de pedido',
    },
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
  ],
})

const FAQS = [
  {
    name: '¿Cobrar pagos con este formulario es realmente gratis?',
    text: 'Sí, por parte del creador de formularios. Formester no cobra comisión por transacción ni un porcentaje sobre los pedidos. Tú pagas la comisión estándar de Stripe o PayPal en cada cobro (la fijan Stripe y PayPal, no Formester) y Formester sigue siendo gratis sin importar cuántos pedidos pagados recibas.',
  },
  {
    name: '¿Necesito una cuenta de Stripe o PayPal?',
    text: 'Sí. Formester no procesa el dinero, lo hace el procesador de pagos. Conectas una cuenta existente de Stripe, PayPal o Authorize.Net en la pestaña Integraciones. Si no tienes una, Stripe y PayPal te permiten abrirla en unos 10 minutos; solo necesitas una cuenta bancaria y una identificación básica, personal o de tu negocio.',
  },
  {
    name: '¿Cuáles son las comisiones de los procesadores de pago?',
    text: 'Stripe y PayPal publican una tarifa estándar (por lo general, alrededor de 2,9 % más 30 centavos por cada cobro exitoso con tarjeta en Estados Unidos, con tarifas distintas en otros países y para ciertos tipos de cuenta). La cifra exacta depende de tu país, del tipo de tarjeta y de tu cuenta. Formester no se queda con nada encima, así que pagas la tarifa publicada por el procesador.',
  },
  {
    name: '¿Puedo vender productos digitales?',
    text: 'Sí, con un rodeo. Formester no aloja descargas digitales. Usa el formulario de pedido para cobrar y luego envía el archivo digital como adjunto en la respuesta automática, o pega un enlace de Google Drive / Dropbox / S3 en la página de agradecimiento o en el correo de confirmación. Para ventas digitales de gran volumen, con claves de licencia o DRM, conviene más una herramienta hecha para eso.',
  },
  {
    name: '¿Cómo controlo el inventario?',
    text: 'Abre la pestaña Inventario de cualquier producto del campo Catálogo de productos. Define una cantidad de stock en el producto o en una variante concreta. Activa desactivar al agotarse y la opción se atenúa en el momento en que se reserva la última unidad. El stock se actualiza en tiempo real, así que dos compradores en el mismo formulario no pueden quedarse con la última unidad.',
  },
  {
    name: '¿El formulario puede calcular impuestos y envío?',
    text: 'Sí, con el bloque Campos de cálculo. Agrega una tasa de impuesto en porcentaje, una tarifa fija de envío o una tarifa escalonada según el valor total del pedido. También puedes agregar códigos de descuento (porcentaje o monto fijo). El total se actualiza en vivo mientras el comprador completa el formulario, así que el monto del botón de pago coincide con el monto cobrado.',
  },
  {
    name: '¿Hay un límite de pedidos que puedo recibir?',
    text: 'No. El plan Free incluye envíos ilimitados, así que cada pedido llega a tu panel. Los planes de pago añaden funciones como quitar la marca, la lógica condicional y el acceso a la API.',
  },
  {
    name: '¿Los clientes pueden pedir varios artículos en un solo envío?',
    text: 'Sí. El campo Catálogo de productos está pensado para pedidos con varios artículos. El comprador elige un producto, elige las variantes, define la cantidad, lo agrega al pedido y sigue comprando. El resumen del pedido muestra cada línea, el subtotal, los descuentos e impuestos y el total. Un solo pago cobra todo el pedido.',
  },
]

const HOWTO = [
  {
    name: 'Arrastra el campo Catálogo de productos',
    text: 'Abre el editor, busca Catálogo de productos en la lista de campos de la izquierda y suéltalo en el lienzo. Ese único campo contiene todo tu catálogo.',
  },
  {
    name: 'Agrega productos, variantes y precios',
    text: 'Haz clic en el campo para abrir el editor de productos. Para cada artículo, agrega nombre, imagen, descripción y precio unitario. Agrega variantes de tamaño, color, sabor o acabado.',
  },
  {
    name: 'Define el stock por variante y activa el interruptor de agotado',
    text: 'Abre la pestaña Inventario. Define una cantidad de stock en el producto o en una variante concreta. Activa desactivar al agotarse para que la opción se atenúe en el momento en que se reserva la última unidad.',
  },
  {
    name: 'Publica y conecta Stripe o PayPal',
    text: 'Conecta tu cuenta de Stripe o PayPal en Integraciones (un clic, sin claves de API). Publica el formulario, comparte el enlace, insértalo o pon un código QR. Cada pedido aparece en la pestaña Envíos.',
  },
]

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        '@type': 'WebPage',
        headline: TITLE,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'es',
        description: DESCRIPTION,
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/es/', name: 'Inicio', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: TITLE, '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Formester, formulario de pedido online gratis',
        '@type': 'SoftwareApplication',
        offers: [
          {
            url: 'https://formester.com/es/precios/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/es/precios/',
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          url: 'https://formester.com/es/',
          logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
          name: 'Formester',
          '@type': 'Organization',
        },
        description:
          'Formulario de pedido online gratis con Stripe, PayPal y Authorize.Net integrados. Variantes de producto con stock por variante, carga de archivos, campos condicionales y pedidos pagados ilimitados.',
        aggregateRating: { '@type': 'AggregateRating', bestRating: '5', ratingCount: '11', ratingValue: '4.7' },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          name: faq.name,
          '@type': 'Question',
          acceptedAnswer: { text: faq.text, '@type': 'Answer' },
        })),
      },
      {
        '@id': `${PAGE_URL}#howto`,
        name: 'Cómo crear un formulario de pedido online con pagos e inventario',
        step: HOWTO.map((step, i) => ({ ...step, '@type': 'HowToStep', position: i + 1 })),
        '@type': 'HowTo',
        totalTime: 'PT15M',
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/free-online-order-form-creator.css"></style>
