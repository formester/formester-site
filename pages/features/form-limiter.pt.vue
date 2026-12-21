<template>
  <div>
    <HeroV2
      :description="c0_description"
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
      :label="`Mais de ${TEAM_COUNT} equipes em todo o mundo confiam no Formester`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="O que você pode limitar"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Por que importa"
      colUs="Com o limitador do Formester"
      colThem="Fechando na mão"
      :note="c3_note"
      :title="c3_title"
      :rows="c3_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Onde as equipes usam"
      description="Sempre que existe um número fixo ou um prazo, um limite de respostas e uma data de encerramento mantêm tudo justo e dentro do cronograma."
      columns="4"
      :title="c4_title"
      :cards="c4_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Defina o limite, agende e pronto"
      description="Defina um limite de respostas e as datas em que o formulário abre e fecha. O Formester faz a contagem."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Para limitar respostas de formulário, defina quantas ele aceita e as datas em que ele fica aberto. O Formester conta cada envio e fecha o formulário sozinho quando o limite é atingido, sem acompanhamento manual e sem coletar a mais.'
const c0_mockupHtml =
  "\u003Cstyle>.fl-fill{width:42%;animation:flFill 7s ease-in-out infinite;}.fl-count{animation:flCount 7s ease-in-out infinite;}.fl-c1{animation-delay:0s;}.fl-open{animation:flOpen 7s ease-in-out infinite;}.fl-closed{opacity:0;transform:scale(.94);animation:flClosed 7s ease-in-out infinite;}.fl-bar{animation:flBar 7s ease-in-out infinite;}@keyframes flFill{0%{width:42%;}40%{width:100%;}100%{width:100%;}}@keyframes flBar{0%,38%{background:#6434d0;}48%,100%{background:#d92d20;}}@keyframes flCount{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flOpen{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flClosed{0%,42%{opacity:0;transform:scale(.94);}54%,100%{opacity:1;transform:scale(1);}}@media (prefers-reduced-motion:reduce){.fl-fill{width:100%!important;animation:none!important;}.fl-bar{background:#d92d20!important;animation:none!important;}.fl-count,.fl-open{opacity:0!important;animation:none!important;}.fl-closed{opacity:1!important;transform:scale(1)!important;animation:none!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1;'>app.formester.com · Confirmação de presença</span></div><div style='padding:20px 18px;text-align:left;'><div style='display:flex;align-items:baseline;gap:8px;margin-bottom:5px;'><span style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;line-height:1;'>Respostas</span><span style='margin-left:auto;display:flex;align-items:baseline;gap:3px;line-height:1;'><span class='fl-count fl-c1' style='font-size:24px;font-weight:800;color:#101828;line-height:1;'>100</span><span style='font-size:13px;font-weight:600;color:#98a2b3;line-height:1;'>/ 100</span></span></div><div style='height:12px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div class='fl-fill fl-bar' style='height:100%;border-radius:999px;'></div></div><div style='position:relative;margin-top:16px;min-height:128px;'><div class='fl-open' style='display:flex;flex-direction:column;gap:11px;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Seu nome</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Lee</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Lugares</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>2</div></div></div><div class='fl-closed' style='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;border:1px solid #fecdca;background:#fef3f2;border-radius:12px;padding:16px;'><span style='width:38px;height:38px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;'><svg width='19' height='19' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:13.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Formulário fechado: limite atingido</span><span style='font-size:11px;color:#b42318;line-height:1.3;text-align:center;opacity:.85;'>Obrigado! Chegamos à capacidade máxima deste evento.</span></div></div></div></div>"
