<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Criar meu formulário"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Mais de ${USER_COUNT} usuários no mundo todo`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Modelos"
      description="Escolha o mais próximo do que você inspeciona e mude as perguntas, as cores e o logo. Todos os modelos são grátis. Os modelos estão em inglês."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Ver todos os
      <NuxtLink :to="lp('/templates/categories/inspection-forms/')"
        >modelos de formulários de inspeção (em inglês)</NuxtLink
      >.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Exemplo" :title="sampleTitle" :description="sampleDescription" />
        <div class="insp-sample">
          <div v-for="part in sampleParts" :key="part.image" class="insp-sample__part">
            <div class="insp-sample__frame">
              <img
                :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${part.image}.webp`"
                :alt="part.alt"
                width="900"
                :height="part.height"
                loading="lazy"
              />
            </div>
            <ul class="if-sample__list">
              <li v-for="item in part.questions" :key="item.question" class="if-sample__item">
                <h3 class="if-sample__question">{{ item.question }}</h3>
                <p class="if-sample__why">{{ item.why }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="offline" class="insp-offline page-component-item">
      <div class="if-inner insp-offline__grid">
        <div>
          <SectionHeader
            eyebrow="Funciona offline"
            align="left"
            spacing="none"
            :title="offlineTitle"
            :description="offlineDescription"
          />
          <ol class="insp-offline__steps">
            <li v-for="step in offlineSteps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </li>
          </ol>
          <p class="insp-offline__more">
            Leia mais sobre <NuxtLink :to="lp('/features/offline-forms/')">formulários offline</NuxtLink> ou compare os
            <NuxtLink :to="lp('/blog/best-offline-form-builders/')"
              >melhores criadores de formulários offline (em inglês)</NuxtLink
            >.
          </p>
        </div>
        <div class="insp-offline__phones">
          <figure v-for="phone in offlinePhones" :key="phone.image">
            <img
              :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${phone.image}.webp`"
              :alt="phone.alt"
              width="720"
              height="1451"
              loading="lazy"
            />
            <figcaption>{{ phone.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como criar um formulário de inspeção"
      description="Descreva seu formulário no gerador de formulários com IA do Formester, use um modelo ou comece com um formulário em branco. Você pode mudar cada pergunta antes que sua equipe a veja."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="answers"
      eyebrow="Antes e depois da visita"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Comparação"
      colThem="Google Forms"
      colThem2="Checklist em papel"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Está vendo outras ferramentas? Leia nossa lista dos
      <NuxtLink :to="lp('/blog/best-field-service-form-software/')"
        >melhores softwares de formulários para trabalho de campo (em inglês)</NuxtLink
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
      heading="Faça sua próxima inspeção sem papel"
      description="Crie seu formulário de inspeção grátis, compartilhe um link com sua equipe e guarde todos os relatórios em um só lugar."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.pt'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/aplicativo-de-inspecao/'
const META_TITLE = 'Aplicativo de inspeção offline e grátis | Formester'
const META_DESCRIPTION =
  'Crie formulários de inspeção grátis, com checklist, fotos e assinaturas. Sua equipe preenche no celular, mesmo sem internet.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Aplicativo de inspeção', highlight: true, color: '#000000', bold: false },
  { text: ' grátis para criar seus formulários', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Diga o que sua equipe inspeciona, e a IA cria o formulário. Os inspetores preenchem no celular, mesmo sem internet, e todos os relatórios ficam salvos em um só lugar.'
const heroPlaceholder =
  'Descreva seu formulário. Exemplo: uma inspeção semanal de segurança em um depósito, com checklist, fotos e uma assinatura.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Segurança na obra',
    text: 'Crie um formulário de inspeção de segurança na obra. Peça o local, o inspetor e a data. Adicione um checklist com Conforme, Não conforme e N/A para saídas, extintores, iluminação, armazenamento, equipamentos e EPIs. Depois peça cada problema encontrado, fotos, o resultado geral e uma assinatura.',
  },
  {
    id: 2,
    label: 'Veículo',
    text: 'Crie um formulário de inspeção de veículos para uma frota de entregas. Peça o motorista, o número do veículo, a data e a quilometragem. Adicione um checklist com Conforme e Não conforme para pneus, freios, luzes, espelhos e fluidos. Depois peça observações, fotos de danos e uma assinatura.',
  },
  {
    id: 3,
    label: 'Imóvel alugado',
    text: 'Crie um formulário de vistoria de entrada para um imóvel alugado. Peça o endereço, o nome do inquilino e a data. Adicione uma avaliação do estado de cada cômodo, um campo de observações, fotos e assinaturas do inquilino e do proprietário.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plano Free' },
  { id: 2, text: 'Sem cartão de crédito' },
  { id: 3, text: 'Funciona offline' },
]

