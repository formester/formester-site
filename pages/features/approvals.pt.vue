<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Fluxos de trabalho e aprovações estão em todos os planos, inclusive no Free"
      :mockupHtml="heroMockupHtml"
      blobColorA="#ecfdf3"
      blobColorB="#f5eeff"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como funciona um formulário com fluxo de aprovação"
      description="O formulário, quem aprova e o que acontece depois da decisão ficam em um só fluxo de trabalho, e nenhum pedido se perde entre um app e outro."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="multi-level-approvals"
      eyebrow="Aprovação em vários níveis e em sequência"
      description="A maioria dos pedidos precisa de mais de um sim. Consulte os aprovadores em uma ordem definida, mande só os pedidos grandes para o próximo nível ou exija que todos concordem."
      :title="patternsTitle"
      :rows="patternRows"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="A etapa de Aprovação"
      description="Quem aprova não deveria precisar de login nem sair procurando contexto para decidir. Uma única etapa no fluxo define quem decide, o que pode escolher e o que vê."
      background="var(--gray-25, #fcfcfd)"
      :title="settingsTitle"
      :mockHtml="settingsMockHtml"
      :pins="settingsPins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Antes e depois da decisão"
      description="A etapa de Aprovação fica na mesma tela que todas as outras etapas do fluxo de trabalho. Assim, o trabalho em volta da aprovação também pode acontecer sozinho."
      columns="3"
      :title="aroundTitle"
      :cards="aroundCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Modelos de formulário de aprovação"
      description="É mais rápido ajustar um exemplo pronto do que começar do zero. Cada modelo vem com o formulário do pedido e o fluxo de aprovação. Coloque seus próprios aprovadores e publique. Anexos em PDF exigem o plano Business. Os modelos estão em inglês."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <p class="ap-more">
      Veja todos os
      <NuxtLink :to="lp('/workflow-templates/categories/approvals/')"
        >modelos de fluxo de aprovação (em inglês)</NuxtLink
      >
      ou saiba como os
      <NuxtLink :to="lp('/features/workflows/')">fluxos de trabalho do Formester (em inglês)</NuxtLink> lidam com
      e-mail, IA, esperas e webhooks.
    </p>

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="ap-more ap-more--after-faq">
      Vai aprovar pedidos com informações de saúde? Conheça nosso
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')"
        >criador de formulários em conformidade com a HIPAA (em inglês)</NuxtLink
      >.
    </p>

    <CtaDark
      badge="Fluxos de trabalho em todos os planos"
      heading="Crie seu primeiro formulário de aprovação hoje mesmo"
      description="Comece com um modelo de aprovação, adicione seus aprovadores e teste com um envio real antes de colocar no ar."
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

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/fluxo-de-aprovacao/'
const META_TITLE = 'Fluxo de aprovação com formulários | Formester'
const META_DESCRIPTION =
  'Crie formulários com aprovação. Envie pedidos a uma ou mais pessoas, em ordem ou ao mesmo tempo, com botões para aprovar ou rejeitar por e-mail. Comece grátis.'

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
const heroMockupHtml = `<div style='max-width:500px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;text-align:left;'><div style='padding:14px 18px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><div style='font-size:11px;color:#697586;'>De: financeiro@suaempresa.com</div><div style='font-size:14px;font-weight:600;color:#101828;margin-top:4px;'>Aprovação necessária: pedido de compra de Maya Patel</div></div><div style='padding:18px;'><p style='font-size:13px;color:#344054;margin:0 0 10px;'>Oi, Daniel. Por favor, revise este pedido.</p>${answerRow('Item', '2 mesas com ajuste de altura')}${answerRow('Fornecedor', 'Office Supply Co.')}${answerRow('Total', 'US$ 1.240')}${answerRow('Necessário até', '15 de jan.')}<div style='display:flex;gap:8px;margin-top:16px;'>${button('Aprovar', '#067647')}${button('Rejeitar', '#dc2626')}</div></div></div>`

