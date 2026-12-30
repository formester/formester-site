<template>
  <div class="rs-page">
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

// Drawings of the same form on three screens. Every size inside is in em, so each
// screen's font size scales its fields, text, and button together.
const field = (label, value) => `<div class='rs-field'><span>${label}</span><b>${value}</b></div>`
const names = field('First name', 'Maya') + field('Last name', 'Torres')
const button = (text) => `<div class='rs-button'>${text}</div>`
const screen = (type, html) =>
  `<div class='rs-screen rs-screen--${type}'>${type === 'desktop' ? "<div class='rs-bar'><i></i><i></i><i></i></div>" : ''}<div class='rs-form'>${html}</div></div>`
const signUpForm = `<p class='rs-title'>Workshop sign-up</p>
  <div class='rs-pair'>${names}</div>
  <div class='rs-pair'>${field('Email', 'maya@hale.co')}${field('Session', 'Morning')}</div>
  ${button('Sign up')}`
const visitForm = `<p class='rs-title'>Book a visit</p>
  <div class='rs-pair'>${names}</div>
  <div class='rs-pair'>${field('Phone', '555 0142')}${field('Day', 'Friday')}</div>
  ${button('Book')}`

const heroMockupHtml = `<div class='rs-devices' role='img' aria-label='The same sign-up form on a computer, a tablet, and a phone. The fields, text, and button get smaller with the screen, and the fields stack on the phone.'>
  ${screen('desktop', signUpForm)}${screen('tablet', signUpForm)}${screen('phone', signUpForm)}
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
    mediaHtml: `<div class='rs-panel'>
      <div class='rs-item'><p>Computer</p>${screen('desktop', visitForm)}</div>
      <div class='rs-item'><p>Phone</p>${screen('phone', visitForm)}</div>
    </div>`,
  },
  {
    title: 'Check desktop, tablet, and mobile before you publish',
    body: 'Open the preview and switch between the three sizes. You see your real form with your questions, colors, and logo, and you can fill it in to test it.',
    bullets: [
      { text: 'Find a long question or a wide image before your visitors do.' },
      { text: 'Go back, change it, and preview again.' },
    ],
    mediaHtml: `<div class='rs-panel rs-panel--column'>
      <div class='rs-tabs'><span>Desktop</span><span>Tablet</span><span class='is-on'>Mobile</span></div>
      ${screen('phone', signUpForm)}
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
    mediaHtml: `<div class='rs-panel'>${screen(
      'phone',
      `<p class='rs-title'>Delivery check</p>${field('Parcel number', 'BL 2047')}
      <div class='rs-field'><span>Photo of the parcel</span><b class='is-on'>parcel-front.jpg</b></div>
      <div class='rs-field'><span>Signature</span><div class='rs-sign'>Maya Torres</div></div>
      ${button('Submit')}`,
    )}</div>`,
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
    mediaHtml: `<div class='rs-panel'><div class='rs-screen rs-screen--desktop rs-site'>
      <div class='rs-bar'><i></i><i></i><i></i></div>
      <div class='rs-article' aria-hidden='true'><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class='rs-form'><p class='rs-title'>Ask us anything</p>${field('Name', 'Leo Park')}${field('Email', 'leo@park.co')}${button('Send')}</div>
    </div></div>`,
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

