<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      :trustText="PLAN_LINE"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals label="Con la confianza de organizaciones líderes" showTrustBadges class="page-component-item" />

    <section id="why-conditional-logic" class="cl-intro page-component-item">
      <SectionHeader eyebrow="Por qué usarla" :title="introTitle" :description="introBody" spacing="none" />
      <p class="cl-more">
        ¿Primera vez con reglas? Lee
        <NuxtLink :to="lp('/blog/what-is-conditional-logic-how-to-use-it/')"
          >qué es la lógica condicional, con ejemplos (en inglés)</NuxtLink
        >. ¿Estás eligiendo una herramienta?
        <NuxtLink :to="lp('/blog/best-form-builders-with-conditional-logic/')"
          >Compara creadores de formularios con lógica condicional (en inglés)</NuxtLink
        >
        según la profundidad de las reglas, el precio y los planes gratis.
      </p>
    </section>

    <StickyStepsSection
      id="how-to-add-conditional-logic"
      badge="Cómo hacerlo"
      heading="Cómo agregar lógica condicional a un formulario"
      description="Toda regla tiene dos partes: SI se cumple una condición, ENTONCES pasa algo. Armas las dos desde menús desplegables en el creador de formularios."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="Míralo en acción" :title="rowsTitle" :rows="rows" class="page-component-item" />

    <CardGrid
      id="actions"
      eyebrow="Acciones"
      :description="actionsDescription"
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="actionsTitle"
      :cards="actionCards"
      class="page-component-item"
    />

    <section id="conditions" class="cl-conditions page-component-item">
      <SectionHeader
        eyebrow="Condiciones y operadores"
        :title="conditionsTitle"
        description="Lo que puedes comprobar depende del tipo de pregunta. Las reglas apuntan al campo en sí, no a su etiqueta, así que cambiar el nombre de una pregunta nunca las rompe."
      />
      <div class="cl-conditions__grid">
        <dl class="cl-ops">
          <div v-for="op in operators" :key="op.type" class="cl-ops__row">
            <dt>{{ op.type }}</dt>
            <dd>{{ op.ops }}</dd>
          </div>
        </dl>
        <div class="cl-combine">
          <h3>Combina y compara</h3>
          <ul>
            <li>
              Desde el plan {{ PLAN_NAME }}, una regla puede tener varias condiciones. <strong>Y</strong> significa que
              deben cumplirse todas. <strong>O</strong> significa que basta con una.
            </li>
            <li>
              Usa <strong>Agregar grupo</strong> para mezclarlas, por ejemplo: el plan es Business Y (el país es
              Alemania O el país es Francia).
            </li>
            <li>
              Escribe <strong>@</strong> para comparar una respuesta con otro campo o con una variable en lugar de un
              valor fijo.
            </li>
            <li>
              Los valores que pasas en el enlace del formulario también pueden activar reglas, mediante los
              <NuxtLink :to="lp('/features/pre-fill-fields/')">campos prellenados (en inglés)</NuxtLink>.
            </li>
          </ul>
          <a :href="HELP_GROUPS_URL" class="cl-combine__link">Lee la guía de reglas agrupadas (en inglés)</a>
        </div>
      </div>
    </section>

    <section id="ai" class="cl-ai page-component-item">
      <div class="cl-ai__card">
        <span class="cl-ai__eyebrow">Crear con IA</span>
        <h2 class="cl-ai__title">Escribe las reglas con tus palabras</h2>
        <p>
          ¿Tienes un formulario largo con muchas reglas? Haz clic en <strong>Crear con IA</strong> en el panel de reglas
          y describe qué debe pasar, por ejemplo mostrar los campos de empresa cuando alguien elige Business. Cada regla
          llega como una sugerencia que aceptas o rechazas, y las reglas que chocan entre sí quedan marcadas. Las reglas
          escritas con IA están disponibles desde el plan {{ PLAN_NAME }}.
        </p>
        <NuxtLink :to="lp('/build-conditional-logic-forms-with-ai/')" class="cl-ai__link">
          Mira cómo la IA escribe lógica condicional a partir de un prompt (en inglés)
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Plantillas"
      :description="templatesDescription"
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <div id="compare" class="cl-compare page-component-item">
      <ComparisonTable
        eyebrow="Comparación"
        description="Google Forms y Microsoft Forms pueden ramificar, pero solo desde una respuesta hacia la siguiente sección o pregunta."
        colUs="Formester"
        colThem="Google Forms"
        colThem2="Microsoft Forms"
        :title="compareTitle"
        :rows="compareRows"
      />
      <p class="cl-compare-more">
        ¿Te quedas en Google Forms? Así puedes
        <NuxtLink :to="lp('/blog/how-to-add-conditional-questions-in-google-forms/')"
          >agregar preguntas condicionales en Google Forms (en inglés)</NuxtLink
        >. ¿Listo para cambiar? Formester importa un Google Form con sus saltos entre secciones, mira la
        <NuxtLink :to="lp('/google-forms-alternative/')">alternativa a Google Forms</NuxtLink>. ¿Vienes de Typeform o
        Jotform? Compara Formester como <NuxtLink :to="lp('/typeform-alternative/')">alternativa a Typeform</NuxtLink> o
        como <NuxtLink :to="lp('/jotform-alternative/')">alternativa a Jotform</NuxtLink>.
      </p>
    </div>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      :badge="PLAN_LINE"
      heading="Crea un formulario que se adapta a cada persona"
      description="Agrega una regla, elige qué pasa, prueba todos los caminos y publica."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { personalYearly } from '@/constants/plan.es'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/formulario-con-logica-condicional/'
