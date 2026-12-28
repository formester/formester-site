<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Criar questionário grátis"
      placeholder="Descreva seu questionário, cole suas perguntas ou adicione um PDF ou uma imagem…"
      suggestionsTitle="Experimente um dos mais pedidos"
      :templatesUrl="lp('/templates/categories/survey-forms/')"
      templatesText="Prefere um pronto? Veja os modelos de questionário (em inglês)"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <FeatureShowcase
      description="Comece com um prompt, um arquivo, um modelo ou um questionário em branco. Depois, siga estes quatro passos."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Você pode criar, compartilhar e analisar um questionário sem pagar nada. Veja o que o plano gratuito inclui e o que é pago."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-types" aria-labelledby="fmstr-cmp-question-types-heading">
            <div class="fmstr-cmp-question-types__inner">
              <header class="fmstr-cmp-question-types__header">
                <span class="fmstr-cmp-question-types__eyebrow">Tipos de pergunta</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  Tipos de pergunta e quando usar cada um
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  Escolha o tipo que combina com a resposta de que você precisa. A IA pode usar todos: texto curto e
                  longo, escolha única e múltipla escolha, escolha por imagem, lista suspensa, escala de avaliação,
                  avaliação por estrelas, ordenação, matriz, número, data,
                  <a :href="lp('/features/file-upload-forms/')">upload de arquivos</a> e
                  <a :href="lp('/features/electronic-signature/')">assinatura</a>.
                </p>
              </header>

              <div class="fmstr-cmp-question-types__grid">
                <article v-for="type in questionTypes" :key="type.title" class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon"
                    :class="`fmstr-cmp-question-types__icon--${type.color}`"
                    aria-hidden="true"
                  >
                    <component :is="type.icon" :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">{{ type.title }}</h3>
                  <p class="fmstr-cmp-question-types__desc">{{ type.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <ThreeColBenefits
      description="Adapte o questionário a quem vai responder e leve-o até onde essas pessoas estão."
      :title="designTitle"
      :itemList="designItems"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Todas as respostas ficam guardadas na sua conta do Formester. Leia por lá ou envie para as ferramentas que você já usa."
      :title="answersTitle"
      :itemList="answersItems"
      class="page-component-item"
    />

    <TemplateSection
      slug="questionnaire-maker"
      description="Comece com um dos mais de 70 modelos gratuitos de pesquisa e questionário e depois mude as perguntas como precisar. Os modelos estão em inglês."
      :title="templatesTitle"
      :button="templatesButton"
      :specificTemplate="templates"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-who-builds-questionnaires"
            aria-labelledby="fmstr-cmp-who-builds-questionnaires-heading"
          >
            <div class="fmstr-cmp-who-builds-questionnaires__inner">
              <header class="fmstr-cmp-who-builds-questionnaires__header">
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">Quem cria com o Formester</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  Quem cria questionários com o Formester
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">
                  Cada cartão leva a um modelo em inglês que você pode copiar e editar.
                </p>
              </header>

              <div class="fmstr-cmp-who-builds-questionnaires__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">{{ team.title }}</h3>
                  <MarkdownContent :content="team.desc" class="fmstr-cmp-who-builds-questionnaires__desc" />
                  <a class="fmstr-cmp-who-builds-questionnaires__cta" :href="lp(team.path)">
                    {{ team.cta }}
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Privacidade e propriedade dos dados</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Os dados do seu questionário são seus. Não treinamos IA com eles.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      Seus prompts, arquivos, perguntas e respostas são dados seus. Nosso Data Processing Addendum (DPA)
                      diz que não os usamos para treinar modelos de IA, veicular anúncios ou fazer marketing.
                    </p>
                    <p>
                      Os dados são criptografados em repouso e enviados por TLS. Formester segue o GDPR, o UK GDPR e a
                      CCPA. Ainda não temos as certificações SOC 2 e ISO 27001. Para dados de saúde, assinamos um BAA de
                      HIPAA no <a :href="lp('/enterprise/')">plano Enterprise</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">Seção 4.4 do DPA</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">
                    “Formester não usará os Dados do Cliente para fins de análise, publicidade, marketing ou treinamento
                    de modelos de inteligência artificial ou aprendizado de máquina, exceto quando estritamente
                    necessário para prestar os Serviços.”
                  </blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">
                    Data Processing Addendum (DPA) do Formester. Traduzido do inglês.
                  </p>
                  <div class="fmstr-cmp-qm-privacy__links">
                    <a :href="lp('/dpa/')">Ler o DPA →</a>
                    <a :href="lp('/security/')">Visão geral de segurança →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">Questionário ou pesquisa?</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Questionário, pesquisa ou formulário: qual é a diferença?
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  Muita gente usa as três palavras para a mesma coisa. A diferença mostra por qual modelo começar. Leia
                  mais em <a :href="lp('/blog/survey-vs-questionnaire/')">pesquisa ou questionário (em inglês)</a> ou
                  compare opções no nosso guia com os
                  <a :href="lp('/blog/best-questionnaire-software/')">melhores softwares de questionário (em inglês)</a
                  >.
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">Questionário</th>
                      <th>Pesquisa</th>
                      <th>Formulário</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in compareRows" :key="row.label">
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">{{ row.label }}</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">{{ row.questionnaire }}</td>
                      <td>{{ row.survey }}</td>
                      <td>{{ row.form }}</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Comece por aqui</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a :href="lp('/templates/categories/survey-forms/')">Modelos de questionário (em inglês)</a>
                      </td>
                      <td><a :href="lp('/ai-survey-generator/')">Gerador de pesquisas com IA</a></td>
                      <td>
                        <a :href="lp('/ai-form-generator/') + '#ai-form-builder'">Gerador de formulários com IA</a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">
                Por exemplo, uma ficha de histórico médico é um questionário. Um estudo que aplica essa ficha a 400
                pacientes é uma pesquisa. Uma página para marcar uma consulta médica é um formulário.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Perguntas frequentes" :faqList="faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import MarkdownContent from '@/components/MarkdownContent.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBeaker from '@/components/icons/IconBeaker.vue'
import IconCalendarBlank from '@/components/icons/IconCalendarBlank.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconListDots from '@/components/icons/IconListDots.vue'
import IconMessageSquare from '@/components/icons/IconMessageSquare.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconSquareCheck from '@/components/icons/IconSquareCheck.vue'
import IconTarget from '@/components/icons/IconTarget.vue'
import IconUsersDuo from '@/components/icons/IconUsersDuo.vue'
import { USER_COUNT } from '@/constants/userCount.pt'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/questionario-online/'
const TITLE = 'Questionário online grátis com IA | Formester'
const DESCRIPTION =
  'Crie um questionário online grátis. Descreva o que precisa ou envie um PDF, e a IA escreve as perguntas. Questionários e respostas ilimitados no plano Free.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [{ text: 'Crie seu questionário online grátis', highlight: false, color: '#000000' }]
const heroDescription =
  'Descreva o que você quer perguntar, cole perguntas que você já tem ou envie um PDF ou uma imagem. Nosso gerador de questionários com IA monta um rascunho que você pode editar e depois compartilhar por link, QR code ou no seu site. O plano gratuito não tem limite de questionários nem de respostas.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    icon: 'graduation-cap',
    label: 'Feedback dos alunos sobre o semestre',
    text: 'Crie um questionário de feedback dos alunos sobre este semestre, com escalas de avaliação e uma pergunta aberta.',
  },
  {
    icon: 'stethoscope',
    label: 'Ficha de admissão com histórico médico',
    text: 'Crie um questionário de admissão de pacientes com sintomas, histórico médico e dados de contato.',
  },
  {
    icon: 'flask-conical',
    label: 'Pesquisa anônima com consentimento',
    text: 'Crie um questionário anônimo para o meu projeto de pesquisa, com uma pergunta de consentimento e itens em escala Likert.',
  },
  {
    icon: 'users',
    label: 'Carga de trabalho e apoio à equipe',
    text: 'Crie uma pesquisa anônima com funcionários sobre carga de trabalho, apoio da equipe e crescimento, com escalas de avaliação.',
  },
  {
    icon: 'shopping-bag',
    label: 'Pesquisa de mercado para um novo produto',
    text: 'Crie um questionário de pesquisa de mercado sobre um novo produto: quem compra, com que frequência e qual preço parece justo.',
  },
  {
    icon: 'smile',
    label: 'Satisfação do cliente, de 0 a 10',
    text: 'Crie uma pesquisa de satisfação do cliente com uma pergunta de recomendação de 0 a 10 e um campo aberto para comentários.',
  },
]
const heroFooterItems = [
  { text: 'Plano gratuito, sem cartão de crédito' },
  { text: 'Sem programação' },
  { text: `Mais de ${USER_COUNT} usuários confiam no Formester` },
]

