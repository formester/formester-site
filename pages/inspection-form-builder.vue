<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Create my form"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${USER_COUNT} users worldwide`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Templates"
      description="Pick the one closest to what you inspect, then change the questions, colors, and logo. Every template is free to use."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      See all <NuxtLink to="/templates/categories/inspection-forms/">inspection form templates</NuxtLink>.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Example" :title="sampleTitle" :description="sampleDescription" />
        <div class="insp-sample">
          <div v-for="part in sampleParts" :key="part.image" class="insp-sample__part">
            <div class="insp-sample__frame">
              <img
                :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${part.image}.webp`"
                :alt="part.alt"
                width="900"
                :height="part.height"
                loading="lazy"
              />
            </div>
            <ul class="if-sample__list">
              <li v-for="item in part.questions" :key="item.question" class="if-sample__item">
                <h3 class="if-sample__question">{{ item.question }}</h3>
                <p class="if-sample__why">{{ item.why }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="offline" class="insp-offline page-component-item">
      <div class="if-inner insp-offline__grid">
        <div>
          <SectionHeader
            eyebrow="Works offline"
            align="left"
            spacing="none"
            :title="offlineTitle"
            :description="offlineDescription"
          />
          <ol class="insp-offline__steps">
            <li v-for="step in offlineSteps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </li>
          </ol>
          <p class="insp-offline__more">
            Read more about <NuxtLink to="/features/offline-forms/">offline forms</NuxtLink>, or compare the
            <NuxtLink to="/blog/best-offline-form-builders/">best offline form builders</NuxtLink>.
          </p>
        </div>
        <div class="insp-offline__phones">
          <figure v-for="phone in offlinePhones" :key="phone.image">
            <img
              :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${phone.image}.webp`"
              :alt="phone.alt"
              width="720"
              height="1451"
              loading="lazy"
            />
            <figcaption>{{ phone.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="How it works"
      heading="How to create an inspection form"
      description="Describe your form in Formester’s AI form builder, use a template, or start from a blank form. You can change every question before your team sees it."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="answers"
      eyebrow="Before and after the visit"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Compare"
      colThem="Google Forms"
      colThem2="Paper checklist"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Looking at other tools too? Read our list of the
      <NuxtLink to="/blog/best-field-service-form-software/">best field service form software</NuxtLink>.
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
      heading="Get your next inspection off paper"
      description="Create your inspection form for free, share one link with your team, and keep every report in one place."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/inspection-form-builder/'
const META_TITLE = 'Inspection Form Builder: Free, Works Offline | Formester'
const META_DESCRIPTION =
  'Create an online inspection form for free. Add checklists, photos, and signatures, fill it in on your phone without internet, or start from a template.'
const DATE_MODIFIED = '2026-12-28'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Create an online ', highlight: false, color: '#000000', bold: false },
  { text: 'inspection form', highlight: true, color: '#000000', bold: false },
  { text: ' for free', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Say what your team inspects, and AI builds the form. Inspectors fill it in on their phones, even without internet, and every report is saved in one place.'
const heroPlaceholder =
  'Describe your inspection form. Example: A weekly warehouse safety inspection with a pass or fail checklist, photos, and a signature.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Site safety',
    text: 'Create a site safety inspection form. Ask for the site, inspector, and date. Add a checklist with Pass, Fail, and N/A for exits, fire extinguishers, lighting, storage, equipment, and safety gear. Then ask for each problem found, photos, the overall result, and a signature.',
  },
  {
    id: 2,
    label: 'Vehicle check',
    text: 'Create a vehicle inspection form for a delivery fleet. Ask for the driver, vehicle number, date, and mileage. Add a checklist with Pass and Fail for tires, brakes, lights, mirrors, and fluids. Then ask for notes, photos of any damage, and a signature.',
  },
  {
    id: 3,
    label: 'Rental property',
    text: 'Create a move-in inspection form for a rental property. Ask for the address, tenant name, and date. Add a condition rating for each room, a notes field, photos, and signatures for the tenant and the landlord.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free plan' },
  { id: 2, text: 'No credit card' },
  { id: 3, text: 'Works offline' },
]

const templatesTitle = plain('Free inspection form templates')
const template = (title, body, slug) => ({ title, body, link: `/templates/${slug}/`, linkText: 'View template' })
const templateCards = [
  template(
    'Inspection report',
    'For homes, sites, and equipment. Records what you checked, what was wrong, and who will fix it.',
    'inspection-report-template',
  ),
  template(
    'Vehicle inspection checklist',
    'For fleets and drivers. Covers checks before and after a trip.',
    'vehicle-inspection-checklist',
  ),
  template(
    'Job site inspection',
    'For construction teams. Tracks safety gear and hazards on site.',
    'job-site-inspection-form-25351',
  ),
  template(
    'Move-in inspection checklist',
    'For landlords and property managers. Records a home’s condition on move-in day.',
    'move-in-inspection-checklist',
  ),
  template(
    'Fire inspection',
    'For buildings and workplaces. Records equipment checks, safety notes, and photos.',
    'fire-inspection-form-2567',
  ),
  template(
    'Fire extinguisher inspection',
    'For safety and facilities teams. A short checklist for each extinguisher.',
    'fire-extinguisher-inspection-form-25350',
  ),
  template(
    'Forklift inspection',
    'For warehouses. Checks that a forklift is safe to use before a shift.',
    'forklift-inspection-form-25347',
  ),
  template(
    'Safety harness inspection',
    'For people who work at height. Records the condition of each harness.',
    'safety-harness-inspection-form-17383',
  ),
  template(
    'Roof inspection',
    'For roofers and building owners. Records the condition of a roof.',
    'roof-inspection-form-25348',
  ),
]

const sampleTitle = plain('A sample inspection form, and why each question is there')
const sampleDescription =
  'Someone who wasn’t at the site should be able to read the report and know what was wrong and who is fixing it.'
const sampleParts = [
  {
    image: 'd443cac6f20c37b4_sample-1-checklist',
    height: 1235,
    alt: 'Top of a site inspection report made in Formester, filled in for a warehouse, with one failed item in the pass or fail checklist',
    questions: [
      {
        question: 'Site, inspector, and date',
        why: 'You need these to find the report later. Make them required, so no report comes in without them.',
      },
      {
        question: 'Checklist',
        why: 'Put every item in one grid with Pass, Fail, and N/A. The inspector taps once for each item, and N/A shows that nothing was skipped by mistake.',
      },
      {
        question: 'Short names for each item',
        why: 'Most inspectors will read the checklist on a phone, and short names fit on one line.',
      },
    ],
  },
  {
    image: '95748ed8a9ee6007_sample-2-findings',
    height: 1235,
    alt: 'A finding in the inspection report, with where the problem is, what the inspector saw, how serious it is, who will fix it, and the due date',
    questions: [
      {
        question: 'Findings',
        why: 'Each problem gets its own entry. The inspector taps Add another finding when there’s more than one.',
      },
      {
        question: 'How serious is it?',
        why: 'High, medium, or low tells your team what to fix first.',
      },
      {
        question: 'Who will fix it, and by when?',
        why: 'A problem without a name and a date is easy to forget.',
      },
    ],
  },
  {
    image: '910fb1f245514aa5_sample-3-sign-off',
    height: 1235,
    alt: 'End of the inspection report, with a photo upload, the overall result, and signatures from the inspector and the site manager',
    questions: [
      {
        question: 'Photos of the problems',
        why: 'The person doing the repair can see what’s wrong before they get there. Inspectors can add several photos at once.',
      },
      {
        question: 'Overall result',
        why: 'You can filter by it later to see every site that failed.',
      },
      {
        question: 'Signatures',
        why: 'They show who did the inspection, and that the site manager or owner has seen the report.',
      },
    ],
  },
]

const offlineTitle = plain('Inspect all day without internet')
const offlineDescription =
  'Basements, rooftops, and remote sites often have no signal. Formester keeps each report on the phone until it can be sent.'
const offlineSteps = [
  {
    title: 'Before you leave',
    body: 'Turn on Work offline in the form’s settings, then open the form on each phone while you have internet.',
  },
  {
    title: 'On site',
    body: 'Fill in and submit one report after another. The number in the corner shows how many are waiting.',
  },
  {
    title: 'Back online',
    body: 'Open the form again, and the waiting reports are sent to your results.',
  },
]
const offlinePhones = [
  {
    image: '3f6970f6db43cfee_offline-1-fill-in',
    alt: 'A site inspection report being filled in on a phone in airplane mode, with two earlier reports waiting to be sent',
    caption: 'Filling in a report with no signal',
  },
  {
    image: '196c3fc256fb5675_offline-2-saved',
    alt: 'A phone in airplane mode showing that the report is saved and will be sent when there is an internet connection',
    caption: '3 reports waiting to be sent',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free inspection form', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Add your checklist',
    description:
      'Use a Matrix field for the checklist. Write one row for each thing you inspect, and use Pass, Fail, and N/A as the columns.',
    rawHtml: shot(
      'df2a0409a82debd0_step-1-checklist',
      1180,
      600,
      'A site inspection report in the Formester builder, with the settings for the checklist open',
    ),
  },
  {
    id: 2,
    title: 'Ask about each problem',
    description:
      'Put the questions about a problem in a Repeater Field, so the inspector can add as many as they find. Then add File Upload for photos and a Signature field. The free plan includes 100 MB of file storage.',
    rawHtml: shot(
      'cf4387130dcdb073_step-2-findings',
      1180,
      600,
      'The Findings questions in a site inspection report in the Formester builder',
    ),
  },
  {
    id: 3,
    title: 'Turn on Work offline',
    description: 'You’ll find it in the form’s settings, under Navigation and display.',
    rawHtml: shot(
      '0dc1a21ef94aeb0d_step-3-work-offline',
      1000,
      620,
      'Navigation and display settings in Formester, with the Work offline switch turned on',
    ),
  },
  {
    id: 4,
    title: 'Share it with your inspectors',
    description:
      'You need a free account to publish. Send your team the link, or print the QR code and put it on the machine, vehicle, or door they inspect.',
    rawHtml: shot(
      '5940199698b37c0a_step-4-share',
      1040,
      486,
      'The Share tab in Formester with the inspection form link and a Generate QR Code button',
    ),
  },
]

const answersTitle = plain('Replace the clipboard and the filing cabinet')
const answersRows = [
  {
    title: 'Start with the paper checklist you use now',
    body: 'Attach a PDF or a photo of your checklist in the box at the top of this page. AI turns the questions into fields your team can fill in on a phone.',
    bullets: [
      { text: 'Check the questions and change anything you like before you publish.' },
      { text: 'No checklist yet? Our inspection report template also comes as a blank PDF and a Word file.' },
    ],
    link: '/templates/inspection-report-template/',
    linkText: 'Get the inspection report template',
    mediaHtml: shot(
      '5848fd0d81a370e6_paper-inspection-report',
      1100,
      898,
      'The first page of a blank paper inspection report, with a checklist of areas to mark pass, fail, or not applicable',
    ),
  },
  {
    title: 'See every inspection in one table',
    body: 'Open Results in Formester to see each site, inspector, date, and result. Search for a site, filter by result, or export the list as a CSV file.',
    bullets: [
      { text: 'Get an email as soon as a report comes in.' },
      { text: 'Use a workflow to tell the right people when an inspection fails, and send a corrective action form.' },
      { text: 'Save each report as a PDF with your own layout, on the Business plan.' },
    ],
    link: '/workflow-templates/inspection-checklist-corrective-action/',
    linkText: 'See the corrective action workflow',
    mediaHtml: shot(
      'c7208172f18f3008_inspection-results',
      1500,
      384,
      'Inspection reports in Formester, with a row for each site showing the inspector, the date, and the overall result',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms, or paper?')
const compareDescription =
  'Paper works for a single check. An online form helps when you have several sites, several inspectors, or old reports to find.'
const compareRows = [
  {
    feature: 'No internet',
    us: 'Saves reports on the phone and sends them later',
    them: 'Needs a connection',
    them2: 'Works anywhere',
  },
  {
    feature: 'Photos',
    us: 'In the form, without an account',
    them: 'In the form, after signing in to Google',
    them2: 'Kept apart from the report',
  },
  {
    feature: 'Signature',
    us: 'Signature field, free plan included',
    them: 'No signature question',
    them2: 'Signed by hand',
  },
  {
    feature: 'Finding an old report',
    us: 'A table you can search and filter',
    them: 'A summary and a Google Sheet',
    them2: 'Look through the folder',
  },
]

const testimonialsHeading = plain('What people say about Formester')
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'I finally found Formester, and I’m glad I did. In terms of form layout and flexibility, Formester was better than all of them.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment: 'Formester is the best. Your organization will look professional, and your clients will thank you!',
  },
  {
    id: 3,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'This program is exactly what we needed for our Build and Price form! Super easy to build with its user-friendly setup.',
  },
  {
    id: 4,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Formester truly thought of everything that would be helpful to both the user and business. Thank you so much!!',
  },
  {
    id: 5,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Formester is an incredibly professional company. They are very helpful, they help solve any problems quickly.',
  },
  {
    id: 6,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'I don’t know many companies that would do it the way Formester team does, they are just wonderful and such a blessing to us.',
  },
]

const faqTitle = plain('Inspection form questions')
const faqList = [
  {
    id: 1,
    header: 'What is an inspection form?',
    body: 'An inspection form is a list of things to check at a site, on a vehicle, or on a piece of equipment. The inspector marks each item, writes down any problems, and signs it. The finished form is the inspection report.',
  },
  {
    id: 2,
    header: 'Is Formester’s inspection form builder free?',
    body: 'Yes. Formester’s free plan includes unlimited forms, unlimited responses, signatures, offline forms, and 100 MB of file storage. If your inspectors take a lot of photos, you may need the extra storage on a paid plan.',
  },
  {
    id: 3,
    header: 'Can I use Formester as a mobile inspection app?',
    body: 'Yes. A Formester form opens in the phone’s browser, and with Work offline turned on, inspectors can add it to their home screen and open it like an app. There’s nothing to download from an app store.',
  },
  {
    id: 4,
    header: 'How many inspections can I do offline before I need internet?',
    body: 'You can save several reports in a row in Formester while you’re offline. The form shows how many are waiting. Open it again when you have a connection, and wait for the reports to send before you clear your browser data.',
  },
  {
    id: 5,
    header: 'Can several inspectors use the same Formester form?',
    body: 'Yes. Share one link, and each inspector fills in the form on their own phone. They don’t need a Formester account, and all the reports go into the same table.',
  },
  {
    id: 6,
    header: 'Can a Formester inspection form show extra questions when something fails?',
    body: 'Yes, on every plan, including Free. Formester’s conditional logic shows or hides a question based on an earlier answer. For example, the questions about repairs appear only when the overall result is Fail.',
  },
  {
    id: 7,
    header: 'Can I save a Formester inspection report as a PDF?',
    body: 'Yes, on the Business plan. You can design the PDF with your own logo and layout, and Formester fills it in with the answers from each inspection.',
  },
]

const ctaButtons = [
  { id: 1, link: SIGN_UP_URL, text: 'Create a free inspection form', type: 'Primary', showArrow: true },
]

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
    name: 'Formester Inspection Form Builder',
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
      { '@type': 'ListItem', position: 2, name: 'Inspection Form Builder', item: PAGE_URL },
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
<style scoped>
.insp-sample {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
}
.insp-sample__frame {
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-sample__frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}
.insp-offline {
  padding: var(--space-16) var(--space-6);
  background: var(--bg-primary);
}
.insp-offline__grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: var(--space-12);
  align-items: center;
}
.insp-offline__steps {
  margin: var(--space-8) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.insp-offline__steps li {
  position: relative;
  padding-left: 52px;
  counter-increment: step;
}
.insp-offline__steps li + li {
  margin-top: var(--space-6);
}
.insp-offline__steps li::before {
  content: counter(step);
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  border-radius: var(--r-full);
  background: var(--violet-50);
  color: var(--violet-500);
  font-weight: 600;
  line-height: 34px;
  text-align: center;
}
.insp-offline__steps h3 {
  margin: 0 0 var(--space-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--fg-1);
}
.insp-offline__steps p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--fg-2);
}
.insp-offline__more {
  margin: var(--space-8) 0 0;
  color: var(--fg-2);
}
.insp-offline__more a {
  color: var(--violet-500);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.insp-offline__phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  padding: var(--space-8);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-offline__phones figure {
  margin: 0;
}
.insp-offline__phones img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 18px 28px rgb(29 20 51 / 18%));
}
.insp-offline__phones figcaption {
  margin-top: var(--space-4);
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  color: var(--fg-2);
}
@media (max-width: 480px) {
  .insp-offline__phones {
    gap: var(--space-4);
    padding: var(--space-4);
  }
}
@media (max-width: 800px) {
  .insp-sample,
  .insp-offline__grid {
    grid-template-columns: 1fr;
  }
}
</style>