const HELP_URL = 'https://help.formester.com/en/article/conditional-logic-m1mges/'
const HELP_GROUPS_URL = 'https://help.formester.com/en/article/grouped-rules-1028wc4/'
const META_TITLE = 'Formulario con lógica condicional, sin código | Formester'
const META_DESCRIPTION =
  'Crea gratis un formulario con lógica condicional: muestra u oculta preguntas según cada respuesta, sin código. Reglas Y/O y cálculos desde el plan Personal.'

// Plan split for form logic. Every plan runs basic rules: one condition that shows or hides questions.
// Everything else is advanced and starts on PLAN_NAME. Source: formester-app app/services/basic_rules.rb.
const PLAN_NAME = personalYearly.name
const PLAN_PRICE = personalYearly.price // "US$12"
const PLAN_PRICE_NUMBER = PLAN_PRICE.replace(/[^\d.]/g, '')
const PLAN_LINE = `La lógica básica es gratis. La avanzada, desde ${PLAN_PRICE}/mes con facturación anual`
const FREE_LOGIC = 'Muestra u oculta preguntas con reglas de una condición, todas las que necesites.'
const ADVANCED_LOGIC =
  'Combina condiciones con Y, O y grupos, salta páginas, haz obligatorias algunas preguntas, calcula totales y muestra finales distintos.'
const PLAN_FAQ_ANSWER = `Formester tiene lógica condicional en todos los planes. En el plan Free puedes mostrar u ocultar preguntas según una respuesta, sin límite de reglas, formularios ni respuestas. Cada regla revisa una condición. El plan ${PLAN_NAME}, desde ${PLAN_PRICE}/mes con facturación anual, suma lógica avanzada: condiciones Y/O y grupos, saltos entre páginas, preguntas obligatorias, cálculos y distintas páginas de agradecimiento.`

