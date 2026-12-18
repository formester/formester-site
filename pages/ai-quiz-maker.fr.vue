<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Générer mon quiz"
      placeholder="La photosynthèse en 4e : 10 questions à choix multiple avec explications"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      description="Créez vos quiz en toute confiance. Formester est très bien noté sur les principales plateformes d’avis pour son générateur de quiz IA, sa facilité d’utilisation et sa correction automatique."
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
                  Sources, types de questions et modes de diffusion
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Ce que vous pouvez fournir, ce qui en ressort et où le quiz peut être diffusé.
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
                  <span class="fmstr-cmp-question-quality__eyebrow">Qualité des questions</span>
                  <h2 id="fmstr-cmp-question-quality-heading" class="fmstr-cmp-question-quality__heading">
                    Le modèle écrit le premier jet. Vous publiez la version finale.
                  </h2>
                  <div class="fmstr-cmp-question-quality__body">
                    <p>
                      Formester fonctionne avec Google Gemini, s’appuie sur le contenu que vous avez importé pour chaque
                      question, affiche le passage source à côté de chaque question pendant la relecture, signale toute
                      réponse marquée comme correcte par le modèle quand le texte source est ambigu, et ne verrouille
                      rien avant que vous cliquiez sur Publish. Le contenu que vous importez ne sert à entraîner aucun
                      modèle tiers. La relecture n’est pas facultative, et c’est voulu.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-question-quality__card">
                  <span class="fmstr-cmp-question-quality__pill">Pourquoi relire</span>
                  <blockquote class="fmstr-cmp-question-quality__quote">
                    « Les questions de test générées par IA doivent être relues par un humain avant usage. »
                  </blockquote>
                  <hr class="fmstr-cmp-question-quality__divider" />
                  <p class="fmstr-cmp-question-quality__cite">
                    <IconShield :size="14" />
                    <span
                      >Les études indépendantes concluent régulièrement que les questions générées par IA doivent être
                      relues par un humain avant d’être utilisées avec des élèves ou des apprenants. Le parcours de
                      relecture de Formester fait de cette étape la règle, pas une option ajoutée après coup.</span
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
                  Comment créer un quiz en moins d’une minute
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Quatre étapes pour passer de zéro à un quiz prêt à envoyer.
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
                  Pourquoi les équipes choisissent Formester plutôt que les dix autres créateurs de quiz IA
                </h2>
                <p class="fmstr-cmp-why-teams-pick-formester__subhead">
                  Générer le quiz, c’est la partie facile. Ce qui vous fait rester, c’est la suite.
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
      eyebrow="Pour qui"
      description="Conçu pour tous ceux qui ont besoin de quiz rapides, fiables et professionnels, sans travail manuel."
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
                  Partez d’un modèle de quiz
                </h2>
                <p class="fmstr-cmp-start-from-template__sub">
                  Tous les modèles ci-dessous sont entièrement modifiables. Changez les questions et la notation, et
                  appliquez votre marque en un clic. Les modèles sont en anglais.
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
                  Créateur de quiz IA ou méthode classique
                </h2>
                <p class="fmstr-cmp-ai-vs-traditional__sub">
                  Quand l’IA vaut le coup, et quand un éditeur glisser-déposer reste le meilleur choix.
                </p>
              </header>
              <div class="fmstr-cmp-ai-vs-traditional__table-wrap">
                <table class="fmstr-cmp-ai-vs-traditional__table">
                  <thead>
                    <tr>
                      <th>Tâche</th>
                      <th class="fmstr-cmp-ai-vs-traditional__th--us">Créateur de quiz IA de Formester</th>
                      <th>Créateur de quiz classique</th>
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
                Les deux existent dans Formester. Commencez un quiz avec l’IA, modifiez-le à la main ou passez-vous de
                l’IA et partez de zéro. Le tableau de bord est le même dans tous les cas.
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
                <span class="fmstr-cmp-api-mcp-developers__eyebrow">Pour les développeurs et les agents IA</span>
                <h2 id="fmstr-cmp-api-mcp-developers-heading" class="fmstr-cmp-api-mcp-developers__heading">
                  Les données de vos quiz, prêtes pour l’IA que vous utilisez déjà
                </h2>
                <p class="fmstr-cmp-api-mcp-developers__sub">
                  Connectez Claude, ChatGPT ou n’importe quel agent IA directement à vos envois. Ou interrogez l’API
                  REST pour récupérer ce dont vous avez besoin.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp-developers__grid">
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge">Connectez n’importe quel agent IA</span>
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">
                    Serveur MCP pour Claude, ChatGPT et tout modèle compatible MCP
                  </h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Formester propose un serveur MCP que tout modèle compatible MCP peut lire avec une seule connexion.
                    Posez vos questions en langage courant&nbsp;: «&nbsp;Montrez-moi tous ceux qui ont eu moins de
                    60&nbsp;% au quiz d’intégration de cette semaine&nbsp;», «&nbsp;Quelle question les élèves ont-ils
                    le plus souvent ratée&nbsp;?&nbsp;», «&nbsp;Résumez les retours des envois de la formation
                    d’hier&nbsp;». Pas d’export CSV, pas de copier-coller, pas de code d’intégration.
                  </p>
                  <a
                    class="fmstr-cmp-api-mcp-developers__cta"
                    href="https://docs.formester.com/formester-mcp-server.html"
                  >
                    Guide du serveur MCP (en anglais)
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge fmstr-cmp-api-mcp-developers__badge--alt"
                    >API REST v2</span
                  >
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">Ou développez directement sur l’API REST</h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Portée sur toute l’organisation</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Offre Business ou supérieure</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Portée sur toute l’organisation, jeton en libre-service en deux clics sur app.formester.com/api et
                    accès complet en lecture aux formulaires et aux envois. La v1 existe toujours pour les anciennes
                    intégrations par formulaire, mais les nouveaux projets doivent démarrer sur la v2.
                  </p>
                  <a class="fmstr-cmp-api-mcp-developers__cta" href="https://docs.formester.com/formester-api.html">
                    Documentation de l’API (en anglais)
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
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow"
                    >Confidentialité et propriété des données</span
                  >
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Votre contenu ne sert à entraîner aucune IA. Ni la vôtre, ni la nôtre, ni celle des autres.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Quand vous importez un PDF, collez un prompt ou générez un quiz, ce contenu sert uniquement à
                      générer votre quiz. Conformément à la section 4.4 de notre DPA, Formester n’utilise pas les
                      Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits.
                      L’intégration Google Gemini qui alimente nos fonctionnalités d’IA respecte la même limite.
                    </p>
                    <p>
                      Chiffrement en transit et au repos, hébergement sur Heroku et AWS, sauvegardes automatiques
                      chiffrées conservées 90 jours et suppression complète des données sur demande. Nous sommes
                      conformes au RGPD, au UK GDPR et au CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001,
                      et nous vous le disons clairement, sans détour.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Ce que dit le DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    « Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de produits. »
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Section 4.4 du Data Processing Agreement (DPA) de Formester, en vigueur depuis janvier 2026. Traduit
                    de l’anglais.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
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
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Plus d’outils IA de Formester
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
import { USER_COUNT } from '@/constants/userCount.fr'
import { personalMonthly } from '@/constants/plan.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/creer-un-quiz/'
const TITLE = 'Créer un quiz en ligne gratuit avec l’IA | Formester'
const DESCRIPTION =
  'Créez un quiz en ligne gratuit avec l’IA : un prompt ou un PDF devient un quiz noté ou à profils en quelques secondes. Pour l’école, les RH et le marketing.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Créez un quiz avec l’IA : d’un prompt ou d’un PDF à', highlight: false, color: '#000000' },
  { text: 'un quiz noté', highlight: true, color: '#000000' },
  { text: 'en 30 secondes', highlight: false, color: '#000000' },
]
const heroDescription =
  'Créez vos quiz plus vite avec l’IA. Saisissez simplement un sujet : notre générateur de quiz IA prépare les questions, les réponses et la notation pour vous.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Quiz de SVT, 4e',
    text: 'Créez un quiz sur la photosynthèse pour une classe de 4e, avec 10 questions à choix multiple et une notation.',
  },
  {
    label: 'Quiz à profils',
    text: 'Créez un quiz à profils de 5 questions pour aider chacun à trouver l’offre qui lui convient, avec collecte de l’e-mail.',
  },
  {
    label: 'Quiz de conformité',
    text: 'Créez un quiz de 10 questions sur le harcèlement au travail, avec une note de réussite de 80 % et un certificat.',
  },
]
const heroFooterItems = [
  { text: 'Sans code' },
  { text: `Plus de ${USER_COUNT} utilisateurs` },
  { text: 'Sans carte bancaire' },
]

