<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Los flujos de trabajo y las aprobaciones están en todos los planes, incluido Free"
      :mockupHtml="heroMockupHtml"
      blobColorA="#ecfdf3"
      blobColorB="#f5eeff"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo funciona el flujo de aprobación con formularios"
      description="El formulario, el aprobador y lo que pasa después de la decisión están en un solo flujo de trabajo, así ninguna solicitud se pierde entre apps."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="multi-level-approvals"
      eyebrow="Aprobaciones secuenciales y de varios niveles"
      description="La mayoría de las solicitudes necesita más de un sí. Pregunta a los aprobadores en un orden fijo, sube de nivel solo las solicitudes grandes o exige que todos estén de acuerdo."
      :title="patternsTitle"
      :rows="patternRows"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="El paso de Aprobación"
      description="Los aprobadores no deberían tener que iniciar sesión ni buscar contexto para decidir. Un solo paso en el lienzo define quién decide, qué puede elegir y qué ve."
      background="var(--gray-25, #fcfcfd)"
      :title="settingsTitle"
      :mockHtml="settingsMockHtml"
      :pins="settingsPins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Antes y después de la decisión"
      description="El paso de Aprobación está en el mismo lienzo que todos los demás pasos del flujo de trabajo. Así, el trabajo alrededor de la aprobación también puede avanzar solo."
      columns="3"
      :title="aroundTitle"
      :cards="aroundCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Plantillas de formularios de aprobación"
      description="Es más rápido ajustar un ejemplo que funciona que empezar con un lienzo en blanco. Cada plantilla incluye el formulario de solicitud y el flujo de aprobación. Pon a tus propios aprobadores y publica. Los PDF adjuntos requieren el plan Business. Las plantillas están en inglés."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <p class="ap-more">
      Ver todas las
      <NuxtLink :to="lp('/workflow-templates/categories/approvals/')"
        >plantillas de flujos de aprobación (en inglés)</NuxtLink
      >, o lee cómo los
      <NuxtLink :to="lp('/features/workflows/')">flujos de trabajo de Formester (en inglés)</NuxtLink> manejan correos,
      IA, esperas y webhooks.
    </p>

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="ap-more ap-more--after-faq">
      ¿Apruebas solicitudes que incluyen información de salud? Conoce nuestro
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')"
        >creador de formularios que cumple con HIPAA (en inglés)</NuxtLink
      >.
    </p>

    <CtaDark
      badge="Flujos de trabajo en todos los planes"
      heading="Configura hoy tu primer formulario de aprobación"
      description="Empieza con una plantilla de aprobación, agrega a tus aprobadores y pruébala con un envío real antes de publicarla."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { ACCENTS } from '@/constants/workflow-steps'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/flujo-de-aprobacion/'
const META_TITLE = 'Flujo de aprobación con formularios | Formester'
const META_DESCRIPTION =
  'Crea formularios con aprobación. Envía solicitudes a una o varias personas, en orden o a la vez, con botones para aprobar o rechazar por correo. Empieza gratis.'

const GREEN = ACCENTS.approval
const RED = { fg: '#b42318', bg: '#fef3f2' }
const AMBER = ACCENTS.logic

