<template>
  <div>
    <JotformAlternativeHero v-bind="hero" />
    <JotformAlternativeTrustBar v-bind="trustBar" />
    <JotformAlternativeComparisonTable v-bind="comparison" />
    <JotformAlternativeReasons v-bind="reasons" />
    <JotformAlternativePickGuide v-bind="pickGuide" />
    <JotformAlternativeMoveSteps v-bind="moveSteps" />
    <TestimonialsV2
      version="home"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
    />
    <IntegrationsShowcase v-bind="integrations" />
    <JotformAlternativeClosingBanner v-bind="closingBanner" />
    <FaqSection v-bind="faq" />
    <JotformAlternativeOtherAlternatives v-bind="otherAlternatives" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import IconCalendar from '@/components/icons/IconCalendar.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import IconWifiOff from '@/components/icons/IconWifiOff.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

// The compare section on this page replaces the shared MoreComparisons strip.
definePageMeta({ hideMoreComparisons: true })

const PAGE_URL = 'https://formester.com/pt/alternativa-ao-jotform/'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const JOTFORM_IMPORT_URL = 'https://app.formester.com/forms/create/import/jotform'
const PAGE_TITLE = 'Alternativa ao Jotform grátis: formulários e respostas ilimitados'
const PAGE_HEADING = [
  { text: 'Uma alternativa ao Jotform grátis ' },
  { text: 'sem limite de respostas', highlight: true },
]
const PAGE_DESCRIPTION =
  'Formester: alternativa ao Jotform grátis, com formulários e respostas ilimitados e pagamentos no plano Free. Compare preços e importe formulários do Jotform.'
const SOCIAL_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const lp = useLocalePath()

const hero = {
  eyebrow: 'Formester vs Jotform',
  heading: PAGE_HEADING,
  subheading:
    'Tenha formulários ilimitados, respostas ilimitadas e cobrança de pagamentos no plano grátis do Formester. O plano grátis do Jotform para em 5 formulários e 100 envios por mês.',
  primaryCta: { text: 'Experimente o Formester grátis', href: SIGN_UP_URL },
  secondaryCta: { text: 'Ver preços', href: lp('/pricing/') },
  notes: ['Grátis para sempre', 'Sem cartão de crédito'],
}

const trustBar = {
  line: `Mais de ${TEAM_COUNT} equipes confiam no Formester`,
  seals: [
    {
      name: 'G2',
      rating: '4,8',
      href: 'https://www.g2.com/products/formester/reviews',
      label: 'Formester no G2: 4,8 estrelas',
    },
    {
      name: 'Capterra',
      rating: '5,0',
      href: 'https://www.capterra.com/p/166904/Formester/',
      label: 'Formester no Capterra: 5,0 estrelas',
    },
    {
      name: 'Trustpilot',
      rating: '4,7',
      href: 'https://www.trustpilot.com/review/formester.com',
      label: 'Formester no Trustpilot: 4,7 estrelas',
    },
    {
      name: 'Product Hunt',
      href: 'https://www.producthunt.com/products/formester',
      label: 'Formester no Product Hunt',
    },
  ],
}

