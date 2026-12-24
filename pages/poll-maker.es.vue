<template>
  <div class="pm-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Crear mi votación"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos de todo el mundo confían en nosotros`"
      showTrustBadges
      class="page-component-item"
    />

    <section id="ready-polls" class="pm-ready page-component-item">
      <div class="pm-ready__inner">
        <SectionHeader eyebrow="Votaciones listas" :title="readyTitle" :description="readyDescription" />
        <ul class="pm-ready__list">
          <li v-for="poll in readyPolls" :key="poll.question" class="pm-ready__item">
            <span class="pm-ready__use">{{ poll.use }}</span>
            <h3 class="pm-ready__question">{{ poll.question }}</h3>
            <p class="pm-ready__answers">{{ poll.answers.join(' · ') }}</p>
            <FButton
              variant="secondary"
              size="sm"
              :aria-label="`Usar esta votación: ${poll.question}`"
              @click="hero.fillPrompt(readyPrompt(poll))"
            >
              Usar esta votación
            </FButton>
          </li>
        </ul>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo crear una votación online"
      description="Describe tu votación en el cuadro de arriba, o empieza con un formulario en blanco y agrega la pregunta tú mismo. En ambos casos puedes editar cada palabra antes de que alguien vote."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="poll-types"
      eyebrow="Tipos de votación"
      description="Crea una votación rápida entre amigos o una pregunta que envías a todos tus clientes."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="typesTitle"
      :cards="typeCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="picture-polls"
      eyebrow="Votaciones con imágenes"
      :title="pictureTitle"
      :rows="pictureRows"
      class="page-component-item"
    />

    <section id="anonymous-polls" class="pm-anon page-component-item">
      <div class="pm-anon__inner">
        <SectionHeader eyebrow="Votaciones anónimas" :title="anonTitle" :description="anonDescription" />
        <table class="pm-anon__table">
          <thead>
            <tr>
              <th scope="col">Se guarda con cada voto</th>
              <th scope="col">Votación normal</th>
              <th scope="col">Votación anónima</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in anonRows" :key="row.what">
              <th scope="row">{{ row.what }}</th>
              <td>{{ row.normal }}</td>
              <td>{{ row.anonymous }}</td>
            </tr>
          </tbody>
        </table>
        <p class="pm-anon__note">
          Las respuestas siempre se guardan tal como las escriben. En una votación anónima, no incluyas preguntas que
          pidan el nombre o el correo.
        </p>

        <h3 class="pm-fair__title">Cómo evitar que alguien vote dos veces</h3>
        <p class="pm-fair__text">
          Abre <strong>Settings</strong>, luego <strong>Access and scheduling</strong>, y activa
          <strong>Prevent duplicate submissions</strong>. Después elige qué revisar:
        </p>
        <ul class="pm-fair__text pm-fair__list">
          <li>
            <strong>IP Address:</strong> un voto por conexión a internet. Las personas en el mismo Wi-Fi de una oficina
            o escuela suelen compartir la misma dirección, así que solo podrá votar la primera.
          </li>
          <li>
            <strong>Una pregunta de correo:</strong> un voto por dirección de correo. Verás quién votó, así que avísales
            antes de que respondan.
          </li>
        </ul>
        <p class="pm-fair__text">
          La revisión por IP necesita la dirección que el modo anónimo oculta, así que las dos opciones no funcionan
          juntas. Elige la que más importe en tu votación.
        </p>
      </div>
    </section>

    <section id="share" class="pm-share page-component-item">
      <div class="pm-share__inner">
        <SectionHeader eyebrow="Comparte tu votación" :title="shareTitle" :description="shareDescription" />
        <div class="pm-share__grid">
          <ul class="pm-share__list">
            <li v-for="way in shareWays" :key="way.title" class="pm-share__item">
              <span class="pm-share__icon"><LucideIcon :name="way.icon" :size="20" /></span>
              <div>
                <h3 class="pm-share__title">{{ way.title }}</h3>
                <p class="pm-share__text">
                  {{ way.body }}
                  <NuxtLink v-if="way.link" :to="way.link">{{ way.linkText }}</NuxtLink>
                </p>
              </div>
            </li>
          </ul>
          <div class="pm-share__mock" aria-hidden="true">
            <div class="pm-share__bar"><span></span><span></span><span></span></div>
            <div class="pm-share__page">
              <i style="width: 46%"></i>
              <i style="width: 92%"></i>
              <i style="width: 84%"></i>
              <i style="width: 58%"></i>
              <div class="pm-share__poll" v-html="shareMock"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="results"
      eyebrow="Resultados de la votación"
      background="var(--gray-25, #fcfcfd)"
      :title="resultsTitle"
      :rows="resultsRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="google-forms"
      eyebrow="Formester o Google Forms"
      colThem="Google Forms"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="pm-more">
      ¿Te quedas con Google? Lee
      <NuxtLink :to="lp('/blog/how-to-make-a-poll-on-google-forms/')"
        >cómo hacer una votación en Google Forms (en inglés)</NuxtLink
      >. Para comparar más herramientas, mira nuestra lista de las
      <NuxtLink :to="lp('/blog/best-poll-maker/')">mejores herramientas para crear votaciones (en inglés)</NuxtLink>.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para empezar"
      heading="Haz tu pregunta y empieza a recibir votos"
      description="Crea tu votación gratis, comparte un enlace y mira los votos en un solo lugar."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/votacion-online/'
const META_TITLE = 'Votación online gratis: crea la tuya en minutos | Formester'
const META_DESCRIPTION =
  'Crea una votación online gratis. Descríbela y la IA escribe la pregunta y las respuestas. Comparte un enlace o un QR. Se vota sin cuenta.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

// Hero: the live AI form generator. A poll is a form with one choice question.
const heroTitle = [
  { text: 'Crea gratis una ', highlight: false, color: '#000000', bold: false },
  { text: 'votación online', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Describe tu votación y la IA escribe la pregunta y las respuestas. Compártela con un enlace o un código QR. Se puede votar desde cualquier dispositivo y sin cuenta.'
const heroPlaceholder =
  'Describe tu votación. Ejemplo: ¿A dónde debería ir a comer el equipo el viernes? Pizza, sushi, tacos o ensalada.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Comida del equipo',
    text: 'Crea una votación de una sola pregunta sobre a dónde debería ir a comer el equipo el viernes, con cuatro respuestas: pizza, sushi, tacos y ensalada.',
  },
  {
    id: 2,
    label: 'Próxima función',
    text: 'Crea una votación para que los clientes elijan cuál de cinco funciones debemos desarrollar primero. Permite elegir hasta dos y agrega una pregunta opcional sobre el motivo.',
  },
  {
    id: 3,
    label: 'Repaso de clase',
    text: 'Crea una votación para clase que pregunte qué tan bien entendieron los estudiantes la lección de hoy, con cuatro respuestas desde todavía no hasta muy bien, y un cuadro opcional para dudas.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plan Free' },
  { id: 2, text: 'Sin tarjeta de crédito' },
  { id: 3, text: 'Se vota sin cuenta' },
]

// Ready polls: a click puts the poll in the box at the top. Nothing is generated until the visitor presses the button.
const readyTitle = plain('Empieza con una votación lista')
const readyDescription =
  'Elige una y aparecerá en el cuadro de arriba. Cambia la pregunta o las respuestas y luego créala.'
const readyPolls = [
  {
    use: 'Equipo',
    question: '¿Qué hacemos en nuestra próxima salida de equipo?',
    answers: ['Boliche', 'Sala de escape', 'Picnic', 'Clase de cocina'],
  },
  {
    use: 'Trabajo',
    question: '¿Qué días quieres trabajar en la oficina?',
    answers: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    several: true,
  },
  {
    use: 'Clientes',
    question: '¿Cómo nos conociste?',
    answers: ['Buscador', 'Redes sociales', 'Un amigo', 'Un evento'],
  },
  {
    use: 'Producto',
    question: '¿Qué te impide usar más nuestra app?',
    answers: ['Precio', 'Faltan funciones', 'Es difícil de usar', 'Falta de tiempo'],
  },
  {
    use: 'Clase',
    question: '¿Qué tema repasamos antes del examen?',
    answers: ['Fracciones', 'Decimales', 'Porcentajes', 'Problemas con enunciado'],
    several: true,
  },
  {
    use: 'Eventos',
    question: '¿Qué te pareció la duración del evento de hoy?',
    answers: ['Muy corto', 'Adecuada', 'Muy largo'],
  },
  {
    use: 'Comunidad',
    question: '¿Qué debería pagar primero el fondo vecinal?',
    answers: ['Zona de juegos', 'Alumbrado', 'Huerto comunitario', 'Estacionamiento para bicicletas'],
  },
  {
    use: 'Amigos',
    question: '¿Qué hacemos el sábado por la noche?',
    answers: ['Juegos de mesa', 'Cenar fuera', 'Karaoke', 'Quedarnos en casa'],
  },
]
const readyPrompt = ({ question, answers, several }) =>
  `Crea una votación de una sola pregunta. Pregunta: ${question} Respuestas: ${answers.join(', ')}. ${
    several ? 'Permite elegir más de una respuesta.' : 'Permite elegir una sola respuesta.'
  }`

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='pm-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear una votación gratis', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Escribe la pregunta',
    description:
      'Pregunta una sola cosa y usa respuestas cortas. La IA de arriba escribe las dos cosas por ti. En un formulario en blanco, agrega un campo “Single Choice” y escríbelas.',
    rawHtml: shot(
      '90a9656ce9b8e681_poll_maker_step_1_question',
      930,
      690,
      'Una pregunta de votación en el editor de Formester sobre a dónde ir a comer el viernes, con las respuestas pizza, sushi, tacos y ensalada',
    ),
  },
  {
    id: 2,
    title: 'Elige cómo se vota',
    description:
      'Permite elegir una respuesta o varias. Puedes limitar cuántas se eligen y mezclar el orden para que la primera respuesta no reciba votos de más.',
    rawHtml: shot(
      '19e34bd30451935f_poll_maker_step_2_options',
      790,
      625,
      'Ajustes de opción múltiple en Formester, con el orden aleatorio activado y un límite de 2 respuestas',
    ),
  },
  {
    id: 3,
    title: 'Decide cuándo termina la votación',
    description:
      'Define una fecha de cierre o cierra la votación al llegar a cierto número de votos. Aquí también bloqueas los votos repetidos.',
    rawHtml: shot(
      '0369bdebe8d8ab79_poll_maker_step_3_settings',
      650,
      720,
      'Ajustes de acceso en Formester: fecha de apertura, fecha de cierre, límite de envíos y el bloqueo de envíos duplicados activado',
    ),
  },
  {
    id: 4,
    title: 'Publica y comparte la votación',
    description:
      'Necesitas una cuenta gratis para publicar, así tus votos quedan guardados. Luego abre la pestaña “Share” para copiar el enlace o crear un código QR.',
    rawHtml: shot(
      '69cf7638ebceeb23_poll_maker_step_4_share',
      1040,
      735,
      'La pestaña para compartir en Formester, con el enlace de la votación, un botón para generar el código QR e iconos de redes sociales',
    ),
  },
]

// Small drawings of a poll, in the app's own field style.
const option = (label, picked, square) =>
  `<div style='display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid ${picked ? '#6434d0' : '#eaecf0'};border-radius:8px;background:${picked ? '#f0ebfa' : '#fff'};font-size:12px;color:#101828;'><span style='flex:none;width:13px;height:13px;border-radius:${square ? '4px' : '50%'};box-sizing:border-box;border:${picked ? '4px solid #6434d0' : '1px solid #d0d5dd'};background:#fff;'></span>${label}</div>`