const heroBadge = { text: 'Aprovações', tag: 'Fluxos de trabalho', link: null }
const heroTitle = [
  { text: 'Formulários com fluxo de aprovação ', highlight: false, color: '#475467', bold: false },
  { text: 'que chegam à pessoa certa', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Os pedidos ficam parados na caixa de entrada quando ninguém sabe quem dá o aval. Com o fluxo de aprovação do Formester, cada aprovador recebe um e-mail com os botões Aprovar e Rejeitar, e o fluxo espera a resposta. Consulte uma pessoa só, o gestor e depois o financeiro, em ordem, ou um grupo em que todos precisam concordar. Sem código e sem uma segunda ferramenta.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: '#how-it-works', text: 'Veja como funciona', type: 'Secondary', showArrow: false },
]

const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howButtons = [{ link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true }]
const howSteps = [
  {
    title: 'Crie o formulário do pedido',
    description:
      'Monte um formulário de aprovação do gestor para férias e folgas, despesas, faturas ou compras com o construtor de arrastar e soltar, ou comece com um modelo de aprovação. Peça tudo o que o aprovador precisa para decidir, como o valor e o motivo.',
    rawHtml: stepCard(node('trigger', 'Formulário enviado', 'Formulário de pedido de compra', '&#9889;')),
  },
  {
    title: 'Adicione uma etapa de Aprovação',
    description:
      'Abra a tela do fluxo de trabalho e coloque uma etapa de Aprovação. Liste os aprovadores: digite um e-mail, escolha um colega de equipe ou use uma resposta do formulário, como um campo E-mail do gestor. Depois, escolha a conta do Gmail, Outlook ou SMTP que envia o pedido.',
    rawHtml: stepCard(
      `<div style='font-size:11px;color:#697586;'>Aprovadores</div><div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('daniel@suaempresa.com', ACCENTS.email)}${pill('@E-mail do gestor', ACCENTS.trigger)}</div>`,
    ),
  },
  {
    title: 'O aprovador decide pelo e-mail',
    description:
      'A pessoa clica em um botão no e-mail e confirma em uma página curta na web, com um comentário, se quiser. Não precisa ter conta no Formester.',
    rawHtml: stepCard(
      `<div style='font-size:12px;color:#101828;'>Sua resposta</div><div>${pill('Aprovar', GREEN)}</div><div style='font-size:12px;color:#697586;border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;'>Tudo bem, mas da próxima vez peça ao fornecedor de sempre.</div>`,
    ),
  },
  {
    title: 'Cada resposta segue seu próprio caminho',
    description:
      'Aprovar e Rejeitar são ramificações separadas no fluxo. Se aprovar, avise o financeiro por e-mail. Se rejeitar, envie um e-mail a quem fez o pedido com o comentário do aprovador.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('Aprovar &rarr; E-mail ao financeiro', GREEN)}${pill('Rejeitar &rarr; E-mail ao solicitante', RED)}</div>`,
    ),
  },
]

const settingsTitle = [
  { text: 'Tudo sobre a aprovação, ', highlight: false, color: '#475467', bold: false },
  { text: 'em uma só etapa', highlight: true, color: '#475467', bold: false },
]
const settingsMockHtml = `<div style='max-width:360px;margin:0 auto;background-color:#fff;background-image:radial-gradient(#e4e7ec 1px,transparent 1px);background-size:16px 16px;border:1px solid #eaecf0;border-radius:16px;padding:18px;box-shadow:0 12px 40px rgba(15,14,26,.08);'>${node('trigger', 'Formulário enviado', 'Formulário de folha de ponto', '&#9889;')}${connector}${node('approval', 'Aprovação', 'O gestor da equipe revisa a semana', '&#10003;')}<div style='width:2px;height:12px;background:#d0d5dd;margin:0 auto;'></div><div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'><div>${branchLabel('Aprovar', GREEN.fg)}${connector}${miniNode('email', 'E-mail', 'Avisar a folha')}</div><div>${branchLabel('Alterações', AMBER.fg)}${connector}${miniNode('email', 'E-mail', 'Link de edição')}</div><div>${branchLabel('Rejeitar', RED.fg)}${connector}${miniNode('email', 'E-mail', 'Avisar o funcionário')}</div></div></div>`
const settingsPins = [
  {
    label: 'Aprovadores',
    body: 'Digite endereços de e-mail, escolha pessoas da sua organização ou use um e-mail respondido no formulário. Todos da lista recebem o pedido, e a primeira pessoa a responder decide. Quando todos precisam concordar, dê a cada pessoa sua própria etapa de Aprovação.',
  },
  {
    label: 'Resultados',
    body: 'Aprovar e Rejeitar são os padrões. Renomeie ou adicione os seus, como Pedir alterações ou Pré-selecionar. Cada resultado tem seu próprio caminho.',
  },
  {
    label: 'E-mail e página de aprovação',
    body: 'Escreva o assunto e a mensagem e inclua as respostas do formulário com @. O aprovador vê a mesma mensagem na página em que confirma.',
  },
  {
    label: 'Cópia em PDF',
    body: 'No plano Business, anexe um PDF do envio ao e-mail de aprovação, para que o aprovador tenha o pedido completo em mãos.',
  },
  {
    label: 'Comentários',
    body: 'Deixe os aprovadores explicarem a decisão, torne o comentário obrigatório ou desative os comentários. As etapas seguintes podem usar o comentário com @.',
  },
  {
    label: 'Login',
    body: 'Vem desativado, e os aprovadores decidem pelo link do e-mail. Ative para aceitar respostas só de membros da sua organização que fizeram login.',
  },
  {
    label: 'Seu próprio remetente',
    body: 'Os e-mails de aprovação saem da sua conta conectada do Gmail, Outlook ou SMTP, e os aprovadores veem um endereço que já conhecem.',
  },
]

