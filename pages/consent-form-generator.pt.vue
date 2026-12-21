<template>
  <div class="cfg-page">
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Gerar meu termo de consentimento"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como criar um termo de consentimento online"
      description="Comece com um prompt, um modelo ou o formulário em papel que você usa hoje. Você pode mudar todos os campos antes de compartilhar."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="what-it-captures"
      eyebrow="O que fica registrado"
      :title="capturesTitle"
      description="Cada resposta guarda as respostas e a assinatura de quem assinou, junto com os dados de que você precisa para mostrar quem concordou e quando."
      :rows="capturesRows"
      class="page-component-item"
    />

    <CardGrid
      id="devices"
      eyebrow="Celulares e tablets"
      description="As pessoas assinam onde for melhor para elas, pessoalmente ou antes de chegar. O formulário abre no navegador, então não há nada para instalar."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="devicesTitle"
      :cards="deviceCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="signed-pdf"
      eyebrow="Plano Business"
      :title="pdfTitle"
      :description="`Alguns termos precisam existir como documento. No plano Business, a partir de ${BUSINESS_PRICE}/mês cobrado anualmente, cada resposta pode virar um PDF com a assinatura desenhada no lugar.`"
      :rows="pdfRows"
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Templates"
      description="O Formester tem mais de 20 modelos de termo de consentimento prontos. Cada um abaixo já tem um campo de assinatura: abra um, ajuste o texto e compartilhe. Os modelos estão em inglês."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cfg-templates page-component-item"
    />
    <div class="cfg-more">
      <NuxtLink :to="lp('/templates/categories/consent-forms/')" class="cfg-more__link">
        Veja mais de 20 modelos de termo de consentimento (em inglês) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="use-cases"
      eyebrow="Casos de uso"
      description="Equipes de marketing, eventos, escolas, RH e pesquisa usam o Formester no lugar do termo de consentimento em papel."
      columns="3"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <CardGrid
      id="security"
      eyebrow="Segurança"
      description="Termos de consentimento reúnem dados pessoais, por isso seus dados são criptografados e nunca são usados para treinar IA."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="securityTitle"
      :cards="securityCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection id="faq" centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Comece grátis"
      heading="Crie seu termo de consentimento"
      :description="`Crie e colete assinaturas no plano gratuito. Para ter PDFs assinados, use o plano Business, a partir de ${BUSINESS_PRICE}/mês cobrado anualmente.`"
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { businessYearly } from '@/constants/plan'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/termo-de-consentimento/'
const META_TITLE = 'Termo de consentimento online com assinatura | Formester'
const META_DESCRIPTION =
  'Crie um termo de consentimento online em minutos, com IA ou modelo. Colete assinaturas em qualquer dispositivo e guarde um PDF assinado de cada resposta.'
const OG_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

// "$45" -> "US$ 45" (no-break space). Same amount as the English page, from plan.js.
const BUSINESS_PRICE = `US$ ${businessYearly.price.replace('$', '')}`

