<template>
  <div class="fpc">
    <!-- Hero: the tool is the hero -->
    <section class="fpc-hero page-component-item">
      <div class="fpc-hero__glow" aria-hidden="true"></div>
      <div class="fpc-hero__inner">
        <SectionHeader
          tag="h1"
          size="xl"
          eyebrow="Herramienta gratis · funciona en tu navegador"
          :title="[
            { text: 'PDF rellenable:' },
            { text: 'convierte cualquier PDF en rellenable, gratis', highlight: true },
          ]"
          description="Crea un PDF rellenable agregando campos de texto, casillas, listas desplegables y cuadros de firma a cualquier PDF, o arma un formulario PDF desde una página en blanco. Sin registro y sin marca de agua. Tu archivo nunca sale de esta pestaña."
          spacing="none"
        />

        <div class="fpc-hero__tool">
          <ClientOnly>
            <FillablePdfEditor @started="toolStarted = true" @closed="toolStarted = false" />
            <template #fallback>
              <div class="fpc-skeleton" aria-hidden="true">
                <div class="fpc-skeleton__drop"></div>
                <div class="fpc-skeleton__card"></div>
              </div>
            </template>
          </ClientOnly>
        </div>

        <div class="fpc-strip">
          <span class="fpc-strip__text"
            >¿Quieres que lo llenen en línea y recibir todas las respuestas en un solo lugar? Envía un enlace en lugar
            de un archivo.</span
          >
          <FButton variant="primary" size="sm" :href="stripHref" @click="stripClick"
            >Conviértelo en un formulario en línea</FButton
          >
        </div>

        <ul class="fpc-trust">
          <li>
            <Lock :size="20" /><span><strong>Privado.</strong> No se sube nada.</span>
          </li>
          <li>
            <CircleCheck :size="20" /><span><strong>Sin registro.</strong> Descarga inmediata.</span>
          </li>
          <li>
            <Infinity :size="20" /><span><strong>Sin marca de agua.</strong> Sin límites por hora.</span>
          </li>
          <li>
            <FileCheck :size="20" /><span><strong>Campos reales.</strong> Funciona en cualquier visor.</span>
          </li>
        </ul>
        <button type="button" class="fpc-bookmark" @click="bookmark">
          <Bookmark :size="16" />
          <span>{{ bookmarkMsg || 'Guarda esta herramienta en marcadores para la próxima vez' }}</span>
        </button>
      </div>
    </section>

    <!-- How it works -->
    <CardGrid
      class="page-component-item"
      eyebrow="Cómo hacer un PDF rellenable"
      :title="[{ text: 'Tres pasos, unos dos minutos.' }]"
      description="Sin Acrobat, sin cuenta y sin instalar nada."
      :columns="3"
      :cards="howCards"
    />

    <!-- Field types -->
    <section class="fpc-fields page-component-item">
      <div class="fpc-fields__inner">
        <SectionHeader
          eyebrow="Todos los tipos de campo de un formulario PDF"
          :title="[{ text: 'Campos AcroForm reales, no dibujos' }]"
          description="Cada campo se escribe como un elemento interactivo real, así que funciona en Acrobat, Vista Previa de macOS, Chrome, Firefox y en celulares."
        />
        <div class="fpc-fields__grid">
          <article v-for="f in fieldTypes" :key="f.name" class="fpc-field">
            <span class="fpc-field__icon" :style="{ background: f.bg, color: f.fg }"
              ><component :is="f.icon" :size="18"
            /></span>
            <h3>{{ f.name }}</h3>
            <p>{{ f.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Bridge to the product -->
    <section class="fpc-bridge page-component-item">
      <div class="fpc-bridge__inner">
        <div class="fpc-bridge__copy">
          <SectionHeader
            align="left"
            eyebrow="Después del PDF"
            :title="[{ text: '¿Ya es rellenable? Deja de recibir PDF por correo.' }]"
            description="Envía un enlace de Formester en lugar de un archivo. Cada persona lo llena desde cualquier dispositivo, todas las respuestas llegan a un solo lugar y puedes recibir tu PDF rellenado automáticamente con cada respuesta."
            spacing="none"
          />
          <ul class="fpc-bridge__list">
            <li><CircleCheck :size="18" /> Formularios y respuestas ilimitados en el plan Free</li>
            <li><CircleCheck :size="18" /> Notificaciones, recordatorios y una tabla de envíos</li>
            <li>
              <CircleCheck :size="18" /> Copias de tu PDF rellenadas automáticamente en Business,
              {{ businessMonthly.price }}/mes
            </li>
          </ul>
          <div class="d-flex gap-3 flex-wrap">
            <FButton variant="primary" size="lg" :href="signupHref">Pruébalo gratis</FButton>
            <FButton variant="violet-outline" size="lg" :href="lp('/features/document-generation/')"
              >Mira cómo las respuestas rellenan PDF automáticamente (en inglés)</FButton
            >
          </div>
        </div>
        <div class="fpc-bridge__visual" aria-hidden="true">
          <div class="fpc-bridge__paper">
            <div class="fpc-bridge__paper-line" style="width: 60%"></div>
            <div class="fpc-bridge__paper-line" style="width: 90%"></div>
            <div class="fpc-bridge__paper-field"></div>
            <div class="fpc-bridge__paper-line" style="width: 40%"></div>
            <div class="fpc-bridge__paper-field"></div>
          </div>
          <div class="fpc-bridge__arrow"><ArrowRight :size="20" /></div>
          <div class="fpc-bridge__phone">
            <div class="fpc-bridge__phone-bar"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-btn"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Compare -->
    <section class="fpc-compare page-component-item">
      <div class="fpc-compare__inner">
        <SectionHeader eyebrow="Comparativa" :title="[{ text: 'Creadores de PDF rellenable, lado a lado' }]" />
        <div class="fpc-compare__wrap">
          <table class="fpc-compare__table">
            <thead>
              <tr>
                <th></th>
                <th class="is-us">Formester</th>
                <th>Adobe Acrobat</th>
                <th>Sejda</th>
                <th>PDF24</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Precio</td>
                <td class="is-us">Gratis</td>
                <td>Desde US$12,99/mes</td>
                <td>Plan gratuito</td>
                <td>Gratis</td>
              </tr>
              <tr>
                <td>Requiere cuenta</td>
                <td class="is-us">No</td>
                <td>Sí</td>
                <td>No</td>
                <td>No</td>
              </tr>
              <tr>
                <td>El archivo se queda en tu dispositivo</td>
                <td class="is-us">Sí</td>
                <td>Solo en escritorio</td>
                <td>Se sube</td>
                <td>Se sube</td>
              </tr>
              <tr>
                <td>Límites de uso</td>
                <td class="is-us">Ninguno</td>
                <td>Ninguno</td>
                <td>3 tareas por hora</td>
                <td>Ninguno</td>
              </tr>
              <tr>
                <td>Marca de agua</td>
                <td class="is-us">Ninguna</td>
                <td>Ninguna</td>
                <td>Ninguna</td>
                <td>Ninguna</td>
              </tr>
              <tr>
                <td>Recopilar respuestas en línea</td>
                <td class="is-us">Sí, gratis</td>
                <td>Adobe Sign, de pago</td>
                <td>No</td>
                <td>No</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="fpc-compare__note">
          Datos de la competencia según lo publicado en sus sitios en septiembre de 2026. Avísanos si algo cambió.
        </p>
      </div>
    </section>

    <FaqSection
      class="page-component-item"
      :title="[{ text: 'Preguntas frecuentes sobre PDF rellenables' }]"
      :faq-list="faqs"
      :description-fallback="false"
    />

    <section class="fpc-related page-component-item">
      <div class="fpc-related__inner">
        <SectionHeader eyebrow="Sigue leyendo" :title="[{ text: 'Guías sobre formularios PDF' }]" spacing="none" />
        <ul class="fpc-related__list">
          <li v-for="g in guides" :key="g.href">
            <NuxtLink :to="lp(g.href)">{{ g.title }}</NuxtLink>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Lock,
  CircleCheck,
  Infinity,
  FileCheck,
  ArrowRight,
  RectangleHorizontal,
  AlignLeft,
  SquareCheck,
  CircleDot,
  ChevronDown,
  Calendar,
  PenLine,
  Bookmark,
} from '@lucide/vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import FillablePdfEditor from '@/components/tools/pdf/FillablePdfEditor.vue'
import { useToolAnalytics } from '@/composables/useToolAnalytics'
import { businessMonthly } from '@/constants/plan.es'

const config = useRuntimeConfig()
const lp = useLocalePath()
const toolStarted = ref(false)
const bookmarkMsg = ref('')
/** Browsers cannot add bookmarks from a page; show the shortcut for this OS instead. */
function bookmark() {
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  bookmarkMsg.value = `Pulsa ${mac ? '⌘' : 'Ctrl'} + D para guardar esta página en marcadores`
  setTimeout(() => (bookmarkMsg.value = ''), 4000)
}
const stripHref = computed(
  () => `${config.public.appUrl}/users/sign_up?locale=es&utm_source=pdf-tool&utm_medium=tool-strip`,
)
const { track } = useToolAnalytics()
function stripClick() {
  track('pdf_tool_bridge_click', { target: 'tool-strip' })
}
const signupHref = computed(
  () => `${config.public.appUrl}/users/sign_up?locale=es&utm_source=pdf-tool&utm_medium=bridge-section`,
)

const howCards = [
  {
    tag: 'Paso 1',
    title: 'Abre tu PDF',
    body: 'Arrástralo aquí. Las páginas se muestran como tu lienzo. Si ya tiene campos, aparecen listos para editar. O empieza con una página en blanco tamaño Carta o A4.',
  },
  {
    tag: 'Paso 2',
    title: 'Coloca los campos',
    body: 'Arrastra cuadros de texto, casillas, grupos de opciones, listas desplegables, fechas y cuadros de firma a la página. Ponles nombre, márcalos como obligatorios y define valores predeterminados.',
  },
  {
    tag: 'Paso 3',
    title: 'Prueba y descarga',
    body: 'Cambia a Probar llenado y escribe en el formulario tú mismo. Después descarga un PDF rellenable, o una copia aplanada para imprimir.',
  },
]

const fieldTypes = [
  {
    name: 'Texto',
    body: 'Respuestas de una línea: nombres, correos, montos. Define una longitud máxima y la alineación.',
    icon: RectangleHorizontal,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Párrafo',
    body: 'Texto de varias líneas que se ajusta dentro del cuadro, para notas y descripciones.',
    icon: AlignLeft,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Casilla',
    body: 'Sí/no y selección múltiple. Puede venir marcada por defecto.',
    icon: SquareCheck,
    bg: '#e6faef',
    fg: '#027a48',
  },
  {
    name: 'Grupo de opciones',
    body: 'Elegir una entre varias. Los botones de opción con el mismo nombre forman un grupo.',
    icon: CircleDot,
    bg: '#fef3e2',
    fg: '#dc6803',
  },
  {
    name: 'Lista desplegable',
    body: 'Una lista de opciones. Si quieres, permite escribir valores personalizados.',
    icon: ChevronDown,
    bg: '#e8f1fd',
    fg: '#175cd3',
  },
  {
    name: 'Fecha',
    body: 'Un campo de texto en casillas, con un carácter por celda y una pista de formato.',
    icon: Calendar,
    bg: '#e4f7f5',
    fg: '#0e9384',
  },
  {
    name: 'Firma',
    body: 'Un campo de firma real. Acrobat muestra “Firmar aquí”; otros visores muestran el cuadro.',
    icon: PenLine,
    bg: '#fdf2fa',
    fg: '#c11574',
  },
]

const faqs = [
  {
    id: 'what',
    question: '¿Qué es un PDF rellenable?',
    answer:
      'Un PDF con campos de formulario interactivos (llamados campos AcroForm) en los que se puede escribir, marcar y elegir opciones desde un visor de PDF, y luego guardar o imprimir. Un PDF normal es una imagen fija de una página; un PDF rellenable tiene campos activos encima.',
  },
  {
    id: 'how',
    question: '¿Cómo hago rellenable un PDF que ya tengo?',
    answer:
      'Arrastra el PDF a la herramienta de arriba. Cada página se muestra como un lienzo. Arrastra campos desde la izquierda a los lugares que se deben llenar, ponles nombre y descarga. El contenido original no cambia; los campos quedan encima como elementos reales.',
  },
  {
    id: 'acrobat',
    question: '¿Puedo crear un PDF rellenable sin Adobe Acrobat?',
    answer:
      'Sí. Esta herramienta escribe campos AcroForm estándar directamente en tu navegador. El resultado se abre y se llena en Acrobat Reader, Vista Previa de macOS, Chrome, Firefox, Edge, y en iOS y Android.',
  },
  {
    id: 'free',
    question: '¿De verdad es gratis? ¿Cuál es la trampa?',
    answer:
      'El creador es gratis, sin cuenta, sin marca de agua y sin límites de uso. Formester gana dinero con su creador de formularios: si prefieres recopilar respuestas en línea en lugar de enviar PDF por correo, puedes convertir tu formulario en un formulario de Formester. Es opcional.',
  },
  {
    id: 'privacy',
    question: '¿Mi PDF se sube a un servidor?',
    answer:
      'No. Leer el PDF, colocar los campos y escribir el archivo nuevo ocurre todo en tu navegador. Tu documento se guarda localmente en este navegador para que puedas volver a él; no se envía nada a Formester a menos que decidas crear un enlace para llenarlo.',
  },
  {
    id: 'existing',
    question: 'Mi PDF ya tiene algunos campos. ¿Se conservan?',
    answer:
      'Sí. Los campos de texto, casillas, grupos de opciones, listas desplegables y campos de firma que ya existen se importan, así que puedes moverlos, renombrarlos o eliminarlos junto con los nuevos.',
  },
  {
    id: 'sign',
    question: '¿Se puede firmar el PDF?',
    answer:
      'Puedes agregar un campo de firma. Acrobat y Acrobat Reader lo reconocen y ofrecen firmar; la mayoría de los otros visores muestran el cuadro para una firma dibujada o escrita. Para firmas electrónicas con validez legal y un registro de auditoría, recopila el formulario con Formester.',
  },
  {
    id: 'flatten',
    question: '¿Qué es una copia aplanada?',
    answer:
      'Una versión en la que los campos se convierten de nuevo en contenido fijo de la página. Sirve cuando quieres una versión para imprimir o archivar que ya no se pueda editar.',
  },
  {
    id: 'limits',
    question: '¿Cuáles son los límites?',
    answer:
      'Hasta 10 MB y 50 páginas por PDF, porque todo se ejecuta en tu propia computadora. No hay límite de cuántos PDF puedes hacer.',
  },
  {
    id: 'word',
    question: '¿Puedo hacer un PDF rellenable a partir de un documento de Word?',
    answer:
      'Exporta el documento de Word como PDF (Archivo → Guardar como → PDF), luego arrastra ese PDF aquí y agrega los campos. Toma alrededor de un minuto.',
  },
]

const guides = [
  { href: '/blog/how-to-add-fillable-fields-in-pdf/', title: 'Cómo agregar campos rellenables en un PDF (en inglés)' },
  { href: '/blog/how-to-make-canva-pdf-fillable/', title: 'Cómo hacer rellenable un PDF de Canva (en inglés)' },
  {
    href: '/blog/best-pdf-form-creator/',
    title: 'Las 9 mejores herramientas para crear formularios PDF, comparadas (en inglés)',
  },
  {
    href: '/blog/how-to-fill-out-pdf-forms-an-easy-step-by-step-guide/',
    title: 'Cómo llenar formularios PDF (en inglés)',
  },
  { href: '/features/document-generation/', title: 'Genera PDF a partir de los envíos de un formulario (en inglés)' },
]

const pageUrl = 'https://formester.com/es/pdf-rellenable/'
const title = 'Crear PDF rellenable gratis y sin registro | Formester'
const description =
  'Crea un PDF rellenable gratis: agrega campos de texto, casillas, listas desplegables y firma a cualquier PDF. Sin registro ni marca de agua, en tu navegador.'

useLocalizedHead()

useHead({
  title,
  meta: [
    { hid: 'description', name: 'description', content: description },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: title },
    { hid: 'og:description', property: 'og:description', content: description },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Creador de PDF rellenable gratis de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: title },
    { hid: 'twitter:description', name: 'twitter:description', content: description },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://formester.com/#organization',
        name: 'Formester',
        url: 'https://formester.com/',
        logo: 'https://formester.com/formester-logo-meta-image.png',
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: 'es',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
          { '@type': 'ListItem', position: 2, name: 'Herramientas gratuitas', item: 'https://formester.com/tools/' },
          { '@type': 'ListItem', position: 3, name: 'Creador de PDF rellenable', item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: 'Creador de PDF rellenable de Formester',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: pageUrl,
        description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': 'https://formester.com/#organization' },
      },
      {
        '@type': 'HowTo',
        name: 'Cómo hacer un PDF rellenable',
        totalTime: 'PT2M',
        step: howCards.map((c, i) => ({ '@type': 'HowToStep', position: i + 1, name: c.title, text: c.body })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/fillable-pdf-creator.css"></style>
