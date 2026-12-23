<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="✓ Integração nativa · ✓ Disponível no plano Free · ✓ Configuração em 2 minutos"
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
      description="Pare de copiar respostas à mão. O Formester mantém um registro organizado e sempre atualizado na planilha que sua equipe já usa."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Conecte seu formulário ao Google Sheets em 3 passos"
      description="Do formulário à planilha em cerca de dois minutos. Sem código e sem precisar do Zapier."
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
      heading="Sincronize seus formulários com o Google Sheets hoje mesmo"
      description="Conecte em minutos no plano Free. Siga o guia de configuração passo a passo e comece a coletar dados organizados automaticamente."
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

const c0_description =
  'Conecte seu formulário ao Google Sheets (Google Planilhas) com o Formester, e cada envio cai na sua planilha automaticamente. Sem digitar nada, sem exportar CSV. Configure em menos de dois minutos.'
const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle> .gsw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .gsw *{box-sizing:border-box;} .gsw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .gsw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .gsw__logo img{width:30px;height:30px;object-fit:contain;} .gsw__flow{display:flex;align-items:center;gap:5px;} .gsw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:gswd 1.6s linear infinite;} .gsw__dot:nth-child(2){animation-delay:.2s}.gsw__dot:nth-child(3){animation-delay:.4s} @keyframes gswd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .gsw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .gsw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .gsw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .gsw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r{display:grid;grid-template-columns:34px 1.2fr 1.5fr .9fr;font-size:11.5px;color:#475467;border-bottom:1px solid #f2f4f7;} .gsw__r>span{padding:8px 11px;border-right:1px solid #f2f4f7;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r>span:first-child{background:#f9fafb;color:#98a2b3;text-align:center;font-weight:600;} .gsw__r>span:last-child{border-right:none;} .gsw__r--head>span{background:#e7f4ec;color:#0f6b3c;font-weight:700;font-size:11px;} .gsw__r--head>span:first-child{background:#e7f4ec;color:#0f6b3c;} .gsw__r--new>span{background:#f2fbf6;color:#101828;} .gsw__r--new>span:first-child{color:#0f6b3c;} .gsw__r--new{animation:gswnew 5s ease-in-out infinite;} @keyframes gswnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} .gsw__tabs{display:flex;align-items:stretch;gap:1px;padding:0 10px;background:#fff;border-top:1px solid #e7eaee;} .gsw__plus{display:inline-flex;align-items:center;justify-content:center;width:16px;color:#5f6368;font-size:13px;line-height:1;margin-right:5px;} .gsw__tabs span.tab{display:inline-flex;align-items:center;font-size:10px;padding:7px 11px;color:#5f6368;line-height:1;} .gsw__tabs .on{background:#e4e9f7;color:#1f2a50;font-weight:700;} .gsw__caret{font-size:7px;margin-left:5px;color:#44507e;} @media(max-width:600px){.gsw__toast{right:-4px !important;bottom:-30px !important;}} .gsw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:gswnew 5s ease-in-out infinite;} .gsw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .gsw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} \u003C/style> <div class='gsw'> <div class='gsw__pair'> <span class='gsw__logo'><img src='/formester-icon.svg' alt='Formester'/></span> <span class='gsw__flow'><span class='gsw__dot'></span><span class='gsw__dot'></span><span class='gsw__dot'></span></span> <span class='gsw__logo'><img src='/integrations/google-sheets.png' alt='Google Sheets'/></span> </div> <div class='gsw__win'> <div class='gsw__bar'><span class='gsw__cdot' style='background:#ff6058'></span><span class='gsw__cdot' style='background:#ffbd2e'></span><span class='gsw__cdot' style='background:#27c93f'></span><span class='gsw__title'>Inscrições do evento · Google Sheets</span></div> <div class='gsw__r gsw__r--head'><span></span><span>Nome</span><span>E-mail</span><span>Ingresso</span></div> <div class='gsw__r'><span>1</span><span>Priya Sharma</span><span>priya@lumen.co</span><span>Padrão</span></div> <div class='gsw__r'><span>2</span><span>Daniel Reyes</span><span>daniel@corewave.io</span><span>VIP</span></div> <div class='gsw__r'><span>3</span><span>Mia Okafor</span><span>mia@habitat.org</span><span>Padrão</span></div> <div class='gsw__r gsw__r--new'><span>4</span><span>Jonas Keller</span><span>jonas@verge.dev</span><span>VIP</span></div> <div class='gsw__tabs'><span class='gsw__plus'>+</span><span class='tab on'>Respostas<span class='gsw__caret'>&#9662;</span></span><span class='tab'>Resumo</span></div> </div> <div class='gsw__toast'><span class='gsw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Nova resposta sincronizada<small>agora mesmo · linha 4</small></span></div> </div></div>"
const c0_title = [
  {
    id: 5164,
    text: 'Envie as respostas dos formulários para o ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5165,
    text: 'Google Sheets',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1786,
    link: 'https://help.formester.com/en/article/google-sheets-integration-qd98d2/',
    text: 'Ler o guia de configuração (em inglês)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1787,
    link: 'https://youtu.be/Hdezp07UgDo',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 166,
  text: 'Google Sheets',
  tag: 'Integrações',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5161,
    text: 'Os dados dos seus formulários, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5160,
    text: 'organizados automaticamente',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 859,
    tag: 'Sincronização em tempo real',
    tagColor: 'violet',
    title: 'Dados sincronizados na hora',
    body: 'Cada resposta vai para o Google Sheets no momento do envio, e seus dados ficam atualizados sem digitação manual.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 860,
    tag: 'Acompanhamento de leads',
    tagColor: 'blue',
    title: 'Leads acompanhados em tempo real',
    body: 'Organize contatos, pedidos de demonstração e cadastros em uma planilha sempre atualizada, para dar retorno mais rápido e acompanhar o pipeline com clareza.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 861,
    tag: 'Precisão',
    tagColor: 'green',
    title: 'Registros sem erros',
    body: 'Evite erros de digitação e registros perdidos: os envios sincronizados criam linhas precisas e organizadas, sem falhas humanas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 862,
    tag: 'Relatórios',
    tagColor: 'amber',
    title: 'Relatórios automáticos',
    body: 'Analise as respostas na hora com fórmulas, tabelas dinâmicas e painéis, sem exportar dados à mão.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 297,
    title: 'Adicione o Google Sheets na aba Automatizar',
    description:
      'Abra seu formulário, vá em Automatizar → Integrações, encontre o Google Sheets e clique em Adicionar integração.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Resposta automática</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integrações</span><span>Webhooks</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/google-sheets.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Google Sheets</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Sincroniza os dados do formulário com a planilha automaticamente.</div><div style='display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#697586;text-decoration:underline;'>Ver tutorial</span><span style='color:#6434d0;font-weight:700;'>+ Adicionar integração</span></div></div></div></div>",
    image: null,
  },
  {
    id: 298,
    title: 'Conecte sua conta do Google',
    description:
      'Escolha uma conta ou adicione outra: entre com o Google e permita o acesso uma única vez. Sem chaves de API, sem código.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:6px;'>Conta do Google</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#697586;display:flex;justify-content:space-between;align-items:center;'>Selecionar conta do Google<span style='font-size:8px;color:#697586;'>&#9650;</span></div><div style='border:1px solid #eaecf0;border-radius:8px;margin-top:6px;overflow:hidden;box-shadow:0 4px 10px rgba(15,14,26,.05);'><div style='padding:8px 11px;font-size:10.5px;color:#101828;border-bottom:1px solid #f2f4f7;'>voce@empresa.com</div><div style='padding:8px 11px;font-size:10.5px;color:#6434d0;font-weight:700;'>+ Adicionar nova conta</div></div></div></div>",
    image: null,
  },
  {
    id: 296,
    title: 'Escolha uma planilha e integre',
    description:
      'Crie uma planilha nova ou cole a URL de uma que já existe. Você também pode sincronizar os envios anteriores. Clique em Integrar, e cada resposta vira uma linha organizada.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Escolha uma opção</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin-bottom:5px;'><span style='width:12px;height:12px;border-radius:50%;border:1.5px solid #cdd5df;flex-shrink:0;'></span>Criar uma nova planilha</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:9px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;flex-shrink:0;box-sizing:border-box;'></span>Usar uma planilha existente</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:4px;'>URL da planilha<span style='color:#e02b2b;'>*</span></div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>https://docs.google.com/spreadsheets/d/1AtrHw</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin:9px 0 11px;'><span style='width:13px;height:13px;border-radius:4px;background:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span>Adicionar envios existentes à planilha</div><div style='display:flex;gap:8px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Integrar</span><span style='font-size:10.5px;font-weight:600;color:#475467;border:1px solid #eaecf0;border-radius:7px;padding:7px 14px;line-height:1;'>Cancelar</span></div></div></div>",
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
    id: 219,
    name: 'Slack',
    description: 'Receba uma mensagem no Slack, em qualquer canal, assim que um formulário for enviado.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 218,
    name: 'Zapier',
    description: 'Envie as respostas para mais de 8.000 apps com fluxos automáticos no Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 217,
    name: 'Hubspot CRM',
    description: 'Transforme envios de formulários em contatos e negócios do HubSpot automaticamente.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 222,
    name: 'Google Analytics',
    description: 'Acompanhe visualizações, inícios e conclusões de formulários no Google Analytics 4.',
    link: lp('/integrations/google-analytics/'),
  },
  {
    id: 220,
    name: 'Webhook',
    description: 'Envie cada resposta para qualquer endpoint e crie fluxos personalizados.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 221,
    name: 'Stripe',
    description: 'Receba pagamentos, doações e assinaturas direto nos seus formulários.',
    link: lp('/integrations/stripe/'),
  },
]
const c6_title = [
  {
    id: 5162,
    text: 'Perguntas frequentes sobre formulários com Google Sheets',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2739,
    header: 'O que é um criador de formulários para Google Sheets?',
    body: 'É um criador de formulários que sincroniza as respostas com o Google Sheets automaticamente, sem que você precise copiar os dados à mão. O Formester manda cada envio direto para a planilha que você escolher.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2740,
    header: 'Como envio os dados do formulário para o Google Sheets?',
    body: 'Use a integração do Formester com o Google Sheets para ligar seu formulário a uma planilha: abra a aba Automatizar do formulário, escolha Google Sheets, conecte sua conta do Google e selecione uma planilha.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2741,
    header: 'Posso conectar um formulário de contato ao Google Sheets de graça?',
    body: 'Sim. Com o Formester, você envia os dados do formulário de contato para o Google Sheets no plano Free.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2742,
    header: 'Posso sincronizar vários formulários com a mesma planilha do Google Sheets?',
    body: 'Sim. Você pode conectar vários formulários e organizar as respostas em abas diferentes da mesma planilha.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2744,
    header: 'O que acontece se eu apagar uma linha no Google Sheets?',
    body: 'O envio continua seguro no Formester, mas não é restaurado no Google Sheets. O painel do Formester continua sendo a fonte oficial dos dados.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2743,
    header: 'E se o meu formulário parar de enviar dados para o Google Sheets?',
    body: 'Reconecte a integração na aba Automatizar do formulário. Se o problema continuar, fale com a nossa equipe de suporte e ajudamos você a resolver.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2745,
    header: 'O que é o Formester?',
    body: 'O Formester é um criador de formulários online para criar formulários, pesquisas e quizzes com um editor de arrastar e soltar ou com IA. Ele se conecta às ferramentas que sua equipe já usa (Google Sheets, Slack, HubSpot, Zapier e outras), e os dados dos seus formulários chegam aonde você precisa.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1784,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1785,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/formulario-google-sheets/'
const TITLE = 'Formulário integrado ao Google Sheets | Formester'
const DESCRIPTION =
  'Conecte seu formulário ao Google Sheets e sincronize cada envio em tempo real. Sem digitar nem exportar dados. Configure grátis em menos de dois minutos.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-14T15:16:45.288Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Integração do Formester com o Google Sheets' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Integração do Formester com o Google Sheets' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulário google sheets, formulário google planilhas, enviar respostas de formulário para o google sheets, formulário para planilha, formester google sheets',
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
      { '@type': 'ListItem', position: 3, name: 'Google Sheets', item: PAGE_URL },
    ],
  },
])
</script>
