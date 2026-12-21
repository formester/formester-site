<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="El plan Free incluye generación de exámenes y calificación automática, con respuestas ilimitadas. Sin tarjeta de crédito."
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#ecfdf3"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos confían en nosotros en todo el mundo`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Dónde falla la evaluación"
      :description="problemDescription"
      columns="3"
      :title="problemTitle"
      :cards="problemCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Qué es"
      description="Una herramienta para corregir exámenes con IA evalúa el trabajo de los estudiantes con ayuda de la inteligencia artificial. En Formester, ese ciclo tiene cuatro partes, y la corrección empieza antes de que el primer estudiante se siente a responder."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="categoryTitle"
      :cards="categoryCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="how-grading-works"
      eyebrow="Plataforma"
      :title="platformTitle"
      :rows="platformRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Casos de uso"
      description="El mismo ciclo sirve para un parcial, una verificación de cumplimiento, una prueba de habilidades o un repaso semanal de conceptos."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Cuatro pasos del material a las notas"
      description="Sin proyectos de configuración. Agrega tu material, revisa el borrador, comparte el enlace y revisa los resultados."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Comparación"
      colUs="Formester"
      colThem="Formulario más corrección en hoja de cálculo"
      colThem2="Generador de preguntas con IA independiente"
      :title="compareTitle"
      :rows="compareRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Puntos de partida para evaluar"
      description="Elige el examen que ya tienes pendiente, agrega el material y deja que Formester lo redacte con su clave de respuestas."
      columns="3"
      :title="startTitle"
      :cards="startCards"
      class="page-component-item"
    />

    <StatsBanner eyebrow="Planes" heading="La corrección empieza en el plan gratuito" :stats="planStats" />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Plan gratuito, respuestas ilimitadas"
      heading="Aplica el examen el viernes. Ve los resultados antes del lunes."
      description="Crea el examen a partir de tu material, deja que las preguntas objetivas se califiquen solas y revisa las respuestas escritas con ayuda de la IA en lugar de enfrentarte a una pila de exámenes sin corregir. Tus estudiantes reciben retroalimentación cuando todavía puede cambiar algo."
      trustText="El plan Free incluye generación de exámenes y calificación automática. Sin tarjeta de crédito."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/corregir-examenes-con-ia/'
const META_TITLE = 'Corregir exámenes con IA: crea y califica tests | Formester'
const META_DESCRIPTION =
  'Corregir exámenes con IA: genera el examen con su clave desde un PDF o un prompt, califica al enviar y la IA sugiere notas. Empieza gratis.'

// Shared mock styles. Mockups are inline HTML so they render without image assets.
const CARD = `background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);`
const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const GREEN = ['#027a48', '#ecfdf3']
const RED = ['#b42318', '#fef3f2']
const AMBER = ['#b54708', '#fffaeb']
const BLUE = ['#175cd3', '#eff8ff']
const VIOLET = ['#6434d0', '#f0ebfa']
const GRAY = ['#475467', '#f2f4f7']

const row = (label, status) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:9px;padding:8px 10px;'><span>${label}</span>${status}</div>`
const option = (label, correct) =>
  `<div style='display:flex;align-items:center;gap:8px;font-size:11px;color:#344054;border:1px solid ${correct ? '#a6f4c5' : '#eaecf0'};background:${correct ? '#ecfdf3' : '#fff'};border-radius:8px;padding:6px 9px;'><span style='width:12px;height:12px;flex-shrink:0;border-radius:50%;border:2px solid ${correct ? '#027a48' : '#d0d5dd'};background:${correct ? '#027a48' : 'transparent'};'></span>${label}</div>`
const modelAnswer = (text) =>
  `<div style='font-size:11px;color:#475467;background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:7px 9px;line-height:1.4;'><b style='color:#6434d0;'>Respuesta modelo:</b> ${text}</div>`
const approveBar = `<div style='display:flex;gap:6px;'><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#fff;background:#6434d0;border-radius:999px;padding:6px;'>Aprobar</span><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#344054;border:1px solid #d0d5dd;border-radius:999px;padding:6px;'>Ajustar</span></div>`

