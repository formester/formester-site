<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Générer mon sondage"
      placeholder="Baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes. 8 questions, avec échelles de Likert et questions ouvertes"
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
                <span class="fmstr-cmp-survey-previews__eyebrow">Voyez-le à l’œuvre</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Exemples de sondages pour commencer
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  Un générateur de sondages IA rédige les questions à partir d’une courte description. Voici à quoi peut
                  ressembler un sondage créé à partir d’un prompt, d’un PDF ou d’un modèle.
                </p>
              </header>
              <div class="fmstr-cmp-survey-previews__grid">
                <div v-for="card in previewCards" :key="card.name" class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ card.cat }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ card.name }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ card.sourceLabel }} :</b> {{ card.source }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Utile pour :</b> {{ card.output }}</p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ card.questions.length }} questions</span><span>{{ card.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q{{ i + 1 }} · {{ q.type }}</div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ q.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ card.foot }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Créer mon propre sondage →</a>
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
                <span class="fmstr-cmp-attributes__eyebrow">Ce qu’il accepte</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  Ce que vous donnez à l’IA et ce que vous obtenez
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Partez d’un prompt, d’un fichier ou de vos propres questions, et obtenez un sondage que vous pouvez
                  modifier et partager.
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
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Qualité des questions</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Vérifiez les questions avant l’envoi
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      La façon de formuler une question peut changer la réponse obtenue. Une IA peut rédiger une
                      question biaisée, tout comme une personne. Relisez donc le brouillon une fois avant de le
                      partager.
                    </p>
                    <p>
                      Chaque brouillon s’ouvre d’abord dans l’éditeur. Vous pouvez reformuler une question, changer son
                      échelle, la supprimer ou la déplacer. Vous pouvez aussi dire à l’IA ce qu’il faut modifier.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">Ce qu’il faut vérifier</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Les formulations qui faussent les réponses</h3>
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
                <span class="fmstr-cmp-comparison-table__eyebrow">Côte à côte</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Générateur de sondages IA ou outil de sondage classique
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Avec les deux, vous obtenez un sondage. La différence, c’est la part que vous rédigez vous-même.
                </p>
              </header>
              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Tâche</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">
                          Générateur de sondages IA de Formester
                        </th>
                        <th scope="col">Outil de sondage classique</th>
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
              <p class="fmstr-cmp-comparison-table__caption">
                Vous décidez quoi demander. L’IA vous aide à le formuler.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="Le parcours est le même à partir d’un prompt, d’un PDF ou d’un modèle."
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
                <span class="fmstr-cmp-benefits__eyebrow">Pourquoi notre générateur</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  Pourquoi créer un sondage avec l’IA ?
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  C’est utile quand vous savez ce que vous voulez apprendre, mais pas comment poser la question.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Vous ne partez pas d’une page blanche</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Choisir la première question est souvent ce qui prend le plus de temps. Décrivez votre idée, obtenez
                    un brouillon et changez ce qui ne convient pas.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">L’IA connaît les types de sondages courants</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Demandez par son nom un sondage CSAT, NPS, eNPS ou un baromètre. Par exemple, un sondage NPS avec
                    une question de suivi sur la note.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Vous avez le dernier mot</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Rien n’est partagé tant que vous n’avez pas publié. Relisez le brouillon, corrigez les formulations
                    et supprimez les questions inutiles.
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
                <span class="fmstr-cmp-persona-grid__eyebrow">Qui utilise Formester</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">
                  Des sondages pour chaque équipe
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Voici ce que chaque équipe peut demander, avec un modèle pour commencer. Les modèles sont en anglais.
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
                <span class="fmstr-cmp-templates-grid__eyebrow">Modèles</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Partez d’un modèle de sondage gratuit
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Choisissez-en un, adaptez les questions et partagez-le. Les modèles sont en anglais.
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
                <a :href="lp('/templates/categories/survey-forms/')">Voir tous les modèles de sondage →</a>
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
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Confidentialité et données</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Les données de vos sondages vous appartiennent. Nous ne les utilisons pas pour entraîner des modèles
                    d’IA.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      Nous n’utilisons pas les données de vos sondages pour l’entraînement, la publicité, l’analyse ou
                      le marketing. C’est écrit dans notre Data Processing Agreement (DPA). Les requêtes IA passent par
                      OpenRouter, qui figure dans la liste des sous-traitants du même accord.
                    </p>
                    <p>
                      Vos données sont chiffrées au repos et transitent via TLS, et Stripe traite les données de
                      paiement. Nous sommes conformes au RGPD, au UK GDPR et au CCPA. Nous ne sommes pas encore
                      certifiés SOC 2 ni ISO 27001, et notre page sécurité l’indique. Pour les données soumises à la loi
                      HIPAA, nous signons un BAA. <a :href="lp('/enterprise/')">Parlez-nous de vos besoins HIPAA</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">Extrait de notre DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    « Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de produits. »
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Data Processing Agreement (DPA) de Formester. Traduit de l’anglais.
                  </p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
                    <a :href="lp('/dpa/')">Lire le DPA →</a>
                    <a :href="lp('/security/')">Présentation de la sécurité →</a>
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
                <span class="fmstr-cmp-api-mcp__eyebrow">Conçu pour les workflows IA</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  Les réponses à vos sondages, prêtes pour l’IA que vous utilisez déjà.
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Connectez vos sondages à d’autres outils IA grâce à notre serveur MCP, ou à vos propres systèmes grâce
                  à l’API REST.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">Serveur MCP</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement vos
                    réponses. Demandez à Claude « qu’ont dit les détracteurs au dernier trimestre ? », ou demandez-lui
                    la liste des clients qui ont donné une mauvaise note.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lire la documentation MCP (en anglais) →</a
                  >
                </article>
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">Ou développez directement sur l’API REST.</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-api-mcp__chip">Portée sur toute l’organisation</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Importez les réponses dans votre entrepôt de données, renvoyez depuis votre CRM des liens de sondage
                    préremplis ou créez votre propre workflow d’analyse. Vous créez vous-même votre jeton d’API.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Lire la documentation de l’API (en anglais) →</a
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
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">Plus de Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  Plus d’outils IA de Formester
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">
                  Utilisez aussi l’IA pour créer des formulaires, des quiz, des traductions et de la logique.
                </p>
              </header>
              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in moreTools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><component :is="tool.icon" :size="24"
                  /></span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-cross-sell__link">Découvrir →</span>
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
import { USER_COUNT } from '@/constants/userCount.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/creer-un-sondage/'
const TITLE = 'Créer un sondage en ligne avec l’IA | Formester'
const DESCRIPTION =
  'Créez un sondage en ligne gratuit avec l’IA : un prompt ou un PDF suffit pour obtenir vos questions. Partagez-le par lien ou QR code.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Créez un sondage avec l’IA :', highlight: false, color: '#000000' },
  { text: 'l’IA rédige les questions', highlight: true, color: '#000000' },
  { text: 'à partir d’un prompt ou d’un PDF', highlight: false, color: '#000000' },
]
const heroDescription =
  'Pour créer un sondage en ligne, décrivez ce que vous voulez savoir ou importez un PDF ou une image. Le générateur de sondages IA de Formester rédige les questions, les choix de réponse et les échelles de notation. Vous modifiez le brouillon, puis vous le partagez.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Sondage CSAT',
    text: 'Créez un sondage CSAT de 6 questions pour les clients d’un SaaS, avec un NPS et une question ouverte.',
  },
  {
    label: 'Baromètre d’engagement',
    text: 'Créez un baromètre trimestriel d’engagement pour une équipe commerciale de 40 personnes, avec 8 questions sur une échelle de Likert.',
  },
  {
    label: 'Notoriété de marque',
    text: 'Créez un sondage de notoriété de marque pour des consommateurs de la génération Z, avec 7 questions, dont une de notoriété spontanée.',
  },
]
const heroFooterItems = [
  { text: 'Formulaires illimités' },
  { text: 'Sans carte bancaire' },
  { text: `Plus de ${USER_COUNT} utilisateurs nous font confiance` },
  { text: 'Gratuit pour toujours' },
  { text: 'Réponses illimitées' },
  { text: 'Plus de 650 modèles gratuits' },
  { text: 'Plus de 1 000 intégrations' },
]

