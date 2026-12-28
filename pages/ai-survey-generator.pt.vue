<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Gerar minha pesquisa"
      placeholder="Pesquisa trimestral de engajamento para uma equipe de vendas de 40 pessoas. 8 perguntas, com escala Likert e perguntas abertas"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">Veja na prática</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Exemplos de pesquisas para começar
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  Um gerador de pesquisas com IA escreve as perguntas a partir de uma descrição curta. Veja como uma
                  pesquisa pode ficar quando você começa com um prompt, um PDF ou um modelo.
                </p>
              </header>
              <div class="fmstr-cmp-survey-previews__grid">
                <div v-for="card in previewCards" :key="card.name" class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ card.cat }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ card.name }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ card.sourceLabel }}:</b> {{ card.source }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Boa para:</b> {{ card.output }}</p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ card.questions.length }} perguntas</span><span>{{ card.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">P{{ i + 1 }} · {{ q.type }}</div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ q.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ card.foot }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Criar minha própria pesquisa →</a>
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
          <section class="fmstr-cmp-attributes" aria-labelledby="fmstr-cmp-attributes-title">
            <div class="fmstr-cmp-attributes__container">
              <header class="fmstr-cmp-attributes__header">
                <span class="fmstr-cmp-attributes__eyebrow">O que ele aceita</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  O que você envia e o que recebe
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Comece com um prompt, um arquivo ou suas próprias perguntas e receba uma pesquisa que você pode editar
                  e compartilhar.
                </p>
              </header>
              <div class="fmstr-cmp-attributes__rows">
                <div v-for="row in attributeRows" :key="row.label" class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><component :is="row.icon" :size="20"
                    /></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>{{ row.label }}</strong
                      ><span>{{ row.sub }}</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>{{ row.text }}</p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span v-for="chip in row.chips" :key="chip" class="fmstr-cmp-attributes__chip">{{ chip }}</span>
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
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Qualidade das perguntas</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Confira as perguntas antes de enviar
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      O jeito de escrever uma pergunta pode mudar a resposta. A IA pode escrever uma pergunta enviesada,
                      assim como uma pessoa, então leia o rascunho uma vez antes de compartilhar.
                    </p>
                    <p>
                      Todo rascunho abre primeiro no editor. Você pode reescrever uma pergunta, mudar a escala, remover
                      ou mover. Também pode dizer à IA o que mudar.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">O que observar</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Formulações que distorcem as respostas</h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li v-for="pattern in biasPatterns" :key="pattern.name" class="fmstr-cmp-asg-quality-control__item">
                      <IconCheck class="fmstr-cmp-asg-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>{{ pattern.name }}</strong
                        >{{ pattern.text }}</span
                      >
                    </li>
                  </ul>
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <header class="fmstr-cmp-comparison-table__header">
                <span class="fmstr-cmp-comparison-table__eyebrow">Lado a lado</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Gerador de pesquisas com IA ou criador de pesquisas tradicional
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Com os dois, você termina com uma pesquisa. A diferença é quanto dela você mesmo escreve.
                </p>
              </header>
              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Tarefa</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">
                          Gerador de pesquisas com IA do Formester
                        </th>
                        <th scope="col">Criador de pesquisas tradicional</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in comparisonRows" :key="row.label">
                        <td class="fmstr-cmp-comparison-table__row-label">{{ row.label }}</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">{{ row.ai }}</td>
                        <td>{{ row.manual }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p class="fmstr-cmp-comparison-table__caption">Você decide o que perguntar. A IA ajuda a escrever.</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="Funciona do mesmo jeito com um prompt, um PDF ou um modelo."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">Por que o nosso gerador</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  Por que criar pesquisa com IA?
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Ajuda quando você sabe o que quer descobrir, mas não sabe como perguntar.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Você não começa com uma página em branco</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Decidir o que perguntar primeiro costuma ser a parte mais demorada. Descreva a ideia, receba um
                    rascunho e mude o que não servir.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Ela conhece os tipos de pesquisa mais comuns</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Peça pelo nome uma pesquisa CSAT, NPS, eNPS ou de pulso. Por exemplo, uma pesquisa NPS com uma
                    pergunta de acompanhamento sobre a nota.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">A palavra final é sua</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Nada é compartilhado até você publicar. Leia o rascunho, ajuste o texto de que não gostar e remova
                    as perguntas de que não precisa.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">Quem usa o Formester</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">
                  Pesquisas para cada equipe
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Veja o que cada equipe pode perguntar, com um modelo para começar. Os modelos estão em inglês.
                </p>
              </header>
              <div class="fmstr-cmp-persona-grid__grid">
                <article v-for="persona in personas" :key="persona.title" class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><component :is="persona.icon" :size="20"
                  /></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">{{ persona.title }}</h3>
                  <p class="fmstr-cmp-persona-grid__body">{{ persona.body }}</p>
                  <a class="fmstr-cmp-persona-grid__link" :href="lp(persona.path)">{{ persona.link }} →</a>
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <header class="fmstr-cmp-templates-grid__header">
                <span class="fmstr-cmp-templates-grid__eyebrow">Modelos</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Comece com um modelo de pesquisa grátis
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Escolha um, mude as perguntas e compartilhe. Os modelos estão em inglês.
                </p>
              </header>
              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  :href="lp(template.path)"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><component :is="template.icon" :size="20"
                  /></span>
                  <span class="fmstr-cmp-templates-grid__name">{{ template.name }}</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>
              <div class="fmstr-cmp-templates-grid__footer">
                <a :href="lp('/templates/categories/survey-forms/')">Ver todos os modelos de pesquisa →</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-trust" aria-labelledby="fmstr-cmp-privacy-data-trust-heading">
            <div class="fmstr-cmp-privacy-data-trust__container">
              <div class="fmstr-cmp-privacy-data-trust__inner">
                <div class="fmstr-cmp-privacy-data-trust__text">
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Privacidade e dados</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Os dados da sua pesquisa são seus. Não treinamos IA com eles.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      Não usamos os dados das suas pesquisas para treinamento, publicidade, análises ou marketing. Isso
                      está escrito no nosso Data Processing Agreement (DPA). As solicitações de IA passam pelo
                      OpenRouter, que está na lista de subprocessadores do mesmo acordo.
                    </p>
                    <p>
                      Seus dados são criptografados em repouso e trafegam por TLS, e o Stripe cuida dos dados de
                      pagamento. Estamos em conformidade com o GDPR, o UK GDPR e a CCPA. Ainda não temos as
                      certificações SOC 2 e ISO 27001, e nossa página de segurança informa isso. Para dados sujeitos à
                      HIPAA, assinamos um BAA. <a :href="lp('/enterprise/')">Fale com a gente sobre a HIPAA</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">Do nosso DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    “Formester não usa os Dados do Cliente para análises, publicidade, marketing ou treinamento de
                    produtos.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Data Processing Agreement (DPA) do Formester. Traduzido do inglês.
                  </p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">Feito para fluxos com IA</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  As respostas da sua pesquisa, prontas para a IA que você já usa.
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Conecte suas pesquisas a outras ferramentas de IA pelo nosso servidor MCP, ou aos seus próprios
                  sistemas pela API REST.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia suas respostas
                    diretamente. Pergunte ao Claude “o que os detratores disseram no último trimestre?” ou peça a lista
                    dos clientes que deram nota baixa.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Ler a documentação do MCP (em inglês) →</a
                  >
                </article>
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">Ou crie direto na API REST.</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Token self-service</span>
                    <span class="fmstr-cmp-api-mcp__chip">Escopo da organização</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Leve as respostas para o seu data warehouse, envie do seu CRM links de pesquisa pré-preenchidos ou
                    monte um fluxo de análise sob medida. Você mesmo cria o seu token da API.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Ler a documentação da API (em inglês) →</a
                  >
                </article>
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
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">Mais do Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  Mais ferramentas de IA do Formester
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">
                  Use a IA também para criar formulários, quizzes, traduções e lógica.
                </p>
              </header>
              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in moreTools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><component :is="tool.icon" :size="24"
                  /></span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-cross-sell__link">Conhecer →</span>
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
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconCardSplit from '@/components/icons/IconCardSplit.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartTrend from '@/components/icons/IconChartTrend.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconDocList from '@/components/icons/IconDocList.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGradCap from '@/components/icons/IconGradCap.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconLock from '@/components/icons/IconLock.vue'
import IconMessageTail from '@/components/icons/IconMessageTail.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconSmile from '@/components/icons/IconSmile.vue'
import IconStar from '@/components/icons/IconStar.vue'
import IconUser from '@/components/icons/IconUser.vue'
import { USER_COUNT } from '@/constants/userCount.pt'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/criar-pesquisa/'
const TITLE = 'Criar pesquisa online com IA grátis | Formester'
const DESCRIPTION =
  'Crie uma pesquisa online grátis com IA: cole um prompt ou envie um PDF e receba as perguntas. Compartilhe por link, QR code ou no seu site.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crie uma pesquisa com IA:', highlight: false, color: '#000000' },
  { text: 'a IA escreve as perguntas', highlight: true, color: '#000000' },
  { text: 'a partir de um prompt ou PDF', highlight: false, color: '#000000' },
]
const heroDescription =
  'Para criar uma pesquisa online, descreva o que você quer descobrir ou envie um PDF ou uma imagem. O gerador de pesquisas com IA do Formester escreve as perguntas, as opções de resposta e as escalas de avaliação. Você edita o rascunho e depois compartilha.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Pesquisa CSAT',
    text: 'Crie uma pesquisa CSAT com 6 perguntas para clientes de um SaaS, com NPS e uma pergunta aberta.',
  },
  {
    label: 'Engajamento da equipe',
    text: 'Crie uma pesquisa trimestral de engajamento para uma equipe de vendas de 40 pessoas, com 8 perguntas em escala Likert.',
  },
  {
    label: 'Reconhecimento de marca',
    text: 'Crie uma pesquisa de reconhecimento de marca para consumidores da geração Z, com 7 perguntas, incluindo uma de lembrança espontânea.',
  },
]
const heroFooterItems = [
  { text: 'Formulários ilimitados' },
  { text: 'Sem cartão de crédito' },
  { text: `Mais de ${USER_COUNT} usuários confiam no Formester` },
  { text: 'Grátis para sempre' },
  { text: 'Respostas ilimitadas' },
  { text: 'Mais de 650 modelos grátis' },
  { text: 'Mais de 1.000 integrações' },
]