// Hero. Mockup kept from the previous version of the page.
const heroMockupHtml =
  "\u003Cstyle>.cl-opt{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;border-radius:999px;padding:5px 11px;border:1px solid #eaecf0;color:#697586;}.cl-opt .cl-dot{width:10px;height:10px;border-radius:50%;border:2px solid #d0d5dd;flex-shrink:0;}.cl-yes{border-color:#6434d0;background:#f0ebfa;color:#101828;animation:clYes 5s infinite;}.cl-yes .cl-dot{border-color:#6434d0;border-width:3px;animation:clDotYes 5s infinite;}.cl-no{animation:clNo 5s infinite;}.cl-no .cl-dot{animation:clDotNo 5s infinite;}.cl-field{display:grid;grid-template-rows:1fr;opacity:1;animation:clField 5s ease-in-out infinite;}.cl-field>div{overflow:hidden;min-height:0;}.cl-rule{animation:clRule 5s infinite;}@keyframes clYes{0%,40%,100%{border-color:#6434d0;background:#f0ebfa;color:#101828;}52%,88%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotYes{0%,40%,100%{border-color:#6434d0;border-width:3px;}52%,88%{border-color:#d0d5dd;border-width:2px;}}@keyframes clNo{0%,40%{border-color:#eaecf0;background:#fff;color:#697586;}52%,88%{border-color:#6434d0;background:#f0ebfa;color:#101828;}100%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotNo{0%,40%{border-color:#d0d5dd;border-width:2px;}52%,88%{border-color:#6434d0;border-width:3px;}100%{border-color:#d0d5dd;border-width:2px;}}@keyframes clField{0%,40%,100%{grid-template-rows:1fr;opacity:1;}52%,88%{grid-template-rows:0fr;opacity:0;}}@keyframes clRule{0%,40%,100%{opacity:1;}52%,88%{opacity:.3;}}@media (prefers-reduced-motion:reduce){.cl-yes,.cl-no,.cl-field,.cl-rule,.cl-yes .cl-dot,.cl-no .cl-dot{animation:none !important;}}\u003C/style><div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>app.formester.com · Lógica</span></div><div style='padding:16px 16px 18px;text-align:left;'><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:7px;'>Regla</div><div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:#fbfaff;border:1px solid #eee9fb;border-radius:10px;padding:11px 12px;'><span style='font-size:11px;font-weight:700;color:#472594;'>SI</span><span style='font-size:11px;font-weight:600;color:#101828;background:#fff;border:1px solid #eaecf0;border-radius:6px;padding:3px 8px;'>Cliente actual</span><span style='font-size:11px;color:#697586;'>es</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Sí</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:11px;font-weight:700;color:#472594;'>MOSTRAR</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>ID de cuenta</span></div><div style='height:1px;background:#f2f4f7;margin:15px 0;'></div><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:10px;'>Lo que ve quien responde</div><div style='display:flex;flex-direction:column;gap:11px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:8px;'>¿Ya eres cliente?</div><div style='display:flex;gap:8px;'><span class='cl-opt cl-yes'><span class='cl-dot'></span>Sí</span><span class='cl-opt cl-no'><span class='cl-dot'></span>No</span></div></div><div class='cl-field'><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;background:#fbfaff;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>ID de cuenta</div><div style='font-size:13px;color:#101828;'>FM-4827</div></div></div></div></div></div>"
const heroBadge = { text: 'Lógica condicional', tag: 'Gratis', link: '#how-to-add-conditional-logic' }
const heroTitle = [
  { text: 'Creador de formularios con ', highlight: false, color: '#475467', bold: false },
  { text: 'lógica condicional', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Formularios que se adaptan a cada respuesta. Con Formester creas un formulario con lógica condicional: muestra, oculta u omite preguntas según lo que elige cada persona, con reglas que armas desde menús desplegables. Sin código.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: 'https://youtu.be/ZDU-YOyvXEU', text: 'Ver demo', type: 'Secondary', showArrow: false },
]

