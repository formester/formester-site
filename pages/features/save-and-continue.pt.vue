<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Disponível no plano Business"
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
      eyebrow="Por que usar"
      description="Salvar e continuar tira a pressão de terminar tudo de uma vez: as pessoas começam formulários mais longos, mantêm as respostas e voltam para concluir."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Salvar e continuar em quatro passos simples"
      description="Ative no seu formulário, e quem responde pode pausar e retomar quando precisar, sem criar conta."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Casos de uso" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Disponível no plano Business"
      heading="Ajude mais pessoas a concluir seus formulários mais longos"
      description="Ative salvar e continuar, compartilhe seu formulário e deixe as pessoas retomarem quando quiserem."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Formulários e inscrições longos não precisam ser preenchidos de uma vez só. Com salvar e continuar, a pessoa guarda o progresso, recebe um link para retomar e segue exatamente de onde parou, com todas as respostas preservadas.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Inscrição de associado</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Etapa 3 de 6</span><span style='font-weight:600;color:#472594;'>50% concluído</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nome completo</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Organização</div><div style='font-size:13px;color:#101828;'>Acme Co.</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Anos de experiência</div><div style='font-size:13px;color:#98a2b3;'>Em andamento…</div></div><div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;border:1px solid #6434d0;color:#472594;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;gap:7px;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Salvar e continuar depois</span><span style='flex:1;background:#6434d0;color:#fff;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;'>Avançar</span></div><div style='margin-top:4px;display:flex;align-items:flex-start;gap:10px;border:1px solid #d3f0e0;background:#ecfdf3;border-radius:12px;padding:11px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#fff;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#054f31;'>Link para retomar enviado para jordan@acme.co</div><div style='display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:#175cd3;background:#fff;border:1px solid #d3f0e0;border-radius:999px;padding:4px 10px;max-width:100%;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='#175cd3' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg><span style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</span></div></div></div></div></div>"