const comparison = {
  heading: 'Formester vs Jotform: preços e recursos',
  intro:
    'Os preços são em dólares americanos (USD), por mês, com cobrança anual. A marca de verificação mostra onde o Formester oferece mais ou custa menos.',
  betterLabel: 'Melhor aqui:',
  columns: {
    feature: 'O que você recebe',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Jotform', logo: '/img/compare-logos/jotform.png' },
  },
  groups: [
    {
      title: 'Preço e limites',
      rows: [
        {
          label: 'Preço mensal',
          ours: 'Free US$ 0, Personal US$ 12, Business US$ 45',
          theirs: 'Free US$ 0, Bronze US$ 34, Silver US$ 39, Gold US$ 99',
          oursIsBetter: true,
        },
        {
          label: 'Formulários',
          ours: 'Ilimitados em todos os planos',
          theirs: '5 no Free, 25 no Bronze, 50 no Silver, 100 no Gold',
          oursIsBetter: true,
        },
        {
          label: 'Respostas por mês',
          ours: 'Ilimitadas em todos os planos',
          theirs: '100 no Free, 1.000 no Bronze, 2.500 no Silver, 10.000 no Gold',
          oursIsBetter: true,
        },
        {
          label: 'Armazenamento de arquivos',
          ours: '100 MB no Free, 1 GB no Personal, 50 GB no Business',
          theirs: '100 MB no Free, 1 GB no Bronze, 10 GB no Silver, 100 GB no Gold',
        },
        {
          label: 'Membros da equipe',
          ours: 'Somente no Business, até 25',
          theirs: '1 usuário em todos os planos abaixo do Enterprise',
          oursIsBetter: true,
        },
        {
          label: 'Remover a marca',
          ours: 'A partir do Personal, US$ 12',
          theirs: 'A partir do Bronze, US$ 34',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Pagamentos',
      rows: [
        {
          label: 'Pagamentos por mês',
          ours: [
            'Ilimitados em todos os planos, com ',
            { text: 'Stripe, PayPal e Authorize.Net', href: lp('/features/online-payments/') },
          ],
          theirs: '10 no Free, 100 no Bronze, 250 no Silver, 1.000 no Gold',
          oursIsBetter: true,
        },
        {
          label: 'Gateways de pagamento',
          ours: '3',
          theirs: '30 ou mais',
        },
        {
          label: 'Taxas de pagamento',
          ours: 'Sem comissão. Seu gateway cobra as próprias taxas',
          theirs: 'Sem taxa extra por transação. Seu gateway cobra as próprias taxas',
        },
      ],
    },
    {
      title: 'Recursos dos formulários',
      rows: [
        {
          label: 'Lógica condicional',
          ours: [
            { text: 'Lógica condicional', href: lp('/features/conditional-logic/') },
            ' para mostrar ou ocultar perguntas no Free. Regras E/OU e saltos de página a partir do Personal',
          ],
          theirs: 'Todos os planos, inclusive o Free',
        },
        {
          label: 'Assinaturas',
          ours: [
            { text: 'Campo de assinatura eletrônica', href: lp('/features/electronic-signature/') },
            ' em todos os planos, inclusive o Free',
          ],
          theirs: 'Campo de assinatura, além do Jotform Sign com 10 documentos assinados por mês no Free',
        },
        {
          label: 'Formulários offline',
          ours: 'Todos os planos, no navegador ou instalado como aplicativo',
          theirs: 'Pelo aplicativo móvel do Jotform',
        },
        {
          label: 'Idiomas',
          ours: [
            { text: 'Tradução de formulários (em inglês)', href: lp('/features/multi-language-form-translations/') },
            ' no Business, com tradução por IA para mais de 180 idiomas',
          ],
          theirs: 'Formulários em vários idiomas',
        },
        {
          label: 'Gerador de formulários com IA',
          ours: [
            { text: 'Gerador de formulários com IA', href: lp('/ai-form-generator/') },
            ' a partir de um prompt ou PDF em todos os planos, 2 por dia no Free',
          ],
          theirs: 'Sim, inclusive no Free',
        },
        {
          label: 'Domínio personalizado',
          ours: [
            { text: 'Seu próprio domínio (em inglês)', href: lp('/features/custom-subdomains-for-form-url/') },
            ' no Business, US$ 45',
          ],
          theirs: 'Só no Enterprise, com preço sob consulta',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Integrações e dados',
      rows: [
        {
          label: 'Integrações',
          ours: [
            'Free: Slack, ',
            { text: 'Notion (em inglês)', href: lp('/integrations/notion/') },
            ', Zapier, Mailchimp e 1 planilha Google. O Personal acrescenta HubSpot e o Business acrescenta Salesforce. ',
            { text: 'Ver todas as integrações', href: lp('/integrations/') },
          ],
          theirs: 'Mais de 200 integrações',
        },
        {
          label: 'Google Analytics (GA4) e Tag Manager',
          ours: [
            { text: 'Google Analytics 4 (em inglês)', href: lp('/integrations/google-analytics/') },
            ' e ',
            { text: 'Google Tag Manager (em inglês)', href: lp('/integrations/google-tag-manager/') },
            ' a partir do Personal',
          ],
          theirs: 'Integração com GA4. Para o Tag Manager, você incorpora o formulário no seu site',
        },
        {
          label: 'API e servidor MCP para ferramentas de IA',
          ours: [
            { text: 'Servidor MCP (em inglês)', href: 'https://docs.formester.com/formester-mcp-server.html' },
            ' em todos os planos, para Claude, ChatGPT e outros. API REST no Business',
          ],
          theirs: 'Servidor MCP e API em todos os planos',
        },
        {
          label: 'HIPAA',
          ours: 'Enterprise, com um Business Associate Agreement (BAA) assinado',
          theirs: 'Gold e Enterprise',
        },
      ],
    },
  ],
  notes: [
    'No pagamento mensal, o Formester custa US$ 13 no Personal e US$ 49 no Business. O Jotform custa US$ 39 no Bronze, US$ 49 no Silver e US$ 129 no Gold. Formester e Jotform têm um plano Enterprise com preço personalizado.',
  ],
}

const reasons = {
  heading: 'Por que as pessoas procuram uma alternativa ao Jotform',
  intro:
    'O Jotform limita formulários, envios e usuários em cada plano. Para aumentar um limite, você precisa pagar o plano acima.',
  items: [
    {
      icon: IconGridFour,
      title: 'O plano grátis do Jotform é muito limitado',
      text: 'O Jotform Free para em 5 formulários, 100 envios por mês e 10 pagamentos por mês. Os envios armazenados têm um teto de 500 no total, contando os antigos.',
    },
    {
      icon: IconDollar,
      title: 'O plano pago mais barato do Jotform custa mais que o do Formester',
      text: 'O Jotform Bronze custa US$ 34 por mês no plano anual, ou US$ 39 no pagamento mensal. O Formester Personal custa US$ 12 por mês no plano anual, com respostas ilimitadas.',
    },
    {
      icon: IconChartColumns,
      title: 'Os planos pagos do Jotform ainda contam envios',
      text: 'O Jotform Bronze permite 1.000 envios por mês, o Silver 2.500 e o Gold 10.000. Um formulário popular pode obrigar você a subir de plano.',
    },
    {
      icon: IconUsers,
      title: 'Equipes no Jotform precisam do Enterprise',
      text: 'Os planos Jotform Bronze, Silver e Gold vêm com um usuário cada. Para adicionar um colega, é preciso ir para o Jotform Enterprise, com preço sob consulta.',
    },
  ],
  footer: [
    'Para conhecer melhor o Jotform, leia nossa ',
    { text: 'análise do Jotform (em inglês)', href: lp('/blog/jotform-review/') },
    '.',
  ],
}

const pickGuide = {
  heading: 'Formester ou Jotform: qual escolher?',
  intro:
    'O Formester é a alternativa ao Jotform para quem não quer limite de formulários nem de respostas. O Jotform é a melhor opção se você precisa de lógica avançada grátis, um fluxo de assinaturas ou uma biblioteca de modelos muito grande.',
  cards: [
    {
      icon: IconRowsStack,
      title: 'Muitos formulários ou muitas respostas',
      paragraphs: [
        'Escolha o Formester se os formulários ou os envios do mês vivem acabando. No plano grátis do Formester, você pode publicar um formulário de contato, uma candidatura a vaga e uma lista de inscrição, sem limite de respostas em nenhum deles.',
        'O Formester limita o armazenamento de arquivos: 100 MB no Free, 1 GB no Personal e 50 GB no Business.',
      ],
    },
    {
      icon: IconCalendar,
      title: 'Inscrição em eventos com pagamento',
      paragraphs: [
        'O Formester recebe pagamentos de inscrições em eventos em todos os planos, sem comissão. Adicione um campo de pagamento ao formulário e conecte Stripe, PayPal ou Authorize.Net.',
        [
          'Comece pelo ',
          {
            text: 'modelo de formulário de inscrição em evento (em inglês)',
            href: 'https://formester.com/templates/event-registration-form-1827/',
          },
          ' ou compare ferramentas no nosso ',
          {
            text: 'guia dos melhores softwares de inscrição (em inglês)',
            href: lp('/blog/best-registration-software/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconWifiOff,
      title: 'Coleta de dados offline em campo',
      paragraphs: [
        [
          'O Formester tem ',
          { text: 'formulários offline', href: lp('/features/offline-forms/') },
          ' em todos os planos. Abra o formulário uma vez com internet, ou instale-o como aplicativo, e depois colete respostas sem sinal. O Formester salva as respostas no aparelho e as envia quando a conexão volta.',
        ],
        [
          'O Jotform também funciona offline pelo aplicativo móvel. Comparamos mais ferramentas no ',
          {
            text: 'guia dos melhores criadores de formulários offline (em inglês)',
            href: lp('/blog/best-offline-form-builders/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconHeart,
      title: 'Formulários que coletam dados de saúde',
      paragraphs: [
        'O Formester assina um Business Associate Agreement (BAA) de HIPAA somente no plano Enterprise, que tem preço personalizado. O Jotform oferece HIPAA no Gold e no Enterprise. Escolha o Jotform Gold, por US$ 99 por mês no plano anual, se você precisa de um preço divulgado.',
        [
          'Saiba mais sobre o ',
          { text: 'criador de formulários HIPAA do Formester (em inglês)', href: lp('/hipaa-compliant-form-builder/') },
          ' e sobre ',
          { text: 'quais planos do Jotform incluem HIPAA (em inglês)', href: lp('/blog/is-jotform-hipaa-compliant/') },
          '.',
        ],
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Equipes que compartilham formulários',
      paragraphs: [
        'O Formester Business inclui 25 membros da equipe, espaços de trabalho, colaboração em tempo real e permissões que definem quem pode editar ou ver. O Business custa US$ 45 por mês no plano anual.',
        'Os planos Bronze, Silver e Gold do Jotform incluem um usuário cada. Por isso, uma equipe precisa do Jotform Enterprise, com preço sob consulta.',
      ],
    },
    {
      icon: IconPen,
      title: 'Formulários com a sua marca',
      paragraphs: [
        'Você pode colocar seu logotipo em todos os planos do Formester. O Personal, por US$ 12 por mês no plano anual, remove a marca Formester e inclui um kit de marca para fontes e cores. O Business, por US$ 45, inclui seu próprio domínio e uma URL personalizada para o formulário.',
        'O Jotform mostra a própria marca no plano grátis. Dá para remover a marca Jotform a partir do Bronze, por US$ 34 por mês no plano anual.',
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Quando continuar no Jotform',
    reasons: [
      'Você precisa de lógica avançada em um plano grátis. O plano Free do Formester pode mostrar ou ocultar perguntas, mas as regras E/OU e os saltos de página começam no Personal, por US$ 12 por mês no plano anual.',
      'Você precisa de um fluxo de assinaturas. O Jotform Sign traz trilhas de auditoria, assinatura em ordem definida e modelos de documentos. O Formester oferece um campo de assinatura dentro do formulário.',
      'Você quer começar com uma biblioteca de modelos muito grande. O Jotform tem mais de 20.000 modelos.',
      'Você precisa de um meio de pagamento diferente de Stripe, PayPal ou Authorize.Net. O Jotform se conecta a 30 ou mais.',
    ],
  },
}

const moveSteps = {
  badge: 'Migração',
  heading: 'Como migrar do Jotform',
  intro:
    'O Formester tem um importador do Jotform integrado, então você não precisa refazer cada formulário à mão. O importador copia um formulário por vez e não aceita contas Jotform Enterprise.',
  buttons: [{ id: 'start', text: 'Experimente o Formester grátis', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Pegue sua chave de API do Jotform',
      description: [
        'Para ler seus formulários, o Formester precisa da sua chave de API do Jotform, um código privado da sua conta. Copie a chave na ',
        { text: 'página de API da sua conta Jotform', href: 'https://www.jotform.com/myaccount/api' },
        '. O Formester nunca armazena a chave.',
      ],
      visual: { fields: [{ label: 'JotForm API Key', value: '••••••••••••4f2a', action: 'Copiar' }] },
    },
    {
      title: 'Importe seu formulário do Jotform',
      description: [
        'No Formester, clique em ',
        { strong: 'Create New Form' },
        ', depois em ',
        { strong: 'Import Form' },
        ' e em ',
        { strong: 'Import from JotForm' },
        ', ou vá direto para a ',
        { text: 'página de importação do Jotform', href: JOTFORM_IMPORT_URL, newTab: true },
        '. Cole sua chave de API do Jotform, escolha um formulário e clique em ',
        { strong: 'Generate Form' },
        '.',
      ],
      visual: {
        fields: [
          { label: 'JotForm Account Region', value: 'Standard (jotform.com)', select: true },
          { label: 'Select a Form', value: 'Inscrição em evento', select: true },
        ],
        button: 'Generate Form',
      },
    },
    {
      title: 'Adicione o que o importador do Jotform não traz',
      description:
        'O Formester importa perguntas, páginas, estilo e as regras de lógica que consegue reproduzir. Adicione à mão os campos de pagamento e os widgets que faltarem. Depois, confira as fórmulas, as chaves do reCAPTCHA e os campos de agendamento. As regras E/OU e os saltos de página exigem o Formester Personal, por US$ 12 por mês no plano anual.',
      visual: {
        items: [
          { text: 'Perguntas e páginas', status: 'Importado', done: true },
          { text: 'Cores e fontes', status: 'Importado', done: true },
          { text: 'Campo de pagamento', status: 'Adicionar', done: false },
        ],
      },
    },
    {
      title: 'Troque o formulário do seu site pelo do Formester',
      description:
        'O Formester não importa os envios do Jotform, então baixe-os do Jotform em CSV ou Excel. Depois, troque no seu site o código de incorporação do Jotform pelo do Formester. Envie uma resposta de teste antes de desativar o formulário do Jotform.',
      visual: {
        items: [
          { text: 'Respostas antigas salvas em CSV', status: 'Feito', done: true },
          { text: 'Novo código de incorporação no site', status: 'Feito', done: true },
          { text: 'Resposta de teste recebida', status: 'Feito', done: true },
        ],
      },
    },
  ],
}

const otherAlternatives = {
  heading: 'Compare as melhores alternativas ao Jotform',
  intro: [
    'Outras alternativas ao Jotform também são grátis para começar. Veja nossa lista das ',
    { text: 'melhores alternativas ao Jotform (em inglês)', href: lp('/blog/best-jotform-alternatives/') },
    ' ou compare o Jotform com um concorrente abaixo.',
  ],
  cta: 'Comparar',
  allLink: { text: 'Ver todas as comparações (em inglês)', href: lp('/vs/') },
  tiles: [
    {
      href: lp('/blog/google-forms-vs-jotform-the-comparison-everyone-asked-for/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/google-forms.png'],
      title: 'Jotform vs Google Forms',
      text: 'O Google Forms serve para quem quer uma ferramenta de formulários simples e grátis no Google Workspace (em inglês).',
    },
    {
      href: lp('/jotform-vs-typeform/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/typeform.png'],
      title: 'Jotform vs Typeform',
      text: 'O Typeform serve para quem quer formulários com uma pergunta por tela (em inglês).',
    },
    {
      href: lp('/blog/jotform-vs-surveymonkey-forms-surveys-or-both/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/surveymonkey.png'],
      title: 'Jotform vs SurveyMonkey',
      text: 'O SurveyMonkey serve para quem envia principalmente pesquisas e perguntas de feedback (em inglês).',
    },
    {
      href: lp('/jotform-vs-formstack/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/formstack.png'],
      title: 'Jotform vs Formstack',
      text: 'Compare Jotform e Formstack em preços, HIPAA e integrações para equipes maiores (em inglês).',
    },
  ],
}

const testimonialsHeading = [
  {
    id: 5724,
    text: 'Histórias de usuários',
    highlight: false,
    color: null,
    bold: null,
  },
]
const testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logotipo da Orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'logotipo da Summit',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'logotipo da Summit',
        caption: 'logotipo da Summit',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'logotipo da Wato Coding Hub',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'logotipo da Wato Coding Hub',
        caption: 'logotipo da Wato Coding Hub',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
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
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]

const integrations = {
  heading: 'Envie os dados do Formester para as ferramentas que você usa',
  description: 'Conecte seus formulários do Formester a mais de 1.000 apps',
}

const closingBanner = {
  heading: 'Experimente o Formester antes de renovar o Jotform',
  text: 'Importe um dos seus formulários do Jotform e envie uma resposta de teste. Você pode se cadastrar no Formester sem cartão de crédito.',
  cta: { text: 'Experimente o Formester grátis', href: SIGN_UP_URL },
}

const faqs = [
  {
    header: 'Existe uma alternativa grátis ao Jotform?',
    body: 'Sim. O Formester é uma alternativa grátis ao Jotform, com formulários e respostas ilimitados, cobrança de pagamentos, campo de assinatura e formulários offline. A lógica básica para mostrar ou ocultar perguntas também é gratuita. A lógica avançada e a remoção da marca Formester começam no plano Personal, por US$ 12 por mês no plano anual.',
  },
  {
    header: 'Qual é o melhor criador de formulários grátis?',
    body: 'O Formester é uma ótima primeira escolha se você precisa de formulários ilimitados, respostas ilimitadas e cobrança de pagamentos em um plano grátis. Vale olhar o Tally se você também precisa de lógica E/OU grátis.',
  },
  {
    header: 'Quais são as desvantagens do Jotform?',
    body: 'As principais desvantagens do Jotform são os limites dos planos. O Jotform Free para em 5 formulários e 100 envios por mês, e mostra a marca Jotform nos seus formulários. Os planos pagos também limitam os envios: 1.000 por mês no Bronze, 2.500 no Silver e 10.000 no Gold. Bronze, Silver e Gold incluem um usuário cada, então equipes precisam do Enterprise.',
  },
  {
    header: 'O Jotform tem uma versão grátis?',
    body: 'Sim. O Jotform tem um plano grátis com 5 formulários, 100 envios por mês, 100 MB de armazenamento e 10 pagamentos por mês.',
  },
  {
    header: 'Google Forms ou Jotform: qual é melhor?',
    body: 'O Google Forms é melhor para uma pesquisa simples e grátis que envia as respostas ao Google Sheets. O Jotform é melhor quando o formulário precisa receber pagamentos ou coletar assinaturas.',
  },
  {
    header: 'SurveyMonkey ou Jotform: qual é melhor?',
    body: 'O SurveyMonkey é melhor para estudos, porque foi feito para pesquisas e para analisar os resultados. O Jotform é melhor para coletar pedidos, inscrições, pagamentos e assinaturas. O Formester também cuida de pagamentos e inscrições.',
  },
  {
    header: 'Posso receber pagamentos no plano grátis do Formester?',
    body: 'Sim. O plano grátis do Formester aceita pagamentos por Stripe, PayPal e Authorize.Net. Adicione um campo de pagamento, conecte seu gateway e publique o formulário. O Formester não cobra comissão, e seu gateway de pagamento cobra as taxas normais. O plano grátis do Jotform permite 10 pagamentos por mês.',
  },
  {
    header: 'O Formester é seguro?',
    body: 'O Formester criptografa seus dados durante o envio (TLS) e no armazenamento. Os pagamentos feitos pelo Stripe são protegidos com criptografia AES-256. Uma empresa externa também faz um teste de invasão todo ano, tentando invadir o sistema para encontrar pontos fracos. O Data Processing Addendum do Formester cobre GDPR, UK GDPR e CCPA, e diz que os dados dos clientes não são usados para publicidade, análises ou treinamento de IA. O Formester não tem certificação SOC 2 nem ISO 27001. Para dados de saúde, o Formester assina um Business Associate Agreement (BAA) de HIPAA no Enterprise, enquanto o Jotform oferece HIPAA no Gold e no Enterprise.',
  },
  {
    header: 'Que tipo de suporte o Formester oferece?',
    body: 'O Formester oferece suporte por e-mail e chat em todos os planos, inclusive no Free. A maioria das respostas chega em menos de 10 minutos no horário comercial. O Business e o Enterprise incluem ajuda personalizada para criar formulários, e o Enterprise acrescenta resposta prioritária e um gerente de conta dedicado.',
  },
]

const faq = {
  title: 'Perguntas sobre Jotform e Formester',
  descriptionFallback: false,
  faqList: faqs,
  ctaButton: { text: 'Ver a visão geral de segurança (em inglês)', link: lp('/security/') },
}

useLocalizedHead()

useHead({
  title: PAGE_TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-22T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'criador de formulários',
        'alternativa ao jotform',
        'alternativa ao jotform grátis',
        'alternativa grátis ao jotform',
        'alternativas ao jotform',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        '@type': 'WebPage',
        inLanguage: 'pt',
        headline: PAGE_HEADING.map((part) => part.text).join(''),
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        dateModified: '2026-12-22',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/pt/',
            name: 'Início',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: PAGE_URL,
            name: 'Alternativa ao Jotform',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'pt',
        offers: [
          {
            url: 'https://formester.com/pt/precos/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pt/precos/',
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pt/precos/',
            name: 'Business',
            '@type': 'Offer',
            price: '45',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Criador de formulários com formulários e respostas ilimitados no plano grátis, cobrança de pagamentos e formulários offline.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'pt',
        mainEntity: faqs.map((item) => ({
          name: item.header,
          '@type': 'Question',
          acceptedAnswer: { text: item.body, '@type': 'Answer' },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>