// Hero: the live AI generator (components/features/AiHero.vue), preset with consent prompts.
const heroTitle = [
  { text: 'Gerador de termo de consentimento online grátis ', highlight: false, color: '#000000', bold: false },
  { text: 'com assinatura', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Descreva o consentimento de que você precisa ou envie seu formulário em papel. O Formester cria um termo de consentimento online com campo de assinatura, pronto para compartilhar por link.'
const heroPlaceholder =
  'Descreva seu termo de consentimento. Por exemplo: uma autorização de uso de imagem para uma sessão de fotos de lançamento de produto, com nome, e-mail, como podemos usar as imagens, uma caixa de consentimento e uma assinatura.'
const heroSuggestions = [
  {
    label: 'Autorização de imagem',
    text: 'Crie um termo de autorização de uso de foto e vídeo para uma sessão de marketing. Peça o nome e o e-mail da pessoa, como podemos usar as imagens, uma caixa de consentimento e uma assinatura.',
  },
  {
    label: 'Termo de responsabilidade',
    text: 'Crie um termo de responsabilidade para um evento de trilha no fim de semana, com dados do participante, um contato de emergência, uma caixa de ciência dos riscos e uma assinatura.',
  },
  {
    label: 'Autorização dos pais',
    text: 'Crie uma autorização dos pais para um passeio escolar, com o nome do aluno, o nome e o telefone do responsável, caixas de permissão e a assinatura do responsável.',
  },
  {
    label: 'Consentimento em pesquisa',
    text: 'Crie um termo de consentimento de entrevista para uma pesquisa com usuários, que explique como as gravações serão usadas, com caixas de adesão para gravação e citações e uma assinatura.',
  },
]
const heroFooterItems = [
  { text: 'Criar e coletar assinaturas é grátis' },
  { text: 'PDFs assinados no plano Business' },
  { text: 'Teste sem cadastro' },
]

// Section: how it works.
const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary' }]
const howSteps = [
  {
    title: 'Descreva ou escolha um modelo',
    description:
      'Escreva o que o consentimento cobre, envie seu formulário atual em papel ou PDF, ou comece por um modelo de termo de consentimento. A IA transforma isso em um formulário editável em segundos.',
  },
  {
    title: 'Adicione os detalhes do consentimento',
    description:
      'Escreva o texto do consentimento e adicione uma caixa de Termos e Condições e um campo de Assinatura. Deixe os dois como obrigatórios, para que ninguém envie sem concordar e assinar.',
  },
  {
    title: 'Compartilhe e colete assinaturas',
    description:
      'Envie o link ou incorpore o formulário no seu site. As pessoas leem, marcam e assinam com o dedo, o mouse ou o trackpad, e cada resposta fica guardada em Resultados.',
  },
]

// Real product screenshots, reused from the form-to-PDF and auto-fill PDF work. Sizing lives in the page CSS.
const shot = (file, width, height, alt) =>
  `<img src='${file}' width='${width}' height='${height}' alt='${alt}' loading='lazy' class='cfg-shot' />`

// Section: what a signed consent captures.
const capturesTitle = [
  { text: 'O que um termo de consentimento assinado ', highlight: false, color: '#475467', bold: false },
  { text: 'registra', highlight: true, color: '#475467', bold: false },
]
const capturesRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
      1280,
      1440,
      'Criador de formulários do Formester com um campo de Assinatura obrigatório no fim de um formulário de exemplo',
    ),
    kicker: 'Campo de assinatura',
    title: 'Um registro para cada pessoa que assina',
    body: 'O campo de assinatura permite desenhar a assinatura no celular, no tablet ou no computador. Ela é salva junto com as outras respostas, então a assinatura e aquilo com que a pessoa concordou ficam juntos.',
    bullets: [
      { text: 'Uma assinatura desenhada, com um botão para apagar e assinar de novo' },
      { text: 'Uma caixa de consentimento e campos obrigatórios, para que ninguém envie um formulário pela metade' },
      { text: 'Nome, data, dados do responsável ou qualquer outra coisa que você pedir' },
      { text: 'Upload de arquivos para um documento de identidade com foto ou outro comprovante' },
      {
        text: 'Horário do envio, endereço IP e dados do navegador, a menos que você ative os envios anônimos',
      },
      { text: 'Histórico de versões quando sua equipe edita uma resposta depois' },
    ],
    link: lp('/features/electronic-signature/'),
    linkText: 'Veja o campo de assinatura (em inglês)',
  },
]

// Section: phones and tablets.
const devicesTitle = [
  { text: 'Um app de termo de consentimento para ', highlight: false, color: '#475467', bold: false },
  { text: 'celulares e tablets', highlight: true, color: '#475467', bold: false },
]
const deviceCards = [
  {
    tag: 'Presencial',
    tagColor: 'violet',
    title: 'Em um tablet na recepção',
    body: 'Abra o formulário em um tablet na recepção ou na mesa de check-in. Cada pessoa lê os termos, marca a caixa e assina com o dedo antes da consulta ou da atividade.',
  },
  {
    tag: 'Remoto',
    tagColor: 'blue',
    title: 'No celular da própria pessoa',
    body: 'Envie o link do formulário por e-mail ou mensagem, ou imprima um QR code para as pessoas escanearem na porta. Elas leem e assinam no celular, e a resposta chega nos seus Resultados.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'QR codes para formulários (em inglês)',
  },
]

