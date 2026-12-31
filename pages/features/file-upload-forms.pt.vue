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
      label="Organizações líderes confiam no Formester"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Crie um formulário para envio de arquivos em três passos"
      description="Adicione o campo, defina o que as pessoas podem enviar e receba todos os arquivos no seu painel."
      background="#f9fafb"
      :steps="c2_steps"
      :buttons="c2_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="O que você recebe"
      description="Crie o formulário, defina as regras e deixe as pessoas anexarem arquivos: cada upload chega junto ao envio, pronto quando você precisar."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid eyebrow="Onde ajuda" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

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
      heading="Comece a receber arquivos nos seus formulários"
      description="Adicione um campo de upload de arquivos, defina os tipos e o limite de tamanho e publique. Os arquivos chegam com segurança ao seu painel, prontos para baixar."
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
  'Adicione um campo de upload a qualquer formulário e deixe as pessoas anexarem documentos, imagens e mais a cada envio. Defina os tipos permitidos e o limite de tamanho, e encontre todos os arquivos no seu painel.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Upload</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nome completo</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px dashed #b9a6ec;background:#fbfaff;border-radius:12px;padding:20px 14px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;'><span style='width:38px;height:38px;border-radius:50%;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/><path d='M4 20h16'/></svg></span><div style='font-size:13px;font-weight:600;color:#101828;'>Arraste arquivos aqui ou <span style='color:#6434d0;'>procure</span></div><div style='font-size:11px;color:#98a2b3;'>PDF, PNG, JPG · até 25MB</div></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>2,4 MB</div></div><span style='width:20px;height:20px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>JPG</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>headshot.jpg</div><div style='height:5px;border-radius:999px;background:#eaecf0;margin-top:5px;overflow:hidden;'><span style='display:block;height:100%;width:68%;background:#6434d0;border-radius:999px;'></span></div></div><span style='font-size:10px;color:#697586;'>68%</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Enviar</div></div></div>"
