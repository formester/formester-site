<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Criar formulário"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Mais de ${USER_COUNT} usuários no mundo todo`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Modelos"
      description="Escolha o modelo mais parecido com o que as pessoas costumam escrever para você e mude as perguntas, as cores e o logo. Os modelos estão em inglês."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Veja todos os
      <NuxtLink :to="lp('/templates/categories/contact-forms/')">modelos de formulário de contato (em inglês)</NuxtLink>
      ou busque ideias de design nestes
      <NuxtLink :to="lp('/blog/contact-form-design-tips-best-practices-and-examples/')"
        >exemplos de formulário de contato (em inglês)</NuxtLink
      >.
    </p>

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como criar um formulário de contato para o seu site"
      description="Comece pela caixa no topo desta página ou por um modelo. Depois defina quem recebe as respostas e coloque o formulário no seu site."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="websites"
      eyebrow="Funciona com o seu site"
      description="Copie o código da aba Embed e cole na sua página. O formulário se adapta a celulares e computadores."
      columns="3"
      :title="websitesTitle"
      :cards="websiteCards"
      class="page-component-item"
    />
    <p class="if-note">
      Você escreve o próprio HTML? Compare as outras formas de
      <NuxtLink :to="lp('/blog/how-to-create-a-contact-form/')">criar um formulário de contato (em inglês)</NuxtLink>.
    </p>

    <AlternatingRows
      id="responses"
      eyebrow="Depois que alguém escreve para você"
      background="var(--gray-25, #fcfcfd)"
      :title="responsesTitle"
      :rows="responsesRows"
      class="page-component-item"
    />
    <p class="if-note cfg-note">
      No plano Business, você também pode enviar
      <a :href="lp('/integrations/asana/') + '#capabilities'">pedidos de projeto para o Asana (em inglês)</a> como novas
      tarefas.
    </p>

    <ComparisonTable
      id="compare"
      eyebrow="Comparação"
      colThem="Jotform"
      colThem2="Contact Form 7"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Veja a comparação completa entre <NuxtLink :to="lp('/jotform-alternative/')">Formester e Jotform</NuxtLink> ou
      compare
      <NuxtLink :to="lp('/blog/best-contact-form-plugins-for-wordpress/')"
        >plugins de formulário de contato para WordPress (em inglês)</NuxtLink
      >.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Comece grátis"
      heading="Coloque um formulário de contato no seu site hoje mesmo"
      description="Crie seu formulário grátis, escolha quem recebe as respostas e cole na sua página."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.pt'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/formulario-de-contato-para-site/'
const META_TITLE = 'Formulário de contato para site grátis | Formester'
const META_DESCRIPTION =
  'Crie um formulário de contato para site grátis. Descreva o que você precisa, escolha quem recebe as respostas e coloque no WordPress, no Wix ou em outro site.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const IMAGE_BASE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]
const image = (file, width, height, alt, className = 'if-shot') =>
  `<img src='${IMAGE_BASE}${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='${className}' />`

const heroTitle = [
  { text: 'Formulário de contato', highlight: true, color: '#000000', bold: false },
  { text: ' para site: crie o seu online', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Diga por que as pessoas entram em contato, e a IA monta o formulário de contato. Coloque no seu site grátis e receba um e-mail quando alguém escrever para você.'
const heroPlaceholder =
  'Descreva seu formulário de contato. Exemplo: Um formulário de contato para uma empresa de encanamento. Peça nome, telefone, endereço e o que precisa de conserto.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Site de empresa',
    text: 'Crie um formulário de contato para o site de uma pequena empresa. Peça nome, e-mail e telefone (opcional). Adicione uma pergunta sobre o assunto com Vendas, Suporte e Outro. Termine com uma caixa de mensagem e um botão Enviar mensagem.',
  },
  {
    id: 2,
    label: 'Pedido de orçamento',
    text: 'Crie um formulário de pedido de orçamento para uma empresa de reformas. Peça nome, e-mail, telefone, o serviço desejado, uma faixa de orçamento e quando a obra deve começar. Adicione uma caixa para os detalhes do projeto e um upload de arquivos para fotos.',
  },
  {
    id: 3,
    label: 'Atendimento ao cliente',
    text: 'Crie um formulário de contato de suporte para uma loja virtual. Peça nome, e-mail, número do pedido e o tipo de problema: Entrega, Devolução, Item danificado ou Outro. Adicione uma caixa de mensagem e um upload de arquivos para fotos.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plano Free' },
  { id: 2, text: 'Sem cartão de crédito' },
  { id: 3, text: 'Sem programar' },
]

