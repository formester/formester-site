<template>
  <div class="if-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Create my form"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams worldwide`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Templates"
      description="Pick the one closest to your work, then change the questions, colors, and logo. Every template is free to use."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      See all <NuxtLink to="/templates/categories/intake-forms/">intake form templates</NuxtLink>. Collecting patient
      details? We also offer <NuxtLink to="/hipaa-compliant-form-builder/">HIPAA compliant forms</NuxtLink> with a
      signed BAA.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Example" :title="sampleTitle" :description="sampleDescription" />
        <div class="if-sample__grid">
          <div class="if-sample__form">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/fc78cc6d3e815b12_sample-client-intake-form.webp"
              alt="Sample client intake form made in Formester and filled in by a bakery owner, with company, service, project goal, budget range, start date, file upload, and signature"
              width="900"
              height="2331"
              loading="lazy"
            />
          </div>
          <ul class="if-sample__list">
            <li v-for="item in sampleQuestions" :key="item.question" class="if-sample__item">
              <h3 class="if-sample__question">{{ item.question }}</h3>
              <p class="if-sample__why">{{ item.why }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="How it works"
      heading="How to create an intake form online"
      description="Describe your form in Formester’s AI form builder, use a template, or start from a blank form. You can change every question before a client sees it."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="pdf-to-online-form" class="if-pdf page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="From paper to online" :title="pdfTitle" :description="pdfDescription" />
        <div class="if-pdf__grid">
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/36a6a3a22d85204c_paper-intake-form.webp"
              alt="A paper client intake form for an interior design studio, with an empty box for each answer"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>The PDF we uploaded</figcaption>
          </figure>
          <LucideIcon name="arrow-right" :size="28" class="if-pdf__arrow" />
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/c5f8a7e3e22f71f2_online-intake-form-from-pdf.webp"
              alt="The same intake form online in Formester, with fields for first name, last name, email, and phone"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>The online form Formester made from it</figcaption>
          </figure>
        </div>
        <div class="if-pdf__action">
          <FButton variant="secondary" size="lg" @click="hero.fillPrompt(PDF_PROMPT)">Try it with your PDF</FButton>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="answers"
      eyebrow="After they fill it in"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Compare"
      colThem="Google Forms"
      colThem2="PDF by email"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Looking at other tools too? Read our list of the
      <NuxtLink to="/blog/best-client-intake-form-software/">best client intake form software</NuxtLink>.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Get the details before the first call"
      description="Create your intake form for free, send one link, and keep every client’s answers in one place."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/intake-form/'
const META_TITLE = 'Client Intake Form: Create One Online for Free | Formester'
const META_DESCRIPTION =
  'Create an online intake form for free. Describe it or upload your PDF, and AI builds the form. Collect files and signatures, or start from a template.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const PDF_PROMPT = 'Turn my PDF into an online intake form. Keep the same questions.'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Create an online ', highlight: false, color: '#000000', bold: false },
  { text: 'intake form', highlight: true, color: '#000000', bold: false },
  { text: ' for free', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Say what you need to know about a new client, project, or vendor, and AI builds the form. You can also upload the PDF you use now.'
const heroPlaceholder =
  'Describe your intake form. Example: A client intake form for a design studio that asks about services, budget, and start date.'
const heroSuggestions = [
  {
    id: 1,
    label: 'New client',
    text: 'Create a client intake form for a design studio. Ask for name, email, company, the service they need, project goals, budget range, start date, a file upload for their logo or brief, and a signature.',
  },
  {
    id: 2,
    label: 'Project request',
    text: 'Create a project intake form for requests from other teams. Ask for the requester’s name and email, project name, the problem it solves, the deadline, budget, and any files.',
  },
  {
    id: 3,
    label: 'New vendor',
    text: 'Create a vendor intake form. Ask for company name, contact person, email, phone, business address, services offered, website, a file upload for documents, and a signature.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free plan' },
  { id: 2, text: 'No credit card' },
  { id: 3, text: 'Clients don’t need an account' },
]

const templatesTitle = plain('Free intake form templates')
const template = (title, body, slug) => ({ title, body, link: `/templates/${slug}/`, linkText: 'View template' })
const templateCards = [
  template(
    'Client intake form',
    'For agencies, consultants, and coaches. Asks for contact details, company, package, and start date.',
    'client-intake-form',
  ),
  template(
    'Project intake form',
    'For new project requests. Collects the key details, budget, and timeline in one place.',
    'project-intake-form-12251',
  ),
  template(
    'Vendor intake form',
    'For new suppliers. Collects contact details, services, and agreements.',
    'vendor-intake-form-12268',
  ),
  template(
    'Marketing intake form',
    'For campaign requests. Asks about the project, its goals, and the budget.',
    'marketing-intake-form-12264',
  ),
  template(
    'Legal intake form',
    'For personal injury firms. Collects the details of the injury and the case.',
    'personal-injury-intake-form-12255',
  ),
  template(
    'Real estate buyer intake form',
    'For agents. Asks buyers about their budget and the kind of home they want.',
    'real-estate-buyer-intake-form-12262',
  ),
  template(
    'Recruiting intake form',
    'For hiring teams. Collects each candidate’s details in one form.',
    'recruiting-intake-form-12257',
  ),
  template(
    'Coaching intake form',
    'For coaches and trainers. Asks about the client’s goal and activity level.',
    'coaching-intake-form',
  ),
  template(
    'Salon client intake form',
    'For hair salons. Asks about hair history and what the client likes.',
    'salon-client-intake-form-12260',
  ),
]

const sampleTitle = plain('A sample client intake form, and why each question is there')
const sampleDescription =
  'Clients give up on long forms. Ask only what you need before the first call, and save the rest for later.'
const sampleQuestions = [
  {
    question: 'Name and email',
    why: 'You need these to reply. Make them required, so you never get a form you can’t answer.',
  },
  {
    question: 'Company',
    why: 'You can look the business up before you talk. Keep it optional, because some clients don’t have one.',
  },
  {
    question: 'What do you need help with?',
    why: 'List your services as choices. Clients answer with one tap, and you can sort the requests by service.',
  },
  {
    question: 'What should this project do for you?',
    why: 'A client may ask for a new website when what they want is more bookings. This question tells you the real goal.',
  },
  {
    question: 'Budget range',
    why: 'Offer ranges, so people can answer without an exact number. You learn early if the job is a fit.',
  },
  {
    question: 'When would you like to start?',
    why: 'You can check your calendar before you say yes.',
  },
  {
    question: 'Files that help us',
    why: 'Ask for the logo, brief, or photos now, so you don’t have to chase them by email.',
  },
  {
    question: 'Signature',
    why: 'Add one when the client has to agree to something, like your terms. Leave it out if they don’t.',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free intake form', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Write your questions',
    description:
      'Start with contact details, then ask about the work. Use a choice question when you already know the likely answers, and mark the ones you can’t do without as required.',
    rawHtml: shot(
      '9e397fa6a4f34ffc_step-1-questions',
      1180,
      600,
      'A new client intake form in the Formester builder, with the options for the question about what the client needs help with',
    ),
  },
  {
    id: 2,
    title: 'Ask for files and a signature',
    description:
      'Add a File Upload field for documents and a Signature field if the client needs to sign. Both are on the free plan, with 100 MB of file storage.',
    rawHtml: shot(
      '60ff30ead3b48eed_step-2-files-signature',
      1180,
      600,
      'File Upload and Signature fields in a client intake form in the Formester builder',
    ),
  },
  {
    id: 3,
    title: 'Choose who gets an email',
    description:
      'Add the people who should know when a new form comes in. On a paid plan, you can add a rule, so branding requests go to one person and website requests go to another.',
    rawHtml: shot(
      '89016df0ac4730d1_step-3-emails',
      1100,
      336,
      'Email Notifications in Formester, with one person set to get an email right after each submission',
    ),
  },
  {
    id: 4,
    title: 'Publish and send the link',
    description:
      'You need a free account to publish. Then copy the link into your emails, add the form to your website, or print a QR code for your front desk.',
    rawHtml: shot(
      '2437b1ffd114d17a_step-4-share',
      1040,
      489,
      'The Share tab in Formester with the intake form link, a Generate QR Code button, and social share icons',
    ),
  },
]

const pdfTitle = plain('Turn your PDF intake form into an online form')
const pdfDescription =
  'A paper form has to be printed, filled in, and typed up again. Attach your PDF or a photo of the form to Formester’s AI form builder, and AI rebuilds the questions as fields people can fill in on a phone.'

const answersTitle = plain('Keep every client’s answers in one place')
const answersRows = [
  {
    title: 'One row for each client',
    body: 'Open Results in Formester to see everyone who filled in the form. Search for a name, filter by service, or export the list as a CSV file.',
    bullets: [
      { text: 'Send an automatic reply, so clients know you got their form.' },
      { text: 'Use a workflow to send a welcome email and a follow-up questionnaire.' },
      { text: 'Save each form as a PDF with your own layout, on the Business plan.' },
    ],
    link: '/workflow-templates/client-intake-form-onboarding/',
    linkText: 'See the client onboarding workflow',
    mediaHtml: shot(
      '2fa30f60df48edf0_answers',
      1700,
      376,
      'Client intake form answers in Formester, with a row for each client showing name, email, company, and the service they need',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms, or a PDF?')
const compareDescription =
  'Google Forms is fine for a few short questions. The gaps show when clients need to send files or sign something.'
const compareRows = [
  {
    feature: 'Client sends files',
    us: 'In the form, without an account',
    them: 'In the form, after signing in to Google',
    them2: 'As extra email attachments',
  },
  {
    feature: 'Client signs',
    us: 'Signature field, free plan included',
    them: 'No signature question',
    them2: 'Prints and scans it, or uses a PDF app',
  },
  {
    feature: 'Your answers',
    us: 'A table you can search and filter',
    them: 'A summary and a Google Sheet',
    them2: 'A separate file for each client',
  },
  {
    feature: 'Look and feel',
    us: 'Your own colors, fonts, and logo',
    them: 'Header image, theme color, and fonts',
    them2: 'Anything you can design',
  },
]

const testimonialsHeading = plain('What people say about Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Formester has made it super easy to create forms that we can share links to our clients, customers, members, and staff to complete.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment:
      '… clients actually ENJOYING completing and submitting online forms. … Your organization will look professional, and your clients will thank you!',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'I tried 5-6 other solutions … In terms of form layout and flexibility, Formester was better than all of them.',
  },
  {
    id: 4,
    name: 'J Smith',
    position: 'Trustpilot review',
    comment:
      'They have created by far the best online form creator I have come across, and I have used a lot over the past decade!!',
  },
  {
    id: 5,
    name: 'Linda S.',
    position: 'PhD Researcher (Capterra review)',
    comment: 'I don’t have to spend hours building forms anymore as the AI does it for me.',
  },
  {
    id: 6,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'I was able to completely customize my Quote Form to my needs. I can hardly imagine a better form creation program.',
  },
  {
    id: 7,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'This program is exactly what we needed for our Build and Price form! Super easy to build with its user-friendly setup.',
  },
  {
    id: 8,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'I don’t like talking to a machine or AI but here you talk to a person in real time … I recommend it tremendously!',
  },
]

const faqTitle = plain('Intake form questions')
const faqList = [
  {
    id: 1,
    header: 'What is an intake form?',
    body: 'An intake form collects the details you need before you start working with someone. A client intake form usually asks for contact details, what the client needs, their budget, and when they want to start. Some people call it an intake questionnaire or an intake request form.',
  },
  {
    id: 2,
    header: 'Is Formester’s intake form builder free?',
    body: 'Yes. Formester’s free plan includes unlimited forms, unlimited responses, signatures, and 100 MB of file storage. Free forms show a small Made with Formester badge, which you can remove on a paid plan.',
  },
  {
    id: 3,
    header: 'Can I create an intake form on Formester without signing up?',
    body: 'You can build and preview an intake form on Formester’s intake form page without an account. To publish it and collect answers, you need a free account. You don’t need a credit card.',
  },
  {
    id: 4,
    header: 'Do clients need a Formester account to fill in the form?',
    body: 'No. Clients open your Formester link on a phone or a computer, fill in the form, and send it. They don’t sign in or install anything.',
  },
  {
    id: 5,
    header: 'Can Formester turn a Word document into an online intake form?',
    body: 'Yes, if you save the Word document as a PDF first. Formester’s AI form builder reads PDFs and pictures up to 10 MB each, but not Word files.',
  },
  {
    id: 6,
    header: 'Can a Formester intake form show different questions to different clients?',
    body: 'Yes, on any paid plan. Formester’s conditional logic shows or hides a question based on an earlier answer. For example, only clients who pick Website see the question about their current site.',
  },
  {
    id: 7,
    header: 'Can clients save a Formester intake form and finish it later?',
    body: 'Yes, on the Business plan. Formester saves what they have filled in so far, and they can come back to finish the form.',
  },
  {
    id: 8,
    header: 'Can I use Formester for patient intake forms?',
    body: 'Yes. Formester offers HIPAA compliant forms with a signed Business Associate Agreement (BAA) on the Enterprise plan. Talk to us before you collect patient details, and we’ll set it up with you.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free intake form', type: 'Primary', showArrow: true }]

useLocalizedHead()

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
    '@type': 'SoftwareApplication',
    name: 'Formester Intake Form Builder',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Intake Form', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
