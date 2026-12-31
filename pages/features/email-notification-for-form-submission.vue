<template>
  <div class="fm-page">
    <HeroV2
      :title="heroTitle"
      description="Make an email form, and Formester sends you the answers each time someone submits it. Start from a template, or connect the HTML form already on your website. You don’t need a mail server."
      :mockupHtml="heroMockupHtml"
      layout="split"
      :badge="{ text: 'Email notifications' }"
      :buttons="heroButtons"
      trustText="Free plan. No credit card needed."
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams worldwide`" showTrustBadges class="page-component-item" />

    <AlternatingRows
      eyebrow="What you can do"
      :title="plain('Email form submissions to the right people')"
      description="Each form has its own list of email addresses, so you decide who hears about what."
      :rows="rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Templates"
      :title="plain('Pick an email form to start with')"
      description="Each one is ready to use. Change the questions, then share the link or embed the form on your website."
      columns="3"
      :cards="emailForms"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Set it up"
      heading="How to send a form to your email"
      description="It takes a few minutes, and you only do it once for each form."
      background="var(--bg-grey-50)"
      :steps="steps"
      :buttons="[{ id: 1, text: 'Browse form templates', link: '/templates/', type: 'Secondary' }]"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Two kinds of email"
      :title="plain('Email notification or autoresponder?')"
      description="A form can send both at the same time."
      colUs="Email notification"
      colThem="Autoresponder"
      :rows="compareRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="More options"
      :title="plain('Do more with your form emails')"
      columns="3"
      background="var(--bg-grey-50)"
      :cards="cards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="plain('What people say about Formester')"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="plain('Form to email FAQs')" :faqList="faqList" class="page-component-item" />

    <CtaDark
      heading="Get your next submission by email"
      description="Make a form, add your email address, and send yourself a test."
      :buttons="[{ id: 1, text: 'Create a free form', link: SIGN_UP, type: 'Primary' }]"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/features/email-notification-for-form-submission/'
const SIGN_UP = 'https://app.formester.com/users/sign_up'
const META_TITLE = 'Form to Email: Make a Free Email Form Online | Formester'
const META_DESCRIPTION =
  'Make an email form that sends every submission to your inbox. Add your whole team, reply from your inbox, or get one summary a day. Free, with no code.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ id: 1, text, highlight: false }]

const heroTitle = [
  { id: 1, text: 'Form to email: ', highlight: false },
  { id: 2, text: 'get every submission in your inbox', highlight: true },
]
const heroButtons = [
  { id: 1, text: 'Create a free form', link: SIGN_UP, type: 'Primary', showArrow: true },
  { id: 2, text: 'Watch demo', link: 'https://youtu.be/hdGKWCvzLaA', type: 'Secondary' },
]

const field = (label, value) => `<div class='fm-field'><span>${label}</span><b>${value}</b></div>`
const mail = (subject, line, answers, foot = '') => `<div class='fm-mail'>
  <div class='fm-mail__head'><b>${subject}</b><span>${line}</span></div>
  ${answers.map(([label, value]) => `<div class='fm-mail__row'><span>${label}</span><b>${value}</b></div>`).join('')}
  ${foot && `<div class='fm-mail__foot'>${foot}</div>`}
</div>`

const heroMockupHtml = `<div class='fm-stack' role='img' aria-label='A filled-in quote request form, and the email with the same answers'>
  <div class='fm-form'>
    <p class='fm-title'>Request a quote</p>
    <div class='fm-pair'>${field('Name', 'Priya Nair')}${field('Email', 'priya@maplelane.co')}</div>
    ${field('What do you need?', 'Catering for 40 people')}
    <div class='fm-button'>Send request</div>
  </div>
  ${mail('New submission: Request a quote', 'To you, sales@brightlane.co', [
    ['Name', 'Priya Nair'],
    ['Email', 'priya@maplelane.co'],
    ['Need', 'Catering for 40 people'],
  ])}