const templatesTitle = plain('Formulários de contato grátis para o seu site')
const template = (title, body, slug, file, height, alt) => ({
  title,
  body,
  mockHtml: image(file, 1600, height, alt, 'cfg-form'),
  link: lp(`/templates/${slug}/`),
  linkText: 'Ver modelo',
})
const templateCards = [
  template(
    'Formulário de contato simples',
    'Para qualquer site em que uma pessoa lê as respostas.',
    'contact-form-template-1660',
    'f6c0aeeda241e398_simple-contact-form.pt',
    1300,
    'Formulário de contato simples com nome, e-mail, telefone, uma pergunta e uma caixa para detalhes',
  ),
  template(
    'Formulário de contato com assuntos',
    'Para equipes que respondem perguntas de vendas, suporte e imprensa.',
    'contact-form',
    '849f110900df9a09_contact-form-with-topics.pt',
    1302,
    'Formulário de contato com uma lista de assuntos, para a pessoa certa ler a resposta',
  ),
  template(
    'Formulário de consulta',
    'Para empresas com vários departamentos ou filiais.',
    'inquiry-form',
    '5ad18cbadc983043_inquiry-form-by-department.pt',
    1318,
    'Formulário de consulta em que o visitante escolhe um departamento e uma filial',
  ),
  template(
    'Formulário de orçamento',
    'Para serviços em que o preço depende do trabalho.',
    'quote-form',
    'bac4602607eeb40e_quote-request-form.pt',
    1282,
    'Formulário de orçamento com o serviço, o valor, o prazo e os detalhes do projeto',
  ),
  template(
    'Formulário para pedir uma ligação',
    'Para visitantes que preferem falar por telefone.',
    'call-back-form-template',
    'a3d93fb754f71a8a_callback-request-form.pt',
    1076,
    'Formulário para pedir uma ligação com telefone, data e horário',
  ),
  template(
    'Formulário de suporte',
    'Para problemas com um produto, com espaço para uma foto.',
    'technical-support-form-3069',
    '2eac5dc763d82c72_support-contact-form.pt',
    1450,
    'Formulário de suporte técnico com o produto, a versão, o problema e uma foto',
  ),
]

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar formulário grátis', type: 'Primary' }]
// Real screenshots from the Formester app (demo data).
const howSteps = [
  {
    id: 1,
    title: 'Confira as perguntas',
    description:
      'Nome, e-mail e mensagem bastam para a maioria dos sites. Adicione uma pergunta sobre o assunto se pessoas diferentes respondem vendas e suporte.',
    rawHtml: image(
      'c533c5f4d2f661a6_step-1-questions',
      1300,
      760,
      'Um formulário de contato no editor do Formester, com as configurações da pergunta sobre o assunto abertas',
    ),
  },
  {
    id: 2,
    title: 'Escolha quem recebe as respostas',
    description:
      'Você recebe um e-mail a cada nova resposta. Para enviar também à sua equipe, abra Automate, depois Email Notifications, e adicione os endereços.',
    rawHtml: image(
      '52599de590344ea1_step-2-emails',
      1300,
      400,
      'Notificações por e-mail no Formester com uma pessoa que recebe cada resposta na hora',
    ),
  },
  {
    id: 3,
    title: 'Escreva uma resposta automática',
    description:
      'A resposta automática avisa que você recebeu a mensagem e quando vai responder. Ela sai da sua própria conta de e-mail, então conecte a conta primeiro.',
    rawHtml: image(
      '3f9142df199bd5bf_step-3-reply',
      1300,
      1009,
      'Uma resposta automática no Formester que agradece e avisa que a resposta chega em um dia útil',
    ),
  },
  {
    id: 4,
    title: 'Coloque no seu site',
    description:
      'Publique o formulário e abra a aba Embed. Mostre na página, como pop-up ou como barra lateral, clique em View code e copie o código.',
    rawHtml: image(
      'cbc1fcf1adc41f8b_step-4-embed',
      1300,
      760,
      'A aba Embed do Formester com uma prévia do formulário de contato e uma lista de criadores de sites',
    ),
  },
]

