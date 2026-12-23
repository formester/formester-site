<template>
  <div>
    <HeroV2
      description="Crie um formulário de pagamento com Stripe para vender produtos, aceitar reservas e receber doações sem sair do formulário. O Stripe processa o pagamento com segurança; você só publica o formulário."
      trustText="✓ Checkout seguro do Stripe · ✓ Totais dinâmicos com cálculos · ✓ Várias moedas"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :mockupHtml="c0_mockupHtml"
      layout="split"
      :title="c0_title"
      :buttons="c0_buttons"
      :badge="c0_badge"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por que conectar"
      description="Você não precisa montar uma página de checkout: o pagamento acontece dentro do formulário."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Configure pagamentos com Stripe em 3 passos"
      description="Adicione a integração, faça login, coloque o campo de pagamento e comece a cobrar."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialWall
      description="Avaliações reais do G2, Trustpilot, Product Hunt e Capterra."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c4_title"
      :pickedReviews="c4_pickedReviews"
      :excludedReviews="c4_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Conheça mais integrações" :integrations="c5_integrations" class="page-component-item" />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Comece a cobrar pelos seus formulários"
      description="Conecte o Stripe e transforme qualquer formulário em um checkout: pedidos, reservas, doações e muito mais."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/stripe.svg' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Checkout · Stripe</span></div><div style='padding:14px;text-align:center;'><div class='iw__anim' style='display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#ecfdf3;margin-bottom:8px;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#11c15b' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></div><div style='font-size:13px;font-weight:700;color:#101828;'>Pagamento aprovado</div><div style='font-size:20px;font-weight:700;color:#101828;margin:4px 0 8px;'>US$ 49,00</div><div style='border-top:1px solid #f2f4f7;'><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Item</span><span style='color:#101828;font-weight:500;text-align:right;'>Ingresso VIP × 1</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Forma de pagamento</span><span style='color:#101828;font-weight:500;text-align:right;'>Cartão •••• 4242 · Stripe</span></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Pagamento recebido<small>agora mesmo · US$ 49,00</small></span></div></div></div>"
