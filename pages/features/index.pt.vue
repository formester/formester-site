<template>
  <div class="features-page">
    <featureHero />
    <featureContainer v-for="feature in features1" :key="feature.heading" :feature="feature" />
    <Testimonials :testimonials="randomTestimonials" />
    <featureContainer v-for="feature in features2" :key="feature.heading" :feature="feature" />
    <ThreeStepsCreateForm />
    <TemplateSection />
    <CallToActionSection />
  </div>
</template>

<script setup>
import featureHero from '@/components/features/featureHero.vue'
import featureContainer from '@/components/features/featureContainer.vue'
import { allTestimonials } from '@/constants/testimonials'
import Testimonials from '@/components/Testimonial.vue'
import TemplateSection from '@/components/TemplateSection.vue'
import getSiteMeta from '@/utils/getSiteMeta'

const PAGE_URL = 'https://formester.com/pt/recursos/'
const TITLE = 'Recursos de formulários online | Formester'
const DESCRIPTION =
  'Conheça os recursos de formulários do Formester: lógica condicional, assinatura eletrônica, proteção contra spam, análises e mais. Crie o seu grátis.'

const features1 = [
  {
    heading: 'Back-end para formulários HTML',
    description:
      'Fazer seus formulários HTML funcionarem nunca foi tão simples. Aponte o formulário para o nosso endpoint e comece a receber envios em poucos minutos. Para quem domina o código, o controle sobre a aparência do formulário é total.',
    img: 'html-form',
    contents: [
      {
        title: 'Controle total',
        description:
          'Sem medo de o formulário destoar do seu site. Com o Formester, tudo fica sob seu controle: estilize o formulário e deixe-o do jeito que você quiser. Sem incorporação e sem JavaScript.',
        img: 'control',
      },
      {
        title: 'Notificação em tempo real',
        description:
          'Receba uma notificação em tempo real a cada envio e fique por dentro do seu negócio. Você pode configurar o Formester para avisar no Slack, no Gmail ou onde preferir.',
        img: 'notification',
      },
      {
        title: 'Incorporação fácil',
        description:
          'Se você quer um formulário que funcione de cara, o Formester é para você. Copie o nosso snippet e comece. Leva menos de 5 minutos para ter um formulário funcionando no seu site.',
        img: 'embedding',
      },
    ],
    link: 'html-form-backend',
  },
  {
    heading: 'Resposta automática',
    description:
      'Envie respostas personalizadas aos seus clientes automaticamente a cada envio do formulário. Os e-mails são fáceis de criar com o nosso editor de e-mail intuitivo. Você também pode configurá-los para sair da sua conta de e-mail pessoal.',
    img: 'auto-responder',
    contents: [
      {
        title: 'Marca própria',
        description:
          'Deixe seus e-mails com cara de mensagem pessoal usando o endereço de e-mail da sua empresa. Você também pode escolher entre e-mails em HTML e em texto simples.',
        img: 'label',
      },
      {
        title: 'Resposta personalizada',
        description:
          'As notificações podem incluir campos do envio. Faça seus usuários se sentirem únicos, com mensagens que parecem vir de uma pessoa de verdade e não de um robô.',
        img: 'response',
      },
      {
        title: 'Acompanhamento em tempo real',
        description:
          'Veja como as pessoas interagem com a sua resposta automática. Analise métricas úteis, como taxa de abertura e cliques em links, para entender o comportamento dos usuários. Use esses dados para ajustar a sua comunicação.',
        img: 'tracking',
      },
    ],
    link: 'autoresponder-email',
    bgPink: true,
  },
  {
    heading: 'Proteção contra spam',
    description:
      'Formulários web são um alvo fácil para spam. Use o nosso reCAPTCHA de um clique para conter o spam e manter a sua lista limpa, ou configure o seu próprio Google reCAPTCHA para ter mais controle.',
    img: 'spam-protection',
    contents: [
      {
        title: 'reCAPTCHA de um clique',
        description:
          'Com o nosso reCAPTCHA de um clique, você bloqueia o spam em poucos minutos. O usuário vai para uma página limpa no Formester, onde é verificado como pessoa.',
        img: 'one-click-recaptcha',
      },
      {
        title: 'reCAPTCHA personalizado',
        description:
          'Mantenha o usuário na mesma página e aumente a chance de conversão. Sempre acreditamos em manter as coisas simples, mas com controle suficiente para quem precisa.',
        img: 'custom-recaptcha',
      },
      {
        title: 'Filtros inteligentes',
        description:
          'Nossa base de dados fica mais inteligente a cada dia. Usamos aprendizado de máquina para prever envios de spam, e cada formulário seu melhora a nossa previsão.',
        img: 'filter',
      },
    ],
    link: 'spam-protection',
  },
]