const trustbadgesTitle = [
  {
    text: `Plus de ${USER_COUNT} enseignants, professionnels RH, marketeurs et formateurs font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'Ce que Formester lit',
    meta: 'Entrées',
    desc: 'Un prompt en texte libre, une liste de questions que vous avez déjà ou un PDF du contenu source (jusqu’à 100 Mo avec l’offre Free, 1 Go avec Personal et 50 Go avec Business). Tapez le sujet et laissez l’IA rédiger, ou importez le chapitre, la présentation ou l’article sur lequel portera le quiz.',
    pills: ['Prompt', 'Liste de questions', 'PDF', 'Jusqu’à 50 Go'],
  },
  {
    icon: IconCircleLines,
    name: 'Ce que l’IA génère',
    meta: 'Types de questions',
    desc: 'Choix multiple, choix unique, listes déroulantes et vrai ou faux (proposé comme un choix unique, avec Vrai et Faux comme options). Mélangez les types de questions dans un même quiz, pondérez chaque question différemment, ajoutez des points négatifs pour les mauvaises réponses et activez la validation des réponses pour qu’une mauvaise réponse affiche aussitôt un indice ou une explication.',
    pills: [
      'Choix multiple',
      'Choix unique',
      'Liste déroulante',
      'Vrai / faux',
      'Points négatifs',
      'Validation des réponses',
    ],
  },
  {
    icon: IconShareUp,
    name: 'Où diffuser votre quiz',
    meta: 'Partage et intégration',
    desc: 'Lien public, QR code et code d’intégration inclus d’office. Envoyez-le par e-mail, publiez-le sur une page produit, ajoutez-le à un portail de formation ou imprimez le QR code sur un support papier.',
    pills: ['Lien', 'QR code', 'Intégration', 'E-mail', 'Impression'],
  },
  {
    icon: IconChartLine,
    name: 'Ce que vous obtenez',
    meta: 'Notation et statistiques',
    desc: 'Score par quiz, détail par question, temps passé, taux de complétion, récupération des envois partiels et abandons par question. Envoyez les résultats vers HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion ou l’une des plus de 1 000 applications que Formester connecte, ou déclenchez un webhook à chaque envoi.',
    pills: [
      'Correction automatique',
      'Réussite / échec',
      'Orientation par profil',
      'Envois partiels',
      'Webhook',
      'Plus de 1 000 intégrations',
    ],
  },
]

const buildSteps = [
  {
    title: 'Apportez votre contenu',
    desc: 'Collez un prompt comme « Bases de l’algèbre pour la 3e, 10 questions à choix multiple » ou importez le PDF du chapitre, de la présentation de formation ou de l’article sur lequel portera le quiz. Formester le lit et en extrait les faits à tester.',
  },
  {
    title: 'Choisissez le format',
    desc: 'Choisissez le nombre de questions et le format voulu (choix multiple, choix unique, liste déroulante, question avec image ou avec vidéo). Noté ou à profils, chronométré ou non, avec ou sans validation des réponses.',
  },
  {
    title: 'Relisez et modifiez',
    desc: 'Le brouillon s’ouvre dans l’éditeur de quiz. Reformulez, changez une bonne réponse, ajoutez une question oubliée par l’IA, modifiez les points, fixez une note de réussite. Rien n’est publié sans votre accord.',
  },
  {
    title: 'Partagez et suivez',
    desc: 'Publiez un lien public, générez un QR code ou intégrez le quiz à votre site. Chaque envoi arrive dans le tableau de bord avec le score, le temps passé, le taux de complétion et la récupération des envois partiels. Envoyez les résultats vers HubSpot, Salesforce, Google Sheets, Slack ou l’une des plus de 1 000 applications que Formester connecte.',
  },
]

const whyCards = [
  {
    icon: IconSparkle,
    color: 'purple',
    title: 'Créez plus vite des quiz captivants',
    desc: 'Concevez avec l’IA des quiz ludiques et interactifs qui retiennent l’attention, pour apprendre comme pour se divertir.',
  },
  {
    icon: IconNodesTriangle,
    color: 'orange',
    title: 'Une prise en main simple et rapide',
    desc: 'Avec notre créateur de quiz à profils propulsé par l’IA, vous créez des quiz rapidement, même sans expérience.',
  },
  {
    icon: IconChartPieLine,
    color: 'blue',
    title: 'Notez à votre façon',
    desc: 'Quiz notés avec seuil de réussite, quiz à profils qui orientent chacun vers un résultat selon ses réponses, ou un mélange des deux. Points pondérés par question, points négatifs pour les mauvaises réponses, chronomètre et validation des réponses qui affiche aussitôt un indice ou une explication quand un apprenant se trompe. Tout est inclus.',
  },
  {
    icon: IconIdCard,
    color: 'pink',
    title: 'Des résultats entièrement personnalisables',
    desc: 'Adaptez les résultats du quiz aux réponses de chacun, pour que chaque quiz soit unique et pertinent.',
  },
  {
    icon: IconCheckCircleSolid,
    color: 'violet',
    size: 24,
    title: 'Modifiez chaque question avant de publier',
    desc: 'L’IA écrit le premier jet, pas la version finale. Réordonnez les questions, reformulez les choix de réponse, changez la bonne réponse ou supprimez celles qui ne conviennent pas. Votre quiz, vos mots.',
  },
  {
    icon: IconRocket,
    color: 'magenta',
    title: 'Résultats et retours immédiats',
    desc: 'Vos participants obtiennent leurs résultats tout de suite : ils connaissent leur score ou leur profil dès la fin du quiz.',
  },
  {
    icon: IconGridRounded,
    color: 'green',
    title: 'Partagez par lien, QR code ou intégration',
    desc: 'Chaque quiz a un lien public et un QR code, et s’intègre à n’importe quel site avec un code de deux lignes. Mettez-le dans un e-mail, un module de formation, un message Slack ou une page produit. Les réponses arrivent dans le même tableau de bord, quel que soit le canal.',
  },
  {
    icon: IconCursorClick,
    color: 'rose',
    title: 'Pour de nombreux usages',
    desc: 'Utilisez les quiz pour l’enseignement, les retours clients ou la formation des équipes : ils servent dans tous les domaines.',
  },
]

const personasTitle = [
  { text: 'Qui utilise le', highlight: false },
  { text: 'créateur de quiz IA', highlight: true },
]
const personas = [
  {
    tag: 'Enseignants',
    tagColor: 'violet',
    title: '',
    body: 'Importez le PDF d’un chapitre ou collez le plan de votre cours, et Formester rédige un quiz noté qui correspond à ce que vous avez vraiment enseigné. Corrigez-le automatiquement, activez la validation des réponses pour qu’une mauvaise réponse soit suivie d’un indice ou d’une explication, et repérez dans le tableau de bord l’élève qui décroche dès la quatrième semaine, pas la quatorzième.',
  },
  {
    tag: 'Marketeurs',
    tagColor: 'blue',
    title: '',
    body: 'Des quiz d’acquisition qui notent le visiteur, l’orientent vers une page de résultat avec son profil et envoient le lead qualifié vers HubSpot, Salesforce ou Mailchimp grâce aux intégrations de Formester. Appliquez votre charte graphique, testez plusieurs versions du texte de la page de résultat et suivez les abandons par question dans les statistiques.',
  },
  {
    tag: 'Équipes RH',
    tagColor: 'green',
    title: '',
    body: 'Tests de connaissances pendant l’intégration, rappels annuels de conformité et tests de compréhension des règles internes qui prouvent que les gens ont lu ce que vous avez envoyé. Formester suit les tentatives, le temps passé et les notes de réussite pour chaque recrue, avec une logique conditionnelle qui renvoie le salarié vers le bon document en cas d’erreur, avant qu’il ne repasse le test.',
  },
  {
    tag: 'Coachs et formateurs',
    tagColor: 'amber',
    title: '',
    body: 'Diagnostics avant un appel, quiz d’accueil de type personnalité et points d’étape. La logique de profils oriente chaque client vers une page de résultat personnalisée avec son image, son texte et sa prochaine étape, et les réponses se synchronisent avec votre CRM pour que vous arriviez à chaque séance en sachant déjà ce qu’il a répondu.',
  },
  {
    tag: 'Créateurs de formations',
    tagColor: 'rose',
    title: '',
    body: 'Générez un quiz de diagnostic à partir d’un prompt qui indique le sujet de la formation, un contrôle par module à partir du PDF de chaque chapitre et un quiz de synthèse à partir du programme complet. Combinez notation et profils pour que le même quiz évalue les connaissances et oriente les apprenants vers le module suivant selon leurs erreurs.',
  },
]

const templates = [
  { icon: IconTableGrid, name: 'Tous les modèles de quiz (plus de 50)', path: '/templates/categories/quizzes/' },
  {
    icon: IconUserProfile,
    name: 'Quiz de formation des salariés',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconHelpCircle,
    name: 'QCM de culture générale',
    path: '/templates/general-knowledge-mcq-quiz-27608/',
  },
  {
    icon: IconHome,
    name: 'Quiz d’acquisition de leads immobiliers',
    path: '/templates/real-estate-lead-magnet-quiz-46232/',
  },
  { icon: IconDollar, name: 'Quiz de santé financière', path: '/templates/financial-wellness-quiz-46204/' },
  { icon: IconPalette, name: 'Quiz sur votre style de leadership', path: '/templates/leadership-style-quiz/' },
  { icon: IconStarOutline, name: 'Quiz de vocabulaire', path: '/templates/vocabulary-quiz-27609/' },
  {
    icon: IconDocSquare,
    name: 'Quiz d’orientation professionnelle',
    path: '/templates/job-recommendation-quiz-46211/',
  },
]

const comparisonRows = [
  {
    label: 'Temps jusqu’à la première question',
    ai: 'Moins de 20 secondes à partir d’un prompt ou d’un PDF',
    manual: '15 à 45 minutes pour écrire 10 questions de zéro',
  },
  {
    label: 'Rédaction des questions',
    ai: 'L’IA rédige, vous modifiez',
    manual: 'Vous écrivez chaque mot',
  },
  {
    label: 'Logique de notation',
    ai: 'Correction automatique, seuils de réussite, orientation par profil, points pondérés, chronomètre',
    manual: 'Correction automatique, en général avec des modèles',
  },
  {
    label: 'Génération à partir d’un PDF',
    ai: 'Oui. Importez le chapitre ou la présentation.',
    manual: 'Non. Vous lisez la source, puis vous tapez.',
  },
  {
    label: 'Contrôle des modifications',
    ai: 'Chaque question modifiable avant publication',
    manual: 'Chaque question modifiable',
  },
  {
    label: 'Validation des réponses (retour immédiat, indices)',
    ai: 'Intégrée',
    manual: 'Souvent un réglage à part',
  },
  {
    label: 'Idéal pour',
    ai: 'Premiers jets, tests de connaissances sur de gros contenus, formation à grande échelle',
    manual: 'Petits quiz sur mesure où chaque mot compte',
  },
  {
    label: 'Point faible',
    ai: '5 à 10 % des questions générées doivent être reformulées',
    manual: 'Lent quand le contenu source est volumineux',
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
  { text: 'Ce que les enseignants, les formateurs et les marketeurs aiment dans nos quiz', highlight: false },
]
const extras = [
  {
    id: 1,
    title: 'Limitez les réponses',
    description_markdown: `Fixez un nombre maximal d’envois, une date de clôture ou un seuil de réussite qui masque le quiz une fois atteint. Pratique pour les tests chronométrés, les collectes de leads réservées aux 100 premiers répondants et les sessions de formation qui doivent se terminer un jour précis. [En savoir plus sur la limitation des formulaires →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage(
      'Component_937_1232837894.png',
      'Écran de limitation des formulaires de Formester',
      1364,
      1042,
    ),
  },
  {
    id: 2,
    title: 'Un QR code pour chaque quiz',
    description_markdown: `Chaque quiz publié a son QR code. Imprimez-le sur un support papier, affichez-le sur une diapositive au fond de la salle, ajoutez-le en bas d’un e-mail. Le QR code mène au même quiz que le lien de partage. En savoir plus sur le [générateur de QR code →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'Écran du générateur de QR code de Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Traduisez le quiz automatiquement',
    description_markdown: `Générez un quiz en français, puis publiez des versions dans d’autres langues grâce à la traduction par IA, sans refaire la logique. Les scores, les profils et les statistiques de toutes les langues sont regroupés : vous analysez un seul quiz, pas plusieurs. En savoir plus sur les [traductions multilingues →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Capture d’écran de la fonctionnalité de traduction multilingue de Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Des quiz qui fonctionnent sans internet',
    description_markdown: `Installez l’application Formester sur un ordinateur portable, une tablette ou un téléphone, et le quiz fonctionne sans connexion. Les réponses sont stockées sur l’appareil et, dès qu’il se reconnecte, chaque envoi se synchronise automatiquement avec le tableau de bord. Pratique pour le terrain, les événements sur place ou les salles de formation au Wi-Fi capricieux. En savoir plus sur les [formulaires hors ligne →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Illustration de quiz hors ligne', 311, 250),
  },
]

const testimonialsHeading = [{ text: 'Témoignages', highlight: false }]
// Translated from the English reviews on pages/ai-quiz-maker.vue (same wording as the other French
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
  },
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

const cta = {
  title: [{ text: 'Générez votre premier quiz. Gratuit, sans carte bancaire.' }],
  description: 'Ou essayez d’abord le générateur ci-dessus, sans inscription.',
  // Without a link the button opens the French sign-up.
  buttons: [{ text: 'Commencer gratuitement' }],
}

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'Générateur de formulaire IA',
    desc: 'Générez n’importe quel formulaire à partir d’un prompt, d’un PDF ou d’une liste de questions.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconChartLine,
    name: 'Générateur de sondages IA',
    desc: 'NPS, CSAT, engagement des salariés, à partir d’un brief d’une ligne.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeLines,
    name: 'Formulaires multilingues par IA',
    desc: 'Écrivez une fois, publiez automatiquement dans plus de 180 langues.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    name: 'Automatisation des workflows',
    desc: 'Déclenchez logique, orientation et notifications à partir des réponses aux formulaires.',
    path: '/features/workflows/',
  },
]

const faqTitle = [{ text: 'Questions fréquentes sur le générateur de quiz IA', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Le créateur de quiz IA est-il vraiment gratuit ?',
    body: 'Oui. La génération de quiz par IA et la création de quiz sont incluses dans toutes les offres, y compris l’offre Free à 0 $/mois. L’offre Free comprend des formulaires illimités, des réponses illimitées, tous les types de champs, la correction automatique des quiz, l’analyse des abandons et l’encaissement de paiements. Les quiz de l’offre Free affichent la marque Formester (retirée avec l’offre Personal, à 13 $/mois). L’accès à l’API commence avec l’offre Business. Le détail complet est sur la page des tarifs.',
  },
  {
    header: 'Qu’est-ce qu’un quiz à profils ?',
    body: 'Un quiz à profils donne un résultat personnalisé selon les réponses. Au lieu d’un simple score, chacun reçoit des recommandations ou des conseils adaptés.',
  },
  {
    header: 'Qu’est-ce qu’un quiz noté ?',
    body: 'Un quiz noté attribue des points aux réponses et affiche un score final. Il est utile pour les tests, les évaluations et les contrôles de connaissances.',
  },
  {
    header: 'Comment Formester génère-t-il des questions à partir de mon contenu ?',
    body: 'Collez un prompt qui indique le sujet (« Bases de l’algèbre pour la 3e, 10 questions ») ou importez le PDF du chapitre, de la présentation ou de l’article sur lequel portera le quiz. Formester lit la source, en extrait les faits à tester et rédige des questions avec les choix de réponse, la bonne réponse et des explications facultatives. Vous relisez, modifiez et publiez ensuite. Rien n’est mis en ligne sans votre validation.',
  },
  {
    header: 'Puis-je personnaliser les résultats et la notation ?',
    body: 'Oui. Vous pouvez définir les règles de notation, ajuster les points et personnaliser les profils selon les réponses, en fonction de votre objectif.',
  },
  {
    header: 'Puis-je modifier les quiz générés par l’IA ?',
    body: 'Oui. Vous pouvez modifier les questions, les réponses, la notation, le design et la logique à tout moment, avant ou après la publication.',
  },
  {
    header: 'Quels types de quiz puis-je créer ?',
    body: 'Vous pouvez créer des quiz notés, des quiz à profils, des quiz de personnalité, des évaluations et des quiz de feedback, pour tous les usages.',
  },
  {
    header: 'Comment partager ou intégrer le quiz ?',
    body: 'Chaque quiz est livré avec trois options : un lien public à envoyer partout, un QR code pour les supports papier ou les sessions en présentiel, et un code d’intégration qui insère le quiz dans n’importe quelle page web. Les réponses arrivent dans le même tableau de bord, quel que soit le canal.',
  },
  {
    header: 'Mes quiz fonctionnent-ils sur mobile ?',
    body: 'Oui. Tous les quiz sont adaptés au mobile et fonctionnent sans accroc sur ordinateur, tablette et téléphone.',
  },
  {
    header: 'Que puis-je fournir au générateur de quiz IA ?',
    body: 'Un prompt court, une liste de questions que vous avez déjà ou un PDF du contenu source. Tapez le sujet et laissez l’IA rédiger les questions, collez votre propre liste pour que l’IA mette les questions en forme et leur attribue des points, ou importez le document à partir duquel le quiz doit être créé.',
  },
  {
    header: 'Quels types de questions l’IA génère-t-elle ?',
    body: 'Choix multiple, choix unique, listes déroulantes, questions avec image et questions avec vidéo. Un même quiz peut mélanger tous ces types, et chaque question peut avoir sa propre valeur en points, une explication de la bonne réponse affichée grâce à la validation des réponses, et une place dans une section chronométrée ou non.',
  },
  {
    header: 'Puis-je modifier chaque question générée par l’IA ?',
    body: 'Oui. Chaque question s’ouvre dans l’éditeur avec le passage source à côté. Reformulez, changez la bonne réponse, ajoutez des distracteurs, supprimez la question ou ajoutez-en une que l’IA a oubliée. La relecture est l’étape par défaut : pas besoin de la chercher.',
  },
  {
    header: 'Quiz noté ou quiz à profils : lequel choisir ?',
    body: 'Choisissez un quiz noté quand les bonnes et les mauvaises réponses comptent : tests de formation, certifications des salariés, contrôles en classe. Choisissez un quiz à profils quand l’objectif est d’orienter la personne vers un résultat selon ses réponses : quiz d’acquisition de leads, tests de personnalité, recommandations de produits. Formester permet de combiner les deux dans un même quiz si vous le souhaitez : un quiz marketing peut noter le lead et l’orienter vers la bonne offre en même temps.',
  },
  {
    header: 'Quelle est la souplesse de la notation ?',
    body: 'Points par question, catégories pondérées, seuils de réussite, chronomètre et embranchements conditionnels selon le score ou des réponses précises. L’orientation par profil vous permet d’associer n’importe quelle combinaison de réponses à une page de résultat personnalisée, avec son texte, son image et son appel à l’action. La validation des réponses peut afficher aussitôt un indice ou une explication quand un apprenant se trompe.',
  },
  {
    header: 'Peut-on répondre au quiz sur mobile ?',
    body: 'Oui. Chaque quiz est responsive par défaut, et les participants peuvent le terminer sur téléphone, tablette ou ordinateur. Le mode hors ligne enregistre les réponses quand le Wi-Fi est instable et les synchronise dès que l’appareil se reconnecte.',
  },
  {
    header: 'Les questions générées par l’IA sont-elles fiables ?',
    body: 'Des recherches publiées (BMC Medical Education, 2025) montrent que les questions à choix multiple générées par IA atteignent un niveau de discrimination correct dans environ 38 % des cas au premier jet, et qu’environ 6 % contiennent une erreur factuelle. C’est pourquoi Formester s’appuie sur le contenu que vous avez importé pour chaque question, affiche le passage source à côté de la question pendant la relecture et ne publie rien avant que vous cliquiez sur Publish.',
  },
  {
    header: 'Le contenu que j’importe sert-il à entraîner l’IA ?',
    body: 'Non. Conformément à la section 4.4 de notre Data Processing Agreement (DPA), Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits. La même limite s’applique à l’intégration Google Gemini qui alimente nos fonctionnalités d’IA. Les PDF, prompts et réponses aux quiz que vous importez restent dans votre compte, chiffrés en transit et au repos, et peuvent être entièrement supprimés sur demande. Lisez le DPA et la présentation de la sécurité.',
  },
  {
    header: 'Puis-je connecter mon quiz à Claude ou ChatGPT pour interroger les réponses ?',
    body: 'Oui. Formester propose un serveur MCP (Model Context Protocol) que tout agent IA compatible MCP (Claude, ChatGPT, agents personnalisés) peut lire avec une seule connexion. Posez directement à votre assistant IA des questions en langage courant comme « Quels élèves ont eu moins de 60 % cette semaine ? » ou « Montrez-moi tous ceux qui se sont trompés à la Q4 ». Il existe aussi une API REST publique (v2) avec un jeton en libre-service sur app.formester.com/api pour les intégrations directes. Consultez la documentation de l’API et le guide du serveur MCP (en anglais).',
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
        'créer un quiz, créer un quiz en ligne, créer un quiz avec ia, générateur de quiz, générateur de quiz ia, quiz en ligne gratuit, qcm en ligne',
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
      inLanguage: 'fr',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Créer un quiz avec l’IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Créateur de quiz IA de Formester',
      inLanguage: 'fr',
      description:
        'Transformez n’importe quel prompt ou PDF en quiz noté, à profils ou de personnalité en 30 secondes. Modifiez chaque question rédigée par l’IA, partagez par lien, QR code ou intégration, et suivez les résultats dans un seul tableau de bord.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/fr/tarifs/',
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

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
