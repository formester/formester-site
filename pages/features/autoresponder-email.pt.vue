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
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por que importa"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Configure seu e-mail de confirmação em três passos"
      description="Adicione uma resposta automática, escreva o e-mail com a recuperação de campos com @ e conecte seu e-mail. A partir daí, o Formester envia a mensagem a cada envio, sozinho."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Onde as equipes usam"
      description="Sempre que um formulário encerra uma conversa, uma resposta automática a mantém viva: confirma, tranquiliza e mostra às pessoas o próximo passo."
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
      badge="Comece grátis"
      heading="Responda a cada pessoa que preencher o formulário, automaticamente"
      description="Adicione uma resposta automática, escreva o e-mail uma vez com a recuperação de campos com @ e deixe o Formester enviar uma resposta personalizada a cada envio."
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
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Escreva uma vez o e-mail de confirmação do formulário (ou de agradecimento) e o Formester o envia a cada pessoa no instante do envio. Inclua as respostas dela com a recuperação de campos com @, anexe uma cópia do envio e responda do seu próprio endereço, de forma automática, sempre.'
const c0_mockupHtml =
  "\u003Cstyle>.ar-btn{position:relative;overflow:hidden;}.ar-press{animation:arPress 6s ease-in-out infinite;}@keyframes arPress{0%,6%{transform:scale(1);}10%{transform:scale(.96);}14%,100%{transform:scale(1);}}.ar-sent{opacity:0;animation:arSent 6s ease-in-out infinite;}@keyframes arSent{0%,12%{opacity:0;}18%,100%{opacity:1;}}.ar-mail{opacity:0;transform:translateY(14px);animation:arMail 6s ease-in-out infinite;}@keyframes arMail{0%,16%{opacity:0;transform:translateY(14px);}26%,100%{opacity:1;transform:translateY(0);}}.ar-check{transform:scale(.4);opacity:0;animation:arCheck 6s ease-in-out infinite;}@keyframes arCheck{0%,28%{transform:scale(.4);opacity:0;}36%{transform:scale(1.15);opacity:1;}42%,100%{transform:scale(1);opacity:1;}}@media (prefers-reduced-motion:reduce){.ar-press,.ar-sent,.ar-mail,.ar-check{animation:none !important;opacity:1 !important;transform:none !important;}}\u003C/style><div style='max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:14px;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:11px 15px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:8px;font-size:11px;line-height:1;color:#697586;'>formester.com/f/contact</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Nome</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Reyes</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>E-mail</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>jordan@brightlabs.co</div></div><button class='ar-btn ar-press' style='margin-top:2px;width:100%;border:0;border-radius:9px;background:#6434d0;color:#fff;font-size:12.5px;font-weight:700;line-height:1;padding:11px 0;cursor:default;'>Enviar</button><div class='ar-sent' style='display:flex;align-items:center;justify-content:center;gap:6px;font-size:10.5px;font-weight:600;line-height:1;color:#027a48;'><span style='width:14px;height:14px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span>Enviado · e-mail de confirmação a caminho</div></div></div><div style='display:flex;justify-content:center;color:#b9a6ec;'><svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M12 5v14M5 12l7 7 7-7'/></svg></div><div class='ar-mail' style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);padding:14px 16px;text-align:left;'><div style='display:flex;align-items:center;gap:10px;'><span style='width:34px;height:34px;border-radius:9px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><div style='font-size:12.5px;font-weight:700;line-height:1.2;color:#101828;'>Obrigado pelo seu envio</div><div style='font-size:10.5px;line-height:1.2;color:#697586;'>Bright Labs &lt;hello@brightlabs.co&gt;</div></div><span class='ar-check' style='margin-left:auto;width:24px;height:24px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='margin-top:11px;font-size:11.5px;line-height:1.55;color:#475467;'>Oi, <span style='font-weight:700;color:#101828;'>Jordan</span>! Recebemos sua mensagem e alguém da equipe vai entrar em contato em breve. Uma cópia do seu envio está anexada para o seu registro.</div></div></div>"
