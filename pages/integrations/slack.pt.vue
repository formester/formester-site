<template>
  <div>
    <HeroV2
      description="Com a integração do Formester com o Slack, cada novo envio aparece direto no canal ou na mensagem direta que você escolher. Sua equipe responde em minutos, não em dias."
      trustText="✓ Integração nativa · ✓ Entrega em canal ou mensagem direta · ✓ Pronto em minutos"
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
      description="Chega de ficar conferindo painéis. Os envios chegam aonde sua equipe já conversa."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Configure a integração com o Slack em 4 passos"
      description="Conecte uma vez e gerencie todas as notificações dos seus formulários pelo app do Formester dentro do Slack."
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
      heading="Leve os avisos dos formulários para onde sua equipe está"
      description="Conecte o Slack em minutos e nunca mais perca um envio."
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
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/slack.png' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>#novos-leads · Slack</span></div><div style='padding:12px 14px;'><div style='font-size:10px;font-weight:700;color:#697586;margin-bottom:8px;'># novos-leads</div><div style='display:flex;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><img src='/formester-icon.svg' alt='' style='width:17px;'/></span><div style='flex:1;'><div style='font-size:11px;'><b style='color:#101828;'>Formester</b> <span style='font-size:9px;color:#98a2b3;'>APP · agora mesmo</span></div><div class='iw__anim' style='border:1px solid #eaecf0;border-left:3px solid #6434d0;border-radius:8px;padding:8px 11px;margin-top:6px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:4px;'>Novo envio: Formulário de contato</div><div style='font-size:10.5px;color:#475467;line-height:1.6;'>Nome&nbsp;&nbsp;<b>Jonas Keller</b><br/>E-mail&nbsp;&nbsp;<b>jonas@verge.dev</b><br/>Plano&nbsp;&nbsp;<b>Team</b></div></div></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Mensagem publicada<small>agora mesmo · #novos-leads</small></span></div></div></div>"
const c0_title = [
  {
    id: 5239,
    text: 'Receba um aviso no ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5241,
    text: 'Slack',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5240,
    text: ' a cada envio de formulário',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1839,
    link: 'https://help.formester.com/en/article/slack-integration-aierxk/',
    text: 'Ler o guia de configuração (em inglês)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1838,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 179,
  text: 'Slack',
  tag: 'Integrações',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5237,
    text: 'Sua equipe fica sabendo ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5236,
    text: 'na hora',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 911,
    tag: 'Velocidade',
    tagColor: 'violet',
    title: 'Responda em minutos',
    body: 'Leads, pedidos e cadastros aparecem no Slack assim que são enviados. Quem dá retorno mais rápido fecha mais negócios.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 912,
    tag: 'Visibilidade',
    tagColor: 'blue',
    title: 'A equipe inteira vê',
    body: 'Publique em um canal compartilhado, e nada depende de uma só pessoa conferir a caixa de entrada.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 913,
    tag: 'Direcionamento',
    tagColor: 'green',
    title: 'Canal ou mensagem direta',
    body: 'Envie os avisos de cada formulário para o canal certo ou direto para uma pessoa, por mensagem direta.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 914,
    tag: 'Zero esforço',
    tagColor: 'amber',
    title: 'Sem conferência manual',
    body: 'Chega de atualizar a página de resultados. Cada envio avisa sozinho que chegou.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 341,
    title: 'Adicione o Slack pelo seu painel',
    description: 'No seu painel, abra Integrações → Mensagens, encontre o Slack e clique em Adicionar integração.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Todas</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Mensagens</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/slack.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Slack</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Receba avisos instantâneos no canal a cada novo envio.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Adicionar integração</span></div></div></div></div>",
    image: null,
  },
  {
    id: 339,
    title: 'Conecte seu workspace do Slack',
    description:
      'Escolha qual organização do Formester conectar, clique em Conectar ao Slack e permita o acesso do app do Formester no Slack.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Escolha uma organização</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Organização</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>Organização da Acme Inc<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Conectar ao Slack</span></div></div></div></div>",
    image: null,
  },
  {
    id: 338,
    title: 'Abra o app do Formester no Slack',
    description: 'No Slack, abra o app do Formester e vá em Gerenciar notificações.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='display:flex;align-items:center;gap:8px;margin-bottom:9px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;'><img src='/formester-icon.svg' alt='' style='width:13px;'/></span><span style='font-size:12px;font-weight:700;color:#101828;'>Formester</span><span style='font-size:8.5px;font-weight:700;color:#697586;background:#f2f4f7;border-radius:4px;padding:2px 5px;line-height:1;'>APP</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:7px;'>Gerenciar notificações</div><div style='display:flex;justify-content:space-between;align-items:center;border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;margin-bottom:8px;'>Formulário de contato<span style='color:#697586;'>→&nbsp;# novos-leads</span></div><span style='display:inline-flex;font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 14px;line-height:1;'>+ Adicionar notificação</span></div></div></div>",
    image: null,
  },
  {
    id: 340,
    title: 'Adicione uma notificação',
    description:
      'Clique em Adicionar notificação e responda a duas perguntas: qual formulário e qual conversa ou canal deve receber os envios. A partir daí, as novas respostas são publicadas automaticamente.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Adicionar notificação</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Selecionar formulário</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>Formulário de contato<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Enviar respostas para</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'># novos-leads<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Adicionar</span></div></div></div></div>",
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
    id: 294,
    name: 'Google Sheets',
    description: 'Sincronize cada envio de formulário com o Google Sheets em tempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 295,
    name: 'Zapier',
    description: 'Conecte seus formulários a mais de 8.000 apps com o Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 296,
    name: 'HubSpot CRM',
    description: 'Envie novos leads dos formulários para o HubSpot CRM na hora.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 297,
    name: 'Webhook',
    description: 'Envie os dados do formulário para qualquer ferramenta na hora com webhooks.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 298,
    name: 'Asana',
    description: 'Crie tarefas no Asana automaticamente a partir dos envios de formulário.',
    link: lp('/integrations/asana/'),
  },
  {
    id: 299,
    name: 'Monday.com',
    description: 'Envie as respostas para os seus quadros do Monday.com automaticamente.',
    link: lp('/integrations/monday/'),
  },
]
const c6_title = [
  {
    id: 5238,
    text: 'Perguntas frequentes sobre a integração com o Slack',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2812,
    header: 'O que a integração com o Slack faz?',
    body: 'Ela publica uma mensagem no canal ou na mensagem direta do Slack que você escolher sempre que alguém envia seu formulário, para que sua equipe possa agir na hora.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2808,
    header: 'Como conecto o Slack ao meu formulário?',
    body: 'No seu painel, abra Integrações → Mensagens, encontre o Slack e clique em Adicionar integração. Escolha sua organização do Formester, permita o acesso no Slack, depois abra o app do Formester dentro do Slack e adicione uma notificação: selecione o formulário e a conversa ou o canal que deve recebê-la.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2809,
    header: 'Posso enviar formulários diferentes para canais diferentes?',
    body: 'Sim. Cada notificação liga um formulário a uma conversa ou canal, e você pode adicionar quantas notificações precisar pelo app do Formester no Slack.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2810,
    header: 'E se os avisos pararem de aparecer?',
    body: 'Confira suas notificações no app do Formester dentro do Slack ou reconecte a integração na página Integrações do seu painel. De qualquer forma, seus envios sempre ficam armazenados com segurança no Formester.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2811,
    header: 'O que é o Formester?',
    body: 'O Formester é um criador de formulários online para criar formulários, pesquisas e quizzes com um editor de arrastar e soltar ou com IA. Ele se conecta às ferramentas que sua equipe já usa (Google Sheets, Slack, HubSpot, Zapier e outras), e os dados dos seus formulários chegam aonde você precisa.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1836,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1837,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/integracao-slack/'
const TITLE = 'Integração com Slack para formulários online | Formester'
const DESCRIPTION =
  'Receba notificações no Slack a cada envio de formulário, em qualquer canal ou mensagem direta. Sem código, conectado ao Slack em cerca de dois minutos.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-14T15:17:10.523Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Integração do Formester com o Slack' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Integração do Formester com o Slack' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'integração slack, notificações slack, notificação de envio de formulário no slack, avisos de formulários no slack, formester slack',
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
      { '@type': 'ListItem', position: 3, name: 'Slack', item: PAGE_URL },
    ],
  },
])
</script>