</div>`

const rows = [
  {
    title: 'Add everyone who needs to see it',
    body: 'Add as many email addresses as you need to a form. Each person gets an email with the answers as soon as someone submits, so nobody has to forward anything.',
    bullets: [
      { text: 'Your own address is added when you create a form.' },
      { text: 'Uploaded files and signatures come as links in the email.' },
      { text: 'Turn one address off for a while without deleting it.' },
    ],
    mediaHtml: `<div class='fm-panel'><div class='fm-list'>
      <div><b>amy@brightlane.co</b><span>Every submission</span></div>
      <div><b>sales@brightlane.co</b><span>Every submission</span></div>
      <div><b>owner@brightlane.co</b><span>Daily summary</span></div>
    </div></div>`,
  },
  {
    title: 'Use the HTML form you already have',
    body: 'Paste your Formester link into the action of your form. Your form keeps its own design, and each submission is saved in Formester and emailed to you.',
    bullets: [
      { text: 'You don’t need PHP or any server code.' },
      { text: 'Your own HTML forms are on the Personal and Business plans.' },
    ],
    link: '/features/html-form-backend/',
    linkText: 'See the HTML form backend',
    mediaHtml: `<div class='fm-panel'><pre class='fm-code'>&lt;form method="POST"
  <mark>action="https://app.formester.com
    /forms/your-form-id/submissions"</mark>&gt;
  &lt;input type="email" name="email"&gt;
  &lt;textarea name="message"&gt;&lt;/textarea&gt;
  &lt;button&gt;Send&lt;/button&gt;
&lt;/form&gt;</pre></div>`,
  },
  {
    title: 'Send each answer to a different person',
    body: 'Add a rule to an email address, and it only gets the submissions that match. If someone picks Refund as the topic, the email goes to support and not to sales.',
    bullets: [
      { text: 'Base a rule on any answer, such as topic, city, or budget.' },
      { text: 'Rules for emails are on the Personal and Business plans.' },
    ],
    mediaHtml: `<div class='fm-panel'><div class='fm-list'>
      <div><b>Topic is Pricing</b><span>sales@brightlane.co</span></div>
      <div><b>Topic is Refund</b><span>support@brightlane.co</span></div>
      <div><b>Topic is Jobs</b><span>hr@brightlane.co</span></div>
    </div></div>`,
  },
  {
    title: 'Reply from your inbox',
    body: 'Choose the email question in your form as the reply-to address. When you press Reply, your answer goes to the person who filled in the form.',
    bullets: [
      { text: 'You don’t have to copy their address into a new email.' },
      { text: 'It works in Gmail, Outlook, and any other inbox.' },
    ],
    mediaHtml: `<div class='fm-panel'>${mail(
      'Re: Request a quote',
      'To priya@maplelane.co',
      [],
      'Hi Priya, thanks for your request. We can cater for 40 people on that date.',
    )}</div>`,
  },
  {
    title: 'Get one email a day instead',
    body: 'A busy form can fill up your inbox. Switch an address to Summary and it gets one email a day with the new submissions, at the hour you choose.',
    bullets: [
      { text: 'Choose instant emails or a daily summary for each person.' },
      { text: 'Every submission is also saved in Formester, where you can search and export it.' },
    ],
    mediaHtml: `<div class='fm-panel'>${mail('Daily summary: Request a quote', 'Today at 9:00 AM', [
      ['Priya', 'Catering for 40 people'],
      ['Leo', 'Office lunch, every Friday'],
      ['Dana', 'Wedding, 120 guests'],
    ])}</div>`,
  },
]

const miniForm = (fields, button) => `<div class='fm-form fm-form--mini'>
  ${fields.map(([label, value]) => field(label, value)).join('')}
  <div class='fm-button'>${button}</div>
