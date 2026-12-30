<template>
  <div class="fm-page">
    <HeroV2
      :title="heroTitle"
      description="Make one form and it fits phones, tablets, and computers. Fields that sit side by side on a computer stack on a phone, and you can check each size before you publish. You don’t write any CSS."
      :mockupHtml="heroMockupHtml"
      layout="split"
      :badge="{ text: 'Responsive forms' }"
      :buttons="heroButtons"
      trustText="Free plan. No credit card needed."
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams worldwide`" showTrustBadges class="page-component-item" />

    <AlternatingRows
      eyebrow="How it works"
      :title="plain('What makes a form mobile friendly')"
      description="People leave a form when they have to zoom in or scroll sideways to finish it. Here is what Formester does so they don’t have to."
      :rows="rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Tips"
      :title="plain('Mobile form design tips')"
      description="Typing is slow on a small screen, so keep it to a minimum."
      columns="4"
      background="var(--bg-grey-50)"
      :cards="tips"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Get started"
      heading="How to make a responsive form"
      description="Every form you make here is responsive from the start, so there is no setting to turn on."
      background="var(--bg-primary)"
      :steps="steps"
      :buttons="[{ id: 1, text: 'Browse form templates', link: '/templates/', type: 'Secondary' }]"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="plain('What people say about Formester')"
      :testimonials="testimonials"
      background="var(--bg-grey-50)"
      class="page-component-item"
    />

    <FaqSection centered :title="plain('Responsive form FAQs')" :faqList="faqList" class="page-component-item" />

    <CtaDark
      heading="Make a form that fits every screen"
      description="Start from a template or a prompt, check it on phone size, and share the link."
      :buttons="[{ id: 1, text: 'Create a free form', link: SIGN_UP, type: 'Primary' }]"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { platformTestimonials } from '@/constants/platform-testimonials'
import { TEAM_COUNT } from '@/constants/userCount'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/responsive-form-builder/'
const SIGN_UP = 'https://app.formester.com/users/sign_up'
const META_TITLE = 'Responsive Form Builder: Mobile Friendly Forms | Formester'
const META_DESCRIPTION =
  'Make responsive forms that fit phones, tablets, and computers without CSS. Preview each screen size, take photos and signatures, and start for free.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ id: 1, text, highlight: false }]

const heroTitle = [
  { id: 1, text: 'Responsive form builder ', highlight: false },
  { id: 2, text: 'for every screen', highlight: true },
]
const heroButtons = [
  { id: 1, text: 'Create a free form', link: SIGN_UP, type: 'Primary', showArrow: true },
  { id: 2, text: 'See form templates', link: '/templates/', type: 'Secondary' },
]

const field = (label, value) => `<div class='fm-field'><span>${label}</span><b>${value}</b></div>`
const names = field('First name', 'Maya') + field('Last name', 'Torres')
const registration = `<p class='fm-title'>Workshop sign-up</p>
  <div class='fm-pair'>${names}</div>${field('Email', 'maya@brightlane.co')}
  <div class='fm-field'><span>Session</span><div class='fm-pair'><b class='is-on'>Morning</b><b>Afternoon</b></div></div>
  <div class='fm-button'>Sign up</div>`

const heroMockupHtml = `<div class='fm-devices' role='img' aria-label='The same sign-up form on a computer, with first and last name side by side, and on a phone, with the fields stacked'>
  <div class='fm-form fm-form--desktop'>${registration}</div>
  <div class='fm-form fm-form--phone'>${registration}</div>
