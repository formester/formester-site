<template>
  <div>
    <HeroV2
      description="Para criar um formulário de pagamento, adicione um campo de pagamento a qualquer formulário e receba com Stripe, PayPal ou Authorize.net. Checkout seguro, em conformidade com PCI, sem taxas extras do Formester."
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
      label="Organizações líderes confiam no Formester"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="O que você recebe"
      description="Crie o formulário, receba o pagamento e gerencie o pedido, tudo em um só lugar, sem precisar juntar várias ferramentas."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      heading="Pagamentos seguros em que seus clientes confiam"
      :stats="c3_stats"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="Como funciona" :title="c4_title" :rows="c4_rows" class="page-component-item" />

    <CardGrid
      eyebrow="Casos de uso reais"
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Comece a receber pagamentos nos seus formulários"
      description="Adicione um campo de pagamento, conecte Stripe, PayPal ou Authorize.net e publique."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT_SHORT } from '@/constants/userCount'
import { USER_COUNT } from '@/constants/userCount.pt'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const USER_COUNT_PT = USER_COUNT_SHORT.replace('k+', ' mil+')

const c0_mockupHtml =
  "<div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Checkout</span></div><div style='padding:18px;text-align:left;'><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;'><span>Ingresso do workshop × 1</span><span style='color:#101828;'>US$ 50,00</span></div><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;border-bottom:1px solid #eaecf0;'><span>Material extra</span><span style='color:#101828;'>US$ 20,00</span></div><div style='display:flex;justify-content:space-between;align-items:center;padding:11px 0;'><span style='font-size:13px;font-weight:600;color:#101828;'>Total</span><span style='font-size:18px;font-weight:700;color:#6434d0;letter-spacing:-.02em;'>US$ 70,00</span></div><div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;margin-bottom:10px;'><span style='width:26px;height:18px;border-radius:4px;background:linear-gradient(135deg,#6434d0,#7c4ce0);'></span><span style='font-size:13px;color:#101828;letter-spacing:1px;'>•••• •••• •••• 4242</span><span style='margin-left:auto;font-size:12px;color:#98a2b3;'>12/26</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Pagar US$ 70,00</div><div style='display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:11px;color:#697586;'><span style='font-weight:600;color:#475467;'>Stripe</span><span>·</span><span style='font-weight:600;color:#475467;'>PayPal</span><span>·</span><span style='font-weight:600;color:#475467;'>Authorize.net</span><span style='margin-left:4px;color:#027a48;'>· Em conformidade com PCI</span></div></div></div>"
