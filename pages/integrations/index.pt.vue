<template>
  <div>
    <IntegrationsDirectory
      eyebrow="Integrações"
      description="Com as integrações de formulários, cada envio pode atualizar uma planilha, avisar sua equipe, criar um lead ou receber um pagamento, tudo automaticamente. Sem código, pronto em minutos."
      searchPlaceholder="Buscar integrações: Sheets, Slack, Stripe…"
      directoryEyebrow="Explorar"
      directoryDescription="Busque pelo nome ou percorra a lista completa: cada integração nativa se conecta em minutos, sem código."
      metaText="35 integrações nativas · Mais de 8.000 apps via Zapier · Configuração sem código"
      showMarquee
      wedgeTitle="Não encontrou sua ferramenta?"
      wedgeBody="Zapier, n8n e webhooks conectam o Formester a mais de 8.000 apps. E, se você preferir uma integração nativa, conte para a gente: os pedidos orientam o nosso roadmap."
      :title="c0_title"
      :buttons="c0_buttons"
      :integrations="c0_integrations"
      :directoryTitle="c0_directoryTitle"
      :wedgeButtons="c0_wedgeButtons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Como funciona"
      description="Todas as integrações ficam na aba Automatizar do seu formulário e seguem a mesma configuração."
      columns="3"
      :title="c1_title"
      :cards="c1_cards"
      class="page-component-item"
    />

    <FaqSection centered :title="c2_title" :faqList="c2_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para sempre · sem cartão"
      heading="Pare de mover dados de formulários à mão"
      description="Crie um formulário, conecte suas ferramentas e deixe cada envio seguir sozinho para o lugar certo."
      :buttons="c3_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsDirectory from '@/components/integrations/IntegrationsDirectory.vue'

const lp = useLocalePath()

