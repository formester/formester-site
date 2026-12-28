<template>
  <div class="if-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Criar meu formulário"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Modelos"
      description="Escolha o mais próximo do seu trabalho e mude as perguntas, as cores e o logo. Todos os modelos são grátis. Os modelos estão em inglês."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Veja todos os
      <NuxtLink :to="lp('/templates/categories/intake-forms/')">modelos de ficha de cadastro (em inglês)</NuxtLink>.
      Você coleta dados de pacientes? Também oferecemos
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')"
        >formulários em conformidade com a HIPAA (em inglês)</NuxtLink
      >
      com um BAA assinado.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Exemplo" :title="sampleTitle" :description="sampleDescription" />
        <div class="if-sample__grid">
          <div class="if-sample__form">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/fc78cc6d3e815b12_sample-client-intake-form.webp"
              alt="Exemplo de ficha de cadastro de cliente feita no Formester e preenchida para uma padaria, com empresa, serviço, objetivo do projeto, faixa de orçamento, data de início, upload de arquivos e assinatura"
              width="900"
              height="2331"
              loading="lazy"
            />
          </div>
          <ul class="if-sample__list">
            <li v-for="item in sampleQuestions" :key="item.question" class="if-sample__item">
              <h3 class="if-sample__question">{{ item.question }}</h3>
              <p class="if-sample__why">{{ item.why }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como criar uma ficha de cadastro online"
      description="Descreva seu formulário no gerador de formulários com IA do Formester, use um modelo ou comece com um formulário em branco. Você pode mudar cada pergunta antes que um cliente a veja."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="pdf-to-online-form" class="if-pdf page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Do papel para a internet" :title="pdfTitle" :description="pdfDescription" />
        <div class="if-pdf__grid">
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/36a6a3a22d85204c_paper-intake-form.webp"
              alt="Uma ficha de cadastro em papel de um estúdio de design de interiores, com um espaço vazio para cada resposta"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>O PDF que enviamos</figcaption>
          </figure>
          <LucideIcon name="arrow-right" :size="28" class="if-pdf__arrow" />
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/c5f8a7e3e22f71f2_online-intake-form-from-pdf.webp"
              alt="A mesma ficha online no Formester, com campos para nome, sobrenome, e-mail e telefone"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>O formulário online que o Formester criou a partir dele</figcaption>
          </figure>
        </div>
        <div class="if-pdf__action">
          <FButton variant="secondary" size="lg" @click="hero.fillPrompt(PDF_PROMPT)">Teste com o seu PDF</FButton>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="answers"
      eyebrow="Depois do preenchimento"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Comparação"
      colThem="Google Forms"
      colThem2="PDF por e-mail"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Está vendo outras ferramentas também? Leia nossa lista dos
      <NuxtLink :to="lp('/blog/best-client-intake-form-software/')"
        >melhores softwares de ficha de cadastro de clientes (em inglês)</NuxtLink
      >.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Comece grátis"
      heading="Tenha os dados antes da primeira conversa"
      description="Crie sua ficha de cadastro grátis, envie um link e guarde as respostas de todos os clientes em um só lugar."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/ficha-de-cadastro/'
const META_TITLE = 'Ficha de cadastro de clientes online e grátis | Formester'
const META_DESCRIPTION =
  'Descreva sua ficha de cadastro ou envie um PDF. A IA cria o formulário, você ajusta e compartilha o link. Comece grátis.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const PDF_PROMPT = 'Transforme meu PDF em um formulário online. Mantenha as mesmas perguntas.'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Crie sua ', highlight: false, color: '#000000', bold: false },
  { text: 'ficha de cadastro', highlight: true, color: '#000000', bold: false },
  { text: ' online grátis', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Diga o que você precisa saber sobre um novo cliente, projeto ou fornecedor, e a IA cria a ficha de cadastro. Você também pode enviar o PDF que usa hoje.'
const heroPlaceholder =
  'Descreva sua ficha. Exemplo: uma ficha de cadastro de clientes para um estúdio de design, com perguntas sobre serviços, orçamento e data de início.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Novo cliente',
    text: 'Crie uma ficha de cadastro de clientes para um estúdio de design. Peça nome, e-mail, empresa, o serviço de que precisa, objetivos do projeto, faixa de orçamento, data de início, um upload de arquivos para o logo ou o briefing e uma assinatura.',
  },
  {
    id: 2,
    label: 'Pedido de projeto',
    text: 'Crie um formulário de solicitação de projeto para pedidos de outras equipes. Peça o nome e o e-mail de quem pede, o nome do projeto, o problema que ele resolve, o prazo, o orçamento e os arquivos que houver.',
  },
  {
    id: 3,
    label: 'Novo fornecedor',
    text: 'Crie uma ficha de cadastro de fornecedores. Peça nome da empresa, pessoa de contato, e-mail, telefone, endereço comercial, serviços oferecidos, site, um upload de arquivos para documentos e uma assinatura.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plano Free' },
  { id: 2, text: 'Sem cartão de crédito' },
  { id: 3, text: 'Seus clientes não precisam de conta' },
]