const c0_title = [
  {
    id: 4767,
    text: 'Limitar respostas de formulário: ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4766,
    text: 'feche ao atingir o limite',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1562,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1563,
    link: 'https://youtu.be/FtqDS0H9hdk',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 87,
  text: 'Limitador de formulário',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Limite o número de respostas, agende quando o formulário abre e fecha, ou faça as duas coisas. Quando um dos limites é atingido, o Formester fecha o formulário para você e mostra uma mensagem clara no lugar.'
const c2_title = [
  {
    id: 4765,
    text: 'Duas formas de ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4760,
    text: 'controlar seu formulário',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 591,
    tag: 'Limite de respostas',
    tagColor: 'violet',
    title: 'Defina um limite máximo de respostas',
    body: 'Decida quantos envios você vai aceitar. O Formester conta cada resposta e para o formulário no instante em que o limite é atingido, para você nunca coletar a mais.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#475467;line-height:1;'>Limite</span><span style='margin-left:auto;font-size:13px;font-weight:700;color:#101828;line-height:1;'>96<span style='color:#98a2b3;font-weight:600;'> / 100</span></span></div><div style='height:9px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:96%;height:100%;background:#6434d0;border-radius:999px;'></div></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Fecha automaticamente em 100</div></div>",
    icon: null,
  },
  {
    id: 592,
    tag: 'Datas de abertura e fechamento',
    tagColor: 'blue',
    title: 'Agende uma data de início e de fim',
    body: 'Escolha uma data e hora de início para começar a receber respostas e uma data de fim para parar. Deixe um campo em branco para abrir na publicação ou para ficar aberto até você fechar manualmente.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Abre</span><span style='margin-left:auto;color:#697586;'>1 de jun, 9h00</span></div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M18 6 6 18M6 6l12 12'/></svg></span><span style='font-weight:600;'>Fecha</span><span style='margin-left:auto;color:#697586;'>7 de jun, 18h00</span></div></div>",
    icon: null,
  },
  {
    id: 593,
    tag: 'Fechamento automático',
    tagColor: 'green',
    title: 'Uma mensagem clara quando fecha',
    body: 'Quando o limite ou a data de fim é atingido, os visitantes veem uma mensagem de formulário fechado em vez do formulário aberto. Quem chega tarde sabe que perdeu o prazo, e não ficam envios pela metade.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;align-items:center;gap:7px;border:1px solid #fecdca;background:#fef3f2;border-radius:10px;padding:12px;'><span style='width:26px;height:26px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:11.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Este formulário está fechado</span></div>",
    icon: null,
  },
]
const c3_note =
  'Sem um limitador, a única coisa que evita coletar a mais é alguém atualizando a contagem de respostas. O Formester faz a contagem e fecha o formulário no momento em que o limite ou a data de fim é atingido.'
const c3_title = [
  {
    id: 4763,
    text: 'Formulário com limite vs. ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4758,
    text: 'acompanhar por conta própria',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_rows = [
  {
    id: 83,
    feature: 'Fechar no limite',
    us: 'Fecha automaticamente no limite',
    them: 'Você acompanha a contagem e fecha',
  },
  {
    id: 81,
    feature: 'Abertura e fechamento agendados',
    us: 'Defina as datas de início e fim antes',
    them: 'Lembrar de abrir e fechar',
  },
  {
    id: 79,
    feature: 'Coleta além do limite',
    us: 'Fecha ao atingir o limite',
    them: 'Envios extras passam',
  },
  {
    id: 84,
    feature: 'Quem chega depois',
    us: 'Vê uma mensagem clara de fechado',
    them: 'Envia para um formulário que já deveria estar fechado',
  },
  {
    id: 80,
    feature: 'Fora do horário comercial',
    us: 'Fecha às 2h da manhã sem você',
    them: 'Só quando alguém está olhando',
  },
  {
    id: 82,
    feature: 'Configuração',
    us: 'Algumas chaves em Settings, Access and scheduling',
    them: 'Acompanhamento manual para sempre',
  },
]
const c4_title = [
  {
    id: 4759,
    text: 'Feito para tudo que tem ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4762,
    text: 'capacidade fixa',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 594,
    tag: 'Eventos',
    tagColor: 'violet',
    title: 'Eventos com vagas limitadas',
    body: 'Limite as inscrições ao número de lugares que você tem. O formulário se fecha sozinho quando lota, e você nunca vende mais lugares do que a sala comporta.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#101828;line-height:1;'>Lugares ocupados</span><span style='margin-left:auto;font-size:12px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>50 / 50</span></div><div style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:3px 8px;line-height:1;align-self:flex-start;'>Esgotado · fechado</div></div>",
    icon: null,
  },
  {
    id: 595,
    tag: 'Promoções',
    tagColor: 'amber',
    title: 'Brindes para os N primeiros',
    body: 'Premie apenas os N primeiros participantes. Defina o limite e um prazo para a oferta encerrar assim que a cota ou o tempo acabar, sem participações tardias.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Só os 200 primeiros</span><span style='margin-left:auto;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:2px 8px;'>183 resgatados</span></div><div style='height:8px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:91%;height:100%;background:#6434d0;border-radius:999px;'></div></div></div>",
    icon: null,
  },
  {
    id: 597,
    tag: 'Contratação',
    tagColor: 'blue',
    title: 'Candidaturas com limite',
    body: 'Pare de receber candidaturas quando tiver uma lista final administrável, para a equipe analisar um lote definido em vez de uma fila sem fim.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Candidaturas</span><span style='margin-left:auto;color:#697586;'>75 / 75</span></div><div style='display:flex;align-items:center;gap:7px;font-size:10px;line-height:1.1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Lista final completa</span></div></div>",
    icon: null,
  },
  {
    id: 596,
    tag: 'Pesquisas',
    tagColor: 'green',
    title: 'Pesquisas com prazo definido',
    body: 'Abra uma pesquisa por um período definido para que todas as respostas cheguem no mesmo intervalo. Prazos consistentes mantêm os dados limpos e comparáveis.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:16px;height:16px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/></svg></span><span style='font-weight:600;'>Aberta</span><span style='margin-left:auto;color:#697586;'>Seg a sex</span></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Mesmo período para todos</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4761,
    text: 'Equipes no controle com o Formester',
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
      'Estou migrando meus formulários do Paperform, que uso há mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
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
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para tirar dúvidas, o que não acontece todo dia.',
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
    comment: 'Gosto muito do Formester. É limpo, direto e faz bem o que se propõe a fazer.',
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
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O criador de arrastar e soltar junto com modelos gerados por IA permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito deixam a ferramenta muito versátil, e as opções de personalização fazem cada formulário combinar perfeitamente com a nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos.',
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
      'Uso o Formester para criar meus formulários e fiquei muito impressionado. A plataforma é cheia de recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é muito razoável… Recomendo muito!\n',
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
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo a qualquer pessoa que procure uma alternativa aos criadores de formulários de sempre.',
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
    id: 4764,
    text: 'Perguntas frequentes sobre o limitador de formulário',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2364,
    header: 'O que é o limitador de formulário do Formester?',
    body: 'Um limitador de formulário permite controlar quantas pessoas podem enviar o formulário e por quanto tempo ele fica aberto. Com o limitador do Formester, você define um limite de respostas e uma data de início e de fim em qualquer formulário online. Quando o limite é atingido, o formulário fecha automaticamente.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2365,
    header: 'Posso definir um prazo em um formulário do Formester?',
    body: 'Sim. Escolha uma data e hora de início e uma data e hora de fim para que o formulário do Formester fique disponível apenas em um período específico. Deixe o início em branco para abrir assim que você publicar, ou deixe o fim em branco para continuar coletando até você fechar manualmente.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2366,
    header: 'Como limito os envios de um formulário no Formester?',
    body: 'Abra o formulário no Formester, vá em Settings e depois em Access and scheduling. Ative a data de abertura, a data de fechamento ou o limite de envios e informe as datas ou o número. Você pode usar os três juntos para controlar por quanto tempo e quantas vezes o formulário pode ser enviado.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2369,
    header: 'O Formester pode parar de aceitar envios depois de um número de respostas?',
    body: 'Sim. Defina um limite máximo de respostas para parar de receber envios depois de um número específico de entradas. O Formester conta cada resposta e fecha o formulário no momento em que o limite é atingido, então você nunca coleta mais do que planejou.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2367,
    header: 'Um formulário do Formester fecha sozinho ao atingir o limite de respostas?',
    body: 'Sim. Quando o formulário atinge o limite de respostas ou a data de fim, ele fecha automaticamente, sem nenhuma ação manual, e quem chegar depois vê a sua mensagem de formulário fechado no lugar do formulário.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2368,
    header: 'O limitador de formulário do Formester é grátis?',
    body: 'Sim. O Formester oferece o limitador de formulário no plano gratuito, então você pode limitar respostas e agendar horários de abertura e fechamento sem nenhum custo.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1560,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1561,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

const TITLE = 'Limitar respostas de formulário | Formester'
const DESCRIPTION =
  'Limitar respostas de formulário: defina quantas aceita e as datas de início e fim. O Formester fecha o formulário ao atingir o limite. Grátis, sem código.'
const PAGE_URL = 'https://formester.com/pt/limitar-respostas-de-formulario/'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:50.650Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: TITLE },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: TITLE },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'limitar respostas de formulário, limite de respostas, fechar formulário automaticamente, prazo em formulário online',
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
        name: 'O que é o limitador de formulário do Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Um limitador de formulário permite controlar quantas pessoas podem enviar o formulário e por quanto tempo ele fica aberto. Com o limitador do Formester, você define um limite de respostas e uma data de início e de fim em qualquer formulário online. Quando o limite é atingido, o formulário fecha automaticamente.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso definir um prazo em um formulário do Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Escolha uma data e hora de início e uma data e hora de fim para que o formulário do Formester fique disponível apenas em um período específico. Deixe o início em branco para abrir assim que você publicar, ou deixe o fim em branco para continuar coletando até você fechar manualmente.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Como limito os envios de um formulário no Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Abra o formulário no Formester, vá em Settings e depois em Access and scheduling. Ative a data de abertura, a data de fechamento ou o limite de envios e informe as datas ou o número. Você pode usar os três juntos para controlar por quanto tempo e quantas vezes o formulário pode ser enviado.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O Formester pode parar de aceitar envios depois de um número de respostas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Defina um limite máximo de respostas para parar de receber envios depois de um número específico de entradas. O Formester conta cada resposta e fecha o formulário no momento em que o limite é atingido, então você nunca coleta mais do que planejou.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Um formulário do Formester fecha sozinho ao atingir o limite de respostas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Quando o formulário atinge o limite de respostas ou a data de fim, ele fecha automaticamente, sem nenhuma ação manual, e quem chegar depois vê a sua mensagem de formulário fechado no lugar do formulário.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O limitador de formulário do Formester é grátis?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. O Formester oferece o limitador de formulário no plano gratuito, então você pode limitar respostas e agendar horários de abertura e fechamento sem nenhum custo.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