const trustbadgesTitle = [
  {
    text: `Plus de ${USER_COUNT} utilisateurs dans le monde font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'À partir d’un prompt',
    name: 'Sondage trimestriel de satisfaction client',
    sourceLabel: 'Prompt',
    source:
      '« Sondage trimestriel de satisfaction client pour une équipe SaaS. Échelles de Likert et questions ouvertes. 8 questions. »',
    output: 'comprendre pourquoi un client a donné une mauvaise note',
    duration: '~3 min',
    foot: 'Faites défiler pour voir les 8 questions.',
    questions: [
      {
        type: 'Likert 1 à 5',
        text: 'Sur une échelle de 1 à 5, comment s’est passée votre dernière expérience avec nous ?',
      },
      { type: 'Ouverte', text: 'Quel a été le meilleur moment de cette expérience ?' },
      { type: 'Ouverte', text: 'Qu’est-ce qui n’a pas été à la hauteur de vos attentes, le cas échéant ?' },
      { type: 'Choix multiple', text: 'Quelle fonctionnalité avez-vous le plus utilisée ce mois-ci ?' },
      {
        type: 'NPS 0 à 10',
        text: 'Quelle est la probabilité que vous nous recommandiez à un collègue ?',
      },
      {
        type: 'Question de suivi',
        text: 'Que nous aurait-il fallu pour obtenir 10/10 aujourd’hui ? (dans l’éditeur, ajoutez une règle pour l’afficher seulement quand Q1 vaut 3 ou moins)',
      },
      { type: 'Oui / Non', text: 'Notre équipe a-t-elle répondu assez vite ?' },
      { type: 'Facultative', text: 'Autre chose que vous aimeriez nous dire ?' },
    ],
  },
  {
    cat: 'À partir d’un PDF',
    name: 'Baromètre trimestriel d’engagement, équipe commerciale',
    sourceLabel: 'Source',
    source: 'Brief OKR du T2 (PDF, 4 pages)',
    output: 'savoir comment se sent l’équipe chaque trimestre',
    duration: '~5 min',
    foot: 'Faites défiler pour voir les 12 questions.',
    questions: [
      {
        type: 'eNPS 0 à 10',
        text: 'Sur une échelle de 0 à 10, quelle est la probabilité que vous recommandiez notre entreprise comme employeur ?',
      },
      {
        type: 'Ouverte',
        text: 'Ce trimestre, quelle est la chose qui a rendu votre travail plus difficile qu’il ne devrait l’être ?',
      },
      {
        type: 'Choix multiple',
        text: 'Selon vous, quel OKR votre équipe a-t-elle le plus de chances d’atteindre ?',
      },
      { type: 'Likert', text: 'J’ai les ressources dont j’ai besoin pour donner le meilleur de moi-même.' },
      {
        type: 'Likert',
        text: 'Mon manager me donne les retours dont j’ai besoin pour progresser.',
      },
      {
        type: 'Ouverte',
        text: 'Si vous pouviez changer une chose dans notre façon de vendre, laquelle serait-ce ?',
      },
      { type: 'Choix multiple', text: 'À quelle fréquence travaillez-vous avec d’autres équipes ?' },
      {
        type: 'Likert',
        text: 'Je comprends comment mon travail contribue aux priorités de l’entreprise.',
      },
      { type: 'Likert', text: 'Dans mon service, les décisions sont prises de façon transparente.' },
      { type: 'Likert', text: 'Je me sens à l’aise pour faire part de mes inquiétudes à la direction.' },
      { type: 'Sélection multiple', text: 'Quels avantages appréciez-vous le plus ?' },
      { type: 'Facultative', text: 'Autre chose que nous devrions savoir ?' },
    ],
  },
  {
    cat: 'À partir d’un modèle',
    name: 'Validation d’une nouvelle fonctionnalité, groupe bêta',
    sourceLabel: 'Modèle',
    source: 'Feedback client (bibliothèque Formester)',
    output: 'décider quoi corriger avant le lancement complet',
    duration: '~4 min',
    foot: 'Faites défiler pour voir les 10 questions.',
    questions: [
      {
        type: 'Choix multiple',
        text: 'À quelle fréquence avez-vous utilisé la nouvelle fonctionnalité au cours des 14 derniers jours ?',
      },
      { type: 'Ouverte', text: 'Quelle tâche principale espériez-vous confier à cette fonctionnalité ?' },
      {
        type: 'Ouverte',
        text: 'Si nous supprimions cette fonctionnalité demain, que feriez-vous à la place ?',
      },
      { type: 'Likert 1 à 5', text: 'Aujourd’hui, dans quelle mesure êtes-vous satisfait de la fonctionnalité ?' },
      {
        type: 'Question de suivi',
        text: 'Quelle partie vous a semblé mal finie ? (dans l’éditeur, ajoutez une règle pour l’afficher seulement quand Q4 vaut 3 ou moins)',
      },
      { type: 'Sélection multiple', text: 'Dans quels workflows l’avez-vous utilisée ?' },
      { type: 'Ouverte', text: 'Qu’est-ce qui vous ferait l’utiliser tous les jours ?' },
      {
        type: 'NPS',
        text: 'Quelle est la probabilité que vous parliez de cette fonctionnalité à un collègue ?',
      },
      { type: 'Oui / Non', text: 'Paieriez-vous un supplément pour une version avancée de cette fonctionnalité ?' },
      { type: 'Facultative', text: 'Autre chose que nous devrions corriger ?' },
    ],
  },
]

const attributeRows = [
  {
    icon: IconFileFold,
    label: 'Entrées',
    sub: 'Ce que l’IA accepte',
    text: 'Saisissez un prompt, collez des questions existantes ou importez un PDF ou une image. L’IA lit le fichier et rédige les questions du sondage à partir de son contenu.',
    chips: ['Prompt', 'Coller des questions', 'Import de PDF', 'Import d’image'],
  },
  {
    icon: IconCircleLines,
    label: 'Types de questions',
    sub: 'Ce que l’IA génère',
    text: 'Choix unique, choix multiple, liste déroulante, échelles de notation, étoiles, classement, grille, dates et questions ouvertes. Si vous voulez un type précis, demandez-le dans votre prompt.',
    chips: [
      'Choix multiple',
      'Choix unique',
      'Liste déroulante',
      'Classement',
      'Grille',
      'Questions ouvertes',
      'Échelle de notation',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Partage',
    sub: 'Où vous pouvez le partager',
    text: 'Lien public, QR code (PNG, JPEG ou SVG, couleurs personnalisables) ou intégration dans six mises en page. L’intégration fonctionne sur Webflow, WordPress, Wix, Shopify, Canva et tout HTML personnalisé.',
    chips: [
      'Lien',
      'QR code',
      'Intégré standard',
      'Pop-up',
      'Barre latérale',
      'Onglet latéral',
      'Popover',
      'Plein écran',
    ],
  },
  {
    icon: IconChartLine,
    label: 'Intégrations',
    sub: 'Où vont les données',
    text: 'Connectez HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly et n8n, ainsi que plus de 1 000 autres applications via Zapier. Envoyez chaque réponse dans votre CRM, ou transmettez-la à vos propres systèmes avec des webhooks.',
    chips: [
      'HubSpot',
      'Google Sheets',
      'Slack',
      'Stripe',
      'PayPal',
      'Calendly',
      'n8n',
      'Webhooks',
      'Zapier (plus de 1 000)',
    ],
  },
]

const biasPatterns = [
  {
    name: 'Questions orientées',
    text: ', qui poussent le répondant vers une réponse précise (« Ne pensez-vous pas que... »).',
  },
  {
    name: 'Questions à présupposé',
    text: ', qui partent de suppositions que le répondant n’a pas confirmées (« Qu’aimez-vous le plus dans notre application ? »).',
  },
  { name: 'Questions doubles', text: ', qui demandent deux choses à la fois (« Était-ce rapide et facile ? »).' },
  {
    name: 'Formulations absolues',
    text: ', avec des mots comme « toujours », « jamais » ou « chaque », que peu de gens peuvent approuver entièrement.',
  },
  {
    name: 'Échelles déséquilibrées',
    text: ', avec plus d’options positives que négatives (« bien, très bien, excellent »).',
  },
]

const comparisonRows = [
  {
    label: 'Rédaction des questions',
    ai: 'L’IA les rédige à partir de votre prompt, PDF ou image',
    manual: 'Vous rédigez chaque question vous-même',
  },
  {
    label: 'Temps jusqu’au premier brouillon',
    ai: 'En général, moins d’une minute',
    manual: 'Le temps qu’il vous faut pour l’écrire',
  },
  {
    label: 'Types de questions',
    ai: 'Choisis selon votre prompt, et vous pouvez tous les changer',
    manual: 'Vous choisissez et configurez chacun d’eux',
  },
  {
    label: 'Logique et embranchements',
    ai: 'Vous décrivez la règle dans l’éditeur et l’IA la met en place (à partir de l’offre Personal)',
    manual: 'Créée à la main, règle par règle',
  },
  {
    label: 'Adapter à votre marque',
    ai: 'Ajoutez votre site web, et Formester reprend votre logo, vos couleurs et vos polices',
    manual: 'Vous réglez vous-même le logo, les couleurs et les polices',
  },
  {
    label: 'Traduction',
    ai: 'Traduction par IA dans plus de 80 langues',
    manual: 'Vous traduisez chaque question vous-même',
  },
  {
    label: 'Utiliser votre propre document',
    ai: 'Lit votre PDF et en tire des questions',
    manual: 'Vous recopiez les informations vous-même',
  },
  {
    label: 'Idéal pour',
    ai: 'Les sondages du quotidien que vous voulez démarrer vite',
    manual: 'Les questionnaires cliniques ou juridiques dont la formulation exacte est imposée',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const stepsTitle = [{ text: 'Comment fonctionne le générateur de sondages IA, en quatre étapes', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Décrivez votre sondage',
    description_markdown:
      'Saisissez un prompt, importez un PDF ou une image, ou choisissez un modèle. Précisez à qui s’adresse le sondage, ce que vous voulez savoir et combien de questions il vous faut. Plus vous en dites, moins vous aurez à modifier.',
    cardImage: strapiImage(
      'ai_survey1_d2f9d4b592.svg',
      'Capture d’écran du générateur de sondages IA de Formester',
      450,
      384,
    ),
  },
  {
    id: 2,
    title: 'Personnalisez le contenu et le design',
    description_markdown:
      'Utilisez l’interface glisser-déposer pour modifier des questions, supprimer celles qui ne servent pas ou en ajouter. Ajoutez des images, des vidéos ou des éléments de votre marque. Ajustez les thèmes, les polices et les mises en page à votre style.',
    cardImage: strapiImage(
      'a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
      'Reformulez n’importe quelle question, changez les types de questions, ajoutez des images ou des vidéos et appliquez votre charte graphique (logo, couleurs, polices) en une seule fois. Ajoutez une logique conditionnelle pour orienter automatiquement détracteurs et promoteurs vers des questions de suivi différentes',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Diffusez-le par lien, QR code ou intégration',
    description_markdown:
      'Partagez un lien public, imprimez un QR code ou intégrez le sondage à votre site. Vous pouvez aussi envoyer chaque réponse vers des outils comme HubSpot, Google Sheets et Slack.',
    cardImage: strapiImage(
      'Component_926_734dda95ed.svg',
      'Capture d’écran des envois partiels dans Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Analysez les résultats',
    description_markdown: `Dans l’**[analyse des formulaires](${lp('/features/form-analytics/')})**, voyez combien de personnes ont terminé votre sondage et où les autres se sont arrêtées. Exportez les réponses en CSV pour les examiner de plus près.`,
    cardImage: strapiImage(
      'Component_925_1_ee09d93084.svg',
      'Capture d’écran des envois partiels dans Formester',
      682,
      522,
    ),
  },
]

const extrasTitle = [{ text: 'Plus de fonctionnalités pour vos sondages', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Collecte de réponses hors ligne',
    description_markdown: `Vos répondants peuvent **[remplir votre sondage hors ligne](${lp('/features/offline-forms/')})**. Leurs réponses se synchronisent dès qu’ils se reconnectent.`,
    cardImage: strapiImage(
      'offiline_forms_hero_illustration_d85eb96a5d.svg',
      'Capture d’écran de la fonctionnalité de formulaires hors ligne de Formester',
      484,
      433,
    ),
  },
  {
    id: 2,
    title: 'Générateur de QR code',
    description_markdown: `Chaque sondage a son propre **[QR code](${lp('/features/qr-code-generator/')})**. Imprimez-le sur une affiche, un ticket ou un prospectus : il suffit de le scanner pour ouvrir le sondage.`,
    cardImage: strapiImage(
      'Component_925_3_35ae251d81.svg',
      'Capture d’écran du partage d’un QR code personnalisé dans Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Réponse automatique par e-mail',
    description_markdown: `Envoyez un e-mail de remerciement ou de confirmation après chaque réponse grâce à la **[réponse automatique par e-mail](${lp('/features/autoresponder-email/')})**. Vous pouvez aussi recevoir un e-mail à chaque nouvelle réponse.`,
    cardImage: strapiImage(
      'easy_email_builder_illus_f925072ee7.svg',
      'Capture d’écran de la réponse automatique par e-mail de Formester',
      442,
      320,
    ),
  },
  {
    id: 4,
    title: 'Plus de 1 000 applications connectées',
    description_markdown: `Ajoutez chaque réponse à une feuille Google Sheets, publiez-la dans Slack ou créez un contact dans HubSpot. **[Voir toutes les intégrations](${lp('/integrations/')})**.`,
    cardImage: strapiImage(
      'Component_925_14616b0736.svg',
      'Écran de publication des formulaires de Formester',
      682,
      521,
    ),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Équipes RH',
    body: 'Menez des baromètres d’engagement trimestriels, des eNPS, des entretiens de départ et des points d’étape d’intégration. Importez les valeurs de votre entreprise en PDF et demandez des questions qui s’en inspirent.',
    link: 'Modèle d’engagement des salariés',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Validez votre positionnement et vos messages, mesurez la notoriété de votre marque, recueillez des retours après vos campagnes. Ajoutez votre logo et vos couleurs pour que le sondage ressemble à votre marque.',
    link: 'Modèle de notoriété de marque',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Chefs de produit',
    body: 'Testez l’utilité d’une fonctionnalité avant de la développer, validez un nom et découvrez quoi développer ensuite. Importez votre plan produit en PDF pour obtenir des questions à son sujet.',
    link: 'Modèle de feedback client',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Succès client',
    body: 'Envoyez des sondages NPS, CSAT et de suivi du support. Utilisez la logique conditionnelle pour demander aux clients mécontents ce qui n’a pas fonctionné.',
    link: 'Modèle de satisfaction client',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Chercheurs',
    body: 'Menez des études de marché, des questionnaires de présélection et des suivis longitudinaux de cohortes. Partez d’un brouillon, puis adaptez les formulations à votre méthode.',
    link: 'Modèle de comportement des consommateurs',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Enseignants et formateurs',
    body: 'Retours sur un cours, évaluation des enseignants, évaluation après une formation, bilan de fin de trimestre. Attribuez des points aux questions quand il vous faut un quiz.',
    link: 'Modèle d’évaluation de cours',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const templates = [
  {
    icon: IconStar,
    name: 'Sondage de satisfaction client (CSAT)',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSmile,
    name: 'Sondage Net Promoter Score (NPS), guide en anglais',
    path: '/blog/how-to-make-a-net-promoter-score-survey/',
  },
  {
    icon: IconLock,
    name: 'Sondage d’engagement des salariés',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  { icon: IconMessageTail, name: 'Sondage de feedback client', path: '/templates/customer-feedback-survey-17647/' },
  {
    icon: IconCardSplit,
    name: 'Sondage de notoriété de marque',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGradCap,
    name: 'Sondage d’évaluation de cours',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const testimonialsHeading = [{ text: 'Témoignages', highlight: false }]
// Translated from the English reviews on pages/ai-survey-generator.vue (same wording as the other French
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
  },
]

const moreTools = [
  {
    icon: IconDocList,
    name: 'Générateur de formulaire IA',
    desc: 'Créez n’importe quel formulaire (capture de leads, inscription, admission) à partir d’un prompt ou d’un PDF.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconCircleLines,
    name: 'Créateur de quiz IA',
    desc: 'Des quiz corrigés automatiquement, avec points pondérés, chronomètre et résultats selon les réponses.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formulaires multilingues par IA',
    desc: 'Traduisez un formulaire dans plus de 80 langues.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconPathRoute,
    name: 'Logique conditionnelle par IA',
    desc: 'Créez des parcours de logique conditionnelle à partir d’une description en langage courant.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
]

const faqTitle = [{ text: 'Questions fréquentes', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Comment l’IA aide-t-elle à créer un sondage ?',
    body: 'Vous décrivez ce que vous voulez savoir, et l’IA rédige les questions, les choix de réponse et les échelles de notation. Vous modifiez ensuite le brouillon au lieu de rédiger chaque question vous-même.',
  },
  {
    header: 'Puis-je modifier les questions générées par l’IA ?',
    body: 'Oui. Vous pouvez personnaliser entièrement les questions, en ajouter de nouvelles et ajuster la mise en page à tout moment.',
  },
  {
    header: 'Puis-je aussi créer un questionnaire avec l’IA ?',
    body: 'Oui. Demandez un questionnaire dans votre prompt, et l’IA le rédige de la même façon. Vous pouvez le partager par lien ou QR code, et les réponses sont réunies dans votre tableau de bord.',
  },
  {
    header: 'Le générateur de sondages IA de Formester est-il gratuit ?',
    body: 'Oui. Vous pouvez créer un sondage, le partager et recueillir des réponses gratuitement, sans carte bancaire. Certaines fonctionnalités demandent une offre payante, et la page des tarifs indique lesquelles.',
  },
  {
    header: 'Puis-je transformer mon sondage en quiz ou en sondage express ?',
    body: 'Oui. Attribuez des points aux questions pour transformer le sondage en quiz, avec un chronomètre si besoin. Pour un sondage express, gardez une seule question et partagez-la.',
  },
  {
    header: 'Qu’accepte le générateur de sondages IA ?',
    body: 'Vous pouvez saisir un prompt, coller des questions existantes ou importer un PDF ou une image. Les fichiers Word et PowerPoint doivent d’abord être enregistrés en PDF.',
  },
  {
    header: 'Quels types de questions l’IA génère-t-elle ?',
    body: 'Choix unique, choix multiple, liste déroulante, échelles de notation, étoiles, classement, grille, dates et questions ouvertes courtes ou longues. Dans l’éditeur, vous pouvez changer le type de chaque question.',
  },
  {
    header: 'Que comprend l’offre gratuite ?',
    body: 'Formulaires et réponses illimités, le générateur de sondages IA, tous les types de questions et l’analyse des abandons. Les sondages gratuits affichent la marque Formester.',
  },
  {
    header: 'Que fait Formester des données que j’envoie à l’IA ?',
    body: 'Nous n’utilisons pas vos données pour l’entraînement, la publicité, l’analyse ou le marketing, et notre Data Processing Agreement (DPA) le précise. Les requêtes IA passent par OpenRouter, qui figure dans la liste des sous-traitants de cet accord. Les données transitent via TLS et sont chiffrées au repos.',
  },
  {
    header: 'Comment partager un sondage créé avec l’IA ?',
    body: 'Partagez un lien public, téléchargez un QR code en PNG, JPEG ou SVG, ou intégrez le sondage à votre site. L’intégration fonctionne sur Webflow, WordPress, Wix, Shopify, Canva et tout site qui accepte le HTML personnalisé.',
  },
  {
    header: 'Puis-je mener un sondage dans une autre langue ?',
    body: 'Oui. Rédigez votre prompt dans votre langue, et l’IA rédige les questions dans cette langue. La traduction par IA couvre aussi plus de 80 langues, et vous pouvez modifier vous-même chaque question traduite.',
  },
  {
    header: 'Quelles intégrations se déclenchent automatiquement à chaque nouvelle réponse ?',
    body: 'Formester se connecte à HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 et GTM. Les webhooks peuvent envoyer les réponses nouvelles, modifiées et supprimées à vos propres systèmes. Zapier connecte plus de 1 000 autres applications.',
  },
  {
    header: 'Les questions de sondage générées par IA sont-elles fiables ?',
    body: 'Considérez-les comme un premier brouillon. L’IA peut passer à côté du contexte ou formuler une question qui oriente la réponse. Relisez donc chaque question avant de partager le sondage.',
  },
  {
    header: 'Peut-on répondre à un sondage hors ligne ?',
    body: 'Oui. Les répondants peuvent remplir votre sondage sans connexion internet, et leurs réponses se synchronisent quand l’appareil se reconnecte. C’est utile pour les études de terrain, les sondages en magasin et les événements où le Wi-Fi est mauvais.',
  },
]

const cta = {
  title: [{ text: 'Prêt à créer votre sondage ?' }],
  description:
    'Décrivez ce que vous voulez savoir, modifiez le brouillon et partagez-le. C’est gratuit et sans carte bancaire.',
  // Without a link the button opens the French sign-up.
  buttons: [{ text: 'Créer un sondage gratuit' }],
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
        'créer un sondage, créer un sondage en ligne, sondage en ligne gratuit, sondage ia, générateur de sondage, créer un questionnaire, questions de sondage',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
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
      inLanguage: 'fr',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Créer un sondage', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Générateur de sondages IA de Formester',
      inLanguage: 'fr',
      description:
        'Générateur de sondages IA gratuit qui transforme un prompt, un PDF, une image ou votre propre liste de questions en sondage. Modifiez les questions, puis partagez le sondage par lien, QR code ou intégration.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/fr/tarifs/',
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
      inLanguage: 'fr',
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
