<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-hero">
          <div class="fmstr-cmp-ifb-hero__container">
            <div class="fmstr-cmp-ifb-hero__content">
              <span class="fmstr-cmp-ifb-hero__badge"
                ><span class="fmstr-cmp-ifb-hero__badge-dot"></span>Gratis para siempre. Funciona sin conexión.</span
              >
              <h1 class="fmstr-cmp-ifb-hero__h1">
                App de inspección que funciona en sótanos, en azoteas y tres pisos
                <span class="fmstr-cmp-ifb-hero__h1-accent">bajo tierra</span>
              </h1>
              <p class="fmstr-cmp-ifb-hero__sub">
                Los inspectores no llenan formularios en un escritorio. Formester es una app de inspección con
                formularios que se cargan una vez, funcionan por completo sin conexión en Android, iOS, tablets y
                laptops, y se sincronizan en cuanto vuelve la conexión. No se pierden datos cuando se cae la señal.
              </p>
              <div class="fmstr-cmp-ifb-hero__ctas">
                <a class="fmstr-cmp-ifb-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=es"
                  >Crea un formulario de inspección gratis</a
                >
                <a class="fmstr-cmp-ifb-hero__cta-secondary" :href="lp('/templates/categories/inspection-forms/')"
                  >Ver más de 40 plantillas de inspección (en inglés)</a
                >
              </div>
              <div class="fmstr-cmp-ifb-hero__trust">
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Sin conexión en cualquier dispositivo</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Fotos desde el sitio de inspección</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Sincronización automática al reconectar</span
                >
              </div>
            </div>

            <div class="fmstr-cmp-ifb-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-ifb-hero__device">
                <div class="fmstr-cmp-ifb-hero__screen">
                  <div class="fmstr-cmp-ifb-hero__status">
                    <span>9:47 a. m. · Sitio B-12</span>
                    <span class="fmstr-cmp-ifb-hero__status-meta fmstr-cmp-ifb-hero__status-meta--offline"
                      ><svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M1 1l14 14M5 11.5a4 4 0 0 1 4-1.3M2.5 8a8 8 0 0 1 6.3-2.5" /></svg
                      >SIN CONEXIÓN</span
                    >
                  </div>
                  <h3 class="fmstr-cmp-ifb-hero__form-h">Recorrido diario de seguridad</h3>
                  <p class="fmstr-cmp-ifb-hero__form-sub">12 de 15 completos · Se sincroniza al reconectar</p>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Andamios etiquetados e inspeccionados</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:31</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Verificación de uso de EPP</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:34</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check fmstr-cmp-ifb-hero__check--fail">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--fail"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M11 5L5 11M5 5l6 6" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Etiqueta del extintor vencida</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:41</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__photo">
                    <span class="fmstr-cmp-ifb-hero__photo-icon"
                      ><svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="6" width="20" height="14" rx="2" />
                        <circle cx="12" cy="13" r="3.5" />
                        <path d="M9 6l1.5-2.5h3L15 6" /></svg></span
                    >2 fotos capturadas · 4,1 MB en cola
                  </div>
                  <div class="fmstr-cmp-ifb-hero__sign">
                    <span class="fmstr-cmp-ifb-hero__sign-label">FIRMA DEL CAPATAZ</span>
                    <span class="fmstr-cmp-ifb-hero__sign-name">J. Patel</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__queue">
                    <span class="fmstr-cmp-ifb-hero__queue-num">3</span>envíos en cola para sincronizar
                  </div>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--sync">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                Sincronización automática con wifi
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--offline">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="6" y="3" width="12" height="18" rx="2" /></svg
                ></span>
                Se instala como app
              </div>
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
        <section class="fmstr-cmp-ifb-mh">
          <div class="fmstr-cmp-ifb-mh__container">
            <div class="fmstr-cmp-ifb-mh__header">
              <h2 class="fmstr-cmp-ifb-mh__h2">Las 4 cosas que debe hacer un formulario de inspección</h2>
              <p class="fmstr-cmp-ifb-mh__sub">
                La mayoría de los creadores de formularios falla en alguna. Revísalo antes de decidirte.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-mh__grid">
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Funciona sin conexión y sincroniza solo</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    El formulario se carga una vez y después funciona sin internet. El inspector sigue avanzando. Los
                    envíos quedan en cola en el dispositivo y se sincronizan en cuanto vuelve la conexión. Los
                    formularios sin conexión de Formester funcionan en Android, iOS, tablets y laptops, y se instalan
                    como app desde el enlace para compartir.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Fotos con la cámara, no solo carga de archivos</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Toca el campo, se abre la cámara, haces la foto y se adjunta. El campo de carga de archivos de
                    Formester incluye captura directa con la cámara, con tipos de archivo y límites de tamaño que define
                    el administrador (hasta 100 MB en Free, 1 GB en Personal y 50 GB en Business).
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Lógica condicional que oculta lo que no corresponde</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Un punto que falla debe abrir una pregunta de seguimiento. Un punto aprobado debe saltarse los diez
                    campos siguientes. Formester incluye la lógica condicional en todos los planes, también en Free, así
                    que una inspección maestra de 60 campos se siente como un recorrido de 12.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">
                    Marcas de tiempo, contexto GPS y un historial de auditoría claro
                  </h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Cada envío lleva una marca de tiempo. Agrega campos de ubicación para las coordenadas GPS. Agrega
                    una firma electrónica para el inspector y para el cliente. Exporta todo a PDF para el archivo de
                    auditoría.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-bs">
          <div class="fmstr-cmp-ifb-bs__container">
            <div class="fmstr-cmp-ifb-bs__header">
              <h2 class="fmstr-cmp-ifb-bs__h2">Crea tu primer formulario de inspección en 5 minutos</h2>
              <p class="fmstr-cmp-ifb-bs__sub">
                De un prompt de IA a un formulario publicado, instalable y listo para usar sin conexión en lo que tardas
                en servirte un café.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-bs__steps">
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Empieza con un prompt, un texto pegado o un PDF</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Escribe <em>inspección diaria de seguridad en obra, 15 revisiones, una foto por cada falla</em> en
                    el creador de formularios con IA. O pega tu lista de revisión en papel. O sube el PDF de la hoja de
                    inspección del año pasado. Formester genera la estructura en menos de un minuto.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Agrega campos de foto y firma</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Agrega un campo de carga de archivos con captura de cámara en cada revisión que necesite evidencia
                    visual. Suma un campo de firma para el visto bueno final. Define los tipos de archivo y los límites
                    de tamaño de cada campo, que controla el administrador.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Configura la lógica condicional</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Abre Lógica. Elige una pregunta. Muestra u oculta la siguiente sección según la respuesta.
                    <em>Si el estado de la válvula = falla, mostrar: foto, gravedad, acción tomada, fecha límite.</em>
                    Listo.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Agrega el historial de auditoría</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Agrega un campo de fecha y hora con llenado automático. Suma un campo con el nombre del inspector.
                    Agrega un campo de ubicación si necesitas coordenadas GPS. Fija una página de bienvenida con el
                    alcance de la inspección y una página de agradecimiento con la opción de enviar el PDF
                    automáticamente.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">5</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Publica y comparte</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Haz clic en Publicar. Toma el código QR (se descarga como JPEG, SVG o PNG). Pégalo en el tablero del
                    camión, en la tablilla o en el tablón de la obra. Los inspectores lo escanean, lo instalan como app
                    y trabajan sin conexión todo el día.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-ind">
          <div class="fmstr-cmp-ifb-ind__container">
            <div class="fmstr-cmp-ifb-ind__header">
              <h2 class="fmstr-cmp-ifb-ind__h2">Sectores donde funciona</h2>
              <p class="fmstr-cmp-ifb-ind__sub">Donde las tablillas se enfrentan al clima.</p>
            </div>
            <div class="fmstr-cmp-ifb-ind__grid">
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--construct"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 21h16M6 21V9l6-4 6 4v12M10 21v-6h4v6" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Seguridad en obras</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Charlas diarias de seguridad, recorridos semanales de obra, reportes de casi accidentes, formularios
                  de análisis de seguridad del trabajo (JSA). Una foto por peligro, ubicación GPS y firma del capataz.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--property"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 12l9-9 9 9M5 10v10h14V10" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Administración de propiedades</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Inspecciones de entrada y salida, revisiones periódicas de unidades, mantenimiento de áreas comunes.
                  Habitación por habitación, con fotos de daños y la firma del inquilino al salir.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--food"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M18 8a6 6 0 0 1-12 0M6 8h12v12H6z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Inocuidad alimentaria y restaurantes</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Registros diarios de temperatura, auditorías semanales de inocuidad, listas de limpieza. Plantillas
                  por estación con fotos obligatorias de las lecturas del refrigerador, guardadas en el archivo de
                  auditoría.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--vehicle"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="10" width="20" height="8" rx="2" />
                    <circle cx="7" cy="20" r="2" />
                    <circle cx="17" cy="20" r="2" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Inspección de vehículos y flotas</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Revisiones antes del viaje, registros de daños después del viaje, auditorías periódicas de
                  mantenimiento. El conductor llena el formulario en el celular, con fotos de las llantas y del odómetro
                  y su firma, y despacho lo ve antes de que salga el camión.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--mfg"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 19h18l-2-14-5 6-4-4-3 4-4 2z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Control de calidad en manufactura</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Revisiones de calidad en la línea, auditorías de equipos, recorridos 5S, inspecciones de lotes.
                  Secciones condicionales para cada estación y fotos como evidencia de cualquier no conformidad.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--health"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 4v16M4 12h16" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Revisiones en centros de salud</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Limpieza habitación por habitación, seguridad de los equipos, rondas de control de infecciones. Envíos
                  con marca de tiempo, firma electrónica del auditor y exportación a PDF para la carpeta de
                  cumplimiento.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-tpl">
          <div class="fmstr-cmp-ifb-tpl__container">
            <div class="fmstr-cmp-ifb-tpl__header">
              <h2 class="fmstr-cmp-ifb-tpl__h2">8 plantillas de inspección listas para usar</h2>
              <p class="fmstr-cmp-ifb-tpl__sub">
                Cada una se abre, se personaliza y se publica en menos de cinco minutos. Todas funcionan sin conexión en
                la app móvil. Las plantillas están en inglés.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-tpl__grid">
              <a :href="lp('/templates/job-site-inspection-form-25351/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏗️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Job Site Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Recorrido diario de obra.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/construction-safety-violation-form/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">⚠️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Safety Violation</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Registro de casi accidentes y peligros.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/vehicle-inspection-checklist/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚚</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Vehicle Inspection Checklist</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Revisión del vehículo por el conductor antes del viaje.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/car-inspection-form-25343/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚗</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Car Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Informe del estado de flotas y vehículos usados.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/fire-inspection-form-2567/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🧯</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Fire Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Revisión de extintores, alarmas y salidas.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/forklift-inspection-form-25347/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚜</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Forklift Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Seguridad del equipo antes del turno.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/retail-store-audit-checklist-template/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏪</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Retail Store Audit</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Visual merchandising y operaciones.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
              <a :href="lp('/templates/maintenance-audit-form-23729/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🔧</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Maintenance Audit</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Revisión del mantenimiento de instalaciones y equipos.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar plantilla →</span></a
              >
            </div>
            <div class="fmstr-cmp-ifb-tpl__more-wrap">
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-tpl__more"
                >Ver todas las plantillas de formularios de inspección (en inglés)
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
        <section class="fmstr-cmp-ifb-cmp">
          <div class="fmstr-cmp-ifb-cmp__container">
            <div class="fmstr-cmp-ifb-cmp__header">
              <h2 class="fmstr-cmp-ifb-cmp__h2">Compara las funciones que de verdad importan en campo</h2>
              <p class="fmstr-cmp-ifb-cmp__sub">
                Funcionamiento sin conexión, fotos, lógica condicional y lo que incluye de verdad el plan gratis.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-cmp__scroll">
              <table class="fmstr-cmp-ifb-cmp__table">
                <thead>
                  <tr>
                    <th>Función</th>
                    <th class="fmstr-cmp-ifb-cmp__col-us">Formester</th>
                    <th>Jotform</th>
                    <th>SafetyCulture (iAuditor)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Totalmente sin conexión en celular, tablet y laptop</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Sí, se instala como app en Android, iOS, tablets y laptops
                    </td>
                    <td>Sin conexión solo con la app Jotform Mobile Forms</td>
                    <td>Sí, app móvil nativa</td>
                  </tr>
                  <tr>
                    <td>Fotos en los campos del formulario</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Sí, la captura con cámara viene en la carga de archivos</td>
                    <td>Sí, con la app móvil</td>
                    <td>Sí</td>
                  </tr>
                  <tr>
                    <td>Lógica condicional</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Sí, mostrar y ocultar en Free, avanzada desde US${{ personalPrice }}/mes
                    </td>
                    <td>Sí, también en el plan gratis</td>
                    <td>Sí, en los planes de pago</td>
                  </tr>
                  <tr>
                    <td>Plan gratis</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Formularios y respuestas ilimitados, con creador con IA incluido
                    </td>
                    <td>5 formularios, 100 envíos al mes</td>
                    <td>10 inspecciones al mes, muy limitado</td>
                  </tr>
                  <tr>
                    <td>Formularios pensados primero para el celular</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Sí, en todos los formularios por defecto</td>
                    <td>Sí, con una app móvil aparte</td>
                    <td>Pensada para inspecciones, no es un creador de formularios general</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-ifb-cmp__foot">
              Si además envías formularios a clientes, haces quizzes o cobras pagos,
              <strong>un creador de formularios general como Formester te da una sola herramienta para todo.</strong> Si
              solo inspeccionas, SafetyCulture está más especializado, pero te deja atado a flujos de trabajo solo de
              inspección.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-wf">
          <div class="fmstr-cmp-ifb-wf__container">
            <div class="fmstr-cmp-ifb-wf__header">
              <h2 class="fmstr-cmp-ifb-wf__h2">Tres flujos de trabajo sacados directamente del campo</h2>
              <p class="fmstr-cmp-ifb-wf__sub">
                Lo que de verdad hacen los inspectores con Formester el lunes por la mañana.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-wf__grid">
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Construcción · Diario</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Seguridad en obra, revisión diaria</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  El capataz abre la app instalada a las 6:55 a. m. Doce revisiones: andamios, arnés, botiquín,
                  extintor, señalización, uso del EPP. Cada falla abre un campo de foto y una lista de gravedad mediante
                  lógica condicional. El capataz firma al final. El celular no tiene señal en el sótano. Los envíos
                  quedan en cola. A la hora de comer el camión llega a una zona con cobertura, se sincronizan todas las
                  revisiones, el panel de operaciones se actualiza y el supervisor ve las dos fallas antes de la reunión
                  de la tarde. Usa la
                  <a :href="lp('/integrations/asana/') + '#capabilities'"
                    >integración con Asana para convertir las revisiones fallidas en tareas de Asana con seguimiento (en
                    inglés)</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Inocuidad alimentaria · Semanal</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Inocuidad en restaurantes, auditoría semanal</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  El gerente recorre la cocina estación por estación. Las secciones condicionales solo se cargan para
                  las estaciones activas ese día. Las temperaturas de los refrigeradores se registran con una foto del
                  termómetro. Lista de limpieza por zona. El gerente firma y el PDF automático llega por correo a la
                  oficina central y al responsable regional de EHS. Queda guardado en el archivo de auditoría para la
                  próxima visita del inspector de sanidad.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Propiedades · Entrada</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Administración de propiedades, inspección de entrada</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  El administrador y el inquilino recorren la unidad habitación por habitación. Cada habitación es una
                  sección condicional: cocina, sala, recámara uno, recámara dos, baño. Las fotos de daños se adjuntan
                  ahí mismo. El inquilino firma en la pantalla del celular al final. Los dos reciben el PDF en su correo
                  antes de volver al auto. El PDF firmado es el registro de entrada para el expediente del contrato de
                  arrendamiento.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-testimonials" aria-labelledby="fmstr-cmp-testimonials-h2">
            <div class="fmstr-cmp-testimonials__container">
              <header class="fmstr-cmp-testimonials__header">
                <span class="fmstr-cmp-testimonials__eyebrow">Testimonios</span>
                <h2 class="fmstr-cmp-testimonials__h2" id="fmstr-cmp-testimonials-h2">
                  Lo que dicen los equipos sobre Formester
                </h2>
                <p class="fmstr-cmp-testimonials__sub">Reseñas reales de G2, Trustpilot y Product Hunt.</p>
                <p class="fmstr-cmp-testimonials__sub">Los testimonios se tradujeron del inglés.</p>
                <div class="fmstr-cmp-testimonials__agg" aria-label="Calificaciones promedio">
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2">G2</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">G2 (11 reseñas)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp">★</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Trustpilot (24 reseñas)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph">P</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">5,0</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Product Hunt</span>
                  </span>
                </div>
              </header>
            </div>

            <div class="fmstr-cmp-testimonials__tracks">
              <!-- Row 1: scrolls left -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row">
                  <!-- Trustpilot — Apr 21, 2026 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester reúne tecnología increíble en una sola herramienta fácil de usar. El creador de
                      formularios con IA hace muy sencilla la configuración: armó el 75% de mi formulario y el otro 25%
                      fue ajustar detalles. Junto con la automatización de flujos con agentes de IA después de enviar
                      los formularios, es un paquete extraordinario.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Usuario verificado de Trustpilot</div>
                        <div class="fmstr-cmp-testimonials__role">abril de 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Justin C. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Bonito y fácil de usar. Las plantillas y el botón flotante, con una integración muy fácil con
                      Google Sheets, son una locura. Buscaba un formulario simple y bonito para poner gratis en mi sitio
                      web.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>

                  <!-- Trustpilot — Judy, Apr 1, 2026 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Buscábamos una plataforma nueva para crear quizzes para nuestro programa educativo. Esta no nos ha
                      fallado. Tiene muchísimas funciones y es fácil de usar. La empresa responde muy rápido si tienes
                      preguntas o necesitas ayuda con algo.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">abril de 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester reúne tecnología increíble en una sola herramienta fácil de usar. El creador de
                      formularios con IA hace muy sencilla la configuración: armó el 75% de mi formulario y el otro 25%
                      fue ajustar detalles. Junto con la automatización de flujos con agentes de IA después de enviar
                      los formularios, es un paquete extraordinario.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Usuario verificado de Trustpilot</div>
                        <div class="fmstr-cmp-testimonials__role">abril de 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Bonito y fácil de usar. Las plantillas y el botón flotante, con una integración muy fácil con
                      Google Sheets, son una locura. Buscaba un formulario simple y bonito para poner gratis en mi sitio
                      web.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Buscábamos una plataforma nueva para crear quizzes para nuestro programa educativo. Esta no nos ha
                      fallado. Tiene muchísimas funciones y es fácil de usar. La empresa responde muy rápido si tienes
                      preguntas o necesitas ayuda con algo.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">abril de 2026</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              <!-- Row 2: scrolls right -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row fmstr-cmp-testimonials__row--reverse">
                  <!-- Trustpilot — Feb 5, 2026 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester es una empresa increíblemente profesional. Ayudan mucho y resuelven cualquier problema
                      rápido. A petición mía, activaron y cambiaron funciones en poco tiempo, así que pude personalizar
                      por completo mi formulario de cotización según mis necesidades.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Usuario verificado de Trustpilot</div>
                        <div class="fmstr-cmp-testimonials__role">febrero de 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Guibril D. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4,5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester resuelve el problema de la recopilación de datos complicada con una herramienta rápida
                      para crear formularios personalizados y automatizados. Crear formularios es rapidísimo gracias a
                      arrastrar y soltar.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>

                  <!-- Joo, Banghyun — Product Hunt -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Muy buen formulario y siempre buen soporte. Es fácil de configurar, fácil de compartir, y el
                      equipo detrás sí responde cuando necesitas algo.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>

                  <!-- Aashika S. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4,5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Podemos crear fácilmente muchos formularios para el trabajo diario de nuestro negocio. También son
                      fáciles de compartir con nuestros clientes, todos a la vez y al instante. Además hay una función
                      para identificar si hay spam al llenar el formulario.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>

                  <!-- Trustpilot — Jan 28 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 de 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Muy buen soporte y una buena relación calidad-precio. El equipo responde rápido y el producto hace
                      justo lo que promete.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Usuario verificado de Trustpilot</div>
                        <div class="fmstr-cmp-testimonials__role">enero de 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Duplicate set B for seamless loop -->
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester es una empresa increíblemente profesional. Ayudan mucho y resuelven cualquier problema
                      rápido. A petición mía, activaron y cambiaron funciones en poco tiempo, así que pude personalizar
                      por completo mi formulario de cotización según mis necesidades.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Usuario verificado de Trustpilot</div>
                        <div class="fmstr-cmp-testimonials__role">febrero de 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester resuelve el problema de la recopilación de datos complicada con una herramienta rápida
                      para crear formularios personalizados y automatizados. Crear formularios es rapidísimo gracias a
                      arrastrar y soltar.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Muy buen formulario y siempre buen soporte. Es fácil de configurar, fácil de compartir, y el
                      equipo detrás sí responde cuando necesitas algo.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Podemos crear fácilmente muchos formularios para el trabajo diario de nuestro negocio. También son
                      fáciles de compartir con nuestros clientes, todos a la vez y al instante. Además hay una función
                      para identificar si hay spam al llenar el formulario.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Muy buen soporte y una buena relación calidad-precio. El equipo responde rápido y el producto hace
                      justo lo que promete.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Usuario verificado de Trustpilot</div>
                        <div class="fmstr-cmp-testimonials__role">enero de 2026</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-cta">
          <div class="fmstr-cmp-ifb-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-ifb-cta__container">
            <span class="fmstr-cmp-ifb-cta__eyebrow"
              ><span class="fmstr-cmp-ifb-cta__eyebrow-dot"></span>LISTO SIN CONEXIÓN. GRATIS PARA SIEMPRE.</span
            >
            <h2 class="fmstr-cmp-ifb-cta__h2">Deja de perder datos de inspección cuando se cae la señal</h2>
            <p class="fmstr-cmp-ifb-cta__sub">
              Empezar en Formester es gratis. Crea un formulario de inspección funcional en cinco minutos, instálalo en
              el celular del inspector y úsalo sin conexión hoy mismo.
            </p>
            <div class="fmstr-cmp-ifb-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=es" class="fmstr-cmp-ifb-cta__primary"
                >Crea un formulario de inspección gratis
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
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-cta__secondary"
                >Ver más de 40 plantillas de inspección (en inglés)</a
              >
            </div>
            <div class="fmstr-cmp-ifb-cta__stats">
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">100%</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Listo sin conexión</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">Ilimitadas</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Respuestas gratis</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">5 min</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Para publicar un formulario</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">40+</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Plantillas</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-faq">
          <div class="fmstr-cmp-ifb-faq__container">
            <div class="fmstr-cmp-ifb-faq__header">
              <h2 class="fmstr-cmp-ifb-faq__h2">Preguntas frecuentes sobre formularios de inspección</h2>
              <p class="fmstr-cmp-ifb-faq__sub">
                Funcionamiento sin conexión, fotos, firmas, historial de auditoría y retención de datos.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-faq__list">
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Funciona el formulario de inspección cuando no hay wifi?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sí. Los formularios de Formester se cargan una vez y después funcionan por completo sin conexión en
                  Android, iOS, tablets y laptops. Los envíos quedan en cola en el dispositivo y se sincronizan
                  automáticamente en cuanto vuelve la conexión. Los inspectores no tienen que presionar nada.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Cómo se manejan las fotos sin conexión?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Las fotos se toman con la cámara del dispositivo mediante el campo de carga de archivos y se guardan
                  en el dispositivo hasta la sincronización. El administrador del formulario define los tipos de archivo
                  permitidos y los límites de tamaño. Los límites de tamaño de archivo son 100 MB en Free, 1 GB en
                  Personal y 50 GB en Business.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Cómo envío informes de inspección a los clientes de forma automática?<span
                    class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Cada envío puede generar un PDF automáticamente y enviarlo por correo a quien respondió. Agrega el
                  campo de correo de tu cliente, activa <em>enviar copia del envío</em>, listo. Cada respuesta también
                  se puede exportar a PDF con un clic desde el panel. Para un informe de inspección con tu marca,
                  diséñalo una sola vez en el
                  <a
                    :href="lp('/features/document-generation/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >Editor de PDF (en inglés)</a
                  >
                  y cada envío lo llena automáticamente.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Pueden colaborar varios inspectores en el mismo sitio?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sí. Comparte el enlace del formulario o el código QR con todos los inspectores del equipo. Cada envío
                  es un registro independiente asociado al nombre del inspector y a su marca de tiempo. El plan Business
                  admite hasta 25 miembros del equipo, con colaboración en tiempo real en el diseño del formulario.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿El formulario captura coordenadas GPS?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Puedes agregar campos de ubicación, dirección y marca de tiempo para registrar dónde y cuándo se hizo
                  la inspección. Además, cada envío recibe automáticamente una marca de tiempo del servidor, lo que te
                  da un historial de auditoría difícil de alterar.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Puedo exigir la firma electrónica del inspector y del cliente?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sí. Agrega un campo de firma para cada parte. Márcalos como obligatorios. La imagen de la firma se
                  incluye en la exportación a PDF y se guarda con el envío.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Durante cuánto tiempo se conservan los envíos?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Los registros del servidor se guardan 30 días, las analíticas de la cuenta 90 días y los envíos se
                  conservan mientras exista la cuenta. Al eliminar la cuenta se borran todos los datos de forma completa
                  e irrecuperable. Las copias de seguridad están cifradas y se conservan 90 días.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  ¿Puedo exportar los datos de inspección a PDF?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sí. Exportación a PDF con un clic por envío, además del PDF automático por correo para quienes
                  responden al enviar. También puedes exportar todos los datos en CSV de forma masiva.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-rel">
          <div class="fmstr-cmp-ifb-rel__container">
            <div class="fmstr-cmp-ifb-rel__header">
              <h2 class="fmstr-cmp-ifb-rel__h2">Funciones y plantillas relacionadas</h2>
              <p class="fmstr-cmp-ifb-rel__sub">Más detalle sobre cada parte del flujo de inspección.</p>
            </div>
            <div class="fmstr-cmp-ifb-rel__grid">
              <a :href="lp('/features/drag-and-drop-form-builder/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 9h6M9 13h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Creador de formularios con arrastrar y soltar (en inglés)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">El editor completo con todos los tipos de campo.</p>
                </div></a
              >
              <a :href="lp('/ai-form-generator/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2l3 6.6 7 .9-5 5 1.3 7-6.3-3.6-6.3 3.6 1.3-7-5-5 7-.9z" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Generador de formularios con IA</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Entra un prompt, un texto o un PDF. Sale un formulario listo.</p>
                </div></a
              >
              <a :href="lp('/features/offline-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M1 1l22 22M5 12.5a4 4 0 0 1 4-1.3M2.5 9a8 8 0 0 1 6.3-2.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Formularios sin conexión</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Cómo funciona por dentro la sincronización sin conexión.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <circle cx="12" cy="13" r="3.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Carga de archivos con captura de cámara</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Toca, fotografía, adjunta. Hasta 100 MB en Free.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Lógica condicional</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Muestra u oculta secciones según las respuestas.</p>
                </div></a
              >
              <a :href="lp('/features/electronic-signature/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 18l4-12 4 12 4-12 4 12" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Campo de firma electrónica</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Inspector y cliente firman en el celular.</p>
                </div></a
              >
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Plantillas de formularios de inspección (en inglés)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Más de 40 plantillas de inspección ya hechas.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Precios y límites de los planes</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Free, Personal, Business, Enterprise.</p>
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
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { personalMonthly } from '@/constants/plan'