// Section: why.
const introTitle = [
  { text: 'Pregunta solo lo que ', highlight: false, color: '#475467', bold: false },
  { text: 'aplica a cada persona', highlight: true, color: '#475467', bold: false },
]
const introBody =
  'La gente abandona los formularios cuando tiene que pasar por preguntas que no le corresponden. Con reglas, un cliente nuevo nunca ve las preguntas sobre su cuenta, y una encuesta se salta las páginas que no vienen al caso. El formulario se acorta para cada persona y tus respuestas solo contienen datos que importan.'

// Section: how to. Steps follow the app UI (Advanced tab > Conditional logic and rules).
const STEP_SHOTS = {
  open: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/5fe6a7a426a1c75b_conditional-logic-advanced-tab.webp',
    width: 1440,
    height: 900,
    alt: 'Pestaña Avanzado del creador de formularios de Formester con Lógica condicional y reglas al principio de la lista',
  },
  condition: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/df1ce6faf452cc79_conditional-logic-and-or-group.webp',
    width: 1440,
    height: 1308,
    alt: 'Editor de reglas: si cliente actual es Yes Y un grupo donde el tamaño de la empresa es mayor que 50 O el departamento es Billing, entonces hacer obligatorios los campos de facturación',
  },
  actions: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/30e4f6257c2c6ba4_conditional-logic-rule-show-field.webp',
    width: 1440,
    height: 808,
    alt: 'Una regla con dos acciones: si cliente actual es Yes, mostrar el ID de cuenta y hacerlo obligatorio',
  },
  publish: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/61c32ce204c26a38_conditional-logic-live-form-before-after.webp',
    width: 1440,
    height: 888,
    alt: 'Formulario publicado, lado a lado: al responder No se oculta el ID de cuenta, al responder Yes aparece el campo obligatorio ID de cuenta',
  },
}
const stepShot = (shot) =>
  shot
    ? `<img src='${shot.src}' alt='${shot.alt}' width='${shot.width}' height='${shot.height}' loading='lazy' class='cl-step-img' />`
    : ''
const howButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: HELP_URL, text: 'Ver la guía (en inglés)', type: 'Secondary', showArrow: false },
]
const howSteps = [
  {
    title: 'Abre Lógica condicional y reglas',
    description:
      'Abre tu formulario en el creador, ve a la pestaña Avanzado y haz clic en Lógica condicional y reglas. Luego haz clic en Agregar regla.',
    rawHtml: stepShot(STEP_SHOTS.open),
  },
  {
    title: 'Agrega una condición',
    description: `Elige una pregunta, un operador como es igual a o contiene, y un valor. Desde el plan ${PLAN_NAME} puedes sumar más condiciones con Y u O, o ponerlas en un grupo.`,
    rawHtml: stepShot(STEP_SHOTS.condition),
  },
  {
    title: 'Elige las acciones',
    description: `Elige qué preguntas mostrar u ocultar cuando se cumple la condición. Desde el plan ${PLAN_NAME} también puedes saltar a una página, hacer obligatoria una pregunta y más. Una regla puede ejecutar varias acciones.`,
    rawHtml: stepShot(STEP_SHOTS.actions),
  },
  {
    title: 'Prueba y publica',
    description:
      'Haz una vista previa del formulario y respóndelo de varias formas para revisar cada camino. Después publícalo y comparte el enlace.',
    rawHtml: stepShot(STEP_SHOTS.publish),
  },
]