const pill = (text, { fg, bg }) =>
  `<span style='display:inline-block;font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const button = (text, color) =>
  `<span style='display:inline-block;font-size:12px;font-weight:600;color:#fff;background:${color};border-radius:8px;padding:8px 16px;'>${text}</span>`
const answerRow = (label, value) =>
  `<div style='display:flex;justify-content:space-between;gap:12px;font-size:12px;padding:7px 0;border-bottom:1px solid #f2f4f7;'><span style='color:#697586;'>${label}</span><span style='color:#101828;font-weight:500;text-align:right;'>${value}</span></div>`

const node = (accent, label, detail, glyph) => {
  const a = ACCENTS[accent] || accent
  return `<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:10px;padding:9px 11px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><span style='flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:${a.bg};color:${a.fg};font-size:13px;font-weight:700;'>${glyph}</span><span style='display:flex;flex-direction:column;min-width:0;'><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.3;'>${label}</span><span style='font-size:11px;color:#697586;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>${detail}</span></span></div>`
}
const connector = `<div style='width:2px;height:14px;background:#d0d5dd;margin:0 auto;'></div>`
// A narrow node for rows of three side by side: no icon, and the text wraps so it fits a phone screen.
const miniNode = (accent, label, detail) => {
  const a = ACCENTS[accent] || accent
  return `<div style='background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:9px;padding:7px 8px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><div style='font-size:11px;font-weight:600;color:#101828;line-height:1.3;'>${label}</div><div style='font-size:10px;color:#697586;line-height:1.35;overflow-wrap:anywhere;'>${detail}</div></div>`
}
const branchLabel = (text, color) =>
  `<div style='text-align:center;line-height:1;'><span style='font-size:10px;font-weight:600;color:${color};background:#fff;border:1px solid #eaecf0;border-radius:999px;padding:2px 8px;'>${text}</span></div>`
const card = (inner, maxWidth = 520) =>
  `<div style='max-width:${maxWidth}px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:8px;text-align:left;'>${inner}</div>`

// Hero: the email an approver gets, with the answers and one button per outcome.
const heroMockupHtml = `<div style='max-width:500px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;text-align:left;'><div style='padding:14px 18px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><div style='font-size:11px;color:#697586;'>De: finanzas@tuempresa.com</div><div style='font-size:14px;font-weight:600;color:#101828;margin-top:4px;'>Se necesita aprobación: solicitud de compra de Maya Patel</div></div><div style='padding:18px;'><p style='font-size:13px;color:#344054;margin:0 0 10px;'>Hola, Daniel: revisa esta solicitud, por favor.</p>${answerRow('Artículo', '2 escritorios de pie')}${answerRow('Proveedor', 'Office Supply Co.')}${answerRow('Total', 'US$1.240')}${answerRow('Fecha límite', '15 de enero')}<div style='display:flex;gap:8px;margin-top:16px;'>${button('Aprobar', '#067647')}${button('Rechazar', '#dc2626')}</div></div></div>`

const heroBadge = { text: 'Aprobaciones', tag: 'Flujos de trabajo', link: null }
const heroTitle = [
  { text: 'Formularios con flujo de aprobación ', highlight: false, color: '#475467', bold: false },
  { text: 'que llegan a la persona correcta', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Las solicitudes se quedan en la bandeja cuando nadie sabe quién las autoriza. Con el flujo de aprobación de Formester, cada aprobador recibe un correo con los botones Aprobar y Rechazar, y el flujo de trabajo espera la respuesta. Pregunta a una persona, a un gerente y después a finanzas en orden, o a un grupo donde todos deben estar de acuerdo. Sin código y sin otra herramienta.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: '#how-it-works', text: 'Mira cómo funciona', type: 'Secondary', showArrow: false },
]

const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howButtons = [{ link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true }]
const howSteps = [
  {
    title: 'Crea el formulario de solicitud',
    description:
      'Crea un formulario de aprobación del gerente para permisos, gastos, facturas o compras con el editor de arrastrar y soltar, o empieza con una plantilla de aprobación. Pide todo lo que el aprobador necesita para decidir, como el monto y el motivo.',
    rawHtml: stepCard(node('trigger', 'Formulario enviado', 'Solicitud de compra', '&#9889;')),
  },
  {
    title: 'Agrega un paso de Aprobación',
    description:
      'Abre el lienzo del flujo de trabajo y agrega un paso de Aprobación. Indica los aprobadores: escribe un correo, elige a alguien de tu equipo o usa una respuesta del formulario, como un campo Correo del gerente. Luego elige la cuenta de Gmail, Outlook o SMTP desde la que se envía la solicitud.',
    rawHtml: stepCard(
      `<div style='font-size:11px;color:#697586;'>Aprobadores</div><div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('daniel@tuempresa.com', ACCENTS.email)}${pill('@Correo del gerente', ACCENTS.trigger)}</div>`,
    ),
  },
  {
    title: 'El aprobador decide desde el correo',
    description:
      'Hace clic en un botón del correo y confirma en una página web corta, con un comentario si quiere agregarlo. No necesita una cuenta de Formester.',
    rawHtml: stepCard(
      `<div style='font-size:12px;color:#101828;'>Tu respuesta</div><div>${pill('Aprobar', GREEN)}</div><div style='font-size:12px;color:#697586;border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;'>De acuerdo, pero la próxima vez pide al proveedor de siempre.</div>`,
    ),
  },
  {
    title: 'Cada respuesta sigue su propio camino',
    description:
      'Aprobar y Rechazar son ramas separadas en el lienzo. Si se aprueba, avisa por correo a finanzas. Si se rechaza, envía un correo al solicitante con el comentario del aprobador.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('Aprobar &rarr; Correo a finanzas', GREEN)}${pill('Rechazar &rarr; Correo al solicitante', RED)}</div>`,
    ),
  },
]

