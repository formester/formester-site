<template>
  <div class="cfg-page">
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Generar mi formulario de consentimiento"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals label="Organizaciones líderes confían en nosotros" class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo crear un formulario de consentimiento online"
      description="Empieza con un prompt, una plantilla o el formulario en papel que usas hoy. Puedes cambiar cada campo antes de compartirlo."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="what-it-captures"
      eyebrow="Qué se registra"
      :title="capturesTitle"
      description="Cada respuesta guarda juntas las respuestas y la firma de quien firma, con los datos que necesitas para demostrar quién aceptó y cuándo."
      :rows="capturesRows"
      class="page-component-item"
    />

    <CardGrid
      id="devices"
      eyebrow="Celulares y tabletas"
      description="Cada persona firma donde le conviene, en persona o antes de llegar. El formulario se abre en el navegador, así que no hay nada que instalar."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="devicesTitle"
      :cards="deviceCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="signed-pdf"
      eyebrow="Plan Business"
      :title="pdfTitle"
      :description="pdfDescription"
      :rows="pdfRows"
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Plantillas"
      description="Formester tiene más de 20 plantillas de formularios de consentimiento listas para usar. Todas las de abajo ya incluyen un campo de firma: abre una, ajusta el texto a tu caso y compártela. Las plantillas están en inglés."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cfg-templates page-component-item"
    />
    <div class="cfg-more">
      <NuxtLink :to="lp('/templates/categories/consent-forms/')" class="cfg-more__link">
        Ver más de 20 plantillas de formularios de consentimiento (en inglés) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="use-cases"
      eyebrow="Casos de uso"
      description="Equipos de marketing, eventos, escuelas, recursos humanos e investigación usan Formester para reemplazar los formularios de consentimiento en papel."
      columns="3"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <CardGrid
      id="security"
      eyebrow="Seguridad"
      description="Los formularios de consentimiento contienen datos personales, así que tus datos están cifrados y nunca se usan para entrenar IA."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="securityTitle"
      :cards="securityCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection id="faq" centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para empezar"
      heading="Crea tu formulario de consentimiento"
      :description="ctaDescription"
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { businessYearly } from '@/constants/plan.es'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/consentimiento-informado/'
const META_TITLE = 'Formulario de consentimiento informado online | Formester'
const META_DESCRIPTION =
  'Crea un consentimiento informado online en minutos con IA o una plantilla. Recoge firmas en cualquier dispositivo y guarda un PDF firmado de cada respuesta.'
const OG_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

// "US$45", from the shared plan constants.
const BUSINESS_PRICE = businessYearly.price