// Section: three visual examples.
const rowsTitle = [
  { text: 'Tres formas en que la lógica', highlight: false, color: '#475467', bold: false },
  { text: 'cambia un formulario', highlight: true, color: '#475467', bold: false },
]
const rows = [
  {
    kicker: 'Ramificación',
    title: 'Salta a la página correcta',
    body: 'Lleva a quienes responden más allá de las páginas que no les corresponden, y una encuesta larga se vuelve corta y a su medida.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;'><div style='display:flex;align-items:center;gap:8px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Página 1</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;position:relative;'></span><span style='font-size:11px;color:#98a2b3;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 12px;text-decoration:line-through;'>Página 2</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;'></span><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Página 3</span></div><div style='margin-top:9px;font-size:11px;color:#472594;text-align:center;'>Se omite la página 2 con esta respuesta</div></div>",
  },
  {
    kicker: 'Mostrar',
    title: 'Muestra preguntas de seguimiento',
    body: 'Cuando una respuesta necesita más detalle, muestra la pregunta de seguimiento solo entonces, en lugar de llenar el formulario para todos.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;display:flex;justify-content:space-between;'><span>¿Esto resolvió tu problema?</span><span style='font-weight:600;color:#d92d20;'>No</span></div><div style='display:flex;align-items:center;gap:7px;font-size:11px;color:#472594;padding-left:8px;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2'><path d='M12 5v14M5 12l7 7 7-7'/></svg>muestra</div><div style='border:1px solid #6434d0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;box-shadow:0 0 0 4px #f0ebfa;'>¿Qué salió mal?</div></div>",
  },
  {
    kicker: 'Mostrar y ocultar',
    title: 'Oculta lo que no aplica',
    body: 'Elige las condiciones y decide qué campos ocultar. Cada persona ve solo lo que es para ella.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#101828;'><span style='width:30px;height:18px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Tamaño de la empresa&nbsp;·&nbsp;<span style='color:#027a48;font-weight:600;'>visible</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#697586;'><span style='width:30px;height:18px;border-radius:999px;background:#e4e7ec;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Número de IVA&nbsp;·&nbsp;oculto</div></div>",
  },
]

// Section: every action type.
const actionsTitle = [
  { text: 'Todo lo que una regla ', highlight: false, color: '#475467', bold: false },
  { text: 'puede hacer', highlight: true, color: '#475467', bold: false },
]
const actionsDescription = `Una regla puede ejecutar una acción o varias a la vez. Mostrar y ocultar preguntas funciona en todos los planes. Las demás acciones son lógica avanzada, desde el plan ${PLAN_NAME}.`
const actionCards = [
  {
    tag: 'Mostrar / ocultar',
    tagColor: 'violet',
    title: 'Mostrar u ocultar campos y páginas',
    body: `Muestra una pregunta solo cuando aplica. También puedes mostrar u ocultar títulos, imágenes y campos de pago. Desde el plan ${PLAN_NAME} puedes mostrar u ocultar páginas enteras.`,
  },
  {
    tag: 'Saltar',
    tagColor: 'blue',
    title: 'Saltar a una página o a un final',
    body: 'Cuando alguien hace clic en Siguiente, llévalo a una página posterior o directo a una página de agradecimiento.',
  },
  {
    tag: 'Obligatorio',
    tagColor: 'green',
    title: 'Hacer obligatoria una pregunta',
    body: 'Pide una respuesta solo en ciertos casos, por ejemplo un motivo cuando alguien elige Otro.',
  },
  {
    tag: 'Validación',
    tagColor: 'amber',
    title: 'Mostrar un mensaje de error personalizado',
    body: 'Detén a quien responde con tu propio mensaje mientras se cumpla una condición, por ejemplo cuando dos correos no coinciden.',
  },
  {
    tag: 'Opciones',
    tagColor: 'rose',
    title: 'Ocultar opciones de respuesta',
    body: 'Quita las opciones que no encajan de una lista desplegable, una pregunta de casillas o de opción múltiple, o las filas y columnas de una matriz.',
  },
  {
    tag: 'Finales',
    tagColor: 'violet',
    title: 'Mostrar otra página de agradecimiento',
    body: 'Lleva a cada persona al final que corresponde a sus respuestas. Cada final puede redirigir a su propia URL, como una página de reservas.',
  },
  {
    tag: 'Filtrar',
    tagColor: 'blue',
    title: 'No guardar la respuesta',
    body: 'Lleva a las personas que no califican a un final y activa No guardar la respuesta, para que el envío nunca se almacene.',
  },
  {
    tag: 'Cálculos',
    tagColor: 'green',
    title: 'Llevar totales y puntuaciones acumulados',
    body: 'Suma, resta, multiplica o divide una variable a medida que la gente responde, y luego muestra el resultado o úsalo como importe de un pago.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Campos de cálculo (en inglés)',
  },
  {
    tag: 'Correos',
    tagColor: 'amber',
    title: 'Enviar correos según las respuestas',
    body: 'Avisa a la persona indicada de tu equipo, o envía a quien respondió un correo automático solo cuando sus respuestas cumplen una regla.',
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'Notificaciones por correo (en inglés)',
  },
]