const features2 = [
  {
    heading: 'Análises poderosas',
    description:
      'Entenda como os usuários interagem com o seu formulário. Descubra como melhorar o engajamento e aumentar a conversão. Identifique tendências para ver onde as pessoas desistem e o que funciona para você.',
    img: 'powerful-analytics',
    contents: [
      {
        title: 'Conheça seus clientes',
        description:
          'Os dados podem ser filtrados por origem do tráfego, dispositivo, local, navegador, sistema operacional e outros fatores importantes. Com a sua conta de análise, você acompanha o comportamento e as estatísticas dos usuários ao longo do tempo.',
        img: 'knowing-your-customers',
      },
      {
        title: 'Acompanhe o tráfego analisando-o',
        description:
          'No painel de tráfego, você vê em detalhes de onde vêm os seus visitantes, quais plataformas de tecnologia usam e com quais dispositivos interagem com o seu formulário.',
        img: 'analyzing-traffic',
      },
      {
        title: 'Insights que fazem diferença',
        description:
          'A taxa de conversão é fundamental. Quando ela é baixa, há muitas visualizações e pouca interação. Isso indica que as perguntas estão longas demais ou que há espaço para melhorar.',
        img: 'insight',
      },
    ],
    link: 'form-analytics',
  },
  {
    heading: 'Lógica condicional',
    description:
      'Mostre ou oculte perguntas e pule páginas inteiras com base nas respostas anteriores, para que cada pessoa veja só o que se aplica a ela. Defina as regras em poucos cliques, sem código.',
    img: 'conditional-logic',
    contents: [
      {
        title: 'Pular para outras páginas',
        description:
          'Para coletar os dados mais precisos na sua pesquisa, você pode fazer perguntas que não se aplicam a todos os usuários, deixando que eles pulem as páginas irrelevantes.',
        img: 'skip-to-other-pages',
      },
      {
        title: 'Pular para perguntas de acompanhamento',
        description:
          'Para obter os melhores resultados, deixe os respondentes pularem as perguntas irrelevantes da sua pesquisa.',
        img: 'skip-to-follow-up-questions',
      },
      {
        title: 'Lógica de salto',
        description:
          'Mostre apenas as perguntas que os respondentes realmente precisam responder. Basta definir as condições e escolher na lista os campos a ocultar.',
        img: 'skip-logic',
      },
    ],
    link: 'conditional-logic',
    bgPink: true,
  },
  {
    heading: 'Assinatura digital',
    description:
      'Adicione assinatura eletrônica ao seu formulário online com facilidade usando o Formester. A assinatura eletrônica se tornou cada vez mais popular nos últimos anos por ser uma forma prática e eficiente de assinar documentos. Na maioria dos casos, a assinatura manuscrita tradicional pode ser substituída pela assinatura eletrônica.',
    img: 'digital-signature',
    contents: [
      {
        title: 'Rapidez e eficiência',
        description:
          'Conseguir uma assinatura mais rápido é uma das maiores vantagens. Assinar este formulário eletronicamente leva apenas alguns minutos.',
        img: 'speed-efficiency',
      },
      {
        title: 'Documentos profissionais',
        description:
          'Crie documentos com aparência profissional, com a marca e o logotipo da sua empresa. Com o recurso de domínio personalizado, você personaliza ainda mais.',
        img: 'professional-document',
      },
      {
        title: 'Compartilhamento fácil',
        description:
          'Com um clique, envie documentos para um ou cem usuários em menos de um minuto. Eles recebem o documento na caixa de entrada, com um link para assinar e concluir.',
        img: 'easy-sharing',
      },
    ],
    link: 'electronic-signature',
  },
]

// Get random testimonials
let randomTestimonials = await allTestimonials
const randIndex = Math.floor(Math.random() * (randomTestimonials.length - 2))
randomTestimonials = randomTestimonials.slice(randIndex, randIndex + 2)

// Meta data
const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Logotipo do Formester',
  }
  return getSiteMeta(metaData)
})

// SEO
useLocalizedHead()

useHead({
  title: TITLE,
  meta: [...meta.value],
  link: [
    {
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
})

// JSON-LD
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': 'https://acornglobus.com',
    name: 'Formester',
    description:
      'Cadastre-se agora no melhor criador de formulários sem código! Crie formulários HTML incríveis com o criador de formulários HTML online e fácil de usar do Formester. Comece hoje mesmo!',
    logo: 'https://formester.com/logo.png',
    url: 'https://formester.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delaware',
      addressCountry: 'United States',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://acornglobus.com',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://formester.com/pt/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Recursos',
        item: 'https://formester.com/pt/recursos/',
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/features.css"></style>