const templatesTitle = plain('Modelos grátis de ficha de cadastro')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Ver modelo' })
const templateCards = [
  template(
    'Ficha de cadastro de cliente',
    'Para agências, consultores e coaches. Pede dados de contato, empresa, pacote e data de início.',
    'client-intake-form',
  ),
  template(
    'Solicitação de projeto',
    'Para novos pedidos de projeto. Reúne os dados principais, o orçamento e o cronograma em um só lugar.',
    'project-intake-form-12251',
  ),
  template(
    'Ficha de cadastro de fornecedor',
    'Para novos fornecedores. Reúne dados de contato, serviços e acordos.',
    'vendor-intake-form-12268',
  ),
  template(
    'Solicitação de marketing',
    'Para pedidos de campanha. Pergunta sobre o projeto, seus objetivos e o orçamento.',
    'marketing-intake-form-12264',
  ),
  template(
    'Ficha de cliente para advogados',
    'Para escritórios que cuidam de casos de danos pessoais. Reúne os dados da lesão e do caso.',
    'personal-injury-intake-form-12255',
  ),
  template(
    'Ficha de comprador de imóvel',
    'Para corretores. Pergunta aos compradores sobre o orçamento e o tipo de imóvel que querem.',
    'real-estate-buyer-intake-form-12262',
  ),
  template(
    'Ficha de candidato',
    'Para equipes de recrutamento. Reúne os dados de cada candidato em um formulário.',
    'recruiting-intake-form-12257',
  ),
  template(
    'Ficha de cliente para coaching',
    'Para coaches e treinadores. Pergunta sobre o objetivo do cliente e o nível de atividade.',
    'coaching-intake-form',
  ),
  template(
    'Ficha de cliente para salão',
    'Para salões de cabeleireiro. Pergunta sobre o histórico do cabelo e as preferências do cliente.',
    'salon-client-intake-form-12260',
  ),
]

const sampleTitle = plain('Um exemplo de ficha de cadastro de cliente e o porquê de cada pergunta')
const sampleDescription =
  'Os clientes desistem de formulários longos. Pergunte só o que você precisa antes da primeira conversa e deixe o resto para depois.'