const settingsTitle = [
  { text: 'Todo sobre la aprobación, ', highlight: false, color: '#475467', bold: false },
  { text: 'en un solo paso', highlight: true, color: '#475467', bold: false },
]
const settingsMockHtml = `<div style='max-width:360px;margin:0 auto;background-color:#fff;background-image:radial-gradient(#e4e7ec 1px,transparent 1px);background-size:16px 16px;border:1px solid #eaecf0;border-radius:16px;padding:18px;box-shadow:0 12px 40px rgba(15,14,26,.08);'>${node('trigger', 'Formulario enviado', 'Hoja de horas', '&#9889;')}${connector}${node('approval', 'Aprobación', 'El gerente revisa la semana', '&#10003;')}<div style='width:2px;height:12px;background:#d0d5dd;margin:0 auto;'></div><div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'><div>${branchLabel('Aprobar', GREEN.fg)}${connector}${miniNode('email', 'Correo', 'Avisar a nómina')}</div><div>${branchLabel('Cambios', AMBER.fg)}${connector}${miniNode('email', 'Correo', 'Enlace para editar')}</div><div>${branchLabel('Rechazar', RED.fg)}${connector}${miniNode('email', 'Correo', 'Avisar al empleado')}</div></div></div>`
const settingsPins = [
  {
    label: 'Aprobadores',
    body: 'Escribe correos, elige personas de tu organización o usa un correo del formulario. Todos los de la lista reciben la solicitud, y decide la primera persona que responde. Cuando todos deben estar de acuerdo, dale a cada persona su propio paso de Aprobación.',
  },
  {
    label: 'Resultados',
    body: 'Aprobar y Rechazar vienen por defecto. Cámbiales el nombre o agrega los tuyos, como Pedir cambios o Preseleccionar. Cada resultado tiene su propio camino.',
  },
  {
    label: 'Correo y página de aprobación',
    body: 'Escribe el asunto y el mensaje, e incluye las respuestas del formulario con @. El aprobador ve el mismo mensaje en la página donde confirma.',
  },
  {
    label: 'Copia en PDF',
    body: 'En el plan Business, adjunta un PDF del envío al correo de aprobación, para que el aprobador tenga la solicitud completa a la vista.',
  },
  {
    label: 'Comentarios',
    body: 'Deja que los aprobadores expliquen su decisión, haz obligatorio el comentario o desactiva los comentarios. Los pasos siguientes pueden usar el comentario con @.',
  },
  {
    label: 'Inicio de sesión',
    body: 'Viene desactivado, así los aprobadores deciden desde el enlace del correo. Actívalo para aceptar respuestas solo de miembros de tu organización que hayan iniciado sesión.',
  },
  {
    label: 'Tu propio remitente',
    body: 'Los correos de aprobación salen de tu cuenta conectada de Gmail, Outlook o SMTP, así los aprobadores ven una dirección que conocen.',
  },
]