</div>`

const emailForms = [
  {
    title: 'Simple email form',
    body: 'Name, email address, and a message. It’s enough for most small websites.',
    mockHtml: miniForm(
      [
        ['Name', 'Leo Martin'],
        ['Email', 'leo@northpine.co'],
        ['Message', 'Are you open on Sunday?'],
      ],
      'Send',
    ),
    link: '/contact-form-generator/',
    linkText: 'Make a simple form',
  },
  {
    title: 'Email contact form',
    body: 'Also asks for a phone number, company, and topic, so you know who should answer.',
    mockHtml: miniForm(
      [
        ['Email', 'dana@hillsidehotel.co'],
        ['Topic', 'Partnership'],
        ['Message', 'Can we list your tours?'],
      ],
      'Send message',
    ),
    link: '/templates/contact-form/',
    linkText: 'Use this template',
  },
  {
    title: 'Quote request form',
    body: 'Asks for the service, budget, timing, and photos, so you can price the job.',
    mockHtml: miniForm(
      [
        ['Service needed', 'Repair'],
        ['Budget', '1,000 to 5,000'],
        ['When do you need it?', 'Within a month'],
      ],
      'Request a quote',
    ),
    link: '/templates/quote-form/',
    linkText: 'Use this template',
  },
]

const steps = [
  {
    id: 1,
    title: 'Make your form',
    description: 'Use a free template, describe the form to AI, or start from a blank page.',
  },
  {
    id: 2,
    title: 'Choose who gets the email',
    description:
      'Your own address is already on the list. To add someone else, open the Automate tab, click Email Notifications, then Add Email.',
  },
  {
    id: 3,
    title: 'Send yourself a test',
    description:
      'Open the form’s link, fill it in, and submit it. If the email isn’t in your inbox within a minute or two, look in your spam folder.',
  },
]

const compareRows = [
  { feature: 'Who gets it', us: 'You and your team', them: 'The person who filled in the form' },
  { feature: 'What it says', us: 'Their answers', them: 'Your message to them' },
  { feature: 'Use it to', us: 'Follow up on time', them: 'Confirm, say thanks, or send a file' },
]

const cards = [
  {
    title: 'Thank the person who wrote',
    body: 'Send an automatic reply with your own message, so people know their form arrived.',
    link: '/features/autoresponder-email/',
    linkText: 'See autoresponder emails',
  },
  {
    title: 'Send from your own address',
    body: 'Connect Gmail, Outlook, or another email service. Your emails then come from your address, and you can write your own subject and text.',
    link: '/features/smtp-integration/',
    linkText: 'See SMTP integration',
  },
  {
    title: 'Attach a PDF of the answers',
    body: 'Add a PDF copy of the submission to the email, ready to print or file. This is on the Business plan.',
    link: '/features/form-to-pdf/',
    linkText: 'See form to PDF',
  },
]

// Verbatim excerpts, the same ones as on /google-forms-alternative/.
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'The submission results page is nicely laid out as a table of entries … PDF and emailing options are solid and easy to use.',
  },
  {
    id: 2,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'The free plan is the best out of all the options I’ve compared. The AI is also very helpful.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Their support is top notch. They reply quickly for any query and also help in technical queries and troubleshooting.',
  },
]

const faqList = [
  {
    id: 1,
    header: 'What does form to email mean?',
    body: 'Form to email means that the answers from an online form are sent to your email address each time someone submits it. The form tool sends the email for you, so your website doesn’t need its own mail server.',
  },
  {
    id: 2,
    header: 'What is an email form?',
    body: 'An email form is an online form that sends its answers to an email address. Most ask for a name, an email address, and a message. A contact form on a website is the most common one.',
    linkText: 'See contact form templates.',
    linkUrl: '/templates/categories/contact-forms/',
  },
  {
    id: 3,
    header: 'How do I get form submissions sent to my email?',
    body: 'Create a form in Formester. Your account’s address is added to it for you, so the next submission arrives as an email with the answers in it. To add more people, go to the Automate tab, click Email Notifications, then Add Email.',
  },
  {
    id: 4,
    header: 'Can I send form submissions to more than one email address?',
    body: 'Yes. Add each address as its own notification. Everyone on the list gets the email, and each person can have an instant email or a daily summary.',
  },
  {
    id: 5,
    header: 'Can I email submissions from my own HTML form?',
    body: 'Yes, on the Personal and Business plans. Create a backend only form in Formester, then put its link in the action attribute of your HTML form. The submissions are saved in Formester and emailed to you.',
    linkText: 'See how the HTML form backend works.',
    linkUrl: '/features/html-form-backend/',
  },
  {
    id: 6,
    header: 'Can I change the subject and text of the email?',
    body: 'Yes, after you connect your own email account, such as Gmail, Outlook, or an SMTP service. Without one, Formester sends its standard email with the answers.',
  },
  {
    id: 7,
    header: 'Will I lose a submission if I miss the email?',
    body: 'No. Every submission is also saved in your Formester account, so you can find it there even if you delete the email.',
  },
  {
    id: 8,
    header: 'Is form to email free?',
    body: 'Yes. Email notifications are on the free plan, with unlimited responses. Rules for emails and your own HTML forms need a Personal or Business plan, and PDF copies need the Business plan.',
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
      { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://formester.com/features/' },
      { '@type': 'ListItem', position: 3, name: 'Form to Email', item: PAGE_URL },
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
