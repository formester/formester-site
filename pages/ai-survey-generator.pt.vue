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
                  Três pesquisas reais que ele escreveu em menos de um minuto
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  O mesmo gerador, três pontos de partida: um prompt, um PDF e um modelo. Role dentro de cada cartão
                  para ver as perguntas que saíram.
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
                      <p class="fmstr-cmp-survey-previews__meta"><b>Resultado:</b> {{ card.output }}</p>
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
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Abrir este rascunho no editor →</a>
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
                  Tudo o que o gerador aceita, entrega e conecta
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Três pontos de partida, três formatos de saída, seis formas de envio e uma lista de integrações
                  nativas fácil de ler.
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
                    Identifique o viés antes de publicar
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      Formulações tendenciosas, carregadas, duplas, absolutas e prescritivas são sinalizadas antes do
                      envio. O gerador não finge ser perfeito. A revisão final acontece no editor, com os alertas de
                      viés ao lado de cada pergunta suspeita.
                    </p>
                    <p>
                      Todo rascunho passa pelo editor antes de ser publicado. Reescreva a pergunta, troque a escala,
                      remova o campo, mude a ordem. A IA resolve os 80% óbvios, e você dedica seu tempo aos 20% que
                      pedem julgamento humano.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">O que o editor sinaliza</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Cinco tipos de viés que a IA identifica</h3>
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
                  Os dois publicam pesquisas. Só um sabe a diferença entre uma escala Likert e uma pergunta tendenciosa.
                  Veja em oito linhas onde cada um vale a pena.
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
              <p class="fmstr-cmp-comparison-table__caption">A IA é a editora. A estratégia continua sendo sua.</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="O fluxo é o mesmo, seja com um prompt, um briefing em PDF ou um dos mais de 100 modelos."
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
                  Três coisas que o nosso gerador de pesquisas faz e uma tela em branco não faz
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Crie pesquisas na hora com um gerador de pesquisas com IA que escreve perguntas relevantes a partir do
                  seu prompt e reduz o trabalho manual.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Elimina o custo da tela em branco</h3>
                  <p class="fmstr-cmp-benefits__body">
                    A maioria das pesquisas leva 90 minutos para ser escrita. O difícil não são as perguntas, e sim
                    escolher por onde começar. Cole sua ideia, receba um rascunho e edite. A primeira pergunta útil
                    aparece em menos de 30 segundos.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Parte das perguntas que funcionam de verdade</h3>
                  <p class="fmstr-cmp-benefits__body">
                    O gerador se baseia em padrões de CSAT, NPS, eNPS e pesquisas de pulso que alcançam de 20 a 30% de
                    taxa de resposta em pesquisas com clientes e 76% na pesquisa média com funcionários, segundo
                    benchmarks do setor de 2025. Use os padrões, reescreva as perguntas e publique a pesquisa.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Identifique o viés antes de publicar</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Formulações tendenciosas, duplas, absolutas e prescritivas são sinalizadas antes do envio. O gerador
                    não finge ser perfeito. Cerca de um terço dos itens de pesquisa escritos por IA passa nos testes
                    psicométricos sem edições, segundo um estudo de 2025 da revista Current Psychology, e é por isso que
                    todo rascunho passa pelo editor antes de ser publicado.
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
                  Feito para a equipe que precisa enviar a pesquisa na segunda-feira
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Seis tipos de equipe abrem este gerador toda semana. Cada uma começa de um ponto diferente, e todas
                  publicam pelo mesmo fluxo. Os modelos estão em inglês.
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
                  Mais de 100 modelos de pesquisa que já passam na verificação de viés
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Cada modelo é uma pesquisa real que já publicamos ou que segue um benchmark publicado. Escolha um,
                  cole um prompt para adaptá-lo e envie. Os modelos estão em inglês.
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
                <a :href="lp('/templates/categories/survey-forms/')">Ver todos os mais de 100 modelos de pesquisa →</a>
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
                      Os Dados do Cliente enviados ao Formester não são usados para treinar modelos de IA, veicular
                      publicidade, fazer análises ou alimentar ações de marketing. Isso está escrito na seção 4.4 do
                      nosso Data Processing Addendum (DPA), não escondido em um artigo de ajuda. O mecanismo de IA que
                      escreve suas perguntas é o Google Gemini, listado entre os subprocessadores do nosso DPA para que
                      você possa verificar em 30 segundos.
                    </p>
                    <p>
                      Sua conta é criptografada em repouso, suas respostas trafegam por TLS e os dados de pagamento têm
                      uma camada extra de AES-256 por meio do Stripe. Estamos em conformidade com o GDPR, o UK GDPR e a
                      CCPA. Ainda não temos as certificações SOC 2 e ISO 27001, e dizemos isso na página de segurança em
                      vez de dar a entender o contrário. Para dados sujeitos à HIPAA, assinamos um BAA no
                      <a :href="lp('/enterprise/')">plano Enterprise</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">Seção 4.4 do DPA · janeiro de 2026</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    “Formester não usará os Dados do Cliente para fins de análise, publicidade, marketing ou treinamento
                    de modelos de inteligência artificial ou aprendizado de máquina, exceto quando estritamente
                    necessário para prestar os Serviços.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Data Processing Addendum (DPA) do Formester, em vigor desde janeiro de 2026. Traduzido do inglês.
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
                  Toda pesquisa do Formester vem com uma API REST e um servidor MCP, então as respostas não param em um
                  CSV. Leve o NPS para o seu agente de sucesso do cliente. Envie o eNPS para o seu copiloto de RH.
                  Nenhuma outra ferramenta desta lista oferece MCP.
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
                    diretamente. Pergunte ao Claude “o que os detratores disseram no último trimestre?” ou use um agente
                    personalizado para sinalizar respostas com CSAT baixo para o gerente de contas de plantão. A mesma
                    integração alimenta copilotos de RH que acompanham o eNPS em tempo real.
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
                    <span class="fmstr-cmp-api-mcp__chip">Plano Business ou superior</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Leve as respostas para o seu data warehouse, envie do seu CRM links de pesquisa pré-preenchidos ou
                    monte um fluxo de análise sob medida. Gere seu token em app.formester.com/api em dois cliques, sem
                    abrir chamado e sem esperar.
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
                  O mesmo mecanismo de criação, aplicado a outras quatro coisas que você provavelmente também precisa
                  criar hoje.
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
import { personalMonthly } from '@/constants/plan.pt'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/criar-pesquisa/'
const TITLE = 'Criar pesquisa online com IA grátis | Formester'
const DESCRIPTION =
  'Crie uma pesquisa online grátis com IA: cole um prompt ou envie um PDF e receba as perguntas em segundos. Compartilhe por link, QR code ou no seu site.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crie uma pesquisa com IA:', highlight: false, color: '#000000' },
  { text: 'a IA escreve as perguntas', highlight: true, color: '#000000' },
  { text: 'a partir de um prompt ou PDF', highlight: false, color: '#000000' },
]
const heroDescription =
  'Cole um prompt, envie um PDF ou escolha um modelo. O gerador de pesquisas com IA do Formester prepara a lógica das perguntas, as escalas de resposta e as ramificações, e entrega uma pesquisa que você pode enviar em dois cliques.'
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
  { text: 'Mais de 100 modelos de pesquisa' },
  { text: 'Mais de 1.000 integrações' },
]