const websitesTitle = plain('Formulário de contato para site de qualquer tipo')
const websiteCards = [
  {
    title: 'WordPress',
    body: 'Instale o plugin do Formester ou cole o código em uma página.',
    link: lp('/blog/how-to-add-a-wordpress-contact-form-without-a-plugin/'),
    linkText: 'Guia do WordPress (em inglês)',
  },
  {
    title: 'Wix',
    body: 'Use o app do Formester para Wix ou cole o código.',
    link: lp('/blog/how-to-embed-online-forms-in-wix-website/'),
    linkText: 'Guia do Wix (em inglês)',
  },
  {
    title: 'Shopify',
    body: 'Cole o código em uma seção Custom Liquid da sua loja.',
    link: lp('/blog/how-to-add-custom-forms-in-shopify/'),
    linkText: 'Guia do Shopify (em inglês)',
  },
  {
    title: 'Webflow',
    body: 'Arraste um elemento Embed para a página e cole o código.',
    link: lp('/blog/how-to-add-a-form-to-webflow/'),
    linkText: 'Guia do Webflow (em inglês)',
  },
  {
    title: 'Canva',
    body: 'Escolha Embed em Elements e cole o código.',
    link: lp('/blog/how-to-add-a-contact-us-form-to-canva-website/'),
    linkText: 'Guia do Canva (em inglês)',
  },
  {
    title: 'Qualquer outro site',
    body: 'Cole o código onde o seu site aceitar HTML ou compartilhe um link do formulário.',
    link: lp('/features/embed-forms/'),
    linkText: 'Ver como incorporar um formulário',
  },
]

const responsesTitle = plain('Todas as respostas em um só lugar')
const responsesRows = [
  {
    title: 'Encontre qualquer resposta depois',
    body: 'E-mails se perdem na caixa de entrada. O Formester também salva cada resposta em uma tabela, e toda a sua equipe vê quem escreveu e o que perguntou.',
    bullets: [
      { text: 'Busque um nome ou filtre por assunto.' },
      { text: 'Baixe a lista em um arquivo CSV.' },
      { text: 'Ative o reCAPTCHA ou o Cloudflare Turnstile para bloquear spam, também no plano Free.' },
    ],
    link: lp('/features/spam-protection/'),
    linkText: 'Ver como bloquear spam (em inglês)',
    mediaHtml: image(
      'a32d9a98aef9b6f9_results',
      1300,
      450,
      'Respostas de um formulário de contato no Formester, com nome, e-mail, assunto e mensagem em cada linha',
    ),
  },
  {
    title: 'Envie as respostas para as ferramentas que você usa',
    body: 'Conecte o formulário uma vez e cada nova resposta é adicionada para você. Não é preciso copiar nomes e e-mails à mão.',
    bullets: [
      { text: 'Google Sheets, Slack, Notion e Mailchimp funcionam no plano Free.' },
      { text: 'O HubSpot está incluído nos planos pagos.' },
      { text: 'Use o Zapier para conectar outros apps.' },
    ],
    link: lp('/blog/how-to-send-contact-form-data-to-google-sheets-free/'),
    linkText: 'Enviar respostas para o Google Sheets (em inglês)',
    mediaHtml: image(
      '20443b22c6b5f96e_integrations',
      1300,
      760,
      'A aba de integrações do Formester com Airtable, Asana, Google Drive, Google Sheets e HubSpot',
    ),
  },
]

const compareTitle = plain('Formester, Jotform ou Contact Form 7?')
const compareDescription =
  'O Jotform tem um plano gratuito com limites mensais. O Contact Form 7 é um plugin gratuito para quem usa WordPress.'