const trustbadgesTitle = [
  {
    text: `Mais de ${USER_COUNT} empresas no mundo todo confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Same shape as the CMS media fields FeatureShowcase and ThreeColBenefits read.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Como criar um questionário online grátis', highlight: false }]
const steps = [
  {
    id: 493,
    title: 'Comece com IA ou com um modelo',
    description_markdown: `Descreva seu questionário, cole perguntas que você já tem ou [envie um PDF](${lp('/features/convert-pdf-to-fillable-form/')}) ou uma imagem. A IA escreve um rascunho com os tipos de pergunta adequados, como escalas de avaliação para opiniões e opções para fatos. Você também pode escolher um modelo ou começar do zero.`,
    cardImage: strapiImage(`${S3}Component_934_f8fc4b4797.png`, 'Abrir a aba “Criar com IA” no Formester', 682, 521),
  },
  {
    id: 491,
    title: 'Edite as perguntas',
    description_markdown: `Reescreva, reordene ou exclua qualquer pergunta. Adicione os tipos que faltaram no rascunho, como uma pergunta de ordenação ou uma matriz. Depois, [adicione seu logo e escolha um tema](${lp('/features/branding-kit/')}) para que o questionário fique com a cara da sua marca.`,
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg`,
      'Descrever o formulário',
      682,
      521,
    ),
  },
  {
    id: 498,
    title: 'Visualize e teste',
    description_markdown: `Abra a pré-visualização e responda você mesmo, no celular e no notebook. Marque as perguntas obrigatórias. Você também pode [limitar o número de respostas ou definir uma data de encerramento](${lp('/features/form-limiter/')}).`,
    cardImage: strapiImage(`${S3}Component_942_1cfab7e277.png`, 'Adicionar suas perguntas (opcional)', 682, 521),
  },
  {
    id: 492,
    title: 'Compartilhe e leia as respostas',
    description:
      'Publique e depois compartilhe o link, imprima o QR code ou incorpore o questionário no seu site. As respostas aparecem no seu painel à medida que as pessoas enviam, com um gráfico para cada pergunta.',
    cardImage: strapiImage(`${S3}Component_931_6d1d4e253f.png`, 'Personalizar o formulário', 682, 521),
  },
]