// Hero: the live AI generator (components/features/AiHero.vue), preset with consent prompts.
const heroTitle = [
  { text: 'Generador gratis de consentimiento informado online ', highlight: false, color: '#000000', bold: false },
  { text: 'con firma electrónica', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Describe el consentimiento que necesitas o sube tu formulario en papel. Formester crea un formulario de consentimiento informado online con campo de firma, listo para compartir con un enlace.'
const heroPlaceholder =
  'Describe tu formulario de consentimiento. Por ejemplo: una autorización de uso de imagen para una sesión de fotos de un lanzamiento, con nombre, correo, cómo podemos usar las imágenes, una casilla de consentimiento y una firma.'
const heroSuggestions = [
  {
    label: 'Autorización de imagen',
    text: 'Crea un formulario de autorización de uso de fotos y video para una sesión de marketing. Pide el nombre y el correo de la persona, cómo podemos usar sus imágenes, una casilla de consentimiento y una firma.',
  },
  {
    label: 'Exención de responsabilidad',
    text: 'Crea una exención de responsabilidad para una caminata de fin de semana con datos del participante, un contacto de emergencia, una casilla de aceptación de riesgos y una firma.',
  },
  {
    label: 'Consentimiento de los padres',
    text: 'Crea un formulario de consentimiento de los padres para una excursión escolar con el nombre del estudiante, el nombre y el teléfono del padre o la madre, casillas de permiso y la firma del padre o la madre.',
  },
  {
    label: 'Consentimiento de investigación',
    text: 'Crea un formulario de consentimiento para entrevistas de un estudio de investigación de usuarios que explique cómo se usan las grabaciones, con casillas para aceptar la grabación y las citas, y una firma.',
  },
]
const heroFooterItems = [
  { text: 'Gratis para crear y recoger firmas' },
  { text: 'PDF firmados en el plan Business' },
  { text: 'Pruébalo sin registrarte' },
]

// Section: how it works.
const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary' }]
const howSteps = [
  {
    title: 'Descríbelo o elige una plantilla',
    description:
      'Escribe qué abarca el consentimiento, sube tu formulario actual en papel o PDF, o parte de una plantilla de formulario de consentimiento. La IA lo convierte en un formulario editable en segundos.',
  },
  {
    title: 'Agrega los datos del consentimiento',
    description:
      'Escribe el texto del consentimiento y agrega una casilla de Términos y condiciones y un campo de Firma. Haz obligatorios los dos, para que nadie pueda enviar el formulario sin aceptar y firmar.',
  },
  {
    title: 'Compártelo y recoge las firmas',
    description:
      'Envía el enlace o inserta el formulario en tu sitio web. Cada persona lee, marca la casilla y firma con el dedo, el mouse o el trackpad, y cada respuesta se guarda en Resultados.',
  },
]

// Real product screenshots, reused from the form-to-PDF and auto-fill PDF work. Sizing lives in the page CSS below.
const shot = (file, width, height, alt) =>
  `<img src='${file}' width='${width}' height='${height}' alt='${alt}' loading='lazy' class='cfg-shot' />`

// Section: what a signed consent captures.
const capturesTitle = [
  { text: 'Qué ', highlight: false, color: '#475467', bold: false },
  { text: 'registra', highlight: true, color: '#475467', bold: false },
  { text: ' un formulario de consentimiento firmado', highlight: false, color: '#475467', bold: false },
]
const capturesRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
      1280,
      1440,
      'Creador de formularios de Formester con un campo de Firma obligatorio al final de un formulario de ejemplo',
    ),
    kicker: 'Campo de firma',
    title: 'Un registro por cada persona que firma',
    body: 'El campo de firma permite dibujar la firma en un celular, una tableta o una computadora. Se guarda junto con el resto de las respuestas, así que la firma y lo que se aceptó permanecen unidos.',
    bullets: [
      { text: 'Una firma dibujada, con un botón para borrarla y firmar de nuevo' },
      { text: 'Una casilla de consentimiento y campos obligatorios, para que nadie envíe un formulario incompleto' },
      { text: 'Nombre, fecha, datos del tutor o cualquier otra cosa que pidas' },
      { text: 'Carga de archivos para un documento de identidad o un documento de respaldo' },
      {
        text: 'Hora de envío, dirección IP y datos del navegador, salvo que actives los envíos anónimos',
      },
      { text: 'Historial de versiones cuando tu equipo edita una respuesta más adelante' },
    ],
    link: lp('/features/electronic-signature/'),
    linkText: 'Ver el campo de firma',
  },
]

// Section: phones and tablets.
const devicesTitle = [
  { text: 'Una app de formularios de consentimiento para ', highlight: false, color: '#475467', bold: false },
  { text: 'celulares y tabletas', highlight: true, color: '#475467', bold: false },
]
const deviceCards = [
  {
    tag: 'En persona',
    tagColor: 'violet',
    title: 'En una tableta en la recepción',
    body: 'Abre el formulario en una tableta en la recepción o en la mesa de registro. Cada persona lee los términos, marca la casilla y firma con el dedo antes de su cita o actividad.',
  },
  {
    tag: 'A distancia',
    tagColor: 'blue',
    title: 'En su propio celular',
    body: 'Envía el enlace del formulario por correo o mensaje de texto, o imprime un código QR que la gente escanee en la puerta. Cada persona lee y firma en su celular, y la respuesta llega a tus Resultados.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'Códigos QR para formularios',
  },
]