const sampleQuestions = [
  {
    question: 'Nome e e-mail',
    why: 'Você precisa deles para responder. Deixe os dois obrigatórios, para nunca receber uma ficha que não dá para responder.',
  },
  {
    question: 'Empresa',
    why: 'Você pode pesquisar o negócio antes da conversa. Deixe opcional, porque alguns clientes não têm empresa.',
  },
  {
    question: 'Em que você precisa de ajuda?',
    why: 'Liste seus serviços como opções. O cliente responde com um toque, e você pode ordenar os pedidos por serviço.',
  },
  {
    question: 'O que este projeto deve trazer para você?',
    why: 'Um cliente pode pedir um site novo quando o que quer é ter mais reservas. Esta pergunta mostra o objetivo real.',
  },
  {
    question: 'Faixa de orçamento',
    why: 'Ofereça faixas, para que a pessoa responda sem um valor exato. Você descobre cedo se o trabalho combina com você.',
  },
  {
    question: 'Quando você gostaria de começar?',
    why: 'Você pode conferir a agenda antes de dizer sim.',
  },
  {
    question: 'Arquivos que nos ajudam',
    why: 'Peça o logo, o briefing ou as fotos agora, para não ter que cobrar por e-mail.',
  },
  {
    question: 'Assinatura',
    why: 'Adicione quando o cliente precisar concordar com algo, como os seus termos. Se não precisar, deixe de fora.',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar ficha grátis', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Escreva suas perguntas',
    description:
      'Comece pelos dados de contato e depois pergunte sobre o trabalho. Use uma pergunta de escolha quando já souber as respostas prováveis e marque como obrigatórias as que não podem faltar.',
    rawHtml: shot(
      '9e397fa6a4f34ffc_step-1-questions',
      1180,
      600,
      'Uma ficha de novo cliente no editor do Formester, com as opções da pergunta sobre a ajuda de que o cliente precisa',
    ),
  },
  {
    id: 2,
    title: 'Peça arquivos e uma assinatura',
    description:
      'Adicione um campo de upload de arquivos para documentos e um campo de assinatura se o cliente precisar assinar. Os dois estão no plano Free, com 100 MB de armazenamento.',
    rawHtml: shot(
      '60ff30ead3b48eed_step-2-files-signature',
      1180,
      600,
      'Campos de upload de arquivos e assinatura em uma ficha de cadastro no editor do Formester',
    ),
  },
  {
    id: 3,
    title: 'Escolha quem recebe um e-mail',
    description:
      'Adicione as pessoas que devem saber quando chega uma ficha nova. Em um plano pago, você pode criar uma regra para que pedidos de branding vão para uma pessoa e pedidos de site para outra.',
    rawHtml: shot(
      '89016df0ac4730d1_step-3-emails',
      1100,
      336,
      'Notificações por e-mail no Formester, com uma pessoa que recebe um e-mail logo após cada envio',
    ),
  },
  {
    id: 4,
    title: 'Publique e envie o link',
    description:
      'Para publicar, você precisa de uma conta grátis. Depois copie o link nos seus e-mails, incorpore o formulário ao seu site ou imprima um QR code para a recepção.',
    rawHtml: shot(
      '2437b1ffd114d17a_step-4-share',
      1040,
      489,
      'A aba de compartilhamento no Formester com o link da ficha, um botão para gerar o QR code e ícones de redes sociais',
    ),
  },
]

const pdfTitle = plain('Transforme sua ficha de cadastro em PDF em um formulário online')
const pdfDescription =
  'Uma ficha em papel precisa ser impressa, preenchida e digitada de novo. Anexe seu PDF ou uma foto da ficha no gerador de formulários com IA do Formester, e a IA recria as perguntas como campos que dá para preencher no celular.'