const templatesTitle = plain('Modelos grátis de formulários de inspeção')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Ver modelo' })
const templateCards = [
  template(
    'Relatório de inspeção',
    'Para imóveis, obras e equipamentos. Registra o que você verificou, o que estava errado e quem vai resolver.',
    'inspection-report-template',
  ),
  template(
    'Checklist de inspeção de veículos',
    'Para frotas e motoristas. Inclui verificações antes e depois da viagem.',
    'vehicle-inspection-checklist',
  ),
  template(
    'Inspeção de obra',
    'Para equipes de construção. Registra EPIs e riscos na obra.',
    'job-site-inspection-form-25351',
  ),
  template(
    'Vistoria de entrada no imóvel',
    'Para proprietários e administradoras. Registra o estado do imóvel no dia da entrada.',
    'move-in-inspection-checklist',
  ),
  template(
    'Inspeção contra incêndio',
    'Para prédios e locais de trabalho. Registra a verificação de equipamentos, observações de segurança e fotos.',
    'fire-inspection-form-2567',
  ),
  template(
    'Inspeção de extintores',
    'Para equipes de segurança e manutenção. Um checklist curto para cada extintor.',
    'fire-extinguisher-inspection-form-25350',
  ),
  template(
    'Inspeção de empilhadeira',
    'Para depósitos. Confere se a empilhadeira está segura antes do turno.',
    'forklift-inspection-form-25347',
  ),
  template(
    'Inspeção de cinto de segurança',
    'Para quem trabalha em altura. Registra o estado de cada cinto.',
    'safety-harness-inspection-form-17383',
  ),
  template(
    'Inspeção de telhado',
    'Para telhadistas e proprietários. Registra o estado de um telhado.',
    'roof-inspection-form-25348',
  ),
]

const sampleTitle = plain('Um exemplo de formulário de inspeção e o motivo de cada pergunta')
const sampleDescription =
  'Quem não esteve no local precisa conseguir ler o relatório e saber o que estava errado e quem está resolvendo. O exemplo está em inglês.'
const sampleParts = [
  {
    image: 'd443cac6f20c37b4_sample-1-checklist',
    height: 1235,
    alt: 'Início de um relatório de inspeção feito no Formester para um depósito, com um item não conforme no checklist',
    questions: [
      {
        question: 'Local, inspetor e data',
        why: 'Você precisa deles para achar o relatório depois. Marque como obrigatórios, para nenhum relatório chegar sem eles.',
      },
      {
        question: 'Checklist',
        why: 'Coloque todos os itens em uma grade com Conforme, Não conforme e N/A. O inspetor toca uma vez por item, e N/A mostra que nada foi pulado por engano.',
      },
      {
        question: 'Nomes curtos para cada item',
        why: 'A maioria dos inspetores vai ler o checklist no celular, e nomes curtos cabem em uma linha.',
      },
    ],
  },
  {
    image: '95748ed8a9ee6007_sample-2-findings',
    height: 1235,
    alt: 'Um problema no relatório de inspeção, com o local, o que o inspetor viu, a gravidade, quem vai resolver e o prazo',
    questions: [
      {
        question: 'Problemas encontrados',
        why: 'Cada problema tem sua própria entrada. Se houver mais de um, o inspetor adiciona outra com um botão.',
      },
      {
        question: 'Qual é a gravidade?',
        why: 'Alta, média ou baixa mostra à sua equipe o que resolver primeiro.',
      },
      {
        question: 'Quem vai resolver, e até quando?',
        why: 'Um problema sem nome e sem data é fácil de esquecer.',
      },
    ],
  },
  {
    image: '910fb1f245514aa5_sample-3-sign-off',
    height: 1235,
    alt: 'Final do relatório de inspeção, com upload de fotos, o resultado geral e as assinaturas do inspetor e do responsável pelo local',
    questions: [
      {
        question: 'Fotos dos problemas',
        why: 'Quem vai fazer o reparo vê o que está errado antes de chegar. Os inspetores podem adicionar várias fotos de uma vez.',
      },
      {
        question: 'Resultado geral',
        why: 'Depois você pode filtrar por ele e ver todos os locais não conformes.',
      },
      {
        question: 'Assinaturas',
        why: 'Elas mostram quem fez a inspeção e que o responsável ou o proprietário viu o relatório.',
      },
    ],
  },
]