// Section: signed PDF. Business only.
const pdfTitle = [
  { text: 'Um PDF assinado de ', highlight: false, color: '#475467', bold: false },
  { text: 'cada consentimento', highlight: true, color: '#475467', bold: false },
]
const pdfRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Um PDF de contrato em branco ao lado do mesmo PDF preenchido com uma resposta de formulário, com a assinatura desenhada na linha de assinatura',
    ),
    kicker: 'Seu layout ou o nosso',
    title: 'A assinatura aparece no PDF',
    body: 'Use um layout pronto que lista todas as respostas, ou crie seu próprio documento no Editor de PDF e coloque a assinatura, o texto do consentimento e o horário do envio onde quiser.',
    link: lp('/features/document-generation/'),
    linkText: 'Crie seu próprio PDF de consentimento (em inglês)',
  },
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
      1280,
      794,
      'Configurações de PDF do Formester com a opção de permitir que quem responde baixe um PDF ativada e o tipo de PDF padrão definido como PDF conectado',
    ),
    kicker: 'Entrega',
    title: 'Envie para onde precisar',
    body: 'Cada PDF assinado é criado quando a resposta chega. Escolha para onde ele vai:',
    bullets: [
      { text: 'Uma cópia para quem assinou, anexada ao e-mail de resposta automática' },
      { text: 'Um anexo no e-mail de notificação da sua equipe' },
      { text: 'Um botão de download na página de agradecimento' },
      { text: 'Um arquivo na sua pasta do Google Drive' },
      { text: 'Um ou vários PDFs baixados em Resultados' },
    ],
    link: lp('/features/form-to-pdf/'),
    linkText: 'Como funciona o formulário em PDF (em inglês)',
  },
]

