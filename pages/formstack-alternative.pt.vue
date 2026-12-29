<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Sem cartão de crédito · Documentos em PDF no Business, a partir de US$ 45/mês no plano anual"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${USER_COUNT} usuários no mundo todo confiam no Formester`"
      showTrustBadges
      class="page-component-item"
    />

    <section id="pricing" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader eyebrow="Preços" :title="pricingTitle" :description="pricingDescription" />
        <table class="fsa-table">
          <thead>
            <tr>
              <th scope="col"><span class="fsa-sr">Detalhe do plano</span></th>
              <th v-for="col in pricingCols" :key="col.key" scope="col" :class="{ 'fsa-us': col.us }">
                <span class="fsa-brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in pricingRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in pricingCols"
                :key="col.key"
                :data-label="`${col.brand} ${col.plan}`"
                :class="{ 'fsa-us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Trocar o Formstack Suite pelo Formester Business economiza US$ 2.460 por ano no preço de tabela (US$ 3.000
          contra US$ 540, no plano anual). O Formester Personal, a US$ 12 por mês no plano anual, remove a nossa marca e
          acrescenta lógica avançada. Veja os <NuxtLink :to="lp('/pricing/')">preços do Formester</NuxtLink>. Todos os
          preços estão em dólares americanos (USD).
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Por que as equipes trocam"
      description="O Formstack limita formulários, envios e usuários em cada plano. O Formester limita muito menos."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="approvals"
      eyebrow="Aprovações"
      :title="approvalsTitle"
      :description="approvalsDescription"
      :rows="approvalRows"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documentos"
      background="var(--gray-25, #fcfcfd)"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Ferramentas de documentos"
      description="Escolha o Docupilot se você só precisa de documentos. Escolha o Formester se você precisa do formulário e do PDF juntos."
      colUs="Formester"
      colThem="Formstack Documents"
      colThem2="Docupilot"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="move-documents"
      eyebrow="Traga seus documentos"
      description="O Formester não importa modelos do Formstack Documents. Você envia cada documento em PDF e depois coloca nele os campos do seu formulário. O Editor de PDF faz parte do Formester Business, a US$ 45 por mês no plano anual."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="moveDocsTitle"
      :cards="moveDocsCards"
      class="page-component-item"
    />

    <JotformAlternativeComparisonTable v-bind="featureComparison" class="page-component-item" />

    <CardGrid
      id="integrations"
      eyebrow="Integrações"
      description="Hoje seus formulários provavelmente alimentam uma planilha, um canal de chat ou um CRM. Conecte as mesmas ferramentas ao Formester antes de desligar o Formstack."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="integrationsTitle"
      :cards="integrationCards"
      class="page-component-item"
    />

    <JotformAlternativePickGuide v-bind="pickGuide" class="page-component-item" />

    <JotformAlternativeMoveSteps id="switch" v-bind="moveSteps" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comparações relacionadas"
      description="Ainda comparando? Estes guias falam do Formstack e dos concorrentes."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Experimente o Formester antes de renovar o Formstack"
      description="Importe um dos seus formulários do Formstack e envie uma resposta de teste. Você não precisa de cartão de crédito."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.pt'
import { ACCENTS } from '@/constants/workflow-steps'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const FORMSTACK_IMPORT_URL = 'https://app.formester.com/forms/create/import/formstack?locale=pt'
const PAGE_URL = 'https://formester.com/pt/alternativa-ao-formstack/'
const META_TITLE = 'Alternativa grátis ao Formstack: formulários e PDF | Formester'
const META_DESCRIPTION =
  'Alternativa grátis ao Formstack com formulários ilimitados e aprovações. PDFs preenchidos automaticamente por US$ 45/mês, contra US$ 250/mês do Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Formstack figures: formstack.com/pricing, checked 29 Dec 2026.
// Docupilot figures: docupilot.com/pricing, checked 29 Dec 2026.
// Formester figures: constants/plan.js (formester.com/pricing). Workflow run quotas per plan:
// formester-app db/migrate/20260831090000_add_workflow_plan_gating.rb (Free 100, Personal 1,000, Business 10,000).