const patternsTitle = [
  { text: 'Aprobaciones de varios niveles, ', highlight: false, color: '#475467', bold: false },
  { text: 'en el orden que necesitas', highlight: true, color: '#475467', bold: false },
]
const chainMock = (steps) =>
  card(steps.map((s, i) => (i ? connector : '') + node(s[0], s[1], s[2], s[3])).join(''), 360)
// Three approvers on parallel paths, joined by a Merge that waits for all of them.
const parallelMock = card(
  `${node('trigger', 'Formulario enviado', 'Solicitud de cambio de política', '&#9889;')}${connector}<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'>${[
    'Legal',
    'Finanzas',
    'RR. HH.',
  ]
    .map((who) => `<div>${miniNode('approval', 'Aprobación', who)}</div>`)
    .join(
      '',
    )}</div>${connector}${node('logic', 'Unir ramas', 'Esperar todas las aprobaciones', '&#8627;')}${connector}${node('email', 'Enviar correo', 'Avisar al solicitante', '&#9993;')}`,
  400,
)
const patternRows = [
  {
    kicker: 'Aprobación secuencial',
    title: 'Pregunta a tus aprobadores uno tras otro',
    body: 'Conecta pasos de Aprobación en fila. El segundo aprobador recibe la solicitud solo después de que el primero aprueba, y un rechazo en cualquier nivel puede avisar por correo al solicitante de inmediato.',
    bullets: [
      { text: 'Gerente, luego finanzas, luego el COO' },
      { text: 'Cada nivel tiene sus propios aprobadores y su propio correo' },
    ],
    mediaHtml: chainMock([
      ['trigger', 'Formulario enviado', 'Orden de compra', '&#9889;'],
      ['approval', 'Aprobación', 'Jefe de departamento', '&#10003;'],
      ['approval', 'Aprobación', 'Finanzas', '&#10003;'],
      ['approval', 'Aprobación', 'COO', '&#10003;'],
      ['email', 'Enviar correo', 'Enviar la orden al proveedor', '&#9993;'],
    ]),
  },
  {
    kicker: 'Todos deben aprobar',
    title: 'Pide el sí de todos los aprobadores a la vez',
    body: 'Envía la solicitud a varios aprobadores al mismo tiempo, cada uno en su propio camino, y une los caminos con un paso Unir configurado para esperar a todos. El flujo de trabajo avanza solo cuando todos hayan aprobado. Si alguien rechaza, un paso Detener flujo de trabajo termina la ejecución y retira las solicitudes que siguen pendientes.',
    bullets: [
      { text: 'Sin orden fijo, así nadie espera a la persona anterior' },
      { text: 'Si basta con que decida una sola persona, ponlas a todas en un mismo paso' },
    ],
    mediaHtml: parallelMock,
  },
  {
    kicker: 'Según el monto',
    title: 'Envía las solicitudes grandes a un segundo aprobador',
    body: 'Pon una Condición después de la primera aprobación. Si el total supera tu límite, la solicitud también va a finanzas. Las más pequeñas siguen directo cuando el gerente dice que sí.',
    bullets: [
      { text: 'Crea ramas según cualquier respuesta, como el monto o el departamento' },
      { text: 'Une los caminos antes del correo final' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Aprobación', 'Gerente del empleado', '&#10003;'],
      ['logic', 'Condición', 'Si el total supera US$5.000', '&#8627;'],
      ['approval', 'Aprobación', 'Finanzas', '&#10003;'],
      ['logic', 'Unir ramas', 'Une los dos caminos', '&#8627;'],
      ['email', 'Enviar correo', 'Avisar al solicitante', '&#9993;'],
    ]),
  },
  {
    kicker: 'Devuélvela',
    title: 'Pide cambios en lugar de rechazar',
    body: 'Agrega un resultado Pedir cambios. El flujo de trabajo le envía al solicitante un correo con un enlace para editar sus respuestas, espera la actualización y la devuelve al mismo aprobador.',
    bullets: [
      { text: 'Resultados personalizados, como Pedir cambios' },
      { text: 'Con los enlaces para editar, cada persona corrige sus propias respuestas' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Aprobación', 'Resultado: Pedir cambios', '&#10003;'],
      ['email', 'Enviar correo', 'Enlace para editar al empleado', '&#9993;'],
      ['wait', 'Esperar hasta', 'Que se actualice el envío', '&#9719;'],
      ['approval', 'Aprobación', 'El gerente revisa otra vez', '&#10003;'],
    ]),
  },
  {
    kicker: 'Historial de ejecuciones',
    title: 'Mira quién decidió y cuándo',
    body: 'Cada ejecución registra a quién llegó la solicitud, el resultado, quién lo eligió, su comentario y la hora. Las ejecuciones en espera muestran qué aprobadores aún no han respondido.',
    bullets: [
      { text: 'Filtra las ejecuciones por estado y fecha' },
      { text: 'Guarda el resultado en una columna del envío con un paso Actualizar envío' },
    ],
    mediaHtml: card(
      `<div style='display:flex;justify-content:space-between;font-size:12px;color:#475467;margin-bottom:2px;'><span>Ejecución · Envío n.º 1187</span><span>Ayer, 4:12 p. m.</span></div>${answerRow('Solicitado a', 'daniel@tuempresa.com')}${answerRow('Resultado', pill('Aprobado', GREEN))}${answerRow('Decidido por', 'daniel@tuempresa.com')}${answerRow('Comentario', 'La próxima vez pide al proveedor de siempre.')}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;'>${pill('Esperando la aprobación de finanzas@tuempresa.com', ACCENTS.email)}</div>`,
    ),
  },
]

