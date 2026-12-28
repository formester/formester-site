<template>
  <div>
    <HeroV2
      layout="split"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Formularios y respuestas ilimitados en el plan Free"
      :mockupHtml="heroMockupHtml"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <CardGrid
      id="why-switch"
      eyebrow="Límites de Google Forms"
      columns="3"
      :title="whyTitle"
      :description="whyDescription"
      :cards="whyCards"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="¿Cuál elegir?"
          :title="pickTitle"
          description="Google Forms es gratis, sencillo y viene integrado en Google Workspace. Formester también es gratis para empezar, así que la decisión depende de lo que tu formulario tenga que hacer."
        />
        <div class="gfa-pick__grid">
          <div
            v-for="card in pickCards"
            :key="card.title"
            class="gfa-pick__card"
            :class="{ 'gfa-pick__card--us': card.us }"
          >
            <h3 class="gfa-pick__title">{{ card.title }}</h3>
            <ul class="gfa-pick__list">
              <li v-for="point in card.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Frente a frente"
          :title="compareTitle"
          description="Los precios de Formester son por mes, con facturación anual. Todos los precios están en dólares estadounidenses (USD)."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Característica</span></th>
              <th scope="col" class="gfa-us">Formester</th>
              <th scope="col">Google Forms</th>
            </tr>
          </thead>
          <tbody v-for="group in compareGroups" :key="group.title">
            <tr class="gfa-table__group">
              <th colspan="3" scope="rowgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Google Forms">{{ row.google }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          Los datos de Google Forms vienen de las páginas de ayuda de Google sobre tipos de pregunta, secciones y cómo
          compartir. ¿Quieres comparar más herramientas? Mira las
          <NuxtLink :to="lp('/blog/top-google-forms-alternatives/')"
            >mejores alternativas a Google Forms, comparadas (en inglés)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <section id="switch" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="El cambio"
          :title="switchTitle"
          description="No tienes que rehacer tus formularios a mano. El importador los lee desde tu cuenta de Google, así que no necesitan ser públicos, y está disponible en todos los planes."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Abre el importador</h3>
            <p>
              En tu panel de Formester, haz clic en <strong>Crear nuevo</strong>, luego en
              <strong>Importar formulario</strong> y elige <strong>Google Forms</strong>. ¿Ya tienes una cuenta?
              <a :href="importUrl">Ve directo al importador</a>.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Elige tus formularios</h3>
            <p>
              Haz clic en <strong>Connect Your Google Account</strong>, inicia sesión y selecciona uno o más formularios
              en el selector de archivos de Google. Formester solo puede leer los formularios que elijas y los importa
              todos de una vez.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Revisa el formulario importado</h3>
            <p>
              Cada formulario se abre en el constructor de Formester con sus preguntas, respuestas obligatorias,
              secciones, saltos entre secciones, imágenes, videos de YouTube y puntuación de quizzes para las preguntas
              de opción. Los saltos necesitan el plan Personal para funcionar. Lee el formulario una vez antes de
              compartirlo.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Agrega lo que Google Forms no podía hacer</h3>
            <p>
              Agrega un <NuxtLink :to="lp('/features/online-payments/')">campo de pago</NuxtLink> o reglas que muestran
              u ocultan preguntas (ambos en Free), o activa la verificación de correo (Personal). Después comparte el
              nuevo enlace o inserta el formulario en tu sitio. Si tu equipo todavía trabaja con una hoja de cálculo,
              <NuxtLink :to="lp('/integrations/google-sheets/')">conecta Google Sheets</NuxtLink> y las respuestas
              nuevas seguirán llegando ahí.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="importSignUpUrl">Importa tus Google Forms gratis</FButton>
        </div>
      </div>
    </section>

    <section id="after-submit" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-after__grid">
        <div class="gfa-after__copy">
          <SectionHeader
            eyebrow="Después del envío"
            :title="afterTitle"
            align="left"
            description="En Google Forms, una respuesta espera en la pestaña Resumen o en una hoja hasta que alguien actúe. Formester puede iniciar el siguiente paso por ti."
          />
          <ul class="gfa-after__list">
            <li>Envía a cada persona un correo de confirmación personalizado, en el plan Free.</li>
            <li>
              Envía cada respuesta por correo a quien debe aprobarla, y su decisión define qué seguimiento sale después.
              Los <NuxtLink :to="lp('/features/workflows/')">flujos de trabajo</NuxtLink> funcionan en todos los planes
              y envían el correo desde la cuenta de correo que conectes.
            </li>
            <li>
              Convierte cada respuesta en un
              <NuxtLink :to="lp('/features/document-generation/')">PDF con tu propio diseño</NuxtLink>, como un resumen
              de pedido o un formulario de ingreso firmado. Esto forma parte del plan Business, US$45/mes con
              facturación anual.
            </li>
            <li>Envía las respuestas a Google Sheets, Slack, Notion o Zapier, o a tu propio sistema con un webhook.</li>
          </ul>
        </div>
        <div
          class="gfa-mail"
          role="img"
          aria-label="Ejemplo de correo de aprobación: Maya Torres se registró en un taller y quien aprueba puede hacer clic en Aprobar o Rechazar."
        >
          <p class="gfa-mail__subject">¿Aprobar el registro de Maya al taller?</p>
          <p class="gfa-mail__to">Para: workshops@example.com</p>
          <dl class="gfa-mail__answers">
            <div>
              <dt>Nombre completo</dt>
              <dd>Maya Torres</dd>
            </div>
            <div>
              <dt>Sesión</dt>
              <dd>Sábado por la mañana</dd>
            </div>
            <div>
              <dt>Costo del taller</dt>
              <dd>US$40,00</dd>
            </div>
          </dl>
          <span class="gfa-mail__btn">Aprobar</span>
          <span class="gfa-mail__btn gfa-mail__btn--reject">Rechazar</span>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Campos avanzados"
      :title="fieldsTitle"
      description="Google Forms tiene 12 tipos de pregunta. Formester también cubre los de uso diario y suma campos como estos."
      :cards="fieldCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection
      :title="faqTitle"
      description="Preguntas que la gente se hace antes de pasar de Google Forms a otra herramienta."
      :faqList="faqList"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/alternativa-a-google-forms/'
const META_TITLE = 'Alternativa a Google Forms gratis con pagos | Formester'
const META_DESCRIPTION =
  'La alternativa a Google Forms con pagos, firmas y aprobaciones. Importa tus formularios de Google. Plan Free con respuestas ilimitadas.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up?locale=es'
const IMPORT_PATH = '/forms/create/import/google-forms'
const importUrl = `https://app.formester.com${IMPORT_PATH}`
// New visitors sign up first; `next` then opens the importer. The plain import URL sends them to sign-in instead.
const importSignUpUrl = `${signUpUrl}&next=${IMPORT_PATH}`

const heroTitle = [
  { id: 1, text: 'La alternativa gratis a Google Forms con ', highlight: false },
  { id: 2, text: 'pagos, firmas y aprobaciones', highlight: true },
]
const heroDescription =
  'Cobra pagos y recibe firmas en el formulario, y envía cada respuesta a alguien para que la apruebe. Puedes importar los Google Forms que ya tienes.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { id: 2, link: importSignUpUrl, text: 'Importa tus Google Forms', type: 'Secondary' },
]
// Drawn to match how each product renders a published form, so the colors, radii and fonts below are theirs.
const heroMockupHtml = `
<div class='gfa-hero' role='img' aria-label='El mismo formulario de registro a un taller en Google Forms y en Formester. La versión de Formester también recibe una firma y un pago de US$40.'>
  <div class='gfa-hero__col gfa-hero__col--google'>
    <span class='gfa-hero__tag'>Google Forms</span>
    <div class='gfa-g'>
      <div class='gfa-g__card gfa-g__card--head'>
        <p class='gfa-g__title'>Registro al taller</p>
        <p class='gfa-g__note'>* Indica que la pregunta es obligatoria</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Nombre completo <i>*</i></p>
        <p class='gfa-g__line'>Tu respuesta</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>¿Qué sesión? <i>*</i></p>
        <p class='gfa-g__radio'>Sábado por la mañana</p>
        <p class='gfa-g__radio'>Domingo por la mañana</p>
      </div>
      <div class='gfa-g__foot'><span class='gfa-g__submit'>Enviar</span><span class='gfa-g__clear'>Borrar formulario</span></div>
    </div>
  </div>
  <div class='gfa-hero__col gfa-hero__col--formester'>
    <span class='gfa-hero__tag gfa-hero__tag--us'>Formester</span>
    <div class='gfa-f'>
      <p class='gfa-f__title'>Registro al taller</p>
      <p class='gfa-f__label'>Nombre completo <i>*</i></p>
      <p class='gfa-f__input'>Maya Torres</p>
      <p class='gfa-f__label'>¿Qué sesión? <i>*</i></p>
      <p class='gfa-f__radio gfa-f__radio--on'>Sábado por la mañana</p>
      <p class='gfa-f__radio'>Domingo por la mañana</p>
      <p class='gfa-f__label'>Firma <i>*</i></p>
      <p class='gfa-f__sign'></p>
      <p class='gfa-f__label'>Costo del taller</p>
      <div class='gfa-f__pay'><p class='gfa-f__input'>USD</p><p class='gfa-f__input'>40</p></div>
      <span class='gfa-f__submit'>Pagar y registrarme</span>
    </div>
  </div>
</div>`

