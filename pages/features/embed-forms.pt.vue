<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Incorpore formulários ilimitados, grátis para começar"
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

    <CalloutDiagram
      eyebrow="Como funciona"
      description="Copie o código de incorporação, cole onde você quer o formulário e o Formester o exibe na própria página. Cada resposta vai direto para o seu painel."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Como incorporar"
      description="A incorporação é só um script e uma div, então funciona em qualquer lugar onde você possa colar HTML, e algumas opções deixam o formulário bem integrado à sua página."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Onde ajuda"
      description="Incorporar o formulário mantém as pessoas na página que já estão lendo, então elas preenchem tudo no contexto em vez de sair dali."
      columns="3"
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
      heading="Incorpore seu primeiro formulário em minutos"
      description="Crie um formulário, copie o código de incorporação e cole no seu site. Ele aparece na própria página e cada resposta chega ao seu painel do Formester."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Para incorporar um formulário no site, copie um único código de incorporação e cole na sua página: o formulário aparece dentro dela, sem programar e sem redirecionamentos. Funciona com WordPress, Shopify, Webflow, Framer e qualquer CMS.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes ef-paste{0%,18%{opacity:0;transform:translateY(8px) scale(.96)}34%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes ef-caret{0%,46%{opacity:1}50%,100%{opacity:0}}@keyframes ef-glow{0%,18%{box-shadow:0 0 0 0 rgba(100,52,208,0)}34%{box-shadow:0 0 0 4px rgba(100,52,208,.18)}60%,100%{box-shadow:0 0 0 0 rgba(100,52,208,0)}}.ef-form{animation:ef-paste 5s ease-in-out infinite}.ef-slot{animation:ef-glow 5s ease-in-out infinite}.ef-caret{animation:ef-caret 1s step-end infinite}@media (prefers-reduced-motion:reduce){.ef-form{animation:none;opacity:1;transform:none}.ef-slot{animation:none}.ef-caret{animation:none;opacity:0}}\u003C/style><div style='display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;max-width:620px;margin:0 auto;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.22),0 8px 24px rgba(15,14,26,.12);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:10px 13px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:10px;height:10px;border-radius:50%;background:#ff6058;'></span><span style='width:10px;height:10px;border-radius:50%;background:#ffbd2e;'></span><span style='width:10px;height:10px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:7px;font-size:11px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:15px 15px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;line-height:1.7;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span><span class='ef-caret' style='color:#b9a6ec;'>&#9608;</span></pre></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:13px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:3px;'>Fale conosco</div><div style='font-size:9px;line-height:1.3;color:#697586;margin-bottom:10px;'>yoursite.com / contact</div><div class='ef-form ef-slot' style='border:1px solid #e9e4f5;border-radius:10px;padding:11px;background:#fff;'><div style='font-size:8px;line-height:1;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6434d0;margin-bottom:8px;'>Formulário de contato</div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>E-mail</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>Mensagem</div><div style='height:32px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:9px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Enviar</div></div></div></div></div>"
const c0_title = [
  {
    id: 4731,
    text: 'Incorporar formulário no site: ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4730,
    text: 'cole em qualquer página',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1547,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1546,
    link: 'https://youtu.be/Nv02z49EfT0',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 83,
  text: 'Incorporar formulários',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:13px;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:12px;overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:9px;height:9px;border-radius:50%;background:#ff6058;'></span><span style='width:9px;height:9px;border-radius:50%;background:#ffbd2e;'></span><span style='width:9px;height:9px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:6px;font-size:10px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:12px 13px;font-family:ui-monospace,Menlo,monospace;font-size:10.5px;line-height:1.65;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span></pre></div><div style='display:flex;align-items:center;justify-content:center;gap:7px;color:#6434d0;font-size:11px;line-height:1;font-weight:600;'><span style='width:30px;height:1px;background:#d6ccf2;'></span>aparece assim<span style='width:30px;height:1px;background:#d6ccf2;'></span></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 12px 36px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:12px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>Fale conosco</div><div style='font-size:9.5px;line-height:1.3;color:#697586;margin-bottom:11px;'>yoursite.com / contact</div><div style='border:1px solid #e9e4f5;border-radius:9px;padding:11px;'><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>E-mail</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>Mensagem</div><div style='height:30px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:10px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Enviar</div></div></div></div></div>"
const c2_title = [
  {
    id: 4729,
    text: 'Do código ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4723,
    text: 'ao formulário ativo no seu site',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 73,
    label: '1 · Copie o código',
    body: 'Abra a aba Incorporar e clique em Obter código. Você recebe um pequeno script e uma div, sem chaves de API e sem plugin para instalar.',
  },
  {
    id: 74,
    label: '2 · Cole na sua página',
    body: 'Coloque no HTML da página no ponto em que o formulário deve aparecer, seja no WordPress, Shopify, Webflow, Framer ou em sites feitos à mão.',
  },
  {
    id: 75,
    label: '3 · O formulário aparece na página',
    body: 'O Formester troca a div pelo seu formulário ativo, com o estilo do seu site e ajustado à página com a Altura automática.',
  },
  {
    id: 76,
    label: '4 · As respostas chegam ao Formester',
    body: 'Cada envio chega ao seu painel com notificações, filtro de spam e exportação, sem servidor do seu lado.',
  },
]
const c3_title = [
  {
    id: 4728,
    text: 'Um só código, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4722,
    text: 'do seu jeito de incorporar',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 558,
    tag: 'Na página',
    tagColor: 'violet',
    title: 'Aparece dentro da sua página',
    body: 'O formulário aparece exatamente onde você cola o código, no corpo de uma página ou post, e os visitantes preenchem sem sair do seu site.',
    mockHtml:
      "<div style='border:1px solid #eaecf0;border-radius:9px;overflow:hidden;'><div style='height:7px;background:#eef0f3;'></div><div style='padding:9px;'><div style='height:6px;width:60%;background:#e4e7ec;border-radius:3px;margin-bottom:8px;'></div><div style='border:1px solid #e9e4f5;border-radius:7px;padding:8px;background:#faf8ff;'><div style='height:14px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:6px;'></div><div style='background:#6434d0;height:14px;border-radius:5px;'></div></div><div style='height:6px;width:80%;background:#e4e7ec;border-radius:3px;margin-top:8px;'></div></div></div>",
    icon: null,
  },
  {
    id: 560,
    tag: 'Modo de incorporação',
    tagColor: 'blue',
    title: 'Combina com o seu design',
    body: 'Ative o Modo de incorporação para tirar os elementos da página avulsa e deixar o formulário com cara de site seu, com suas cores, fontes e layout.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;'><span style='font-size:11px;line-height:1;font-weight:600;color:#101828;'>Modo de incorporação</span><span style='margin-left:auto;width:34px;height:18px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span></div>",
    icon: null,
  },
  {
    id: 561,
    tag: 'Altura automática',
    tagColor: 'green',
    title: 'Sem barras de rolagem, sem espaços vazios',
    body: 'A Altura automática ajusta a incorporação ao tamanho do formulário, sem barra de rolagem interna nem espaço sobrando: ela cresce e encolhe com o conteúdo.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:24px;border:1px dashed #b9a6ec;border-radius:6px;'></div><span style='font-size:8px;line-height:1;color:#697586;'>curto</span></div><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M5 12h14M13 6l6 6-6 6'/></svg><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:40px;border:1px solid #6434d0;border-radius:6px;background:#faf8ff;'></div><span style='font-size:8px;line-height:1;color:#6434d0;font-weight:600;'>ajustado</span></div></div>",
    icon: null,
  },
  {
    id: 562,
    tag: 'Qualquer plataforma',
    tagColor: 'amber',
    title: 'Funciona com qualquer CMS',
    body: 'Cole o mesmo código no WordPress, Shopify, Webflow, Framer ou em uma página feita à mão, em qualquer lugar que aceite HTML ou uma tag de script.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>WordPress</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Shopify</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Webflow</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Framer</span></div>",
    icon: null,
  },
  {
    id: 559,
    tag: 'Sem código',
    tagColor: 'violet',
    title: 'Copiar, colar, pronto',
    body: 'Sem configurar API, sem plugin para instalar e sem servidor para manter. Se você sabe colar uma linha de HTML, sabe incorporar um formulário do Formester.',
    mockHtml:
      "<div style='font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.5;color:#475467;'><span style='color:#98a2b3;'>&lt;div</span> <span style='color:#6434d0;font-weight:600;'>data-formester</span>=<span style='color:#027a48;'>\"contact\"</span><span style='color:#98a2b3;'>&gt;&lt;/div&gt;</span></div>",
    icon: null,
  },
  {
    id: 563,
    tag: 'Responsivo',
    tagColor: 'rose',
    title: 'Fica bom em qualquer tela',
    body: 'Os formulários incorporados são totalmente responsivos e se adaptam sozinhos ao celular, ao tablet e ao computador, sem pontos de quebra extras para cuidar.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='width:40px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:22px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:14px;height:24px;border:1px solid #6434d0;border-radius:4px;background:#faf8ff;'></div></div>",
    link: '/responsive-form-builder/',
    linkText: 'Saiba mais sobre formulários responsivos',
    icon: null,
  },
]
const c4_title = [
  {
    id: 4726,
    text: 'Coloque o formulário ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4725,
    text: 'onde os visitantes já estão',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 564,
    tag: 'Páginas de destino',
    tagColor: 'violet',
    title: 'Captação de leads no contexto',
    body: 'Incorpore um formulário de leads logo abaixo da sua oferta para o visitante se cadastrar sem redirecionamento: menos cliques, menos desistência.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 568,
    tag: 'Páginas de contato',
    tagColor: 'blue',
    title: 'Formulários de contato que ficam na página',
    body: 'Coloque um formulário de contato na sua página de contato para as pessoas falarem com você ali mesmo, com as mensagens chegando direto ao Formester.',
    link: '/blog/how-to-create-a-contact-form/',
    linkText: 'Como criar um formulário de contato (em inglês)',
    mockHtml: null,
    icon: null,
  },
  {
    id: 566,
    tag: 'Ajuda e feedback',
    tagColor: 'green',
    title: 'Feedback dentro do produto',
    body: 'Incorpore um formulário curto de feedback ou suporte nas páginas do produto e de ajuda para coletar opiniões no momento em que alguém tem algo a dizer.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 565,
    tag: 'Newsletter',
    tagColor: 'amber',
    title: 'Cadastros em todas as páginas',
    body: 'Coloque um cadastro de newsletter na página inicial, no rodapé do blog ou na barra lateral para aumentar sua lista onde os leitores estão.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 569,
    tag: 'Eventos',
    tagColor: 'rose',
    title: 'Inscrições na página do evento',
    body: 'Incorpore um formulário de inscrição na própria página do evento para os visitantes se inscreverem onde leem os detalhes.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 567,
    tag: 'Carreiras',
    tagColor: 'violet',
    title: 'Candidaturas na página de vagas',
    body: 'Adicione um formulário de candidatura à sua página de carreiras para os candidatos enviarem dados e arquivos sem sair da vaga.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4724,
    text: 'Equipes incorporam formulários do Formester em seus sites',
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
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas à minha base de contatos. Testei vários tipos de software e muitos eram difíceis de usar e demorados de aprender. Mas o Formester foi superfácil de configurar e a usabilidade é perfeita! Recomendo muito!',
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
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O construtor de arrastar e soltar junto com os modelos gerados por IA permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito deixam tudo muito versátil, e as opções de personalização permitem que cada formulário combine perfeitamente com a nossa marca. O suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo de verdade a quem procura uma alternativa aos criadores de formulários de sempre.',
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
const c6_title = [
  {
    id: 4727,
    text: 'Perguntas frequentes sobre incorporar formulários',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2342,
    header: 'O que é um formulário incorporado?',
    body: 'Um formulário incorporado é um formulário colocado diretamente em uma das suas páginas usando um pequeno trecho de HTML ou script. Os visitantes preenchem na própria página, sem serem redirecionados para uma página separada do Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2343,
    header: 'Como incorporar um formulário no meu site?',
    body: 'Crie seu formulário no Formester, abra a aba Incorporar, clique em Obter código para copiar o trecho e cole no HTML da página onde você quer que o formulário apareça. Publique a página e o formulário está no ar: as respostas vão direto para o seu painel do Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2340,
    header: 'Como incorporar um formulário de contato?',
    body: 'Crie um formulário de contato, gere o código de incorporação e cole na sua página de contato. Os visitantes enviam a mensagem sem sair do seu site, e cada envio chega ao Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2341,
    header: 'Posso personalizar o design do formulário incorporado?',
    body: 'Sim. Deixe o formulário com as cores, fontes e layout do seu site e use o Modo de incorporação e a Altura automática para ele se integrar à página em vez de ficar numa caixa fixa.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2345,
    header: 'Os formulários incorporados funcionam no WordPress, na Shopify ou em outras plataformas?',
    body: 'Sim. O mesmo código funciona no WordPress, Shopify, Webflow, Framer ou em qualquer site ou CMS que permita colar HTML ou uma tag de script, sem precisar de plugin.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2344,
    header: 'Os formulários incorporados funcionam bem no celular?',
    body: 'Sim. Os formulários incorporados são totalmente responsivos e se ajustam sozinhos ao celular, ao tablet e ao computador, e a Altura automática evita espaços vazios e barras de rolagem na página.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1544,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1545,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Incorporar formulário no site: copie e cole | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/pt/incorporar-formulario-no-site/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:44.405Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Incorporar formulário no site sem programar: copie o código e cole na página. Funciona com WordPress, Shopify, Webflow, Framer e qualquer CMS.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Incorporar formulário no site: copie e cole | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/pt/incorporar-formulario-no-site/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Incorporar formulário no site: copie e cole | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Incorporar formulário no site sem programar: copie o código e cole na página. Funciona com WordPress, Shopify, Webflow, Framer e qualquer CMS.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Incorporar formulário no site: copie e cole | Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/pt/incorporar-formulario-no-site/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Incorporar formulário no site: copie e cole | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Incorporar formulário no site sem programar: copie o código e cole na página. Funciona com WordPress, Shopify, Webflow, Framer e qualquer CMS.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Incorporar formulário no site: copie e cole | Formester',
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
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'incorporar formulário no site',
        'incorporar formulário',
        'formulário de contato para site',
        'código de incorporação de formulário',
      ],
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
        name: 'O que é um formulário incorporado?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Um formulário incorporado é um formulário colocado diretamente em uma das suas páginas usando um pequeno trecho de HTML ou script. Os visitantes preenchem na própria página, sem serem redirecionados para uma página separada do Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Como incorporar um formulário no meu site?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Crie seu formulário no Formester, abra a aba Incorporar, clique em Obter código para copiar o trecho e cole no HTML da página onde você quer que o formulário apareça. Publique a página e o formulário está no ar: as respostas vão direto para o seu painel do Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Como incorporar um formulário de contato?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Crie um formulário de contato, gere o código de incorporação e cole na sua página de contato. Os visitantes enviam a mensagem sem sair do seu site, e cada envio chega ao Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso personalizar o design do formulário incorporado?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Deixe o formulário com as cores, fontes e layout do seu site e use o Modo de incorporação e a Altura automática para ele se integrar à página em vez de ficar numa caixa fixa.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Os formulários incorporados funcionam no WordPress, na Shopify ou em outras plataformas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. O mesmo código funciona no WordPress, Shopify, Webflow, Framer ou em qualquer site ou CMS que permita colar HTML ou uma tag de script, sem precisar de plugin.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Os formulários incorporados funcionam bem no celular?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Os formulários incorporados são totalmente responsivos e se ajustam sozinhos ao celular, ao tablet e ao computador, e a Altura automática evita espaços vazios e barras de rolagem na página.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