const offlineTitle = plain('Inspecione o dia todo sem internet')
const offlineDescription =
  'Em subsolos, telhados e locais remotos, muitas vezes não há sinal. O Formester guarda cada relatório no celular até que ele possa ser enviado.'
const offlineSteps = [
  {
    title: 'Antes de sair',
    body: 'Ative a opção Work offline nas configurações do formulário e abra-o em cada celular enquanto tiver internet.',
  },
  {
    title: 'No local',
    body: 'Preencha e envie um relatório após o outro. O número no canto mostra quantos estão esperando.',
  },
  {
    title: 'De volta à internet',
    body: 'Abra o formulário de novo, e os relatórios em espera são enviados para seus resultados.',
  },
]
const offlinePhones = [
  {
    image: '3f6970f6db43cfee_offline-1-fill-in',
    alt: 'Um relatório de inspeção sendo preenchido em um celular no modo avião, com dois relatórios anteriores esperando o envio',
    caption: 'Preenchendo um relatório sem sinal',
  },
  {
    image: '196c3fc256fb5675_offline-2-saved',
    alt: 'Um celular no modo avião mostrando que o relatório está salvo e será enviado quando houver internet',
    caption: '3 relatórios esperando o envio',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar formulário grátis', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Adicione seu checklist',
    description:
      'Use um campo Matrix para o checklist. Escreva uma linha para cada coisa que você inspeciona e use Conforme, Não conforme e N/A como colunas.',
    rawHtml: shot(
      'df2a0409a82debd0_step-1-checklist',
      1180,
      600,
      'Um relatório de inspeção no editor do Formester, com as configurações do checklist abertas',
    ),
  },
  {
    id: 2,
    title: 'Pergunte sobre cada problema',
    description:
      'Coloque as perguntas sobre um problema em um campo Repeater Field, para o inspetor adicionar quantos encontrar. Depois adicione um campo File Upload para as fotos e um campo Signature para a assinatura. O plano Free inclui 100 MB de armazenamento.',
    rawHtml: shot(
      'cf4387130dcdb073_step-2-findings',
      1180,
      600,
      'As perguntas sobre problemas em um relatório de inspeção no editor do Formester',
    ),
  },
  {
    id: 3,
    title: 'Ative Work offline',
    description:
      'Essa opção guarda os relatórios sem internet. Ela fica nas configurações do formulário, em Navigation and display.',
    rawHtml: shot(
      '0dc1a21ef94aeb0d_step-3-work-offline',
      1000,
      620,
      'Configurações de navegação no Formester, com a opção Work offline ativada',
    ),
  },
  {
    id: 4,
    title: 'Compartilhe com seus inspetores',
    description:
      'Para publicar, você precisa de uma conta grátis. Envie o link para sua equipe, ou imprima o QR code e cole na máquina, no veículo ou na porta que será inspecionada.',
    rawHtml: shot(
      '5940199698b37c0a_step-4-share',
      1040,
      486,
      'A aba de compartilhamento no Formester, com o link do formulário e um botão para gerar o QR code',
    ),
  },
]

