<template>
  <div>
    <HeroV2
      description="Com a integração HubSpot do Formester, cada envio cria ou atualiza um contato no HubSpot, com os campos mapeados para as propriedades certas. Sem exportar, sem copiar e colar, sem perder leads."
      trustText="✓ Integração nativa · ✓ Mapeamento de campos incluído · ✓ Pronto em minutos"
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
      description="Conecte uma vez, e cada formulário alimenta seu pipeline de vendas sozinho."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Configure a integração com o HubSpot em 3 passos"
      description="Autentique sua conta, mapeie os campos e deixe o pipeline se encher sozinho."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c4_heading"
      :testimonials="c4_testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <IntegrationsGrid title="Conheça mais integrações" :integrations="c5_integrations" class="page-component-item" />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Abasteça seu pipeline do HubSpot automaticamente"
      description="Conecte seus formulários ao HubSpot e nunca mais copie um lead à mão."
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
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/hubspot.png' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Contatos · HubSpot</span></div><div style='padding:12px 14px;'><div style='display:flex;align-items:center;gap:10px;margin-bottom:9px;'><span style='width:34px;height:34px;border-radius:50%;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>JK</span><div><div style='font-size:12px;font-weight:700;color:#101828;'>Jonas Keller</div><div style='font-size:10px;color:#697586;'>jonas@verge.dev</div></div><span style='margin-left:auto;'><span style='display:inline-flex;font-size:9.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;line-height:1;'>Novo contato</span></span></div><div class='iw__anim' style='border:1px solid #eaecf0;border-radius:8px;'><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Origem do lead</span><span style='color:#101828;font-weight:500;text-align:right;'>Formulário do Formester</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Fase do ciclo de vida</span><span style='color:#101828;font-weight:500;text-align:right;'>Lead</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Telefone</span><span style='color:#101828;font-weight:500;text-align:right;'>+1 (415) 555-0182</span></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Contato criado<small>agora mesmo · Jonas Keller</small></span></div></div></div>"
const c0_title = [
  {
    id: 5182,
    text: 'Transforme envios de formulários em ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5183,
    text: 'contatos do HubSpot',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1798,
    link: 'https://help.formester.com/en/article/hubspot-crm-integration-7n4t91/',
    text: 'Ler o guia de configuração (em inglês)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1799,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 169,
  text: 'HubSpot CRM',
  tag: 'Integrações',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5178,
    text: 'Os leads chegam ao seu CRM ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5179,
    text: 'num piscar de olhos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 871,
    tag: 'Velocidade',
    tagColor: 'violet',
    title: 'Captura de leads na hora',
    body: 'Novos envios viram contatos no HubSpot assim que chegam, prontos para sua equipe dar retorno.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 873,
    tag: 'Precisão',
    tagColor: 'blue',
    title: 'Campos mapeados do seu jeito',
    body: 'Mapeie uma vez os campos do formulário para as propriedades do HubSpot (nome com nome, e-mail com e-mail), e cada registro chega organizado.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 872,
    tag: 'Sem duplicatas',
    tagColor: 'green',
    title: 'Cria ou atualiza',
    body: 'Contatos que já existem são atualizados em vez de duplicados, de acordo com o seu mapeamento.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 874,
    tag: 'Pipeline',
    tagColor: 'amber',
    title: 'Dados prontos para vendas',
    body: 'Sua equipe trabalha os leads no HubSpot como sempre: quem preenche os dados é o formulário.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 307,
    title: 'Adicione o HubSpot na aba Automatizar',
    description: 'Abra seu formulário, vá em Automatizar → Integrações → HubSpot e clique em Conectar.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Resposta automática</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integrações</span><span>Webhooks</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/hubspot.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>HubSpot CRM</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Sincroniza os dados do formulário com o HubSpot CRM automaticamente.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Adicionar integração</span></div></div></div></div>",
    image: null,
  },
  {
    id: 305,
    title: 'Conecte sua conta e mapeie os campos',
    description:
      'Adicione sua conta do HubSpot, escolha o que criar (como um contato) e mapeie cada campo do formulário para uma propriedade do HubSpot.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Mapeamento de campos</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Nome completo</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Nome do contato</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>E-mail corporativo</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>E-mail</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Telefone</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Número de telefone</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Sincronizar</span></div></div></div></div>",
    image: null,
  },
  {
    id: 306,
    title: 'Publique e teste',
    description: 'Publique as alterações, envie uma resposta de teste e veja o contato aparecer no HubSpot.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:7px 13px;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg>Contato criado no HubSpot</div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_heading = []
const c4_testimonials = [
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não é desenvolvedor e sofisticado o bastante para quem é. Eu diria que poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para tirar dúvidas, o que não acontece todo dia.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e demorados de aprender. Mas o Formester foi superfácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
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
      'Estou migrando meus formulários do Paperform, onde sou usuária há mais de 4 anos. Estou adorando o software até agora! Já substituí os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Gosto muito do Formester. É limpo e direto, e faz bem o que se propõe a fazer.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
]
const c5_integrations = [
  {
    id: 236,
    name: 'GoHighLevel',
    description: 'Sincronize os envios de formulário com o seu CRM GoHighLevel automaticamente.',
    link: lp('/integrations/gohighlevel/'),
  },
  {
    id: 235,
    name: 'Google Sheets',
    description: 'Sincronize cada envio de formulário com o Google Sheets em tempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 237,
    name: 'Slack',
    description: 'Receba avisos instantâneos no Slack quando um formulário for enviado.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 238,
    name: 'Zapier',
    description: 'Conecte seus formulários a mais de 8.000 apps com o Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 239,
    name: 'Mailchimp',
    description: 'Adicione ou atualize contatos no público do Mailchimp a partir dos envios de formulário.',
    link: lp('/integrations/mailchimp/'),
  },
  {
    id: 240,
    name: 'Pipedrive',
    description: 'Envie as respostas para o Pipedrive como pessoas e negócios vinculados.',
    link: lp('/integrations/pipedrive/'),
  },
]
const c6_title = [
  {
    id: 5180,
    text: 'Perguntas frequentes sobre a integração com o HubSpot',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2757,
    header: 'O que a integração com o HubSpot CRM faz?',
    body: 'Ela envia cada resposta do formulário para a sua conta do HubSpot e cria ou atualiza um contato, com os campos do formulário mapeados para as propriedades do HubSpot.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2758,
    header: 'Como conecto o HubSpot ao meu formulário?',
    body: 'Abra a aba Automatizar do formulário, vá em Integrações → HubSpot, clique em Conectar e autentique sua conta, escolha o que criar, mapeie os campos e depois salve, sincronize e publique.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2759,
    header: 'Posso controlar para onde vai cada campo?',
    body: 'Sim. Na configuração, você mapeia cada campo do formulário para uma propriedade do HubSpot, e os registros chegam exatamente como a sua equipe espera.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2760,
    header: 'A integração cria contatos duplicados?',
    body: 'Os contatos são criados ou atualizados de acordo com o seu mapeamento, então os que já existem são atualizados, não duplicados.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2762,
    header: 'E se a sincronização parar de funcionar?',
    body: 'Reconecte a integração na aba Automatizar. Seus envios sempre ficam armazenados com segurança no Formester.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2761,
    header: 'O que é o Formester?',
    body: 'O Formester é um criador de formulários online para criar formulários, pesquisas e quizzes com um editor de arrastar e soltar ou com IA. Ele se conecta às ferramentas que sua equipe já usa (Google Sheets, Slack, HubSpot, Zapier e outras), e os dados dos seus formulários chegam aonde você precisa.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1796,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1797,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/integracao-hubspot/'
const TITLE = 'Integração HubSpot CRM para formulários online | Formester'
const DESCRIPTION =
  'Envie as respostas dos formulários direto para o HubSpot CRM. Crie contatos automaticamente com os campos mapeados, sem código e em poucos minutos.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-14T15:16:53.540Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Integração do Formester com o HubSpot CRM' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Integração do Formester com o HubSpot CRM' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'integração hubspot, formulário hubspot, formulário para hubspot crm, formulário de captura de leads hubspot, formester hubspot',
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
      { '@type': 'ListItem', position: 3, name: 'HubSpot CRM', item: PAGE_URL },
    ],
  },
])
</script>