</div>`

const rows = [
  {
    title: 'Side-by-side fields stack on small screens',
    body: 'On a computer, first name and last name can share a line. On a phone, the same two fields go one under the other, each as wide as the screen.',
    bullets: [
      { text: 'You set up the columns once, for the computer version.' },
      { text: 'Name, address, and column fields stack by themselves.' },
      { text: 'Nobody has to scroll sideways to reach a field.' },
    ],
    mediaHtml: `<div class='fm-panel fm-split'>
      <div class='fm-form'><p class='fm-size'>Computer</p><div class='fm-pair'>${names}</div></div>
      <div class='fm-form fm-form--phone'><p class='fm-size'>Phone</p>${names}</div>
    </div>`,
  },
  {
    title: 'Check desktop, tablet, and mobile before you publish',
    body: 'Open the preview and switch between the three sizes. You see your real form with your questions, colors, and logo, and you can fill it in to test it.',
    bullets: [
      { text: 'Find a long question or a wide image before your visitors do.' },
      { text: 'Go back, change it, and preview again.' },
    ],
    mediaHtml: `<div class='fm-panel'>
      <div class='fm-tabs'><span>Desktop</span><span>Tablet</span><span class='is-on'>Mobile</span></div>
      <div class='fm-form fm-form--phone'><p class='fm-title'>Workshop sign-up</p>${names}${field('Email', 'maya@brightlane.co')}<div class='fm-button'>Sign up</div></div>
    </div>`,
  },
  {
    title: 'Take photos and signatures on the phone itself',
    body: 'A phone has a camera and a touch screen, so let people use them. The file upload field can open the camera, and the signature field lets people sign with a finger.',
    bullets: [
      { text: 'Photos of damage, receipts, or ID go straight into the form.' },
      { text: 'Signed forms need no printer or scanner.' },
    ],
    link: '/features/file-upload-forms/',
    linkText: 'See file upload forms',
    mediaHtml: `<div class='fm-panel'><div class='fm-form fm-form--phone'>
      <p class='fm-title'>Delivery check</p>
      <div class='fm-field'><span>Photo of the parcel</span><b class='is-on'>parcel-front.jpg</b></div>
      <div class='fm-field'><span>Signature</span><div class='fm-sign'>Maya Torres</div></div>
      <div class='fm-button'>Submit</div>
    </div></div>`,
  },
  {
    title: 'Fits the space on your website',
    body: 'When you embed a form, it uses the width of the space you put it in. In a narrow sidebar the columns stack, even on a big monitor.',
    bullets: [
      { text: 'Embed it in a page, a popup, or a slider.' },
      { text: 'Works with WordPress, Wix, Shopify, and any site that takes HTML.' },
    ],
    link: '/features/embed-forms/',
    linkText: 'See how to embed a form',
    mediaHtml: `<div class='fm-panel fm-site'>
      <div class='fm-article' aria-hidden='true'><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class='fm-form'><p class='fm-title'>Ask us anything</p>${field('Name', 'Leo Park')}${field('Email', 'leo@parkdesign.co')}<div class='fm-button'>Send</div></div>
    </div>`,
  },
]

const tips = [
  {
    title: 'Let people tap',
    body: 'Use choices, a rating, or a date picker where you can. Tapping is quicker than typing on a phone.',
  },
  {
    title: 'Ask for less',
    body: 'Remove any question you won’t use. If you only email people, you don’t need a phone number.',
  },
  {
    title: 'Hide what doesn’t apply',
    body: 'Show a question only when an earlier answer makes it useful, so the form stays short.',
    link: '/features/conditional-logic/',
    linkText: 'See conditional logic',
  },
  {
    title: 'Plan for no signal',
    body: 'If your team fills in forms on site, use offline forms. Answers are sent when the phone is back online.',
    link: '/features/offline-forms/',
    linkText: 'See offline forms',
  },
]

const steps = [
  {
    id: 1,
    title: 'Create your form',
    description: 'Start with a free template, describe the form to AI, or drag fields onto a blank page.',
  },
  {
    id: 2,
    title: 'Preview it on each screen',
    description: 'Open the preview, choose Mobile, and fill in the form once yourself. Then check Tablet and Desktop.',
  },
  {
    id: 3,
    title: 'Share or embed it',
    description: 'Publish the form, then send the link, print the QR code, or add the form to your website.',
  },
]

// Reviews about how forms look and how easy they are to make.
const testimonials = platformTestimonials
  .filter(({ strapiId }) => [2, 3, 17, 25, 30].includes(strapiId))
  .map((review) => ({
    id: review.strapiId,
    name: review.authorName,
    position: `${review.platform} review`,
    comment: review.text.trim(),
  }))

const faqList = [
  {
    id: 1,
    header: 'What is a responsive form?',
    body: 'A responsive form changes its layout to fit the screen it is opened on. On a computer, two fields can sit side by side. On a phone, the same fields stack, so people can read and fill in the form without zooming in.',
  },
  {
    id: 2,
    header: 'How do I make my form mobile friendly?',
    body: 'In Formester you don’t need to do anything to the layout, because every form adjusts to the screen. Keep the form short, use choices instead of typing where you can, and check it with the Mobile preview before you publish.',
  },
  {
    id: 3,
    header: 'Do I need CSS to make a form responsive?',
    body: 'No. The form does it for you. You can still change colors, fonts, and spacing in the builder.',
  },
  {
    id: 4,
    header: 'Can people upload photos from their phone?',
    body: 'Yes. Add a file upload field and people can choose a photo from their phone. You can also set the field to open the camera, so they take a new one.',
  },
  {
    id: 5,
    header: 'Do people need an app to fill in my form?',
    body: 'No. The form opens in the phone’s web browser from a link, a QR code, or your website.',
  },
  {
    id: 6,
    header: 'Which form builder is best for phones?',
    body: 'It depends on whether people fill in the form on a phone, or you want to build it on one. Our guide compares both kinds.',
    linkText: 'Read about the best mobile form builders.',
    linkUrl: '/blog/best-mobile-form-builders/',
  },
  {
    id: 7,
    header: 'Is the responsive form builder free?',
    body: 'Yes. You can make as many forms as you want and collect unlimited responses on the free plan.',
  },
]

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Responsive Form Builder', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: [faq.body, faq.linkText].filter(Boolean).join(' ') },
    })),
  },
])
</script>

<style scoped src="@/assets/css/pages/form-mockups.css"></style>