// Section: operators by field type.
const conditionsTitle = [
  { text: 'Condiciones que puedes ', highlight: false, color: '#475467', bold: false },
  { text: 'comprobar', highlight: true, color: '#475467', bold: false },
]
const operators = [
  {
    type: 'Texto, correo, URL, dirección, fecha y hora',
    ops: 'es igual a, no es igual a, contiene, no contiene, está vacío, tiene respuesta',
  },
  {
    type: 'Números, cálculos, puntuación de quiz y variables',
    ops: 'igual a, distinto de, mayor que, menor que, al menos, como máximo',
  },
  {
    type: 'Calificaciones con estrellas y escalas',
    ops: 'igual a, distinto de, mayor que, menor que, está vacío, tiene respuesta',
  },
  { type: 'Opción múltiple y lista desplegable', ops: 'es igual a, no es igual a, está vacío, tiene respuesta' },
  { type: 'Casillas y selección múltiple', ops: 'lo mismo, más contiene y no contiene' },
  { type: 'Correo o teléfono con verificación activada', ops: 'está verificado' },
]

// Section: templates whose public form ships real rules.
const templatesDescription = `Estas plantillas ya tienen reglas que funcionan. Abre una para ver cómo está armada cada regla y luego cámbiala para que se ajuste a tu formulario. Todas usan lógica avanzada, que funciona desde el plan ${PLAN_NAME}. Las plantillas están en inglés.`
const templatesTitle = [
  { text: 'Plantillas con ', highlight: false, color: '#475467', bold: false },
  { text: 'lógica incluida', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Pedidos',
    tagColor: 'violet',
    title: 'Formulario de pedido de panadería',
    body: 'Oculta los campos que no aplican y suma cada producto a un total acumulado. Algunas reglas usan O para coincidir con cualquiera de varias respuestas.',
    link: lp('/templates/bakery-product-order-form-12962/'),
    linkText: 'Abrir el formulario de pedido de panadería (en inglés)',
  },
  {
    tag: 'Pagos',
    tagColor: 'green',
    title: 'Formulario de pedido de comida con Stripe',
    body: 'Suma cada plato a una variable, y ese total es lo que cobra Stripe.',
    link: lp('/templates/stripe-online-food-order-form-21581/'),
    linkText: 'Abrir el formulario de pedido de comida (en inglés)',
  },
  {
    tag: 'Solicitudes',
    tagColor: 'blue',
    title: 'Solicitud de empleo para seguridad',
    body: 'Muestra preguntas de seguimiento según las respuestas anteriores y salta las páginas que no aplican al candidato.',
    link: lp('/templates/security-job-application-form-17394/'),
    linkText: 'Abrir la solicitud de empleo (en inglés)',
  },
  {
    tag: 'Encuestas',
    tagColor: 'amber',
    title: 'Encuesta de opinión sobre un producto',
    body: 'Salta a distintas páginas según las respuestas anteriores, así cada persona recibe una encuesta más corta.',
    link: lp('/templates/product-feedback-survey-703/'),
    linkText: 'Abrir la encuesta de opinión (en inglés)',
  },
  {
    tag: 'Informes',
    tagColor: 'rose',
    title: 'Informe diario de obra',
    body: 'Muestra un campo extra cuando hace falta y lo hace obligatorio, para que ese dato no se pueda omitir.',
    link: lp('/templates/construction-daily-report-template/'),
    linkText: 'Abrir el informe diario (en inglés)',
  },
  {
    tag: 'Pedidos',
    tagColor: 'violet',
    title: 'Formulario de pedido de camisetas personalizadas',
    body: 'Oculta los campos que no coinciden con las opciones que eligió el cliente, usando condiciones con O.',
    link: lp('/templates/customizable-tshirt-order-form-12955/'),
    linkText: 'Abrir el formulario de pedido de camisetas (en inglés)',
  },
]

