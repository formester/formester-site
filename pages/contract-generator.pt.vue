<template>
  <div>
    <AiHero
      type="Form"
      buttonText="Gerar meu formulário de contrato"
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

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como criar um contrato online"
      description="O Formester é um gerador de contratos baseado em formulários. Seu cliente preenche um formulário e assina na tela, e as respostas e a assinatura eletrônica preenchem o PDF do seu contrato. Criar o formulário e coletar assinaturas eletrônicas é grátis. O PDF do contrato assinado exige o plano Business."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="example" class="cg-example page-component-item">
      <div class="cg-example__inner">
        <SectionHeader eyebrow="Resultado real" :title="exampleTitle" :description="exampleDescription" />
        <figure class="cg-example__figure">
          <img
            src="https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp"
            alt="Um contrato de prestação de serviços de freelancer em branco ao lado do mesmo PDF preenchido com as respostas do formulário de um cliente e a assinatura desenhada por ele"
            width="1440"
            height="755"
            loading="lazy"
            class="cg-example__img"
          />
          <figcaption class="cg-example__caption">
            À esquerda: o PDF do contrato que você envia. À direita: o mesmo PDF depois que um cliente preenche o
            formulário e assina.
          </figcaption>
        </figure>
        <p class="cg-example__more">
          Comparando ferramentas? Veja como o Formester se compara a
          <NuxtLink :to="lp('/blog/best-document-generation-software/')"
            >outras ferramentas de geração de documentos (em inglês)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Modelos de contrato"
      description="Cada modelo já vem com o formulário e o PDF do contrato conectados. Abra um, mude o texto e a marca e compartilhe o link. O formulário é grátis, e o PDF preenchido exige um plano pago. Os modelos estão em inglês."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cg-templates page-component-item"
    />
    <div class="cg-more">
      <p class="cg-more__list">
        Mais modelos com PDF (em inglês):
        <NuxtLink :to="lp('/templates/business-quote-agreement-57744/')">orçamento comercial</NuxtLink>,
        <NuxtLink :to="lp('/templates/construction-quote-agreement-57742/')">orçamento de construção</NuxtLink>,
        <NuxtLink :to="lp('/templates/roofing-quote-agreement-57743/')">orçamento de telhado</NuxtLink>,
        <NuxtLink :to="lp('/templates/landscaping-quote-agreement-58317/')">orçamento de paisagismo</NuxtLink>,
        <NuxtLink :to="lp('/templates/painting-quote-agreement-58334/')">orçamento de pintura</NuxtLink>,
        <NuxtLink :to="lp('/templates/cleaning-quote-agreement-58333/')">orçamento de limpeza</NuxtLink> e
        <NuxtLink :to="lp('/templates/prenuptial-agreement-pdf-form-template-49910/')">acordo pré-nupcial</NuxtLink>.
      </p>
      <NuxtLink :to="lp('/templates/categories/contract/')" class="cg-more__link">
        Ver todos os modelos de contrato (em inglês) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="delivery"
      eyebrow="Entrega"
      description="O PDF do contrato é criado quando o cliente envia o formulário. Mande para quem precisa dele ou arquive onde sua equipe trabalha."
      columns="3"
      :title="deliveryTitle"
      :cards="deliveryCards"
      class="page-component-item"
    />

    <CardGrid
      id="ai"
      eyebrow="Gerador de contratos com IA"
      description="A IA poupa o trabalho de montar tudo. O texto do contrato continua sendo seu, para escrever e conferir."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="aiTitle"
      :cards="aiCards"
      class="page-component-item"
    />

    <CardGrid
      id="details"
      eyebrow="Dados do contrato"
      description="Os campos de formulário que você já usa cobrem as partes do contrato que mudam de cliente para cliente."
      columns="3"
      :title="detailsTitle"
      :cards="detailCards"
      class="page-component-item"
    />

    <CardGrid
      id="who-uses-it"
      eyebrow="Quem usa"
      description="Quem envia o mesmo contrato para pessoas diferentes e precisa que cada uma preencha e assine."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="whoTitle"
      :cards="whoCards"
      class="page-component-item"
    />

    <section id="compare" class="cg-compare page-component-item">
      <div class="cg-compare__inner">
        <SectionHeader
          eyebrow="Comparação de criadores de contrato"
          :title="compareTitle"
          :description="compareDescription"
        />
        <div class="cg-compare__scroll">
          <table class="cg-compare__table">
            <thead>
              <tr>
                <th scope="col">Ferramenta</th>
                <th scope="col">Como você cria o contrato</th>
                <th scope="col">O que saber</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compareRows" :key="row.tool">
                <th scope="row">{{ row.tool }}</th>
                <td>{{ row.how }}</td>
                <td>{{ row.know }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="cg-compare__note">
          Planos e limites mudam, então confira a página de preços de cada ferramenta antes de escolher. Procurando uma
          alternativa ao Jotform para mais do que contratos? Leia nossa página de
          <NuxtLink :to="lp('/jotform-alternative/')">alternativa ao Jotform</NuxtLink>.
        </p>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="cg-legal page-component-item">
      O Formester oferece software, não aconselhamento jurídico. Modelos e formulários criados com IA são pontos de
      partida, então peça a um advogado que revise qualquer contrato importante antes de usá-lo.
    </p>

    <CtaDark
      badge="Grátis para começar"
      heading="Transforme seu próximo contrato com um cliente em um PDF assinado"
      description="Crie o formulário do contrato de graça, conecte o PDF do seu contrato no plano Business e compartilhe um único link."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import { businessYearly } from '@/constants/plan'
import AiHero from '@/components/features/AiHero.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/gerador-de-contratos/'
const META_TITLE = 'Gerador de contratos online grátis | Formester'
const META_DESCRIPTION =
  'Gerador de contratos online: escolha um modelo, deixe a IA criar o formulário, colete assinaturas e receba o PDF assinado. Grátis para criar; PDF no Business.'
const DATE_MODIFIED = '2026-12-23'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

const BRAND = '#6434d0'
const BRAND_BG = '#f0ebfa'

const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const mockBox = (label, detail) =>
  `<div style='background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:11px 12px;text-align:left;'><div style='font-size:11px;color:#697586;margin-bottom:4px;'>${label}</div><div style='font-size:12px;color:#101828;line-height:1.45;'>${detail}</div></div>`

// Hero: the live AI form generator. It builds the contract form; the PDF is set up in the PDF Editor (Business).
const heroTitle = [
  {
    text: 'Gerador de contratos que transforma um formulário simples em ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  { text: 'um PDF de contrato assinado', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Com este gerador de contratos, descreva seu contrato e a IA monta o formulário que seu cliente preenche e assina. Conecte o PDF do seu contrato e cada resposta assinada vira um contrato preenchido, enviado para você e para seu cliente.'
const heroPlaceholder =
  'Descreva seu contrato. Por exemplo: um contrato de design de sites para freelancer, com dados do cliente, escopo do projeto, valor, data de início, condições de pagamento e uma assinatura.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Contrato de freelancer',
    text: 'Crie um formulário de contrato de design de sites para freelancer, com nome do cliente, e-mail, empresa, escopo do projeto, valor, data de início, condições de pagamento, uma caixa de aceite dos termos e um campo de assinatura.',
  },
  {
    id: 2,
    label: 'Acordo de confidencialidade',
    text: 'Crie um formulário de acordo de confidencialidade (NDA) com o nome da outra parte, a empresa, o endereço, a finalidade do compartilhamento de informações, uma caixa de concordância e um campo de assinatura.',
  },
  {
    id: 3,
    label: 'Contrato de prestação de serviços',
    text: 'Crie um formulário de contrato de prestação de serviços para uma agência de marketing, com dados do cliente, serviços, mensalidade, data de início do contrato, condições de pagamento e um campo de assinatura.',
  },
  {
    id: 4,
    label: 'Contrato de aluguel',
    text: 'Crie um formulário de contrato de aluguel residencial com nome do inquilino, dados de contato, endereço do imóvel, valor do aluguel, caução, datas de início e fim do contrato e um campo de assinatura.',
  },
  {
    id: 5,
    label: 'Contrato de fotografia',
    text: 'Crie um formulário de contrato de serviços de fotografia com dados do cliente, data do evento, local, pacote, valor, sinal, uma caixa de termos de uso das imagens e um campo de assinatura.',
  },
  {
    id: 6,
    label: 'Contrato de trabalho',
    text: 'Crie um formulário de contrato de trabalho com nome do funcionário, cargo, data de início, salário, local de trabalho, uma caixa de aceite e um campo de assinatura.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Formulários de contrato e assinaturas eletrônicas grátis' },
  { id: 2, text: 'Sem cartão de crédito' },
  { id: 3, text: 'PDFs de contrato assinados no Business' },
]

// Section: how it works. Real screenshots from the Formester app (demo data).
const howButtons = [{ link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true }]
// Images live in the CMS media library (Blog posts/how-to-auto-fill-and-sign-pdfs-with-a-form).
const SHOT_URLS = {
  'form-with-signature':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
  'pdf-editor-start-options':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
  'pdf-editor-place-fields':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  'pdf-settings': 'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
}
const shot = (file, w, h, alt) =>
  `<img src='${SHOT_URLS[file]}' alt='${alt}' width='${w}' height='${h}' loading='lazy' class='cg-step-img' />`
const howSteps = [
  {
    title: 'Crie o formulário do contrato',
    description:
      'Gere com a IA aqui em cima, comece por um modelo de contrato ou adicione os campos você mesmo: nome do cliente, projeto, valor, data de início e um campo de Assinatura.',
    rawHtml: shot(
      'form-with-signature',
      1280,
      1440,
      'Um formulário do Formester para contrato de freelancer, com nome do cliente, e-mail, empresa, projeto, data de início, valor e um campo de assinatura',
    ),
  },
  {
    title: 'Adicione o PDF do seu contrato',
    description:
      'Abra o Editor de PDF no formulário. Envie o contrato que você já usa, crie um do zero ou descreva o que precisa e deixe a IA montar um primeiro rascunho. O Editor de PDF faz parte do plano Business.',
    rawHtml: shot(
      'pdf-editor-start-options',
      1280,
      545,
      'O Editor de PDF do Formester perguntando como criar o PDF: Começar do zero, Enviar PDF ou Criar com IA',
    ),
  },
  {
    title: 'Posicione as respostas e a assinatura',
    description:
      'Arraste cada campo do formulário até a linha onde a resposta deve aparecer e coloque o campo de Assinatura na linha da assinatura.',
    rawHtml: shot(
      'pdf-editor-place-fields',
      1280,
      980,
      'Campos do formulário posicionados em um contrato de prestação de serviços de freelancer no Editor de PDF do Formester, com uma caixa de assinatura na linha da assinatura',
    ),
  },
  {
    title: 'Compartilhe o link',
    description:
      'Envie o link do formulário para seu cliente. Quando ele assinar e enviar, o Formester cria o PDF do contrato preenchido e o envia para onde você escolheu.',
    rawHtml: shot(
      'pdf-settings',
      1280,
      794,
      'Configurações de PDF do Formester com o download pelo respondente ativado, um nome de arquivo PDF personalizado e Connected PDF como tipo de PDF padrão',
    ),
  },
]

// Section: blank vs filled proof.
const exampleTitle = [
  { text: 'Um contrato, ', highlight: false, color: '#475467', bold: false },
  { text: 'preenchido por cada cliente', highlight: true, color: '#475467', bold: false },
]
const exampleDescription =
  'Você configura o contrato uma vez. Cada cliente que preenche o formulário recebe o mesmo contrato, com os próprios dados e a própria assinatura no lugar.'

// Section: contract templates that ship with a connected PDF (constants/pdf-templates.js).
const templatesTitle = [
  { text: 'Modelos de contrato grátis com ', highlight: false, color: '#475467', bold: false },
  { text: 'o PDF pronto', highlight: true, color: '#475467', bold: false },
]
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com'
const pdfPreview = (file, alt) =>
  `<img src='${S3}/${file}' alt='${alt}' width='354' height='500' loading='lazy' class='cg-pdf-preview' />`
const templateCards = [
  {
    tag: 'Freelancer',
    tagColor: 'violet',
    title: 'Contrato de freelancer',
    body: 'Cliente, projeto, valor e data de início entram em um contrato de freelancer com a assinatura do cliente.',
    mockHtml: pdfPreview(
      'small_freelance_contract_page_0001_3533bd09dc.jpg',
      'Primeira página do PDF do contrato de freelancer que acompanha o modelo',
    ),
    link: lp('/templates/freelance-contract-51961/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Web design',
    tagColor: 'blue',
    title: 'Contrato de web design',
    body: 'Escopo, prazo e condições de pagamento de um projeto de site, assinados pelo seu cliente.',
    mockHtml: pdfPreview(
      'small_webdesign_contract_page_0001_a5724cfdf8.jpg',
      'Primeira página do PDF do contrato de web design que acompanha o modelo',
    ),
    link: lp('/templates/web-design-contract-51964/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'NDA',
    tagColor: 'green',
    title: 'Acordo de confidencialidade (NDA)',
    body: 'A outra parte preenche os dados e assina, e cada envio gera um NDA pronto.',
    mockHtml: pdfPreview(
      'small_nda_agreement_page_0001_97536e320e.jpg',
      'Primeira página do PDF do acordo de confidencialidade (NDA) que acompanha o modelo',
    ),
    link: lp('/templates/nda-agreement-pdf-form-template-49898/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Serviços',
    tagColor: 'amber',
    title: 'Contrato de sociedade',
    body: 'Sócios, participações e responsabilidades em um único contrato que cada sócio assina.',
    mockHtml: pdfPreview(
      'small_business_contract_page_0001_e468fdaeab.jpg',
      'Primeira página do PDF do contrato de sociedade que acompanha o modelo',
    ),
    link: lp('/templates/partnership-agreement-pdf-form-template-49909/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Vendas',
    tagColor: 'rose',
    title: 'Contrato de compra e venda de carro',
    body: 'Comprador, vendedor, veículo e preço em um contrato de venda que os dois lados assinam.',
    mockHtml: pdfPreview(
      'small_vehicle_sale_agreement_page_0001_a2c2f4198b.jpg',
      'Primeira página do PDF do contrato de compra e venda de carro que acompanha o modelo',
    ),
    link: lp('/templates/private-car-sale-agreement-pdf-form-49928/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'RH',
    tagColor: 'blue',
    title: 'Contrato de trabalho',
    body: 'Cargo, salário e data de início de um novo funcionário, assinados antes do primeiro dia.',
    mockHtml: pdfPreview(
      'small_employement_agreement_page_0001_04e655927e.jpg',
      'Primeira página do PDF do contrato de trabalho que acompanha o modelo',
    ),
    link: lp('/templates/employee-agreement-pdf-form-49926/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Criativo',
    tagColor: 'violet',
    title: 'Contrato de serviços de fotografia',
    body: 'Um contrato que seus clientes de fotografia preenchem e assinam antes de você fechar a sessão.',
    mockHtml: pdfPreview(
      'small_photo_agreement_page_0001_80bc50bf8e.jpg',
      'Primeira página do PDF do contrato de serviços de fotografia que acompanha o modelo',
    ),
    link: lp('/templates/photography-services-contract-template-51951/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Orçamento',
    tagColor: 'green',
    title: 'Contrato de orçamento de serviços',
    body: 'Serviços e preços que seu cliente analisa, aceita e assina em uma única etapa.',
    mockHtml: pdfPreview(
      'small_service_quote_agreement_page_0001_b89b89c5aa.jpg',
      'Primeira página do PDF do contrato de orçamento de serviços que acompanha o modelo',
    ),
    link: lp('/templates/service-quote-agreement-57745/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Construção',
    tagColor: 'amber',
    title: 'Contrato de construção',
    body: 'Escopo, preço, cronograma de pagamento e prazos para uma obra ou reforma.',
    mockHtml: pdfPreview(
      'small_construction_contract1_page_0001_aab4848c50.jpg',
      'Primeira página do PDF que acompanha o modelo: Contrato de construção',
    ),
    link: lp('/templates/construction-contract-agreement-pdf-form-50101/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Empresa',
    tagColor: 'violet',
    title: 'Acordo operacional de LLC',
    body: 'Funções dos sócios, participações e como as decisões são tomadas.',
    mockHtml: pdfPreview(
      'small_operating_agreement_page_0001_7d630d49e0.jpg',
      'Primeira página do PDF que acompanha o modelo: Acordo operacional de LLC',
    ),
    link: lp('/templates/llc-operating-agreement-pdf-form-50096/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Vendas',
    tagColor: 'rose',
    title: 'Orçamento de vendas',
    body: 'Preços, datas de entrega e condições de pagamento para o seu cliente analisar.',
    mockHtml: pdfPreview(
      'small_sales_quote_page_0001_d838a87e52.jpg',
      'Primeira página do PDF que acompanha o modelo: Orçamento de vendas',
    ),
    link: lp('/templates/sales-quote-agreement-58328/'),
    linkText: 'Usar este modelo',
  },
  {
    tag: 'Buffet',
    tagColor: 'green',
    title: 'Orçamento de buffet',
    body: 'Opções de cardápio, preço por pessoa e custo da equipe para um evento.',
    mockHtml: pdfPreview(
      'small_caterign_page_0001_55f8d412c1.jpg',
      'Primeira página do PDF que acompanha o modelo: Orçamento de buffet',
    ),
    link: lp('/templates/catering-quote-agreement-58330/'),
    linkText: 'Usar este modelo',
  },
]

// Section: who uses it. No stats, only the situations the page is built for.
const whoTitle = [
  { text: 'Quem usa este ', highlight: false, color: '#475467', bold: false },
  { text: 'gerador de contratos', highlight: true, color: '#475467', bold: false },
]
const whoCards = [
  {
    tag: 'Freelancers',
    tagColor: 'violet',
    title: 'Garanta a assinatura antes de começar',
    body: 'Envie o mesmo contrato de freelancer ou de web design para cada novo cliente. Ele preenche os dados e assina, e você recebe o PDF pronto.',
  },
  {
    tag: 'Agências',
    tagColor: 'blue',
    title: 'Um contrato de serviços, vários clientes',
    body: 'Mantenha um único contrato para seus retainers e projetos. Cada cliente preenche a empresa, o escopo e o valor, e sua equipe recebe uma cópia assinada.',
  },
  {
    tag: 'Pequenas empresas',
    tagColor: 'green',
    title: 'Aluguéis, NDAs e papelada de contratação',
    body: 'Colete NDAs, contratos de aluguel e contratos de trabalho assinados por meio de um link, sem imprimir nem escanear.',
  },
]

// Section: comparison. Competitor names and facts are copied from the English page.
const compareTitle = [
  { text: 'Criador de contratos: ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester, Square, Jotform e Docusign', highlight: true, color: '#475467', bold: false },
]
const compareDescription =
  'Cada ferramenta parte de um ponto diferente. Escolha a que combina com o jeito como você já trabalha.'
const compareRows = [
  {
    tool: 'Formester',
    how: 'Seu cliente preenche um formulário e assina, e as respostas preenchem o PDF do seu contrato.',
    know: 'Criar o formulário e coletar assinaturas eletrônicas é grátis. O PDF preenchido e assinado exige o plano Business.',
  },
  {
    tool: 'Square Contracts',
    how: 'Crie e personalize contratos no painel da Square.',
    know: 'A Square anuncia a criação de contratos como gratuita. É feito para empresas que já usam a Square.',
  },
  {
    tool: 'Jotform',
    how: 'Comece por uma biblioteca de modelos de contrato e colete assinaturas com o Jotform Sign.',
    know: 'Uma biblioteca grande de modelos. Os limites de assinatura e de envio dependem do seu plano do Jotform.',
  },
  {
    tool: 'Docusign',
    how: 'Envie um documento escrito em outro lugar, adicione campos de assinatura e mande para assinar.',
    know: 'Feito para assinatura e gestão de contratos. O plano Personal inclui 5 envelopes por mês.',
  },
]

// Section: delivery. Each card is a real place in the app where the Connected PDF is sent or stored.
const deliveryTitle = [
  { text: 'Para onde vai o contrato ', highlight: false, color: '#475467', bold: false },
  { text: 'assinado', highlight: true, color: '#475467', bold: false },
]
const deliveryCards = [
  {
    tag: 'Cópia do cliente',
    tagColor: 'violet',
    title: 'Enviado por e-mail a quem assinou',
    body: 'Anexe o PDF do contrato à resposta automática, para que seu cliente receba a cópia assinada assim que enviar o formulário.',
    mockHtml: mockBox('Resposta automática', 'Seu contrato assinado está anexado'),
    link: lp('/features/autoresponder-email/'),
    linkText: 'E-mails de resposta automática (em inglês)',
  },
  {
    tag: 'Sua cópia',
    tagColor: 'blue',
    title: 'Enviado para sua caixa de entrada',
    body: 'Seu e-mail de notificação leva o mesmo PDF, com o nome tirado das respostas, para você arquivar junto com os dados do cliente.',
    mockHtml: mockBox('Nome do arquivo PDF', 'Contrato - @Nome do cliente'),
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'Notificações por e-mail (em inglês)',
  },
  {
    tag: 'Página de agradecimento',
    tagColor: 'green',
    title: 'Baixado na hora',
    body: 'Mostre um botão de download na página de agradecimento, para que seu cliente salve o contrato assinado logo depois de enviar.',
    mockHtml: mockBox('Página de agradecimento', 'Baixar PDF'),
  },
  {
    tag: 'Google Drive',
    tagColor: 'green',
    title: 'Arquivado no Google Drive',
    body: 'Salve cada contrato assinado em uma pasta do Drive, com uma subpasta por cliente, se quiser.',
    mockHtml: mockBox('Pasta do Drive', 'Contratos / @Empresa'),
    link: lp('/integrations/google-drive/'),
    linkText: 'Integração com o Google Drive (em inglês)',
  },
  {
    tag: 'Fluxos de trabalho',
    tagColor: 'amber',
    title: 'Revisado pela sua equipe',
    body: 'Adicione uma etapa de aprovação para alguém da equipe conferir o contrato assinado e, depois, uma etapa de Enviar e-mail que anexa o PDF.',
    mockHtml: `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('Aprovação', BRAND, BRAND_BG)}${pill('Enviar e-mail', '#175cd3', '#eff8ff')}</div>`,
    link: lp('/features/workflows/'),
    linkText: 'Fluxos de trabalho (em inglês)',
  },
  {
    tag: 'Respostas',
    tagColor: 'rose',
    title: 'Baixado depois, um ou vários',
    body: 'Cada envio assinado fica nas Respostas do seu formulário. Baixe o PDF de um contrato ou selecione vários e baixe todos juntos.',
    mockHtml: mockBox('Baixar PDFs', '12 envios selecionados'),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Formulário para PDF (em inglês)',
  },
]

// Section: AI. The AI form generator builds questions; Create with AI lays out the PDF around existing fields.
const aiTitle = [
  { text: 'Deixe a IA montar o formulário ', highlight: false, color: '#475467', bold: false },
  { text: 'e o layout', highlight: true, color: '#475467', bold: false },
]
const aiCards = [
  {
    tag: 'Criador de formulários com IA · Grátis',
    tagColor: 'violet',
    title: 'Descreva o contrato, receba o formulário',
    body: 'Escreva uma frase sobre o contrato. A IA adiciona as perguntas necessárias, como nomes, escopo, valor, datas, uma caixa de termos e um campo de assinatura. Edite o que quiser antes de compartilhar.',
    mockHtml: mockBox(
      'Descreva seu formulário',
      'Um contrato de design de sites para freelancer, com dados do cliente, escopo, valor, data de início e assinatura.',
    ),
    link: '#ai-form-builder',
    linkText: 'Experimente aqui em cima',
  },
  {
    tag: 'Criar com IA · Business',
    tagColor: 'blue',
    title: 'Descreva o documento, receba um primeiro layout',
    body: 'No Editor de PDF, a IA monta títulos, blocos de texto e uma caixa de assinatura, já ligados aos campos do seu formulário. Escreva ou confira você mesmo o texto do contrato.',
    mockHtml: mockBox(
      'Descreva seu PDF',
      'Um contrato de freelancer de uma página, com nosso logo, dados do cliente, o valor e uma linha de assinatura.',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Conheça o Editor de PDF (em inglês)',
  },
]

// Section: contract details the form can carry into the PDF.
const detailsTitle = [
  { text: 'Preencha as partes ', highlight: false, color: '#475467', bold: false },
  { text: 'que mudam', highlight: true, color: '#475467', bold: false },
]
const detailCards = [
  {
    tag: 'Preenchimento prévio',
    tagColor: 'violet',
    title: 'Envie com as condições já preenchidas',
    body: 'Já combinou valor e datas? Preencha essas respostas antes e compartilhe o link, para que seu cliente só adicione os próprios dados e assine.',
    mockHtml: mockBox('Link pré-preenchido', 'Valor: US$ 4.500 · Início: 3 nov'),
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Campos pré-preenchidos (em inglês)',
  },
  {
    tag: 'Cálculos',
    tagColor: 'blue',
    title: 'Valores que se somam',
    body: 'Um campo de cálculo chega ao total, como valor por hora vezes número de horas, e o resultado aparece impresso no contrato.',
    mockHtml: mockBox('Valor total', '@Valor × @Horas'),
    link: lp('/features/calculating-fields/'),
    linkText: 'Campos de cálculo (em inglês)',
  },
  {
    tag: 'Plano Business',
    tagColor: 'green',
    title: 'PDFs com assinatura digital',
    body: 'A configuração Assinar PDF adiciona um certificado digital do Formester a cada PDF de contrato, para que quem o receber veja de onde o arquivo veio.',
    mockHtml: mockBox('Assinar PDF', 'Ativado'),
  },
]

const testimonialsHeading = [
  { text: 'O que as equipes dizem ', highlight: false, color: '#475467', bold: false },
  { text: 'no G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'As opções de PDF e de envio por e-mail são sólidas e fáceis de usar. O suporte é incomparável!',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'O suporte deles é de primeira. Respondem rápido a qualquer dúvida e também ajudam com questões técnicas e na resolução de problemas.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Ter um só lugar para criar diferentes tipos de formulários e coletar respostas deixa essa parte do meu trabalho mais fácil.',
  },
]

const faqTitle = [{ text: 'Perguntas sobre o gerador de contratos', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Como fazer um contrato online?',
    body: 'Crie um formulário que peça os dados do contrato e uma assinatura, ou gere um com a IA. Depois, abra o Editor de PDF nesse formulário e envie o PDF do seu contrato, comece por um modelo ou crie um do zero. Posicione cada resposta na página e compartilhe o link do formulário. Sempre que um cliente preencher e assinar, o Formester cria o PDF do contrato preenchido.',
  },
  {
    id: 2,
    header: 'O que é um gerador de contratos online?',
    body: 'Um gerador de contratos online é uma ferramenta para criar um contrato no navegador e colher a assinatura. No Formester, o gerador de contratos é um formulário: seu cliente preenche os dados e desenha a assinatura eletrônica, e cada envio preenche o PDF do seu contrato. Você configura o texto do contrato uma vez e o reutiliza para cada cliente.',
  },
  {
    id: 3,
    header: 'Posso fazer um contrato de graça?',
    body: 'Sim, você pode começar de graça. No plano gratuito, você pode criar o formulário do contrato, gerá-lo com a IA e coletar assinaturas eletrônicas. Transformar cada resposta assinada em um PDF de contrato preenchido exige o plano Business. O preço atual está na página de preços.',
  },
  {
    id: 4,
    header: 'Que tipos de contrato posso fazer?',
    body: 'Qualquer contrato em que a outra pessoa preenche os dados e assina. Há modelos com o PDF pronto para trabalho freelancer, web design, NDAs, parcerias, emprego, fotografia, construção e orçamentos. Para um contrato de aluguel, envie o seu próprio PDF e conecte-o a um formulário.',
  },
  {
    id: 5,
    header: 'Como os clientes assinam o contrato?',
    body: 'Eles desenham uma assinatura eletrônica no campo de assinatura do formulário, com o mouse, o touchpad ou o dedo, no celular ou no computador. A assinatura eletrônica aparece então na caixa de assinatura do PDF do contrato.',
  },
  {
    id: 6,
    header: 'Um contrato assinado online tem validade jurídica?',
    body: 'As assinaturas eletrônicas costumam ser aceitas em contratos do dia a dia em muitos países, por exemplo pela ESIGN Act dos EUA e pelas regras eIDAS da UE. O Formester guarda cada assinatura com o horário do envio e o endereço IP. Os requisitos variam conforme o tipo de documento e o país, então consulte um advogado em qualquer caso de maior risco.',
  },
  {
    id: 7,
    header: 'Posso usar meu próprio contrato?',
    body: 'Sim. Escolha “Enviar PDF” no Editor de PDF e seu contrato vira a base do modelo. Depois, arraste cada campo do formulário até a linha onde a resposta deve aparecer, inclusive a assinatura.',
  },
  {
    id: 8,
    header: 'A IA pode escrever um contrato para mim?',
    body: 'A IA monta o formulário do contrato para você e, no Editor de PDF, o “Criar com IA” cria um primeiro rascunho do documento em volta dos campos do seu formulário. Ela não dá aconselhamento jurídico, então escreva ou revise você mesmo o texto do contrato e peça a um advogado que confira o que for importante.',
  },
  {
    id: 9,
    header: 'Em que formato fica o contrato pronto?',
    body: 'Todo contrato assinado é um PDF. Você pode dar nome a cada arquivo a partir das respostas, como “Contrato - Nome do cliente”, e no plano Business pode adicionar um certificado digital do Formester a cada PDF.',
  },
  {
    id: 11,
    header: 'Posso fazer um contrato falso ou de exemplo?',
    body: 'Sim, para praticar. Abra um modelo, preencha com nomes e valores inventados e teste o fluxo inteiro, incluindo a assinatura e o PDF. Mesmo assim, um contrato de exemplo não é um acordo jurídico. Não apresente um contrato falso como verdadeiro a ninguém. Para um contrato que você vai usar de verdade, comece por um modelo, preencha as condições reais e peça a um advogado que o revise.',
  },
  {
    id: 10,
    header: 'Onde ficam guardados os contratos assinados?',
    body: 'Cada envio assinado fica nas Respostas do seu formulário, e você pode baixar o PDF do contrato por lá a qualquer momento. Também é possível enviar o PDF por e-mail para você e seu cliente e salvar uma cópia no Google Drive.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver preços', type: 'White', showArrow: false },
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
    name: 'Gerador de contratos do Formester',
    inLanguage: 'pt',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free: criar o formulário do contrato e coletar assinaturas eletrônicas',
        price: '0',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Business: PDFs de contrato assinados',
        price: businessYearly.price.replace('$', ''),
        priceCurrency: 'USD',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Gerador de contratos', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'pt',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/contract-generator.global.css"></style>

<style scoped src="../assets/css/pages/contract-generator.css"></style>