const aroundTitle = [
  { text: 'Más que un ', highlight: false, color: '#475467', bold: false },
  { text: 'botón de aprobar', highlight: true, color: '#475467', bold: false },
]
const chain = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([accent, label]) => pill(label, ACCENTS[accent]))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const aroundCards = [
  {
    tag: 'IA',
    tagColor: 'violet',
    title: 'Revisa la solicitud antes que una persona',
    body: 'Un paso Agente de IA lee primero las respuestas y los archivos adjuntos. Si falta un documento, una Condición envía un correo al solicitante y el flujo de trabajo espera la actualización. Tu aprobador solo ve solicitudes completas.',
    mockHtml: chain([
      ['ai', 'Revisión con IA'],
      ['logic', '¿Falta algo?'],
      ['email', 'Pedir al solicitante'],
      ['approval', 'Aprobación'],
    ]),
  },
  {
    tag: 'Formularios de seguimiento',
    tagColor: 'blue',
    title: 'Pide más datos después del sí',
    body: 'Después de la aprobación, un paso Enviar formulario puede mandarle al solicitante un segundo formulario por correo, por ejemplo con los datos de pago o de entrega, y esperar hasta que lo llene.',
    mockHtml: chain([
      ['approval', 'Aprobado'],
      ['email', 'Enviar formulario'],
      ['email', 'Confirmar'],
    ]),
  },
  {
    tag: 'Tus sistemas',
    tagColor: 'green',
    title: 'Actualiza otras herramientas cuando se apruebe',
    body: 'Envía las solicitudes aprobadas a tu propio sistema con un paso Webhook, o mándale un SMS al solicitante con tu cuenta de Twilio o AWS SMS. Nada sale antes de la decisión.',
    mockHtml: chain([
      ['approval', 'Aprobado'],
      ['webhook', 'Webhook'],
      ['email', 'SMS'],
    ]),
  },
]

