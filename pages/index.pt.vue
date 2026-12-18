<template>
  <div>
    <HeroV2
      fullHeight
      description="Monte formulários simples ou automatize fluxos de várias etapas para solicitações, aprovações, pagamentos e documentos. Grátis e sem código."
      trustText="Respostas ilimitadas · Suporte humano quando você precisar"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :title="heroTitle"
      :buttons="signupButtons"
      class="page-component-item"
    />

    <FeatureShowcase class="page-component-item" />

    <TrustSeals
      label="Empresas líderes confiam em nós"
      :heading="`Mais de ${USER_COUNT} empresas usam o Formester`"
      description="Equipes usam o Formester para coletar dados, criar documentos e automatizar o trabalho que vem depois."
      showTrustBadges
      compact
      style="background-color: #fbfcfe"
      class="page-component-item"
    />

    <AiFormBuilderMotionSection class="page-component-item" />

    <CardCarousel
      badge="Para todas as equipes"
      heading="Um só criador de formulários. Todos os seus processos."
      description="Veja como o Formester pode ajudar sua empresa a crescer e escalar com eficiência."
      :usecases="usecases"
      class="page-component-item"
    />

    <IntegrationsShowcase title="Conecta com as ferramentas que você já usa." class="page-component-item" />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Comece em um minuto"
      heading="Publique seu próximo formulário antes que o café esfrie."
      description="Formulários e respostas ilimitados em todos os planos, com suporte humano quando você precisar."
      :trustText="`Mais de ${USER_COUNT} empresas · Respostas ilimitadas · Suporte ao vivo`"
      :buttons="signupButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
// Portuguese home page (FMST-2786), translated from pages/index.vue. When the
// English page changes, `node scripts/check-translations.mjs` lists this page.
import CardCarousel from '@/components/v2/CardCarousel.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/v2/FeatureShowcase.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import AiFormBuilderMotionSection from '@/components/v2/AiFormBuilderMotionSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import { USER_COUNT } from '@/constants/userCount.pt'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/pt/'
const TITLE = 'Criar formulário online grátis | Formester'
const DESCRIPTION =
  'Crie formulários online grátis com IA, receba respostas ilimitadas e automatize solicitações, aprovações, pagamentos e PDFs. Sem código e sem cartão de crédito.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const m = useMessages()

const heroTitle = [
  { id: 1, text: 'Crie formulários online para ', highlight: false },
  { id: 2, text: 'cada processo do seu negócio', highlight: true },
]

const signupButtons = [
  { id: 1, link: m.value.links.signup, text: 'Crie um formulário grátis', type: 'Primary', showArrow: true },
]

const usecases = [
  {
    id: 13,
    category: 'RH e gestão de pessoas',
    description:
      'Colete documentos, configure a folha de pagamento e automatize pesquisas de boas-vindas, com suporte a vários departamentos.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#CA8A04"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF9C3',
  },
  {
    id: 15,
    category: 'Marketing',
    description: 'Gere leads, receba inscrições em eventos e faça pesquisas de satisfação de clientes sem complicação.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#D97706"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
  {
    id: 18,
    category: 'Educação',
    description:
      'Crie quizzes, pesquisas e formulários de feedback para alunos e equipes com um editor fácil de arrastar e soltar.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#16A34A"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#DCFCE7',
  },
  {
    id: 14,
    category: 'TI e operações',
    description: 'Agilize os chamados internos, o acompanhamento de bugs e os pedidos de equipamentos.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#7C3AED"><rect x="2" y="3" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="2" y="11" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="5.5" r="1" fill="currentColor"/><circle cx="6" cy="13.5" r="1" fill="currentColor"/></svg>',
    iconBg: '#EDE9FE',
  },
  {
    id: 16,
    category: 'Saúde',
    description:
      'Colete com segurança fichas de cadastro de pacientes, termos de consentimento e pedidos de agendamento.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#0D9488"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#CCFBF1',
  },
  {
    id: 17,
    category: 'Setor imobiliário',
    description: 'Gerencie propostas de locação, a entrada de novos inquilinos e laudos de vistoria em um só lugar.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#B45309"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
]

const testimonialsHeading = [{ id: 1, text: 'O que nossos usuários dizem sobre o Formester', highlight: false }]

// Translated from the English reviews on pages/index.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários programas, e muitos eram difíceis de usar e demorados de aprender. Já o Formester foi superfácil de configurar, e o uso é muito tranquilo! Recomendo muito!',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
  },
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'Gosto muito do Formester. É limpo e direto, e faz bem o que se propõe a fazer.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    comment:
      'O gerador de formulários com IA do Formester mudou a velocidade com que criamos formulários. Com o editor de arrastar e soltar e os modelos gerados por IA, consigo montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações que funcionam sem complicação o tornam muito versátil, e as opções de personalização deixam cada formulário com a cara da nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos.',
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    comment:
      'Estamos no mercado há mais de trinta anos e nunca ficamos satisfeitos com nossos formulários até encontrar o Formester. Agora nossos clientes realmente gostam de preencher e enviar formulários online. Se você procura uma plataforma para criar formulários online... não precisa procurar mais: o Formester é o melhor. Seus clientes vão agradecer!',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    comment:
      'Uso o Formester para criar meus formulários e estou muito impressionado. A plataforma tem muitos recursos… O que realmente os diferencia é o atendimento excepcional (as respostas costumam chegar em até 10 minutos). O preço também é bem razoável… Recomendo muito!',
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    comment:
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é incrível… Recomendo muito para quem procura uma alternativa aos criadores de formulários de sempre.',
  },
]