const pollMock = (question, answers, picked, square = false) =>
  `<div style='display:grid;gap:6px;text-align:left;'><div style='font-size:12.5px;font-weight:600;color:#101828;'>${question}</div>${answers.map((a, i) => option(a, picked.includes(i), square)).join('')}</div>`

const typesTitle = plain('Crea una votación para cualquier decisión')
const typeCards = [
  {
    title: 'Elegir una respuesta',
    body: 'Cada persona elige una opción y gana la respuesta con más votos.',
    mockHtml: pollMock('¿Qué día te queda bien para el picnic?', ['Sábado', 'Domingo', 'Cualquiera'], [1]),
  },
  {
    title: 'Elegir varias respuestas',
    body: 'Permite elegir más de una y define el máximo. Funciona bien con listas largas.',
    mockHtml: pollMock(
      'Elige hasta dos funciones',
      ['Modo oscuro', 'App móvil', 'Sincronizar calendario'],
      [0, 2],
      true,
    ),
  },
  {
    title: 'Votaciones en clase',
    body: 'Comprueba si los estudiantes siguieron la lección. Abren el enlace en el celular o la computadora y responden sin registrarse.',
    mockHtml: pollMock('¿Qué tan bien entendiste la lección de hoy?', ['Todavía no', 'En gran parte', 'Muy bien'], [1]),
  },
  {
    title: 'Votaciones en eventos',
    body: 'Pon el código QR de la votación en una diapositiva o un cartel. La gente lo escanea con la cámara del celular y vota.',
    mockHtml: pollMock('¿Qué tema vemos después?', ['Precios', 'Contratación', 'Marketing'], [2]),
    link: lp('/features/qr-code-generator/'),
    linkText: 'Códigos QR para formularios',
  },
  {
    title: 'Votaciones de equipo',
    body: 'Toma una decisión sin otra reunión. Envía el enlace por chat y cierra la votación en una fecha fija.',
    mockHtml: pollMock('¿Pasamos la reunión semanal al martes?', ['Sí', 'No', 'Me da igual'], [0]),
    link: lp('/features/form-limiter/'),
    linkText: 'Definir una fecha de cierre',
  },
  {
    title: 'Votaciones con otra pregunta',
    body: 'Un voto te dice qué eligió la gente. Agrega debajo una pregunta de texto para saber por qué.',
    mockHtml: `${pollMock('¿Volverías a venir?', ['Sí', 'No'], [0])}<div style='margin-top:8px;padding:9px 10px;border:1px solid #eaecf0;border-radius:8px;background:#fff;font-size:12px;color:#697586;text-align:left;'>¿Qué te gustó más?</div>`,
    link: lp('/ai-survey-generator/'),
    linkText: '¿Necesitas una encuesta completa?',
  },
]

