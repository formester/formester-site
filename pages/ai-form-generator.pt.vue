<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Gerar meu formulário"
      placeholder="Descreva o formulário que você precisa. Exemplo: uma pesquisa de satisfação com avaliação de 5 estrelas, um campo aberto para comentários e uma opção para autorizar contato posterior"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="editable-form" class="fmstr-cmp-afg-steps" aria-labelledby="fmstr-cmp-afg-steps-h2">
            <div class="fmstr-cmp-afg-steps__container">
              <div class="fmstr-cmp-afg-steps__header">
                <div class="fmstr-cmp-afg-steps__eyebrow">Da ideia ao formulário publicado</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">
                  Seu formulário é real e totalmente editável
                </h2>
                <p class="fmstr-cmp-afg-steps__sub">
                  Comece com um prompt, um PDF, uma imagem ou uma URL. Formester cria um formulário de verdade, que você
                  pode editar e publicar.
                </p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">1</div>
                    <div>
                      <h3>Receba campos editáveis, não um rascunho em texto</h3>
                      <p>Revise os tipos de campo, as validações e a lógica condicional no editor do Formester.</p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">2</div>
                    <div>
                      <h3>Publique onde o seu trabalho acontece</h3>
                      <p>
                        Compartilhe um link, incorpore o formulário, receba pagamentos ou envie as respostas para o seu
                        CRM.
                      </p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      alt="A IA do Formester criando um formulário real e editável a partir de um prompt digitado"
                      loading="eager"
                    />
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
          <section id="pdf-to-form" class="fmstr-cmp-afg-pdf" aria-labelledby="fmstr-cmp-afg-pdf-h2">
            <div class="fmstr-cmp-afg-pdf__container">
              <div class="fmstr-cmp-afg-pdf__header">
                <div class="fmstr-cmp-afg-pdf__eyebrow">De PDF para formulário</div>
                <h2 class="fmstr-cmp-afg-pdf__h2" id="fmstr-cmp-afg-pdf-h2">
                  Transforme qualquer PDF em um formulário preenchível
                </h2>
                <p class="fmstr-cmp-afg-pdf__sub">
                  Muitos dos formulários de que as equipes precisam já existem em PDF: fichas de admissão, fichas de
                  inscrição, termos de consentimento, solicitações. Em vez de recriá-los campo por campo,
                  <a
                    :href="lp('/features/convert-pdf-to-fillable-form/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >envie o arquivo</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-afg-pdf__grid">
                <div class="fmstr-cmp-afg-pdf__list">
                  <div v-for="(step, i) in pdfSteps" :key="step.name" class="fmstr-cmp-afg-pdf__step">
                    <div class="fmstr-cmp-afg-pdf__num">{{ i + 1 }}</div>
                    <p>{{ step.text }}</p>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-pdf__panel">
                  <div class="fmstr-cmp-afg-pdf__frame">
                    <img
                      class="fmstr-cmp-afg-pdf__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/pdf_to_form_v2_9968415264.gif"
                      alt="Envio de um PDF e a IA do Formester convertendo o arquivo em um formulário preenchível"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="fmstr-cmp-afg-pdf__note">
                Formester também pode enviar automaticamente a cada pessoa
                <a
                  :href="lp('/features/form-to-pdf/')"
                  style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                  >uma cópia em PDF do que ela enviou</a
                >. Assim, fichas de admissão e solicitações assinadas voltam sozinhas para o seu fluxo de documentos.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-compare">
            <div class="fmstr-cmp-afg-compare__container">
              <div class="fmstr-cmp-afg-compare__header">
                <div class="fmstr-cmp-afg-compare__eyebrow">Comparação</div>
                <h2 class="fmstr-cmp-afg-compare__h2">Formester comparado a Jotform, Fillout e Google Forms</h2>
                <p class="fmstr-cmp-afg-compare__sub">Compare os limites dos planos gratuitos e os preços atuais.</p>
              </div>
              <div class="fmstr-cmp-afg-compare__scroll">
                <table class="fmstr-cmp-afg-compare__table">
                  <thead>
                    <tr>
                      <th scope="col"></th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/formester.png"
                            alt="Logo do Formester"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Formester</span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/jotform.png"
                            alt="Logo do Jotform"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            :href="lp('/jotform-alternative/')"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Jotform</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/fillout.png"
                            alt="Logo do Fillout"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            :href="lp('/fillout-alternative/')"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Fillout</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/google-forms.png"
                            alt="Logo do Google Forms"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Google Forms</span
                        >
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Respostas no plano gratuito</th>
                      <td>Ilimitadas</td>
                      <td>100 por mês</td>
                      <td>1.000 por mês</td>
                      <td>Sem limite fixo (depende do armazenamento do Drive)</td>
                    </tr>
                    <tr>
                      <th scope="row">Formulários no plano gratuito</th>
                      <td>Ilimitados</td>
                      <td>5</td>
                      <td>Ilimitados</td>
                      <td>Sem limite definido</td>
                    </tr>
                    <tr>
                      <th scope="row">Primeiro plano pago</th>
                      <td>{{ personalMonthly.price }}/mês ({{ personalYearly.price }} no plano anual)</td>
                      <td>US$ 34/mês no plano anual</td>
                      <td>A partir de US$ 15/mês no plano anual</td>
                      <td>US$ 6 por usuário/mês (Workspace)</td>
                    </tr>
                    <tr>
                      <th scope="row">O que o primeiro plano pago oferece</th>
                      <td>Remoção da marca, lógica condicional, GA4 e GTM</td>
                      <td>Limites maiores: 1.000 envios, 25 formulários</td>
                      <td>Limites maiores: 2.000 respostas por mês</td>
                      <td>Mais armazenamento e controles de administração</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-afg-compare__note">
                Todos os planos do Formester, inclusive o Free, têm formulários, respostas e campos ilimitados. Os
                planos pagos acrescentam recursos. Na maioria dos concorrentes, os planos pagos aumentam o volume.
                Preços verificados em agosto de 2026.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="templates" class="fmstr-cmp-afg-who-uses" aria-labelledby="fmstr-cmp-afg-who-uses-heading">
            <div class="fmstr-cmp-afg-who-uses__container">
              <header class="fmstr-cmp-afg-who-uses__header">
                <h2 id="fmstr-cmp-afg-who-uses-heading" class="fmstr-cmp-afg-who-uses__heading">
                  Modelos para todas as equipes. Crie o seu com IA.
                </h2>
                <p class="fmstr-cmp-afg-who-uses__sub">
                  Para equipes de marketing, RH, educação e operações: escolha um modelo testado e use a IA para adaptar
                  as perguntas, os campos e o fluxo ao seu jeito de trabalhar. Os modelos estão em inglês.
                </p>
              </header>

              <div class="fmstr-cmp-afg-who-uses__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <component :is="team.icon" :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    <template v-if="team.inlineLink">
                      {{ team.before }}
                      <a
                        :href="lp(team.inlineLink.path)"
                        style="
                          color: #6941c6 !important;
                          text-decoration: underline !important;
                          text-underline-offset: 2px;
                        "
                        >{{ team.inlineLink.text }}</a
                      >{{ team.after }}
                    </template>
                    <template v-else>{{ team.body }}</template>
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" :href="lp(team.cta.path)">{{ team.cta.text }} →</a>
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
          <section class="fmstr-cmp-afg-api-mcp" aria-labelledby="fmstr-cmp-afg-api-mcp-title">
            <div class="fmstr-cmp-afg-api-mcp__container">
              <header class="fmstr-cmp-afg-api-mcp__header">
                <span class="fmstr-cmp-afg-api-mcp__eyebrow">Para desenvolvedores</span>
                <h2 id="fmstr-cmp-afg-api-mcp-title" class="fmstr-cmp-afg-api-mcp__title">
                  Os dados dos seus formulários, prontos para a IA que você já usa.
                </h2>
                <p class="fmstr-cmp-afg-api-mcp__intro">
                  Todo formulário do Formester vem com uma API REST e um servidor MCP, então os envios não param em um
                  CSV. Leve leads para o seu agente. Envie candidaturas direto para o seu copiloto de recrutamento.
                  Nenhuma outra ferramenta desta lista oferece MCP.
                </p>
              </header>

              <div class="fmstr-cmp-afg-api-mcp__grid">
                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">
                    Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.
                  </h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia os envios dos seus
                    formulários diretamente. Pergunte ao Claude “quais leads do formulário do webinar desta semana mais
                    se encaixam no seu perfil de cliente ideal?” ou use um agente personalizado para pontuar
                    candidaturas com base no perfil da vaga e destacar os melhores candidatos para o recrutador.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Ler a documentação do MCP (em inglês) →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge fmstr-cmp-afg-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">Ou crie direto na API REST.</h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Token self-service</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Plano Business ou superior</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Leve os envios para o seu data warehouse, envie do seu CRM links de formulário pré-preenchidos ou
                    monte um fluxo de enriquecimento de dados sob medida. Gere seu token em app.formester.com/api em
                    dois cliques, sem abrir chamado e sem esperar.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Ler a documentação da API (em inglês) →</a
                  >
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
                      Quando você envia um PDF, cola um prompt ou gera um formulário, esse conteúdo é usado para gerar o
                      seu formulário e mais nada. Conforme a seção 4.4 do nosso DPA, Formester não usa os Dados do
                      Cliente para análise, publicidade, marketing ou treinamento de produtos. A integração com o Google
                      Gemini que usamos nos recursos de IA segue o mesmo limite.
                    </p>
                    <p>
                      O conteúdo dos seus formulários é criptografado em trânsito e em repouso, com backups
                      criptografados e exclusão mediante solicitação. Formester ajuda você a cumprir o GDPR, o UK GDPR e
                      a CCPA, e a HIPAA com um BAA assinado no plano Enterprise.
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-feat" aria-labelledby="fmstr-cmp-afg-feat-h2">
            <div class="fmstr-cmp-afg-feat__container">
              <div class="fmstr-cmp-afg-feat__header">
                <h2 class="fmstr-cmp-afg-feat__h2" id="fmstr-cmp-afg-feat-h2">O que a IA faz por você</h2>
              </div>
              <div class="fmstr-cmp-afg-feat__grid">
                <div v-for="feature in features" :key="feature.title" class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
                    <component :is="feature.icon" :size="20" :stroke-width="1.8" />
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">{{ feature.title }}</h3>
                  <p class="fmstr-cmp-afg-feat__body">{{ feature.body }}</p>
                  <a class="fmstr-cmp-afg-feat__link" :href="lp(feature.path)">Saiba mais &rarr;</a>
                </div>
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
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-heading">
            <div class="fmstr-cmp-more-ai-tools__inner">
              <h2 id="fmstr-cmp-more-ai-tools-heading" class="fmstr-cmp-more-ai-tools__heading">
                Mais ferramentas de IA do Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.title"
                  class="fmstr-cmp-more-ai-tools__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">{{ tool.title }}</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Perguntas frequentes" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
