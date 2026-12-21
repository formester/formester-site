<template>
  <div>
    <HeroV2
      description="Adicione um campo de assinatura a qualquer formulário e colete uma assinatura eletrônica com validade legal junto com cada envio. Ideal para contratos, acordos, consentimentos e aprovações."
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
      label="Usado por organizações de destaque"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Anatomia"
      description="Uma assinatura em um formulário do Formester é mais do que uma imagem: cada uma é registrada com os dados que a tornam válida e rastreável."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por que as equipes usam"
      description="Colete assinaturas junto com o envio, sem imprimir, escanear ou correr atrás de alguém para assinar no papel."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Colete assinaturas eletrônicas em três passos"
      description="Adicione o campo, publique o formulário e receba os avisos."
      background="#f9fafb"
      :steps="c4_steps"
      :buttons="c4_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Casos de uso" columns="4" :title="c5_title" :cards="c5_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      note="Os depoimentos foram traduzidos do inglês."
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Comece grátis"
      heading="Comece a coletar assinaturas nos seus formulários"
      description="Adicione o campo Assinatura, publique e colete assinaturas eletrônicas com validade legal em cada envio."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_mockupHtml =
  "<div style='max-width:540px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Contrato de serviço</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nome completo</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:12px;color:#475467;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;'><span>Assinatura</span><span style='font-size:10px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;'>Assine aqui</span></div><div style='background:#fbfaff;border:1px dashed #d6c9f5;border-radius:8px;height:54px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:42px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Enviar e assinar</div></div></div>"