const pictureTitle = plain('Crea una votación con imágenes')
const pictureRows = [
  {
    title: 'Deja que voten por lo que ven',
    body: 'Algunas opciones son difíciles de describir con palabras, como dos logos o tres diseños de pastel. Usa un campo “Picture Choice” y agrega una imagen a cada respuesta.',
    bullets: [
      { text: 'Compara logos, fotos de productos, atuendos o distribuciones de una sala.' },
      { text: 'Agrega un texto corto debajo de cada imagen.' },
      { text: 'Permite elegir una imagen o varias.' },
    ],
    mediaHtml: shot(
      '43796169bcd5604c_poll_maker_picture_poll',
      1420,
      660,
      'Una votación con imágenes hecha en Formester que pregunta cuál de tres logos de café usar, con el logo de la hoja de roble elegido',
    ),
  },
]

// Checked in the app: anonymous mode saves N/A for the IP address, browser and referrer.
const anonTitle = plain('Haz una votación anónima')
const anonDescription =
  'Úsala cuando la gente no quiera opinar si su voto se puede rastrear. Activa “Anonymous submission” en los ajustes de “General” y Formester deja de guardar los datos que apuntan a quien vota.'
const anonRows = [
  { what: 'Dirección IP', normal: 'Sí', anonymous: 'No' },
  { what: 'Navegador y dispositivo', normal: 'Sí', anonymous: 'No' },
  { what: 'Página de la que llegó', normal: 'Sí', anonymous: 'No' },
  { what: 'Hora del voto', normal: 'Sí', anonymous: 'Sí' },
  { what: 'Sus respuestas', normal: 'Sí', anonymous: 'Sí' },
]