// Section: comparison.
const compareTitle = [
  { text: 'Formester frente a Google Forms y ', highlight: false, color: '#475467', bold: false },
  { text: 'Microsoft Forms', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Mostrar u ocultar una sola pregunta',
    us: 'Sí',
    them: 'No, solo secciones completas',
    them2: 'Solo ramificando para saltarla',
  },
  {
    feature: 'Adónde puede llevar un salto',
    us: 'Cualquier página posterior o final',
    them: 'Otra sección, o enviar',
    them2: 'Una pregunta posterior, o el final',
  },
  {
    feature: 'Preguntas que pueden activar la lógica',
    us: 'Texto, número, opción, calificación, fecha y más',
    them: 'Solo opción múltiple y lista desplegable',
    them2: 'Una rama por cada opción de respuesta',
  },
  { feature: 'Combinar condiciones con Y / O', us: 'Sí, con grupos anidados', them: 'No', them2: 'No' },
  {
    feature: 'Totales acumulados y precios',
    us: 'Campo de cálculo y variables',
    them: 'Solo puntuación de quizzes',
    them2: 'Solo puntuación de quizzes',
  },
  {
    feature: 'Un final distinto según la respuesta',
    us: 'Sí, y cada uno puede redirigir',
    them: 'Un solo mensaje de confirmación',
    them2: 'Un solo mensaje de agradecimiento',
  },
]

const testimonialsHeading = [
  {
    text: 'Los equipos crean formularios más inteligentes con Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estoy migrando mis formularios desde Paperform, donde fui usuaria por más de 4 años. ¡Hasta ahora me encanta el software! Ya reemplacé los formularios incrustados y las ventanas emergentes de Paperform en mis sitios y en los sitios web de mi esposo por formularios de Formester',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas de este producto. Además, el fundador está disponible para resolver preguntas y dudas, algo que no pasa todos los días.',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de contactos, opiniones y encuestas, y no podría ser más simple.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Busqué mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y muchos me resultaron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar, ¡y la usabilidad es impecable! ¡Lo recomiendo muchísimo!',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester es una de las mejores herramientas de encuestas subestimadas que existen… Es muy personalizable… Su soporte es genial… Se la recomiendo a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma está llena de funciones… Lo que de verdad los distingue es su atención al cliente excepcional (suelen responder en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendable!\n',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
      },
    },
  },
]