const compareRows = [
  {
    feature: 'Onde funciona',
    us: 'Qualquer site ou como link',
    them: 'Qualquer site ou como link',
    them2: 'Sites em WordPress',
  },
  {
    feature: 'Formulários no plano gratuito',
    us: 'Ilimitados',
    them: '5',
    them2: 'Sem planos, o plugin é grátis',
  },
  {
    feature: 'Respostas no plano gratuito',
    us: 'Ilimitados',
    them: '100 por mês',
    them2: 'Enviadas para o seu e-mail',
  },
  {
    feature: 'Resposta automática',
    us: 'Com a sua própria mensagem',
    them: 'Com a sua própria mensagem',
    them2: 'Com a sua própria mensagem',
  },
  {
    feature: 'Onde as respostas ficam salvas',
    us: 'Em uma tabela com busca e filtros',
    them: 'Na sua conta, até 500 no plano gratuito',
    them2: 'Precisa de outro plugin, como o Flamingo',
  },
]

const testimonialsHeading = plain('O que dizem sobre o Formester')
const testimonials = [
  {
    id: 1,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'O Formester é uma solução única, completa e fácil de encaixar para enviar formulários por e-mail, com todas as funções de que meu site precisa.',
  },
  {
    id: 2,
    name: 'Dr. Michele Ross',
    position: 'Founder, Infused Health',
    comment:
      'Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Finalmente encontrei o Formester, e ainda bem. Em layout e flexibilidade dos formulários, o Formester foi melhor do que todos os outros.',
  },
]

const faqTitle = plain('Perguntas sobre o formulário de contato')
const faqList = [
  {
    id: 1,
    header: 'O que é um formulário de contato online?',
    body: 'Um formulário de contato online é um formulário curto no seu site para as pessoas enviarem uma mensagem. Você não precisa mostrar seu e-mail e escolhe o que elas devem informar.',
  },
  {
    id: 2,
    header: 'O gerador de formulário de contato do Formester é grátis?',
    body: 'Sim. O plano Free do Formester inclui formulários ilimitados, respostas ilimitadas, notificações por e-mail e o criador de formulários com IA. Os formulários gratuitos mostram um pequeno selo “Made with Formester”, que você pode tirar em um plano pago.',
  },
  {
    id: 3,
    header: 'Dá para criar um formulário de contato para site sem programar?',
    body: 'Sim. Descreva o formulário ou escolha um modelo no Formester e mude o que quiser clicando nas perguntas. Para colocar no seu site, você copia um único código e cola na sua página.',
  },
  {
    id: 4,
    header: 'Para onde vão as respostas do meu formulário de contato do Formester?',
    body: 'O Formester envia cada nova resposta por e-mail e a salva nos seus resultados. Você pode incluir mais pessoas nos e-mails ou enviar as respostas para o Google Sheets, o Slack e outras ferramentas.',
  },
  {
    id: 5,
    header: 'Como evitar spam no meu formulário de contato?',
    body: 'Adicione o reCAPTCHA ou o Cloudflare Turnstile ao seu formulário do Formester. Os dois estão no plano Free. Os planos pagos também têm proteção contra spam com IA, que verifica o que a mensagem diz.',
  },
  {
    id: 6,
    header: 'Dá para anexar um arquivo em um formulário de contato do Formester?',
    body: 'Sim. Adicione uma pergunta de upload de arquivos para fotos, capturas de tela ou documentos. O plano Free inclui 100 MB de armazenamento de arquivos.',
  },
  {
    id: 7,
    header: 'Posso usar um formulário de contato sem ter um site?',
    body: 'Sim. Todo formulário do Formester tem seu próprio link e QR code. Coloque o link na assinatura do e-mail ou no perfil das redes sociais e imprima o QR code em um cartaz ou cartão de visita.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar formulário grátis', type: 'Primary', showArrow: true }]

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
    name: 'Gerador de formulário de contato do Formester',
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
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Formulário de contato para site', item: PAGE_URL },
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

<style scoped src="../assets/css/pages/intake-form.css"></style>
<style scoped>
/* Same height for every form picture, whatever the length of the form. */
.if-page :deep(.cfg-form) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.cfg-note {
  max-width: none;
  background: var(--gray-25, #fcfcfd);
}
</style>