const badgesTitle = [{ id: 1, text: 'Calificado por usuarios de Formester', highlight: false }]

const whyTitle = [
  { text: '¿Por qué buscar una ', highlight: false },
  { text: 'alternativa a Google Forms?', highlight: true },
]
const whyDescription =
  'Google Forms funciona bien para formularios simples e internos. Estos límites aparecen cuando clientes, postulantes o padres de familia llenan tu formulario.'
const whyCards = [
  {
    title: 'Las cargas de archivos piden iniciar sesión en Google',
    body: 'Si agregas una pregunta de carga de archivos a un formulario de Google, las personas tienen que iniciar sesión en una cuenta de Google para responder. Cualquiera puede abrir un formulario público de Formester y adjuntar archivos sin cuenta.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formularios con carga de archivos',
  },
  {
    title: 'No puede cobrar un pago',
    body: 'Para pedidos y eventos de pago necesitas un complemento o un enlace de pago aparte. Formester tiene campos de Stripe, PayPal y Authorize.net en el plan Free.',
    link: lp('/features/online-payments/'),
    linkText: 'Pagos en línea',
  },
  {
    title: 'No hay una pregunta de firma',
    body: 'Las personas solo pueden escribir su nombre o subir un archivo firmado. Formester tiene un campo de firma en el plan Free, así que firman con el mouse o con el dedo.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Firmas electrónicas',
  },
  {
    title: 'Su lógica solo salta entre secciones',
    body: 'Google Forms puede enviar a las personas a otra sección según una respuesta. Formester tiene lógica condicional avanzada: combina varias respuestas para mostrar preguntas, hacerlas obligatorias, saltar páginas o cambiar un total. Empieza en el plan Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Lógica condicional',
  },
  {
    title: 'No hay un paso de aprobación',
    body: 'Google Forms puede avisarte por correo de una respuesta nueva, y el resto queda en tus manos. Formester puede enviarla por correo a quien debe aprobarla y mandar un seguimiento distinto según cada decisión.',
    link: lp('/features/workflows/'),
    linkText: 'Flujos de trabajo',
  },
  {
    title: 'Puedes diseñar poco',
    body: 'Google Forms te deja cambiar los colores, las fuentes y la imagen del encabezado. Formester además te da temas listos, tu logotipo, diseños de página y control sobre los espacios, los bordes y los botones. Business suma CSS personalizado y tu propio dominio.',
    link: lp('/features/branding-kit/'),
    linkText: 'Kit de marca',
  },
]