// Portuguese AI form generator (FMST-2786), translated from pages/ai-form-generator.vue.
// The sections the English page hides with v-if="false" are left out. Styles are
// shared through assets/css/pages/ai-form-generator.css; unlike the English page,
// this one doesn't load Google Fonts (Inter is self-hosted in main.css).
import { Languages } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBrain from '@/components/icons/IconBrain.vue'
import IconCalendarList from '@/components/icons/IconCalendarList.vue'
import IconChartAxis from '@/components/icons/IconChartAxis.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconChartPie from '@/components/icons/IconChartPie.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconGitBranch from '@/components/icons/IconGitBranch.vue'
import IconGlobeGrid from '@/components/icons/IconGlobeGrid.vue'
import IconGraduationCap from '@/components/icons/IconGraduationCap.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconMegaphone from '@/components/icons/IconMegaphone.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconNodesJoin from '@/components/icons/IconNodesJoin.vue'
import IconPeoplePair from '@/components/icons/IconPeoplePair.vue'
import IconSearchPlus from '@/components/icons/IconSearchPlus.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconZap from '@/components/icons/IconZap.vue'
import { TEAM_COUNT } from '@/constants/userCount.pt'
import { businessMonthly, personalMonthly, personalYearly } from '@/constants/plan.pt'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/formulario-com-ia/'
const TITLE = 'Criar formulário com IA grátis | Formester'
const DESCRIPTION = `Crie formulários com IA grátis a partir de um prompt, PDF, imagem ou URL. Publique em 30 segundos e receba respostas ilimitadas. Mais de ${TEAM_COUNT} equipes já usam.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crie', highlight: false, color: '#000000', bold: false },
  { text: 'formulários com IA', highlight: true, color: '#000000', bold: false },
  { text: 'grátis: edite e publique em 30 segundos', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Descreva o que você precisa, cole uma URL ou envie um PDF ou uma imagem. Formester gera um formulário editável em 30 segundos. Depois é só publicar e receber respostas. O plano Free inclui formulários e respostas ilimitados.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Formulário de candidatura',
    text: 'Crie um formulário de candidatura para uma vaga de desenvolvedor React sênior, com upload de currículo e uma lista suspensa de pretensão salarial.',
  },
  {
    label: 'Pesquisa de cancelamento',
    text: 'Crie uma pesquisa de cancelamento com 5 perguntas para usuários de um SaaS B2B que cancelaram este mês.',
  },
  {
    label: 'Feedback de evento',
    text: 'Crie um formulário de feedback pós-evento com avaliação por estrelas para cada sessão e um campo perguntando o que deveríamos cortar.',
  },
]
const heroFooterItems = [
  { text: `Usado por mais de ${TEAM_COUNT} equipes` },
  { text: 'Nota 4,7/5 no G2' },
  { text: 'Grátis para sempre' },
  { text: 'Sem cartão de crédito' },
]

// Shared by the visible steps and the HowTo structured data.
const pdfSteps = [
  {
    name: 'Envie seu PDF',
    text: 'Envie seu PDF. Pode ser um documento diagramado ou a digitalização de um formulário em papel.',
  },
  {
    name: 'A IA identifica os campos',
    text: 'A IA identifica os campos e recria cada um como um campo interativo: caixas de texto, caixas de seleção, listas suspensas.',
  },
  {
    name: 'Publique',
    text: 'Publique. As pessoas preenchem o formulário por um link, e os envios chegam ao seu painel em vez da sua caixa de entrada.',
  },
]

const teams = [
  {
    icon: IconMegaphone,
    title: 'Marketing',
    body: 'Captação de leads, inscrições em eventos e feedback de campanhas. Crie um formulário para cada campanha no tempo de escrever o briefing e envie as respostas direto para o seu CRM.',
    cta: { path: '/templates/categories/lead-generation/', text: 'Ver modelos de captação de leads' },
  },
  {
    icon: IconUsers,
    title: 'Equipes de RH',
    body: 'Candidaturas, pesquisas de onboarding e avaliações 360°. Cole a descrição da vaga e a IA monta o formulário de candidatura, já com upload de currículo e lista suspensa de pretensão salarial.',
    cta: { path: '/templates/categories/job-application-forms/', text: 'Ver modelos de candidatura' },
  },
  {
    icon: IconGraduationCap,
    title: 'Professores',
    body: 'Quizzes, trabalhos e feedback dos alunos. Gere avaliações alinhadas ao seu currículo em segundos com o criador de quiz com IA.',
    cta: { path: '/templates/categories/quizzes/', text: 'Ver modelos de quiz' },
  },
  {
    icon: IconNodesJoin,
    title: 'Instrutores e coaches',
    body: 'Levantamento de necessidades de treinamento, diagnóstico de lacunas de competências e feedback pós-sessão. Transforme um programa de curso em uma avaliação prévia com um único prompt.',
    cta: { path: '/templates/categories/training-forms/', text: 'Ver modelos de treinamento' },
  },
  {
    icon: IconPeoplePair,
    title: 'Fundadores',
    body: 'Entrevistas com clientes, feedback de produto e pesquisas de cancelamento. Gere a pesquisa, compartilhe o link e veja as análises de abandono no mesmo dia.',
    cta: { path: '/templates/categories/feedback-forms/', text: 'Ver modelos de feedback' },
  },
  {
    icon: IconSearchPlus,
    title: 'Pesquisadores',
    before: 'Instrumentos de pesquisa,',
    inlineLink: { path: '/consent-form-generator/', text: 'termos de consentimento' },
    after:
      ' e triagem de participantes. Use junto com o gerador de pesquisas com IA para criar perguntas com rigor de pesquisa acadêmica.',
    cta: { path: '/templates/categories/analysis-and-assessment/', text: 'Ver modelos de avaliação' },
  },
  {
    icon: IconCalendarList,
    title: 'Organizadores de eventos',
    body: 'Inscrições, envio de propostas de palestrantes e feedback pós-evento. Monte todos os formulários do evento com três prompts e acompanhe as respostas chegando em tempo real.',
    cta: { path: '/templates/categories/registration-forms/', text: 'Ver modelos de inscrição em eventos' },
  },
  {
    icon: IconHeart,
    title: 'ONGs',
    body: 'Cadastro de voluntários, cadastro de doadores e pedidos de financiamento. Gere em segundos formulários preparados para conformidade a partir do PDF com os requisitos do financiador.',
    cta: { path: '/templates/categories/donation-forms/', text: 'Ver modelos de doação' },
  },
]

const features = [
  {
    icon: IconListChecks,
    title: 'Criador de quiz com IA',
    body: 'Descreva o tema e a IA escreve as perguntas, escolhe os formatos e configura a correção automática. Adicione nota mínima, pesos por pergunta ou pontuação negativa sem mexer em nenhuma fórmula.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGitBranch,
    title: 'Lógica condicional com IA',
    body: 'Criar ramificações antes exigia mapear cada caminho à mão. Diga à IA “se a resposta for não, pule para o fim” e ela monta a lógica para você, para que cada pessoa veja só as perguntas que se aplicam a ela.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
  {
    icon: Languages,
    title: 'Tradução com IA',
    body: 'Traduza um formulário para mais de 180 idiomas com um clique. A IA traduz todos os campos, você pode editar qualquer texto depois e mantém um único formulário em vez de uma cópia por idioma.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconFileCheck,
    title: 'Gerador de provas com IA',
    body: 'Informe no prompt o assunto e o nível de dificuldade, e ele devolve uma prova com pontuação, perguntas, opções e feedback. Adicione um limite de tempo e um limite de tentativas antes de compartilhar.',
    path: '/test-creator/',
  },
  {
    icon: IconChartAxis,
    title: 'Gerador de pesquisas com IA',
    body: 'Diga qual decisão você precisa tomar e a IA monta a pesquisa que vai embasá-la: ordem das perguntas, tipos de escala e uma pergunta aberta onde ela realmente faz sentido.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconChartPie,
    title: 'Criador de enquetes com IA',
    body: 'Digite a pergunta que você quer resolver e receba uma enquete pronta para compartilhar, com um resumo dos resultados.',
    path: '/poll-maker/',
  },
]

const testimonialsHeading = [
  { text: 'O que as equipes dizem sobre o Formester', highlight: false, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Shawn',
    position: 'Avaliação no Trustpilot · abril de 2026',
    comment:
      'Com o criador de formulários com IA, tudo fica muito fácil de configurar: ele fez 75% do meu formulário e os outros 25% foram ajustes. Junto com a automação com agentes de IA depois de cada envio, é um pacote incrível.',
  },
  {
    id: 2,
    name: 'Natasha',
    position: 'Avaliação no Trustpilot · junho de 2026',
    comment:
      'Encontraram uma solução criativa para que meu formulário ficasse e funcionasse exatamente como eu queria. Também respondem muito rápido e ajudam muito!',
  },
  {
    id: 3,
    name: 'Heléne Jordaan',
    position: 'Avaliação no Trustpilot · agosto de 2025',
    comment: 'O plano gratuito é o melhor entre todas as opções que comparei. A IA também ajuda muito.',
  },
]

const cta = {
  title: [{ text: 'Precisa de um formulário? Gere agora.' }],
  description:
    'Comece com um formulário gerado, deixe-o do seu jeito e publique quando estiver pronto. O plano Free inclui formulários e respostas ilimitados.',
  buttons: [{ link: '#ai-form-builder', text: 'Gerar um formulário' }],
}

const moreTools = [
  {
    icon: IconBrain,
    title: 'Criador de quiz com IA',
    desc: 'Gere avaliações com gabarito em segundos.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconChartColumns,
    title: 'Gerador de pesquisas com IA',
    desc: 'Instrumentos de pesquisa com rigor acadêmico a partir de um briefing.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeGrid,
    title: 'Formulários multilíngues com IA',
    desc: 'Traduza automaticamente qualquer formulário para mais de 50 idiomas.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    title: 'Automação de fluxos de trabalho',
    desc: 'Dispare IA, e-mails e webhooks depois de cada envio.',
    path: '/features/workflows/',
  },
]

const faqList = [
  {
    header: 'O que é um gerador de formulários com IA?',
    body: 'Um gerador de formulários com IA transforma uma descrição em linguagem comum, um PDF, uma imagem ou um trecho de texto em um formulário estruturado e preenchível. Em vez de arrastar campos para uma tela, você descreve o formulário de que precisa (“um formulário de candidatura para desenvolvedor front-end com upload de currículo e um campo para o LinkedIn”) e a IA cria as perguntas, escolhe os tipos de campo e configura a lógica condicional para você.',
  },
  {
    header: 'Como funciona o gerador de formulários com IA?',
    body: 'Você fornece um ponto de partida: uma descrição por escrito, uma lista de perguntas que você já tem ou um PDF. A IA lê esse conteúdo, escreve os campos, escolhe o tipo de pergunta certo para cada um e monta um formulário pronto para usar. A partir daí, você pode editar qualquer campo, mudar o visual do formulário ou pedir que a IA faça as alterações. A maioria dos formulários fica pronta em 30 segundos.',
  },
  {
    header: 'Criar formulário com IA é grátis?',
    body: 'Sim. Não é preciso cartão de crédito no cadastro, e o plano gratuito não tem limite de formulários nem de respostas. Os planos pagos acrescentam marca personalizada, lógica condicional e acesso à API. Veja os preços para conhecer os detalhes de cada plano.',
  },
  {
    header: 'Posso editar um formulário gerado?',
    body: 'Sim. Você descreve o formulário e o gerador devolve uma versão funcionando, então não há nada para aprender antes de começar. Depois, a edição é por arrastar e soltar, e se você preferir não mexer no editor, pode dizer à IA o que mudar.',
  },
  {
    header: 'Posso personalizar os formulários gerados pela IA?',
    body: 'Sim. Todo formulário gerado abre no editor padrão, onde você pode adicionar ou remover campos, mudar o layout, aplicar o seu kit de marca e ajustar o design até o nível de CSS personalizado.',
  },
  {
    header: 'O ChatGPT consegue criar um formulário?',
    body: 'O ChatGPT consegue rascunhar perguntas e rótulos de campos, mas não hospeda um formulário publicado e preenchível que você possa compartilhar, usar para receber respostas ou conectar ao seu CRM. Um gerador de formulários com IA como o Formester faz as duas partes: gera as perguntas e as publica como um formulário em uma URL compartilhável, com um back-end que armazena as respostas.',
  },
  {
    header: 'Posso transformar um PDF, uma imagem ou uma URL em um formulário?',
    body: 'Sim. Envie um PDF não preenchível, como um formulário de imposto digitalizado ou uma ficha de inscrição para imprimir, e a IA do Formester identifica os campos, recria cada um como um campo interativo e publica o resultado como um formulário online preenchível. Sem recriar nada à mão.',
  },
  {
    header: 'Qual é a melhor IA para criar formulários?',
    body: 'Entre as ferramentas feitas especificamente para gerar formulários com IA estão Formester, Jotform, Fillout, Makeform, Weavely e Typeform. Assistentes de uso geral, como ChatGPT e Gemini, podem sugerir o conteúdo do formulário, mas não publicam formulários. Na hora de escolher, procure geração gratuita sem cadastro, suporte a vários pontos de partida (prompt, PDF, imagem, URL) e conexão direta com o seu CRM e as suas ferramentas de automação.',
  },
  {
    header: 'A IA pode preencher um formulário por mim?',
    body: 'A IA do Formester gera o formulário. Preencher é outro fluxo de trabalho. Se o seu objetivo é preencher um formulário automaticamente com dados de outra fonte (por exemplo, preencher um endereço de entrega com base em um registro do CRM), você pode conectar o Formester ao seu CRM pelas nossas integrações. Em formulários respondidos por pessoas, quem preenche digita as próprias respostas.',
  },
  {
    header: 'Quanto custa o gerador de formulários com IA?',
    body: 'Nada para começar. O plano gratuito custa US$ 0 para sempre, com formulários e respostas ilimitados. O Personal custa US$ 13 por mês e remove a marca do Formester. O Business custa US$ 49 por mês e acrescenta acesso à API e exportação em PDF. Nenhum plano cobra por formulário ou por resposta.',
  },
  {
    header: 'Qual é a diferença entre o Formester e o gerador de formulários com IA do Jotform?',
    body: 'Os dois geram formulários a partir de um prompt. A diferença aparece no plano gratuito: o plano gratuito do Jotform permite 5 formulários e 100 envios por mês, enquanto o do Formester não tem limite para nenhum dos dois. Em compensação, o Jotform tem um catálogo de modelos e integrações muito maior, o que faz diferença em fluxos corporativos complexos. Se a sua escolha depende do que você recebe sem pagar, o Formester é a opção mais forte.',
  },
  {
    header: 'O que posso usar para gerar um formulário?',
    body: 'Um prompt em linguagem comum, uma lista de perguntas que você já tem, um PDF, uma imagem ou uma URL pública. O PDF pode ser um documento diagramado ou a digitalização de um formulário em papel. Nos dois casos, a IA lê a estrutura e a recria com campos interativos.',
  },
  {
    header: 'O Formester treina modelos de IA com os dados dos meus formulários?',
    body: 'Não. Os dados dos clientes não são usados para análise, publicidade ou treinamento de modelos, nem nossos nem de terceiros. Isso inclui seus prompts, o conteúdo dos seus formulários e os envios das pessoas que respondem. Os dados são criptografados em trânsito e em repouso, e Formester está em conformidade com o GDPR, o UK GDPR e a CCPA.',
  },
  {
    header: 'As pessoas precisam de uma conta para preencher meu formulário?',
    body: 'Não. Você compartilha um link, um QR code ou incorpora o formulário no seu site, e qualquer pessoa pode preenchê-lo no navegador. Também é possível receber envios anônimos se você preferir não coletar a identidade de ninguém.',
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
        'formulário com IA, criar formulário com IA, gerador de formulários com IA, criador de formulários, criar formulário online grátis',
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
        { '@type': 'ListItem', position: 2, name: 'Formulário com IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Gerador de formulários com IA do Formester',
      inLanguage: 'pt',
      description:
        'O gerador de formulários com IA do Formester transforma um prompt, um PDF, uma URL ou uma imagem em um formulário editável e pronto para usar em 30 segundos. O plano Free inclui formulários e respostas ilimitados.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/pt/precos/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      })),
      aggregateRating: { '@type': 'AggregateRating', ratingCount: '450', ratingValue: '4.7' },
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
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto-pdf`,
      name: 'Como transformar um PDF em um formulário preenchível',
      inLanguage: 'pt',
      step: pdfSteps.map((step, i) => ({ '@type': 'HowToStep', position: i + 1, name: step.name, text: step.text })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-form-generator.css"></style>
