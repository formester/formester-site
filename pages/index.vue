<template>
  <div>
    <HeroV2
      fullHeight
      :description="t.hero.description"
      :trustText="t.hero.trustText"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :title="heading(t.hero.title)"
      :buttons="signupButtons"
      class="page-component-item"
    />

    <FeatureShowcase class="page-component-item" />

    <TrustSeals
      :label="t.trustSeals.label"
      :heading="t.trustSeals.title"
      :description="t.trustSeals.description"
      showTrustBadges
      compact
      style="background-color: #fbfcfe"
      class="page-component-item"
    />

    <AiFormBuilderMotionSection class="page-component-item" />

    <CardCarousel
      :badge="t.teams.badge"
      :heading="t.teams.title"
      :description="t.teams.description"
      :usecases="teams"
      class="page-component-item"
    />

    <IntegrationsShowcase :title="t.integrations.title" class="page-component-item" />

    <TestimonialsV2
      :heading="heading(t.testimonials.title)"
      :testimonials="testimonials"
      :note="t.testimonials.note"
      class="page-component-item"
    />

    <FaqSection :faqList="t.faq.items" class="page-component-item" />

    <CtaDark
      :badge="t.cta.badge"
      :heading="t.cta.title"
      :description="t.cta.description"
      :trustText="t.cta.trustText"
      :buttons="signupButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardCarousel from '@/components/v2/CardCarousel.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/v2/FeatureShowcase.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import AiFormBuilderMotionSection from '@/components/v2/AiFormBuilderMotionSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { heading } from '~/i18n/pageText.js'
import { SITE_URL } from '~/i18n/routes.js'

// One layout for every language. The text is in i18n/pages/home/, one file per
// language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/home/*.js', { import: 'default' }))
const lp = useLocalePath()
const m = useMessages()

const signupButtons = [{ id: 1, link: m.value.links.signup, text: t.signupButton, type: 'Primary', showArrow: true }]

const teams = [
  {
    id: 13,
    ...t.teams.hr,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#CA8A04"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF9C3',
  },
  {
    id: 15,
    ...t.teams.marketing,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#D97706"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
  {
    id: 18,
    ...t.teams.education,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#16A34A"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#DCFCE7',
  },
  {
    id: 14,
    ...t.teams.it,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#7C3AED"><rect x="2" y="3" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="2" y="11" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="5.5" r="1" fill="currentColor"/><circle cx="6" cy="13.5" r="1" fill="currentColor"/></svg>',
    iconBg: '#EDE9FE',
  },
  {
    id: 16,
    ...t.teams.healthcare,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#0D9488"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#CCFBF1',
  },
  {
    id: 17,
    ...t.teams.realEstate,
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#B45309"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
]

// Job titles stay as each person wrote them.
const testimonials = [
  { id: 5, name: 'Deanna Bugalski', position: 'Founder/CEO', comment: t.testimonials.deanna },
  { id: 4, name: 'Costanza Casullo', position: 'Volunteer', comment: t.testimonials.costanza },
  { id: 6, name: 'Thibaud Martinez', position: 'Organiser', comment: t.testimonials.thibaud },
  { id: 1, name: 'Dr. Michele Ross', position: 'Founder', comment: t.testimonials.michele },
  { id: 2, name: 'Jilson', position: 'Organiser', comment: t.testimonials.jilson },
  { id: 34, name: 'Bency', position: 'Product Manager', comment: t.testimonials.bency },
  { id: 38, name: 'Bob', position: 'Senior Web Developer', comment: t.testimonials.bob },
  { id: 39, name: 'Alex', position: 'Customer Success Manager', comment: t.testimonials.alex },
  { id: 37, name: 'Chris', position: 'Operations Lead', comment: t.testimonials.chris },
  { id: 35, name: 'Roger', position: 'Marketing Specialist', comment: t.testimonials.roger },
  { id: 36, name: 'Ye Qi Lai', position: 'UX Designer', comment: t.testimonials.yeQi },
]

const { url } = usePageHead(t.meta)

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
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
          addressCountry: 'USA',
        },
      ],
    },
    {
      '@type': 'WebSite',
      url: 'https://formester.com/',
      name: 'Formester',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://formester.com/?s={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'SoftwareApplication',
      url,
      name: 'Formester',
      image: 'https://formester.com/logo.svg',
      description: t.meta.appDescription,
      offers: {
        '@type': 'Offer',
        url: SITE_URL + lp('/pricing/'),
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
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
      mainEntity: t.faq.items.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
    {
      '@type': 'ContactPage',
      url: 'https://formester.com/contact',
      name: t.meta.contactTitle,
      description: t.meta.contactDescription,
    },
  ],
})
</script>

<style scoped>
.page-component-item:nth-child(odd):not(:first-child):not(.cta-dark) {
  background-color: var(--gray-100);
}

.page-component-item:nth-child(even):not(.cta-dark) {
  background-color: var(--white);
}
</style>
