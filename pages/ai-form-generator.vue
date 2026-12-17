<template>
  <div>
    <AiHero
      :title="heading(t.hero.title)"
      :description="t.hero.description"
      type="Form"
      :buttonText="t.hero.button"
      :placeholder="t.hero.placeholder"
      :suggestions="suggestions"
      :footerItems="t.hero.footer.map((text) => ({ text }))"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="editable-form" class="fmstr-cmp-afg-steps" aria-labelledby="fmstr-cmp-afg-steps-h2">
            <div class="fmstr-cmp-afg-steps__container">
              <div class="fmstr-cmp-afg-steps__header">
                <div class="fmstr-cmp-afg-steps__eyebrow">{{ t.steps.eyebrow }}</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">{{ t.steps.title }}</h2>
                <p class="fmstr-cmp-afg-steps__sub">{{ t.steps.description }}</p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div
                    v-for="(step, i) in [t.steps.edit, t.steps.publish]"
                    :key="step.title"
                    class="fmstr-cmp-afg-steps__step"
                  >
                    <div class="fmstr-cmp-afg-steps__num">{{ i + 1 }}</div>
                    <div>
                      <h3>{{ step.title }}</h3>
                      <p>{{ step.description }}</p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      :alt="t.steps.imageAlt"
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
                <div class="fmstr-cmp-afg-pdf__eyebrow">{{ t.pdf.eyebrow }}</div>
                <h2 class="fmstr-cmp-afg-pdf__h2" id="fmstr-cmp-afg-pdf-h2">{{ t.pdf.title }}</h2>
                <p class="fmstr-cmp-afg-pdf__sub"><TextWithLinks :text="t.pdf.description" /></p>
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
                      :alt="t.pdf.imageAlt"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="fmstr-cmp-afg-pdf__note"><TextWithLinks :text="t.pdf.note" /></p>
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
                <div class="fmstr-cmp-afg-compare__eyebrow">{{ t.compare.eyebrow }}</div>
                <h2 class="fmstr-cmp-afg-compare__h2">{{ t.compare.title }}</h2>
                <p class="fmstr-cmp-afg-compare__sub">{{ t.compare.description }}</p>
              </div>
              <div class="fmstr-cmp-afg-compare__scroll">
                <table class="fmstr-cmp-afg-compare__table">
                  <thead>
                    <tr>
                      <th scope="col"></th>
                      <th v-for="brand in brands" :key="brand.id" scope="col">
                        <span class="fmstr-cmp-afg-compare__brand">
                          <img
                            :src="`/img/compare-logos/${brand.logo}`"
                            :alt="t.compare.logoAlts[brand.id]"
                            width="20"
                            height="20"
                            loading="lazy"
                          />
                          <a
                            v-if="brand.path"
                            :href="lp(brand.path)"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >{{ brand.name }}</a
                          >
                          <template v-else>{{ brand.name }}</template>
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in compareRows" :key="row.label">
                      <th scope="row">{{ row.label }}</th>
                      <td v-for="brand in brands" :key="brand.id">{{ row[brand.id] }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-afg-compare__note">{{ t.compare.note }}</p>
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
                <h2 id="fmstr-cmp-afg-who-uses-heading" class="fmstr-cmp-afg-who-uses__heading">{{ t.teams.title }}</h2>
                <p class="fmstr-cmp-afg-who-uses__sub">{{ t.teams.description }}</p>
              </header>

              <div class="fmstr-cmp-afg-who-uses__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <component :is="team.icon" :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-afg-who-uses__body"><TextWithLinks :text="team.description" /></p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" :href="lp(team.path)">{{ team.button }}</a>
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
                <span class="fmstr-cmp-afg-api-mcp__eyebrow">{{ t.developers.eyebrow }}</span>
                <h2 id="fmstr-cmp-afg-api-mcp-title" class="fmstr-cmp-afg-api-mcp__title">{{ t.developers.title }}</h2>
                <p class="fmstr-cmp-afg-api-mcp__intro">{{ t.developers.description }}</p>
              </header>

              <div class="fmstr-cmp-afg-api-mcp__grid">
                <article v-for="card in developerCards" :key="card.title" class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <component :is="card.icon" :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge" :class="card.badgeClass">{{ card.badge }}</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">{{ card.title }}</h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span v-for="chip in card.chips" :key="chip" class="fmstr-cmp-afg-api-mcp__chip">{{ chip }}</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">{{ card.description }}</p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" :href="card.url">{{ card.button }}</a>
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-feat" aria-labelledby="fmstr-cmp-afg-feat-h2">
            <div class="fmstr-cmp-afg-feat__container">
              <div class="fmstr-cmp-afg-feat__header">
                <h2 class="fmstr-cmp-afg-feat__h2" id="fmstr-cmp-afg-feat-h2">{{ t.features.title }}</h2>
              </div>
              <div class="fmstr-cmp-afg-feat__grid">
                <div v-for="feature in features" :key="feature.title" class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
                    <component :is="feature.icon" :size="20" :stroke-width="1.8" />
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">{{ feature.title }}</h3>
                  <p class="fmstr-cmp-afg-feat__body">{{ feature.description }}</p>
                  <a class="fmstr-cmp-afg-feat__link" :href="lp(feature.path)">{{ t.features.button }}</a>
                </div>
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
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-heading">
            <div class="fmstr-cmp-more-ai-tools__inner">
              <h2 id="fmstr-cmp-more-ai-tools-heading" class="fmstr-cmp-more-ai-tools__heading">
                {{ t.moreTools.title }}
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
                  <p class="fmstr-cmp-more-ai-tools__desc">{{ tool.description }}</p>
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
import { Languages } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TextWithLinks from '@/components/UI/TextWithLinks.vue'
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
import * as plans from '@/constants/plan'
import { heading } from '~/i18n/pageText.js'
import { LOCALES, SITE_URL } from '~/i18n/routes.js'

// One layout for every language. The text is in i18n/pages/ai-form-generator/,
// one file per language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/ai-form-generator/*.js', { import: 'default' }))
const lp = useLocalePath()
const locale = useLocale()

const suggestions = [t.hero.suggestions.jobApplication, t.hero.suggestions.churn, t.hero.suggestions.eventFeedback]

// Shared by the visible steps and the HowTo structured data.
const pdfSteps = [t.pdf.upload, t.pdf.detect, t.pdf.publish]

// The ids are the column keys in t.compare.
const brands = [
  { id: 'formester', name: 'Formester', logo: 'formester.png' },
  { id: 'jotform', name: 'Jotform', logo: 'jotform.png', path: '/jotform-alternative/' },
  { id: 'fillout', name: 'Fillout', logo: 'fillout.png', path: '/fillout-alternative/' },
  { id: 'googleForms', name: 'Google Forms', logo: 'google-forms.png' },
]
const compareRows = [t.compare.responses, t.compare.forms, t.compare.paidPlan, t.compare.paidFeatures]

const teams = [
  { icon: IconMegaphone, path: '/templates/categories/lead-generation/', ...t.teams.marketing },
  { icon: IconUsers, path: '/templates/categories/job-application-forms/', ...t.teams.hr },
  { icon: IconGraduationCap, path: '/templates/categories/quizzes/', ...t.teams.teachers },
  { icon: IconNodesJoin, path: '/templates/categories/training-forms/', ...t.teams.trainers },
  { icon: IconPeoplePair, path: '/templates/categories/feedback-forms/', ...t.teams.founders },
  { icon: IconSearchPlus, path: '/templates/categories/analysis-and-assessment/', ...t.teams.researchers },
  { icon: IconCalendarList, path: '/templates/categories/registration-forms/', ...t.teams.events },
  { icon: IconHeart, path: '/templates/categories/donation-forms/', ...t.teams.nonprofits },
]

const developerCards = [
  {
    icon: IconNodesConnect,
    url: 'https://docs.formester.com/formester-mcp-server.html',
    ...t.developers.mcp,
  },
  {
    icon: IconCode,
    badgeClass: 'fmstr-cmp-afg-api-mcp__badge--alt',
    url: 'https://docs.formester.com/formester-api.html',
    ...t.developers.api,
  },
]

const features = [
  { icon: IconListChecks, path: '/ai-quiz-maker/', ...t.features.quiz },
  { icon: IconGitBranch, path: '/build-conditional-logic-forms-with-ai/', ...t.features.logic },
  { icon: Languages, path: '/ai-powered-multilingual-forms/', ...t.features.translation },
  { icon: IconFileCheck, path: '/test-creator/', ...t.features.test },
  { icon: IconChartAxis, path: '/ai-survey-generator/', ...t.features.survey },
  { icon: IconChartPie, path: '/poll-maker/', ...t.features.poll },
]

const testimonials = [
  { id: 1, name: 'Shawn', ...t.testimonials.shawn },
  { id: 2, name: 'Natasha', ...t.testimonials.natasha },
  { id: 3, name: 'Heléne Jordaan', ...t.testimonials.helene },
]

// Goes back up to the generator in the hero.
const cta = {
  title: heading(t.cta.title),
  description: t.cta.description,
  buttons: [{ link: '#ai-form-builder', text: t.cta.button }],
}

const moreTools = [
  { icon: IconBrain, path: '/ai-quiz-maker/', ...t.moreTools.quiz },
  { icon: IconChartColumns, path: '/ai-survey-generator/', ...t.moreTools.survey },
  { icon: IconGlobeGrid, path: '/ai-powered-multilingual-forms/', ...t.moreTools.multilingual },
  { icon: IconZap, path: '/features/workflows/', ...t.moreTools.workflows },
]

const { url } = usePageHead(t.meta)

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
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: t.meta.title,
      headline: t.hero.title.replaceAll('**', ''),
      description: t.meta.description,
      inLanguage: LOCALES[locale.value].lang,
      isPartOf: { '@id': 'https://formester.com/#organization' },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
      },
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
        price: plan.price.replace('$', ''),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      })),
      aggregateRating: { '@type': 'AggregateRating', ratingCount: '450', ratingValue: '4.7' },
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
    {
      '@type': 'HowTo',
      '@id': `${url}#howto-pdf`,
      name: t.meta.howTo,
      step: pdfSteps.map(({ name, text }, i) => ({ '@type': 'HowToStep', position: i + 1, name, text })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-form-generator.css"></style>