const shareTitle = plain('Comparte tu votación donde ya está la gente')
const shareDescription =
  'Más personas votan cuando es fácil llegar a la votación. Después de publicarla, puedes usar cualquiera de estas opciones, o todas.'
const shareWays = [
  {
    icon: 'link',
    title: 'Envía el enlace',
    body: 'Cópialo en la pestaña “Share” y pégalo en un chat de grupo, un mensaje de texto o una invitación de calendario.',
  },
  {
    icon: 'qr-code',
    title: 'Imprime o muestra un código QR',
    body: 'Descárgalo y agrégalo a un cartel, una tarjeta de mesa o tu última diapositiva.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'Crear un código QR',
  },
  {
    icon: 'app-window',
    title: 'Agrégala a tu sitio web',
    body: 'Coloca la votación dentro de una página, o ábrela como ventana emergente o panel lateral.',
    link: lp('/features/embed-forms/'),
    linkText: 'Ver las opciones para insertar',
  },
  {
    icon: 'mail',
    title: 'Pon la pregunta en un correo',
    body: 'Pega el código en una herramienta de correo como Mailchimp. Quien lee hace clic en una respuesta y la votación se abre con esa opción ya elegida.',
    link: lp('/features/embed-form-in-email/'),
    linkText: 'Insertar un formulario en un correo (en inglés)',
  },
  {
    icon: 'share-2',
    title: 'Publícala en redes sociales',
    body: 'La pestaña “Share” tiene botones para Facebook, X y LinkedIn.',
  },
]
const shareMock = pollMock('¿Sobre qué tema escribimos después?', ['Recetas', 'Viajes', 'Proyectos para el hogar'], [1])