const c0_title = [
  {
    id: 4747,
    text: 'Crie um formulário ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4746,
    text: 'para envio de arquivos',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1554,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1555,
    link: 'https://youtu.be/LwGDJm9m5rU',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 85,
  text: 'Formulário para envio de arquivos',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_steps = [
  {
    id: 147,
    title: 'Adicione um campo de upload de arquivos',
    description:
      'No construtor, abra Adicionar elementos e arraste o campo de upload de arquivos para um formulário novo ou já existente.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/></svg></span>Upload de arquivos<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Adicionar</span></div>",
    image: null,
  },
  {
    id: 145,
    title: 'Defina os tipos permitidos e o limite de tamanho',
    description:
      'Escolha quais tipos de arquivo os respondentes podem anexar, defina um tamanho máximo e permita vários arquivos, se precisar.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>JPG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ qualquer tipo</span></div><span style='display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#6434d0;background:#f0ebfa;border-radius:999px;padding:4px 10px;align-self:flex-start;'>Máx. 25MB · vários arquivos</span></div>",
    image: null,
  },
  {
    id: 146,
    title: 'Receba e acesse os arquivos',
    description:
      'Publique o formulário. Cada arquivo enviado fica armazenado com segurança junto ao envio e pronto para baixar no seu painel.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>Jordan Lee · 2,4 MB</div></div><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg>Baixar</span></div>",
    image: null,
  },
]
const c2_buttons = []
const c3_title = [
  {
    id: 4743,
    text: 'Tudo o que você precisa para',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4740,
    text: 'receber arquivos online',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 577,
    tag: 'Qualquer arquivo',
    tagColor: 'violet',
    title: 'Aceite qualquer tipo de arquivo',
    body: 'Receba PDFs, imagens, documentos, planilhas ou qualquer outro arquivo, e restrinja a tipos específicos quando precisar.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>DOCX</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ mais</span></div>",
    icon: null,
  },
  {
    id: 578,
    tag: 'Limites',
    tagColor: 'amber',
    title: 'Defina limites de tamanho',
    body: 'Defina um tamanho máximo de arquivo para manter os envios sob controle e receber só o que você consegue usar.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>↥</span>Até 25MB por arquivo</div>",
    icon: null,
  },
  {
    id: 579,
    tag: 'Vários',
    tagColor: 'blue',
    title: 'Permita vários arquivos',
    body: 'Deixe as pessoas anexarem vários arquivos em um único campo, ideal para portfólios, conjuntos de fotos e pacotes de documentos.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>JPG</span>cover.jpg</div><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#697586;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>brief.pdf</div></div>",
    icon: null,
  },
  {
    id: 581,
    tag: 'Seguro',
    tagColor: 'green',
    title: 'Armazenamento seguro',
    body: 'Os arquivos enviados são transmitidos e armazenados com segurança, ligados ao envio certo e visíveis só para você.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span>Criptografado e privado</div>",
    icon: null,
  },
  {
    id: 580,
    tag: 'Painel',
    tagColor: 'violet',
    title: 'Baixe pelo seu painel',
    body: 'Veja cada arquivo ao lado do seu envio e baixe quando quiser, sem vasculhar a caixa de entrada nem correr atrás de anexos.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:8px;padding:7px 10px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>resume.pdf<span style='margin-left:auto;display:inline-flex;align-items:center;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg></span></div>",
    icon: null,
  },
  {
    id: 582,
    tag: 'Em qualquer lugar',
    tagColor: 'rose',
    title: 'Funciona em qualquer dispositivo',
    body: 'As pessoas enviam direto do celular, tablet ou computador: arrastam e soltam no computador e tocam para anexar no celular.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Computador</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Celular</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Tablet</span></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4742,
    text: 'Feito para formulários que',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4741,
    text: 'precisam de um anexo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 585,
    tag: 'Contratação',
    tagColor: 'violet',
    title: 'Candidaturas a vagas',
    body: 'Receba currículos, cartas de apresentação e portfólios em cada candidatura, tudo ligado ao candidato.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 583,
    tag: 'Criativo',
    tagColor: 'blue',
    title: 'Envio de portfólios e fotos',
    body: 'Deixe candidatos e participantes enviarem imagens, arquivos de design e reels direto pelo formulário.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 584,
    tag: 'Suporte',
    tagColor: 'amber',
    title: 'Documentos e papelada',
    body: 'Reúna formulários assinados, documentos de identidade, recibos e comprovantes sem ficar trocando e-mails.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 586,
    tag: 'Serviços',
    tagColor: 'green',
    title: 'Orçamentos e briefings de projeto',
    body: 'Peça aos clientes que anexem especificações, referências e materiais ao pedir um orçamento ou iniciar um projeto.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4744,
    text: 'Equipes recebem arquivos com o Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos difíceis de usar e lentos de aprender. Mas o Formester foi super fácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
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
    id: 4745,
    text: 'Perguntas frequentes sobre formulário para envio de arquivos',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 'no-google-account',
    header: 'Os clientes podem enviar arquivos sem uma conta do Google?',
    body: 'Sim. Os clientes podem enviar arquivos em um formulário público do Formester sem uma conta do Google e sem uma conta no Formester. O Google Forms exige login no Google para o envio de arquivos. Com o Formester, os clientes anexam os arquivos direto ao envio, sem fazer login.',
    body_markdown: null,
    list: [],
    linkText: 'Comparar o Formester com o Google Forms',
    linkUrl: lp('/google-forms-alternative/'),
  },
  {
    id: 'free-plan-storage',
    header: 'O upload de arquivos está incluído no plano Free do Formester?',
    body: 'Sim. O plano Free do Formester inclui upload de arquivos com 100 MB de armazenamento. O plano Personal inclui 1 GB e o plano Business inclui 50 GB.',
    body_markdown: null,
    list: [],
    linkText: 'Ver preços',
    linkUrl: lp('/pricing/'),
  },
  {
    id: 2353,
    header: 'Como adiciono um campo de upload de arquivos a um formulário?',
    body: 'No construtor do Formester, abra Adicionar elementos e arraste o campo de upload de arquivos. Defina os tipos de arquivo permitidos e o limite de tamanho e publique: os respondentes podem anexar arquivos ao enviar o formulário.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2354,
    header: 'Que tipos de arquivo as pessoas podem enviar?',
    body: 'Qualquer tipo: PDFs, imagens, documentos, planilhas e mais. Você também pode restringir o campo a tipos específicos para que os respondentes anexem só o que você precisa.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2355,
    header: 'Posso limitar o tamanho do arquivo?',
    body: 'Sim. Defina um tamanho máximo de arquivo no campo para manter os envios sob controle e receber só arquivos que você consegue usar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2352,
    header: 'Os respondentes podem enviar mais de um arquivo?',
    body: 'Sim. Permita vários arquivos no campo para que as pessoas anexem vários de uma vez, o que ajuda em portfólios, conjuntos de fotos e pacotes de documentos.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2356,
    header: 'Para onde vão os arquivos enviados?',
    body: 'Cada arquivo fica armazenado com segurança junto ao seu envio no painel, onde você pode ver e baixar quando quiser, sem vasculhar a caixa de entrada.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2357,
    header: 'Os arquivos enviados são seguros?',
    body: 'Sim. Os arquivos são transmitidos e armazenados com segurança, ligados ao envio certo e visíveis só para você.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1552,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1553,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/formulario-para-envio-de-arquivos/'
const TITLE = 'Formulário para envio de arquivos grátis | Formester'
const DESCRIPTION =
  'Crie um formulário para envio de arquivos. Qualquer tipo de arquivo, limite de tamanho, vários arquivos, armazenamento seguro e download no painel.'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:48.195Z' },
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
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'formulário para envio de arquivos, upload de arquivos em formulário, formulário com upload de arquivos',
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
    mainEntity: c6_faqList.map((faq) => ({
      name: faq.header,
      '@type': 'Question',
      acceptedAnswer: { text: faq.body, '@type': 'Answer' },
    })),
  },
])
</script>