const patternsTitle = [
  { text: 'Aprovação em vários níveis, ', highlight: false, color: '#475467', bold: false },
  { text: 'na ordem que você precisa', highlight: true, color: '#475467', bold: false },
]
const chainMock = (steps) =>
  card(steps.map((s, i) => (i ? connector : '') + node(s[0], s[1], s[2], s[3])).join(''), 360)
// Three approvers on parallel paths, joined by a Merge that waits for all of them.
const parallelMock = card(
  `${node('trigger', 'Formulário enviado', 'Pedido de mudança de política', '&#9889;')}${connector}<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'>${[
    'Jurídico',
    'Financeiro',
    'RH',
  ]
    .map((who) => `<div>${miniNode('approval', 'Aprovação', who)}</div>`)
    .join(
      '',
    )}</div>${connector}${node('logic', 'Mesclar ramificações', 'Esperar todas as aprovações', '&#8627;')}${connector}${node('email', 'Enviar e-mail', 'Avisar quem fez o pedido', '&#9993;')}`,
  400,
)
const patternRows = [
  {
    kicker: 'Aprovação em sequência',
    title: 'Consulte os aprovadores um depois do outro',
    body: 'Conecte etapas de Aprovação em sequência. O segundo aprovador só recebe o pedido depois que o primeiro aprova, e uma rejeição em qualquer nível pode enviar um e-mail na hora a quem fez o pedido.',
    bullets: [
      { text: 'Gestor, depois financeiro, depois COO' },
      { text: 'Cada nível tem seus próprios aprovadores e e-mail' },
    ],
    mediaHtml: chainMock([
      ['trigger', 'Formulário enviado', 'Ordem de compra', '&#9889;'],
      ['approval', 'Aprovação', 'Chefe do departamento', '&#10003;'],
      ['approval', 'Aprovação', 'Financeiro', '&#10003;'],
      ['approval', 'Aprovação', 'COO', '&#10003;'],
      ['email', 'Enviar e-mail', 'Enviar a ordem ao fornecedor', '&#9993;'],
    ]),
  },
  {
    kicker: 'Todos precisam aprovar',
    title: 'Receba o sim de todos os aprovadores ao mesmo tempo',
    body: 'Envie o pedido a vários aprovadores ao mesmo tempo, cada um no próprio caminho, e junte os caminhos com uma etapa Mesclar configurada para esperar todos. O fluxo só avança quando todos aprovam. Se alguém rejeitar, uma etapa Parar fluxo encerra a execução e retira os pedidos que ainda estão em espera.',
    bullets: [
      { text: 'Sem ordem fixa, então ninguém espera pela pessoa anterior' },
      { text: 'Quando qualquer pessoa pode decidir, liste todas em uma só etapa' },
    ],
    mediaHtml: parallelMock,
  },
  {
    kicker: 'Direcionar por valor',
    title: 'Mande pedidos grandes para um segundo aprovador',
    body: 'Coloque uma Condição depois da primeira aprovação. Se o total passar do seu limite, o pedido também vai para o financeiro. Pedidos menores seguem direto depois do sim do gestor.',
    bullets: [
      { text: 'Ramifique com base em qualquer resposta, como valor ou departamento' },
      { text: 'Junte os caminhos de novo antes do e-mail final' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Aprovação', 'Gestor do funcionário', '&#10003;'],
      ['logic', 'Condição', 'Se o total passar de US$ 5.000', '&#8627;'],
      ['approval', 'Aprovação', 'Financeiro', '&#10003;'],
      ['logic', 'Mesclar ramificações', 'Junta os dois caminhos', '&#8627;'],
      ['email', 'Enviar e-mail', 'Avisar quem fez o pedido', '&#9993;'],
    ]),
  },
  {
    kicker: 'Devolver o pedido',
    title: 'Peça alterações em vez de rejeitar',
    body: 'Adicione um resultado Pedir alterações. O fluxo envia por e-mail a quem fez o pedido um link para editar as respostas, espera a atualização e devolve ao mesmo aprovador.',
    bullets: [
      { text: 'Resultados personalizados, como Pedir alterações' },
      { text: 'Com os links de edição, cada pessoa corrige as próprias respostas' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Aprovação', 'Resultado: Pedir alterações', '&#10003;'],
      ['email', 'Enviar e-mail', 'Link de edição para o funcionário', '&#9993;'],
      ['wait', 'Aguardar até', 'O envio ser atualizado', '&#9719;'],
      ['approval', 'Aprovação', 'O gestor revisa de novo', '&#10003;'],
    ]),
  },
  {
    kicker: 'Histórico de execuções',
    title: 'Veja quem decidiu e quando',
    body: 'Cada execução registra para quem o pedido foi, o resultado, quem o escolheu, o comentário e o horário. As execuções em espera mostram quais aprovadores ainda não responderam.',
    bullets: [
      { text: 'Filtre as execuções por status e data' },
      { text: 'Salve o resultado em uma coluna dos envios com uma etapa Atualizar envio' },
    ],
    mediaHtml: card(
      `<div style='display:flex;justify-content:space-between;font-size:12px;color:#475467;margin-bottom:2px;'><span>Execução · Envio nº 1187</span><span>Ontem, 16:12</span></div>${answerRow('Pedido enviado a', 'daniel@suaempresa.com')}${answerRow('Resultado', pill('Aprovado', GREEN))}${answerRow('Decidido por', 'daniel@suaempresa.com')}${answerRow('Comentário', 'Da próxima vez, peça ao fornecedor de sempre.')}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;'>${pill('Aguardando aprovação de financeiro@suaempresa.com', ACCENTS.email)}</div>`,
    ),
  },
]