const c0_title = [
  {
    id: 4871,
    text: 'Deixe as pessoas ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4870,
    text: 'salvarem e continuarem',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 4872,
    text: ' depois',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1607,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece a criar',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1606,
    link: 'https://youtu.be/8t1hNh3s8bk',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 98,
  text: 'Salvar e continuar',
  tag: 'Business',
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4867,
    text: 'Formulários longos,',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4865,
    text: 'concluídos no tempo de cada um',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 675,
    tag: 'Conclusão',
    tagColor: 'violet',
    title: 'Menos formulários abandonados',
    body: 'Quando as pessoas podem parar e voltar, a chance de concluírem em vez de desistir no meio é muito maior.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 677,
    tag: 'Continuidade',
    tagColor: 'blue',
    title: 'As respostas ficam guardadas',
    body: 'Tudo o que foi preenchido até ali fica salvo, e ninguém precisa digitar de novo o que já respondeu.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 676,
    tag: 'Conveniência',
    tagColor: 'green',
    title: 'Retome de qualquer lugar',
    body: 'Com um link para retomar, as pessoas continuam em outro dia ou em outro dispositivo, exatamente de onde pararam.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 680,
    tag: 'Extensão',
    tagColor: 'amber',
    title: 'Feito para formulários longos',
    body: 'Candidaturas, inscrições e pesquisas detalhadas ficam mais leves quando podem ser concluídas em várias sessões.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 678,
    tag: 'Experiência',
    tagColor: 'rose',
    title: 'Menos pressa',
    body: 'As pessoas podem reunir informações ou conferir dados antes de continuar, o que gera respostas mais precisas e bem pensadas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 679,
    tag: 'Qualidade dos dados',
    tagColor: 'violet',
    title: 'Respostas mais completas',
    body: 'Quem volta tende a concluir todas as seções, e você recebe envios mais ricos e mais úteis.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 161,
    title: 'Ative salvar e continuar',
    description:
      'No construtor, ative salvar e continuar no seu formulário para que a opção de salvar apareça durante o preenchimento.',
    rawHtml:
      "<div style='display:inline-flex;align-items:center;gap:9px;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;background:#fff;'><span style='width:32px;height:19px;border-radius:999px;background:#6434d0;position:relative;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span>Salvar e continuar · Ativado</div>",
    image: null,
  },
  {
    id: 158,
    title: 'As pessoas salvam o progresso',
    description:
      'No meio do preenchimento, a pessoa escolhe Salvar e continuar depois, e as respostas dadas até ali ficam guardadas com segurança.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Etapa 3 de 6</span><span style='font-weight:600;color:#472594;'>50%</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><span style='align-self:flex-start;display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:9px;padding:8px 12px;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Salvar e continuar depois</span></div>",
    image: null,
  },
  {
    id: 160,
    title: 'Elas recebem um link para retomar',
    description:
      'Um link único é criado, muitas vezes enviado por e-mail, e leva a pessoa direto de volta ao progresso salvo.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:28px;height:28px;border-radius:7px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#101828;'>Link para retomar</div><div style='font-size:11px;color:#697586;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</div></div><span style='font-size:11px;font-weight:600;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Enviado por e-mail</span></div>",
    image: null,
  },
  {
    id: 159,
    title: 'Concluem depois, de onde pararam',
    description:
      'Quando a pessoa quiser, o link reabre o formulário com todas as respostas no lugar. É só completar o resto e enviar.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;display:inline-flex;align-items:center;gap:7px;border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#475467;'><span style='width:18px;height:18px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span>Progresso restaurado</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:9px;padding:9px 16px;'>Enviar</span></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4864,
    text: 'Onde salvar e continuar',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4866,
    text: 'faz a diferença',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 671,
    tag: 'Candidaturas',
    tagColor: 'violet',
    title: 'Pedidos de associação e candidaturas a vagas',
    body: 'Deixe os candidatos reunirem documentos e informações em algumas sessões, em vez de abandonarem um formulário longo.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 674,
    tag: 'Inscrição',
    tagColor: 'green',
    title: 'Inscrição em eventos e programas',
    body: 'Cada pessoa se inscreve no seu ritmo e volta para confirmar dados ou adicionar participantes antes de enviar.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 673,
    tag: 'Pesquisas',
    tagColor: 'blue',
    title: 'Pesquisas longas e estudos',
    body: 'Receba pesquisas detalhadas completas ao deixar as pessoas pausarem e retomarem sem perder as respostas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 672,
    tag: 'Cadastro',
    tagColor: 'amber',
    title: 'Cadastro de clientes e pacientes',
    body: 'Fichas de cadastro com muitas seções são concluídas quando os clientes podem salvar e continuar no momento que for melhor para eles.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4868,
    text: 'Equipes recebem respostas mais completas com o Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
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
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O criador de arrastar e soltar, junto com os modelos gerados por IA, me permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito deixam a ferramenta muito versátil, e as opções de personalização fazem cada formulário combinar perfeitamente com a nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos',
    createdAt: '2025-06-29T23:23:10.541Z',
    updatedAt: '2026-05-03T09:30:00.533Z',
    publishedAt: '2026-05-03T09:30:00.530Z',
    companyLogo: {
      id: 3652,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso o Formester para criar meus formulários e estou muito impressionado. A plataforma é cheia de recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é bem razoável… Recomendo muito!\n',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo de olhos fechados a quem procura uma alternativa aos criadores de formulário de sempre.',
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
]
const c6_title = [
  {
    id: 4869,
    text: 'Perguntas frequentes sobre salvar e continuar',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2430,
    header: 'O que é salvar e continuar?',
    body: 'É um recurso que permite salvar o progresso no meio de um formulário e retomar depois por um link, com todas as respostas já preenchidas no lugar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2431,
    header: 'Como as pessoas voltam a um formulário salvo?',
    body: 'Quando a pessoa salva, é criado um link único para retomar, muitas vezes enviado para o e-mail dela, que reabre o formulário exatamente no ponto em que ela parou.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2432,
    header: 'As respostas ficam guardadas quando a pessoa sai?',
    body: 'Sim. Tudo o que foi preenchido antes de salvar fica preservado, e ninguém precisa digitar de novo o que já respondeu.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2433,
    header: 'Dá para concluir em outro dispositivo?',
    body: 'Sim. O link para retomar funciona em qualquer dispositivo, então dá para começar no celular e concluir depois no computador.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2434,
    header: 'Para quais tipos de formulário isso é mais indicado?',
    body: 'É ideal para formulários longos, como candidaturas, inscrições, fichas de cadastro e pesquisas detalhadas, em que nem sempre dá para terminar de uma vez só.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2435,
    header: 'Salvar e continuar está disponível em todos os planos?',
    body: 'Salvar e continuar está disponível no plano Business. Veja os detalhes na página de preços.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1604,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece a criar',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1605,
    link: lp('/pricing'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/formulario-salvar-e-continuar/'
const TITLE = 'Formulários com salvar e continuar depois | Formester'
const DESCRIPTION =
  'Deixe as pessoas salvarem o progresso em formulários e pesquisas longos e retomarem por um link. As respostas ficam guardadas e mais gente chega ao fim.'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:48.793Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: TITLE },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: TITLE },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'keywords', name: 'keywords', content: 'salvar e continuar, formulário salvar e continuar depois' },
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
    mainEntity: c6_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>
