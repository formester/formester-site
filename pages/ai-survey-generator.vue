<template>
  <div>
    <AiHero
      :title="heading(t.hero.title)"
      :description="t.hero.description"
      type="Form"
      :buttonText="t.hero.button"
      :placeholder="t.hero.placeholder"
      :suggestions="[t.hero.suggestions.csat, t.hero.suggestions.engagement, t.hero.suggestions.brand]"
      :footerItems="t.hero.footer.map((text) => ({ text }))"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="heading(t.trustBadges.title)" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">{{ t.previews.eyebrow }}</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  {{ t.previews.title }}
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">{{ t.previews.description }}</p>
              </header>

              <div class="fmstr-cmp-survey-previews__grid">
                <div
                  v-for="survey in [t.previews.prompt, t.previews.pdf, t.previews.template]"
                  :key="survey.title"
                  class="fmstr-cmp-survey-previews__col"
                >
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ survey.category }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ survey.title }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ survey.inputLabel }}</b> {{ survey.input }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ t.previews.outputLabel }}</b> {{ survey.output }}
                      </p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ t.previews.questionCount(survey.questions.length) }}</span
                        ><span>{{ survey.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div
                        v-for="(question, index) in survey.questions"
                        :key="question.text"
                        class="fmstr-cmp-survey-previews__qa"
                      >
                        <div class="fmstr-cmp-survey-previews__qn">
                          {{ t.previews.questionNumber(index + 1) }} · {{ question.type }}
                        </div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ question.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ survey.note }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">{{ t.previews.button }}</a>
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
                <span class="fmstr-cmp-attributes__eyebrow">{{ t.attributes.eyebrow }}</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">{{ t.attributes.title }}</h2>
                <p class="fmstr-cmp-attributes__intro">{{ t.attributes.description }}</p>
              </header>

              <div class="fmstr-cmp-attributes__rows">
                <div v-for="attribute in attributes" :key="attribute.title" class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true">
                      <component :is="attribute.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-attributes__label-text">
                      <strong>{{ attribute.title }}</strong>
                      <span>{{ attribute.subtitle }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>{{ attribute.description }}</p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span v-for="chip in attribute.chips" :key="chip" class="fmstr-cmp-attributes__chip">
                        {{ chip }}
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
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">{{ t.quality.eyebrow }}</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    {{ t.quality.title }}
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p v-for="paragraph in t.quality.paragraphs" :key="paragraph">{{ paragraph }}</p>
                  </div>
                </div>

                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">{{ t.quality.flagsLabel }}</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">{{ t.quality.flagsTitle }}</h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li v-for="flag in t.quality.flags" :key="flag.name" class="fmstr-cmp-asg-quality-control__item">
                      <IconCheck class="fmstr-cmp-asg-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>{{ flag.name }}</strong
                        >{{ flag.description }}</span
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
                <span class="fmstr-cmp-comparison-table__eyebrow">{{ t.compare.eyebrow }}</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  {{ t.compare.title }}
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">{{ t.compare.description }}</p>
              </header>

              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">{{ t.compare.task }}</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">{{ t.compare.ai }}</th>
                        <th scope="col">{{ t.compare.traditional }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in comparisonRows" :key="row.label">
                        <td class="fmstr-cmp-comparison-table__row-label">{{ row.label }}</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">{{ row.ai }}</td>
                        <td>{{ row.traditional }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p class="fmstr-cmp-comparison-table__caption">{{ t.compare.caption }}</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      :description="t.steps.description"
      steps
      :title="heading(t.steps.title)"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">{{ t.benefits.eyebrow }}</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">{{ t.benefits.title }}</h2>
                <p class="fmstr-cmp-benefits__sub">{{ t.benefits.description }}</p>
              </header>

              <div class="fmstr-cmp-benefits__grid">
                <article v-for="benefit in benefits" :key="benefit.title" class="fmstr-cmp-benefits__card">
                  <span
                    class="fmstr-cmp-benefits__icon"
                    :class="`fmstr-cmp-benefits__icon--${benefit.color}`"
                    aria-hidden="true"
                  >
                    <component :is="benefit.icon" :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">{{ benefit.title }}</h3>
                  <p class="fmstr-cmp-benefits__body">{{ benefit.description }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :title="heading(t.features.title)" :itemList="features" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">{{ t.teams.eyebrow }}</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">{{ t.teams.title }}</h2>
                <p class="fmstr-cmp-persona-grid__intro">{{ t.teams.description }}</p>
              </header>

              <div class="fmstr-cmp-persona-grid__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-persona-grid__heading">{{ team.title }}</h3>
                  <p class="fmstr-cmp-persona-grid__body">{{ team.description }}</p>
                  <a class="fmstr-cmp-persona-grid__link" :href="lp(team.path)">{{ team.button }}</a>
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
                <span class="fmstr-cmp-templates-grid__eyebrow">{{ t.templates.eyebrow }}</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  {{ t.templates.title }}
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">{{ t.templates.description }}</p>
              </header>

              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  :href="lp(template.path)"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <component :is="template.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-templates-grid__name">{{ template.name }}</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>

              <div class="fmstr-cmp-templates-grid__footer">
                <a :href="lp('/templates/categories/survey-forms/')">{{ t.templates.button }}</a>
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
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">{{ t.privacy.eyebrow }}</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    {{ t.privacy.title }}
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p v-for="paragraph in t.privacy.paragraphs" :key="paragraph">
                      <TextWithLinks :text="paragraph" />
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">{{ t.privacy.quoteLabel }}</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">{{ t.privacy.quote }}</blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">{{ t.privacy.quoteSource }}</p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">{{ t.api.eyebrow }}</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">{{ t.api.title }}</h2>
                <p class="fmstr-cmp-api-mcp__intro">{{ t.api.description }}</p>
              </header>

              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">{{ t.api.mcp.badge }}</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">{{ t.api.mcp.title }}</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span v-for="chip in t.api.mcp.chips" :key="chip" class="fmstr-cmp-api-mcp__chip">{{ chip }}</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">{{ t.api.mcp.description }}</p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html">
                    {{ t.api.mcp.button }}
                  </a>
                </article>

                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">{{ t.api.rest.badge }}</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">{{ t.api.rest.title }}</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span v-for="chip in t.api.rest.chips" :key="chip" class="fmstr-cmp-api-mcp__chip">{{ chip }}</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">{{ t.api.rest.description }}</p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html">
                    {{ t.api.rest.button }}
                  </a>
                </article>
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
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">{{ t.tools.eyebrow }}</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">{{ t.tools.title }}</h2>
                <p class="fmstr-cmp-cross-sell__intro">{{ t.tools.description }}</p>
              </header>

              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in tools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true">
                    <component :is="tool.icon" :size="24" />
                  </span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.title }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.description }}</p>
                  <span class="fmstr-cmp-cross-sell__link">{{ t.tools.button }}</span>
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
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TextWithLinks from '@/components/UI/TextWithLinks.vue'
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
import * as plans from '@/constants/plan'
import { heading } from '~/i18n/pageText.js'
import { LOCALES, SITE_URL } from '~/i18n/routes.js'

// One layout for every language. The text is in i18n/pages/ai-survey-generator/,
// one file per language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/ai-survey-generator/*.js', { import: 'default' }))
const lp = useLocalePath()
const locale = useLocale()

const attributes = [
  { icon: IconFileFold, ...t.attributes.inputs },
  { icon: IconCircleLines, ...t.attributes.questionTypes },
  { icon: IconShareUp, ...t.attributes.sharing },
  { icon: IconChartLine, ...t.attributes.integrations },
]

const comparisonRows = [
  t.compare.firstDraft,
  t.compare.bias,
  t.compare.questionTypes,
  t.compare.logic,
  t.compare.brand,
  t.compare.languages,
  t.compare.source,
  t.compare.traditionalWins,
]

const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const screenshot = (file, imageAlt, width = 682, height = 521) => ({ imageUrl: S3 + file, imageAlt, width, height })

const steps = [
  {
    id: 1,
    ...t.steps.prompt,
    cardImage: screenshot('ai_survey1_d2f9d4b592.svg', t.steps.prompt.imageAlt, 450, 384),
  },
  {
    id: 2,
    ...t.steps.customize,
    cardImage: screenshot('a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg', t.steps.customize.imageAlt),
  },
  {
    id: 3,
    ...t.steps.share,
    cardImage: screenshot('Component_926_734dda95ed.svg', t.steps.share.imageAlt, 682, 522),
  },
  {
    id: 4,
    ...t.steps.analyze,
    cardImage: screenshot('Component_925_1_ee09d93084.svg', t.steps.analyze.imageAlt, 682, 522),
  },
]

const benefits = [
  { icon: IconRocket, color: 'blue', ...t.benefits.start },
  { icon: IconChartTrend, color: 'violet', ...t.benefits.questions },
  { icon: IconShieldTick, color: 'rose', ...t.benefits.bias },
]

const features = [
  {
    id: 1,
    ...t.features.offline,
    cardImage: screenshot('offiline_forms_hero_illustration_d85eb96a5d.svg', t.features.offline.imageAlt, 484, 433),
  },
  {
    id: 2,
    ...t.features.qrCode,
    cardImage: screenshot('Component_925_3_35ae251d81.svg', t.features.qrCode.imageAlt),
  },
  {
    id: 3,
    ...t.features.autoresponder,
    cardImage: screenshot('easy_email_builder_illus_f925072ee7.svg', t.features.autoresponder.imageAlt, 442, 320),
  },
  {
    id: 4,
    ...t.features.integrations,
    cardImage: screenshot('Component_925_14616b0736.svg', t.features.integrations.imageAlt),
  },
]

const teams = [
  { icon: IconLock, path: '/templates/employee-engagement-survey-template-17645/', ...t.teams.hr },
  { icon: IconCardSplit, path: '/templates/brand-awareness-survey-template-1659/', ...t.teams.marketing },
  { icon: IconGridFour, path: '/templates/customer-feedback-survey-17647/', ...t.teams.product },
  { icon: IconUser, path: '/templates/customer-satisfaction-survey-696/', ...t.teams.customerSuccess },
  { icon: IconSearch, path: '/templates/consumer-behavior-survey-20056/', ...t.teams.research },
  { icon: IconGradCap, path: '/templates/detailed-course-evaluation-survey-69254/', ...t.teams.education },
]

const templates = [
  { icon: IconStar, path: '/templates/customer-satisfaction-survey-696/', name: t.templates.csat },
  { icon: IconSmile, path: '/blog/how-to-make-a-net-promoter-score-survey/', name: t.templates.nps },
  { icon: IconLock, path: '/templates/employee-engagement-survey-template-17645/', name: t.templates.engagement },
  { icon: IconMessageTail, path: '/templates/customer-feedback-survey-17647/', name: t.templates.feedback },
  { icon: IconCardSplit, path: '/templates/brand-awareness-survey-template-1659/', name: t.templates.brand },
  { icon: IconGradCap, path: '/templates/detailed-course-evaluation-survey-69254/', name: t.templates.course },
]

// Job titles stay as each person wrote them.
const testimonials = [
  { id: 39, name: 'Alex', position: 'Customer Success Manager', comment: t.testimonials.alex },
  { id: 37, name: 'Chris', position: 'Operations Lead', comment: t.testimonials.chris },
  { id: 4, name: 'Costanza Casullo', position: 'Volunteer', comment: t.testimonials.costanza },
  { id: 1, name: 'Dr. Michele Ross', position: 'Founder', comment: t.testimonials.michele },
  { id: 68, name: 'Deepika K', position: 'Business Development Executive', comment: t.testimonials.deepika },
]

// Without a link the button opens the sign-up page in the page's language.
const cta = { title: heading(t.cta.title), description: t.cta.description, buttons: [{ text: t.cta.button }] }

const tools = [
  { icon: IconDocList, path: '/ai-form-generator/#ai-form-builder', ...t.tools.forms },
  { icon: IconCircleLines, path: '/ai-quiz-maker/', ...t.tools.quizzes },
  { icon: IconGlobeLines, path: '/ai-powered-multilingual-forms/', ...t.tools.multilingual },
  { icon: IconPathRoute, path: '/build-conditional-logic-forms-with-ai/', ...t.tools.logic },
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
      url: 'https://formester.com',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_?utm_medium=copy_link',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_?t=-m1pNwXvxR6KOf9kfPi9lQ&s=09',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        url: 'https://formester.com/contact',
        email: 'support@formester.com',
        contactType: 'Customer Support',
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
      offers: [plans.free, plans.personalMonthly, plans.businessMonthly].map((plan) => ({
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
      operatingSystem: 'Web-based',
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

<style scoped src="../assets/css/pages/ai-survey-generator.css"></style>