const c0_title = [
  {
    id: 4824,
    text: 'Criar formulário de pagamento ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4825,
    text: 'e receber ali mesmo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1586,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1587,
    link: 'https://youtu.be/y1yigKeFmF4',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 93,
  text: 'Pagamentos online',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4818,
    text: 'Automatize a cobrança e',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4819,
    text: 'o processamento de pedidos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 633,
    tag: 'Gateways',
    tagColor: 'violet',
    title: 'Stripe, PayPal & Authorize.net',
    body: 'Conecte em minutos o gateway que você já usa e comece a aceitar pagamentos seguros no mundo todo.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/stripe.svg' width='22' height='22' alt='Stripe' style='border-radius:5px;'/>Stripe<span style='margin-left:auto;font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Conectado</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/paypal.svg' width='22' height='22' alt='PayPal' style='border-radius:5px;'/>PayPal</div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/authorize-net.webp' width='22' height='22' alt='Authorize.net' style='border-radius:5px;'/>Authorize.net</div></div>",
    icon: null,
  },
  {
    id: 634,
    tag: 'Tudo em um',
    tagColor: 'blue',
    title: 'Formulários, pagamentos e pedidos juntos',
    body: 'Crie o formulário, receba o pagamento e gerencie o pedido sem alternar entre ferramentas.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;color:#6434d0;display:flex;align-items:center;justify-content:center;font-weight:700;'>F</span><span style='font-size:18px;color:#d0d5dd;'>→</span><span style='width:30px;height:30px;border-radius:8px;background:#eff8ff;color:#175cd3;display:flex;align-items:center;justify-content:center;font-weight:700;'>$</span><span style='font-size:12px;color:#697586;margin-left:4px;'>Formulário → Pagamento → Pedido</span></div>",
    icon: null,
  },
  {
    id: 635,
    tag: 'Acompanhamento',
    tagColor: 'green',
    title: 'Acompanhe os pagamentos em tempo real',
    body: 'Monitore cada transação, identifique pagamentos que falharam e acompanhe o fluxo de caixa em um só painel.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#101828;'><span>Acme Co</span><span>US$ 70,00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Pago</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#697586;'><span>J. Lee</span><span>US$ 50,00</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Falhou</span></div></div>",
    icon: null,
  },
]
const c3_stats = [
  {
    id: 100,
    value: '3',
    label: 'gateways: Stripe, PayPal, Authorize.net',
  },
  {
    id: 98,
    value: 'PCI',
    label: 'checkout em conformidade',
  },
  {
    id: 99,
    value: 'US$ 0',
    label: 'de taxas extras cobradas pelo Formester',
  },
  {
    id: 101,
    value: USER_COUNT_PT,
    label: 'usuários no mundo todo',
  },
]
const c4_title = [
  {
    id: 4816,
    text: 'Criar formulário de pagamento: do campo',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4817,
    text: 'ao pagamento completo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 98,
    kicker: 'Criar',
    title: 'Adicione um campo de pagamento a qualquer formulário',
    body: 'Coloque um elemento de pagamento em um formulário novo ou já existente, defina o valor ou deixe quem responde escolher, e selecione seu gateway.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='display:flex;align-items:center;gap:9px;margin-bottom:11px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:8px;padding:5px 10px;'>+ Adicionar elementos</span><span style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#98a2b3;'>Pagamento</span></div><div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;box-shadow:0 4px 12px rgba(100,52,208,.18);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Stripe<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Arrastando</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Paypal</div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Authorize.net</div></div><div style='text-align:center;color:#b9a6ec;font-size:18px;line-height:1;margin:9px 0;'>↓</div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 12px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:11px;color:#697586;margin-bottom:7px;'>Valor a pagar</div><div style='display:flex;align-items:center;gap:7px;'><span style='font-size:12.5px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 9px;'>USD ▾</span><span style='flex:1;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 10px;'>90,00</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:7px 16px;'>Pagar</span></div></div></div>",
  },
  {
    id: 99,
    kicker: 'Gerenciar',
    title: 'Acompanhe e concilie cada transação',
    body: 'Cada envio traz o status do pagamento, o valor e o gateway, então conciliar é só olhar o seu painel.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#697586;margin-bottom:10px;'>Pagamentos</div><div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Workshop · Acme</span><span style='font-weight:600;'>US$ 70,00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Pago</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Doação · M. Roe</span><span style='font-weight:600;'>US$ 25,00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Pago</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#697586;'><span>Pedido · J. Lee</span><span style='font-weight:600;'>US$ 50,00</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Falhou</span></div></div></div>",
  },
]
const c5_title = [
  {
    id: 4822,
    text: 'Pelo que as equipes',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4823,
    text: 'recebem pagamentos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 636,
    tag: 'Eventos',
    tagColor: 'blue',
    title: 'Inscrição em eventos',
    body: 'Receba o valor do ingresso e da inscrição no momento em que a pessoa se cadastra, sem uma etapa de pagamento separada.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 639,
    tag: 'Pedidos',
    tagColor: 'green',
    title: 'Pedidos de produtos',
    body: 'Transforme um formulário de pedido em um checkout com Stripe, PayPal ou Authorize.net e processe mais pedidos online.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 637,
    tag: 'Associações',
    tagColor: 'violet',
    title: 'Renovação de associados',
    body: 'Deixe os associados renovarem e pagarem em um só formulário, e mantenha as assinaturas em dia sem idas e vindas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 638,
    tag: 'ONGs',
    tagColor: 'amber',
    title: 'Arrecadação de doações',
    body: 'Aceite doações online seguras e ofereça aos apoiadores uma forma rápida e confiável de doar.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 640,
    tag: 'Serviços',
    tagColor: 'rose',
    title: 'Pedidos de serviço',
    body: 'Receba o pagamento junto com o pedido, para que o cliente contrate e pague em uma única etapa.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4820,
    text: 'Empresas recebem pagamentos com o Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excelente ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não tem como ser mais simples.',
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
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e lentos de aprender. Mas o Formester foi muito fácil de configurar e a usabilidade é perfeita! Recomendo demais!',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estou migrando meus formulários do Paperform, onde sou usuária há mais de 4 anos. Estou adorando o software até agora! Já substituí os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo de verdade para quem procura uma alternativa aos criadores de formulário de sempre.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e dúvidas, o que não acontece todo dia.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso o Formester para criar meus formulários e fiquei muito impressionado. A plataforma é cheia de recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é bem razoável… Super recomendo!\n',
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
const c7_title = [
  {
    id: 4821,
    text: 'Perguntas frequentes sobre pagamento online',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2405,
    header: 'Como aceito pagamentos em um formulário?',
    body: 'Adicione um elemento de pagamento a qualquer formulário, conecte seu gateway (Stripe, PayPal ou Authorize.net), defina o valor e publique. Quem responde paga no momento do envio.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2401,
    header: 'Quais gateways de pagamento são compatíveis?',
    body: 'O Formester é compatível com Stripe, PayPal e Authorize.net, então você pode usar o processador que já tem.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2402,
    header: 'O Formester cobra taxas extras por transação?',
    body: 'Não. O Formester não adiciona nenhuma taxa de transação: você paga apenas a taxa de processamento padrão do seu provedor de pagamento.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2400,
    header: 'Os pagamentos são seguros e estão em conformidade com o PCI?',
    body: 'Sim. Os pagamentos são processados pelo seu gateway em um checkout seguro e em conformidade com o PCI, então os dados do cartão ficam com o provedor e não são armazenados no seu formulário.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2403,
    header: 'Pelo que posso receber pagamentos?',
    body: 'Tudo o que cabe em um formulário: taxas de eventos e inscrições, pedidos de produtos, doações, renovação de associados e pedidos de serviços pagos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2404,
    header: 'O pagamento online está disponível no plano Free?',
    body: 'Sim, você pode começar a receber pagamentos de graça. Você paga apenas as taxas de processamento padrão do seu gateway de pagamento.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1584,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1585,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

const TITLE = 'Criar formulário de pagamento online grátis | Formester'
const DESCRIPTION =
  'Crie um formulário de pagamento e receba com Stripe, PayPal ou Authorize.net. Checkout seguro, em conformidade com PCI, sem taxas extras do Formester.'
const PAGE_URL = 'https://formester.com/pt/criar-formulario-de-pagamento/'

useLocalizedHead()

useHead({
  title: TITLE,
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
      content: '2026-06-15T10:45:47.584Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formester',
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
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: TITLE,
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
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: TITLE,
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'criar formulário de pagamento, formulário de pagamento online, formulário com pagamento, receber pagamento em formulário',
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    url: 'https://formester.com',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
    '@type': 'Organization',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        name: 'Como aceito pagamentos em um formulário?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Adicione um elemento de pagamento a qualquer formulário, conecte seu gateway (Stripe, PayPal ou Authorize.net), defina o valor e publique. Quem responde paga no momento do envio.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Quais gateways de pagamento são compatíveis?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'O Formester é compatível com Stripe, PayPal e Authorize.net, então você pode usar o processador que já tem.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O Formester cobra taxas extras por transação?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Não. O Formester não adiciona nenhuma taxa de transação: você paga apenas a taxa de processamento padrão do seu provedor de pagamento.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Os pagamentos são seguros e estão em conformidade com o PCI?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Os pagamentos são processados pelo seu gateway em um checkout seguro e em conformidade com o PCI, então os dados do cartão ficam com o provedor e não são armazenados no seu formulário.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Pelo que posso receber pagamentos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Tudo o que cabe em um formulário: taxas de eventos e inscrições, pedidos de produtos, doações, renovação de associados e pedidos de serviços pagos.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O pagamento online está disponível no plano Free?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim, você pode começar a receber pagamentos de graça. Você paga apenas as taxas de processamento padrão do seu gateway de pagamento.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