const resultsTitle = plain('Mira los resultados y elige quién más puede verlos')
const resultsRows = [
  {
    title: 'Tienes un gráfico para cada pregunta de opciones',
    body: 'Abre la pestaña “Summary” en los resultados de tu votación. El gráfico muestra el número de votos y el porcentaje de cada respuesta.',
    bullets: [
      { text: 'Filtra el resumen para ver solo un grupo de votos.' },
      { text: 'Descarga un gráfico como imagen o todo el resumen como PDF.' },
    ],
    mediaHtml: shot(
      '119815a9a9dd23c8_poll_maker_results_owner',
      1660,
      890,
      'Resultados de una votación en Formester: sushi 36%, tacos 31%, pizza 23% y ensalada 10% de 39 votos',
    ),
  },
  {
    title: 'Quienes votan también pueden ver los resultados',
    body: 'Esto está desactivado hasta que lo quieras. Activa “Show Results Button” en la página de agradecimiento y la gente podrá abrir los resultados después de votar.',
    bullets: [
      { text: 'El botón aparece cuando ya votaron 5 personas. Puedes cambiar ese número.' },
      { text: 'Déjalo desactivado cuando los primeros resultados puedan influir en los votos siguientes.' },
    ],
    mediaHtml: shot(
      'b1ee57be6893a6e7_poll_maker_results_voter',
      1360,
      1020,
      'La página de resultados que ve quien vota en Formester, con su propia respuesta, tacos, marcada con una barra más oscura',
    ),
  },
]

const compareTitle = plain('Formester y Google Forms para votaciones')
const compareDescription =
  'Google Forms funciona bien cuando todos los que votan ya tienen una cuenta de Google. La mayor diferencia es cómo cada herramienta evita los votos repetidos.'
const compareRows = [
  {
    feature: 'Limitar votos repetidos',
    us: 'Por dirección IP o por correo, sin iniciar sesión',
    them: 'Una respuesta por persona, y hay que iniciar sesión en Google para votar',
  },
  {
    feature: 'Imágenes como respuestas',
    us: 'Campo “Picture Choice”',
    them: 'Una imagen en cada opción',
  },
  {
    feature: 'Mostrar los resultados a quienes votan',
    us: 'Un botón después de votar, cuando ya votaron suficientes personas',
    them: 'Un enlace al resumen después de votar',
  },
  {
    feature: 'Aspecto',
    us: 'Tus propios colores, fuentes y logo',
    them: 'Imagen de encabezado, color del tema y fuentes',
  },
]

const testimonialsHeading = plain('Lo que dicen de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
  },
  {
    id: 2,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y varios eran difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y su facilidad de uso es impecable. ¡Lo recomiendo mucho!',
  },
  {
    id: 3,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace muy bien lo que tiene que hacer.',
  },
]

const faqTitle = plain('Preguntas sobre las votaciones online')
const faqList = [
  {
    id: 1,
    header: '¿Es gratis crear una votación online con Formester?',
    body: 'Sí. El plan Free de Formester incluye votaciones ilimitadas, respuestas ilimitadas y todos los tipos de pregunta. Las votaciones gratis muestran una pequeña insignia “Made with Formester”, que puedes quitar en un plan de pago.',
  },
  {
    id: 2,
    header: '¿Puedo crear una votación en Formester sin registrarme?',
    body: 'Puedes crear una votación en la página de votaciones de Formester y ver la vista previa sin cuenta. Para publicarla y recibir votos necesitas una cuenta gratis. No necesitas tarjeta de crédito.',
  },
  {
    id: 3,
    header: '¿Hace falta una cuenta de Formester para votar?',
    body: 'No. Cualquier persona con el enlace o el código QR puede votar en una votación de Formester desde el celular o la computadora, sin iniciar sesión ni instalar una app.',
  },
  {
    id: 4,
    header: '¿Puedo hacer un sondeo rápido e informal?',
    body: 'Sí. Un sondeo informal, o straw poll en inglés, es una votación rápida que muestra lo que piensa un grupo antes de la decisión real. Haz una pregunta, agrega algunas respuestas y comparte el enlace.',
  },
  {
    id: 5,
    header: '¿Puedo usar Formester para votar durante una charla en vivo?',
    body: 'Sí, Formester funciona bien si quieres que la gente vote con un enlace o un código QR y mirar los resultados después. Si quieres que los resultados aparezcan en tus diapositivas mientras votan, usa una herramienta de presentación como Slido o Mentimeter.',
  },
  {
    id: 6,
    header: '¿Puedo usar Formester para una elección oficial?',
    body: 'Formester sirve como herramienta de votación online para decisiones informales, como una votación de equipo o una consulta en un club. No comprueba quién es cada votante, así que usa un servicio especializado en elecciones para una votación legal u oficial.',
  },
  {
    id: 7,
    header: '¿Cómo crea la IA una votación?',
    body: 'Describes la votación en una frase y la IA crea un formulario con tu pregunta y tus respuestas. Puedes cambiar el texto, agregar o quitar respuestas y elegir tus propios colores antes de compartirla.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Crear una votación gratis', type: 'Primary', showArrow: true }]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester Poll Maker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Votación online', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
