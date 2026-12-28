<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Formulários e respostas ilimitados em todos os planos · Documentos em PDF no Business, a partir de US$ 45/mês"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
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
          contra US$ 540, no plano anual). Veja os <NuxtLink :to="lp('/pricing/')">preços do Formester</NuxtLink> para
          conhecer os planos atuais. Todos os preços estão em dólares americanos (USD).
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Por que as equipes trocam"
      description="Onde os limites dos planos do Formstack mais se afastam dos do Formester."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documentos"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Formstack Documents vs Formester"
      description="O que é preciso para preencher um PDF a partir de cada envio de formulário em cada plataforma."
      colUs="Formester"
      colThem="Formstack Documents"
      background="var(--gray-25, #fcfcfd)"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="features"
      eyebrow="Recursos"
      description="Os recursos de formulário que as equipes usam todos os dias, com o plano do Formester que inclui cada um."
      columns="3"
      :title="featuresTitle"
      :cards="featureCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="switch"
      badge="Migração"
      heading="Traga seus formulários do Formstack em poucos minutos"
      description="Você não precisa refazer os formulários à mão. O Formester lê os formulários no Formstack e recria as perguntas, as páginas e a lógica."
      :buttons="switchButtons"
      :steps="switchSteps"
      class="page-component-item"
    />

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
      heading="Traga seus formulários do Formstack de graça"
      description="Importe um formulário do Formstack, confira e compartilhe o novo link. Adicione documentos em PDF quando precisar."
      :buttons="ctaButtons"
      trustText="Documentos em PDF no Business, a partir de US$ 45/mês no plano anual"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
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

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/alternativa-ao-formstack/'
const META_TITLE = 'Alternativa ao Formstack com formulários e PDF | Formester'
const META_DESCRIPTION =
  'Alternativa ao Formstack com formulários, aprovações e PDFs em um só plano. Comece grátis: Business a US$ 45/mês, contra US$ 250/mês do Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Real product screenshots, injected as raw HTML so they carry width/height and lazy loading.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Editor de PDF do Formester com campos de formulário posicionados em um modelo de contrato',
  true,
)}</div>`

const heroBadge = { text: 'Alternativa ao Formstack', tag: '', link: null }
const heroTitle = [
  { text: 'A alternativa ao Formstack com ', highlight: false, color: '#475467', bold: false },
  { text: 'formulários, aprovações e documentos em PDF', highlight: true, color: '#475467', bold: false },
  { text: ' em um só plano', highlight: false, color: '#475467', bold: false },
]
const heroDescription =
  'O Formstack não tem plano grátis. O plano Forms começa em US$ 83/mês para um usuário, e documentos e aprovações exigem o Suite, a US$ 250/mês. O Formester é grátis, com formulários e respostas ilimitados, e o Business (US$ 45/mês, 25 membros da equipe) acrescenta PDFs preenchidos automaticamente.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Importe seus formulários do Formstack', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Formstack vs Formester: ', highlight: false, color: '#475467', bold: false },
  { text: 'preços', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'O Formstack vende dois planos de autoatendimento, e só o Suite inclui documentos e roteamento de aprovações.'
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
    label: 'Roteamento de aprovações',
    values: [
      'Não incluído',
      'Incluído',
      'Fluxos de trabalho, 100 execuções/mês',
      'Fluxos de trabalho, 10.000 execuções/mês',
    ],
  },
  {
    label: 'Documentos a partir dos envios',
    values: ['Não incluído', '250 entregas/mês', 'Não incluído', 'Editor de PDF, sem limite mensal'],
  },
  {
    label: 'Plano grátis ou teste',
    values: ['Teste de 14 dias', 'Sem teste grátis', 'Grátis para sempre', 'Upgrade a partir do Free'],
  },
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
    body: 'O Formstack Forms permite 25 formulários e 1.000 envios por formulário. Todos os planos do Formester, inclusive o Free, têm formulários e respostas ilimitados.',
    link: lp('/pricing/'),
    linkText: 'Compare os planos do Formester',
  },
  {
    tag: 'Plano Business',
    tagColor: 'blue',
    title: 'Espaço para a equipe toda',
    body: 'O Business inclui 25 membros da equipe, contra 1 criador no Formstack Forms e 3 no Suite. Os colegas podem editar o mesmo formulário ao mesmo tempo.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Colaboração em tempo real (em inglês)',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Documentos sem o preço do Suite',
    body: 'O Formstack coloca a geração de documentos no Suite, a US$ 250/mês. No Formester ela faz parte do Business, a US$ 45/mês, e já vem dentro de cada formulário.',
    link: '#documents',
    linkText: 'Veja como os documentos funcionam',
  },
  {
    tag: 'Todos os planos',
    tagColor: 'amber',
    title: 'Aprovações e automações já incluídas',
    body: 'Os fluxos de trabalho enviam um envio aos aprovadores por e-mail e seguem um caminho diferente para cada resposta. O plano Free inclui 100 execuções de fluxo de trabalho por mês.',
    link: lp('/features/workflows/'),
    linkText: 'Conheça os fluxos de trabalho (em inglês)',
  },
]

// Section: documents.
const docsTitle = [
  { text: 'Uma alternativa ao Formstack Documents ', highlight: false, color: '#475467', bold: false },
  { text: 'que fica dentro dos seus formulários', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'O Formstack Documents (antes chamado WebMerge) vem com o plano Suite, a US$ 250/mês, e com 250 entregas de documentos por mês. No Formester, cada formulário tem o próprio Editor de PDF, então você cria o formulário e o documento que ele preenche em um só lugar. Ele faz parte do plano Business, US$ 45/mês no plano anual.'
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
    title: 'O PDF sai sozinho',
    body: 'Escolha PDF conectado em qualquer lugar para onde o Formester envia um envio. Ele vai anexado à sua notificação ou à resposta automática para quem respondeu, aparece na página de agradecimento, é salvo no Google Drive ou segue como link em um webhook ou em uma etapa de fluxo de trabalho. Você também pode baixar vários de uma vez em Resultados.',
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
  { text: 'Formulários e documentos, ', highlight: false, color: '#475467', bold: false },
  { text: 'um só plano', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Plano de que você precisa',
    us: 'Business, US$ 45/mês no plano anual, 25 membros da equipe',
    them: 'Suite, US$ 250/mês no plano anual, 3 usuários criadores',
  },
  {
    feature: 'Onde fica o modelo',
    us: 'Uma aba Editor de PDF em cada formulário',
    them: 'Formstack Documents, um produto separado dentro do Suite',
  },
  { feature: 'Documentos por mês', us: 'Sem limite mensal', them: '250 entregas no Suite' },
]

// Section: features.
const featuresTitle = [
  { text: 'Os recursos de formulário que você usa, ', highlight: false, color: '#475467', bold: false },
  { text: 'e o plano que os inclui', highlight: true, color: '#475467', bold: false },
]
const featureCards = [
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Lógica condicional',
    body: 'Mostre ou oculte perguntas com base em respostas anteriores. Saltos entre páginas e regras E/OU estão no plano Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Lógica condicional',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Pagamentos',
    body: 'Receba pagamentos com Stripe, PayPal ou Authorize.Net dentro do formulário.',
    link: lp('/features/online-payments/'),
    linkText: 'Pagamentos online',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Campo de assinatura',
    body: 'Quem responde desenha a assinatura em qualquer dispositivo.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Assinaturas eletrônicas',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Salvar e continuar',
    body: 'Quem responde salva um formulário longo e termina depois.',
    link: lp('/features/save-and-continue/'),
    linkText: 'Salvar e continuar',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Envios parciais',
    body: 'Veja o que as pessoas digitaram antes de sair do formulário.',
    link: lp('/features/partial-submissions/'),
    linkText: 'Envios parciais (em inglês)',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'Tradução de formulários',
    body: 'Ofereça um mesmo formulário em vários idiomas.',
    link: lp('/features/multi-language-form-translations/'),
    linkText: 'Formulários em vários idiomas (em inglês)',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Formulários offline',
    body: 'Colete respostas sem conexão e sincronize depois.',
    link: lp('/features/offline-forms/'),
    linkText: 'Formulários offline',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Campos pré-preenchidos',
    body: 'Preencha respostas já conhecidas pelo link, para as pessoas digitarem menos.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Campos pré-preenchidos (em inglês)',
  },
  {
    tag: 'Plano Free',
    tagColor: 'violet',
    title: 'Criador de formulários com IA',
    body: 'Descreva um formulário e receba um rascunho pronto para editar.',
    link: lp('/ai-form-generator/'),
    linkText: 'Gerador de formulários com IA',
  },
]

// Section: switch. Steps match the app's Import Form modal.
const switchButtons = [{ link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true }]
const uiChip = (text) => `<span class='fsa-ui-chip'>${text}</span>`
const switchSteps = [
  {
    title: 'Escolha Importar do Formstack',
    description: 'No Formester, crie um formulário, escolha Importar formulário e depois Importar do Formstack.',
    rawHtml: uiChip('Importar formulário') + uiChip('Importar do Formstack'),
  },
  {
    title: 'Cole o link do formulário e o seu token',
    description:
      'Cole o link do formulário do Formstack e um token de acesso pessoal do Formstack, e clique em Gerar formulário. O token é usado só na importação e não fica guardado.',
    rawHtml: uiChip('Token de acesso pessoal do Formstack') + uiChip('Gerar formulário'),
  },
  {
    title: 'Confira o formulário e depois adicione documentos',
    description:
      'Perguntas, quebras de página e lógica condicional vêm junto, inclusive campos de assinatura, avaliação, matriz e upload de arquivos. Adicione um modelo de PDF ou um fluxo de trabalho e compartilhe o novo link.',
  },
]

const testimonialsHeading = [
  { text: 'O que as equipes dizem ', highlight: false, color: '#475467', bold: false },
  { text: 'no G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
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

const relatedTitle = [{ text: 'Mais comparações', highlight: false, color: '#475467', bold: false }]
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

const faqTitle = [{ text: 'Perguntas frequentes', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'O Formstack é pago? Existe um plano grátis?',
    body: 'Sim, o Formstack é pago e não tem plano grátis. Ele oferece um teste grátis de 14 dias do Formstack Forms. O Forms custa US$ 83 por mês no plano anual (US$ 99 no mensal), e o Suite custa US$ 250 por mês no plano anual (US$ 299 no mensal).',
  },
  {
    id: 2,
    header: 'Como o Formstack se chama agora? O Formstack é o mesmo que a Intellistack?',
    body: 'A empresa por trás do Formstack mudou de marca para Intellistack em junho de 2025. Os produtos continuam sendo vendidos com o nome Formstack, incluindo Formstack Forms, Formstack Documents e Formstack Sign.',
  },
  {
    id: 3,
    header: 'Qual é a melhor alternativa ao Formstack?',
    body: 'Depende do que você faz no Formstack. Se você precisa de formulários, aprovações e documentos em PDF preenchidos automaticamente em um só plano, o Formester cobre os três, e o plano Business custa US$ 45 por mês no plano anual, contra US$ 250 do Formstack Suite.',
  },
  {
    id: 4,
    header: 'Existe uma alternativa grátis ao Formstack?',
    body: 'Sim. O plano Free do Formester tem formulários e respostas ilimitados, pagamentos com Stripe, PayPal ou Authorize.Net, campo de assinatura, o criador de formulários com IA e 100 execuções de fluxo de trabalho por mês. Os documentos em PDF estão no plano Business.',
  },
  {
    id: 5,
    header: 'Qual é uma boa alternativa ao Formstack Documents (WebMerge)?',
    body: 'O Editor de PDF do Formester. Você cria o documento do zero, sobre o seu próprio PDF ou com IA e depois posiciona nele os campos do formulário. Cada envio o preenche, e o PDF é enviado por e-mail, oferecido para download, salvo no Google Drive ou enviado por webhook. Ele faz parte do plano Business, US$ 45 por mês no plano anual.',
  },
  {
    id: 6,
    header: 'Posso levar meus formulários do Formstack para o Formester?',
    body: 'Sim. Crie um formulário, escolha Importar formulário, depois Importar do Formstack, e cole o link do formulário com um token de acesso pessoal do Formstack. Perguntas, quebras de página e lógica condicional vêm junto.',
  },
  {
    id: 7,
    header: 'O Formester tem aprovações como o Formstack?',
    body: 'Sim. Os fluxos de trabalho incluem uma etapa de Aprovação que envia um e-mail a cada aprovador a partir da sua própria conta de e-mail, e cada resultado pode levar a uma etapa seguinte diferente. Os fluxos de trabalho estão em todos os planos: o Free inclui 100 execuções por mês e o Business inclui 10.000.',
  },
  {
    id: 8,
    header: 'O que é melhor, Formstack ou Google Forms?',
    body: 'O Google Forms é grátis, mas não tem pagamentos, aprovações nem documentos em PDF. O Formstack tem tudo isso, mas todos os planos são pagos, e documentos e aprovações exigem o Suite. O Formester é grátis para começar, com pagamentos no plano Free e documentos em PDF no Business.',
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
      content: 'Um PDF de contrato antes e depois de um envio de formulário do Formester preenchê-lo',
    },
    { property: 'article:modified_time', content: '2026-10-15' },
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