// Real product screenshots, injected as raw HTML so they carry width/height and lazy loading.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Editor de PDF do Formester com campos de formulário colocados em um modelo de contrato',
  true,
)}</div>`

const heroBadge = { text: 'Alternativa ao Formstack', tag: '', link: null }
const heroTitle = [
  { text: 'A alternativa grátis ao Formstack com ', highlight: false, color: '#475467', bold: false },
  { text: 'formulários e aprovações', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Comece grátis com formulários ilimitados, respostas ilimitadas e aprovações por e-mail. O Formester Business acrescenta PDFs que se preenchem sozinhos, por US$ 45 por mês e com 25 membros da equipe. O Formstack Suite, o plano com aprovações e documentos, começa em US$ 250 por mês com 3 usuários criadores.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Importe seus formulários do Formstack', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Preços do Formstack vs ', highlight: false, color: '#475467', bold: false },
  { text: 'preços do Formester', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'O Formstack tem dois planos que você pode comprar online. Só o Formstack Suite inclui aprovações e documentos.'
const pricingCols = [
  { key: 'fs-forms', brand: 'Formstack', plan: 'Forms' },
  { key: 'fs-suite', brand: 'Formstack', plan: 'Suite' },
  { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
  { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
]
const pricingRows = [
  {
    label: 'Preço por mês no plano anual (mensal)',
    values: ['US$ 83 (US$ 99)', 'US$ 250 (US$ 299)', 'US$ 0', 'US$ 45 (US$ 49)'],
  },
  { label: 'Usuários que podem criar formulários', values: ['1', '3', '1', '25 membros da equipe'] },
  { label: 'Formulários', values: ['25', '100', 'Ilimitados', 'Ilimitados'] },
  { label: 'Envios', values: ['1.000 por formulário', '5.000 por formulário', 'Ilimitados', 'Ilimitados'] },
  { label: 'Armazenamento de arquivos', values: ['2 GB', '10 GB', '100 MB', '50 GB'] },
  {
    label: 'Aprovações',
    values: ['Não incluído', 'Incluído', '100 execuções de fluxo/mês', '10.000 execuções de fluxo/mês'],
  },
  {
    label: 'Documentos a partir dos envios',
    values: ['Não incluído', '250 entregas/mês', 'Não incluído', 'PDFs, sem limite mensal'],
  },
  { label: 'HIPAA', values: ['Complemento pago', 'Complemento pago', 'Não incluído', 'Só no plano Enterprise'] },
  { label: 'Teste grátis', values: ['Teste de 14 dias', 'O teste é do Forms', 'Grátis para sempre', 'Comece no Free'] },
]

// Section: why teams switch. Each card links to the page that proves it.
const whyTitle = [
  { text: 'Por que as equipes ', highlight: false, color: '#475467', bold: false },
  { text: 'saem do Formstack', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Todos os planos',
    tagColor: 'violet',
    title: 'Sem limite de formulários nem de respostas',
    body: 'O Formstack Forms para em 25 formulários e 1.000 envios por formulário. Todos os planos do Formester, inclusive o Free, têm formulários e respostas ilimitados.',
    link: lp('/pricing/'),
    linkText: 'Compare os planos do Formester',
  },
  {
    tag: 'Plano Business',
    tagColor: 'blue',
    title: 'Espaço para a equipe toda',
    body: 'O Formstack Forms inclui 1 usuário criador e o Suite inclui 3. O Formester Business inclui 25 membros da equipe, que podem editar juntos o mesmo formulário.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Colaboração em tempo real (em inglês)',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Documentos em PDF por US$ 45, não US$ 250',
    body: 'O Formstack coloca os documentos no Suite, a US$ 250 por mês. O Formester inclui um Editor de PDF no Business, a US$ 45 por mês no plano anual.',
    link: '#documents',
    linkText: 'Veja como os documentos do Formester funcionam',
  },
  {
    tag: 'Todos os planos',
    tagColor: 'amber',
    title: 'Aprovações no plano grátis',
    body: 'O Formstack inclui aprovações a partir do Suite. O Formester envia pedidos de aprovação por e-mail em todos os planos, com 100 execuções de fluxo de trabalho por mês no Free.',
    link: '#approvals',
    linkText: 'Veja como as aprovações do Formester funcionam',
  },
]

// Section: approvals. Facts and mockup style from pages/features/approvals.vue.
const approvalsTitle = [
  { text: 'Alternativa às aprovações do Formstack, ', highlight: false, color: '#475467', bold: false },
  { text: 'incluída em todos os planos', highlight: true, color: '#475467', bold: false },
]
const approvalsDescription =
  'Para encaminhar um formulário para aprovação no Formstack, você precisa do Suite, a US$ 250 por mês. O Formester tem uma etapa de aprovação em todos os planos, inclusive no Free. O Free cobre 100 execuções de fluxo de trabalho por mês, o Personal 1.000 e o Business 10.000.'

const mockCard = (inner, maxWidth = 440) => `<div class='fsa-mock' style='max-width:${maxWidth}px;'>${inner}</div>`
const mockRow = (label, value) => `<div class='fsa-mock__row'><span>${label}</span><strong>${value}</strong></div>`
const mockButtons = `<div class='fsa-mock__buttons'><span class='fsa-mock__btn fsa-mock__btn--yes'>Aprovar</span><span class='fsa-mock__btn fsa-mock__btn--no'>Rejeitar</span></div>`
const mockNode = (accent, label, detail) =>
  `<div class='fsa-mock__node' style='border-left-color:${ACCENTS[accent].fg};'><strong>${label}</strong><span>${detail}</span></div>`
const mockLine = `<div class='fsa-mock__line'></div>`

const approvalRows = [
  {
    kicker: 'Enviar',
    title: 'Envie cada pedido à pessoa certa',
    body: 'Quando alguém envia um pedido de compra, o gestor deveria recebê-lo na hora. No Formester, você adiciona uma etapa de aprovação ao fluxo de trabalho do formulário e indica quem decide. Todos da lista recebem o e-mail, e vale a primeira resposta.',
    bullets: [
      { text: 'Envie os pedidos da sua própria conta do Gmail, Outlook ou SMTP' },
      { text: 'Coloque as respostas do formulário no e-mail, para quem aprova ter os detalhes' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>De: financeiro@suaempresa.com</div><div class='fsa-mock__title'>Aprovação necessária: pedido de compra de Maya Patel</div>${mockRow('Item', '2 mesas com ajuste de altura')}${mockRow('Fornecedor', 'Office Supply Co.')}${mockRow('Total', 'US$ 1.240')}${mockButtons}`,
    ),
    link: lp('/features/approvals/'),
    linkText: 'Aprovação de formulários no Formester',
  },
  {
    kicker: 'Decidir',
    title: 'Quem aprova decide pelo e-mail',
    body: 'Quem aprova não precisa de uma conta no Formester. A pessoa clica em um botão no e-mail e confirma em uma página web.',
    bullets: [
      { text: 'Use Aprovar e Rejeitar, ou crie sua própria opção, como Pedir alterações' },
      { text: 'Deixe o comentário opcional, obrigatório ou desativado' },
      { text: 'Exija login quando só pessoas da sua organização devem responder' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Sua resposta</div><div class='fsa-mock__choices'><span class='fsa-mock__choice fsa-mock__choice--on'>Aprovar</span><span class='fsa-mock__choice'>Pedir alterações</span><span class='fsa-mock__choice'>Rejeitar</span></div><div class='fsa-mock__meta'>Comentário (opcional)</div><div class='fsa-mock__input'>Tudo bem, mas da próxima vez peça ao fornecedor de sempre.</div>`,
    ),
  },
  {
    kicker: 'Escalar',
    title: 'Adicione uma segunda aprovação para pedidos maiores',
    body: 'Um reembolso de US$ 50 pode precisar só do gestor. Para um de US$ 5.000, você pode enviar o pedido ao financeiro depois que o gestor aceitar. Se alguém rejeitar, o Formester pode mandar um e-mail para quem pediu, com o motivo.',
    bullets: [
      { text: 'Conecte as etapas de aprovação na ordem desejada' },
      { text: 'Veja quem decidiu, quando e o que escreveu' },
    ],
    mediaHtml: mockCard(
      [
        mockNode('trigger', 'Formulário enviado', 'Pedido de reembolso'),
        mockNode('approval', 'Aprovação', 'Gestor'),
        mockNode('logic', 'Condição', 'Se o total for de US$ 5.000 ou mais'),
        mockNode('approval', 'Aprovação', 'Financeiro'),
        mockNode('email', 'Enviar e-mail', 'Avisar quem fez o pedido'),
      ].join(mockLine),
      360,
    ),
    link: lp('/features/workflows/'),
    linkText: 'Fluxos de trabalho do Formester (em inglês)',
  },
]

// Section: documents. Facts from the PDF Editor on formester-app origin/master (Business plan only).
const docsTitle = [
  { text: 'Uma alternativa ao Formstack Documents (WebMerge) ', highlight: false, color: '#475467', bold: false },
  { text: 'que fica dentro dos seus formulários', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'O Formstack Documents se chamava WebMerge. Ele preenche documentos com os dados que você coleta, e o Formstack Suite inclui 250 entregas de documentos por mês. No Formester, cada formulário tem o próprio Editor de PDF, então você cria o formulário e o PDF dele em um só lugar. O Editor de PDF faz parte do Formester Business, a US$ 45 por mês no plano anual.'
const docsRows = [
  {
    kicker: 'Criar',
    title: 'Comece do zero, com o seu PDF ou com IA',
    body: 'Abra o Editor de PDF no seu formulário e escolha como começar. Envie como base o contrato ou o papel timbrado que você já usa, ou descreva o documento e a IA monta um primeiro rascunho ligado aos seus campos.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
      1280,
      545,
      'Opções para começar no Editor de PDF: Começar do zero, Enviar PDF ou Criar com IA',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Gere documentos automaticamente a partir dos envios (em inglês)',
  },
  {
    kicker: 'Preencher',
    title: 'As respostas e as assinaturas preenchem o PDF',
    body: 'Arraste os campos do formulário para o ponto da página onde cada resposta deve aparecer. Campos repetidores e de matriz saem como tabelas, e a assinatura desenhada no formulário aparece na caixa de assinatura.',
    bullets: [
      { text: 'ID do envio e data em todos os documentos' },
      { text: 'A4, A5 ou Carta, com escolha de fontes e de imagem de fundo' },
      { text: 'Pré-visualização com um envio real antes de o documento sair' },
    ],
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Um PDF de contrato em branco ao lado do mesmo PDF preenchido com as respostas e a assinatura desenhada de um cliente',
    ),
    link: lp('/contract-generator/'),
    linkText: 'Experimente o gerador de contratos',
  },
  {
    kicker: 'Entregar',
    title: 'O PDF é enviado automaticamente',
    body: 'Escolha PDF conectado ao configurar para onde o Formester envia as respostas do formulário. Ele vai anexado à sua notificação ou à resposta automática para quem respondeu, aparece na página de agradecimento, é salvo no Google Drive ou segue como link em um webhook ou em uma etapa de fluxo de trabalho. Você também pode baixar vários de uma vez em Resultados.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/bd22d89e9868cf36_pdf-connected-template.webp',
      800,
      641,
      'PDF de resumo de cadastro de cliente gerado a partir de um envio de formulário do Formester',
    ),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Transforme qualquer formulário em PDF (em inglês)',
  },
]

const docsCompareTitle = [
  { text: 'Formstack Documents vs ', highlight: false, color: '#475467', bold: false },
  { text: 'Docupilot vs Formester', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Preço por mês',
    us: 'US$ 45 no plano anual, no Business',
    them: 'US$ 250 no plano anual, no Suite',
    them2: 'A partir de US$ 29, teste grátis de 14 dias',
  },
  { feature: 'Documentos por mês', us: 'Sem limite mensal', them: '250', them2: '100 no plano de US$ 29' },
  {
    feature: 'Cria',
    us: 'PDF',
    them: 'PDF, Word, Excel, PowerPoint, HTML, XML e JPG',
    them2: 'PDF, Word, PowerPoint, HTML e PNG',
  },
  {
    feature: 'Criador de formulários incluído',
    us: 'Sim, formulários ilimitados',
    them: 'Sim, 100 formulários no Suite',
    them2: 'Sim, formulários básicos para preencher os modelos',
  },
]

// Section: move documents. Formstack template types: formstack.com/products/documents, checked 29 Dec 2026.
const moveDocsTitle = [
  { text: 'Traga seus modelos do WebMerge ', highlight: false, color: '#475467', bold: false },
  { text: 'para o Formester', highlight: true, color: '#475467', bold: false },
]
const moveDocsCards = [
  {
    tag: 'Passo 1',
    title: 'Encontre seus arquivos originais do Formstack Documents',
    body: 'O Formstack Documents, antes chamado WebMerge, trabalha com modelos em Word, PowerPoint, PDF e CSV. Encontre o arquivo original de cada um. Comece pelo documento que você envia com mais frequência.',
  },
  {
    tag: 'Passo 2',
    title: 'Salve cada modelo do WebMerge como PDF',
    body: 'O Editor de PDF do Formester parte de um PDF. Abra seu arquivo do Word ou do PowerPoint, apague os campos de mesclagem antigos, como {$FirstName}, e salve como PDF.',
  },
  {
    tag: 'Passo 3',
    title: 'Coloque os campos do seu formulário do Formester no PDF',
    body: 'Abra o Editor de PDF no seu formulário do Formester e envie o PDF. Arraste cada campo do formulário para o lugar da resposta. Os campos de mesclagem do Formstack Documents não são transferidos.',
    link: lp('/features/document-generation/'),
    linkText: 'Geração de documentos no Formester (em inglês)',
  },
  {
    tag: 'Passo 4',
    title: 'Escolha para onde o Formester envia o PDF',
    body: 'Envie o PDF pronto por e-mail, ofereça para download ou salve no Google Drive. Envie uma resposta de teste e compare o resultado com o documento antigo antes de cancelar o Formstack.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'De formulário para PDF no Formester (em inglês)',
  },
]

// Section: features. Formester plans from constants/plan.js. Formstack: formstack.com/pricing, /features and
// /integrations, checked 29 Dec 2026. Rows Formstack doesn't state publicly are left out.
const featureComparison = {
  heading: 'Formester vs Formstack: comparação de recursos',
  intro:
    'Os preços estão em dólares americanos por mês, no plano anual. A marca de verificação mostra onde o Formester oferece mais ou custa menos.',
  betterLabel: 'Melhor aqui:',
  columns: {
    feature: 'Recurso',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Formstack', logo: '/img/compare-logos/formstack.png' },
  },
  groups: [
    {
      title: 'Criar formulários',
      rows: [
        {
          label: 'Lógica condicional',
          ours: [
            { text: 'Lógica condicional', href: lp('/features/conditional-logic/') },
            ' em todos os planos. Saltos entre páginas e regras E/OU a partir do Personal, US$ 12',
          ],
          theirs: 'Mostrar ou ocultar campos',
        },
        {
          label: 'Criador de formulários com IA',
          ours: [
            { text: 'Gerador de formulários com IA', href: lp('/ai-form-generator/') },
            ' em todos os planos, 2 formulários por dia no Free',
          ],
          theirs: 'Sim',
        },
        {
          label: 'Pagamentos',
          ours: [
            { text: 'Pagamentos online', href: lp('/features/online-payments/') },
            ' em todos os planos, com Stripe, PayPal e Authorize.Net',
          ],
          theirs: 'Stripe, PayPal, Authorize.Net, Braintree e outros',
        },
        {
          label: 'Assinaturas',
          ours: [
            { text: 'Campo de assinatura', href: lp('/features/electronic-signature/') },
            ' em todos os planos, inclusive no Free',
          ],
          theirs: 'Assinaturas eletrônicas ilimitadas no Suite, US$ 250',
        },
        {
          label: 'Salvar e continuar',
          ours: [{ text: 'Salvar e continuar', href: lp('/features/save-and-continue/') }, ' no Business, US$ 45'],
          theirs: 'Sim',
        },
        {
          label: 'Envios parciais',
          ours: [
            { text: 'Envios parciais (em inglês)', href: lp('/features/partial-submissions/') },
            ' no Business, US$ 45',
          ],
          theirs: 'Sim',
        },
      ],
    },
    {
      title: 'Depois do envio',
      rows: [
        {
          label: 'Aprovações',
          ours: [
            { text: 'Etapas de aprovação', href: lp('/features/approvals/') },
            ' em todos os planos, inclusive no Free',
          ],
          theirs: 'A partir do Suite, US$ 250',
          oursIsBetter: true,
        },
        {
          label: 'Documentos em PDF',
          ours: [
            { text: 'Editor de PDF (em inglês)', href: lp('/features/document-generation/') },
            ' no Business, US$ 45, sem limite mensal',
          ],
          theirs: 'A partir do Suite, US$ 250, com 250 entregas por mês',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Conexões, segurança e suporte',
      rows: [
        {
          label: 'Integrações',
          ours: [
            'Slack, Gmail, Notion, Zapier e 1 planilha do Google Sheets no Free. HubSpot no Personal. Salesforce no Business. ',
            { text: 'Ver todas as integrações', href: lp('/integrations/') },
          ],
          theirs: 'Mais de 300 integrações',
        },
        {
          label: 'Salesforce',
          ours: 'Envia respostas ao Salesforce, no Business, US$ 45',
          theirs: 'Integração, mais produtos separados criados dentro do Salesforce',
        },
        {
          label: 'Acesso à API',
          ours: 'Business, US$ 45',
          theirs: 'Complemento pago, ou Enterprise com preço personalizado',
        },
        {
          label: 'HIPAA',
          ours: [
            { text: 'Formulários HIPAA (em inglês)', href: lp('/hipaa-compliant-form-builder/') },
            ' no Enterprise, com um BAA assinado',
          ],
          theirs: 'Complemento pago para o Forms e o Suite',
        },
        {
          label: 'Suporte',
          ours: 'Suporte por chat em todos os planos, inclusive no Free',
          theirs:
            'Assistente de IA 24 horas por dia, 7 dias por semana. Atendentes de segunda a sexta, das 8h às 16h (horário do leste dos EUA)',
        },
      ],
    },
  ],
  notes: [
    [
      'O Formester também tem ',
      { text: 'formulários offline', href: lp('/features/offline-forms/') },
      ' e ',
      { text: 'campos pré-preenchidos (em inglês)', href: lp('/features/pre-fill-fields/') },
      ' em todos os planos, e ',
      { text: 'tradução de formulários (em inglês)', href: lp('/features/multi-language-form-translations/') },
      ' no Business.',
    ],
  ],
}

// Section: integrations. Each card links to a page that already shows up for "formstack <tool> integration" searches.
const integrationsTitle = [
  { text: 'Substitua suas integrações do Formstack ', highlight: false, color: '#475467', bold: false },
  { text: 'pelo Formester', highlight: true, color: '#475467', bold: false },
]
const integrationCards = [
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Google Sheets',
    body: 'Adicione cada resposta do Formester a uma planilha, em uma nova linha. O Free conecta 1 planilha, e os planos pagos não têm limite.',
    link: lp('/integrations/google-sheets/'),
    linkText: 'Integração com Google Sheets',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Slack',
    body: 'Publique as novas respostas do Formester em um canal do Slack, para sua equipe ver sem abrir outro aplicativo.',
    link: lp('/integrations/slack/'),
    linkText: 'Integração com Slack',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Gmail',
    body: 'Envie os e-mails do Formester do seu próprio endereço do Gmail, inclusive os pedidos de aprovação.',
    link: lp('/integrations/gmail/'),
    linkText: 'Integração com Gmail (em inglês)',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Salesforce',
    body: 'Crie um lead, um contato ou outro registro do Salesforce a partir de cada resposta do Formester.',
    link: lp('/integrations/salesforce/'),
    linkText: 'Integração com Salesforce (em inglês)',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Asana',
    body: 'Crie uma tarefa no Asana a partir de cada resposta do Formester, com as respostas já preenchidas.',
    link: lp('/integrations/asana/'),
    linkText: 'Integração com Asana (em inglês)',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Webhooks e Zapier',
    body: 'Envie as respostas do Formester para o seu próprio sistema com um webhook, ou para milhares de aplicativos pelo Zapier. O Free inclui 1 webhook.',
    link: lp('/integrations/webhook/'),
    linkText: 'Integração com webhooks (em inglês)',
  },
]

// Section: which to pick.
const pickGuide = {
  heading: 'Formester ou Formstack: qual escolher?',
  intro:
    'Escolha o Formester se você quer formulários, aprovações e PDFs sem pagar pelo Suite. O Formstack é a melhor opção se a sua equipe trabalha dentro do Salesforce ou precisa de uma ferramenta de assinatura eletrônica.',
  cards: [
    {
      icon: IconListChecks,
      title: 'Você precisa de aprovações com pouco orçamento',
      paragraphs: [
        'Escolha o Formester. As aprovações estão em todos os planos, a partir de 100 execuções de fluxo de trabalho por mês no Free. O Formstack inclui aprovações a partir do Suite, a US$ 250 por mês.',
      ],
    },
    {
      icon: IconFileCheck,
      title: 'Você transforma envios em PDFs',
      paragraphs: [
        'Escolha o Formester Business, a US$ 45 por mês no plano anual. Um cliente preenche seu formulário de cadastro, e o Formester envia a ele por e-mail o contrato pronto em PDF. Não há limite mensal de PDFs.',
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Mais de três pessoas criam formulários',
      paragraphs: [
        'Escolha o Formester Business, que inclui 25 membros da equipe. O Formstack Suite inclui 3 usuários criadores, e você pode pagar para adicionar mais.',
      ],
    },
    {
      icon: IconHeart,
      title: 'Você coleta dados de saúde',
      paragraphs: [
        [
          'Os dois podem servir. O Formstack vende HIPAA como complemento do Forms e do Suite. O Formester assina um Business Associate Agreement (BAA) no Enterprise, que tem preço personalizado. Leia sobre os ',
          { text: 'formulários HIPAA do Formester (em inglês)', href: lp('/hipaa-compliant-form-builder/') },
          '.',
        ],
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Quando continuar no Formstack',
    reasons: [
      'Você precisa de um fornecedor com SOC 2 ou ISO 27001. O Formester ainda não tem nenhum dos dois.',
      'Sua equipe cria e gerencia formulários dentro do Salesforce. O Formester Business pode enviar respostas ao Salesforce, mas você cria os formulários no Formester.',
      'Você precisa dos documentos prontos em arquivos do Word. O Formester cria apenas PDFs.',
      'Você envia contratos para serem assinados. O Suite inclui o Formstack Sign com assinaturas eletrônicas ilimitadas. O Formester tem um campo de assinatura dentro do formulário.',
    ],
  },
}

// Section: switch. Steps match the app's import screen (import-form-layout.vue) and lib/migrator/formstack.rb.
const moveSteps = {
  badge: 'Migração',
  heading: 'Traga seus formulários do Formstack para o Formester',
  intro:
    'Você não precisa refazer à mão seus formulários do Formstack. O Formester copia as perguntas, as páginas e a lógica, um formulário por vez.',
  buttons: [{ id: 'start', text: 'Comece grátis', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Escolha Importar do Formstack',
      description: [
        'No Formester, crie um formulário, clique em ',
        { strong: 'Importar formulário' },
        ' e depois em ',
        { strong: 'Importar do Formstack' },
        '. Você também pode ir direto para a ',
        { text: 'página de importação do Formstack', href: FORMSTACK_IMPORT_URL, newTab: true },
        '.',
      ],
      visual: { button: 'Importar do Formstack' },
    },
    {
      title: 'Cole seu token de acesso do Formstack e escolha um formulário',
      description: [
        'Para isso, seu plano do Formstack precisa ter acesso à API. O Formester usa o token na importação e nunca o guarda. Escolha seu formulário na lista e clique em ',
        { strong: 'Gerar formulário' },
        '. Não tem acesso à API? Envie seu formulário em PDF ou descreva-o, e ',
        { text: 'a IA cria para você', href: lp('/ai-form-generator/') },
        '.',
      ],
      visual: {
        fields: [
          { label: 'Token de acesso pessoal do Formstack', value: '••••••••••••7c1e' },
          { label: 'Selecionar um formulário', value: 'Cadastro de cliente', select: true },
        ],
        button: 'Gerar formulário',
      },
    },
    {
      title: 'Confira seu novo formulário do Formester',
      description:
        'O Formester copia suas perguntas, quebras de página, campos obrigatórios e regras de mostrar ou ocultar. Campos de assinatura, avaliação, matriz, tabela e upload de arquivos também vêm junto. Adicione de novo os campos de pagamento e de produto e depois atualize as regras que os usam. Regras que usam E ou OU funcionam a partir do Formester Personal, a US$ 12 por mês no plano anual.',
      visual: {
        items: [
          { text: 'Perguntas e páginas', status: 'Importado', done: true },
          { text: 'Regras de mostrar ou ocultar', status: 'Importado', done: true },
          { text: 'Campos de pagamento e de produto', status: 'Refazer', done: false },
        ],
      },
    },
    {
      title: 'Compartilhe o novo formulário do Formester',
      description:
        'Configure suas aprovações e PDFs no Formester e envie uma resposta de teste. Baixe seus envios antigos do Formstack antes de cancelar, porque a importação copia só o formulário. Depois, troque o link ou o formulário incorporado do Formstack no seu site.',
      visual: {
        items: [
          { text: 'Resposta de teste recebida', status: 'Feito', done: true },
          { text: 'Envios antigos baixados', status: 'Feito', done: true },
          { text: 'Novo formulário no seu site', status: 'Feito', done: true },
        ],
      },
    },
  ],
}

const testimonialsHeading = [
  { text: 'O que as equipes dizem ', highlight: false, color: '#475467', bold: false },
  { text: 'no G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  // Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026.
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'As opções de PDF e e-mail são sólidas e fáceis de usar. O suporte é incomparável!',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'O suporte deles é excelente. Respondem rápido a qualquer dúvida e também ajudam em questões técnicas e na solução de problemas.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Ter um só lugar para criar diferentes tipos de formulário e coletar respostas deixa essa parte do meu trabalho mais fácil.',
  },
]

const relatedTitle = [
  { text: 'Compare os concorrentes do Formstack ', highlight: false, color: '#475467', bold: false },
  { text: 'e as alternativas', highlight: true, color: '#475467', bold: false },
]
const relatedCards = [
  {
    title: 'Jotform vs Formstack',
    body: 'As duas ferramentas lado a lado, com o Formester como terceira opção.',
    link: lp('/jotform-vs-formstack/'),
    linkText: 'Leia a comparação (em inglês)',
  },
  {
    title: 'Melhores alternativas ao Formstack',
    body: 'Alternativas ao Formstack comparadas em preço e recursos.',
    link: lp('/blog/best-formstack-alternatives/'),
    linkText: 'Veja a lista (em inglês)',
  },
  {
    title: 'Alternativa ao Cognito Forms',
    body: 'Como o Formester se compara ao Cognito Forms.',
    link: lp('/cognito-forms-alternative/'),
    linkText: 'Comparar (em inglês)',
  },
  {
    title: 'Alternativa ao Jotform',
    body: 'Como o Formester se compara ao Jotform.',
    link: lp('/jotform-alternative/'),
    linkText: 'Comparar',
  },
]

const faqTitle = [
  { text: 'Perguntas sobre a alternativa ao Formstack', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: 'Existe uma alternativa grátis ao Formstack?',
    body: 'Sim. O Formester tem um plano grátis com formulários e respostas ilimitados, um campo de assinatura e pagamentos com Stripe, PayPal ou Authorize.Net. Ele também inclui o criador de formulários com IA e 100 execuções de fluxo de trabalho por mês para aprovações. Os documentos em PDF estão no Formester Business, a US$ 45 por mês no plano anual.',
  },
  {
    id: 2,
    header: 'Qual é a melhor alternativa ao Formstack?',
    body: 'Depende do uso que você faz do Formstack. O Formester serve para equipes que precisam de formulários, aprovações e PDFs preenchidos automaticamente em um só plano, a US$ 45 por mês no plano anual. O Docupilot serve para equipes que só precisam de documentos. Vale conhecer o FormAssembly se a sua equipe trabalha no Salesforce.',
  },
  {
    id: 3,
    header: 'Quanto custa o Formstack?',
    body: 'O Formstack Forms custa US$ 83 por mês no plano anual, ou US$ 99 no pagamento mensal. O Formstack Suite custa US$ 250 por mês no plano anual, ou US$ 299 no pagamento mensal. O Formstack não tem plano grátis, mas oferece um teste grátis de 14 dias do Formstack Forms.',
  },
  {
    id: 4,
    header: 'Como o Formstack se chama agora? O Formstack é o mesmo que a Intellistack?',
    body: 'A Intellistack é a empresa por trás do Formstack. Ela mudou o nome de Formstack para Intellistack em junho de 2025. Os produtos continuam com o nome Formstack, incluindo Formstack Forms, Formstack Documents e Formstack Sign.',
  },
  {
    id: 5,
    header: 'Quais são as desvantagens do Formstack?',
    body: 'As principais desvantagens do Formstack são o preço e os limites dos planos. O Formstack não tem plano grátis. O Formstack Forms permite 1 usuário criador, 25 formulários e 1.000 envios por formulário. Aprovações e documentos exigem o Suite, a US$ 250 por mês no plano anual.',
  },
  {
    id: 6,
    header: 'Posso levar meus formulários do Formstack para o Formester?',
    body: 'Sim. No Formester, escolha Importar formulário e depois Importar do Formstack, cole seu token de acesso do Formstack e escolha um formulário. Para o token, seu plano do Formstack precisa ter acesso à API. Sem esse acesso, envie seu formulário em PDF e a IA do Formester cria o formulário para você. O plano Free inclui 2 formulários com IA por dia.',
  },
  {
    id: 7,
    header: 'O Formester tem aprovações como o Formstack?',
    body: 'Sim. O Formester tem uma etapa de aprovação que envia um e-mail a cada pessoa que aprova, e essas pessoas não precisam de conta. Você pode adicionar vários níveis, como o gestor e depois o financeiro. As aprovações estão em todos os planos do Formester, com 100 execuções de fluxo de trabalho por mês no Free e 10.000 no Business.',
  },
  {
    id: 8,
    header: 'Qual é uma boa alternativa ao Formstack Documents (WebMerge)?',
    body: 'O Formester é uma boa alternativa ao Formstack Documents se você cria PDFs a partir de respostas de formulários. Você envia seu próprio PDF ou cria um, e depois coloca nele os campos do formulário. Cada envio preenche o PDF, e o Formester manda por e-mail, salva no Google Drive ou oferece para download. Isso faz parte do Formester Business, a US$ 45 por mês no plano anual.',
  },
  {
    id: 9,
    header: 'O Formester atende à HIPAA como o Formstack?',
    body: 'Sim, no plano Enterprise do Formester, que inclui um Business Associate Agreement (BAA) assinado. O Formstack vende HIPAA como complemento dos planos Forms e Suite.',
  },
  {
    id: 10,
    header: 'Qual é melhor, Formstack ou Jotform?',
    body: 'O Jotform é melhor se você quer um plano grátis ou uma biblioteca grande de modelos. O Formstack é melhor se a sua equipe trabalha dentro do Salesforce ou precisa dos documentos prontos em arquivos do Word.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver preços', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    {
      name: 'keywords',
      content:
        'alternativa ao formstack, concorrentes do formstack, alternativa ao formstack documents, alternativa ao webmerge, formstack grátis',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content:
        'Contrato em PDF antes e depois do preenchimento automático com as respostas de um formulário do Formester',
    },
    { property: 'article:modified_time', content: '2026-12-29' },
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
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Business, plano anual', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Alternativa ao Formstack', item: PAGE_URL },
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

<style src="../assets/css/pages/formstack-alternative.global.css"></style>

<style scoped src="../assets/css/pages/formstack-alternative.css"></style>