// Generated test beside the results view with one AI-suggested written score.
const testMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Quiz de fotosíntesis</span>${pill('Generado', ...VIOLET)}</div><div style='font-size:11px;font-weight:600;color:#101828;'>1. ¿Dónde ocurre la fotosíntesis? <span style='color:#697586;font-weight:400;'>(1 pto.)</span></div>${option('Mitocondria', false)}${option('Cloroplasto', true)}${option('Núcleo', false)}<div style='font-size:11px;font-weight:600;color:#101828;margin-top:2px;'>2. ¿Por qué las hojas necesitan luz? <span style='color:#697586;font-weight:400;'>(3 ptos.)</span></div>${modelAnswer('La energía de la luz impulsa la conversión de CO₂ y agua en glucosa.')}</div>`
const resultsMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Resultados · Priya S.</span>${pill('3 / 4', ...GREEN)}</div>${row('P1 · Opción múltiple', pill('Calificada automáticamente 1/1', ...GREEN))}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>P2 · Respuesta corta</span>${pill('La IA sugiere 2/3', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>“La luz le da a la planta energía para hacer alimento a partir del agua.”</div>${approveBar}</div></div>`
const heroMockupHtml = `<div style='display:flex;align-items:flex-start;justify-content:center;gap:14px;flex-wrap:wrap;max-width:560px;margin:0 auto;'>${testMock}${resultsMock}</div>`