// Section: consent templates (English-only pages).
const templatesTitle = [
  { text: 'Modelos de ', highlight: false, color: '#475467', bold: false },
  { text: 'termo de consentimento', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Autorização de uso de foto e mídia',
    body: 'Receba permissão para usar fotos e vídeos de alguém em anúncios, posts em redes sociais e materiais impressos.',
    link: lp('/templates/photo-release-form/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'Mídia',
    tagColor: 'blue',
    title: 'Termo de consentimento para vídeo',
    body: 'Colete o consentimento antes de gravar entrevistas, depoimentos ou imagens de eventos.',
    link: lp('/templates/video-consent-form/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'Escolas',
    tagColor: 'green',
    title: 'Termo de consentimento do aluno',
    body: 'Os pais autorizam passeios, atividades e fotos pelo celular.',
    link: lp('/templates/student-consent-form-template/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'Eventos',
    tagColor: 'amber',
    title: 'Termo de responsabilidade e autorização de imagem para eventos',
    body: 'Os participantes aceitam os riscos do evento e concordam em ser fotografados em um só formulário.',
    link: lp('/templates/event-waiver-form/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'Fitness',
    tagColor: 'rose',
    title: 'Matrícula na academia e termo de responsabilidade',
    body: 'Os novos alunos assinam o termo de responsabilidade como parte da matrícula.',
    link: lp('/templates/gym-waiver-form/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'RH',
    tagColor: 'violet',
    title: 'Autorização para verificação de antecedentes',
    body: 'Os candidatos dão permissão para a verificação de antecedentes antes de você solicitá-la.',
    link: lp('/templates/background-check-authorization-form-22780/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'Pesquisa',
    tagColor: 'blue',
    title: 'Termo de consentimento para entrevista',
    body: 'Os participantes concordam em dar a entrevista e com a forma como você vai gravá-la e usá-la.',
    link: lp('/templates/interview-consent-form-13882/'),
    linkText: 'Usar modelo',
  },
  {
    tag: 'Geral',
    tagColor: 'green',
    title: 'Termo de consentimento digital',
    body: 'Um termo de consentimento geral que você pode adaptar ao seu próprio acordo.',
    link: lp('/templates/digital-consent-form-47461/'),
    linkText: 'Usar modelo',
  },
]

// Section: use cases.
const useCasesTitle = [
  { text: 'Termos de consentimento para ', highlight: false, color: '#475467', bold: false },
  { text: 'cada equipe', highlight: true, color: '#475467', bold: false },
]
const useCaseCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Equipes de marketing e mídia',
    body: 'Colete uma autorização assinada de todos os participantes de uma sessão antes de as fotos entrarem em uma campanha.',
    link: lp('/templates/categories/media-release/'),
    linkText: 'Modelos de autorização de imagem (em inglês)',
  },
  {
    tag: 'Eventos',
    tagColor: 'amber',
    title: 'Eventos, academias e estúdios',
    body: 'Peça que cada participante assine o termo de responsabilidade online antes de chegar, para o check-in ser rápido.',
    link: lp('/templates/categories/releases-waivers/'),
    linkText: 'Modelos de termo de responsabilidade (em inglês)',
  },
  {
    tag: 'Escolas',
    tagColor: 'green',
    title: 'Escolas e programas para jovens',
    body: 'Envie a cada família um link com o nome do aluno já preenchido, para que os pais só leiam, marquem e assinem.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Preencher campos do formulário (em inglês)',
  },
  {
    tag: 'RH',
    tagColor: 'blue',
    title: 'RH e recrutamento',
    body: 'Os candidatos assinam o consentimento e enviam um documento de identidade com foto no mesmo formulário.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formulários com upload de arquivos',
  },
  {
    tag: 'Pesquisa',
    tagColor: 'rose',
    title: 'Equipes de pesquisa e UX',
    body: 'Mostre as perguntas sobre gravação só para quem concorda em ser gravado, com lógica condicional no plano Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Lógica condicional (em inglês)',
  },
  {
    tag: 'Qualquer equipe',
    tagColor: 'violet',
    title: 'Clubes, ONGs e pequenas empresas',
    body: 'Veja todos os modelos de termo de consentimento e adapte o mais próximo ao seu próprio texto.',
    link: lp('/templates/categories/consent-forms/'),
    linkText: 'Todos os modelos de termo de consentimento (em inglês)',
  },
]

// Section: security. Only claims verified on /security/ and /dpa/.
const securityTitle = [
  { text: 'Seus registros de consentimento ', highlight: false, color: '#475467', bold: false },
  { text: 'ficam privados', highlight: true, color: '#475467', bold: false },
]
const securityCards = [
  {
    tag: 'Criptografia',
    tagColor: 'violet',
    title: 'Criptografado em trânsito e em repouso',
    body: 'As respostas trafegam por HTTPS e são criptografadas onde ficam armazenadas. Os backups também são criptografados.',
    link: lp('/security/'),
    linkText: 'Visão geral da segurança (em inglês)',
  },
  {
    tag: 'Seus dados',
    tagColor: 'blue',
    title: 'Nunca usados para treinar IA',
    body: 'O Formester não usa os dados dos seus formulários para análises, publicidade, marketing nem treinamento de produto.',
  },
  {
    tag: 'Privacidade',
    tagColor: 'green',
    title: 'Um DPA para GDPR, UK GDPR e CCPA',
    body: 'O acordo de processamento de dados (DPA) do Formester cobre o GDPR, o UK GDPR e a CCPA, para equipes que precisam ter um em arquivo.',
    link: lp('/dpa/'),
    linkText: 'Leia o DPA (em inglês)',
  },
]

// Reviews: quotes translated, names and job titles stay English (the note is passed to TestimonialsV2).
const testimonialsHeading = [
  { text: 'O que as equipes dizem ', highlight: false, color: '#475467', bold: false },
  { text: 'no G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'A página de resultados dos envios é bem organizada, como uma tabela de registros … As opções de PDF e de e-mail são sólidas e fáceis de usar.',
  },
  {
    id: 2,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'O Formester é uma solução única, completa e fácil de encaixar para enviar formulários por e-mail, com todas as funções de que meu site precisa.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'O suporte deles é excelente. Respondem rápido a qualquer dúvida e também ajudam em questões técnicas e na solução de problemas.',
  },
]

// FAQ: plain text, reused verbatim in the FAQPage JSON-LD.
const faqTitle = [{ text: 'Perguntas sobre termo de consentimento', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Como criar um termo de consentimento online?',
    body: 'Descreva o consentimento de que você precisa no gerador no topo desta página, envie seu formulário em papel ou abra um modelo de termo de consentimento. Depois, adicione o texto do consentimento, uma caixa de Termos e Condições e um campo de Assinatura, e compartilhe o formulário por link ou incorpore-o no seu site.',
  },
  {
    id: 2,
    header: 'Um termo de consentimento pode ser assinado eletronicamente?',
    body: 'Sim. Adicione um campo de Assinatura e as pessoas desenham a assinatura eletrônica na tela com o dedo, o mouse ou o trackpad. Ela é salva na mesma resposta que as respostas do formulário e a caixa de consentimento.',
  },
  {
    id: 3,
    header: 'Um termo de consentimento online tem validade legal?',
    body: 'Em muitos casos, sim. As assinaturas eletrônicas costumam ser reconhecidas por leis como a ESIGN Act e a UETA, dos EUA, e o regulamento eIDAS, da UE, que dizem que uma assinatura não pode ser recusada só por ter sido feita de forma eletrônica. O Formester registra a assinatura desenhada com o horário do envio, o endereço IP e os dados do navegador e do dispositivo, a menos que você ative o envio anônimo. Alguns setores e países têm regras extras para certos consentimentos, então confira os requisitos que se aplicam ao seu.',
  },
  {
    id: 4,
    header: 'Posso criar meu próprio termo de consentimento?',
    body: 'Sim. Você escreve o texto e escolhe os campos. Muitas equipes começam por um modelo ou pelo gerador com IA para ganhar tempo e depois editam cada pergunta. Se o consentimento envolve risco jurídico, peça a um advogado que revise o texto.',
  },
  {
    id: 5,
    header: 'O que é um termo de consentimento digital?',
    body: 'Um termo de consentimento digital ou eletrônico é aquele que as pessoas preenchem e assinam online, em vez de no papel. A pessoa lê os termos, marca uma caixa para concordar e assina na tela. Você recebe as respostas, a assinatura e o horário do envio em um só registro.',
  },
  {
    id: 6,
    header: 'O que é um termo de consentimento assinado e como guardo uma cópia em PDF?',
    body: `Um termo de consentimento assinado é o formulário preenchido com a assinatura da pessoa, mostrando com o que ela concordou. No plano Business (${BUSINESS_PRICE}/mês cobrado anualmente), o Formester pode transformar cada resposta em um PDF com a assinatura no lugar. Você pode enviá-lo por e-mail a quem assinou, anexá-lo à notificação da sua equipe, salvá-lo no Google Drive ou baixá-lo em Resultados.`,
  },
  {
    id: 7,
    header: 'Existe um app grátis de termo de consentimento?',
    body: 'Sim. O plano gratuito do Formester permite criar termos de consentimento, adicionar um campo de assinatura e coletar respostas ilimitadas. Os formulários abrem no navegador em celulares, tablets e computadores, então ninguém precisa instalar nada. PDFs assinados exigem o plano Business.',
  },
  {
    id: 8,
    header: 'O que um termo de consentimento deve incluir?',
    body: 'Um título claro, quem está pedindo e por quê, com o que a pessoa está concordando, os riscos, como os dados ou as imagens serão usados, como retirar o consentimento e um contato. Termine com uma caixa de consentimento, o nome da pessoa, a data e a assinatura. Para um menor, acrescente o nome do responsável e o grau de parentesco.',
  },
  {
    id: 9,
    header: 'Como obter a autorização dos pais online?',
    body: 'Envie aos pais o link de um formulário com os dados da criança, a atividade e um campo de assinatura para o responsável. Você pode preencher o nome do aluno no link, para que os pais só confiram e assinem. No plano Personal, você também pode pedir que os pais verifiquem o e-mail com um código de uso único antes de enviar.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: '#ai-form-builder', text: 'Experimente o gerador', type: 'White', showArrow: false },
]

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
    { property: 'og:image', content: OG_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: OG_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gerador de termo de consentimento do Formester',
    inLanguage: 'pt',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free',
        price: '0',
        priceCurrency: 'USD',
        description: 'Crie termos de consentimento e colete assinaturas eletrônicas com respostas ilimitadas',
      },
      {
        '@type': 'Offer',
        name: 'Business',
        price: businessYearly.price.replace('$', ''),
        priceCurrency: 'USD',
        description: 'Inclui PDFs assinados de cada resposta. Preço por mês, cobrado anualmente',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Termo de consentimento online', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'pt',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/consent-form-generator.global.css"></style>

<style scoped src="../assets/css/pages/consent-form-generator.css"></style>