const aroundTitle = [
  { text: 'Mais do que um ', highlight: false, color: '#475467', bold: false },
  { text: 'botão de aprovar', highlight: true, color: '#475467', bold: false },
]
const chain = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([accent, label]) => pill(label, ACCENTS[accent]))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const aroundCards = [
  {
    tag: 'IA',
    tagColor: 'violet',
    title: 'Confira o pedido antes que ele chegue a uma pessoa',
    body: 'Uma etapa Agente de IA lê primeiro as respostas e os anexos. Se faltar um documento, uma Condição envia um e-mail a quem fez o pedido e o fluxo espera a atualização. O aprovador só vê pedidos completos.',
    mockHtml: chain([
      ['ai', 'Checagem com IA'],
      ['logic', 'Falta algo?'],
      ['email', 'Pedir ao solicitante'],
      ['approval', 'Aprovação'],
    ]),
  },
  {
    tag: 'Formulários de acompanhamento',
    tagColor: 'blue',
    title: 'Peça mais dados depois do sim',
    body: 'Depois da aprovação, uma etapa Enviar formulário pode mandar por e-mail a quem fez o pedido um segundo formulário, como dados de pagamento ou entrega, e esperar até que seja preenchido.',
    mockHtml: chain([
      ['approval', 'Aprovado'],
      ['email', 'Enviar formulário'],
      ['email', 'Confirmar'],
    ]),
  },
  {
    tag: 'Seus sistemas',
    tagColor: 'green',
    title: 'Atualize outras ferramentas depois da aprovação',
    body: 'Envie os pedidos aprovados para o seu próprio sistema com uma etapa Webhook ou mande um SMS a quem fez o pedido pela sua conta de SMS da Twilio ou da AWS. Nada sai antes da decisão.',
    mockHtml: chain([
      ['approval', 'Aprovado'],
      ['webhook', 'Webhook'],
      ['email', 'SMS'],
    ]),
  },
]