const freeTitle = [{ text: 'O que é grátis no criador de questionários do Formester', highlight: false }]
const freeItems = [
  {
    id: 9001,
    title: 'Questionários e respostas ilimitados',
    icon: 'infinity',
    description:
      'Crie quantos questionários precisar e receba quantas respostas chegarem. Também não há limite de perguntas por questionário.',
  },
  {
    id: 9002,
    title: 'IA que lê seus arquivos',
    icon: 'scan-text',
    description:
      'Crie 2 questionários por dia com IA. Envie um PDF ou uma imagem (PNG, JPG, GIF ou WebP) de até 10 MB, e a IA transforma o arquivo em perguntas.',
  },
  {
    id: 9003,
    title: 'Todos os tipos de pergunta',
    icon: 'list-checks',
    description:
      'Escalas de avaliação, ordenação, matrizes, escolha por imagem, upload de arquivos e assinaturas estão todos no plano gratuito.',
  },
  {
    id: 9004,
    title: 'Compartilhamento e relatórios',
    icon: 'share-2',
    description:
      'Compartilhe por link, QR code ou no seu site. Veja um gráfico para cada pergunta, onde as pessoas desistem, e baixe as respostas em um arquivo CSV.',
  },
  {
    id: 9005,
    title: 'Integrações',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Envie as respostas para uma planilha do Google Sheets e para o [Slack](${lp('/integrations/slack/')}), o [Notion](${lp('/integrations/notion/')}), o Mailchimp ou o Zapier.`,
  },
  {
    id: 9006,
    title: 'O que exige um plano pago',
    icon: 'crown',
    description_markdown: `Saltos entre páginas, regras E/OU e a remoção da marca do Formester começam no [plano Personal](${lp('/pricing/')}). [Ver respostas não finalizadas](${lp('/features/partial-submissions/')}) e exportar em PDF fazem parte do Business.`,
  },
]

const designTitle = [{ text: 'Lógica, design e compartilhamento', highlight: false }]
// The icons are decorative, so the alt text falls back to each card's title.
const designItems = [
  {
    id: 9101,
    title: 'Lógica que oculta perguntas',
    description_markdown: `[Mostre ou oculte perguntas](${lp('/features/conditional-logic/')}) com base nas respostas anteriores, para que cada pessoa veja só o que se aplica a ela. Isso está no plano Free. O plano Personal acrescenta saltos entre páginas e regras E/OU, e nele você também pode pedir que a IA crie as regras para você.`,
    cardImage: strapiImage(`${S3}flexible_289850105c.svg`, '', 69, 69),
  },
  {
    id: 9102,
    title: 'Sua marca, em qualquer plano',
    description:
      'Adicione seu logo e escolha um tema. Mostre uma pergunta por vez com questionários em formato de cartões, fáceis de responder no celular. A remoção da marca do Formester começa no Personal.',
    cardImage: strapiImage(`${S3}legal_document_signatures_3d7c2e2658.svg`, '', 69, 69),
  },
  {
    id: 9103,
    title: 'Compartilhe onde as pessoas estão',
    description_markdown: `Compartilhe um link, [imprima um QR code](${lp('/features/qr-code-generator/')}) para uma sala ou um panfleto, ou [incorpore o questionário](${lp('/features/embed-forms/')}) no seu site. Encerre em uma data definida ou depois de um número definido de respostas.`,
    cardImage: strapiImage(`${S3}connected_cefd076a47.svg`, '', 69, 69),
  },
]

const answersTitle = [{ text: 'Veja e use as respostas', highlight: false }]
const answersItems = [
  {
    id: 9201,
    title: 'Um gráfico para cada pergunta',
    description_markdown: `Cada pergunta ganha [o próprio gráfico](${lp('/features/form-analytics/')}), para você ver de relance como as pessoas responderam. Os dados de abandono mostram a pergunta em que as pessoas param.`,
    cardImage: strapiImage(`${S3}robust_analytics_cd40e12719.svg`, '', 69, 68),
  },
  {
    id: 9202,
    title: 'Baixe ou sincronize as respostas',
    description_markdown: `Baixe todas as respostas em um arquivo CSV para Excel, SPSS ou R. Ou envie as novas respostas para o [Google Sheets](${lp('/integrations/google-sheets/')}) assim que chegarem.`,
    cardImage: strapiImage(`${S3}integrations_f083da9aaf.svg`, '', 69, 69),
  },
  {
    id: 9203,
    title: 'Aja a partir de cada resposta',
    description_markdown: `[Receba um e-mail quando alguém enviar](${lp('/features/email-notification-for-form-submission/')}), publique as respostas no Slack ou [inicie um fluxo de trabalho](${lp('/features/workflows/')}). O [Zapier](${lp('/integrations/zapier/')}) e os webhooks conectam o Formester a milhares de outros apps.`,
    cardImage: strapiImage(`${S3}payment_processing_3f1b353410.svg`, '', 68, 68),
  },
]

const questionTypes = [
  {
    icon: IconChartColumns,
    color: 'blue',
    title: 'Escala de avaliação',
    desc: 'Use para medir quanto alguém concorda ou quão satisfeito está. Uma escala de 5 pontos é fácil de responder. Mantenha os rótulos equilibrados, com tantos pontos positivos quanto negativos.',
  },
  {
    icon: IconSquareCheck,
    color: 'green',
    title: 'Escolha única e múltipla escolha',
    desc: 'Use para fatos e categorias fixas, como faixa etária ou quais recursos alguém usa. São rápidas de responder e fáceis de mostrar em gráficos. No celular, mantenha a lista curta.',
  },
  {
    icon: IconPen,
    color: 'orange',
    title: 'Texto aberto',
    desc: 'Use quando você quer respostas com as palavras das próprias pessoas ou quando ainda não conhece as opções. Cada uma dá trabalho para responder, então use poucas por questionário.',
  },
  {
    icon: IconListDots,
    color: 'violet',
    title: 'Ordenação',
    desc: 'Use quando você precisa saber o que importa mais entre várias opções. As pessoas arrastam as opções para colocá-las em ordem, então limite a lista a umas cinco.',
  },
]

// desc is Markdown, so the cards can link inside the text.
const teams = [
  {
    icon: IconBeaker,
    title: 'Pesquisadores de mercado',
    desc: 'Pesquisas de reconhecimento de marca, testes de conceito de produto e estudos de segmentos de clientes. Use escalas de avaliação e matrizes e depois baixe as respostas em um arquivo CSV.',
    cta: 'Modelo de pesquisa de mercado',
    path: '/templates/market-research-survey-701/',
  },
  {
    icon: IconUsersDuo,
    title: 'RH e gestão de pessoas',
    desc: 'Pesquisas de engajamento, acompanhamento de onboarding, entrevistas de desligamento e feedback de treinamentos. Leia os resultados de cada pergunta à medida que as respostas chegam.',
    cta: 'Modelo de engajamento',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageSquare,
    title: 'Sucesso do cliente',
    desc: `[NPS (em inglês)](${lp('/blog/how-to-make-a-net-promoter-score-survey/')}), CSAT e acompanhamento depois de um chamado de suporte. Envie um e-mail para os clientes satisfeitos e outro para os insatisfeitos, de acordo com a nota.`,
    cta: 'Modelo de CSAT',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconTarget,
    title: 'Marketing e geração de leads',
    desc: `Questionários de qualificação de leads e de preferências de conteúdo. Adicione uma [pontuação calculada](${lp('/features/calculating-fields/')}) para classificar os leads e envie as respostas para o [Mailchimp](${lp('/integrations/mailchimp/')}) ou o seu CRM.`,
    cta: 'Modelos de geração de leads',
    path: '/templates/categories/lead-generation/',
  },
  {
    icon: IconCalendarBlank,
    title: 'Equipes de eventos e operações',
    desc: 'Perguntas antes do evento, feedback das sessões e pesquisas depois dele. Imprima um QR code para que as pessoas respondam pelo celular no local.',
    cta: 'Modelo de feedback de evento',
    path: '/templates/event-feedback-survey-698/',
  },
  {
    icon: IconMortarboard,
    title: 'Pesquisadores acadêmicos e estudantes',
    desc: 'Questionários para trabalhos de disciplina, pesquisa de campo para TCC ou dissertação e feedback de aulas. O plano gratuito não tem limite de respostas, e as respostas podem ser baixadas em CSV para SPSS ou R.',
    cta: 'Modelos de avaliação',
    path: '/templates/categories/analysis-and-assessment/',
  },
]

const templatesTitle = [{ text: 'Modelos de questionário grátis', highlight: false }]
const templatesButton = { link: lp('/templates/categories/survey-forms/'), text: 'Mais modelos' }
const templates = [
  { text: 'client-onboarding-questionnaire' },
  { text: 'interview-questionnaire-form-31420' },
  { text: 'medical-questionnaire-25366' },
]

const testimonialsHeading = [{ text: 'O que os clientes do Formester dizem', highlight: false }]
// Translated from the English reviews on pages/questionnaire-maker.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },
]

const compareRows = [
  {
    label: 'O que é',
    questionnaire: 'A lista de perguntas.',
    survey: 'O estudo completo: quem você entrevista, quantas pessoas e o que as respostas mostram.',
    form: 'Uma página que coleta dados para uma tarefa.',
  },
  {
    label: 'Serve para',
    questionnaire: 'Descobrir opiniões, hábitos e fatos sobre as pessoas.',
    survey: 'Tirar conclusões sobre um grupo maior.',
    form: 'Cadastros, reservas, candidaturas e pagamentos.',
  },
]

const faqList = [
  {
    header: 'Como posso criar meu próprio questionário online grátis?',
    body: 'Digite o que você quer perguntar na caixa no topo desta página ou adicione um PDF ou uma imagem com perguntas que você já tem. A IA monta um rascunho que você pode editar, ou você pode começar com um modelo. O plano gratuito do Formester tem questionários e respostas ilimitados, e não é preciso cartão de crédito. Quando estiver pronto, compartilhe por link, QR code ou no seu site.',
  },
  {
    header: 'Um gerador de questionários com IA consegue criar um questionário a partir do meu tema ou PDF?',
    body: 'Sim. Descreva o tema e quem vai responder, e o gerador de questionários com IA do Formester escreve as perguntas e escolhe um tipo para cada uma. Você também pode enviar um PDF ou uma foto de um questionário em papel, e a IA o transforma em um questionário online. Leia o rascunho e edite antes de compartilhar.',
  },
  {
    header: 'O ChatGPT consegue criar uma pesquisa?',
    body: 'O ChatGPT consegue escrever perguntas de pesquisa em texto, mas não consegue colocá-las online nem coletar respostas. Cole essas perguntas na caixa de IA do Formester e ele as transforma em um questionário que as pessoas podem preencher.',
  },
  {
    header: 'Que app posso usar para criar um questionário?',
    body: 'Você pode usar o Formester no navegador, sem instalar nada. As pessoas podem responder em qualquer celular ou computador. Outros criadores de formulários online também servem, como o Google Forms ou o Typeform.',
  },
  {
    header: 'O Formester tem lógica para pular perguntas?',
    body: 'Sim. Em todos os planos, as regras mostram ou ocultam perguntas com base nas respostas anteriores, para que cada pessoa veja só o que se aplica a ela. Você pode pular páginas inteiras a partir do plano Personal.',
  },
  {
    header: 'Qual é a diferença entre questionário e pesquisa?',
    body: 'O questionário é a lista de perguntas. A pesquisa é o estudo completo que usa esse questionário: quem você entrevista, quantas pessoas e o que as respostas mostram. Uma ficha de histórico médico é um questionário, e um estudo que aplica essa ficha a 400 pacientes é uma pesquisa.',
  },
  {
    header: 'Meus dados são usados para treinar IA?',
    body: 'Não. Nosso Data Processing Addendum (DPA) diz que não usamos suas perguntas nem suas respostas para treinar modelos de IA, veicular anúncios ou fazer marketing.',
  },
]

// Only the first button renders; without a link it opens the Portuguese sign-up.
const cta = {
  title: [{ text: 'Crie seu questionário grátis' }],
  description:
    'O plano gratuito tem questionários e respostas ilimitados, todos os tipos de pergunta e o criador com IA. Sem cartão de crédito.',
  buttons: [{ text: 'Comece grátis' }],
}

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'questionário online, criar questionário, criar questionário online grátis, questionário com IA, formulário de pesquisa, escala Likert, criar formulário online',
    },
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
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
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
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle[0].text,
      description: DESCRIPTION,
      inLanguage: 'pt',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
        { '@type': 'ListItem', position: 2, name: 'Questionário online', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Criador de questionários do Formester',
      inLanguage: 'pt',
      description:
        'Criador de questionários online com IA, modelos e relatórios de respostas. O plano Free tem questionários ilimitados, respostas ilimitadas, todos os tipos de pergunta e lógica básica. A lógica avançada começa no plano Personal.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/pt/precos/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingIncrement: 'P1M',
          },
        }),
      })),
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
      '@id': `${PAGE_URL}#faq`,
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

<style scoped src="../assets/css/pages/questionnaire-maker.css"></style>