// Section: signed PDF. Business only.
const pdfTitle = [
  { text: 'Un PDF firmado de ', highlight: false, color: '#475467', bold: false },
  { text: 'cada consentimiento', highlight: true, color: '#475467', bold: false },
]
const pdfDescription = `Algunos consentimientos tienen que existir como documento. Con el plan Business, desde ${BUSINESS_PRICE} al mes con facturación anual, cada respuesta puede convertirse en un PDF con la firma dibujada en su lugar. Todos los precios están en dólares estadounidenses (USD).`
const pdfRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Un PDF de acuerdo en blanco junto al mismo PDF completado con una respuesta de formulario, con la firma dibujada en la línea de firma',
    ),
    kicker: 'Tu diseño o el nuestro',
    title: 'La firma aparece en el PDF',
    body: 'Usa un diseño listo que enumera todas las respuestas, o diseña tu propio documento en el Editor de PDF y coloca la firma, el texto del consentimiento y la hora de envío donde quieras.',
    link: lp('/features/document-generation/'),
    linkText: 'Diseña tu propio PDF de consentimiento',
  },
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
      1280,
      794,
      'Ajustes de PDF de Formester con la opción para que los participantes descarguen un PDF activada y el tipo de PDF predeterminado en PDF conectado',
    ),
    kicker: 'Entrega',
    title: 'Envíalo adonde tenga que llegar',
    body: 'Cada PDF firmado se crea cuando llega la respuesta. Tú eliges adónde va:',
    bullets: [
      { text: 'Una copia para quien firma, adjunta al correo de respuesta automática' },
      { text: 'Un archivo adjunto en el correo de notificación de tu equipo' },
      { text: 'Un botón de descarga en la página de agradecimiento' },
      { text: 'Un archivo en tu carpeta de Google Drive' },
      { text: 'Uno o varios PDF descargados desde Resultados' },
    ],
    link: lp('/features/form-to-pdf/'),
    linkText: 'Cómo funciona de formulario a PDF',
  },
]