<style scoped>
.rs-page :deep(.rs-screen) {
  box-sizing: border-box;
  overflow: hidden;
  background: var(--bg-primary);
  box-shadow: var(--shadow-lg);
  text-align: left;
  color: var(--fg-1);
}
.rs-page :deep(.rs-screen--desktop) {
  font-size: 15px;
  border: 1px solid var(--border-violet);
  border-radius: 14px;
}
.rs-page :deep(.rs-screen--tablet) {
  font-size: 11px;
  border: 7px solid var(--fg-1);
  border-radius: 18px;
}
.rs-page :deep(.rs-screen--phone) {
  position: relative;
  aspect-ratio: 9 / 18.5;
  font-size: 9.5px;
  border: 0.4em solid var(--fg-1);
  border-radius: 2.4em;
}
/* Camera notch and home bar. */
.rs-page :deep(.rs-screen--phone)::before,
.rs-page :deep(.rs-screen--phone)::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  border-radius: var(--r-full);
  background: var(--fg-1);
}
.rs-page :deep(.rs-screen--phone)::before {
  top: 0.7em;
  width: 4.4em;
  height: 1.2em;
}
.rs-page :deep(.rs-screen--phone)::after {
  bottom: 0.6em;
  width: 5.4em;
  height: 0.35em;
}
.rs-page :deep(.rs-bar) {
  display: flex;
  gap: 6px;
  padding: 10px 14px;
  background: var(--bg-grey-50);
  border-bottom: 1px solid var(--gray-200);
}
.rs-page :deep(.rs-bar i) {
  width: 9px;
  height: 9px;
  border-radius: var(--r-full);
  background: var(--border-violet);
}
.rs-page :deep(.rs-form) {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1.1em;
  padding: 1.7em;
}
.rs-page :deep(.rs-form p) {
  margin: 0;
}
.rs-page :deep(.rs-title) {
  font-size: 1.35em;
  font-weight: var(--fw-bold);
  line-height: 1.25;
}
.rs-page :deep(.rs-pair) {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1em;
}
.rs-page :deep(.rs-field) {
  min-width: 0;
}
.rs-page :deep(.rs-field > span) {
  display: block;
  margin-bottom: 0.4em;
  font-size: 0.93em;
  font-weight: var(--fw-medium);
  line-height: 1.4;
  color: var(--fg-2);
}
.rs-page :deep(.rs-field b),
.rs-page :deep(.rs-sign) {
  display: block;
  overflow: hidden;
  padding: 0.65em 0.8em;
  border: 1px solid var(--gray-300);
  border-radius: 0.5em;
  font-weight: var(--fw-medium);
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rs-page :deep(.rs-field b.is-on) {
  border-color: var(--violet-500);
  background: var(--bg-violet-50);
  color: var(--violet-600);
}
.rs-page :deep(.rs-sign) {
  font-family: 'Snell Roundhand', 'Segoe Script', cursive;
  font-size: 1.7em;
  color: var(--violet-600);
}
.rs-page :deep(.rs-button) {
  align-self: flex-start;
  padding: 0.65em 1.6em;
  border-radius: 0.5em;
  background: var(--violet-500);
  color: #fff;
  font-weight: var(--fw-semibold);
  line-height: 1.4;
}

/* On a phone the fields stack and the button sits in the middle, like the real form. */
.rs-page :deep(.rs-screen--phone .rs-form) {
  gap: 1.05em;
  padding: 3.2em 1.3em 1.8em;
}
.rs-page :deep(.rs-screen--phone .rs-pair) {
  grid-template-columns: 1fr;
  gap: 1.05em;
}
.rs-page :deep(.rs-screen--phone .rs-button) {
  align-self: center;
}

/* Hero: the tablet and phone stand in front of the computer, clear of its button. */
.rs-page :deep(.rs-devices) {
  position: relative;
  padding: 0 50px 160px 0;
}
.rs-page :deep(.rs-devices .rs-screen--tablet) {
  position: absolute;
  right: 174px;
  bottom: 0;
  width: 256px;
}
.rs-page :deep(.rs-devices .rs-screen--phone) {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 160px;
}

.rs-page :deep(.rs-panel) {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 20px;
  padding: var(--space-8) var(--space-6);
  border-radius: var(--r-2xl);
  background: var(--bg-violet-50);
}
.rs-page :deep(.rs-panel--column) {
  flex-direction: column;
  align-items: center;
}
.rs-page :deep(.rs-item > p) {
  margin: 0 0 10px;
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  text-align: center;
  color: var(--violet-600);
}
.rs-page :deep(.rs-item .rs-screen--desktop) {
  width: 310px;
  font-size: 13px;
}
.rs-page :deep(.rs-item .rs-screen--phone) {
  width: 156px;
}
.rs-page :deep(.rs-panel > .rs-screen--phone) {
  width: 216px;
  font-size: 13px;
}
.rs-page :deep(.rs-tabs) {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: var(--r-full);
  background: var(--bg-primary);
}
.rs-page :deep(.rs-tabs span) {
  padding: 7px 16px;
  border-radius: var(--r-full);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
}
.rs-page :deep(.rs-tabs .is-on) {
  background: var(--violet-500);
  color: #fff;
}
.rs-page :deep(.rs-site) {
  display: grid;
  grid-template-columns: 1fr 190px;
  width: 100%;
  font-size: 12px;
}
.rs-page :deep(.rs-site .rs-bar) {
  grid-column: 1 / -1;
}
.rs-page :deep(.rs-site .rs-form) {
  margin: 18px 18px 18px 0;
  padding: 1.3em;
  border: 1px solid var(--border-violet);
  border-radius: 10px;
}
.rs-page :deep(.rs-article) {
  display: grid;
  align-content: start;
  gap: 12px;
  padding: 22px 20px;
}
.rs-page :deep(.rs-article i) {
  height: 9px;
  border-radius: var(--r-full);
  background: var(--gray-200);
}
.rs-page :deep(.rs-article i:first-child) {
  width: 70%;
  height: 20px;
}
.rs-page :deep(.rs-article i:last-child) {
  width: 55%;
}

@media (max-width: 600px) {
  .rs-page :deep(.rs-screen--desktop) {
    font-size: 11.5px;
  }
  .rs-page :deep(.rs-devices) {
    padding: 0 0 160px;
  }
  .rs-page :deep(.rs-devices .rs-screen--tablet) {
    display: none;
  }
  .rs-page :deep(.rs-panel) {
    gap: 12px;
    padding: var(--space-6) var(--space-3);
  }
  .rs-page :deep(.rs-item .rs-screen--desktop) {
    width: 190px;
    font-size: 10px;
  }
  .rs-page :deep(.rs-item .rs-screen--phone) {
    width: 120px;
    font-size: 7.2px;
  }
  .rs-page :deep(.rs-site) {
    grid-template-columns: 1fr 160px;
    font-size: 10.5px;
  }
}
</style>