const templatesTitle = [
  { text: 'Comece com um ', highlight: false, color: '#475467', bold: false },
  { text: 'modelo de aprovação', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'RH',
    tagColor: 'violet',
    title: 'Aprovação de férias e folgas',
    body: 'Cada pedido de folga vai para o gestor do funcionário. O funcionário recebe a decisão, e o RH recebe cada pedido aprovado em PDF.',
    mockHtml: chain([
      ['trigger', 'Enviado'],
      ['approval', 'Gestor'],
      ['email', 'Funcionário + RH'],
    ]),
    link: lp('/workflow-templates/leave-request-approval/'),
    linkText: 'Modelo de aprovação de folgas (em inglês)',
  },
  {
    tag: 'Financeiro',
    tagColor: 'green',
    title: 'Aprovação de reembolso de despesas',
    body: 'O gestor aprova cada reembolso. Os que passam do seu limite também vão para o financeiro, e a folha de pagamento recebe cada reembolso aprovado.',
    mockHtml: chain([
      ['approval', 'Gestor'],
      ['logic', 'Passou do limite?'],
      ['approval', 'Financeiro'],
    ]),
    link: lp('/workflow-templates/expense-reimbursement-approval/'),
    linkText: 'Modelo de aprovação de despesas (em inglês)',
  },
  {
    tag: 'Compras',
    tagColor: 'blue',
    title: 'Aprovação de ordem de compra',
    body: 'O chefe do departamento, o financeiro e o COO aprovam cada ordem, um de cada vez. Depois, o fornecedor recebe a ordem de compra em PDF.',
    mockHtml: chain([
      ['approval', 'Chefe'],
      ['approval', 'Financeiro'],
      ['approval', 'COO'],
    ]),
    link: lp('/workflow-templates/purchase-order-approval-workflow/'),
    linkText: 'Modelo de aprovação de ordem de compra (em inglês)',
  },
  {
    tag: 'Folha de pagamento',
    tagColor: 'amber',
    title: 'Aprovação de folha de ponto com pedido de alterações',
    body: 'Os gestores aprovam, rejeitam ou devolvem uma folha de ponto para alterações. As aprovadas vão para a folha de pagamento em PDF.',
    mockHtml: chain([
      ['approval', 'Gestor'],
      ['wait', 'Corrigir e reenviar'],
      ['approval', 'Nova revisão'],
    ]),
    link: lp('/workflow-templates/timesheet-approval-with-change-requests/'),
    linkText: 'Modelo de aprovação de folha de ponto (em inglês)',
  },
  {
    tag: 'Orçamentos',
    tagColor: 'rose',
    title: 'Formulário de aprovação de orçamento',
    body: 'Um formulário pronto para solicitar verba. Adicione uma etapa de Aprovação para enviar cada pedido por e-mail ao responsável pelo orçamento.',
    mockHtml: chain([
      ['trigger', 'Solicitação de verba'],
      ['approval', 'Responsável pelo orçamento'],
    ]),
    link: lp('/templates/budget-approval-form-35164/'),
    linkText: 'Formulário de aprovação de orçamento (em inglês)',
  },
  {
    tag: 'Suporte',
    tagColor: 'blue',
    title: 'Aprovação de reembolso de devoluções',
    body: 'Pedidos fora do seu prazo de devolução recebem uma resposta educada. Os demais vão para o líder do suporte aprovar ou recusar.',
    mockHtml: chain([
      ['logic', 'No prazo?'],
      ['approval', 'Líder do suporte'],
      ['email', 'Cliente'],
    ]),
    link: lp('/workflow-templates/refund-and-return-request-approval/'),
    linkText: 'Modelo de aprovação de reembolso (em inglês)',
  },
]