const templatesTitle = [
  { text: 'Empieza con una ', highlight: false, color: '#475467', bold: false },
  { text: 'plantilla de aprobación', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'RR. HH.',
    tagColor: 'violet',
    title: 'Aprobación de permisos y vacaciones',
    body: 'Cada solicitud de tiempo libre va al gerente del empleado. El empleado recibe la decisión, y recursos humanos recibe cada solicitud aprobada en PDF.',
    mockHtml: chain([
      ['trigger', 'Enviado'],
      ['approval', 'Gerente'],
      ['email', 'Empleado + RR. HH.'],
    ]),
    link: lp('/workflow-templates/leave-request-approval/'),
    linkText: 'Plantilla de aprobación de permisos (en inglés)',
  },
  {
    tag: 'Finanzas',
    tagColor: 'green',
    title: 'Aprobación de reembolso de gastos',
    body: 'El gerente aprueba cada reembolso. Los que superan tu límite también van a finanzas, y nómina recibe cada reembolso aprobado.',
    mockHtml: chain([
      ['approval', 'Gerente'],
      ['logic', '¿Supera el límite?'],
      ['approval', 'Finanzas'],
    ]),
    link: lp('/workflow-templates/expense-reimbursement-approval/'),
    linkText: 'Plantilla de aprobación de gastos (en inglés)',
  },
  {
    tag: 'Compras',
    tagColor: 'blue',
    title: 'Aprobación de órdenes de compra',
    body: 'El jefe de departamento, finanzas y el COO aprueban cada orden, uno tras otro. Después, el proveedor recibe la orden de compra en PDF.',
    mockHtml: chain([
      ['approval', 'Jefe'],
      ['approval', 'Finanzas'],
      ['approval', 'COO'],
    ]),
    link: lp('/workflow-templates/purchase-order-approval-workflow/'),
    linkText: 'Plantilla de aprobación de órdenes de compra (en inglés)',
  },
  {
    tag: 'Nómina',
    tagColor: 'amber',
    title: 'Aprobación de hojas de horas con solicitudes de cambios',
    body: 'Los gerentes aprueban, rechazan o devuelven una hoja de horas para que se corrija. Las hojas de horas aprobadas van a nómina en PDF.',
    mockHtml: chain([
      ['approval', 'Gerente'],
      ['wait', 'Corregir y reenviar'],
      ['approval', 'Revisar otra vez'],
    ]),
    link: lp('/workflow-templates/timesheet-approval-with-change-requests/'),
    linkText: 'Plantilla de aprobación de hojas de horas (en inglés)',
  },
  {
    tag: 'Presupuestos',
    tagColor: 'rose',
    title: 'Formulario de aprobación de presupuesto',
    body: 'Un formulario de solicitud de presupuesto listo para usar. Agrega un paso de Aprobación para enviar cada solicitud por correo al responsable del presupuesto.',
    mockHtml: chain([
      ['trigger', 'Solicitud de presupuesto'],
      ['approval', 'Responsable del presupuesto'],
    ]),
    link: lp('/templates/budget-approval-form-35164/'),
    linkText: 'Formulario de aprobación de presupuesto (en inglés)',
  },
  {
    tag: 'Soporte',
    tagColor: 'blue',
    title: 'Aprobación de reembolsos por devoluciones',
    body: 'Las solicitudes fuera de tu plazo de devolución reciben una respuesta amable. Las demás van a tu responsable de soporte para que las apruebe o rechace.',
    mockHtml: chain([
      ['logic', '¿Dentro del plazo?'],
      ['approval', 'Responsable de soporte'],
      ['email', 'Cliente'],
    ]),
    link: lp('/workflow-templates/refund-and-return-request-approval/'),
    linkText: 'Plantilla de aprobación de reembolsos (en inglés)',
  },
]