const trustbadgesTitle = [
  {
    text: `Mais de ${USER_COUNT} empresas no mundo todo confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'A partir de um prompt',
    name: 'CSAT trimestral, e-mail pós-compra',
    sourceLabel: 'Prompt',
    source:
      '“Pesquisa trimestral de satisfação do cliente para uma equipe de SaaS. Escala Likert e perguntas abertas. 8 perguntas.”',
    output: '8 perguntas, pontuação pronta para CSAT, lógica condicional na P6',
    duration: '~3 min',
    foot: 'As 8 perguntas estão visíveis. Role para ver a lógica.',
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
        type: 'Condicional',
        text: 'O que teria feito o dia de hoje valer nota 10/10? (aparece quando a P1 é 3 ou menos)',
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
    output: '12 perguntas, pontuação eNPS, três grupos de temas',
    duration: '~5 min',
    foot: '12 perguntas, com três grupos de temas marcados automaticamente.',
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
      { type: 'Múltipla escolha', text: 'Com que frequência você colabora com equipes de áreas próximas?' },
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
    output: '10 perguntas, ramificação condicional por frequência de uso',
    duration: '~4 min',
    foot: '10 perguntas, com ramificação por frequência de uso.',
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
        type: 'Condicional',
        text: 'Qual parte pareceu mal resolvida? (aparece quando a P4 é 3 ou menos)',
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
    text: 'Um prompt em texto, uma lista de perguntas que você já tem ou um briefing em PDF. A IA lê o arquivo e escreve uma pesquisa a partir do conteúdo, em vez de só copiá-lo.',
    chips: ['Prompt', 'Colar perguntas', 'Upload de PDF'],
  },
  {
    icon: IconCircleLines,
    label: 'Tipos de pergunta',
    sub: 'O que a IA gera',
    text: 'Múltipla escolha, escolha única e lista suspensa. Verdadeiro ou falso vem como escolha única, com Verdadeiro e Falso como as duas opções. Perguntas abertas, escalas, avaliações, NPS e campos de data são adicionados no editor com um clique.',
    chips: [
      'Múltipla escolha',
      'Escolha única',
      'Lista suspensa',
      'Verdadeiro / falso',
      'Aberta (no editor)',
      'Escala NPS / CSAT',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Compartilhamento',
    sub: 'Onde a pesquisa é publicada',
    text: 'Link público, QR code (PNG, JPEG ou SVG, com cores personalizáveis) ou incorporada no site em seis layouts. A incorporação funciona no Webflow, WordPress, Wix, Shopify, Canva e em qualquer HTML personalizado.',
    chips: ['Link', 'QR code', 'Incorporado padrão', 'Pop-up', 'Barra lateral', 'Aba lateral', 'Popover', 'Tela cheia'],
  },
  {
    icon: IconChartLine,
    label: 'Integrações',
    sub: 'Para onde vão os dados',
    text: 'Integrações nativas com HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly e n8n, além de webhooks (envio criado, atualizado ou excluído) e o Zapier para todo o resto. Dispare fluxos de trabalho a cada envio, leve as respostas direto para um CRM ou encaminhe automaticamente de acordo com a resposta.',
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
    text: ', que partem de suposições que a pessoa não confirmou (“Com que frequência você...”).',
  },
  { name: 'Perguntas duplas', text: ', que perguntam duas coisas ao mesmo tempo (“Foi rápido e fácil?”).' },
  {
    name: 'Termos absolutos',
    text: ', com palavras como “sempre”, “nunca” e “todo” que forçam uma leitura de tudo ou nada.',
  },
  {
    name: 'Escalas prescritivas',
    text: ', em que os próprios rótulos das opções carregam um julgamento de valor (“excelente / ruim”).',
  },
]

const comparisonRows = [
  {
    label: 'Tempo até o primeiro rascunho',
    ai: '~30 segundos a partir de um prompt ou PDF',
    manual: 'De 60 a 90 minutos escrevendo à mão',
  },
  {
    label: 'Detecção de armadilhas de viés',
    ai: 'Sinaliza formulações tendenciosas, duplas, absolutas e prescritivas antes de publicar',
    manual: 'Nenhuma',
  },
  {
    label: 'Variedade de tipos de pergunta',
    ai: 'Múltipla escolha, escolha única, lista suspensa, escala, avaliação, NPS, verdadeiro ou falso, aberta',
    manual: 'Os mesmos tipos, configurados à mão pergunta por pergunta',
  },
  {
    label: 'Lógica e ramificação',
    ai: 'Lógica condicional sugerida e aplicada automaticamente (detratores e promotores seguem caminhos diferentes)',
    manual: 'Criada à mão, regra por regra',
  },
  {
    label: 'Consistência da marca',
    ai: 'A IA reescreve no tom de voz da sua marca depois que você envia o seu kit de marca',
    manual: 'Edição manual pergunta por pergunta',
  },
  {
    label: 'Vários idiomas',
    ai: 'Mais de 180 idiomas com tradução por IA, sincronizados enquanto você edita',
    manual: 'Tradução manual ou pagamento por idioma',
  },
  {
    label: 'Rascunho baseado na fonte',
    ai: 'Lê um briefing em PDF e escreve as perguntas a partir do seu próprio material',
    manual: 'Não cria rascunhos a partir de um briefing',
  },
  {
    label: 'Quando o tradicional é melhor',
    ai: 'Em nenhum caso no dia a dia das pesquisas',
    manual: 'Questionários altamente regulados (clínicos, avisos legais) em que a redação literal é obrigatória',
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
    title: 'Digite seu prompt',
    description_markdown:
      'Digite um prompt, envie um briefing em PDF ou escolha um modelo. Seja tão específico quanto quiser. “Pesquisa trimestral de engajamento para uma equipe de vendas de 40 pessoas, 8 perguntas, Likert e duas abertas” gera um rascunho melhor que “faça uma pesquisa com funcionários”.',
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
      'Compartilhe um link público, um QR code ou incorpore a pesquisa em qualquer site em seis layouts (padrão, pop-up, barra lateral, aba lateral, popover, tela cheia). As integrações nativas com HubSpot, Google Sheets, Slack, Stripe e Calendly são acionadas a cada envio',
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
    description_markdown: `Acompanhe as respostas em tempo real no painel de **[análise de formulários](${lp('/features/form-analytics/')})**. Exporte os resultados em CSV ou para o Google Sheets para uma análise mais profunda. Use os envios parciais para ver respostas incompletas ou abandonadas.`,
    cardImage: strapiImage(
      'Component_925_1_ee09d93084.svg',
      'Captura de tela dos envios parciais no Formester',
      682,
      522,
    ),
  },
]

const extrasTitle = [{ text: 'Recursos avançados de pesquisa com IA', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Coleta de pesquisas offline',
    description_markdown: `Sem internet? Sem problema! Permita que as pessoas **[respondam pesquisas offline](${lp('/features/offline-forms/')})**. Quando a conexão voltar, as respostas são sincronizadas automaticamente.`,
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
    description_markdown: `Cada pesquisa ganha um **[QR code exclusivo](${lp('/features/qr-code-generator/')})**, para que os participantes acessem e respondam a pesquisa com uma simples leitura.`,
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
    description_markdown: `Envie automaticamente e-mails de confirmação, agradecimento ou acompanhamento para quem respondeu com a **[resposta automática por e-mail](${lp('/features/autoresponder-email/')})**. Você também pode receber notificações na hora quando chegam novas respostas.`,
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
    description_markdown: `Integre com Google Sheets, Slack, HubSpot, Zapier e outros para **[automatizar fluxos de trabalho](${lp('/integrations/')})** e obter insights sem esforço.`,
    cardImage: strapiImage('Component_925_14616b0736.svg', 'Tela de publicação de formulários do Formester', 682, 521),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Equipes de RH',
    body: 'Faça pesquisas trimestrais de engajamento, eNPS, entrevistas de desligamento e acompanhamento de onboarding. Envie uma descrição de vaga ou um documento de valores em PDF, e a IA mantém a linguagem consistente em todo o ciclo.',
    link: 'Modelo de engajamento de funcionários',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Valide posicionamento e mensagens, faça pesquisas de reconhecimento de marca e colete feedback pós-campanha. A IA reescreve as perguntas no tom da sua marca, em vez de soar como um instituto de pesquisa de mercado.',
    link: 'Modelo de reconhecimento de marca',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Gerentes de produto',
    body: 'Teste a utilidade de um recurso antes de construí-lo, valide nomes e encontre a pergunta de que o seu roadmap já precisa. Cole um PRD e a pesquisa chega às pessoas certas em menos de uma hora.',
    link: 'Modelo de feedback de clientes',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Sucesso do cliente',
    body: 'NPS, CSAT, pontuação de risco de cancelamento e pesquisas pós-atendimento. A lógica condicional encaminha detratores e promotores para o acompanhamento certo automaticamente.',
    link: 'Modelo de satisfação do cliente',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Pesquisadores',
    body: 'Conduza estudos de pesquisa de mercado, pesquisas de triagem e acompanhamento longitudinal de grupos. A IA ajuda você a evitar as quatro armadilhas de viés mais comuns (perguntas tendenciosas, duplas, absolutas e prescritivas) antes de publicar.',
    link: 'Modelo de comportamento do consumidor',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Professores e instrutores',
    body: 'Feedback de cursos, avaliação de professores, avaliação pós-treinamento e reflexão de fim de semestre. Transforme a mesma pesquisa em um quiz com um clique quando precisar dar nota às respostas.',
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
    desc: 'Um formulário de origem, mais de 180 idiomas, sempre sincronizados.',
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
    body: 'A IA do Formester gera perguntas inteligentes, melhora a estrutura e cria pesquisas prontas para uso com base no que você informar.',
  },
  {
    header: 'Posso editar as perguntas da pesquisa geradas pela IA?',
    body: 'Sim. Você pode personalizar as perguntas por completo, adicionar novas e ajustar o layout quando quiser.',
  },
  {
    header: 'Criar pesquisa com a IA do Formester é grátis?',
    body: 'Sim. Você pode usar os recursos básicos de pesquisa com IA de graça. As ferramentas avançadas estão nos planos pagos.',
  },
  {
    header: 'Posso transformar minha pesquisa em um quiz ou uma enquete?',
    body: 'Sim, nos dois casos. No mesmo editor, uma pesquisa vira um quiz com pontuação, com pesos por pergunta, nota mínima para aprovação e limite de tempo. Com um clique, uma pesquisa vira uma enquete de uma pergunta só, para incorporar em redes sociais ou em um popover de aba lateral.',
  },
  {
    header: 'O que o gerador de pesquisas com IA aceita?',
    body: 'Três coisas. Um prompt em texto (escreva o que você precisa com as suas palavras), uma lista de perguntas (o Formester reordena, edita e estrutura as perguntas) ou um briefing em PDF (a IA lê o arquivo e escreve as perguntas a partir do seu próprio material). Arquivos DOCX, PowerPoint, imagens e URLs públicas não são aceitos hoje.',
  },
  {
    header: 'Quais tipos de pergunta a IA gera?',
    body: 'Múltipla escolha, escolha única e lista suspensa. Verdadeiro ou falso vem como escolha única, com Verdadeiro e Falso como as duas opções. Perguntas abertas, escalas, avaliações, NPS e campos de data são adicionados no editor com um clique.',
  },
  {
    header: 'O que o plano gratuito inclui de verdade?',
    body: 'Formulários ilimitados, respostas ilimitadas, o gerador de pesquisas com IA, todos os tipos de campo, análise de abandono e cobrança de pagamentos. A marca do Formester aparece nas pesquisas do plano gratuito. A remoção da marca começa no plano Personal, por US$ 13/mês.',
  },
  {
    header: 'O que o Formester faz com os dados que eu envio para a IA?',
    body: 'Os Dados do Cliente não são usados para treinar modelos de IA, veicular publicidade, fazer marketing ou alimentar análises, conforme a seção 4.4 do nosso DPA. O mecanismo de IA é o Google Gemini, listado entre os subprocessadores do mesmo DPA. Estamos em conformidade com o GDPR, o UK GDPR e a CCPA. Os dados trafegam por TLS, ficam criptografados em repouso e os dados de pagamento têm uma camada extra de AES-256 por meio do Stripe.',
  },
  {
    header: 'Como compartilho uma pesquisa criada com IA?',
    body: 'Há três opções. Um link público (com proteção por senha opcional), um QR code (que pode ser baixado em PNG, JPEG ou SVG, com cores personalizáveis) ou um código de incorporação em seis layouts: padrão, pop-up, barra lateral, aba lateral, popover e tela cheia. A incorporação funciona no Webflow, WordPress, Wix, Shopify, Canva ou em qualquer HTML personalizado.',
  },
  {
    header: 'Posso fazer uma pesquisa em outro idioma?',
    body: 'Sim. A tradução com IA oferece mais de 180 idiomas a partir de uma única pesquisa de origem, e as traduções continuam sincronizadas se você editar o original. Também é possível traduzir manualmente, campo por campo, se você quiser controle total sobre a redação.',
  },
  {
    header: 'Quais integrações são acionadas automaticamente a cada nova resposta?',
    body: 'Nativas: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 e GTM. Os webhooks são acionados quando um envio é criado, atualizado ou excluído. O Zapier cobre o resto, com mais de 1.000 apps. O preenchimento automático a partir do Google Sheets, Airtable, Notion, Excel e da maioria dos CRMs também é suportado.',
  },
  {
    header: 'As perguntas de pesquisa geradas por IA são precisas?',
    body: 'Um estudo de 2025 da BMC Medical Education concluiu que 22% das questões geradas por IA em que se escolhe a melhor resposta podiam ser usadas sem alterações, 47% precisavam de pequenas revisões e 31% tiveram de ser refeitas. Outro estudo de 2025, da Current Psychology, concluiu que cerca de dois terços dos itens de pesquisa gerados por IA tinham boas propriedades psicométricas (cargas fatoriais acima de 0,40), e um terço equivalia a medidas consagradas escritas por pessoas. Resumindo: a IA entrega um bom rascunho rápido. O editor transforma esse rascunho em uma pesquisa que vale a pena aplicar.',
  },
  {
    header: 'É possível responder uma pesquisa offline?',
    body: 'Sim. Com o modo de formulário offline do Formester, as pessoas podem responder uma pesquisa sem conexão com a internet. As respostas são sincronizadas automaticamente quando o aparelho volta a se conectar. É útil para pesquisa de campo, pesquisas em lojas, eventos e coleta de dados em áreas rurais.',
  },
]

const cta = {
  title: [{ text: 'Pronto para criar o formulário perfeito?' }],
  description: 'Tenha acesso à IA avançada, formulários ilimitados e muito mais. Veja os preços para mais detalhes.',
  // Without a link the button opens the Portuguese sign-up.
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
        'Gerador de pesquisas com IA gratuito que transforma um prompt, um PDF ou uma lista de perguntas em uma pesquisa pronta para uso. Edite antes de publicar, envie em mais de 180 idiomas e receba respostas online ou offline.',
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