const faqTitle = [
  { text: 'Preguntas frecuentes sobre la lógica condicional', highlight: false, color: '#475467', bold: false },
]
// Visible FAQ and FAQPage JSON-LD are both built from this array.
const faqList = [
  {
    id: 1,
    header: '¿Qué es un formulario con lógica condicional?',
    body: 'Es un formulario que cambia según las respuestas que da la gente. Muestra, oculta u omite preguntas, así cada persona ve solo lo que le corresponde.',
  },
  {
    id: 2,
    header: '¿Cómo creo un formulario con lógica condicional?',
    body: 'Abre tu formulario en el creador de Formester, ve a la pestaña Avanzado y haz clic en “Lógica condicional y reglas”. Agrega una regla, define la condición (pregunta, operador y valor), elige una o más acciones, y luego haz la vista previa y publica.',
  },
  {
    id: 3,
    header: '¿Qué puede hacer la lógica condicional en Formester?',
    body: `En todos los planes de Formester, la lógica condicional puede mostrar u ocultar preguntas. Desde el plan ${PLAN_NAME} también puede mostrar u ocultar páginas, saltar a una página posterior o a un final, hacer obligatoria una pregunta, mostrar un mensaje de error personalizado, ocultar opciones de respuesta, llevar a las personas a otra página de agradecimiento, filtrar respuestas sin guardarlas, llevar totales acumulados y enviar correos según las respuestas.`,
  },
  {
    id: 4,
    header: '¿Puedo combinar varias condiciones con Y y O?',
    body: `Sí, desde el plan ${PLAN_NAME}. Elige Y cuando deben cumplirse todas las condiciones, u O cuando basta con una. Usa grupos para mezclar ambas en una sola regla. En el plan Free, cada regla revisa una condición. En todos los planes puedes comparar una respuesta con otro campo en lugar de un valor fijo.`,
  },
  {
    id: 5,
    header: '¿Puedo redirigir a las personas según sus respuestas?',
    body: `Sí, desde el plan ${PLAN_NAME}. Usa una regla para llevar a cada persona a una página de agradecimiento distinta, y configura ese final para que redirija a una URL, como una página de reservas o una página de precios.`,
  },
  {
    id: 6,
    header: '¿Los campos ocultos por la lógica siguen recogiendo datos?',
    body: 'No. Las respuestas de las preguntas ocultas por tus reglas se borran antes del envío, así que nunca llegan a tus respuestas, correos ni PDF. Un campo que marcas como Oculto para pasar valores en el enlace del formulario es distinto: sí recoge datos, y puede activar tus reglas.',
  },
  {
    id: 7,
    header: '¿Cambiar el nombre de una pregunta rompe mis reglas?',
    body: 'No. Las reglas apuntan a la pregunta en sí, no a su etiqueta, así que puedes cambiar el nombre o la redacción de las preguntas con libertad.',
  },
  {
    id: 8,
    header: '¿Qué creador de formularios gratis tiene lógica condicional?',
    body: PLAN_FAQ_ANSWER,
  },
  {
    id: 9,
    header: '¿Google Forms puede hacer lógica condicional?',
    body: 'En parte. Google Forms puede llevar a las personas a otra sección según su respuesta, pero solo desde preguntas de opción múltiple y de lista desplegable. No puede mostrar ni ocultar una sola pregunta ni combinar condiciones.',
  },
  {
    id: 10,
    header: '¿Microsoft Forms tiene lógica condicional?',
    body: 'Sí, como ramificación. Para cada opción de respuesta eliges qué pregunta viene después, o el final del formulario. Las ramas solo pueden ir a una pregunta posterior.',
  },
  {
    id: 11,
    header: '¿Funciona en formularios de pago?',
    body: 'Sí. Oculta los campos de pago que no aplican y cobra el primero que esté visible. Un campo de cálculo o una variable puede fijar el total.',
  },
  {
    id: 12,
    header: '¿Necesito programar algo?',
    body: `No. Eliges condiciones y acciones desde menús desplegables. Desde el plan ${PLAN_NAME} también puedes describir la regla con tus palabras y dejar que la IA la arme.`,
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver precios', type: 'White', showArrow: false },
]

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
    { property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Funciones', item: 'https://formester.com/es/funciones/' },
      { '@type': 'ListItem', position: 3, name: 'Lógica condicional', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Plan Free', price: '0', priceCurrency: 'USD', description: FREE_LOGIC },
      {
        '@type': 'Offer',
        name: `Plan ${PLAN_NAME}`,
        price: PLAN_PRICE_NUMBER,
        priceCurrency: 'USD',
        description: ADVANCED_LOGIC,
      },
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

<style src="../../assets/css/pages/conditional-logic.global.css"></style>

<style scoped src="../../assets/css/pages/conditional-logic.css"></style>
