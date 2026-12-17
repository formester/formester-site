<template>
  <div>
    <AiHero
      :title="heading(t.hero.title, { color: '#000000' })"
      :description="t.hero.description"
      type="Form"
      :buttonText="t.hero.button"
      :placeholder="t.hero.placeholder"
      :suggestionsTitle="t.hero.suggestionsTitle"
      :templatesUrl="lp('/templates/categories/survey-forms/')"
      :templatesText="t.hero.templatesLink"
      :suggestions="suggestions"
      :footerItems="t.hero.footer.map((text) => ({ text }))"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="heading(t.trustBadges.title)" class="page-component-item" />

    <FeatureShowcase
      :description="t.steps.description"
      steps
      :title="heading(t.steps.title)"
      :itemList="steps"
      class="page-component-item"
    />

    <ThreeColBenefits
      :description="t.free.description"
      :title="heading(t.free.title)"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-types" aria-labelledby="fmstr-cmp-question-types-heading">
            <div class="fmstr-cmp-question-types__inner">
              <header class="fmstr-cmp-question-types__header">
                <span class="fmstr-cmp-question-types__eyebrow">{{ t.questionTypes.eyebrow }}</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  {{ t.questionTypes.title }}
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  <TextWithLinks :text="t.questionTypes.description" />
                </p>
              </header>

              <div class="fmstr-cmp-question-types__grid">
                <article v-for="type in questionTypes" :key="type.title" class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon"
                    :class="`fmstr-cmp-question-types__icon--${type.color}`"
                    aria-hidden="true"
                  >
                    <component :is="type.icon" :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">{{ type.title }}</h3>
                  <p class="fmstr-cmp-question-types__desc">{{ type.description }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <ThreeColBenefits
      :description="t.design.description"
      :title="heading(t.design.title)"
      :itemList="designItems"
      class="page-component-item"
    />

    <ThreeColBenefits
      :description="t.answers.description"
      :title="heading(t.answers.title)"
      :itemList="answersItems"
      class="page-component-item"
    />

    <TemplateSection
      :description="t.templates.description"
      :title="heading(t.templates.title)"
      :button="{ link: lp('/templates/categories/survey-forms/'), text: t.templates.button }"
      :specificTemplate="templates"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-who-builds-questionnaires"
            aria-labelledby="fmstr-cmp-who-builds-questionnaires-heading"
          >
            <div class="fmstr-cmp-who-builds-questionnaires__inner">
              <header class="fmstr-cmp-who-builds-questionnaires__header">
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">{{ t.teams.eyebrow }}</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  {{ t.teams.title }}
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">{{ t.teams.description }}</p>
              </header>

              <div class="fmstr-cmp-who-builds-questionnaires__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc"><TextWithLinks :text="team.description" /></p>
                  <a class="fmstr-cmp-who-builds-questionnaires__cta" :href="lp(team.path)">
                    {{ team.button }}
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
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">{{ t.privacy.eyebrow }}</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">{{ t.privacy.title }}</h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p v-for="paragraph in t.privacy.paragraphs" :key="paragraph">
                      <TextWithLinks :text="paragraph" />
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">{{ t.privacy.quoteLabel }}</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">{{ t.privacy.quote }}</blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">{{ t.privacy.quoteSource }}</p>
                  <div class="fmstr-cmp-qm-privacy__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">{{ t.compare.eyebrow }}</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  {{ t.compare.title }}
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  <TextWithLinks :text="t.compare.description" />
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">{{ t.compare.questionnaire }}</th>
                      <th>{{ t.compare.survey }}</th>
                      <th>{{ t.compare.form }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in [t.compare.whatItIs, t.compare.usedFor]" :key="row.label">
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">{{ row.label }}</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">{{ row.questionnaire }}</td>
                      <td>{{ row.survey }}</td>
                      <td>{{ row.form }}</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">
                        {{ t.compare.startHere.label }}
                      </th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a :href="lp('/templates/categories/survey-forms/')">{{ t.compare.startHere.questionnaire }}</a>
                      </td>
                      <td>
                        <a :href="lp('/ai-survey-generator/')">{{ t.compare.startHere.survey }}</a>
                      </td>
                      <td>
                        <a :href="lp('/ai-form-generator/#ai-form-builder')">{{ t.compare.startHere.form }}</a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">{{ t.compare.example }}</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="t.faq.title" :faqList="t.faq.items" class="page-component-item" />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TextWithLinks from '@/components/UI/TextWithLinks.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBeaker from '@/components/icons/IconBeaker.vue'
import IconCalendarBlank from '@/components/icons/IconCalendarBlank.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconListDots from '@/components/icons/IconListDots.vue'
import IconMessageSquare from '@/components/icons/IconMessageSquare.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconSquareCheck from '@/components/icons/IconSquareCheck.vue'
import IconTarget from '@/components/icons/IconTarget.vue'
import IconUsersDuo from '@/components/icons/IconUsersDuo.vue'
import * as plans from '@/constants/plan'
import { LOCALES, SITE_URL } from '~/i18n/routes.js'

// One layout for every language. The text is in i18n/pages/questionnaire-maker/,
// one file per language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/questionnaire-maker/*.js', { import: 'default' }))
const lp = useLocalePath()
const locale = useLocale()

const heading = (text, options) => [{ text, highlight: false, ...options }]

const suggestions = [
  { icon: 'graduation-cap', ...t.hero.suggestions.students },
  { icon: 'stethoscope', ...t.hero.suggestions.patients },
  { icon: 'flask-conical', ...t.hero.suggestions.research },
  { icon: 'users', ...t.hero.suggestions.employees },
  { icon: 'shopping-bag', ...t.hero.suggestions.market },
  { icon: 'smile', ...t.hero.suggestions.customers },
]

const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const screenshot = (file, imageAlt) => ({ imageUrl: S3 + file, imageAlt, width: 682, height: 521 })
// Decorative, so the alt text falls back to the card's title.
const icon = (file) => ({ imageUrl: S3 + file, imageAlt: '' })

const steps = [
  { id: 1, ...t.steps.start, cardImage: screenshot('Component_934_f8fc4b4797.png', t.steps.start.imageAlt) },
  {
    id: 2,
    ...t.steps.edit,
    cardImage: screenshot('a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg', t.steps.edit.imageAlt),
  },
  { id: 3, ...t.steps.preview, cardImage: screenshot('Component_942_1cfab7e277.png', t.steps.preview.imageAlt) },
  { id: 4, ...t.steps.share, cardImage: screenshot('Component_931_6d1d4e253f.png', t.steps.share.imageAlt) },
]

const freeItems = [
  { id: 1, icon: 'infinity', ...t.free.unlimited },
  { id: 2, icon: 'scan-text', ...t.free.ai },
  { id: 3, icon: 'list-checks', ...t.free.questionTypes },
  { id: 4, icon: 'share-2', ...t.free.sharing },
  { id: 5, icon: 'blocks', title_url: lp('/integrations/'), ...t.free.integrations },
  { id: 6, icon: 'crown', ...t.free.paid },
]

const questionTypes = [
  { icon: IconChartColumns, color: 'blue', ...t.questionTypes.rating },
  { icon: IconSquareCheck, color: 'green', ...t.questionTypes.choice },
  { icon: IconPen, color: 'orange', ...t.questionTypes.text },
  { icon: IconListDots, color: 'violet', ...t.questionTypes.ranking },
]

const designItems = [
  { id: 1, ...t.design.logic, cardImage: icon('flexible_289850105c.svg') },
  { id: 2, ...t.design.brand, cardImage: icon('legal_document_signatures_3d7c2e2658.svg') },
  { id: 3, ...t.design.share, cardImage: icon('connected_cefd076a47.svg') },
]

const answersItems = [
  { id: 1, ...t.answers.charts, cardImage: icon('robust_analytics_cd40e12719.svg') },
  { id: 2, ...t.answers.download, cardImage: icon('integrations_f083da9aaf.svg') },
  { id: 3, ...t.answers.act, cardImage: icon('payment_processing_3f1b353410.svg') },
]

const templates = [
  { text: 'market-research-survey-701' },
  { text: 'likert-scale-survey-27591' },
  { text: 'medical-questionnaire-25366' },
]

const teams = [
  { icon: IconBeaker, path: '/templates/market-research-survey-701/', ...t.teams.research },
  { icon: IconUsersDuo, path: '/templates/employee-engagement-survey-template-17645/', ...t.teams.hr },
  { icon: IconMessageSquare, path: '/templates/customer-satisfaction-survey-696/', ...t.teams.customerSuccess },
  { icon: IconTarget, path: '/templates/categories/lead-generation/', ...t.teams.marketing },
  { icon: IconCalendarBlank, path: '/templates/event-feedback-survey-698/', ...t.teams.events },
  { icon: IconMortarboard, path: '/templates/categories/analysis-and-assessment/', ...t.teams.academic },
]

// Job titles stay as each person wrote them.
const testimonials = [
  { id: 2, name: 'Jilson', position: 'Organiser', comment: t.testimonials.jilson },
  { id: 4, name: 'Costanza Casullo', position: 'Volunteer', comment: t.testimonials.costanza },
  { id: 68, name: 'Deepika K', position: 'Business Development Executive', comment: t.testimonials.deepika },
  { id: 39, name: 'Alex', position: 'Customer Success Manager', comment: t.testimonials.alex },
  { id: 37, name: 'Chris', position: 'Operations Lead', comment: t.testimonials.chris },
  { id: 1, name: 'Dr. Michele Ross', position: 'Founder', comment: t.testimonials.michele },
]

// Without a link the button opens the sign-up page in the page's language.
const cta = { title: heading(t.cta.title), description: t.cta.description, buttons: [{ text: t.cta.button }] }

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
      headline: t.hero.title,
      description: t.meta.description,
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
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/questionnaire-maker.css"></style>
