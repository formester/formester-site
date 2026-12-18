<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Gerar meu quiz"
      placeholder="Fotossíntese para o 8º ano: 10 perguntas de múltipla escolha com explicações"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      description="Crie quizzes com confiança. Formester tem ótimas avaliações nas principais plataformas de reviews pelo gerador de quiz com IA, pela facilidade de uso e pela correção automática."
      :title="trustbadgesTitle"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Entradas, tipos de pergunta e todos os lugares para onde o seu quiz vai
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  O que você pode enviar, o que sai e onde o quiz pode ficar.
                </p>
              </header>
              <div class="fmstr-cmp-inputs-question-types__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <p class="fmstr-cmp-inputs-question-types__desc">{{ row.desc }}</p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs-question-types__pill">{{
                        pill
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-quality" aria-labelledby="fmstr-cmp-question-quality-heading">
            <div class="fmstr-cmp-question-quality__container">
              <div class="fmstr-cmp-question-quality__inner">
                <div class="fmstr-cmp-question-quality__text">
                  <span class="fmstr-cmp-question-quality__eyebrow">Qualidade das perguntas</span>
                  <h2 id="fmstr-cmp-question-quality-heading" class="fmstr-cmp-question-quality__heading">
                    O modelo escreve o primeiro rascunho. Você publica a versão final.
                  </h2>
                  <div class="fmstr-cmp-question-quality__body">
                    <p>
                      Formester usa o Google Gemini, baseia cada pergunta no conteúdo que você enviou, mostra o trecho
                      de origem ao lado de cada pergunta durante a revisão, sinaliza qualquer resposta que o modelo
                      marcou como correta quando o texto de origem é ambíguo e não trava nada até você clicar em
                      Publish. O conteúdo que você envia não é usado para treinar nenhum modelo de terceiros. A revisão
                      não é opcional, e isso é proposital.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-question-quality__card">
                  <span class="fmstr-cmp-question-quality__pill">Por que a revisão importa</span>
                  <blockquote class="fmstr-cmp-question-quality__quote">
                    “Itens de prova gerados por IA precisam de revisão humana antes do uso.”
                  </blockquote>
                  <hr class="fmstr-cmp-question-quality__divider" />
                  <p class="fmstr-cmp-question-quality__cite">
                    <IconShield :size="14" />
                    <span
                      >Pesquisas independentes mostram de forma consistente que perguntas geradas por IA precisam de
                      revisão humana antes de serem usadas com alunos ou participantes de treinamento. O fluxo de
                      revisão do Formester torna essa etapa o padrão, não algo deixado para depois.</span
                    >
                  </p>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  Como criar um quiz em menos de um minuto
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Quatro passos do zero até um quiz pronto para enviar.
                </p>
              </header>
              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article v-for="(step, i) in buildSteps" :key="step.title" class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">{{ step.title }}</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">{{ step.desc }}</p>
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
          <section
            class="fmstr-cmp-why-teams-pick-formester"
            aria-labelledby="fmstr-cmp-why-teams-pick-formester-heading"
          >
            <div class="fmstr-cmp-why-teams-pick-formester__inner">
              <header class="fmstr-cmp-why-teams-pick-formester__header">
                <h2 id="fmstr-cmp-why-teams-pick-formester-heading" class="fmstr-cmp-why-teams-pick-formester__heading">
                  Por que as equipes escolhem o Formester entre dez outros criadores de quiz com IA
                </h2>
                <p class="fmstr-cmp-why-teams-pick-formester__subhead">
                  Gerar o quiz é a parte fácil. O motivo para ficar é o que vem depois.
                </p>
              </header>
              <div class="fmstr-cmp-why-teams-pick-formester__grid">
                <article v-for="card in whyCards" :key="card.title" class="fmstr-cmp-why-teams-pick-formester__card">
                  <span
                    class="fmstr-cmp-why-teams-pick-formester__icon"
                    :class="`fmstr-cmp-why-teams-pick-formester__icon--${card.color}`"
                    aria-hidden="true"
                  >
                    <component :is="card.icon" :size="card.size || 22" />
                  </span>
                  <h3 class="fmstr-cmp-why-teams-pick-formester__title">{{ card.title }}</h3>
                  <p class="fmstr-cmp-why-teams-pick-formester__desc">{{ card.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Para quem é"
      description="Feito para quem precisa de quizzes rápidos, confiáveis e profissionais sem trabalho manual."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-start-from-template" aria-labelledby="fmstr-cmp-start-from-template-heading">
            <div class="fmstr-cmp-start-from-template__inner">
              <header class="fmstr-cmp-start-from-template__header">
                <h2 id="fmstr-cmp-start-from-template-heading" class="fmstr-cmp-start-from-template__heading">
                  Comece com um modelo de quiz
                </h2>
                <p class="fmstr-cmp-start-from-template__sub">
                  Todos os modelos abaixo são totalmente editáveis. Troque as perguntas, mude a pontuação e aplique a
                  sua marca com um clique. Os modelos estão em inglês.
                </p>
              </header>
              <div class="fmstr-cmp-start-from-template__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  class="fmstr-cmp-start-from-template__card"
                  :href="lp(template.path)"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <component :is="template.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">{{ template.name }}</span>
                  <ArrowRight :size="16" class="fmstr-cmp-start-from-template__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-ai-vs-traditional" aria-labelledby="fmstr-cmp-ai-vs-traditional-heading">
            <div class="fmstr-cmp-ai-vs-traditional__inner">
              <header class="fmstr-cmp-ai-vs-traditional__header">
                <h2 id="fmstr-cmp-ai-vs-traditional-heading" class="fmstr-cmp-ai-vs-traditional__heading">
                  Criador de quiz com IA ou o jeito tradicional
                </h2>
                <p class="fmstr-cmp-ai-vs-traditional__sub">
                  Quando a IA vale a pena e quando um criador de arrastar e soltar ainda é melhor.
                </p>
              </header>
              <div class="fmstr-cmp-ai-vs-traditional__table-wrap">
                <table class="fmstr-cmp-ai-vs-traditional__table">
                  <thead>
                    <tr>
                      <th>Tarefa</th>
                      <th class="fmstr-cmp-ai-vs-traditional__th--us">Criador de quiz com IA do Formester</th>
                      <th>Criador de quiz tradicional</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in comparisonRows" :key="row.label">
                      <td class="fmstr-cmp-ai-vs-traditional__row-label">{{ row.label }}</td>
                      <td class="fmstr-cmp-ai-vs-traditional__us-cell">{{ row.ai }}</td>
                      <td>{{ row.manual }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-ai-vs-traditional__caption">
                Os dois estão no Formester. Comece um quiz com IA, edite à mão ou deixe a IA de lado e crie do zero. O
                painel é o mesmo em qualquer caso.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp-developers" aria-labelledby="fmstr-cmp-api-mcp-developers-heading">
            <div class="fmstr-cmp-api-mcp-developers__inner">
              <header class="fmstr-cmp-api-mcp-developers__header">
                <span class="fmstr-cmp-api-mcp-developers__eyebrow">Para desenvolvedores e agentes de IA</span>
                <h2 id="fmstr-cmp-api-mcp-developers-heading" class="fmstr-cmp-api-mcp-developers__heading">
                  Os dados do seu quiz, prontos para a IA que você já usa
                </h2>
                <p class="fmstr-cmp-api-mcp-developers__sub">
                  Conecte o Claude, o ChatGPT ou qualquer agente de IA direto aos seus envios. Ou use a API REST e puxe
                  o que você precisa.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp-developers__grid">
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge">Conecte qualquer agente de IA</span>
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">
                    Servidor MCP para Claude, ChatGPT e qualquer modelo compatível com MCP
                  </h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Formester oferece um servidor MCP que qualquer modelo compatível com MCP consegue ler com uma única
                    conexão. Faça perguntas em linguagem comum: “Mostre todo mundo que tirou menos de 60% no quiz de
                    onboarding desta semana”, “Qual pergunta os alunos mais erraram?”, “Resuma o feedback dos envios do
                    treinamento de ontem”. Sem exportar CSV, sem copiar e colar, sem código de integração.
                  </p>
                  <a
                    class="fmstr-cmp-api-mcp-developers__cta"
                    href="https://docs.formester.com/formester-mcp-server.html"
                  >
                    Guia do servidor MCP (em inglês)
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge fmstr-cmp-api-mcp-developers__badge--alt"
                    >API REST v2</span
                  >
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">Ou crie direto na API REST</h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Token self-service</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Escopo da organização</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Plano Business ou superior</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Escopo de toda a organização, token self-service em dois cliques em app.formester.com/api e acesso
                    completo de leitura a formulários e envios. A v1 continua disponível para integrações antigas por
                    formulário, mas novos projetos devem começar na v2.
                  </p>
                  <a class="fmstr-cmp-api-mcp-developers__cta" href="https://docs.formester.com/formester-api.html">
                    Documentação da API (em inglês)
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
          <section class="fmstr-cmp-privacy-data-ownership" aria-labelledby="fmstr-cmp-privacy-data-ownership-heading">
            <div class="fmstr-cmp-privacy-data-ownership__container">
              <div class="fmstr-cmp-privacy-data-ownership__inner">
                <div class="fmstr-cmp-privacy-data-ownership__text">
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">Privacidade e propriedade dos dados</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Seu conteúdo não é usado para treinar nenhuma IA. Nem a sua, nem a nossa, nem a de terceiros.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Quando você envia um PDF, cola um prompt ou gera um quiz, esse conteúdo é usado para gerar o seu
                      quiz e mais nada. Conforme a seção 4.4 do nosso DPA, Formester não usa os Dados do Cliente para
                      análise, publicidade, marketing ou treinamento de produtos. A integração com o Google Gemini que
                      usamos nos recursos de IA segue o mesmo limite.
                    </p>
                    <p>
                      Criptografia em trânsito e em repouso, hospedagem no Heroku e na AWS, backups automáticos
                      criptografados com retenção de 90 dias e exclusão completa dos dados mediante solicitação. Estamos
                      em conformidade com o GDPR, o UK GDPR e a CCPA. Ainda não temos as certificações SOC 2 e ISO
                      27001, e dizemos isso abertamente, sem rodeios.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">O que diz o DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    “Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de
                    produtos.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Seção 4.4 do Data Processing Agreement (DPA) do Formester, em vigor desde janeiro de 2026. Traduzido
                    do inglês.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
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

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Mais ferramentas de IA do Formester
              </h2>
              <div class="fmstr-cmp-more-ai-tools-aqm__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.path"
                  class="fmstr-cmp-more-ai-tools-aqm__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartPieLine from '@/components/icons/IconChartPieLine.vue'
import IconCheckCircleSolid from '@/components/icons/IconCheckCircleSolid.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconCursorClick from '@/components/icons/IconCursorClick.vue'
import IconDocSquare from '@/components/icons/IconDocSquare.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGridRounded from '@/components/icons/IconGridRounded.vue'
import IconHelpCircle from '@/components/icons/IconHelpCircle.vue'
import IconHome from '@/components/icons/IconHome.vue'
import IconIdCard from '@/components/icons/IconIdCard.vue'
import IconNodesTriangle from '@/components/icons/IconNodesTriangle.vue'
import IconPalette from '@/components/icons/IconPalette.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShield from '@/components/icons/IconShield.vue'
import IconSparkle from '@/components/icons/IconSparkle.vue'
import IconStarOutline from '@/components/icons/IconStarOutline.vue'
import IconTableGrid from '@/components/icons/IconTableGrid.vue'
import IconUserProfile from '@/components/icons/IconUserProfile.vue'
import IconZap from '@/components/icons/IconZap.vue'
import { USER_COUNT } from '@/constants/userCount.pt'
import { personalMonthly } from '@/constants/plan.pt'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/criar-quiz/'
const TITLE = 'Criar quiz online com IA grátis | Formester'
const DESCRIPTION =
  'Crie um quiz online grátis com IA: transforme um prompt ou PDF em um quiz com pontuação ou de resultados em segundos. Para escolas, treinamento, RH e marketing.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crie um quiz com IA: de um prompt ou PDF a', highlight: false, color: '#000000' },
  { text: 'um quiz com pontuação', highlight: true, color: '#000000' },
  { text: 'em 30 segundos', highlight: false, color: '#000000' },
]
const heroDescription =
  'Crie quizzes mais rápido com IA. É só digitar um tema e o nosso gerador de quiz com IA prepara as perguntas, as respostas e a pontuação para você.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Quiz de ciências, 8º ano',
    text: 'Crie um quiz sobre fotossíntese para o 8º ano com 10 perguntas de múltipla escolha e pontuação.',
  },
  {
    label: 'Quiz de resultados',
    text: 'Crie um quiz de resultados com 5 perguntas sobre qual plano combina com a pessoa, pedindo o e-mail.',
  },
  {
    label: 'Quiz de compliance',
    text: 'Crie um quiz sobre assédio no trabalho com 10 perguntas, nota mínima de 80% e certificado.',
  },
]
const heroFooterItems = [
  { text: 'Sem programação' },
  { text: `Mais de ${USER_COUNT} usuários` },
  { text: 'Sem cartão de crédito' },
]

const trustbadgesTitle = [
  {
    text: `Mais de ${USER_COUNT} professores, profissionais de RH, de marketing e instrutores confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'O que o Formester lê',
    meta: 'Entradas',
    desc: 'Um prompt em texto, uma lista de perguntas que você já tem ou um PDF com o material de origem (até 100 MB no Free, 1 GB no Personal e 50 GB no Business). Digite o tema e deixe a IA escrever a partir dele, ou envie o capítulo, a apresentação ou o artigo que você quer usar como base para o quiz.',
    pills: ['Prompt', 'Lista de perguntas', 'PDF', 'Até 50 GB'],
  },
  {
    icon: IconCircleLines,
    name: 'O que a IA gera',
    meta: 'Tipos de pergunta',
    desc: 'Múltipla escolha, escolha única, listas suspensas e verdadeiro ou falso (entregue como escolha única, com Verdadeiro e Falso como as duas opções). Misture tipos de pergunta em um mesmo quiz, dê pesos diferentes a cada pergunta, adicione pontuação negativa para respostas erradas e ative a validação de respostas para que cada erro mostre na hora uma dica ou explicação.',
    pills: [
      'Múltipla escolha',
      'Escolha única',
      'Lista suspensa',
      'Verdadeiro / falso',
      'Pontuação negativa',
      'Validação de respostas',
    ],
  },
  {
    icon: IconShareUp,
    name: 'Onde o seu quiz fica',
    meta: 'Compartilhamento e incorporação',
    desc: 'Link público, QR code e código de incorporação já vêm prontos. Envie por e-mail, publique em uma página de produto, coloque em um portal de treinamento ou imprima o QR code em um folheto.',
    pills: ['Link', 'QR code', 'Incorporar', 'E-mail', 'Impressão'],
  },
  {
    icon: IconChartLine,
    name: 'O que você recebe',
    meta: 'Pontuação e análises',
    desc: 'Pontuação por quiz, detalhamento por pergunta, tempo gasto, taxa de conclusão, recuperação de envios parciais e abandono por pergunta. Envie os resultados para HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion ou qualquer um dos mais de 1.000 apps que se conectam ao Formester, ou dispare um webhook a cada envio.',
    pills: [
      'Correção automática',
      'Aprovado / reprovado',
      'Resultados por resposta',
      'Envios parciais',
      'Webhook',
      'Mais de 1.000 integrações',
    ],
  },
]

const buildSteps = [
  {
    title: 'Traga o seu conteúdo',
    desc: 'Cole um prompt como “Álgebra básica para o 9º ano, 10 perguntas de múltipla escolha” ou envie um PDF do capítulo, da apresentação de treinamento ou do artigo que você quer usar como base para o quiz. Formester lê o material e separa os fatos que valem ser cobrados.',
  },
  {
    title: 'Escolha o formato',
    desc: 'Escolha quantas perguntas e o formato que você quer (múltipla escolha, escolha única, lista suspensa, com imagem ou com vídeo). Com pontuação ou de resultados, com ou sem limite de tempo, com a validação de respostas ativada ou não.',
  },
  {
    title: 'Revise e edite',
    desc: 'O rascunho abre no criador de quiz. Reescreva o texto, troque uma resposta correta, adicione uma pergunta que a IA não incluiu, mude os pontos, defina a nota mínima para aprovação. Nada é publicado até você decidir.',
  },
  {
    title: 'Compartilhe e acompanhe',
    desc: 'Publique um link público, gere um QR code ou incorpore o quiz no seu site. Cada envio aparece no painel com pontuação, tempo gasto, taxa de conclusão e recuperação de envios parciais. Envie os resultados para HubSpot, Salesforce, Google Sheets, Slack ou qualquer um dos mais de 1.000 apps que se conectam ao Formester.',
  },
]

const whyCards = [
  {
    icon: IconSparkle,
    color: 'purple',
    title: 'Crie quizzes envolventes mais rápido',
    desc: 'Crie com IA quizzes divertidos e interativos que mantêm as pessoas engajadas, seja para aprender ou para se divertir.',
  },
  {
    icon: IconNodesTriangle,
    color: 'orange',
    title: 'Configuração rápida e fácil',
    desc: 'Com o nosso criador de quiz de resultados com IA, você cria quizzes rapidamente, mesmo sem nenhuma experiência.',
  },
  {
    icon: IconChartPieLine,
    color: 'blue',
    title: 'Pontue do seu jeito',
    desc: 'Quizzes com pontuação e nota mínima para aprovação, quizzes de resultados que levam cada pessoa a um resultado conforme as respostas, ou um formato híbrido que faz as duas coisas. Pesos por pergunta, pontuação negativa para respostas erradas, limite de tempo e validação de respostas que mostra na hora uma dica ou explicação quando o aluno erra. Tudo já incluído.',
  },
  {
    icon: IconIdCard,
    color: 'pink',
    title: 'Resultados totalmente personalizáveis',
    desc: 'Adapte os resultados do quiz às respostas de cada pessoa, para que cada quiz seja único e relevante.',
  },
  {
    icon: IconCheckCircleSolid,
    color: 'violet',
    size: 24,
    title: 'Edite cada pergunta antes de publicar',
    desc: 'A IA escreve o primeiro rascunho, não a versão final. Reordene perguntas, reescreva as alternativas, troque a resposta correta ou exclua as que não servem. O quiz é seu, com as suas palavras.',
  },
  {
    icon: IconRocket,
    color: 'magenta',
    title: 'Resultados e feedback na hora',
    desc: 'Os participantes recebem o resultado na hora. Eles ficam sabendo a pontuação ou o resultado assim que terminam o quiz.',
  },
  {
    icon: IconGridRounded,
    color: 'green',
    title: 'Compartilhe por link, QR code ou no seu site',
    desc: 'Todo quiz vem com um link público e um QR code, e pode ser incorporado em qualquer site com um código de duas linhas. Coloque em um e-mail, em um módulo de treinamento, em uma mensagem no Slack ou em uma página de produto. As respostas chegam ao mesmo painel em qualquer caso.',
  },
  {
    icon: IconCursorClick,
    color: 'rose',
    title: 'Use em vários casos',
    desc: 'Use quizzes para educação, feedback de clientes ou treinamento de equipes, entre outros usos, e aproveite-os em diferentes áreas.',
  },
]

const personasTitle = [
  { text: 'Quem usa o', highlight: false },
  { text: 'criador de quiz com IA', highlight: true },
]
const personas = [
  {
    tag: 'Professores',
    tagColor: 'violet',
    title: '',
    body: 'Envie o PDF de um capítulo ou cole o roteiro da sua aula, e Formester monta um quiz com nota baseado no que você realmente ensinou. Use a correção automática, ative a validação de respostas para que cada resposta errada venha com uma dica ou explicação e acompanhe no painel o aluno que está ficando para trás na quarta semana, não na décima quarta.',
  },
  {
    tag: 'Marketing',
    tagColor: 'blue',
    title: '',
    body: 'Quizzes de isca digital que pontuam o visitante, levam cada pessoa a uma página com o resultado dela e enviam o lead qualificado para HubSpot, Salesforce ou Mailchimp pelas integrações do Formester. Aplique o seu kit de marca, faça testes A/B com o texto da página de resultado e acompanhe o abandono por pergunta na tela de análises.',
  },
  {
    tag: 'Equipes de RH',
    tagColor: 'green',
    title: '',
    body: 'Testes de conhecimento no onboarding, reciclagens anuais de compliance e testes de compreensão de políticas que comprovam que as pessoas leram o que você enviou. Formester registra tentativas, tempo gasto e notas de aprovação de cada contratado, com ramificação por lógica condicional para que uma pergunta errada leve o funcionário de volta ao documento de política certo antes de tentar de novo.',
  },
  {
    tag: 'Coaches e instrutores',
    tagColor: 'amber',
    title: '',
    body: 'Diagnósticos antes da sessão, quizzes de entrada no estilo de teste de personalidade e acompanhamento do progresso. A lógica de resultados leva cada cliente a uma página de resultado personalizada, com imagem, texto e próximo passo próprios, e as respostas são sincronizadas com o seu CRM para você chegar a cada sessão já sabendo o que a pessoa respondeu.',
  },
  {
    tag: 'Criadores de cursos',
    tagColor: 'rose',
    title: '',
    body: 'Gere um quiz diagnóstico a partir de um prompt com o tema do curso, uma verificação por módulo a partir do PDF de cada capítulo e um quiz final de revisão com base no programa inteiro. Combine lógica de pontuação e de resultados para que o mesmo quiz avalie o conhecimento e leve os alunos ao próximo módulo de acordo com o que erraram.',
  },
]

const templates = [
  { icon: IconTableGrid, name: 'Todos os modelos de quiz (mais de 50)', path: '/templates/categories/quizzes/' },
  {
    icon: IconUserProfile,
    name: 'Quiz de treinamento de funcionários',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconHelpCircle,
    name: 'Quiz de conhecimentos gerais (múltipla escolha)',
    path: '/templates/general-knowledge-mcq-quiz-27608/',
  },
  {
    icon: IconHome,
    name: 'Quiz de captação de leads para imobiliárias',
    path: '/templates/real-estate-lead-magnet-quiz-46232/',
  },
  { icon: IconDollar, name: 'Quiz de saúde financeira', path: '/templates/financial-wellness-quiz-46204/' },
  { icon: IconPalette, name: 'Quiz de estilo de liderança', path: '/templates/leadership-style-quiz/' },
  { icon: IconStarOutline, name: 'Quiz de vocabulário', path: '/templates/vocabulary-quiz-27609/' },
  { icon: IconDocSquare, name: 'Quiz de recomendação de carreira', path: '/templates/job-recommendation-quiz-46211/' },
]

const comparisonRows = [
  {
    label: 'Tempo até a primeira pergunta',
    ai: 'Menos de 20 segundos a partir de um prompt ou PDF',
    manual: 'De 15 a 45 minutos para escrever 10 perguntas do zero',
  },
  {
    label: 'Escrita das perguntas',
    ai: 'A IA escreve, você edita',
    manual: 'Você escreve cada palavra',
  },
  {
    label: 'Lógica de correção',
    ai: 'Correção automática, nota mínima para aprovação, resultados por resposta, pesos, limite de tempo',
    manual: 'Correção automática, geralmente com modelos',
  },
  {
    label: 'Gerar a partir de um PDF',
    ai: 'Sim. Envie o capítulo ou a apresentação.',
    manual: 'Não. Você lê o material e depois digita.',
  },
  {
    label: 'Controle da edição',
    ai: 'Todas as perguntas são editáveis antes de publicar',
    manual: 'Todas as perguntas são editáveis',
  },
  {
    label: 'Validação de respostas (feedback e dicas na hora)',
    ai: 'Já incluída',
    manual: 'Geralmente uma configuração à parte',
  },
  {
    label: 'Ideal para',
    ai: 'Primeiros rascunhos, verificações de conhecimento sobre muito conteúdo, treinamento em escala',
    manual: 'Quizzes pequenos e personalizados em que cada palavra importa',
  },
  {
    label: 'Ponto fraco',
    ai: 'De 5 a 10% das perguntas geradas precisam ser reescritas',
    manual: 'Lento quando há muito material de origem',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [
  { text: 'O que professores, instrutores e profissionais de marketing adoram nos nossos quizzes', highlight: false },
]
const extras = [
  {
    id: 1,
    title: 'Limite as respostas',
    description_markdown: `Defina um número máximo de envios, uma data de encerramento ou uma nota mínima que esconde o quiz quando for atingida. Útil para provas com tempo, captação de leads para as primeiras 100 pessoas e turmas de treinamento que precisam terminar em um dia específico. [Saiba mais sobre o limitador de formulários →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage('Component_937_1232837894.png', 'Tela do limitador de formulários do Formester', 1364, 1042),
  },
  {
    id: 2,
    title: 'QR code em todo quiz',
    description_markdown: `Todo quiz publicado vem com um QR code. Imprima em um material, coloque em um slide no fundo da sala ou no rodapé de um e-mail. O QR code leva ao mesmo quiz do link de compartilhamento. Saiba mais sobre o [gerador de QR code →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'Tela do gerador de QR code do Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Traduza o quiz automaticamente',
    description_markdown: `Gere um quiz em inglês e publique versões em outros idiomas com a tradução por IA, sem refazer a lógica. Pontuações, resultados e análises de todos os idiomas são reunidos, então você analisa um quiz só, não vários. Saiba mais sobre as [traduções em vários idiomas →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Captura de tela do recurso de tradução em vários idiomas do Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Quizzes offline que sincronizam sem internet',
    description_markdown: `Instale o app do Formester em um notebook, tablet ou celular e o quiz funciona sem conexão. As respostas ficam guardadas no aparelho e, assim que a conexão volta, todos os envios são sincronizados automaticamente com o painel. Útil para trabalho de campo, eventos presenciais ou salas de treinamento com Wi-Fi ruim. Saiba mais sobre os [formulários offline →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Ilustração de quizzes offline', 311, 250),
  },
]

const testimonialsHeading = [{ text: 'Depoimentos', highlight: false }]
// Translated from the English reviews on pages/ai-quiz-maker.vue (same wording as the other Portuguese
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
  },
]

const cta = {
  title: [{ text: 'Gere o seu primeiro quiz. Grátis e sem cartão de crédito.' }],
  description: 'Ou teste primeiro o gerador acima, sem precisar criar conta.',
  // Without a link the button opens the Portuguese sign-up.
  buttons: [{ text: 'Comece a gerar grátis' }],
}

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'Gerador de formulários com IA',
    desc: 'Gere qualquer formulário a partir de um prompt, um PDF ou uma lista de perguntas.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconChartLine,
    name: 'Gerador de pesquisas com IA',
    desc: 'NPS, CSAT e engajamento de funcionários a partir de um briefing de uma linha.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formulários multilíngues com IA',
    desc: 'Escreva uma vez e publique automaticamente em mais de 180 idiomas.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    name: 'Automação de fluxos de trabalho',
    desc: 'Dispare lógica, encaminhamentos e notificações a partir das respostas.',
    path: '/features/workflows/',
  },
]

const faqTitle = [{ text: 'Perguntas frequentes sobre o gerador de quiz com IA', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'O criador de quiz com IA é grátis mesmo?',
    body: 'Sim. A geração de quiz com IA e o criador de quiz estão em todos os planos, inclusive no plano Free, que custa US$ 0/mês. O Free inclui formulários ilimitados, respostas ilimitadas, todos os tipos de campo, correção automática de quizzes, análise de abandono e cobrança de pagamentos. Os quizzes do plano Free mostram a marca do Formester (removida no Personal, por US$ 13/mês). O acesso à API começa no plano Business. Todos os detalhes estão na página de preços.',
  },
  {
    header: 'O que é um quiz de resultados?',
    body: 'Um quiz de resultados mostra um resultado personalizado com base nas respostas de cada pessoa. Ele oferece recomendações ou insights sob medida, em vez de apenas uma nota.',
  },
  {
    header: 'O que é um quiz com pontuação?',
    body: 'Um quiz com pontuação atribui pontos às respostas e mostra a nota final. É útil para provas, avaliações e verificações de conhecimento.',
  },
  {
    header: 'Como o Formester gera perguntas de quiz a partir do meu conteúdo?',
    body: 'Cole um prompt com o tema (“Álgebra básica para o 9º ano, 10 perguntas”) ou envie um PDF do capítulo, da apresentação ou do artigo que você quer usar como base para o quiz. Formester lê o material, separa os fatos que valem ser cobrados e escreve perguntas com alternativas, a resposta correta e explicações opcionais. Depois, você revisa, edita e publica. Nada vai ao ar sem a sua aprovação.',
  },
  {
    header: 'Posso personalizar os resultados e a pontuação do quiz?',
    body: 'Sim. Você pode definir regras de pontuação, ajustar os pontos e personalizar os resultados com base nas respostas, de acordo com o seu objetivo.',
  },
  {
    header: 'Posso editar os quizzes gerados pela IA?',
    body: 'Sim. Você pode alterar perguntas, respostas, pontuação, design e lógica a qualquer momento, antes ou depois de publicar.',
  },
  {
    header: 'Que tipos de quiz posso criar?',
    body: 'Você pode criar quizzes com pontuação, quizzes de resultados, testes de personalidade, avaliações e quizzes de feedback para qualquer finalidade.',
  },
  {
    header: 'Como compartilho ou incorporo o quiz?',
    body: 'Todo quiz vem com três opções: um link público que você pode enviar para qualquer lugar, um QR code para materiais impressos ou sessões presenciais e um código de incorporação que coloca o quiz em qualquer página da web. As respostas chegam ao mesmo painel, seja qual for o canal.',
  },
  {
    header: 'Meus quizzes funcionam no celular?',
    body: 'Sim. Todos os quizzes são adaptados para celular e funcionam bem no computador, no tablet e no celular.',
  },
  {
    header: 'O que posso enviar para o gerador de quiz com IA?',
    body: 'Um prompt curto, uma lista de perguntas que você já tem ou um PDF com o material de origem. Digite o tema e deixe a IA escrever as perguntas, cole a sua própria lista para que ela formate e pontue as perguntas ou envie o documento a partir do qual o quiz deve ser criado.',
  },
  {
    header: 'Quais tipos de pergunta a IA gera?',
    body: 'Múltipla escolha, escolha única, listas suspensas, perguntas com imagem e perguntas com vídeo. Um mesmo quiz pode misturar todos esses tipos, e cada pergunta pode ter o próprio valor em pontos, uma explicação da resposta correta mostrada pela validação de respostas e um lugar em uma seção com ou sem limite de tempo.',
  },
  {
    header: 'Posso editar cada pergunta que a IA gera?',
    body: 'Sim. Cada pergunta abre no editor com o trecho de origem ao lado. Reescreva o texto, troque a resposta correta, adicione alternativas incorretas, exclua a pergunta ou adicione uma que a IA não incluiu. A revisão é a etapa padrão, então você não precisa procurar por ela.',
  },
  {
    header: 'Quiz com pontuação ou quiz de resultados: qual devo usar?',
    body: 'Use um quiz com pontuação quando o que importa é o certo e o errado: verificações de treinamento, certificações de funcionários, provas em sala de aula. Use um quiz de resultados quando o objetivo é levar a pessoa a um resultado com base nas respostas: iscas digitais, testes de personalidade, recomendadores de produtos. O Formester permite combinar os dois em um só quiz, se você quiser, para que um quiz de marketing pontue o lead e o leve à oferta certa ao mesmo tempo.',
  },
  {
    header: 'Quão flexível é a pontuação do quiz?',
    body: 'Valores em pontos por pergunta, categorias com pesos, nota mínima para aprovação, limite de tempo e ramificação condicional com base na pontuação ou em respostas específicas. Com os resultados por resposta, você associa qualquer combinação de respostas a uma página de resultado personalizada, com texto, imagem e chamada para ação próprios. A validação de respostas pode mostrar na hora uma dica ou explicação quando o aluno escolhe a resposta errada.',
  },
  {
    header: 'As pessoas podem responder o quiz pelo celular?',
    body: 'Sim. Todo quiz é responsivo por padrão, e quem responde pode terminar no celular, no tablet ou no computador. O modo offline registra as respostas quando o Wi-Fi está instável e sincroniza quando o aparelho volta a se conectar.',
  },
  {
    header: 'As perguntas geradas por IA são precisas?',
    body: 'Pesquisas publicadas (BMC Medical Education, 2025) mostram que perguntas de múltipla escolha geradas por IA atingem um nível razoável de discriminação em cerca de 38% dos casos no primeiro rascunho, e cerca de 6% têm algum erro factual. Por isso o Formester baseia cada pergunta no conteúdo que você enviou, mostra o trecho de origem ao lado da pergunta durante a revisão e não publica nada até você clicar em Publish.',
  },
  {
    header: 'O conteúdo que eu envio é usado para treinar a IA?',
    body: 'Não. Conforme a seção 4.4 do nosso Data Processing Agreement (DPA), Formester não usa os Dados do Cliente para análise, publicidade, marketing ou treinamento de produtos. O mesmo limite vale para a integração com o Google Gemini que alimenta os nossos recursos de IA. Os PDFs, prompts e respostas de quiz que você envia ficam na sua conta, criptografados em trânsito e em repouso, com exclusão completa disponível mediante solicitação. Leia o DPA e a visão geral de segurança.',
  },
  {
    header: 'Posso conectar meu quiz ao Claude ou ao ChatGPT para consultar as respostas?',
    body: 'Sim. Formester oferece um servidor MCP (Model Context Protocol) que qualquer agente de IA compatível com MCP (Claude, ChatGPT, agentes personalizados) consegue ler com uma única conexão. Faça perguntas em linguagem comum, como “Quais alunos tiraram menos de 60% esta semana?” ou “Mostre todo mundo que errou a P4”, direto do seu assistente de IA. Também há uma API REST pública (v2) com token self-service em app.formester.com/api para integrações diretas. Veja a documentação da API e o guia do servidor MCP (em inglês).',
  },
]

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
        'criar quiz, criar quiz online, criar quiz com IA, gerador de quiz, gerador de quiz com IA, IA para criar quiz',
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
      headline: heroTitle.map((segment) => segment.text).join(' '),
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
        { '@type': 'ListItem', position: 2, name: 'Criar quiz com IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Criador de quiz com IA do Formester',
      inLanguage: 'pt',
      description:
        'Transforme qualquer prompt ou PDF em um quiz com pontuação, de resultados ou de personalidade em 30 segundos. Edite cada pergunta escrita pela IA, compartilhe por link, QR code ou no seu site e acompanhe os resultados em um só painel.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/pt/precos/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plan is billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingDuration: 'P1M',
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

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