const faqTitle = [
  { text: 'Preguntas sobre el flujo de aprobación con formularios', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: '¿Qué es un flujo de aprobación con formularios?',
    body: 'Es un conjunto de pasos que lleva el envío de un formulario a alguien para que decida y luego actúa según la respuesta. En Formester, el formulario inicia el flujo de trabajo, un paso de Aprobación envía un correo al aprobador y cada resultado, como Aprobar o Rechazar, ejecuta sus propios pasos siguientes.',
  },
  {
    id: 2,
    header: '¿Qué son los pasos de aprobación en un proceso de aprobación?',
    body: 'Un paso de aprobación es el punto donde una solicitud se detiene y espera a que alguien decida. Indica quién decide, qué opciones tiene (como aprobar, rechazar o pedir cambios) y qué pasa después de cada opción. Una solicitud de compra puede tener dos: primero el gerente y luego finanzas para montos grandes.',
  },
  {
    id: 3,
    header: '¿Los aprobadores necesitan una cuenta de Formester?',
    body: 'No. Los aprobadores hacen clic en un botón del correo y confirman en una página web. Si quieres que respondan solo miembros de tu organización que hayan iniciado sesión, activa “Exigir que los aprobadores inicien sesión” en ese paso.',
  },
  {
    id: 4,
    header: '¿Puedo configurar aprobaciones secuenciales o de varios niveles?',
    body: 'Sí. Conecta pasos de Aprobación uno tras otro, por ejemplo un gerente, luego finanzas y luego el COO. El siguiente aprobador recibe la solicitud solo después de que el anterior aprueba, y un rechazo en cualquier nivel puede volver directo al solicitante. También puedes agregar una Condición para que solo algunas solicitudes, como las compras grandes, pasen al siguiente nivel.',
  },
  {
    id: 5,
    header: '¿Una solicitud puede tener más de un aprobador?',
    body: 'Sí. Si basta con que decida una sola persona, ponlas a todas en un mismo paso de Aprobación: todas reciben el correo, la primera respuesta decide y quien abra el enlace después ve quién ya respondió. Si todos deben aprobar, dale a cada persona su propio paso de Aprobación, ya sea uno tras otro o en caminos paralelos unidos por un paso Unir que espera a todos. Agrega un paso Detener flujo de trabajo en cada camino de Rechazar para que un solo rechazo termine la solicitud.',
  },
  {
    id: 6,
    header: '¿El aprobador puede dejar un comentario?',
    body: 'Sí. Tú eliges si el comentario es opcional, obligatorio o está desactivado. Los pasos siguientes pueden incluir el comentario, así un correo de rechazo puede explicarle el motivo al solicitante.',
  },
  {
    id: 7,
    header: '¿Qué pasa si un aprobador no responde?',
    body: 'La solicitud espera hasta que alguien responda. El paso de Aprobación todavía no envía recordatorios ni vence por sí solo, así que conviene poner a un aprobador suplente en el mismo paso. Puedes ver todas las ejecuciones en espera en el historial de ejecuciones.',
  },
  {
    id: 8,
    header: '¿Se puede aprobar desde Slack?',
    body: 'Desde un flujo de trabajo, todavía no. Las aprobaciones de los flujos de trabajo se responden desde el enlace del correo. La app de Formester para Slack tiene sus propias aprobaciones para los formularios que se llenan en Slack, que funcionan aparte de los flujos de trabajo.',
  },
  {
    id: 9,
    header: '¿Es gratis?',
    body: 'Sí. Los flujos de trabajo y el paso de Aprobación están en todos los planes, incluido Free. Cada plan incluye una cantidad fija de ejecuciones de flujos de trabajo al mes, y el medidor Ejecuciones de flujos de trabajo en la página de uso de tu plan muestra cuántas te quedan. Una ejecución cuenta una sola vez, sin importar cuántos aprobadores tenga, y las ejecuciones de prueba desde el editor no se cuentan. Cuando llegas a tu límite, los envíos nuevos no inician una ejecución hasta tu próximo período de facturación. Adjuntar un PDF del envío a un correo requiere el plan Business. Los correos de aprobación salen de tu propia cuenta de Gmail, Outlook o SMTP, que puedes conectar en cualquier plan.',
  },
  {
    id: 10,
    header: '¿Se pueden hacer aprobaciones en Google Forms o Microsoft Forms?',
    body: 'No por sí solos. Google Forms necesita una extensión de terceros, y Microsoft Forms necesita un flujo aparte en Power Automate. En Formester, el formulario y el flujo de aprobación están en la misma app.',
  },
]

const ctaButtons = [{ link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true }]

useLocalizedHead()
useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Funciones', item: 'https://formester.com/es/funciones/' },
      { '@type': 'ListItem', position: 3, name: 'Aprobaciones', item: PAGE_URL },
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

<style scoped src="../../assets/css/pages/approvals.css"></style>