const answersTitle = plain('Aposente a prancheta e o arquivo de papel')
const answersRows = [
  {
    title: 'Comece com o checklist em papel que você usa hoje',
    body: 'Anexe um PDF ou uma foto do seu checklist na caixa no topo desta página. A IA transforma as perguntas em campos que sua equipe pode preencher no celular.',
    bullets: [
      { text: 'Confira as perguntas e mude o que quiser antes de publicar.' },
      {
        text: 'Ainda não tem um checklist? Nosso modelo de relatório de inspeção também vem em PDF em branco e em Word, em inglês.',
      },
    ],
    link: lp('/templates/inspection-report-template/'),
    linkText: 'Ver o modelo de relatório de inspeção (em inglês)',
    mediaHtml: shot(
      '5848fd0d81a370e6_paper-inspection-report',
      1100,
      898,
      'A primeira página de um relatório de inspeção em papel em branco, com uma lista de áreas para marcar',
    ),
  },
  {
    title: 'Veja todas as inspeções em uma tabela',
    body: 'Abra os resultados no Formester para ver cada local, inspetor, data e resultado. Busque um local, filtre por resultado ou exporte a lista em um arquivo CSV.',
    bullets: [
      { text: 'Receba um e-mail assim que um relatório chegar.' },
      {
        text: 'Use um fluxo de trabalho para avisar as pessoas certas quando uma inspeção não passa e enviar um formulário de ação corretiva.',
      },
      { text: 'Salve cada relatório em PDF com o seu próprio layout, no plano Business.' },
    ],
    link: lp('/workflow-templates/inspection-checklist-corrective-action/'),
    linkText: 'Ver o fluxo de ação corretiva (em inglês)',
    mediaHtml: shot(
      'c7208172f18f3008_inspection-results',
      1500,
      384,
      'Relatórios de inspeção no Formester, com uma linha por local mostrando o inspetor, a data e o resultado geral',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms ou papel?')
const compareDescription =
  'O papel serve para uma única verificação. Um formulário online ajuda quando você tem vários locais, vários inspetores ou relatórios antigos para achar.'
const compareRows = [
  {
    feature: 'Sem internet',
    us: 'Guarda os relatórios no celular e envia depois',
    them: 'Precisa de conexão',
    them2: 'Funciona em qualquer lugar',
  },
  {
    feature: 'Fotos',
    us: 'No formulário, sem conta',
    them: 'No formulário, depois de entrar no Google',
    them2: 'Separadas do relatório',
  },
  {
    feature: 'Assinatura',
    us: 'Campo de assinatura, também no plano Free',
    them: 'Sem pergunta de assinatura',
    them2: 'Assinado à mão',
  },
  {
    feature: 'Achar um relatório antigo',
    us: 'Uma tabela com busca e filtros',
    them: 'Um resumo e uma planilha do Google',
    them2: 'Procurar na pasta',
  },
]

const testimonialsHeading = plain('O que dizem sobre o Formester')
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Finalmente encontrei o Formester, e ainda bem. Em layout e flexibilidade dos formulários, o Formester foi melhor do que todos os outros.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment: 'O Formester é o melhor. Sua organização vai parecer profissional, e seus clientes vão agradecer!',
  },
  {
    id: 3,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Este programa é exatamente o que precisávamos para o nosso formulário de montagem e preço! Muito fácil de criar e de usar.',
  },
  {
    id: 4,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment: 'O Formester realmente pensou em tudo o que ajuda tanto o usuário quanto a empresa. Agradeço muito!!',
  },
  {
    id: 5,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'O Formester é uma empresa incrivelmente profissional. Eles são muito prestativos e ajudam a resolver qualquer problema com rapidez.',
  },
  {
    id: 6,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'Não conheço muitas empresas que fariam como a equipe do Formester. Eles são maravilhosos e uma verdadeira bênção para nós.',
  },
]

const faqTitle = plain('Perguntas sobre formulários de inspeção')
const faqList = [
  {
    id: 1,
    header: 'O que é um formulário de inspeção?',
    body: 'Um formulário de inspeção é uma lista de coisas para verificar em um local, um veículo ou um equipamento. O inspetor marca cada item, anota os problemas e assina. O formulário preenchido é o relatório de inspeção.',
  },
  {
    id: 2,
    header: 'Dá para criar formulários de inspeção grátis no Formester?',
    body: 'Sim. O plano Free do Formester inclui formulários ilimitados, respostas ilimitadas, assinaturas, formulários offline e 100 MB de armazenamento. Se seus inspetores tiram muitas fotos, talvez você precise do espaço extra de um plano pago.',
  },
  {
    id: 3,
    header: 'Posso usar o Formester como aplicativo de inspeção no celular?',
    body: 'Sim. Um formulário do Formester abre no navegador do celular e, com Work offline ativado, os inspetores podem adicioná-lo à tela inicial e abrir como um aplicativo. Não é preciso baixar nada de uma loja de aplicativos.',
  },
  {
    id: 4,
    header: 'Quantas inspeções posso fazer offline no Formester antes de precisar de internet?',
    body: 'No Formester, você pode salvar vários relatórios seguidos sem internet. O formulário mostra quantos estão esperando. Abra de novo quando tiver conexão e espere o envio dos relatórios antes de limpar os dados do navegador.',
  },
  {
    id: 5,
    header: 'Vários inspetores podem usar o mesmo formulário do Formester?',
    body: 'Sim. Compartilhe um link, e cada inspetor preenche o formulário no próprio celular. Eles não precisam de uma conta no Formester, e todos os relatórios vão para a mesma tabela.',
  },
  {
    id: 6,
    header: 'Um formulário do Formester pode mostrar mais perguntas quando algo não passa?',
    body: 'Sim, em todos os planos, inclusive no Free. A lógica condicional do Formester mostra ou esconde uma pergunta com base em uma resposta anterior. Por exemplo, as perguntas sobre reparos só aparecem quando o resultado geral é “Não conforme”.',
  },
  {
    id: 7,
    header: 'Posso salvar um relatório de inspeção do Formester em PDF?',
    body: 'Sim, no plano Business. Você pode montar o PDF com o seu logo e layout, e o Formester preenche com as respostas de cada inspeção.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar formulário grátis', type: 'Primary', showArrow: true }]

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
    name: 'Aplicativo de inspeção do Formester',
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
      { '@type': 'ListItem', position: 2, name: 'Aplicativo de inspeção', item: PAGE_URL },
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
<style scoped>
.insp-sample {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
}
.insp-sample__frame {
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-sample__frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}
.insp-offline {
  padding: var(--space-16) var(--space-6);
  background: var(--bg-primary);
}
.insp-offline__grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: var(--space-12);
  align-items: center;
}
.insp-offline__steps {
  margin: var(--space-8) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.insp-offline__steps li {
  position: relative;
  padding-left: 52px;
  counter-increment: step;
}
.insp-offline__steps li + li {
  margin-top: var(--space-6);
}
.insp-offline__steps li::before {
  content: counter(step);
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  border-radius: var(--r-full);
  background: var(--violet-50);
  color: var(--violet-500);
  font-weight: 600;
  line-height: 34px;
  text-align: center;
}
.insp-offline__steps h3 {
  margin: 0 0 var(--space-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--fg-1);
}
.insp-offline__steps p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--fg-2);
}
.insp-offline__more {
  margin: var(--space-8) 0 0;
  color: var(--fg-2);
}
.insp-offline__more a {
  color: var(--violet-500);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.insp-offline__phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  padding: var(--space-8);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-offline__phones figure {
  margin: 0;
}
.insp-offline__phones img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 18px 28px rgb(29 20 51 / 18%));
}
.insp-offline__phones figcaption {
  margin-top: var(--space-4);
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  color: var(--fg-2);
}
@media (max-width: 480px) {
  .insp-offline__phones {
    gap: var(--space-4);
    padding: var(--space-4);
  }
}
@media (max-width: 800px) {
  .insp-sample,
  .insp-offline__grid {
    grid-template-columns: 1fr;
  }
}
</style>