const c0_title = [
  {
    id: 5266,
    text: 'Conecte seus formulários às ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5271,
    text: 'ferramentas',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5267,
    text: ' que você já usa',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1858,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1859,
    link: '#integrations-grid',
    text: 'Ver integrações',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_integrations = [
  {
    id: 29,
    name: 'Google Sheets',
    description: 'Sincronize cada envio de formulário com o Google Sheets em tempo real.',
    link: lp('/integrations/google-sheets/'),
    category: 'Planilhas e dados',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 30,
    name: 'Google Drive',
    description: 'Salve os arquivos e PDFs dos envios direto na pasta do Drive que você escolher.',
    link: lp('/integrations/google-drive/'),
    category: 'Planilhas e dados',
    badge: null,
    iconUrl: null,
  },
  {
    id: 32,
    name: 'Notion',
    description: 'Sincronize os envios de formulário com um banco de dados do Notion automaticamente.',
    link: lp('/integrations/notion/'),
    category: 'Planilhas e dados',
    badge: null,
    iconUrl: null,
  },
  {
    id: 33,
    name: 'Monday.com',
    description: 'Envie as respostas para os seus quadros do Monday.com automaticamente.',
    link: lp('/integrations/monday/'),
    category: 'Gestão de trabalho',
    badge: null,
    iconUrl: null,
  },
  {
    id: 102,
    name: 'Asana',
    description: 'Crie tarefas no Asana automaticamente a partir dos envios de formulário.',
    link: lp('/integrations/asana/'),
    category: 'Gestão de trabalho',
    badge: 'Novo',
    iconUrl: null,
  },
  {
    id: 35,
    name: 'Slack',
    description: 'Receba avisos instantâneos no Slack quando um formulário for enviado.',
    link: lp('/integrations/slack/'),
    category: 'Comunicação e e-mail',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 34,
    name: 'Gmail',
    description: 'Envie e-mails pelo Gmail a partir dos seus formulários, com o seu próprio endereço.',
    link: lp('/integrations/gmail/'),
    category: 'Comunicação e e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 31,
    name: 'Outlook',
    description: 'Envie e-mails pelo Outlook a partir dos seus formulários, com o seu próprio SMTP.',
    link: lp('/integrations/outlook/'),
    category: 'Comunicação e e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 36,
    name: 'Sendgrid',
    description: 'Envie e-mails com a sua marca a partir dos formulários, com o seu Sendgrid.',
    link: '/features/smtp-integration/#sendgrid',
    category: 'Comunicação e e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 37,
    name: 'Mailgun',
    description: 'Envie e-mails personalizados dos formulários com o Mailgun.',
    link: '/features/smtp-integration/#mailgun',
    category: 'Comunicação e e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 60,
    name: 'Mailchimp',
    description: 'Adicione ou atualize contatos no público do Mailchimp a partir dos envios de formulário.',
    link: lp('/integrations/mailchimp/'),
    category: 'Comunicação e e-mail',
    badge: 'Novo',
    iconUrl: null,
  },
  {
    id: 38,
    name: 'Amazon SES',
    description: 'Envie e-mails de formulários em grande volume, com confiabilidade, pelo Amazon SES.',
    link: '/features/smtp-integration/#amazon-ses',
    category: 'Comunicação e e-mail',
    badge: null,
    iconUrl: null,
  },
  {
    id: 46,
    name: 'HubSpot CRM',
    description: 'Envie novos leads dos formulários para o HubSpot CRM na hora.',
    link: lp('/integrations/hubspot/'),
    category: 'CRM e vendas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 103,
    name: 'Pipedrive',
    description: 'Envie as respostas para o Pipedrive como pessoas e negócios vinculados.',
    link: lp('/integrations/pipedrive/'),
    category: 'CRM e vendas',
    badge: 'Novo',
    iconUrl: null,
  },
  {
    id: 39,
    name: 'GoHighLevel',
    description: 'Sincronize os envios de formulário com o seu CRM GoHighLevel automaticamente.',
    link: lp('/integrations/gohighlevel/'),
    category: 'CRM e vendas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 57,
    name: 'Salesforce',
    description: 'Envie novos leads dos formulários direto para o Salesforce, mapeados para qualquer objeto.',
    link: lp('/integrations/salesforce/'),
    category: 'CRM e vendas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 40,
    name: 'Automotive CRM (ADF/XML)',
    description: 'Envie as respostas como leads ADF/XML para VinSolutions, DealerSocket, ELEAD, ProMax e outros.',
    link: lp('/integrations/automotive-crm/'),
    category: 'CRM e vendas',
    badge: null,
    iconUrl: null,
  },
  {
    id: 41,
    name: 'Stripe',
    description: 'Receba pagamentos seguros com o Stripe direto nos seus formulários, de graça.',
    link: lp('/integrations/stripe/'),
    category: 'Pagamentos',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 42,
    name: 'PayPal',
    description: 'Aceite pagamentos com PayPal com facilidade, direto pelos seus formulários.',
    link: lp('/integrations/paypal/'),
    category: 'Pagamentos',
    badge: null,
    iconUrl: null,
  },
  {
    id: 43,
    name: 'Authorize.net',
    description: 'Aceite pagamentos com cartão pelo checkout hospedado do Authorize.net.',
    link: lp('/integrations/authorize-net/'),
    category: 'Pagamentos',
    badge: null,
    iconUrl: null,
  },
  {
    id: 44,
    name: 'Google Analytics',
    description: 'Acompanhe eventos de formulário e o comportamento dos usuários em tempo real.',
    link: lp('/integrations/google-analytics/'),
    category: 'Análise e rastreamento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 45,
    name: 'Google Tag Manager',
    description: 'Adicione tags do GTM aos formulários e conecte-os a mais de 100 ferramentas de análise.',
    link: lp('/integrations/google-tag-manager/'),
    category: 'Análise e rastreamento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 47,
    name: 'Facebook Pixel',
    description: 'Acompanhe visualizações e ações nos formulários com a integração do Meta Pixel.',
    link: lp('/integrations/facebook-pixel/'),
    category: 'Análise e rastreamento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 48,
    name: 'Zapier',
    description: 'Conecte seus formulários a milhares de apps com o Zapier',
    link: lp('/integrations/zapier/'),
    category: 'Automação e desenvolvedores',
    badge: 'Popular',
    iconUrl: null,
  },
  {
    id: 49,
    name: 'Webhook',
    description: 'Envie os dados do formulário para qualquer ferramenta na hora com webhooks.',
    link: lp('/integrations/webhook/'),
    category: 'Automação e desenvolvedores',
    badge: null,
    iconUrl: null,
  },
  {
    id: 51,
    name: 'n8n',
    description: 'Controle com total flexibilidade como os dados dos formulários circulam entre os apps.',
    link: lp('/integrations/n8n/'),
    category: 'Automação e desenvolvedores',
    badge: 'Novo',
    iconUrl: null,
  },
  {
    id: 50,
    name: 'Ottokit (Formerly SureTriggers)',
    description: 'Automatize os fluxos de trabalho dos seus formulários com o Ottokit.',
    link: lp('/integrations/ottokit/'),
    category: 'Automação e desenvolvedores',
    badge: null,
    iconUrl: null,
  },
  {
    id: 52,
    name: 'Pabbly Connect',
    description: 'Automatize tarefas e mova os dados dos formulários sem trabalho manual.',
    link: lp('/integrations/pabbly-connect/'),
    category: 'Automação e desenvolvedores',
    badge: null,
    iconUrl: null,
  },
  {
    id: 53,
    name: 'Calendly',
    description: 'Deixe as pessoas agendarem reuniões pelos formulários com o Calendly.',
    link: lp('/integrations/calendly/'),
    category: 'Agendamento',
    badge: null,
    iconUrl: null,
  },
  {
    id: 55,
    name: 'reCAPTCHA',
    description: 'Bloqueie envios de spam com o reCAPTCHA integrado.',
    link: lp('/integrations/recaptcha/'),
    category: 'Segurança e spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 56,
    name: 'Cloudflare Turnstile',
    description: 'Bloqueie spam e mantenha os formulários rápidos e fáceis de usar.',
    link: lp('/integrations/cloudflare-turnstile/'),
    category: 'Segurança e spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 54,
    name: 'TrustedForm',
    description: 'Salve com cada lead um link para o certificado do TrustedForm.',
    link: '/features/trustedform-certified-online-forms/',
    category: 'Segurança e spam',
    badge: null,
    iconUrl: null,
  },
  {
    id: 67,
    name: 'Databricks',
    description:
      'Sincronize as respostas das pesquisas com o seu workspace do Databricks automaticamente, em tempo real.',
    link: lp('/integrations/databricks/'),
    category: 'Planilhas e dados',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Databricks_Logo_SVG_001_cb5d249917.svg',
  },
  {
    id: 100,
    name: 'Make',
    description:
      'Crie automações visuais de várias etapas que enviam os dados dos formulários para mais de 2.000 apps.',
    link: lp('/integrations/make/'),
    category: 'Automação e desenvolvedores',
    badge: null,
    iconUrl:
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_make_logo_acdfd09214.png?updatedAt=2026-07-21T19%3A05%3A09.378Z',
  },
  {
    id: 101,
    name: 'Airtable',
    description: 'Envie cada resposta direto para a sua base do Airtable como um novo registro.',
    link: lp('/integrations/airtable/'),
    category: 'Planilhas e dados',
    badge: null,
    iconUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/airtable_logo_d278b0c038.png',
  },
]
const c0_directoryTitle = [
  {
    id: 5273,
    text: 'Integrações com as ferramentas que você ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5272,
    text: 'já usa',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_wedgeButtons = [
  {
    id: 1860,
    link: 'https://zapier.com/apps/formester-1/integrations',
    text: 'Ver apps no Zapier',
    type: 'Secondary',
    showArrow: false,
  },
  {
    id: 1861,
    link: 'https://forms.acornglobus.com/f/request-integration',
    text: 'Solicitar uma integração',
    type: 'Primary',
    showArrow: true,
  },
]
const c1_title = [
  {
    id: 5270,
    text: 'Toda integração, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5269,
    text: 'três passos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c1_cards = [
  {
    id: 932,
    tag: 'Passo 1',
    tagColor: 'violet',
    title: 'Escolha uma integração',
    body: 'Abra a aba Automatizar do seu formulário e escolha a ferramenta que você quer conectar.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 931,
    tag: 'Passo 2',
    tagColor: 'blue',
    title: 'Conecte sua conta',
    body: 'Entre e autorize uma única vez. As integrações nativas não exigem chaves de API nem código.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 933,
    tag: 'Passo 3',
    tagColor: 'green',
    title: 'Veja os dados circularem',
    body: 'A partir daí, cada envio vai para as suas ferramentas assim que chega.',
    mockHtml: null,
    icon: null,
  },
]
const c2_title = [
  {
    id: 5268,
    text: 'Perguntas sobre integrações',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_faqList = [
  {
    id: 2835,
    header: 'O que as integrações de formulários fazem na prática?',
    body: 'Elas conectam seus formulários aos softwares que você já usa: CRMs, planilhas, ferramentas de e-mail e gateways de pagamento. Quando alguém envia um formulário, os dados vão automaticamente para as ferramentas conectadas, sem exportação manual nem copiar e colar.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2834,
    header: 'Preciso saber programar?',
    body: 'Não. Cada integração nativa é configurada em poucos cliques na aba Automatizar do seu formulário: entre, autorize e pronto. Webhooks e a API estão à disposição se a sua equipe quiser algo sob medida.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2836,
    header: 'As integrações são grátis?',
    body: 'As integrações principais, como Google Sheets, Slack e webhooks, estão disponíveis no plano Free. Algumas integrações avançadas fazem parte dos planos pagos: a página de cada integração indica o plano necessário.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2837,
    header: 'O que acontece se uma integração parar de funcionar?',
    body: 'Seus envios sempre ficam armazenados com segurança primeiro no Formester, então nada se perde. Reconecte a integração na aba Automatizar; se o problema continuar, nossa equipe de suporte está disponível 24 horas por dia, 7 dias por semana.',
    body_markdown: '',
    list: [],
  },
]
const c3_buttons = [
  {
    id: 1856,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1857,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/integracoes/'
const TITLE = 'Integrações de formulários: mais de 8.000 apps | Formester'
const DESCRIPTION =
  'Conecte o Formester ao Google Sheets, Slack, HubSpot, Stripe e a mais de 8.000 apps pelo Zapier. Integrações nativas, sem código, que sincronizam cada envio.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-22T07:02:17.826Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Integrações de formulários do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Integrações de formulários do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'integrações de formulários, integrações para criador de formulários, conectar formulários a apps, integrações formester',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c2_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Integrações', item: PAGE_URL },
    ],
  },
])
</script>
