<template>
  <div>
    <AiHero
      :title="heading(t.hero.title)"
      :description="t.hero.description"
      type="Score Quiz"
      :buttonText="t.hero.button"
      :placeholder="t.hero.placeholder"
      :suggestions="suggestions"
      :footerItems="t.hero.footer.map((text) => ({ text }))"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      :description="t.trustBadges.description"
      :title="heading(t.trustBadges.title)"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  {{ t.overview.title }}
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">{{ t.overview.description }}</p>
              </header>

              <div class="fmstr-cmp-inputs-question-types__card">
                <div v-for="row in overview" :key="row.title" class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">{{ row.title }}</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">{{ row.label }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <p class="fmstr-cmp-inputs-question-types__desc">{{ row.description }}</p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span v-for="tag in row.tags" :key="tag" class="fmstr-cmp-inputs-question-types__pill">
                        {{ tag }}
                      </span>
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
                  <span class="fmstr-cmp-question-quality__eyebrow">{{ t.quality.eyebrow }}</span>
                  <h2 id="fmstr-cmp-question-quality-heading" class="fmstr-cmp-question-quality__heading">
                    {{ t.quality.title }}
                  </h2>
                  <div class="fmstr-cmp-question-quality__body">
                    <p>{{ t.quality.description }}</p>
                  </div>
                </div>

                <aside class="fmstr-cmp-question-quality__card">
                  <span class="fmstr-cmp-question-quality__pill">{{ t.quality.quoteLabel }}</span>
                  <blockquote class="fmstr-cmp-question-quality__quote">{{ t.quality.quote }}</blockquote>
                  <hr class="fmstr-cmp-question-quality__divider" />
                  <p class="fmstr-cmp-question-quality__cite">
                    <IconShield :size="14" />
                    <span>{{ t.quality.quoteNote }}</span>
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
                  {{ t.steps.title }}
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">{{ t.steps.description }}</p>
              </header>

              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article v-for="(step, i) in steps" :key="step.title" class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">{{ step.title }}</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">{{ step.description }}</p>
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
                  {{ t.benefits.title }}
                </h2>
                <p class="fmstr-cmp-why-teams-pick-formester__subhead">{{ t.benefits.description }}</p>
              </header>

              <div class="fmstr-cmp-why-teams-pick-formester__grid">
                <article
                  v-for="benefit in benefits"
                  :key="benefit.title"
                  class="fmstr-cmp-why-teams-pick-formester__card"
                >
                  <span
                    class="fmstr-cmp-why-teams-pick-formester__icon"
                    :class="`fmstr-cmp-why-teams-pick-formester__icon--${benefit.color}`"
                    aria-hidden="true"
                  >
                    <component :is="benefit.icon" :size="benefit.size ?? 22" />
                  </span>
                  <h3 class="fmstr-cmp-why-teams-pick-formester__title">{{ benefit.title }}</h3>
                  <p class="fmstr-cmp-why-teams-pick-formester__desc">{{ benefit.description }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CardGrid
      :eyebrow="t.audience.eyebrow"
      :description="t.audience.description"
      columns="3"
      background="#ffffff"
      :title="heading(t.audience.title)"
      :cards="audience"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-start-from-template" aria-labelledby="fmstr-cmp-start-from-template-heading">
            <div class="fmstr-cmp-start-from-template__inner">
              <header class="fmstr-cmp-start-from-template__header">
                <h2 id="fmstr-cmp-start-from-template-heading" class="fmstr-cmp-start-from-template__heading">
                  {{ t.templates.title }}
                </h2>
                <p class="fmstr-cmp-start-from-template__sub">{{ t.templates.description }}</p>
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
                  <span class="fmstr-cmp-start-from-template__title">{{ template.title }}</span>
                  <ArrowRight class="fmstr-cmp-start-from-template__arrow" :size="16" aria-hidden="true" />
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
                  {{ t.compare.title }}
                </h2>
                <p class="fmstr-cmp-ai-vs-traditional__sub">{{ t.compare.description }}</p>
              </header>

              <div class="fmstr-cmp-ai-vs-traditional__table-wrap">
                <table class="fmstr-cmp-ai-vs-traditional__table">
                  <thead>
                    <tr>
                      <th>{{ t.compare.task }}</th>
                      <th class="fmstr-cmp-ai-vs-traditional__th--us">{{ t.compare.formester }}</th>
                      <th>{{ t.compare.traditional }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in compareRows" :key="row.label">
                      <td class="fmstr-cmp-ai-vs-traditional__row-label">{{ row.label }}</td>
                      <td class="fmstr-cmp-ai-vs-traditional__us-cell">{{ row.formester }}</td>
                      <td>{{ row.traditional }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-ai-vs-traditional__caption">{{ t.compare.note }}</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :title="heading(t.extras.title)" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp-developers" aria-labelledby="fmstr-cmp-api-mcp-developers-heading">
            <div class="fmstr-cmp-api-mcp-developers__inner">
              <header class="fmstr-cmp-api-mcp-developers__header">
                <span class="fmstr-cmp-api-mcp-developers__eyebrow">{{ t.developers.eyebrow }}</span>
                <h2 id="fmstr-cmp-api-mcp-developers-heading" class="fmstr-cmp-api-mcp-developers__heading">
                  {{ t.developers.title }}
                </h2>
                <p class="fmstr-cmp-api-mcp-developers__sub">{{ t.developers.description }}</p>
              </header>

              <div class="fmstr-cmp-api-mcp-developers__grid">
                <article
                  v-for="option in developerOptions"
                  :key="option.title"
                  class="fmstr-cmp-api-mcp-developers__card"
                >
                  <span
                    class="fmstr-cmp-api-mcp-developers__badge"
                    :class="{ 'fmstr-cmp-api-mcp-developers__badge--alt': option.altBadge }"
                  >
                    {{ option.badge }}
                  </span>
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">{{ option.title }}</h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span v-for="tag in option.tags" :key="tag" class="fmstr-cmp-api-mcp-developers__chip">
                      {{ tag }}
                    </span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">{{ option.description }}</p>
                  <a class="fmstr-cmp-api-mcp-developers__cta" :href="option.url">
                    {{ option.link }}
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
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">{{ t.privacy.eyebrow }}</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    {{ t.privacy.title }}
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p v-for="paragraph in t.privacy.paragraphs" :key="paragraph">{{ paragraph }}</p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">{{ t.privacy.quoteLabel }}</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">{{ t.privacy.quote }}</blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">{{ t.privacy.quoteSource }}</p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
                    <a :href="lp('/dpa/')">{{ t.privacy.dpaLink }}</a>
                    <a :href="lp('/security/')">{{ t.privacy.securityLink }}</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      :heading="heading(t.testimonials.title)"
      :testimonials="testimonials"
      :note="t.testimonials.note"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                {{ t.moreTools.title }}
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
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">{{ tool.title }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">{{ tool.description }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="t.faq.title" :faqList="t.faq.items" class="page-component-item" />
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
import * as plans from '@/constants/plan'
import { heading } from '~/i18n/pageText.js'
import { LOCALES, SITE_URL } from '~/i18n/routes.js'

// One layout for every language. The text is in i18n/pages/ai-quiz-maker/,
// one file per language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/ai-quiz-maker/*.js', { import: 'default' }))
const lp = useLocalePath()
const locale = useLocale()

const suggestions = [t.hero.suggestions.science, t.hero.suggestions.outcome, t.hero.suggestions.compliance]

const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const image = (file, imageAlt, width, height) => ({ imageUrl: S3 + file, imageAlt, width, height })

const overview = [
  { icon: IconFileFold, ...t.overview.inputs },
  { icon: IconCircleLines, ...t.overview.questionTypes },
  { icon: IconShareUp, ...t.overview.sharing },
  { icon: IconChartLine, ...t.overview.results },
]

const steps = [t.steps.content, t.steps.shape, t.steps.review, t.steps.share]

const benefits = [
  { icon: IconSparkle, color: 'purple', ...t.benefits.faster },
  { icon: IconNodesTriangle, color: 'orange', ...t.benefits.setup },
  { icon: IconChartPieLine, color: 'blue', ...t.benefits.scoring },
  { icon: IconIdCard, color: 'pink', ...t.benefits.outcomes },
  { icon: IconCheckCircleSolid, color: 'violet', size: 24, ...t.benefits.editing },
  { icon: IconRocket, color: 'magenta', ...t.benefits.results },
  { icon: IconGridRounded, color: 'green', ...t.benefits.sharing },
  { icon: IconCursorClick, color: 'rose', ...t.benefits.useCases },
]

const audience = [
  { tagColor: 'violet', ...t.audience.teachers },
  { tagColor: 'blue', ...t.audience.marketing },
  { tagColor: 'green', ...t.audience.hr },
  { tagColor: 'amber', ...t.audience.coaches },
  { tagColor: 'rose', ...t.audience.courses },
]

const templates = [
  { icon: IconTableGrid, path: '/templates/categories/quizzes/', title: t.templates.all },
  {
    icon: IconUserProfile,
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
    title: t.templates.training,
  },
  { icon: IconHelpCircle, path: '/templates/general-knowledge-mcq-quiz-27608/', title: t.templates.generalKnowledge },
  { icon: IconHome, path: '/templates/real-estate-lead-magnet-quiz-46232/', title: t.templates.realEstate },
  { icon: IconDollar, path: '/templates/financial-wellness-quiz-46204/', title: t.templates.finance },
  { icon: IconPalette, path: '/templates/leadership-style-quiz/', title: t.templates.leadership },
  { icon: IconStarOutline, path: '/templates/vocabulary-quiz-27609/', title: t.templates.vocabulary },
  { icon: IconDocSquare, path: '/templates/job-recommendation-quiz-46211/', title: t.templates.job },
]

const compareRows = [
  t.compare.time,
  t.compare.writing,
  t.compare.grading,
  t.compare.pdf,
  t.compare.editing,
  t.compare.validation,
  t.compare.bestFor,
  t.compare.weakness,
]

const extras = [
  {
    id: 1,
    ...t.extras.limit,
    cardImage: image('Component_937_1232837894.png', t.extras.limit.imageAlt, 1364, 1042),
  },
  {
    id: 2,
    ...t.extras.qrCode,
    cardImage: image('Component_936_fbb00ec273.png', t.extras.qrCode.imageAlt, 682, 522),
  },
  {
    id: 3,
    ...t.extras.translate,
    cardImage: image('Component_926_2_91ff6d31b7.svg', t.extras.translate.imageAlt, 682, 522),
  },
  {
    id: 4,
    ...t.extras.offline,
    cardImage: image('step3_de74c10630.svg', t.extras.offline.imageAlt, 311, 250),
  },
]

const developerOptions = [
  { url: 'https://docs.formester.com/formester-mcp-server.html', ...t.developers.mcp },
  { url: 'https://docs.formester.com/formester-api.html', altBadge: true, ...t.developers.api },
]

// Job titles stay as each person wrote them.
const testimonials = [
  { id: 2, name: 'Jilson', position: 'Organiser', comment: t.testimonials.jilson },
  { id: 39, name: 'Alex', position: 'Customer Success Manager', comment: t.testimonials.alex },
  { id: 37, name: 'Chris', position: 'Operations Lead', comment: t.testimonials.chris },
  { id: 4, name: 'Costanza Casullo', position: 'Volunteer', comment: t.testimonials.costanza },
  { id: 1, name: 'Dr. Michele Ross', position: 'Founder', comment: t.testimonials.michele },
  { id: 68, name: 'Deepika K', position: 'Business Development Executive', comment: t.testimonials.deepika },
]

// Without a link the button opens the sign-up page in the page's language.
const cta = { title: heading(t.cta.title), description: t.cta.description, buttons: [{ text: t.cta.button }] }

const moreTools = [
  { icon: IconEditSquare, path: '/ai-form-generator/#ai-form-builder', ...t.moreTools.forms },
  { icon: IconChartLine, path: '/ai-survey-generator/', ...t.moreTools.surveys },
  { icon: IconGlobeLines, path: '/ai-powered-multilingual-forms/', ...t.moreTools.multilingual },
  { icon: IconZap, path: '/features/workflows/', ...t.moreTools.workflows },
]

const { url } = usePageHead(t.meta)

// "$13" -> "13"
const amount = (plan) => plan.price.replace('$', '')

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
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
        url: 'https://formester.com/contact',
        email: 'support@formester.com',
        contactType: 'customer support',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: t.meta.title,
      headline: t.hero.title.replaceAll('**', ''),
      inLanguage: LOCALES[locale.value].lang,
      isPartOf: { '@id': 'https://formester.com/#organization' },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      datePublished: t.meta.published,
      dateModified: t.meta.modified,
      primaryImageOfPage: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.meta.home, item: SITE_URL + lp('/') },
        { '@type': 'ListItem', position: 2, name: t.meta.breadcrumb, item: url },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      url,
      name: t.meta.appName,
      description: t.meta.appDescription,
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [plans.free, plans.personalMonthly].map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        url: SITE_URL + lp('/pricing/'),
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        ...(plan.id !== 'free' && {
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
      '@id': `${url}#faq`,
      mainEntity: t.faq.items.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