// Section: consent templates (the templates themselves are in English).
const templatesTitle = [
  { text: 'Plantillas de ', highlight: false, color: '#475467', bold: false },
  { text: 'formularios de consentimiento', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Autorización de fotos y medios',
    body: 'Obtén permiso para usar las fotos y los videos de una persona en anuncios, publicaciones en redes e impresos.',
    link: lp('/templates/photo-release-form/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'Medios',
    tagColor: 'blue',
    title: 'Formulario de consentimiento de video',
    body: 'Recoge el consentimiento antes de filmar entrevistas, testimonios o grabaciones de eventos.',
    link: lp('/templates/video-consent-form/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'Escuelas',
    tagColor: 'green',
    title: 'Formulario de consentimiento para estudiantes',
    body: 'Los padres autorizan excursiones, actividades y fotos desde su celular.',
    link: lp('/templates/student-consent-form-template/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'Eventos',
    tagColor: 'amber',
    title: 'Exención de responsabilidad y autorización de imagen para eventos',
    body: 'Los asistentes aceptan los riesgos del evento y que los fotografíen, todo en un solo formulario.',
    link: lp('/templates/event-waiver-form/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'Fitness',
    tagColor: 'rose',
    title: 'Membresía de gimnasio y exención de responsabilidad',
    body: 'Los nuevos miembros firman la exención de responsabilidad al inscribirse.',
    link: lp('/templates/gym-waiver-form/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'RR. HH.',
    tagColor: 'violet',
    title: 'Autorización de verificación de antecedentes',
    body: 'Los candidatos dan su permiso para una verificación de antecedentes antes de que la solicites.',
    link: lp('/templates/background-check-authorization-form-22780/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'Investigación',
    tagColor: 'blue',
    title: 'Formulario de consentimiento para entrevistas',
    body: 'Los participantes aceptan una entrevista y la forma en que la vas a grabar y usar.',
    link: lp('/templates/interview-consent-form-13882/'),
    linkText: 'Usar plantilla',
  },
  {
    tag: 'General',
    tagColor: 'green',
    title: 'Formulario de consentimiento digital',
    body: 'Un formulario de consentimiento general que puedes adaptar a tu propio acuerdo.',
    link: lp('/templates/digital-consent-form-47461/'),
    linkText: 'Usar plantilla',
  },
]

// Section: use cases. Each card links to the category or feature that does that job.
const useCasesTitle = [
  { text: 'Formularios de consentimiento para ', highlight: false, color: '#475467', bold: false },
  { text: 'cada equipo', highlight: true, color: '#475467', bold: false },
]
const useCaseCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Equipos de marketing y medios',
    body: 'Recoge una autorización firmada de todas las personas de una sesión antes de que las fotos pasen a una campaña.',
    link: lp('/templates/categories/media-release/'),
    linkText: 'Plantillas de autorización de medios (en inglés)',
  },
  {
    tag: 'Eventos',
    tagColor: 'amber',
    title: 'Eventos, gimnasios y estudios',
    body: 'Haz que cada participante firme la exención de responsabilidad online antes de llegar, para que el registro sea rápido.',
    link: lp('/templates/categories/releases-waivers/'),
    linkText: 'Plantillas de exención de responsabilidad (en inglés)',
  },
  {
    tag: 'Escuelas',
    tagColor: 'green',
    title: 'Escuelas y programas juveniles',
    body: 'Envía a cada familia un enlace con el nombre del estudiante ya completado, para que los padres solo lean, marquen la casilla y firmen.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Rellenar campos del formulario automáticamente',
  },
  {
    tag: 'RR. HH.',
    tagColor: 'blue',
    title: 'Recursos humanos y reclutamiento',
    body: 'Los candidatos firman el consentimiento y suben un documento de identidad en el mismo formulario.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formularios con carga de archivos',
  },
  {
    tag: 'Investigación',
    tagColor: 'rose',
    title: 'Equipos de investigación y UX',
    body: 'Muestra las preguntas sobre grabación solo a quienes aceptan que los graben, con lógica condicional en el plan Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Lógica condicional',
  },
  {
    tag: 'Cualquier equipo',
    tagColor: 'violet',
    title: 'Clubes, organizaciones sin fines de lucro y pequeñas empresas',
    body: 'Explora todas las plantillas de formularios de consentimiento y adapta la más cercana a tu propio texto.',
    link: lp('/templates/categories/consent-forms/'),
    linkText: 'Todas las plantillas de consentimiento (en inglés)',
  },
]

// Section: security. Only claims the English page makes.
const securityTitle = [
  { text: 'Tus registros de consentimiento ', highlight: false, color: '#475467', bold: false },
  { text: 'se mantienen privados', highlight: true, color: '#475467', bold: false },
]
const securityCards = [
  {
    tag: 'Cifrado',
    tagColor: 'violet',
    title: 'Cifrado en tránsito y en reposo',
    body: 'Las respuestas viajan por HTTPS y se cifran donde se almacenan. Las copias de seguridad también están cifradas.',
    link: lp('/security/'),
    linkText: 'Resumen de seguridad',
  },
  {
    tag: 'Tus datos',
    tagColor: 'blue',
    title: 'Nunca se usan para entrenar IA',
    body: 'Formester no usa los datos de tus formularios para analítica, publicidad, marketing ni para entrenar productos.',
  },
  {
    tag: 'Privacidad',
    tagColor: 'green',
    title: 'Un DPA para el RGPD, el RGPD del Reino Unido y la CCPA',
    body: 'El acuerdo de procesamiento de datos de Formester cubre el RGPD, el RGPD del Reino Unido y la CCPA, para los equipos que necesitan uno archivado.',
    link: lp('/dpa/'),
    linkText: 'Leer el DPA',
  },
]

// Excerpts from public G2 reviews. Names, job titles and companies stay in English.
const testimonialsHeading = [
  { text: 'Lo que dicen los equipos ', highlight: false, color: '#475467', bold: false },
  { text: 'en G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'La página de resultados de los envíos está muy bien organizada, como una tabla de entradas … las opciones de PDF y de envío por correo son sólidas y fáciles de usar.',
  },
  {
    id: 2,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester es una solución única, lista para integrar y completa de formulario a correo, que ofrece todas las funciones que necesita mi sitio web.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Su soporte es de primera. Responden rápido a cualquier consulta y también ayudan con consultas técnicas y con la resolución de problemas.',
  },
]

// FAQ: plain text, reused verbatim in FAQPage JSON-LD.
const faqTitle = [
  { text: 'Preguntas sobre formularios de consentimiento', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: '¿Cómo creo un formulario de consentimiento online?',
    body: 'Describe el consentimiento que necesitas en el generador de la parte de arriba de esta página, sube tu formulario en papel o abre una plantilla de formulario de consentimiento. Después agrega el texto del consentimiento, una casilla de Términos y condiciones y un campo de Firma, y comparte el formulario como enlace o insértalo en tu sitio web.',
  },
  {
    id: 2,
    header: '¿Se pueden firmar electrónicamente los formularios de consentimiento?',
    body: 'Sí. Agrega un campo de Firma y cada persona dibuja su firma electrónica en la pantalla con el dedo, el mouse o el trackpad. Se guarda en la misma respuesta que sus respuestas y la casilla de consentimiento.',
  },
  {
    id: 3,
    header: '¿Un formulario de consentimiento online tiene validez legal?',
    body: 'En muchos casos, sí. Las firmas electrónicas suelen estar reconocidas por leyes como la ESIGN Act y la UETA de Estados Unidos y el reglamento eIDAS de la UE, que establecen que no se puede rechazar una firma solo por haberse hecho de forma electrónica. Formester registra la firma dibujada con la hora de envío, la dirección IP y los datos del navegador y del dispositivo, salvo que actives el envío anónimo. Algunos sectores y países tienen reglas adicionales para ciertos consentimientos, así que revisa los requisitos que se aplican al tuyo.',
  },
  {
    id: 4,
    header: '¿Puedo hacer mi propio formulario de consentimiento?',
    body: 'Sí. Tú escribes el texto y eliges los campos. Muchos equipos parten de una plantilla o del generador con IA para ahorrar tiempo y luego editan cada pregunta. Si el consentimiento implica un riesgo legal, pide a un abogado que revise el texto.',
  },
  {
    id: 5,
    header: '¿Qué es un formulario de consentimiento digital?',
    body: 'Un formulario de consentimiento digital o electrónico es el que las personas completan y firman online en lugar de en papel. La persona lee los términos, marca una casilla para aceptar y firma en la pantalla. Recibes sus respuestas, su firma y la hora de envío en un solo registro.',
  },
  {
    id: 6,
    header: '¿Qué es un formulario de consentimiento firmado y cómo guardo una copia en PDF?',
    body: `Un formulario de consentimiento firmado es el formulario completado con la firma de la persona, que muestra lo que aceptó. Con el plan Business (${BUSINESS_PRICE} al mes con facturación anual), Formester puede convertir cada respuesta en un PDF con la firma en su lugar. Puedes enviárselo por correo a quien firmó, adjuntarlo a la notificación de tu equipo, guardarlo en Google Drive o descargarlo desde Resultados.`,
  },
  {
    id: 7,
    header: '¿Hay una app gratis para formularios de consentimiento?',
    body: 'Sí. El plan gratuito de Formester te permite crear formularios de consentimiento, agregar un campo de firma y recoger respuestas ilimitadas. Los formularios se abren en el navegador en celulares, tabletas y computadoras, así que quienes firman no instalan nada. Los PDF firmados requieren el plan Business.',
  },
  {
    id: 8,
    header: '¿Qué debe incluir un formulario de consentimiento?',
    body: 'Un título claro, quién lo solicita y por qué, qué acepta la persona, los riesgos si los hay, cómo se usarán sus datos o imágenes, cómo retirar el consentimiento y un contacto. Termina con una casilla de consentimiento, el nombre de la persona, la fecha y su firma. Si es un menor, agrega el nombre del padre, la madre o el tutor y su parentesco.',
  },
  {
    id: 9,
    header: '¿Cómo obtengo el consentimiento de los padres online?',
    body: 'Envía a los padres un enlace a un formulario con los datos del niño, la actividad y un campo de firma para el padre, la madre o el tutor. Puedes rellenar de antemano el nombre del estudiante en el enlace para que los padres solo revisen y firmen. En el plan Personal, también puedes pedir a los padres que verifiquen su correo con un código de un solo uso antes de enviar el formulario.',
  },
]

const ctaDescription = `Créalo y recoge firmas en el plan gratuito. Agrega PDF firmados con el plan Business, desde ${BUSINESS_PRICE} al mes con facturación anual.`
const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: '#ai-form-builder', text: 'Probar el generador', type: 'White', showArrow: false },
]

// "$45" -> "45", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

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
    { property: 'og:image', content: OG_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: OG_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Generador de formularios de consentimiento de Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free',
        price: '0',
        priceCurrency: 'USD',
        description: 'Crea formularios de consentimiento y recoge firmas electrónicas con respuestas ilimitadas',
      },
      {
        '@type': 'Offer',
        name: 'Business',
        price: amount(englishPlans.businessYearly),
        priceCurrency: 'USD',
        description: 'Agrega PDF firmados de cada respuesta. Precio por mes, con facturación anual',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Generador de formularios de consentimiento', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/consent-form-generator.global.css"></style>

<style scoped src="../assets/css/pages/consent-form-generator.css"></style>