const pickTitle = [
  { text: '¿Google Forms o ', highlight: false },
  { text: 'Formester?', highlight: true },
]
const pickCards = [
  {
    title: 'Google Forms sigue siendo la mejor opción cuando',
    points: [
      'Tus formularios son internos y todos ya inician sesión en Google Workspace.',
      'Haces quizzes dentro de Google Classroom.',
      'Quieres las respuestas en una hoja de Google sin configurar nada y sin otra cuenta.',
    ],
  },
  {
    title: 'Formester es la mejor opción cuando',
    us: true,
    points: [
      'Personas ajenas a tu organización llenan tus formularios, suben archivos o pagan.',
      'Las preguntas deben cambiar según las respuestas anteriores.',
      'Cada respuesta debe enviar un correo, iniciar una aprobación o crear un PDF.',
      'Quieres más control sobre el diseño que unos colores, fuentes y una imagen de encabezado.',
    ],
  },
]

// Formester plan facts: constants/plan.js and formester.com/pricing (December 2026).
// Google Forms facts: Google's Docs Editors Help pages (December 2026); cells saying Google Forms has no
// built-in signature question, approval step or custom domain come from the product's question types and links.
// See Drive formester-marketing/google-forms-alternative/capability-audit.md.
const compareTitle = [
  { text: 'Formester vs ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const compareGroups = [
  {
    title: 'Donde Formester hace más',
    rows: [
      {
        label: 'Pagos',
        us: 'Campos de Stripe, PayPal y Authorize.net, Free',
        google: 'Solo con complementos de terceros',
      },
      { label: 'Firmas', us: 'Campo de firma, Free', google: 'No tiene pregunta de firma' },
      {
        label: 'Aprobaciones',
        us: 'En todos los planes. Free incluye 100 ejecuciones de flujos de trabajo al mes',
        google: 'No tiene paso de aprobación',
      },
      {
        label: 'Carga de archivos',
        us: 'Sin iniciar sesión en los formularios públicos',
        google: 'Todo el formulario pide iniciar sesión en Google',
      },
      {
        label: 'Lógica condicional',
        us: 'Mostrar u ocultar preguntas, Free. Hacerlas obligatorias, saltar páginas y cambiar totales: Personal, US$12/mes',
        google: 'Ir a una sección según una respuesta',
      },
      { label: 'Cálculos', us: 'Campo de cálculo, Free', google: 'No disponible' },
      {
        label: 'Diseño del formulario',
        us: 'Temas, logotipo, diseños de página, fuentes, colores, espacios y bordes',
        google: 'Colores, fuentes y una imagen de encabezado',
      },
      {
        label: 'Verificar el correo de quien responde',
        us: 'Un código enviado a cualquier bandeja de entrada. Personal, US$12/mes',
        google: 'Requiere iniciar sesión en Google',
      },
      {
        label: 'PDF de cada respuesta',
        us: 'Automático, con tu diseño. Business, US$45/mes',
        google: 'Lo imprimes tú',
      },
      { label: 'Dominio propio', us: 'Business, US$45/mes', google: 'Solo enlaces de Google' },
    ],
  },
  {
    title: 'Más o menos igual',
    rows: [
      { label: 'Precio para empezar', us: 'US$0', google: 'US$0 para uso personal' },
      {
        label: 'Quizzes',
        us: 'Puntuación automática y comentarios al instante, Free',
        google: 'Claves de respuestas, puntos y comentarios',
      },
      {
        label: 'Cerrar en una fecha o al llegar a cierto número de respuestas',
        us: 'Incluido',
        google: 'Incluido',
      },
    ],
  },
  {
    title: 'Donde Google Forms da más gratis',
    rows: [
      {
        label: 'Almacenamiento de archivos',
        us: '100 MB en total en Free',
        google: '1 GB por formulario de forma predeterminada, en tu Google Drive',
      },
      {
        label: 'Guardar una respuesta a medias',
        us: 'Business, US$45/mes',
        google: 'Se guarda por 30 días al iniciar sesión',
      },
      {
        label: 'Enviar por correo a las personas una copia de sus respuestas',
        us: 'Personal, US$12/mes',
        google: 'Incluido',
      },
      { label: 'Editar un formulario con tu equipo', us: 'Business, US$45/mes', google: 'Incluido' },
      {
        label: 'Google Sheets',
        us: '1 hoja conectada en Free, ilimitadas en Personal',
        google: 'Integrado',
      },
    ],
  },
]
const switchTitle = [
  { text: 'Cómo cambiar de ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const afterTitle = [
  { text: 'Qué pasa ', highlight: false },
  { text: 'después de que alguien envía', highlight: true },
]

const fieldsTitle = [
  { text: 'Campos que no encontrarás ', highlight: false },
  { text: 'en Google Forms', highlight: true },
]
// Field list and limits: formester-app app/javascript/components/builder/form-initials.json.
const fieldCards = [
  {
    tag: 'Plan Free',
    title: 'Repetidor',
    body: 'Las personas agregan otra fila por cada hijo, invitado o trabajo anterior, así no tienes que adivinar cuántas permitir.',
  },
  {
    tag: 'Plan Free',
    title: 'Matriz con columnas mixtas',
    body: 'Las cuadrículas de Google Forms permiten una o más marcas por fila. Aquí cada columna también puede ser texto, un número o una lista desplegable.',
  },
  {
    tag: 'Plan Free',
    title: 'ID único automático',
    body: 'Da a cada respuesta su propio número, con el prefijo que elijas, para facturas, tickets o solicitudes.',
    link: lp('/features/auto-unique-id/'),
    linkText: 'Ver el ID único automático',
  },
  {
    tag: 'Plan Free',
    title: 'Cálculo',
    body: 'Suma precios, puntajes o cantidades mientras las personas llenan el formulario.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Ver los cálculos',
  },
  {
    tag: 'Plan Free',
    title: 'Catálogo de productos',
    body: 'Muestra productos con precios, opciones y cantidades, y recibe el pedido en un solo formulario.',
    link: lp('/features/product-order-form/'),
    linkText: 'Ver los formularios de pedido',
  },
  {
    tag: 'Plan Business',
    title: 'Agenda de citas',
    body: 'Deja que las personas elijan un horario libre y lo reserven en el formulario.',
    link: lp('/features/appointment-scheduler/'),
    linkText: 'Ver la agenda de citas',
  },
  {
    tag: 'Plan Free',
    title: 'Ordenar por preferencia',
    body: 'Las personas arrastran las opciones para ordenarlas, y así sabes qué es lo más importante para ellas.',
  },
  {
    tag: 'Plan Free',
    title: 'Ubicación',
    body: 'Registra dónde está alguien con el GPS de su celular, para visitas, inspecciones y entregas.',
  },
  {
    tag: 'Plan Free',
    title: 'Revisión de respuestas',
    body: 'Muestra a las personas todas sus respuestas antes de enviar, para que corrijan los errores primero.',
  },
]

const testimonialsHeading = [
  { text: 'Lo que dicen nuestros usuarios ', highlight: false },
  { text: 'sobre Formester', highlight: true },
]
// Verbatim excerpts. Trustpilot (trustpilot.com/review/formester.com) read 11 Dec 2026, G2 (g2.com/products/formester/reviews) read 13 Oct 2026.
const testimonials = [
  {
    id: 1,
    name: 'Ye Qi Lai',
    position: 'Singapore (Trustpilot review)',
    comment:
      'Formester tiene todo lo que quiero en un creador de formularios. … Sin duda, Formester es una alternativa viable a Google Forms.',
  },
  {
    id: 2,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'El plan gratuito es el mejor de todas las opciones que comparé. La IA también ayuda mucho.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'La página de resultados de envíos está bien organizada, como una tabla de entradas … las opciones de PDF y correo son sólidas y fáciles de usar.',
  },
  {
    id: 4,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Su soporte es excelente. Responden rápido a cualquier consulta y también ayudan con dudas técnicas y con la solución de problemas.',
  },
]

const faqTitle = 'Preguntas frecuentes'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: '¿Hay una opción mejor que Google Forms?',
    body: 'Depende del trabajo. Para formularios internos rápidos y quizzes en Google Classroom, Google Forms funciona bien y no cuesta nada. Si necesitas pagos, cargas de archivos sin iniciar sesión en Google, lógica condicional avanzada, o una aprobación o un PDF después de cada respuesta, Formester es la mejor opción, y su plan Free ya incluye pagos y cargas de archivos.',
  },
  {
    id: 2,
    header: '¿Hay una alternativa gratis a Google Forms con respuestas ilimitadas?',
    body: 'Sí. El plan Free de Formester incluye formularios y respuestas ilimitados, además de pagos con Stripe, PayPal y Authorize.net, cargas de archivos, puntuación automática de quizzes y análisis de abandono. Los formularios gratuitos muestran una pequeña insignia de Made with Formester, que puedes quitar en el plan Personal por US$12/mes con facturación anual (US$13 al mes).',
  },
  {
    id: 3,
    header: '¿Puedo importar mis Google Forms a Formester?',
    body: 'Sí, en todos los planes. Haz clic en Crear nuevo, luego en Importar formulario, elige Google Forms, conecta tu cuenta de Google y selecciona los formularios en el selector de archivos de Google. Formester reconstruye las preguntas, las secciones, los saltos entre secciones, las imágenes, los videos de YouTube y la puntuación de quizzes para las preguntas de opción. Los saltos entre secciones son lógica condicional avanzada, así que empiezan a funcionar cuando estás en el plan Personal. Tus respuestas existentes se quedan en Google Forms y en Google Sheets.',
  },
  {
    id: 4,
    header: '¿Las personas necesitan una cuenta de Google para llenar un formulario de Formester?',
    body: 'No. Cualquiera que tenga el enlace de un formulario público puede responder todas las preguntas, incluidas las cargas de archivos, sin iniciar sesión. En Google Forms, las preguntas de carga de archivos, el límite de 1 respuesta y la recopilación de correos verificados piden a las personas iniciar sesión en Google. Si necesitas confirmar quién responde, la verificación de correo de Formester envía un código a la bandeja de entrada de la persona en el plan Personal.',
  },
  {
    id: 5,
    header: '¿Puedo seguir enviando las respuestas a Google Sheets?',
    body: 'Sí. Conecta una hoja de Google y las respuestas nuevas se agregan a medida que llegan. El plan Free incluye una hoja conectada, y Personal y Business quitan ese límite.',
  },
  {
    id: 6,
    header: '¿Formester es seguro y dónde se guardan mis datos?',
    body: 'Formester está alojado en AWS, cifra los datos en tránsito con TLS y los guarda en Estados Unidos. Cumple con el RGPD. Todos los planes incluyen protección contra spam con reCAPTCHA y Cloudflare Turnstile, y los planes de pago suman filtrado de spam con IA.',
  },
]

const ctaValue = {
  description: 'Empieza gratis con formularios y respuestas ilimitados, y trae tus Google Forms contigo.',
  title: [{ id: 1, text: '¿Listo para dejar atrás Google Forms?', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Empezar, es gratis', type: 'Primary' }],
}

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternativa a Google Forms',
        'alternativas a Google Forms',
        'alternativa gratis a Google Forms',
        'mejor que Google Forms',
        'Formularios de Google',
        'limitaciones de Google Forms',
      ],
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
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'es',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-12-11',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
          { '@type': 'ListItem', position: 2, name: 'Comparaciones (en inglés)', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Alternativa a Google Forms', item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map((faq) => ({
          '@type': 'Question',
          name: faq.header,
          acceptedAnswer: { '@type': 'Answer', text: faq.body },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/google-forms-alternative.css"></style>

<style src="../assets/css/pages/google-forms-alternative.global.css"></style>