const c0_title = [
  {
    id: 4702,
    text: 'Colete a assinatura eletrônica ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4703,
    text: 'direto no seu formulário',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1535,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1534,
    link: 'https://youtu.be/HilFL6niZzk',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 80,
  text: 'Assinatura eletrônica',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:380px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='font-size:12px;font-weight:600;color:#101828;'>Contrato de serviço</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Assinado</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:13px;'><div><div style='font-size:11px;color:#697586;margin-bottom:6px;'>Assinatura</div><div style='background:#fbfaff;border:1px solid #eee9fb;border-radius:8px;height:50px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:36px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='display:flex;align-items:center;gap:9px;'><span style='width:28px;height:28px;border-radius:50%;background:#6434d0;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;'>JL</span><div><div style='font-size:12.5px;font-weight:600;color:#101828;'>Jordan Lee</div><div style='font-size:11px;color:#697586;'>jordan@acme.co</div></div></div><div style='display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f2f4f7;padding-top:11px;'><span style='font-size:11.5px;color:#697586;'>Assinado em 12 jun 2026 · 14:14</span><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#027a48;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg>Validade legal</span></div></div></div>"
const c2_title = [
  {
    id: 4698,
    text: 'O que cada envio assinado',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4697,
    text: 'registra',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 70,
    label: 'A assinatura',
    body: 'Desenhada com o mouse, o touchpad ou o dedo, ou digitada, e registrada como parte do envio.',
  },
  {
    id: 69,
    label: 'Identidade do signatário',
    body: 'O nome e o e-mail do signatário são registrados junto com cada assinatura.',
  },
  {
    id: 72,
    label: 'Data e hora',
    body: 'A data e a hora exatas da assinatura do documento são salvas automaticamente.',
  },
  {
    id: 71,
    label: 'Seguro e válido',
    body: 'Criptografada e com validade legal, para que contratos e consentimentos tenham valor depois.',
  },
]
const c3_title = [
  {
    id: 4696,
    text: 'Mais rápido e seguro que',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4695,
    text: 'a assinatura em papel',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 527,
    tag: 'Rapidez',
    tagColor: 'violet',
    title: 'Assine e envie em um só passo',
    body: 'Adicione um campo de assinatura eletrônica a qualquer formulário e colete a assinatura junto com cada envio, sem idas e vindas extras.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 529,
    tag: 'Segurança',
    tagColor: 'green',
    title: 'Criptografada e com validade legal',
    body: 'As assinaturas são criptografadas e têm validade legal, e são muito mais difíceis de falsificar ou perder do que um formulário em papel.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 528,
    tag: 'Celular',
    tagColor: 'blue',
    title: 'Assine em qualquer dispositivo',
    body: 'As pessoas assinam com o mouse, o touchpad ou o dedo, no celular, no tablet ou no computador.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 530,
    tag: 'Design',
    tagColor: 'violet',
    title: 'Combina com o estilo do seu formulário',
    body: 'Ajuste o tamanho, a cor e a posição do campo para que a assinatura pareça parte da sua marca.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 532,
    tag: 'Compartilhamento',
    tagColor: 'amber',
    title: 'Envie para uma pessoa ou para centenas',
    body: 'Compartilhe um link com um clique; os destinatários recebem o documento na caixa de entrada para assinar e concluir.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 531,
    tag: 'Avisos',
    tagColor: 'rose',
    title: 'Saiba no momento em que for assinado',
    body: 'Você recebe um aviso na conclusão, e o signatário recebe uma confirmação com uma cópia.',
    mockHtml: null,
    icon: null,
  },
]
const c4_steps = [
  {
    id: 134,
    title: 'Adicione um campo de Assinatura',
    description: 'No criador de formulários, abra Adicionar elementos e solte o campo Assinatura onde precisar.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;font-weight:700;'>✒</span>Assinatura<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Adicionar</span></div>",
    image: null,
  },
  {
    id: 136,
    title: 'Salve e publique',
    description:
      'Quando o formulário estiver pronto, clique em Salvar e publicar, depois compartilhe o link ou incorpore no seu site.',
    rawHtml:
      "<div style='display:flex;gap:8px;align-items:center;'><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:8px 16px;'>Publicar</span><span style='flex:1;min-width:0;overflow-wrap:anywhere;border:1px solid #d0d5dd;border-radius:8px;padding:8px 12px;font-size:12px;color:#697586;'>formester.com/f/agreement</span></div>",
    image: null,
  },
  {
    id: 135,
    title: 'Receba avisos e analise',
    description:
      'Receba um e-mail a cada nova resposta assinada, exporte para o Excel ou o Google Sheets, ou veja as estatísticas no Formester.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:12px;font-weight:600;color:#101828;'>Contrato assinado · Jordan Lee</div></div>",
    image: null,
  },
]
const c4_buttons = []
const c5_title = [
  {
    id: 4694,
    text: 'Feito para documentos que',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4699,
    text: 'precisam de assinatura',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 533,
    tag: 'Negócios',
    tagColor: 'violet',
    title: 'Contratos e acordos',
    body: 'Feche negócios mais rápido: os clientes assinam contratos de serviço de qualquer lugar, com um registro de validade legal.',
    mockHtml: null,
    icon: null,
    link: lp('/contract-generator/'),
    linkText: 'Gerador de contratos',
  },
  {
    id: 534,
    tag: 'Consentimento',
    tagColor: 'green',
    title: 'Termos de consentimento',
    body: 'Reúna o consentimento de pais ou clientes para eventos e procedimentos, em conformidade e documentado.',
    link: lp('/consent-form-generator/'),
    linkText: 'Criar um termo de consentimento',
    mockHtml: null,
    icon: null,
  },
  {
    id: 536,
    tag: 'Jurídico',
    tagColor: 'blue',
    title: 'Documentos jurídicos',
    body: 'Declarações juramentadas, termos de isenção de responsabilidade e outros documentos jurídicos são assinados rapidamente e guardados com segurança.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 535,
    tag: 'Integração',
    tagColor: 'amber',
    title: 'Integração de clientes',
    body: 'Envie contratos e acordos para assinatura e comece cada projeto de forma profissional.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4700,
    text: 'Equipes que assinam com o Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e demorados para aprender. Mas o Formester foi super fácil de configurar, e o uso é fluido! Recomendo muito!',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não tem como ser mais simples.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso o Formester para criar meus formulários e fiquei muito impressionado. A plataforma é rica em recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é bem razoável… Recomendo muito!',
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
const c7_title = [
  {
    id: 4701,
    text: 'Perguntas frequentes sobre assinatura eletrônica',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2320,
    header: 'O que é um campo de assinatura eletrônica?',
    body: 'É um elemento do formulário que permite aos respondentes assinar, desenhando ou digitando, como parte do envio. Assim você coleta a assinatura e os dados do formulário juntos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2321,
    header: 'As assinaturas coletadas com o Formester têm validade legal?',
    body: 'Sim. Cada assinatura tem validade legal e é registrada com a identidade do signatário e a data e hora, o que serve para contratos, consentimentos e acordos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2322,
    header: 'É seguro?',
    body: 'As assinaturas são criptografadas e guardadas com segurança, e são muito mais difíceis de falsificar ou perder do que um formulário em papel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2323,
    header: 'As pessoas podem assinar no celular?',
    body: 'Sim. O campo de assinatura funciona em qualquer dispositivo: as pessoas assinam com o mouse, o touchpad ou o dedo, no celular, no tablet ou no computador.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2324,
    header: 'Para que posso usar formulários com assinatura eletrônica?',
    body: 'Contratos e acordos, termos de consentimento, documentos jurídicos como termos de isenção de responsabilidade e declarações juramentadas, e integração de clientes: tudo o que precisa de assinatura.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2325,
    header: 'O campo de assinatura eletrônica está disponível no plano gratuito?',
    body: 'Sim, você pode adicionar um campo de assinatura e começar a coletar assinaturas de graça.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1532,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1533,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Formulário com assinatura eletrônica grátis | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/pt/assinatura-eletronica/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:55.705Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Adicione um campo de assinatura eletrônica ao formulário e colete assinaturas com validade legal no envio. Criptografado, ideal para contratos e consentimentos.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulário com assinatura eletrônica grátis | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/pt/assinatura-eletronica/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulário com assinatura eletrônica grátis | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Adicione um campo de assinatura eletrônica ao formulário e colete assinaturas com validade legal no envio. Criptografado, ideal para contratos e consentimentos.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/pt/assinatura-eletronica/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulário com assinatura eletrônica grátis | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Adicione um campo de assinatura eletrônica ao formulário e colete assinaturas com validade legal no envio. Criptografado, ideal para contratos e consentimentos.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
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
        name: 'O que é um campo de assinatura eletrônica?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'É um elemento do formulário que permite aos respondentes assinar, desenhando ou digitando, como parte do envio. Assim você coleta a assinatura e os dados do formulário juntos.',
          '@type': 'Answer',
        },
      },
      {
        name: 'As assinaturas coletadas com o Formester têm validade legal?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Cada assinatura tem validade legal e é registrada com a identidade do signatário e a data e hora, o que serve para contratos, consentimentos e acordos.',
          '@type': 'Answer',
        },
      },
      {
        name: 'É seguro?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'As assinaturas são criptografadas e guardadas com segurança, e são muito mais difíceis de falsificar ou perder do que um formulário em papel.',
          '@type': 'Answer',
        },
      },
      {
        name: 'As pessoas podem assinar no celular?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. O campo de assinatura funciona em qualquer dispositivo: as pessoas assinam com o mouse, o touchpad ou o dedo, no celular, no tablet ou no computador.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Para que posso usar formulários com assinatura eletrônica?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Contratos e acordos, termos de consentimento, documentos jurídicos como termos de isenção de responsabilidade e declarações juramentadas, e integração de clientes: tudo o que precisa de assinatura.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O campo de assinatura eletrônica está disponível no plano gratuito?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim, você pode adicionar um campo de assinatura e começar a coletar assinaturas de graça.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