const heroBadge = { text: 'Corregir exámenes con IA', tag: 'Free', link: null }
const heroTitle = [
  { text: 'Corregir exámenes con IA: crea el examen ', highlight: false, color: '#475467', bold: false },
  { text: 'y califícalo también', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Para corregir exámenes con IA, sube el capítulo, la política o tus apuntes. Formester arma el examen con su clave de respuestas, califica las preguntas objetivas en cuanto los estudiantes envían y sugiere notas para las respuestas escritas según tu respuesta modelo. Tú revisas, ajustas y publicas. Corregir deja de ser tu segundo turno de trabajo.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Crear un examen gratis', type: 'Primary', showArrow: true },
  { link: '#how-grading-works', text: 'Ver cómo funciona la corrección', type: 'Secondary', showArrow: false },
]

const problemTitle = [
  { text: 'El examen es la parte fácil. ', highlight: false, color: '#475467', bold: false },
  { text: 'Lo difícil es corregirlo.', highlight: true, color: '#475467', bold: false },
]
const problemDescription =
  'Crear un examen justo lleva una tarde. Corregir treinta copias lleva el fin de semana. Cuando los resultados llegan a los estudiantes, la clase ya siguió adelante. La mayoría de las herramientas resuelven solo la mitad: los generadores de exámenes te dejan la corrección a ti, y los formularios te dejan con una hoja de cálculo.'
const problemCards = [
  {
    tag: 'Clave de respuestas',
    tagColor: 'violet',
    title: 'La clave de respuestas es otra tarea aparte',
    body: 'Las preguntas se escriben en un documento y la clave en otro, y con cada edición los dos se desajustan.',
  },
  {
    tag: 'Repetición',
    tagColor: 'amber',
    title: 'Corregir preguntas objetivas es pura repetición',
    body: 'Las respuestas de opción múltiple y de verdadero o falso no necesitan el criterio de un docente. Necesitan una clave y una máquina.',
  },
  {
    tag: 'Respuestas escritas',
    tagColor: 'rose',
    title: 'Las respuestas escritas son las que más esperan',
    body: 'Las respuestas cortas son las que más información dan y las que más tiempo llevan, así que se califican al final o con prisa.',
  },
  {
    tag: 'Retroalimentación tardía',
    tagColor: 'blue',
    title: 'La retroalimentación llega cuando ya no ayuda',
    body: 'Una nota que se devuelve una semana después solo confirma lo que pasó. No cambia lo que el estudiante hará después.',
  },
  {
    tag: 'Copiar y pegar',
    tagColor: 'green',
    title: 'Los resultados están en el lugar equivocado',
    body: 'Las notas terminan copiadas a mano en un libro de calificaciones o LMS, fila por fila.',
  },
]

const categoryTitle = [
  { text: 'Corregir con IA cubre todo el ciclo, ', highlight: false, color: '#475467', bold: false },
  { text: 'no solo la nota', highlight: true, color: '#475467', bold: false },
]
const categoryCards = [
  {
    tag: 'Paso 1',
    tagColor: 'violet',
    title: 'Crear',
    body: 'Genera el examen a partir de tu material, con preguntas, puntos y clave de respuestas escritos a la vez.',
  },
  {
    tag: 'Paso 2',
    tagColor: 'green',
    title: 'Calificar',
    body: 'Las preguntas objetivas se califican automáticamente al enviar. Los estudiantes pueden ver retroalimentación al instante si lo permites.',
  },
  {
    tag: 'Paso 3',
    tagColor: 'amber',
    title: 'Revisar',
    body: 'La IA lee las respuestas escritas frente a tu respuesta modelo y sugiere una nota. Tú la apruebas o la cambias antes de que los resultados sean definitivos.',
  },
  {
    tag: 'Paso 4',
    tagColor: 'blue',
    title: 'Actuar',
    body: 'Dirige a los estudiantes según su nota, envía los resultados a donde corresponden y ve qué preguntas falló todo el grupo.',
  },
]

const platformTitle = [
  { text: 'Del material de estudio a los resultados calificados ', highlight: false, color: '#475467', bold: false },
  { text: 'en un solo lugar', highlight: true, color: '#475467', bold: false },
]
const media = (inner) =>
  `<div style='max-width:460px;margin:0 auto;${CARD}padding:18px;display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const chip = (label) =>
  `<span style='font-size:12px;font-weight:600;color:#344054;background:#f9fafb;border:1px solid #eaecf0;border-radius:9px;padding:7px 11px;'>${label}</span>`
const branch = (label, target, colors) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-left:3px solid ${colors[0]};border-radius:9px;padding:9px 11px;'><span>${label}</span>${pill(target, ...colors)}</div>`
const bar = (label, pct, color) =>
  `<div style='display:flex;flex-direction:column;gap:4px;'><div style='display:flex;justify-content:space-between;font-size:11px;color:#344054;'><span>${label}</span><span>${pct} % correcto</span></div><div style='height:7px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:${pct}%;height:100%;background:${color};border-radius:999px;'></div></div></div>`

const platformRows = [
  {
    kicker: 'Generar',
    title: 'Genera el examen a partir de lo que ya enseñas',
    body: 'Parte de un PDF, DOCX, PPTX o archivo de texto, pega tus apuntes, escribe un prompt o indica una URL o un video de clase. Formester redacta el examen en segundos, en más de 180 idiomas.',
    bullets: [
      {
        text: 'Opción múltiple, verdadero o falso, completar espacios, relacionar columnas, numérica, respuesta corta y respuesta abierta',
      },
      { text: 'Combina tipos de pregunta en un mismo examen, con puntos por pregunta' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Material</div><div style='display:flex;gap:8px;flex-wrap:wrap;'>${chip('&#128196; Capítulo 4.pdf')}${chip('Diapositivas.pptx')}${chip('URL')}${chip('Video de clase')}</div><div style='font-size:12px;color:#475467;margin-top:4px;'>Redactado en segundos</div>${row('12 de opción múltiple', pill('12 ptos.', ...VIOLET))}${row('4 de completar espacios', pill('4 ptos.', ...VIOLET))}${row('2 de respuesta corta', pill('6 ptos.', ...VIOLET))}`,
    ),
  },
  {
    kicker: 'Clave de respuestas',
    title: 'La clave de respuestas se arma a medida que se escriben las preguntas',
    body: 'La IA define la clave mientras redacta cada pregunta, escribe distractores plausibles en lugar de opciones de relleno y da a las preguntas de respuesta corta una respuesta modelo con la que calificar. Cada borrador llega al editor. La IA produce el primer borrador, tu criterio produce el examen.',
    bullets: [
      { text: 'Reescribe una pregunta, cambia un distractor o modifica la dificultad' },
      { text: 'Regenera una sola pregunta o cambia la clave directamente' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#101828;'><span>P3 · ¿Qué gas absorben las plantas?</span>${pill('Editable', ...GRAY)}</div>${option('Oxígeno', false)}${option('Dióxido de carbono', true)}${option('Nitrógeno', false)}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('&#8635; Regenerar pregunta', ...VIOLET)}${pill('Dificultad: media', ...BLUE)}${pill('Clave lista', ...GREEN)}</div>`,
    ),
  },
  {
    kicker: 'Calificación automática',
    title: 'Las preguntas objetivas se califican solas',
    body: 'Asigna puntos a cada respuesta y los totales se calculan en tiempo real. Cuando un estudiante envía, las preguntas de opción múltiple, verdadero o falso, completar espacios, relacionar columnas y numéricas ya están calificadas. Activa la retroalimentación en tiempo real para mostrar a los estudiantes qué respondieron bien mientras avanzan, o retén los resultados hasta que los publiques.',
    bullets: [
      { text: 'Totales calculados en tiempo real' },
      { text: 'Retroalimentación al instante, o resultados al publicarlos' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Enviado hace 2 min</span>${pill('16 / 18', ...GREEN)}</div>${row('P1 · Opción múltiple', pill('Correcta', ...GREEN))}${row('P2 · Verdadero o falso', pill('Correcta', ...GREEN))}${row('P3 · Completar espacios', pill('Incorrecta', ...RED))}${row('P4 · Numérica', pill('Correcta', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Revisión con ayuda de IA',
    title: 'La IA revisa las respuestas escritas, tú decides',
    body: 'Para las respuestas cortas y abiertas, la revisión con ayuda de IA sugiere una nota según la respuesta modelo y los puntos que definiste. Revisa la sugerencia, ajústala si tu criterio es distinto y publica los resultados cuando estés listo. La parte de la corrección que antes esperaba al fin de semana se convierte en una cola de revisión.',
    bullets: [
      { text: 'Calificadas según tu respuesta modelo' },
      { text: 'La nota final siempre es una decisión humana' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Cola de revisión</span>${pill('Faltan 7', ...AMBER)}</div>${modelAnswer('La oferta sube cuando sube el precio porque los productores pueden ganar más por unidad.')}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>Arjun M.</span>${pill('La IA sugiere 3/4', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>“Con precios más altos los vendedores ganan más dinero, así que producen más.”</div>${approveBar}</div>`,
    ),
  },
  {
    kicker: 'Ventana del examen',
    title: 'Aplica el examen con reglas como las de un salón de clases real',
    body: 'Define las reglas antes de enviar el enlace, para que el examen se desarrolle como lo harías en el salón.',
    bullets: [
      { text: 'Define un límite de tiempo y una nota mínima para aprobar' },
      { text: 'Abre y cierra el examen en un horario y limita el total de envíos' },
      { text: 'Verifica los correos de quienes responden y bloquea el spam antes de que ocupe un lugar' },
      { text: 'Aplica el examen sin conexión; los envíos se ponen en cola y se sincronizan cuando vuelve la conexión' },
    ],
    mediaHtml: media(
      `${row('Límite de tiempo', pill('40 min', ...BLUE))}${row('Nota para aprobar', pill('60 %', ...VIOLET))}${row('Abre · Cierra', pill('Vie 9:00 · Vie 17:00', ...GRAY))}${row('Verificación de correo', pill('Activada', ...GREEN))}${row('Modo sin conexión', pill('Activado', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Dirección según la nota',
    title: 'Dirige a cada estudiante según su nota, automáticamente',
    body: 'Usa lógica condicional para enviar a cada persona al siguiente paso correcto en cuanto envía el examen.',
    bullets: [
      { text: 'Por debajo de la nota mínima: una página de refuerzo o un camino para repetir el examen' },
      { text: 'Aprobó: un certificado generado a partir del resultado' },
      { text: 'Rango más alto: el siguiente módulo o el material avanzado' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Después de enviar</div>${branch('Nota menor a 60 %', 'Refuerzo', RED)}${branch('Nota de 60 % a 89 %', 'Certificado', GREEN)}${branch('Nota de 90 % o más', 'Siguiente módulo', VIOLET)}`,
    ),
  },
  {
    kicker: 'Resultados',
    title: 'Resultados donde los necesitas',
    body: 'Revisa cada respuesta en la pestaña de resultados, con resúmenes por campo que muestran cómo le fue a cada pregunta. Exporta los resultados como CSV, sincronízalos con Google Sheets o envía las notas a tu LMS o libro de calificaciones mediante la API REST y los webhooks. Conecta Formester a un asistente de IA a través del servidor MCP y pregunta qué preguntas hicieron tropezar a más estudiantes este período.',
    bullets: [
      { text: 'CSV, Google Sheets, API REST y webhooks' },
      { text: 'Servidor MCP para hacerle preguntas a tus resultados' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Análisis por pregunta · 28 estudiantes</div>${bar('P1 · Cloroplasto', 93, '#12b76a')}${bar('P3 · Dióxido de carbono', 71, '#6434d0')}${bar('P7 · Reacción luminosa', 32, '#f04438')}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('Sheets sincronizado', ...GREEN)}${pill('Webhook enviado', ...BLUE)}${pill('CSV', ...GRAY)}</div>`,
    ),
  },
  {
    kicker: 'Privacidad',
    title: 'Los datos de los estudiantes siguen siendo de los estudiantes',
    body: 'Las respuestas de los exámenes no se usan para entrenar modelos de IA, hacer publicidad ni alimentar analíticas. Formester lo establece en su acuerdo de procesamiento de datos (DPA) y describe su manejo como compatible con el RGPD, el RGPD del Reino Unido y la CCPA, con cifrado en tránsito y en reposo.',
    bullets: [
      { text: 'Sin entrenamiento con las respuestas de los exámenes' },
      { text: 'Cifrado en tránsito y en reposo' },
    ],
    mediaHtml: media(
      `${row('Usadas para entrenar modelos de IA', pill('Nunca', ...GREEN))}${row('Usadas para publicidad o analíticas', pill('Nunca', ...GREEN))}${row('Cifrado', pill('En tránsito y en reposo', ...BLUE))}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;'>${chip('RGPD')}${chip('RGPD del Reino Unido')}${chip('CCPA')}</div>`,
    ),
  },
]

const useCasesTitle = [
  { text: 'Corregir con IA más allá del salón de clases, ', highlight: false, color: '#475467', bold: false },
  { text: 'también', highlight: true, color: '#475467', bold: false },
]
const flow = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([label, colors]) => pill(label, ...colors))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const useCaseCards = [
  {
    tag: 'Docentes y profesores',
    tagColor: 'violet',
    title: 'Sube el capítulo que acabas de enseñar',
    body: 'Genera un parcial a partir del capítulo o las diapositivas, revisa el borrador y la clave, y comparte el enlace. Las preguntas objetivas se califican al enviar, las respuestas escritas llegan con notas sugeridas y los resultados por pregunta muestran qué volver a explicar el lunes.',
    mockHtml: flow([
      ['Capítulo subido', VIOLET],
      ['Examen con clave', BLUE],
      ['Los estudiantes envían', AMBER],
      ['Notas listas', GREEN],
    ]),
  },
  {
    tag: 'Capacitación corporativa (L&D)',
    tagColor: 'blue',
    title: 'Convierte la política que nadie lee en un examen que se califica solo',
    body: 'Sube la política de cumplimiento o de seguridad y genera un examen escrito a partir del propio documento. Califícalo automáticamente, define la nota mínima y envía el resultado de aprobado o reprobado a tu LMS mediante la API en lugar de perseguir a la gente por correo.',
    mockHtml: flow([
      ['Política subida', VIOLET],
      ['Examen de cumplimiento', BLUE],
      ['Los empleados envían', AMBER],
      ['Aprobado o reprobado al LMS', GREEN],
    ]),
  },
  {
    tag: 'Reclutadores y equipos de contratación',
    tagColor: 'amber',
    title: 'Evalúa habilidades antes de la ronda de entrevistas',
    body: 'Crea un examen específico para el puesto a partir de la descripción del cargo. Califica al instante las preguntas objetivas, usa la revisión con ayuda de IA en las respuestas cortas y arma tu lista de finalistas desde una sola vista de resultados.',
    mockHtml: flow([
      ['Descripción del puesto', VIOLET],
      ['Prueba de habilidades', BLUE],
      ['Los candidatos envían', AMBER],
      ['Lista de finalistas', GREEN],
    ]),
  },
  {
    tag: 'Coaches y bootcamps',
    tagColor: 'green',
    title: 'Comprueba la comprensión cada semana, en minutos',
    body: 'Convierte los apuntes de la sesión de la semana en un repaso corto de conceptos. Compártelo en el chat del grupo, mira cómo se completa en vivo y detecta a quienes fallaron el mismo concepto antes de la siguiente sesión.',
    mockHtml: flow([
      ['Apuntes pegados', VIOLET],
      ['Repaso de conceptos', BLUE],
      ['Los alumnos envían', AMBER],
      ['Vacíos a la vista', GREEN],
    ]),
  },
]

const howButtons = [{ link: SIGN_UP_URL, text: 'Crear un examen gratis', type: 'Primary', showArrow: true }]
const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howSteps = [
  {
    title: 'Agrega tu material',
    description:
      'Sube el capítulo, las diapositivas, la política o los apuntes, o escribe un prompt que describa el examen.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('PDF', ...VIOLET)}${pill('Diapositivas', ...BLUE)}${pill('Apuntes', ...GREEN)}${pill('Prompt', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Revisa el borrador',
    description:
      'Revisa las preguntas, los distractores, las respuestas modelo, los puntos y la clave de respuestas. Edita lo que quieras, regenera lo que no te guste y define el límite de tiempo y la nota mínima.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('18 preguntas', ...VIOLET)}${pill('Clave lista', ...GREEN)}${pill('40 min', ...BLUE)}${pill('Aprobar con 60 %', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Comparte el examen',
    description:
      'Envía el enlace o el código QR, define la ventana del examen y deja que los estudiantes respondan desde cualquier dispositivo, con o sin conexión.',
    rawHtml: stepCard(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#101828;'><span>formester.com/f/bio-midterm</span>${pill('Abierto', ...GREEN)}</div>`,
    ),
  },
  {
    title: 'Revisa y publica',
    description:
      'Las notas de las preguntas objetivas ya están calculadas. Repasa las notas sugeridas por la IA para las respuestas escritas, ajusta donde haga falta y exporta o sincroniza los resultados.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('28 calificados automáticamente', ...GREEN)}${pill('6 por revisar', ...AMBER)}${pill('Sheets sincronizado', ...BLUE)}</div>`,
    ),
  },
]

const compareTitle = [
  { text: 'Formester frente a formularios, hojas de cálculo ', highlight: false, color: '#475467', bold: false },
  { text: 'y generadores de preguntas', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Examen creado a partir de tu material',
    us: 'Sí: PDF, diapositivas, documentos, prompts, URL y video',
    them: 'No, escribes cada pregunta',
    them2: 'Sí',
  },
  {
    feature: 'Clave de respuestas',
    us: 'Se arma al escribir las preguntas y se edita directamente',
    them: 'Se mantiene a mano, por separado',
    them2: 'Con frecuencia, una exportación aparte',
  },
  {
    feature: 'Calificación automática de preguntas objetivas',
    us: 'Al enviar, con totales en tiempo real',
    them: 'Trabajo manual o con fórmulas',
    them2: 'Varía, a menudo limitada',
  },
  {
    feature: 'Calificación de respuestas escritas',
    us: 'La IA sugiere una nota, tú la apruebas o la cambias',
    them: 'Totalmente manual',
    them2: 'Normalmente no se incluye',
  },
  {
    feature: 'Momento de la retroalimentación',
    us: 'Al instante si lo permites, o al publicar',
    them: 'Días después',
    them2: 'Depende de tu proceso',
  },
  {
    feature: 'Seguimiento según la nota',
    us: 'Refuerzo, certificado o siguiente módulo según la nota',
    them: 'Manual',
    them2: 'No incluido',
  },
  {
    feature: 'Resultados al libro de calificaciones o LMS',
    us: 'Sheets, CSV, API REST, webhooks',
    them: 'Copiar y pegar',
    them2: 'Solo exportación',
  },
  {
    feature: 'Exámenes sin conexión',
    us: 'Sí, los envíos se ponen en cola y se sincronizan',
    them: 'Papel como respaldo',
    them2: 'Rara vez',
  },
  {
    feature: 'Costo para empezar',
    us: 'Gratis, respuestas ilimitadas',
    them: 'Gratis, más tus tardes',
    them2: 'Plan gratuito con frecuencia limitado',
  },
]

const startTitle = [
  { text: 'Empieza por el examen ', highlight: false, color: '#475467', bold: false },
  { text: 'que ya tienes pendiente', highlight: true, color: '#475467', bold: false },
]
const startCards = [
  {
    tag: 'Docentes',
    tagColor: 'violet',
    title: 'Parcial a partir de un capítulo',
    body: 'Sube la lectura y obtén un examen de formato mixto con su clave.',
  },
  {
    tag: 'L&D',
    tagColor: 'blue',
    title: 'Examen de cumplimiento a partir de una política',
    body: 'Genéralo desde el documento y define la nota mínima.',
  },
  {
    tag: 'Contratación',
    tagColor: 'amber',
    title: 'Prueba de habilidades a partir de una descripción de puesto',
    body: 'Preguntas objetivas más respuestas cortas revisadas con IA.',
  },
  {
    tag: 'Coaching',
    tagColor: 'green',
    title: 'Repaso semanal de conceptos a partir de los apuntes de la sesión',
    body: 'Un quiz corto que tus alumnos terminan en minutos.',
  },
  {
    tag: 'Práctica',
    tagColor: 'rose',
    title: 'Examen de práctica a partir de apuntes de clase',
    body: 'Con explicaciones, para que los estudiantes lo repitan.',
    link: lp('/ai-quiz-maker/'),
    linkText: 'Prueba nuestro creador de quizzes con IA gratis',
  },
]

const planStats = [
  { value: 'Free', label: 'generación de exámenes y calificación automática' },
  { value: 'Ilimitadas', label: 'respuestas de examen en Free' },
  { value: '2 a 50', label: 'generaciones con IA al día, de Free a Business' },
  { value: 'Business', label: 'API REST para tu libro de calificaciones o LMS' },
]

const faqTitle = [{ text: 'Preguntas frecuentes', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: '¿Qué es una herramienta para corregir exámenes con IA?',
    body: 'Una herramienta para corregir exámenes con IA usa inteligencia artificial para evaluar el trabajo de los estudiantes, como quizzes, exámenes y respuestas escritas. En Formester, la IA también ayuda a crear la evaluación: redacta las preguntas y la clave de respuestas a partir de tu material, califica automáticamente las preguntas objetivas y sugiere notas para las respuestas escritas que un docente revisa.',
  },
  {
    id: 2,
    header: '¿Qué tipos de pregunta se califican automáticamente?',
    body: 'Las preguntas de opción múltiple, verdadero o falso, completar espacios, relacionar columnas y numéricas se califican con la clave de respuestas en el momento en que el estudiante envía. Los totales se calculan en tiempo real.',
  },
  {
    id: 3,
    header: '¿Cómo funciona la corrección con IA para respuestas cortas y abiertas?',
    body: 'Tú defines una respuesta modelo y los puntos de la pregunta. La revisión con ayuda de IA lee cada respuesta frente a esa respuesta modelo y sugiere una nota. Puedes aprobar la sugerencia o cambiarla antes de publicar los resultados, así que la nota final siempre es una decisión humana.',
  },
  {
    id: 4,
    header: '¿Puedo editar las preguntas y la clave de respuestas que crea la IA?',
    body: 'Sí. Cada examen generado es un borrador en el editor. Reescribe preguntas, cambia la dificultad, cambia distractores, regenera preguntas individuales y modifica la clave de respuestas directamente.',
  },
  {
    id: 5,
    header: '¿Los estudiantes pueden recibir retroalimentación de inmediato?',
    body: 'Sí, si así lo eliges. La retroalimentación en tiempo real puede mostrar a los estudiantes si una respuesta es correcta mientras responden, y la dirección según la nota puede enviarlos a un refuerzo, a un certificado o al siguiente módulo según su resultado. También puedes retener todos los resultados hasta que los publiques.',
  },
  {
    id: 6,
    header: '¿Cómo llegan las notas a mi libro de calificaciones o LMS?',
    body: 'Exporta los resultados como CSV, sincronízalos con Google Sheets o envía las notas mediante la API REST y los webhooks, disponibles en el plan Business. No hay que copiar y pegar.',
  },
  {
    id: 7,
    header: '¿Se puede aplicar un examen sin internet?',
    body: 'Sí. Con el modo sin conexión activado, los estudiantes pueden completar el examen sin conexión. Los envíos se ponen en cola en el dispositivo y se sincronizan cuando vuelve la conexión.',
  },
  {
    id: 8,
    header: '¿Se usan los datos de los estudiantes para entrenar modelos de IA?',
    body: 'No. Formester establece en su acuerdo de procesamiento de datos (DPA) que los datos de los clientes, incluidas las respuestas de los exámenes, no se usan para analíticas, publicidad, marketing ni entrenamiento de productos.',
  },
  {
    id: 9,
    header: '¿Se puede empezar gratis?',
    body: 'Sí. El plan gratuito incluye generación de exámenes y calificación automática con respuestas ilimitadas. La generación con IA tiene un límite diario que aumenta en los planes de pago, y la dirección avanzada según la nota y el acceso a la API están en los planes de pago, como se muestra en la página de precios.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Crear un examen gratis', type: 'Primary', showArrow: true },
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
    '@type': 'SoftwareApplication',
    name: 'Formester, corregir exámenes con IA',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, Android, iOS',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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