const trustbadgesTitle = [
  {
    text: `Mais de ${USER_COUNT} usuários no mundo todo confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'A partir de um prompt',
    name: 'Pesquisa trimestral de satisfação do cliente',
    sourceLabel: 'Prompt',
    source:
      '“Pesquisa trimestral de satisfação do cliente para uma equipe de SaaS. Escala Likert e perguntas abertas. 8 perguntas.”',
    output: 'descobrir por que um cliente deu uma nota baixa',
    duration: '~3 min',
    foot: 'Role para ver as 8 perguntas.',
    questions: [
      {
        type: 'Likert 1 a 5',
        text: 'Em uma escala de 1 a 5, como foi a sua experiência mais recente conosco?',
      },
      { type: 'Aberta', text: 'Qual foi a melhor parte dessa experiência?' },
      { type: 'Aberta', text: 'Algo ficou abaixo das suas expectativas? Se sim, o quê?' },
      { type: 'Múltipla escolha', text: 'Qual recurso você mais usou este mês?' },
      {
        type: 'NPS 0 a 10',
        text: 'Qual a probabilidade de você nos recomendar a um colega?',
      },
      {
        type: 'Acompanhamento',
        text: 'O que teria feito o dia de hoje valer nota 10/10? (no editor, adicione uma regra para mostrar esta pergunta só quando a P1 for 3 ou menos)',
      },
      { type: 'Sim / Não', text: 'Nossa equipe respondeu rápido o bastante?' },
      { type: 'Opcional', text: 'Tem mais alguma coisa que você queira nos contar?' },
    ],
  },
  {
    cat: 'A partir de um PDF',
    name: 'Pesquisa trimestral de engajamento, área de vendas',
    sourceLabel: 'Fonte',
    source: 'Briefing de OKRs do 2º trimestre (PDF, 4 páginas)',
    output: 'ver como a equipe se sente a cada trimestre',
    duration: '~5 min',
    foot: 'Role para ver as 12 perguntas.',
    questions: [
      {
        type: 'eNPS 0 a 10',
        text: 'Em uma escala de 0 a 10, qual a probabilidade de você nos recomendar como lugar para trabalhar?',
      },
      { type: 'Aberta', text: 'Neste trimestre, o que mais dificultou o seu trabalho além do necessário?' },
      {
        type: 'Múltipla escolha',
        text: 'Qual OKR você acredita que a sua equipe tem mais chances de atingir?',
      },
      { type: 'Likert', text: 'Tenho os recursos de que preciso para fazer o meu melhor trabalho.' },
      {
        type: 'Likert',
        text: 'Minha liderança me dá o feedback de que preciso para crescer.',
      },
      {
        type: 'Aberta',
        text: 'Se você pudesse mudar uma coisa na forma como conduzimos as vendas, o que seria?',
      },
      { type: 'Múltipla escolha', text: 'Com que frequência você trabalha com outras equipes?' },
      {
        type: 'Likert',
        text: 'Entendo como o meu trabalho contribui para as prioridades da empresa.',
      },
      { type: 'Likert', text: 'Na minha área, as decisões são tomadas com transparência.' },
      { type: 'Likert', text: 'Eu me sinto à vontade para levar preocupações à liderança.' },
      { type: 'Seleção múltipla', text: 'Quais destes benefícios você mais valoriza?' },
      { type: 'Opcional', text: 'Tem mais alguma coisa que deveríamos saber?' },
    ],
  },
  {
    cat: 'A partir de um modelo',
    name: 'Validação de novo recurso, grupo beta',
    sourceLabel: 'Modelo',
    source: 'Feedback de clientes (biblioteca do Formester)',
    output: 'decidir o que corrigir antes do lançamento completo',
    duration: '~4 min',
    foot: 'Role para ver as 10 perguntas.',
    questions: [
      {
        type: 'Múltipla escolha',
        text: 'Com que frequência você usou o novo recurso nos últimos 14 dias?',
      },
      { type: 'Aberta', text: 'Qual é a principal tarefa que você esperava que este recurso fizesse por você?' },
      {
        type: 'Aberta',
        text: 'Se removêssemos este recurso amanhã, o que você faria no lugar?',
      },
      { type: 'Likert 1 a 5', text: 'Hoje, quão satisfeito você está com o recurso?' },
      {
        type: 'Acompanhamento',
        text: 'Qual parte pareceu mal resolvida? (no editor, adicione uma regra para mostrar esta pergunta só quando a P4 for 3 ou menos)',
      },
      { type: 'Seleção múltipla', text: 'Em quais fluxos de trabalho você usou o recurso?' },
      { type: 'Aberta', text: 'O que faria você usar o recurso todos os dias?' },
      {
        type: 'NPS',
        text: 'Qual a probabilidade de você falar deste recurso para um colega?',
      },
      { type: 'Sim / Não', text: 'Você pagaria a mais por uma versão avançada deste recurso?' },
      { type: 'Opcional', text: 'Tem mais alguma coisa que deveríamos corrigir?' },
    ],
  },
]

const attributeRows = [
  {
    icon: IconFileFold,
    label: 'Entradas',
    sub: 'O que a IA aceita',
    text: 'Digite um prompt, cole perguntas que você já tem ou envie um PDF ou uma imagem. A IA lê o arquivo e escreve as perguntas da pesquisa a partir dele.',
    chips: ['Prompt', 'Colar perguntas', 'Upload de PDF', 'Upload de imagem'],
  },
  {
    icon: IconCircleLines,
    label: 'Tipos de pergunta',
    sub: 'O que a IA gera',
    text: 'Escolha única, múltipla escolha, lista suspensa, escalas de avaliação, estrelas, classificação, matriz, datas e perguntas abertas. Se quiser um tipo específico, peça no prompt.',
    chips: [
      'Múltipla escolha',
      'Escolha única',
      'Lista suspensa',
      'Classificação',
      'Matriz',
      'Perguntas abertas',
      'Escala de avaliação',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Compartilhamento',
    sub: 'Onde você pode compartilhar',
    text: 'Link público, QR code (PNG, JPEG ou SVG, com cores personalizáveis) ou incorporada no site em seis layouts. A incorporação funciona no Webflow, WordPress, Wix, Shopify, Canva e em qualquer HTML personalizado.',
    chips: ['Link', 'QR code', 'Incorporado padrão', 'Pop-up', 'Barra lateral', 'Aba lateral', 'Popover', 'Tela cheia'],
  },
  {
    icon: IconChartLine,
    label: 'Integrações',
    sub: 'Para onde vão os dados',
    text: 'Conecte HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly e n8n, além de mais de 1.000 outros apps pelo Zapier. Envie cada resposta para o seu CRM ou use webhooks para repassá-la aos seus próprios sistemas.',
    chips: [
      'HubSpot',
      'Google Sheets',
      'Slack',
      'Stripe',
      'PayPal',
      'Calendly',
      'n8n',
      'Webhooks',
      'Zapier (mais de 1.000)',
    ],
  },
]

const biasPatterns = [
  {
    name: 'Perguntas tendenciosas',
    text: ', que empurram a pessoa para uma resposta específica (“Você não concorda que...”).',
  },
  {
    name: 'Perguntas carregadas',
    text: ', que partem de suposições que a pessoa não confirmou (“O que você mais ama no nosso app?”).',
  },
  { name: 'Perguntas duplas', text: ', que perguntam duas coisas ao mesmo tempo (“Foi rápido e fácil?”).' },
  {
    name: 'Termos absolutos',
    text: ', com palavras como “sempre”, “nunca” e “todo”, com as quais pouca gente concorda totalmente.',
  },
  { name: 'Escalas desequilibradas', text: ', com mais opções boas do que ruins (“bom, ótimo, excelente”).' },
]

const comparisonRows = [
  {
    label: 'Escrever as perguntas',
    ai: 'A IA escreve a partir do seu prompt, PDF ou imagem',
    manual: 'Você escreve cada pergunta',
  },
  {
    label: 'Tempo até o primeiro rascunho',
    ai: 'Em geral, menos de um minuto',
    manual: 'O tempo que você levar para escrever',
  },
  {
    label: 'Tipos de pergunta',
    ai: 'Escolhidos de acordo com o seu prompt, e você pode mudar qualquer um',
    manual: 'Você escolhe e configura cada um',
  },
  {
    label: 'Lógica e ramificação',
    ai: 'Você descreve a regra no editor e a IA configura (a partir do plano Personal)',
    manual: 'Criada à mão, regra por regra',
  },
  {
    label: 'Combinar com a sua marca',
    ai: 'Adicione o seu site, e o Formester usa seu logo, suas cores e suas fontes',
    manual: 'Você configura o logo, as cores e as fontes',
  },
  { label: 'Tradução', ai: 'Tradução com IA para mais de 80 idiomas', manual: 'Você traduz cada pergunta' },
  {
    label: 'Usar seu próprio documento',
    ai: 'Lê o seu PDF e escreve perguntas a partir dele',
    manual: 'Você copia as informações',
  },
  {
    label: 'Ideal para',
    ai: 'Pesquisas do dia a dia em que você quer começar rápido',
    manual: 'Questionários clínicos ou jurídicos em que o texto exato é fixo',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const stepsTitle = [{ text: 'Como o gerador de pesquisas com IA funciona em quatro passos', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Descreva sua pesquisa',
    description_markdown:
      'Digite um prompt, envie um PDF ou uma imagem, ou escolha um modelo. Diga para quem é a pesquisa, o que você quer descobrir e quantas perguntas quer. Quanto mais você contar, menos vai precisar editar.',
    cardImage: strapiImage(
      'ai_survey1_d2f9d4b592.svg',
      'Captura de tela do gerador de pesquisas com IA do Formester',
      450,
      384,
    ),
  },
  {
    id: 2,
    title: 'Personalize e ajuste o design',
    description_markdown:
      'Use a interface de arrastar e soltar para editar perguntas, remover as que não servem ou adicionar novas. Inclua imagens, vídeos ou elementos da sua marca. Ajuste temas, fontes e layouts ao seu estilo.',
    cardImage: strapiImage(
      'a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
      'Reescreva qualquer pergunta, troque tipos de pergunta, adicione imagens ou vídeos e aplique o seu kit de marca (logo, cores, fontes) de uma vez. Adicione lógica condicional para que detratores e promotores sigam automaticamente para perguntas de acompanhamento diferentes',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Envie por link, QR code ou no seu site',
    description_markdown:
      'Compartilhe um link público, imprima um QR code ou incorpore a pesquisa no seu site. Você também pode enviar cada resposta para ferramentas como HubSpot, Google Sheets e Slack.',
    cardImage: strapiImage(
      'Component_926_734dda95ed.svg',
      'Captura de tela dos envios parciais no Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Analise os resultados',
    description_markdown: `Veja na **[análise de formulários](${lp('/features/form-analytics/')})** quantas pessoas terminaram a sua pesquisa e onde as outras pararam. Exporte as respostas em CSV quando quiser analisar com mais calma.`,
    cardImage: strapiImage(
      'Component_925_1_ee09d93084.svg',
      'Captura de tela dos envios parciais no Formester',
      682,
      522,
    ),
  },
]

const extrasTitle = [{ text: 'Mais recursos para suas pesquisas', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Coleta de pesquisas offline',
    description_markdown: `As pessoas podem **[responder à sua pesquisa offline](${lp('/features/offline-forms/')})**. As respostas são sincronizadas quando elas se reconectam.`,
    cardImage: strapiImage(
      'offiline_forms_hero_illustration_d85eb96a5d.svg',
      'Captura de tela do recurso de formulários offline do Formester',
      484,
      433,
    ),
  },
  {
    id: 2,
    title: 'Gerador de QR code',
    description_markdown: `Cada pesquisa ganha o seu próprio **[QR code](${lp('/features/qr-code-generator/')})**. Imprima em um cartaz, recibo ou folheto, e as pessoas escaneiam para abrir a pesquisa.`,
    cardImage: strapiImage(
      'Component_925_3_35ae251d81.svg',
      'Captura de tela do compartilhamento de um QR code personalizado no Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Resposta automática por e-mail',
    description_markdown: `Envie um e-mail de agradecimento ou confirmação depois de cada resposta com a **[resposta automática por e-mail](${lp('/features/autoresponder-email/')})**. Você também pode receber um e-mail a cada nova resposta.`,
    cardImage: strapiImage(
      'easy_email_builder_illus_f925072ee7.svg',
      'Captura de tela da resposta automática por e-mail do Formester',
      442,
      320,
    ),
  },
  {
    id: 4,
    title: 'Integração com mais de 1.000 apps',
    description_markdown: `Adicione cada resposta a uma planilha do Google Sheets, publique no Slack ou crie um contato no HubSpot. **[Ver todas as integrações](${lp('/integrations/')})**.`,
    cardImage: strapiImage('Component_925_14616b0736.svg', 'Tela de publicação de formulários do Formester', 682, 521),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Equipes de RH',
    body: 'Faça pesquisas trimestrais de engajamento, eNPS, entrevistas de desligamento e acompanhamento de onboarding. Envie os valores da empresa em PDF e peça perguntas baseadas neles.',
    link: 'Modelo de engajamento de funcionários',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Valide posicionamento e mensagens, faça pesquisas de reconhecimento de marca e colete feedback pós-campanha. Adicione seu logo e suas cores para a pesquisa ficar com a cara da sua marca.',
    link: 'Modelo de reconhecimento de marca',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Gerentes de produto',
    body: 'Teste a utilidade de um recurso antes de construí-lo, valide nomes e descubra o que construir em seguida. Envie seu plano de produto em PDF para receber perguntas sobre ele.',
    link: 'Modelo de feedback de clientes',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Sucesso do cliente',
    body: 'Envie pesquisas NPS, CSAT e de acompanhamento do suporte. Use a lógica condicional para perguntar aos clientes insatisfeitos o que deu errado.',
    link: 'Modelo de satisfação do cliente',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Pesquisadores',
    body: 'Conduza estudos de pesquisa de mercado, pesquisas de triagem e acompanhamento longitudinal de grupos. Comece com um rascunho e ajuste o texto ao seu método.',
    link: 'Modelo de comportamento do consumidor',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Professores e instrutores',
    body: 'Feedback de cursos, avaliação de professores, avaliação pós-treinamento e reflexão de fim de semestre. Adicione pontos às perguntas quando precisar de um quiz.',
    link: 'Modelo de avaliação de curso',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const templates = [
  {
    icon: IconStar,
    name: 'Pesquisa de satisfação do cliente (CSAT)',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSmile,
    name: 'Pesquisa Net Promoter Score (NPS), guia em inglês',
    path: '/blog/how-to-make-a-net-promoter-score-survey/',
  },
  {
    icon: IconLock,
    name: 'Pesquisa de engajamento de funcionários',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageTail,
    name: 'Pesquisa de feedback de clientes',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconCardSplit,
    name: 'Pesquisa de reconhecimento de marca',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGradCap,
    name: 'Pesquisa de avaliação de curso',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const testimonialsHeading = [{ text: 'Depoimentos', highlight: false }]
// Translated from the English reviews on pages/ai-survey-generator.vue (same wording as the other Portuguese
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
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

const moreTools = [
  {
    icon: IconDocList,
    name: 'Gerador de formulários com IA',
    desc: 'Crie qualquer formulário (captação de leads, inscrição, ficha de admissão) a partir de um prompt ou PDF.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconCircleLines,
    name: 'Criador de quiz com IA',
    desc: 'Quizzes com correção automática, pontuação com pesos, limite de tempo e resultados conforme as respostas.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formulários multilíngues com IA',
    desc: 'Traduza um formulário para mais de 80 idiomas.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconPathRoute,
    name: 'Lógica condicional com IA',
    desc: 'Crie fluxos de lógica condicional a partir de uma descrição em linguagem comum.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
]

const faqTitle = [{ text: 'Perguntas frequentes', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Como a IA ajuda a criar uma pesquisa?',
    body: 'Você descreve o que quer descobrir, e a IA escreve as perguntas, as opções de resposta e as escalas de avaliação. Depois você edita o rascunho em vez de escrever cada pergunta.',
  },
  {
    header: 'Posso editar as perguntas da pesquisa geradas pela IA?',
    body: 'Sim. Você pode personalizar as perguntas por completo, adicionar novas e ajustar o layout quando quiser.',
  },
  {
    header: 'Posso usar para criar um questionário com IA?',
    body: 'Sim. Peça um questionário no prompt e a IA escreve do mesmo jeito. Você pode compartilhar por link ou QR code, e as respostas ficam reunidas no seu painel.',
  },
  {
    header: 'Criar pesquisa com a IA do Formester é grátis?',
    body: 'Sim. Você pode criar, compartilhar e receber respostas de graça, sem cartão de crédito. Alguns recursos exigem um plano pago, e a página de preços mostra quais.',
  },
  {
    header: 'Posso transformar minha pesquisa em um quiz ou uma enquete?',
    body: 'Sim. Adicione pontos às perguntas para transformar a pesquisa em um quiz, com limite de tempo se precisar. Para uma enquete, deixe só uma pergunta e compartilhe.',
  },
  {
    header: 'O que o gerador de pesquisas com IA aceita?',
    body: 'Você pode digitar um prompt, colar perguntas que já tem ou enviar um PDF ou uma imagem. Arquivos do Word e do PowerPoint precisam ser salvos em PDF antes.',
  },
  {
    header: 'Quais tipos de pergunta a IA gera?',
    body: 'Escolha única, múltipla escolha, lista suspensa, escalas de avaliação, estrelas, classificação, matriz, datas e perguntas abertas curtas ou longas. No editor, você pode mudar qualquer pergunta para outro tipo.',
  },
  {
    header: 'O que o plano gratuito inclui?',
    body: 'Formulários e respostas ilimitados, o gerador de pesquisas com IA, todos os tipos de pergunta e a análise de abandono. As pesquisas gratuitas mostram a marca do Formester.',
  },
  {
    header: 'O que o Formester faz com os dados que eu envio para a IA?',
    body: 'Não usamos seus dados para treinamento, publicidade, análises ou marketing, e o nosso Data Processing Agreement (DPA) diz isso. As solicitações de IA passam pelo OpenRouter, que está na lista de subprocessadores desse acordo. Os dados trafegam por TLS e são criptografados em repouso.',
  },
  {
    header: 'Como compartilho uma pesquisa criada com IA?',
    body: 'Compartilhe um link público, baixe um QR code em PNG, JPEG ou SVG, ou incorpore a pesquisa no seu site. A incorporação funciona no Webflow, WordPress, Wix, Shopify, Canva e em qualquer site que aceite HTML personalizado.',
  },
  {
    header: 'Posso fazer uma pesquisa em outro idioma?',
    body: 'Sim. Escreva o prompt no seu idioma, e a IA escreve as perguntas nesse idioma. A tradução com IA também cobre mais de 80 idiomas, e você pode editar qualquer pergunta traduzida.',
  },
  {
    header: 'Quais integrações são acionadas automaticamente a cada nova resposta?',
    body: 'O Formester se conecta a HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 e GTM. Os webhooks podem enviar respostas novas, atualizadas e excluídas para os seus próprios sistemas. O Zapier conecta mais de 1.000 outros apps.',
  },
  {
    header: 'As perguntas de pesquisa geradas por IA são precisas?',
    body: 'Trate-as como um primeiro rascunho. A IA pode não entender o contexto ou escrever uma pergunta que empurra a pessoa para uma resposta, então leia cada pergunta antes de compartilhar a pesquisa.',
  },
  {
    header: 'É possível responder uma pesquisa offline?',
    body: 'Sim. As pessoas podem responder à sua pesquisa sem conexão com a internet, e as respostas são sincronizadas quando o aparelho volta a se conectar. Isso ajuda em pesquisas de campo, pesquisas em lojas e eventos com Wi-Fi ruim.',
  },
]

const cta = {
  title: [{ text: 'Pronto para criar sua pesquisa?' }],
  description: 'Descreva o que você quer descobrir, edite o rascunho e compartilhe. É grátis e sem cartão de crédito.',
  // Without a link the button opens the Portuguese sign-up.
  buttons: [{ text: 'Criar uma pesquisa grátis' }],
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
        'criar pesquisa, criar pesquisa online, criar pesquisa com IA, IA para criar pesquisa, pesquisa online, formulário de pesquisa, gerador de perguntas',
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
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
        { '@type': 'ListItem', position: 2, name: 'Criar pesquisa', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Gerador de pesquisas com IA do Formester',
      inLanguage: 'pt',
      description:
        'Gerador de pesquisas com IA gratuito que transforma um prompt, um PDF, uma imagem ou sua própria lista de perguntas em uma pesquisa. Edite as perguntas e compartilhe a pesquisa por link, QR code ou no seu site.',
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
        ratingCount: '33',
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

<style scoped src="../assets/css/pages/ai-survey-generator.css"></style>