const c0_title = [
  {
    id: 5247,
    text: 'Receba pagamentos nos seus formulários com ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5248,
    text: 'Stripe',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1842,
    link: 'https://help.formester.com/en/article/stripe-1nl4445/',
    text: 'Ler o guia de configuração (em inglês)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1843,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 180,
  text: 'Stripe',
  tag: 'Integrações',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5245,
    text: 'Do formulário ao ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5243,
    text: 'pedido pago',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5242,
    text: ' em um só passo',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 916,
    tag: 'Receita',
    tagColor: 'violet',
    title: 'Venda direto nos formulários',
    body: 'Formulários de pedido, inscrição e doação recebem o pagamento junto com o envio, sem redirecionar para uma loja separada.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 915,
    tag: 'Flexibilidade',
    tagColor: 'blue',
    title: 'Totais dinâmicos',
    body: 'Combine o campo de pagamento com campos de cálculo, e o valor se atualiza conforme quantidades, opções e adicionais.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 918,
    tag: 'Moedas',
    tagColor: 'green',
    title: 'USD, EUR, CAD e outras',
    body: 'Cobre na moeda que seus clientes esperam, com um botão de pagamento personalizável.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 917,
    tag: 'Segurança',
    tagColor: 'amber',
    title: 'Segurança no padrão do Stripe',
    body: 'Os dados do cartão vão direto para o gateway do Stripe, em conformidade com o PCI, e nunca entram nos dados do seu formulário.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 344,
    title: 'Adicione o Stripe na aba Pagamento',
    description: 'No seu painel, abra Integrações → Pagamento, encontre o Stripe e clique em Adicionar integração.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>E-mail</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Pagamento</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Aceite pagamentos com cartão com segurança pela plataforma confiável e escalável do Stripe.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Adicionar integração</span></div></div></div></div>",
    image: null,
  },
  {
    id: 343,
    title: 'Faça login para conectar',
    description:
      'Entre com a sua conta do Stripe para vinculá-la. Confira se a conta está verificada para que os repasses funcionem.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:12px 14px;'><div style='display:flex;align-items:center;gap:8px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;color:#11c15b;border:1px solid #a6f4c5;border-radius:999px;padding:3px 10px;line-height:1;'>Sucesso</span></div><div style='font-size:10px;color:#697586;margin-top:8px;'>E-mail da conta: <b style='color:#101828;'>voce@suaempresa.com</b></div></div></div></div>",
    image: null,
  },
  {
    id: 342,
    title: 'Adicione o campo de pagamento, publique e teste',
    description:
      'Adicione um campo de cálculo para o total, coloque o elemento de pagamento do Stripe referenciando esse campo com @ e faça uma transação no modo de teste antes de entrar no ar.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Campo de pagamento do Stripe</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Valor</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>@total_do_pedido</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Moeda</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>USD<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Texto do botão</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>Pagar agora</div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Salvar</span></div></div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5244,
    text: 'O que as equipes dizem sobre o Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_pickedReviews = []
const c4_excludedReviews = []
const c5_integrations = [
  {
    id: 300,
    name: 'PayPal',
    description: 'Aceite pagamentos com PayPal direto pelos seus formulários.',
    link: lp('/integrations/paypal/'),
  },
  {
    id: 301,
    name: 'Authorize.net',
    description: 'Aceite pagamentos com cartão pelo checkout hospedado do Authorize.net.',
    link: lp('/integrations/authorize-net/'),
  },
  {
    id: 302,
    name: 'Google Sheets',
    description: 'Sincronize cada envio de formulário com o Google Sheets em tempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 304,
    name: 'HubSpot CRM',
    description: 'Envie novos leads dos formulários para o HubSpot CRM na hora.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 303,
    name: 'Zapier',
    description: 'Conecte seus formulários a mais de 8.000 apps com o Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 305,
    name: 'Slack',
    description: 'Receba avisos instantâneos no Slack quando um formulário for enviado.',
    link: lp('/integrations/slack/'),
  },
]
const c6_title = [
  {
    id: 5246,
    text: 'Perguntas frequentes sobre a integração com o Stripe',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2817,
    header: 'O que a integração com o Stripe faz?',
    body: 'Ela adiciona uma etapa segura de pagamento Stripe ao seu formulário, para você receber por produtos, serviços, doações ou inscrições junto com o envio.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2814,
    header: 'Como adiciono pagamentos com Stripe a um formulário?',
    body: 'Adicione o Stripe em Integrações → Pagamento e faça login para conectar. Depois, adicione um campo de cálculo para o total, coloque o elemento de pagamento do Stripe vinculado com @, escolha uma moeda e publique.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2813,
    header: 'O valor pode mudar de acordo com as respostas?',
    body: 'Sim. Vincule o valor do pagamento a um campo de cálculo, e ele se atualiza dinamicamente conforme as quantidades, os itens selecionados ou as opções.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2815,
    header: 'Quais moedas são aceitas?',
    body: 'Você pode cobrar em USD, CAD, EUR e outras moedas importantes, selecionadas em cada campo de pagamento.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2816,
    header: 'Como testo antes de entrar no ar?',
    body: 'Use o modo de teste do Stripe para fazer transações de exemplo e conferir a lógica dos cálculos com diferentes combinações de itens antes de ativar os pagamentos reais.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2818,
    header: 'O que é o Formester?',
    body: 'O Formester é um criador de formulários online para criar formulários, pesquisas e quizzes com um editor de arrastar e soltar ou com IA. Ele se conecta às ferramentas que sua equipe já usa (Google Sheets, Slack, HubSpot, Zapier e outras), e os dados dos seus formulários chegam aonde você precisa.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1840,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1841,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/formulario-de-pagamento-stripe/'
const TITLE = 'Formulário de pagamento Stripe: integração | Formester'
const DESCRIPTION =
  'Receba pagamentos Stripe com segurança nos seus formulários. Totais dinâmicos, várias moedas e checkout personalizável, tudo pronto em minutos com o Formester.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-14T15:17:12.576Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Integração do Formester com o Stripe' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Integração do Formester com o Stripe' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulário de pagamento stripe, pagamento stripe, integração stripe para formulários, receber pagamentos em formulário online, formester stripe',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c6_faqList.map((faq) => ({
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
      { '@type': 'ListItem', position: 2, name: 'Integrações', item: 'https://formester.com/pt/integracoes/' },
      { '@type': 'ListItem', position: 3, name: 'Stripe', item: PAGE_URL },
    ],
  },
])
</script>
