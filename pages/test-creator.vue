<template>
  <div>
    <AiHero
      :title="heading(t.hero.title)"
      :description="t.hero.description"
      :type="aiType"
      :buttonText="t.hero.button"
      :placeholder="t.hero.placeholder"
      :suggestions="[t.hero.suggestions.first, t.hero.suggestions.compliance, t.hero.suggestions.javascript]"
      :footerItems="t.hero.footer.map((text) => ({ text }))"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="heading(t.trustBadges.title)" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-three-real-inputs" aria-labelledby="fmstr-cmp-three-real-inputs-heading">
            <div class="fmstr-cmp-three-real-inputs__inner">
              <header class="fmstr-cmp-three-real-inputs__header">
                <span class="fmstr-cmp-three-real-inputs__eyebrow">{{ t.demos.eyebrow }}</span>
                <h2 id="fmstr-cmp-three-real-inputs-heading" class="fmstr-cmp-three-real-inputs__heading">
                  {{ t.demos.title }}
                </h2>
                <p class="fmstr-cmp-three-real-inputs__intro">{{ t.demos.description }}</p>
              </header>

              <div class="fmstr-cmp-three-real-inputs__grid">
                <div v-for="demo in demos" :key="demo.title" class="fmstr-cmp-three-real-inputs__wrap">
                  <article class="fmstr-cmp-three-real-inputs__card">
                    <header class="fmstr-cmp-three-real-inputs__card-head">
                      <span class="fmstr-cmp-three-real-inputs__kind">{{ demo.kind }}</span>
                      <h3 class="fmstr-cmp-three-real-inputs__card-title">{{ demo.title }}</h3>
                      <div class="fmstr-cmp-three-real-inputs__meta">
                        <span
                          ><strong>{{ t.demos.sourceLabel }}</strong> {{ demo.source }}</span
                        >
                        <span
                          ><strong>{{ t.demos.outputLabel }}</strong> {{ demo.output }}</span
                        >
                      </div>
                      <div class="fmstr-cmp-three-real-inputs__pills">
                        <span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ demo.count }}</strong> {{ t.demos.questions }}</span
                        >
                        <span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ t.demos.seconds(demo.seconds) }}</strong> {{ t.demos.generation }}</span
                        >
                      </div>
                    </header>

                    <div class="fmstr-cmp-three-real-inputs__body">
                      <p class="fmstr-cmp-three-real-inputs__body-intro">{{ demo.description }}</p>

                      <div
                        v-for="(item, index) in demo.items"
                        :key="item.question"
                        class="fmstr-cmp-three-real-inputs__qn"
                      >
                        <div class="fmstr-cmp-three-real-inputs__qn-head">
                          <span class="fmstr-cmp-three-real-inputs__qn-num">{{
                            t.demos.questionNumber(index + 1, demo.count)
                          }}</span>
                          <div class="fmstr-cmp-three-real-inputs__qn-tags">
                            <span
                              class="fmstr-cmp-three-real-inputs__qn-tag"
                              :class="`fmstr-cmp-three-real-inputs__qn-tag--${item.options ? 'mcq' : 'short'}`"
                              >{{ item.options ? t.demos.multipleChoice : t.demos.shortAnswer }}</span
                            >
                          </div>
                        </div>
                        <p class="fmstr-cmp-three-real-inputs__qn-text">{{ item.question }}</p>
                        <ul v-if="item.options" class="fmstr-cmp-three-real-inputs__qn-opts">
                          <li
                            v-for="(option, position) in item.options"
                            :key="option"
                            class="fmstr-cmp-three-real-inputs__qn-opt"
                            :class="{ 'fmstr-cmp-three-real-inputs__qn-opt--correct': position === item.correct }"
                          >
                            <span class="fmstr-cmp-three-real-inputs__qn-letter">{{ 'ABCD'[position] }}</span
                            ><span class="fmstr-cmp-three-real-inputs__qn-bullet"><IconCheck /></span>{{ option }}
                          </li>
                        </ul>
                        <template v-else>
                          <div class="fmstr-cmp-three-real-inputs__qn-short-input">{{ item.placeholder }}</div>
                          <div class="fmstr-cmp-three-real-inputs__qn-answer-note">
                            <IconCheck />
                            <span
                              ><strong>{{ t.demos.modelAnswer }}</strong> {{ item.answer }}</span
                            >
                          </div>
                        </template>
                      </div>
                    </div>

                    <footer class="fmstr-cmp-three-real-inputs__foot">
                      <span class="fmstr-cmp-three-real-inputs__more"
                        ><strong>{{ demo.moreCount }}</strong> {{ demo.more }}</span
                      >
                    </footer>
                  </article>
                  <a class="fmstr-cmp-three-real-inputs__btn" :href="m.links.signup">
                    {{ t.demos.button }}
                    <ArrowRight aria-hidden="true" />
                  </a>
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
          <section class="fmstr-cmp-inputs" aria-labelledby="fmstr-cmp-inputs-heading">
            <div class="fmstr-cmp-inputs__inner">
              <header class="fmstr-cmp-inputs__header">
                <span class="fmstr-cmp-inputs__eyebrow">{{ t.inputs.eyebrow }}</span>
                <h2 id="fmstr-cmp-inputs-heading" class="fmstr-cmp-inputs__heading">{{ t.inputs.title }}</h2>
                <p class="fmstr-cmp-inputs__subhead">{{ t.inputs.description }}</p>
              </header>

              <div class="fmstr-cmp-inputs__card">
                <div v-for="row in inputs" :key="row.title" class="fmstr-cmp-inputs__row">
                  <div class="fmstr-cmp-inputs__label">
                    <span class="fmstr-cmp-inputs__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs__label-text">
                      <span class="fmstr-cmp-inputs__label-name">{{ row.title }}</span>
                      <span class="fmstr-cmp-inputs__label-meta">{{ row.label }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs__body">
                    <p class="fmstr-cmp-inputs__desc">{{ row.description }}</p>
                    <div v-if="row.pills" class="fmstr-cmp-inputs__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs__pill">{{ pill }}</span>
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
          <section class="fmstr-cmp-tc-quality-control" aria-labelledby="fmstr-cmp-tc-quality-control-heading">
            <div class="fmstr-cmp-tc-quality-control__container">
              <div class="fmstr-cmp-tc-quality-control__inner">
                <div class="fmstr-cmp-tc-quality-control__text">
                  <span class="fmstr-cmp-tc-quality-control__eyebrow">{{ t.quality.eyebrow }}</span>
                  <h2 id="fmstr-cmp-tc-quality-control-heading" class="fmstr-cmp-tc-quality-control__heading">
                    {{ t.quality.title }}
                  </h2>
                  <div class="fmstr-cmp-tc-quality-control__body">
                    <p v-for="paragraph in t.quality.paragraphs" :key="paragraph">{{ paragraph }}</p>
                  </div>
                </div>

                <aside class="fmstr-cmp-tc-quality-control__card">
                  <span class="fmstr-cmp-tc-quality-control__pill">{{ t.quality.listLabel }}</span>
                  <h3 class="fmstr-cmp-tc-quality-control__card-title">{{ t.quality.listTitle }}</h3>
                  <ul class="fmstr-cmp-tc-quality-control__list">
                    <li v-for="check in qualityChecks" :key="check.name" class="fmstr-cmp-tc-quality-control__item">
                      <IconCheck class="fmstr-cmp-tc-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-tc-quality-control__item-text"
                        ><strong>{{ check.name }}</strong
                        >{{ check.text }}</span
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
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-why-pick-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">{{ t.whyPick.eyebrow }}</span>
                <h2 id="fmstr-cmp-tc-why-pick-heading" class="fmstr-cmp-tc-why-pick__heading">
                  {{ t.whyPick.title }}
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">{{ t.whyPick.description }}</p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconShieldCheck :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">{{ t.whyPick.freePlan.title }}</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    <TextWithLinks :text="t.whyPick.freePlan.description" />
                  </p>
                </article>
                <article v-for="reason in reasons" :key="reason.title" class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <component :is="reason.icon" :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">{{ reason.title }}</h3>
                  <p class="fmstr-cmp-tc-why-pick__body"><TextWithLinks :text="reason.description" /></p>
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
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-exam-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">{{ t.exam.eyebrow }}</span>
                <h2 id="fmstr-cmp-tc-exam-heading" class="fmstr-cmp-tc-why-pick__heading">{{ t.exam.title }}</h2>
                <p class="fmstr-cmp-tc-why-pick__sub"><TextWithLinks :text="t.exam.description" /></p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">{{ t.exam.timer.title }}</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    {{ t.exam.timer.before }} <strong>{{ t.exam.timer.setting }}</strong> {{ t.exam.timer.after }}
                  </p>
                </article>
                <article
                  v-for="card in [t.exam.negativeMarking, t.exam.sections]"
                  :key="card.title"
                  class="fmstr-cmp-tc-why-pick__card"
                >
                  <h3 class="fmstr-cmp-tc-why-pick__title">{{ card.title }}</h3>
                  <p class="fmstr-cmp-tc-why-pick__body"><TextWithLinks :text="card.description" /></p>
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
          <section class="fmstr-cmp-who-uses-formester" aria-labelledby="fmstr-cmp-who-uses-formester-heading">
            <div class="fmstr-cmp-who-uses-formester__inner">
              <header class="fmstr-cmp-who-uses-formester__header">
                <h2 id="fmstr-cmp-who-uses-formester-heading" class="fmstr-cmp-who-uses-formester__heading">
                  {{ t.audience.title }}
                </h2>
                <p class="fmstr-cmp-who-uses-formester__subhead">{{ t.audience.description }}</p>
              </header>

              <div class="fmstr-cmp-who-uses-formester__grid">
                <article v-for="group in audience" :key="group.title" class="fmstr-cmp-who-uses-formester__card">
                  <span class="fmstr-cmp-who-uses-formester__icon" aria-hidden="true">
                    <component :is="group.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-uses-formester__title">{{ group.title }}</h3>
                  <p class="fmstr-cmp-who-uses-formester__desc">{{ group.description }}</p>
                  <a v-if="group.path" class="fmstr-cmp-who-uses-formester__cta" :href="lp(group.path)">
                    {{ group.button }}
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
          <section class="fmstr-cmp-tc-api-mcp" aria-labelledby="fmstr-cmp-tc-api-mcp-title">
            <div class="fmstr-cmp-tc-api-mcp__container">
              <header class="fmstr-cmp-tc-api-mcp__header">
                <span class="fmstr-cmp-tc-api-mcp__eyebrow">{{ t.developers.eyebrow }}</span>
                <h2 id="fmstr-cmp-tc-api-mcp-title" class="fmstr-cmp-tc-api-mcp__title">{{ t.developers.title }}</h2>
                <p class="fmstr-cmp-tc-api-mcp__intro">{{ t.developers.description }}</p>
              </header>

              <div class="fmstr-cmp-tc-api-mcp__grid">
                <article v-for="option in developerOptions" :key="option.title" class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <component :is="option.icon" :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge" :class="option.badgeClass">{{ option.badge }}</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">{{ option.title }}</h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span v-for="chip in option.chips" :key="chip" class="fmstr-cmp-tc-api-mcp__chip">{{ chip }}</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">{{ option.description }}</p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" :href="option.url">{{ option.button }}</a>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="heading(t.extras.title)" :itemList="extras" class="page-component-item" />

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

    <CallToActionSection class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-from-formester" aria-labelledby="fmstr-cmp-more-from-formester-heading">
            <div class="fmstr-cmp-more-from-formester__inner">
              <header class="fmstr-cmp-more-from-formester__header">
                <h2 id="fmstr-cmp-more-from-formester-heading" class="fmstr-cmp-more-from-formester__heading">
                  {{ t.more.title }}
                </h2>
                <p class="fmstr-cmp-more-from-formester__subhead">{{ t.more.description }}</p>
              </header>

              <div class="fmstr-cmp-more-from-formester__grid">
                <a
                  v-for="link in moreLinks"
                  :key="link.path"
                  class="fmstr-cmp-more-from-formester__card"
                  :href="lp(link.path)"
                >
                  <span class="fmstr-cmp-more-from-formester__icon" aria-hidden="true">
                    <component :is="link.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-more-from-formester__label">{{ link.label }}</span>
                  <ArrowRight :size="18" class="fmstr-cmp-more-from-formester__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqWithCategories :title="heading(t.faq.title)" :categories="faqCategories" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqWithCategories from '@/components/features/FaqWithCategories.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TextWithLinks from '@/components/UI/TextWithLinks.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBookOpen from '@/components/icons/IconBookOpen.vue'
import IconBriefcase from '@/components/icons/IconBriefcase.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCoach from '@/components/icons/IconCoach.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconListBullets from '@/components/icons/IconListBullets.vue'
import IconMessageCircle from '@/components/icons/IconMessageCircle.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconPenLine from '@/components/icons/IconPenLine.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconShieldCheck from '@/components/icons/IconShieldCheck.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconTableLayout from '@/components/icons/IconTableLayout.vue'
import IconTranslate from '@/components/icons/IconTranslate.vue'
import IconUploadTray from '@/components/icons/IconUploadTray.vue'
import IconUserCheck from '@/components/icons/IconUserCheck.vue'
import * as plans from '@/constants/plan'
import { heading, splitLinks } from '~/i18n/pageText.js'
import { DEFAULT_LOCALE, LOCALES, SITE_URL } from '~/i18n/routes.js'

// One layout for every language. The text is in i18n/pages/test-creator/,
// one file per language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/test-creator/*.js', { import: 'default' }))
const m = useMessages()
const lp = useLocalePath()
const locale = useLocale()

const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const image = (file, width, height, imageAlt = '') => ({ imageUrl: S3 + file, imageAlt, width, height })

// English still builds a plain form from the prompt, the other languages a scored quiz.
const aiType = locale.value === DEFAULT_LOCALE ? 'Form' : 'Score Quiz'

// The first questions of three generated tests. `correct` is the index of the right option;
// questions without options are open questions with a model answer.
const { biology, compliance, football } = t.demos
const demos = [
  {
    ...biology,
    count: 25,
    seconds: 42,
    items: [{ ...biology.organelle, correct: 1 }, { ...biology.plantCell, correct: 2 }, biology.membrane],
  },
  {
    ...compliance,
    count: 25,
    seconds: 28,
    items: [{ ...compliance.definition, correct: 1 }, { ...compliance.firstStep, correct: 2 }, compliance.teamLead],
  },
  {
    ...football,
    count: 10,
    seconds: 11,
    items: [
      { ...football.wingers, correct: 2 },
      { ...football.pressing, correct: 1 },
      { ...football.underPressure, correct: 2 },
    ],
  },
]

const inputs = [
  { icon: IconUploadTray, ...t.inputs.upload },
  { icon: IconListBullets, ...t.inputs.questionTypes },
  { icon: IconTranslate, ...t.inputs.languages },
]

const qualityChecks = [
  t.quality.wrongAnswers,
  t.quality.answerKey,
  t.quality.difficulty,
  t.quality.questionTypes,
  t.quality.cueWords,
]

const screenshot = (file, imageAlt) => image(file, 682, 521, imageAlt)
const steps = [
  { id: 1, ...t.steps.generate, cardImage: screenshot('Component_960_490ea62b2d.png', t.steps.generate.imageAlt) },
  { id: 2, ...t.steps.customize, cardImage: screenshot('Component_962_333e109cae.png', t.steps.customize.imageAlt) },
  { id: 3, ...t.steps.design, cardImage: screenshot('Component_963_97f9f9c3f3.png', t.steps.design.imageAlt) },
  { id: 4, ...t.steps.scoring, cardImage: screenshot('Component_964_71104b60cc.png', t.steps.scoring.imageAlt) },
  { id: 5, ...t.steps.publish, cardImage: screenshot('Component_965_30b36ae0c5.png', t.steps.publish.imageAlt) },
  { id: 6, ...t.steps.analyze, cardImage: screenshot('Component_966_de4d539da9.png', t.steps.analyze.imageAlt) },
]

const reasons = [
  { icon: IconCheckboxTick, ...t.whyPick.answerKey },
  { icon: IconRowsStack, ...t.whyPick.questionTypes },
  { icon: IconPenLine, ...t.whyPick.editable },
  { icon: IconPathRoute, ...t.whyPick.routing },
  { icon: IconMessageCircle, ...t.whyPick.privacy },
]

const audience = [
  { icon: IconMortarboard, path: '/templates/categories/quizzes/', ...t.audience.teachers },
  { icon: IconBriefcase, path: '/templates/categories/training-forms/', ...t.audience.corporate },
  { icon: IconUserCheck, path: '/templates/categories/analysis-and-assessment/', ...t.audience.recruiters },
  { icon: IconCoach, ...t.audience.coaches },
  { icon: IconBookOpen, ...t.audience.students },
]

const developerOptions = [
  {
    icon: IconNodesConnect,
    url: 'https://docs.formester.com/formester-mcp-server.html',
    ...t.developers.mcp,
  },
  {
    icon: IconCode,
    badgeClass: 'fmstr-cmp-tc-api-mcp__badge--alt',
    url: 'https://docs.formester.com/formester-api.html',
    ...t.developers.restApi,
  },
]

const extras = [
  {
    id: 1,
    ...t.extras.autoresponder,
    cardImage: image('auto_responder_01eff49b50.svg', 632, 500, t.extras.autoresponder.imageAlt),
  },
  {
    id: 2,
    ...t.extras.qrCode,
    cardImage: image('Component_925_3_badbf13f4c.png', null, null, t.extras.qrCode.imageAlt),
  },
  {
    id: 3,
    ...t.extras.offline,
    cardImage: image('offiline_forms_hero_illustration_d85eb96a5d.svg', 484, 433, t.extras.offline.imageAlt),
  },
  {
    id: 4,
    ...t.extras.submissions,
    cardImage: image(
      'Share_and_Track_Formester_Quiz_Generator_73dd55145a.png',
      1582,
      1138,
      t.extras.submissions.imageAlt,
    ),
  },
]

// Job titles stay as each person wrote them.
const testimonials = [
  { id: 6, name: 'Thibaud Martinez', position: 'Organiser', comment: t.testimonials.thibaud },
  { id: 2, name: 'Jilson', position: 'Organiser', comment: t.testimonials.jilson },
  { id: 4, name: 'Costanza Casullo', position: 'Volunteer', comment: t.testimonials.costanza },
  { id: 68, name: 'Deepika K', position: 'Business Development Executive', comment: t.testimonials.deepika },
  { id: 37, name: 'Chris', position: 'Operations Lead', comment: t.testimonials.chris },
  { id: 1, name: 'Dr. Michele Ross', position: 'Founder', comment: t.testimonials.michele },
  { id: 39, name: 'Alex', position: 'Customer Success Manager', comment: t.testimonials.alex },
]

const moreLinks = [
  { icon: IconShieldTick, path: '/features/quiz-maker-features/', label: t.more.quizMaker },
  { icon: IconListBullets, path: '/questionnaire-maker/', label: t.more.questionnaire },
  { icon: IconTableLayout, path: '/templates/categories/quizzes/', label: t.more.quizTemplates },
  { icon: IconMortarboard, path: '/templates/categories/academic-educational-forms/', label: t.more.schools },
  { icon: IconBriefcase, path: '/templates/categories/training-forms/', label: t.more.training },
  {
    icon: IconUserCheck,
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
    label: t.more.skills,
  },
  { icon: IconBookOpen, path: '/blog/best-online-quiz-maker-for-teachers/', label: t.more.teacherTools },
  { icon: IconCompass, path: '/use-case/formester-for-training-and-assessments/', label: t.more.assessments },
]

// One group per category, in the order the text file lists them.
const faqCategories = [...new Set(t.faq.items.map((item) => item.category))].map((category) => ({
  title: category,
  faqList: t.faq.items
    .filter((item) => item.category === category)
    .map(({ question, answer }) => ({ header: question, body_markdown: answer })),
}))

const { url } = usePageHead(t.meta)

// "$13" -> "13"
const amount = (plan) => plan.price.replace('$', '')

// FAQ answers in the structured data are HTML: "**Share** the [link](/a/)" -> 'Share the <a href="https://formester.com/a/">link</a>'
const answerHtml = (answer) =>
  splitLinks(answer.replaceAll('**', ''))
    .map(({ text, href }) => (href ? `<a href="${SITE_URL}${href}">${text}</a>` : text))
    .join('')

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
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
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
        acceptedAnswer: { '@type': 'Answer', text: answerHtml(answer) },
      })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/test-creator.css"></style>