const lp = useLocalePath()
const personalPrice = personalMonthly.price.replace('$', '')

const c1_title = []
const c1_logos = []

const PAGE_URL = 'https://formester.com/es/app-de-inspeccion/'
const TITLE = 'App de inspección: formularios sin conexión | Formester'
const DESCRIPTION =
  'Crea una app de inspección con formularios que funcionan sin conexión, toman fotos y se sincronizan al volver la señal. Gratis, sin tarjeta.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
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
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'app de inspección, formulario de inspección, app de inspección sin conexión, formularios sin conexión',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: TITLE,
        headline: TITLE,
        inLanguage: 'es',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        description: DESCRIPTION,
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
          { '@type': 'ListItem', position: 2, name: TITLE, item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        '@type': 'SoftwareApplication',
        url: PAGE_URL,
        name: 'App de inspección de Formester',
        offers: [
          {
            '@type': 'Offer',
            url: lp('/pricing/'),
            name: 'Free',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            url: lp('/pricing/'),
            name: 'Personal',
            price: personalPrice,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        ],
        publisher: {
          '@type': 'Organization',
          url: 'https://formester.com/',
          name: 'Formester',
          logo: { '@type': 'ImageObject', url: 'https://formester.com/logo.png' },
        },
        description:
          'Formularios de inspección que funcionan por completo sin conexión en Android, iOS, tablets y laptops. Fotos con la cámara, lógica condicional, GPS, firmas electrónicas y sincronización automática al reconectar.',
        aggregateRating: { '@type': 'AggregateRating', bestRating: '5', ratingCount: '11', ratingValue: '4.7' },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: '¿Funciona el formulario de inspección cuando no hay wifi?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Los formularios de Formester se cargan una vez y después funcionan por completo sin conexión en Android, iOS, tablets y laptops. Los envíos quedan en cola en el dispositivo y se sincronizan automáticamente en cuanto vuelve la conexión. Los inspectores no tienen que presionar nada.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Cómo se manejan las fotos sin conexión?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Las fotos se toman con la cámara del dispositivo mediante el campo de carga de archivos y se guardan en el dispositivo hasta la sincronización. El administrador del formulario define los tipos de archivo permitidos y los límites de tamaño. Los límites de tamaño de archivo son 100 MB en Free, 1 GB en Personal y 50 GB en Business.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Cómo envío informes de inspección a los clientes de forma automática?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Cada envío puede generar un PDF automáticamente y enviarlo por correo a quien respondió. Agrega el campo de correo de tu cliente, activa enviar copia del envío, listo. Cada respuesta también se puede exportar a PDF con un clic desde el panel. Para un informe de inspección con tu marca, diséñalo una sola vez en el Editor de PDF y cada envío lo llena automáticamente.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Pueden colaborar varios inspectores en el mismo sitio?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Comparte el enlace del formulario o el código QR con todos los inspectores del equipo. Cada envío es un registro independiente asociado al nombre del inspector y a su marca de tiempo. El plan Business admite hasta 25 miembros del equipo, con colaboración en tiempo real en el diseño del formulario.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿El formulario captura coordenadas GPS?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Puedes agregar campos de ubicación, dirección y marca de tiempo para registrar dónde y cuándo se hizo la inspección. Además, cada envío recibe automáticamente una marca de tiempo del servidor, lo que te da un historial de auditoría difícil de alterar.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Puedo exigir la firma electrónica del inspector y del cliente?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Agrega un campo de firma para cada parte. Márcalos como obligatorios. La imagen de la firma se incluye en la exportación a PDF y se guarda con el envío.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Durante cuánto tiempo se conservan los envíos?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Los registros del servidor se guardan 30 días, las analíticas de la cuenta 90 días y los envíos se conservan mientras exista la cuenta. Al eliminar la cuenta se borran todos los datos de forma completa e irrecuperable. Las copias de seguridad están cifradas y se conservan 90 días.',
              '@type': 'Answer',
            },
          },
          {
            name: '¿Puedo exportar los datos de inspección a PDF?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sí. Exportación a PDF con un clic por envío, además del PDF automático por correo para quienes responden al enviar. También puedes exportar todos los datos en CSV de forma masiva.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#howto`,
        name: 'Cómo crear un formulario de inspección que funcione sin conexión',
        step: [
          {
            name: 'Empieza con un prompt, un texto pegado o un PDF',
            text: 'Escribe tu descripción de la inspección en el creador de formularios con IA, pega una lista de revisión en papel o sube el PDF del año pasado. Formester genera la estructura en menos de un minuto.',
            '@type': 'HowToStep',
            position: 1,
          },
          {
            name: 'Agrega campos de foto y firma',
            text: 'Agrega un campo de carga de archivos con captura de cámara en cada revisión que necesite evidencia visual. Suma un campo de firma para el visto bueno.',
            '@type': 'HowToStep',
            position: 2,
          },
          {
            name: 'Configura la lógica condicional',
            text: 'Abre Lógica. Muestra u oculta la siguiente sección según la respuesta. Si una revisión falla, muestra un campo de foto, una lista de gravedad y una fecha límite.',
            '@type': 'HowToStep',
            position: 3,
          },
          {
            name: 'Agrega el historial de auditoría',
            text: 'Agrega un campo de fecha y hora con llenado automático, un campo con el nombre del inspector y un campo de ubicación para las coordenadas GPS. Suma páginas de bienvenida y de agradecimiento con envío automático del PDF.',
            '@type': 'HowToStep',
            position: 4,
          },
          {
            name: 'Publica y comparte con un código QR',
            text: 'Haz clic en Publicar. Descarga el código QR como JPEG, SVG o PNG. Los inspectores lo escanean, lo instalan como app y trabajan sin conexión todo el día.',
            '@type': 'HowToStep',
            position: 5,
          },
        ],
        '@type': 'HowTo',
        totalTime: 'PT5M',
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/inspection-form-builder.css"></style>