const answersTitle = plain('Guarde as respostas de todos os clientes em um só lugar')
const answersRows = [
  {
    title: 'Uma linha para cada cliente',
    body: 'Abra Resultados no Formester para ver todos que preencheram a ficha. Busque um nome, filtre por serviço ou exporte a lista em um arquivo CSV.',
    bullets: [
      { text: 'Envie uma resposta automática, para o cliente saber que você recebeu a ficha.' },
      { text: 'Use um fluxo de trabalho para enviar um e-mail de boas-vindas e um questionário de acompanhamento.' },
      { text: 'Salve cada ficha em PDF com o seu próprio layout, no plano Business.' },
    ],
    link: lp('/workflow-templates/client-intake-form-onboarding/'),
    linkText: 'Ver o fluxo de trabalho de onboarding de clientes (em inglês)',
    mediaHtml: shot(
      '2fa30f60df48edf0_answers',
      1700,
      376,
      'Respostas da ficha de cadastro no Formester, com uma linha por cliente mostrando nome, e-mail, empresa e o serviço de que precisa',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms ou um PDF?')
const compareDescription =
  'O Google Forms serve para algumas perguntas curtas. Ele deixa a desejar quando os clientes precisam enviar arquivos ou assinar algo.'
const compareRows = [
  {
    feature: 'O cliente envia arquivos',
    us: 'No formulário, sem conta',
    them: 'No formulário, depois de entrar no Google',
    them2: 'Como anexos extras no e-mail',
  },
  {
    feature: 'O cliente assina',
    us: 'Campo de assinatura, inclusive no plano Free',
    them: 'Sem pergunta de assinatura',
    them2: 'Imprime e digitaliza, ou usa um app de PDF',
  },
  {
    feature: 'Suas respostas',
    us: 'Uma tabela em que você pode buscar e filtrar',
    them: 'Um resumo e uma planilha do Google Sheets',
    them2: 'Um arquivo separado para cada cliente',
  },
  {
    feature: 'Aparência',
    us: 'Suas próprias cores, fontes e logo',
    them: 'Imagem de cabeçalho, cor do tema e fontes',
    them2: 'Tudo o que você conseguir criar',
  },
]

const testimonialsHeading = plain('O que dizem sobre o Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Com o Formester ficou muito fácil criar formulários e compartilhar o link com nossos clientes, membros e equipe para eles preencherem.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment:
      '… clientes que realmente GOSTAM de preencher e enviar formulários online. … Sua organização vai parecer profissional, e seus clientes vão agradecer!',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Testei outras 5 ou 6 soluções … Em layout e flexibilidade dos formulários, o Formester foi melhor do que todas.',
  },
  {
    id: 4,
    name: 'J Smith',
    position: 'Trustpilot review',
    comment:
      'Eles criaram, de longe, o melhor criador de formulários online que já encontrei, e usei muitos na última década!!',
  },
  {
    id: 5,
    name: 'Linda S.',
    position: 'PhD Researcher (Capterra review)',
    comment: 'Não preciso mais passar horas criando formulários, porque a IA faz isso por mim.',
  },
  {
    id: 6,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Consegui personalizar totalmente meu formulário de orçamento. Mal consigo imaginar um programa melhor para criar formulários.',
  },
  {
    id: 7,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Este programa é exatamente o que precisávamos para o nosso formulário de montagem e preço! Muito fácil de criar e de usar.',
  },
  {
    id: 8,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'Não gosto de falar com uma máquina ou IA, mas aqui você fala com uma pessoa em tempo real … Recomendo muito!',
  },
]

const faqTitle = plain('Perguntas sobre a ficha de cadastro')
const faqList = [
  {
    id: 1,
    header: 'O que é uma ficha de cadastro de clientes?',
    body: 'Uma ficha de cadastro de clientes reúne os dados de que você precisa antes de começar a trabalhar com alguém. Ela costuma pedir os dados de contato, o que o cliente precisa, o orçamento e quando ele quer começar. Também é chamada de ficha cadastral, formulário de cadastro ou questionário para clientes.',
  },
  {
    id: 2,
    header: 'Dá para criar uma ficha de cadastro grátis no Formester?',
    body: 'Sim. O plano Free do Formester inclui formulários ilimitados, respostas ilimitadas, assinaturas e 100 MB de armazenamento. Os formulários grátis mostram um pequeno selo “Made with Formester”, que você pode remover em um plano pago.',
  },
  {
    id: 3,
    header: 'Posso criar uma ficha de cadastro no Formester sem me cadastrar?',
    body: 'Nesta página do Formester, você pode criar uma ficha e ver a prévia sem ter conta. Para publicar e receber respostas, você precisa de uma conta grátis. Não é preciso cartão de crédito.',
  },
  {
    id: 4,
    header: 'Os clientes precisam de uma conta no Formester para preencher a ficha?',
    body: 'Não. Os clientes abrem o seu link do Formester no celular ou no computador, preenchem a ficha e enviam. Eles não precisam entrar em nenhuma conta nem instalar nada.',
  },
  {
    id: 5,
    header: 'O Formester transforma um documento do Word em uma ficha de cadastro online?',
    body: 'Sim, se você salvar o documento do Word em PDF primeiro. O criador de formulários com IA do Formester lê PDFs e imagens de até 10 MB cada, mas não arquivos do Word.',
  },
  {
    id: 6,
    header: 'Uma ficha do Formester pode mostrar perguntas diferentes para cada cliente?',
    body: 'Sim, em qualquer plano pago. A lógica condicional do Formester mostra ou esconde uma pergunta com base em uma resposta anterior. Por exemplo, só quem escolhe “Site” vê a pergunta sobre o site atual.',
  },
  {
    id: 7,
    header: 'Os clientes podem salvar uma ficha do Formester e terminar depois?',
    body: 'Sim, no plano Business. O Formester salva o que já foi preenchido, e eles podem voltar para terminar a ficha.',
  },
  {
    id: 8,
    header: 'Posso usar o Formester para fichas de pacientes?',
    body: 'Sim. O Formester oferece formulários em conformidade com a HIPAA, com um Business Associate Agreement (BAA) assinado, no plano Enterprise. Fale com a gente antes de coletar dados de pacientes, e nós configuramos tudo com você.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar ficha grátis', type: 'Primary', showArrow: true }]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Criador de ficha de cadastro do Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Ficha de cadastro', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