const faqList = [
  {
    header: 'O que é um criador de formulários online?',
    body: 'É uma ferramenta para criar formulários sem programar. Formester é um criador de formulários online com IA: com ele, você cria formulários, pesquisas, quizzes e fluxos de trabalho, coleta respostas, automatiza tarefas e integra seus formulários com suas ferramentas favoritas.',
  },
  {
    header: 'Como criar um formulário online grátis?',
    body: 'No Formester, você começa grátis e sem cartão de crédito. Descreva o formulário em um prompt simples e a IA gera o formulário completo, ou monte tudo no editor de arrastar e soltar. Depois, ajuste os campos e o design e compartilhe o formulário.',
  },
  {
    header: 'Posso usar o Formester de graça?',
    body: 'Sim. Formester tem um plano gratuito para criar e compartilhar formulários com os recursos essenciais. Você pode fazer upgrade quando quiser para ter automação avançada, integrações e limites de uso maiores.',
  },
  {
    header: 'Qual a diferença entre o Formester e o Google Forms ou o Typeform?',
    body: 'Formester oferece recursos avançados como criação de formulários com IA, lógica condicional, coleta de pagamentos, automação e integrações mais completas, que vão além de ferramentas básicas como Google Forms e Typeform.',
  },
  {
    header: 'Posso criar formulários com IA?',
    body: 'Sim. O criador de formulários com IA do Formester gera formulários completos a partir de prompts simples. Depois, você ajusta os campos, a lógica e o design em um editor fácil de arrastar e soltar.',
  },
  {
    header: 'Posso receber pagamentos pelos formulários?',
    body: 'Sim. Você pode criar formulários de pagamento para cobrar taxas, pedidos e assinaturas com integrações de pagamento seguras. Formester permite receber pagamentos de forma flexível e automatizar o processo.',
  },
  {
    header: 'Posso integrar o Formester com outras ferramentas?',
    body: 'Sim. Formester se integra com ferramentas populares como Google Sheets, Zapier, CRMs, plataformas de e-mail e muitas outras. Assim, você automatiza fluxos de trabalho e gerencia seus dados com eficiência.',
  },
  {
    header: 'É seguro coletar dados com o Formester?',
    body: 'Sim. Formester usa infraestrutura segura e práticas de proteção de dados para manter os envios dos seus formulários protegidos. Você pode gerenciar permissões, acessos e dados com segurança.',
  },
  {
    header: 'Quem pode usar o Formester?',
    body: 'Formester foi feito para empresas, profissionais de marketing, equipes de RH, educadores, startups e criadores de conteúdo que querem criar formulários inteligentes e automatizar a coleta de dados sem programar.',
  },
  {
    header: 'Preciso saber programar para usar o Formester?',
    body: 'Não. Formester é um criador de formulários online sem código, com uma interface intuitiva de arrastar e soltar. Você pode criar formulários, adicionar lógica condicional, automatizar fluxos de trabalho e gerenciar respostas sem nenhum conhecimento técnico.',
  },
  {
    header: 'Posso personalizar o design dos meus formulários?',
    body: 'Sim. Você pode personalizar seus formulários por completo para combinar com a sua marca, usando temas, layouts, cores e configurações de campos. Com o Formester, você cria formulários profissionais alinhados ao seu site e à identidade da sua empresa.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-12-18T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'criar formulário online, criar formulários, formulário online, criador de formulários, formulários online, formulário online grátis',
    },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'pt',
    },
    {
      '@type': 'Organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'USA',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      url: PAGE_URL,
      name: 'Formester',
      image: 'https://formester.com/logo.svg',
      inLanguage: 'pt',
      description:
        'Formester é um criador de formulários online com IA. Ajuda empresas e criadores de conteúdo a montar formulários, pesquisas e fluxos de trabalho com automação, integrações e um editor de arrastar e soltar.',
      offers: {
        '@type': 'Offer',
        url: 'https://formester.com/pt/precos/',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      inLanguage: 'pt',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped>
.page-component-item:nth-child(odd):not(:first-child):not(.cta-dark) {
  background-color: var(--gray-100);
}

.page-component-item:nth-child(even):not(.cta-dark) {
  background-color: var(--white);
}
</style>