const faqTitle = [
  { text: 'Perguntas sobre fluxo de aprovação de formulários', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: 'O que é um fluxo de aprovação de formulários?',
    body: 'Também chamado de workflow de aprovação, é um conjunto de etapas que envia uma resposta de formulário para alguém decidir e depois age conforme a decisão. No Formester, o formulário inicia o fluxo, uma etapa de Aprovação envia um e-mail ao aprovador, e cada resultado, como Aprovar ou Rejeitar, tem suas próprias etapas seguintes.',
  },
  {
    id: 2,
    header: 'O que são etapas de aprovação em um processo de aprovação?',
    body: 'Uma etapa de aprovação é o ponto em que um pedido para e espera a decisão de alguém. Ela define quem decide, as opções que a pessoa tem (como aprovar, rejeitar ou pedir alterações) e o que acontece depois de cada escolha. Um pedido de compra pode ter duas: primeiro o gestor, depois o financeiro para valores altos.',
  },
  {
    id: 3,
    header: 'Os aprovadores precisam de uma conta no Formester?',
    body: 'Não. Os aprovadores clicam em um botão no e-mail e confirmam em uma página na web. Se você quiser que só membros da sua organização com login feito respondam, ative “Exigir login dos aprovadores” nessa etapa.',
  },
  {
    id: 4,
    header: 'Posso configurar aprovações em vários níveis ou em sequência?',
    body: 'Sim. Conecte etapas de Aprovação uma depois da outra, por exemplo, gestor, financeiro e COO. O próximo aprovador só recebe o pedido depois que o anterior aprova, e uma rejeição em qualquer nível pode voltar direto para quem fez o pedido. Você também pode adicionar uma Condição para que só alguns pedidos, como compras grandes, passem ao próximo nível.',
  },
  {
    id: 5,
    header: 'Um pedido pode ter mais de um aprovador?',
    body: 'Sim. Se qualquer pessoa pode decidir, liste todas em uma só etapa de Aprovação: todas recebem o e-mail, a primeira resposta decide, e quem abrir o link depois vê quem já respondeu. Se todos precisam aprovar, dê a cada pessoa sua própria etapa de Aprovação, uma depois da outra ou lado a lado, em caminhos paralelos unidos por uma etapa Mesclar que espera todos. Adicione uma etapa Parar fluxo em cada caminho Rejeitar para que uma única rejeição encerre o pedido.',
  },
  {
    id: 6,
    header: 'O aprovador pode deixar um comentário?',
    body: 'Sim. Você escolhe se o comentário é opcional, obrigatório ou desativado. As etapas seguintes podem incluir o comentário, e o e-mail de rejeição pode explicar o motivo a quem fez o pedido.',
  },
  {
    id: 7,
    header: 'O que acontece se um aprovador não responder?',
    body: 'O pedido espera até alguém responder. A etapa de Aprovação ainda não envia lembretes nem expira sozinha, então vale a pena incluir um aprovador reserva na mesma etapa. Você vê todas as execuções em espera no histórico de execuções.',
  },
  {
    id: 8,
    header: 'Dá para aprovar pelo Slack?',
    body: 'Ainda não a partir de um fluxo de trabalho. As aprovações do fluxo são respondidas pelo link do e-mail. O app do Formester para Slack tem suas próprias aprovações para formulários preenchidos no Slack, que funcionam separadas dos fluxos de trabalho.',
  },
  {
    id: 9,
    header: 'É grátis?',
    body: 'Sim. Os fluxos de trabalho e a etapa de Aprovação estão em todos os planos, inclusive no Free. Cada plano inclui um número definido de execuções de fluxo por mês, e o medidor Execuções de fluxo, na página de uso do seu plano, mostra quantas ainda restam. Uma execução conta uma vez só, não importa quantos aprovadores tenha, e os testes feitos no construtor não são contados. Quando você atinge o limite, novos envios só voltam a iniciar uma execução no próximo período de cobrança. Anexar um PDF do envio a um e-mail exige o plano Business. Os e-mails de aprovação saem da sua própria conta do Gmail, Outlook ou SMTP, que você pode conectar em qualquer plano.',
  },
  {
    id: 10,
    header: 'Dá para fazer aprovações no Google Forms ou no Microsoft Forms?',
    body: 'Sozinhos, não. O Google Forms precisa de um complemento de terceiros, e o Microsoft Forms precisa de um fluxo separado no Power Automate. No Formester, o formulário e o fluxo de aprovação ficam no mesmo app.',
  },
]

const ctaButtons = [{ link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true }]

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
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Recursos', item: 'https://formester.com/pt/recursos/' },
      { '@type': 'ListItem', position: 3, name: 'Aprovações', item: PAGE_URL },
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