const c0_title = [
  {
    id: 4602,
    text: 'Todo envio recebe ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4601,
    text: 'um e-mail de confirmação na hora',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1492,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1493,
    link: 'https://youtu.be/gllVMDqryog',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 69,
  text: 'E-mail de confirmação',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'O momento do envio é aquele em que a pessoa mais se importa. Uma resposta automática confirma que você recebeu, alinha as expectativas e faz cada formulário parecer uma conversa de verdade.'
const c2_title = [
  {
    id: 4595,
    text: 'Uma resposta que chega ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4598,
    text: 'antes de a pessoa fechar a aba',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 458,
    tag: 'Confirmação imediata',
    tagColor: 'violet',
    title: 'A pessoa sabe que o envio funcionou',
    body: 'Chega de dúvida se o formulário funcionou. O e-mail cai na caixa de entrada no mesmo segundo do envio, e a pessoa confia que a mensagem, o pedido ou a reserva chegou até você.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:11.5px;font-weight:600;line-height:1.2;color:#101828;'>Recebemos seu envio</div><span style='margin-left:auto;font-size:9px;font-weight:700;line-height:1;color:#697586;'>agora</span></div>",
    icon: null,
  },
  {
    id: 461,
    tag: 'Alinhe expectativas',
    tagColor: 'blue',
    title: 'Responda antes que perguntem',
    body: 'Conte o que acontece depois: quando você vai responder, onde achar os dados e o que fazer enquanto isso. Menos e-mails perguntando “vocês receberam?” e uma caixa de entrada mais tranquila para a sua equipe.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Respondemos em até 24 horas</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Sua cópia está anexada</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Precisa de ajuda? É só responder aqui</div></div>",
    icon: null,
  },
  {
    id: 462,
    tag: 'Com a sua marca',
    tagColor: 'green',
    title: 'Parece que veio de você',
    body: 'Envie do seu próprio endereço do Gmail, do Outlook ou de um servidor SMTP, com as suas palavras e o seu nome. A resposta soa pessoal e profissional, não como uma mensagem automática qualquer.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:7px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;line-height:1;flex-shrink:0;'>BL</span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><span style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Bright Labs</span><span style='font-size:10px;line-height:1.2;color:#697586;'>hello@brightlabs.co</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 114,
    title: 'Adicione uma resposta automática',
    description:
      'Com o formulário publicado, abra Automatizar → Resposta automática → Adicionar resposta automática. É ali que ficam todos os e-mails desse formulário.',
    rawHtml:
      "<div style='display:flex;flex-wrap:wrap;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;line-height:1.1;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><span style='font-size:12px;color:#697586;'>Automatizar</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:12px;color:#697586;'>Resposta automática</span><span style='margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#fff;background:#6434d0;border-radius:6px;padding:5px 9px;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3'><path d='M12 5v14M5 12h14'/></svg>Adicionar</span></div>",
    image: null,
  },
  {
    id: 113,
    title: 'Escreva o e-mail com a recuperação de campos com @',
    description:
      'Escreva o assunto e o texto e digite @ para inserir qualquer resposta enviada: @Nome, @E-mail, o que estiver no formulário. Anexe uma cópia do envio, se quiser, e deixe a IA escrever uma primeira versão para você.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.3;color:#101828;background:#fff;'>Assunto: Obrigado, <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Nome</span>!</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.45;color:#475467;background:#fff;'>Oi, <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Nome</span>! Recebemos sua mensagem em <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@E-mail</span> e responderemos em breve.</div></div>",
    image: null,
  },
  {
    id: 115,
    title: 'Conecte seu e-mail e ative',
    description:
      'Conecte o Gmail, o Outlook ou o seu próprio SMTP por OAuth e salve. A partir daí, cada envio dispara o seu e-mail automaticamente. Se precisar, adicione um atraso ou regras condicionais.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Gmail conectado</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;line-height:1;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>OAuth</span></div><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Resposta automática ativa</span><span style='margin-left:auto;width:34px;height:19px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4596,
    text: 'Uma resposta automática, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4597,
    text: 'todo tipo de formulário',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 457,
    tag: 'Inscrições',
    tagColor: 'violet',
    title: 'Inscrições em eventos',
    body: 'Envie e-mails de confirmação com os detalhes do evento, ingressos ou um convite de calendário assim que a pessoa se inscreve, para que os participantes tenham tudo em mãos.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Inscrição confirmada</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>Ingresso #A24</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Sex, 14 jun · 18h · detalhes no e-mail</div></div>",
    icon: null,
  },
  {
    id: 456,
    tag: 'Iscas digitais',
    tagColor: 'blue',
    title: 'Conteúdo com cadastro e nutrição',
    body: 'Entregue o guia, a tabela de preços ou o estudo de caso automaticamente e depois acompanhe com os próximos passos, transformando um lead novo em conversa sem esforço.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 3v12M8 11l4 4 4-4'/><path d='M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2'/></svg></span><div style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Seu guia está anexado</div></div>",
    icon: null,
  },
  {
    id: 460,
    tag: 'Suporte',
    tagColor: 'green',
    title: 'Pedidos de ajuda e contato',
    body: 'Responda automaticamente com o número do chamado, o prazo de resposta e um link para materiais úteis, para que as pessoas se sintam ouvidas no instante em que entram em contato.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Chamado aberto</span><span style='margin-left:auto;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;line-height:1;'>#4821</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Tempo médio de resposta: menos de 4 horas</div></div>",
    icon: null,
  },
  {
    id: 459,
    tag: 'Reservas',
    tagColor: 'amber',
    title: 'Pedidos e agendamentos',
    body: 'Confirme uma compra ou um horário reservado com o resumo do pedido ou os detalhes do agendamento, mais uma cópia do envio para o registro da pessoa.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'Envie um PDF de cada envio (em inglês)',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Reserva confirmada</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>10h30</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Resumo e recibo anexados</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4599,
    text: 'Equipes mantêm as pessoas informadas com o Formester',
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
      'Estou migrando meus formulários do Paperform, que uso há mais de 4 anos. Estou adorando o software até agora! Já substituí os formulários incorporados e pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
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
      'O Formester é muito fácil de usar e uma alternativa excelente ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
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
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e muitos eram difíceis de usar e demorados de aprender. Mas o Formester foi muito fácil de configurar e a usabilidade é perfeita! Recomendo muito!',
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
    comment: 'Eu gosto muito do Formester. É limpo e direto, e faz bem o que se propõe a fazer.',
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
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O construtor de arrastar e soltar, junto com os modelos gerados por IA, me permite montar uma pesquisa ou enquete em minutos, não em horas. A lógica condicional, o upload de arquivos e as integrações tornam a ferramenta muito versátil, e as opções de personalização deixam cada formulário com a nossa identidade visual. O suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos.',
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
      'Uso o Formester para criar meus formulários e estou muito impressionado. A plataforma tem muitos recursos… O que realmente os diferencia é o atendimento excepcional (respostas em geral em até 10 minutos). O preço também é muito razoável… Recomendo muito!\n',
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
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo de verdade para quem busca uma alternativa aos criadores de formulários de sempre.',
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
    id: 4600,
    text: 'Perguntas frequentes sobre e-mail de confirmação de formulário',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2244,
    header: 'O que é um e-mail de confirmação de formulário?',
    body: 'É um e-mail que o Formester envia automaticamente a quem acabou de preencher o seu formulário: uma confirmação, um agradecimento ou um acompanhamento. Você escreve uma vez e cada pessoa recebe a resposta assim que clica em enviar, sem trabalho manual.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2245,
    header: 'Como configuro o e-mail de confirmação no meu formulário?',
    body: 'Publique o formulário e abra Automatizar → Resposta automática → Adicionar resposta automática. Escreva o assunto e o texto, escolha o campo que guarda o e-mail da pessoa, conecte sua conta de envio e salve. A partir daí, o e-mail sai sozinho a cada envio.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2246,
    header: 'Posso incluir as respostas da própria pessoa no e-mail?',
    body: 'Sim. Use a recuperação de campos com @ para inserir qualquer resposta enviada direto no assunto ou no texto: digite @ e escolha o campo, como @Nome ou @E-mail. Cada e-mail é personalizado com os dados de quem respondeu, e você também pode anexar uma cópia completa do envio.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2247,
    header: 'Para qual e-mail a resposta automática é enviada?',
    body: 'Você escolhe. Aponte a resposta automática para o campo de e-mail do formulário, e o Formester envia a mensagem para o endereço que a pessoa digitou. Sem lista de contatos e sem busca manual.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2250,
    header: 'Posso enviar o e-mail do meu próprio domínio?',
    body: 'Sim. Conecte o Gmail, o Outlook ou o seu próprio servidor SMTP por OAuth, e os e-mails saem do endereço da sua marca. Você também pode escolher entre e-mails em HTML e em texto simples para um visual profissional e bem cuidado.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2248,
    header: 'Posso atrasar o e-mail ou enviá-lo só em certas condições?',
    body: 'Sim. Adicione um atraso de alguns minutos a vários dias para o e-mail chegar na hora certa e use regras condicionais para enviar ou alterar a mensagem conforme o que a pessoa respondeu.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2249,
    header: 'A resposta automática é gratuita?',
    body: 'Sim. Crie um formulário, configure uma resposta automática e comece a enviar e-mails automáticos de graça, sem código e sem ferramentas extras.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1490,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1491,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

const PAGE_URL = 'https://formester.com/pt/email-de-confirmacao-formulario/'
const META_TITLE = 'E-mail de confirmação de formulário automático | Formester'
const META_DESCRIPTION =
  'E-mail de confirmação de formulário: envie uma resposta automática no instante do envio. Escreva uma vez, inclua as respostas da pessoa com @ e comece grátis.'

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: META_TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logotipo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logotipo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['e-mail de confirmação formulário', 'resposta automática de formulário'],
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
        name: 'O que é um e-mail de confirmação de formulário?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'É um e-mail que o Formester envia automaticamente a quem acabou de preencher o seu formulário: uma confirmação, um agradecimento ou um acompanhamento. Você escreve uma vez e cada pessoa recebe a resposta assim que clica em enviar, sem trabalho manual.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Como configuro o e-mail de confirmação no meu formulário?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Publique o formulário e abra Automatizar → Resposta automática → Adicionar resposta automática. Escreva o assunto e o texto, escolha o campo que guarda o e-mail da pessoa, conecte sua conta de envio e salve. A partir daí, o e-mail sai sozinho a cada envio.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso incluir as respostas da própria pessoa no e-mail?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Use a recuperação de campos com @ para inserir qualquer resposta enviada direto no assunto ou no texto: digite @ e escolha o campo, como @Nome ou @E-mail. Cada e-mail é personalizado com os dados de quem respondeu, e você também pode anexar uma cópia completa do envio.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Para qual e-mail a resposta automática é enviada?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Você escolhe. Aponte a resposta automática para o campo de e-mail do formulário, e o Formester envia a mensagem para o endereço que a pessoa digitou. Sem lista de contatos e sem busca manual.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso enviar o e-mail do meu próprio domínio?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Conecte o Gmail, o Outlook ou o seu próprio servidor SMTP por OAuth, e os e-mails saem do endereço da sua marca. Você também pode escolher entre e-mails em HTML e em texto simples para um visual profissional e bem cuidado.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso atrasar o e-mail ou enviá-lo só em certas condições?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Adicione um atraso de alguns minutos a vários dias para o e-mail chegar na hora certa e use regras condicionais para enviar ou alterar a mensagem conforme o que a pessoa respondeu.',
          '@type': 'Answer',
        },
      },
      {
        name: 'A resposta automática é gratuita?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Crie um formulário, configure uma resposta automática e comece a enviar e-mails automáticos de graça, sem código e sem ferramentas extras.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
