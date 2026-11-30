<template>
  <div>
    <HeroTabShowcase
      :description="heroDescription"
      hideIcons
      :title="heroTitle"
      :button="heroButton"
      :clickTriggers="[]"
      :tabCardContent="heroTabs"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <FaqSection
      badge="Google Forms limits"
      :title="whyTitle"
      :description="whyDescription"
      :faqList="whyList"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="Which one?"
          :title="pickTitle"
          description="Google Forms is free, simple and built into Google Workspace. Formester is free to start too, so the choice comes down to what your form has to do."
        />
        <div class="gfa-pick__grid">
          <div
            v-for="card in pickCards"
            :key="card.title"
            class="gfa-pick__card"
            :class="{ 'gfa-pick__card--us': card.us }"
          >
            <h3 class="gfa-pick__title">{{ card.title }}</h3>
            <ul class="gfa-pick__list">
              <li v-for="point in card.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section v-for="tbl in compareTables" :id="tbl.id" :key="tbl.id" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader :eyebrow="tbl.eyebrow" :title="tbl.title" :description="tbl.description" />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Feature</span></th>
              <th v-for="col in tbl.cols" :key="col.label" scope="col" :class="{ 'gfa-us': col.us }">
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tbl.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(col, i) in tbl.cols" :key="col.label" :data-label="col.label" :class="{ 'gfa-us': col.us }">
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="tbl.footnote" class="gfa-footnote">
          Comparing more tools? See the
          <NuxtLink to="/blog/top-google-forms-alternatives/">best Google Forms alternatives, compared</NuxtLink>.
        </p>
      </div>
    </section>

    <section id="switch" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Switching"
          :title="switchTitle"
          description="You don't have to rebuild your forms by hand. The importer reads them from your Google account, so they don't need to be public, and it's available on every plan."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Open the importer</h3>
            <p>
              In your Formester dashboard, click <strong>Create new</strong>, then <strong>Import Form</strong>, and
              choose <strong>Google Forms</strong>.
            </p>
            <img
              v-if="SHOTS.importOptions.url"
              :src="SHOTS.importOptions.url"
              :width="SHOTS.importOptions.width"
              :height="SHOTS.importOptions.height"
              :alt="SHOTS.importOptions.alt"
              class="gfa-shot"
              loading="lazy"
            />
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Pick your forms</h3>
            <p>
              Click <strong>Connect Your Google Account</strong>, sign in, and select one or more forms in Google's file
              picker. Formester can read only the forms you pick, and it imports all of them in one go.
            </p>
            <img
              v-if="SHOTS.importPick.url"
              :src="SHOTS.importPick.url"
              :width="SHOTS.importPick.width"
              :height="SHOTS.importPick.height"
              :alt="SHOTS.importPick.alt"
              class="gfa-shot"
              loading="lazy"
            />
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Check the imported form</h3>
            <p>
              Each form opens in the Formester builder with its questions, required answers, sections, answer-based
              section jumps, images, YouTube videos and quiz scoring for choice questions. Read through it once before
              you share it.
            </p>
            <img
              v-if="SHOTS.importedBuilder.url"
              :src="SHOTS.importedBuilder.url"
              :width="SHOTS.importedBuilder.width"
              :height="SHOTS.importedBuilder.height"
              :alt="SHOTS.importedBuilder.alt"
              class="gfa-shot gfa-shot--tall"
              loading="lazy"
            />
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Add what Google Forms couldn't do</h3>
            <p>
              Add a <NuxtLink to="/features/online-payments/">payment field</NuxtLink> (Free), or turn on email
              verification and conditional logic (both Personal). Then share the new link or embed the form on your
              site. If your team still works from a spreadsheet,
              <NuxtLink to="/integrations/google-sheets/">connect Google Sheets</NuxtLink> and new responses keep
              arriving there.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="signUpUrl">Import your Google Forms free</FButton>
        </div>
      </div>
    </section>

    <section id="after-submit" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-after__grid">
        <div class="gfa-after__copy">
          <SectionHeader
            eyebrow="After submit"
            :title="afterTitle"
            align="left"
            description="In Google Forms, a response waits in the Summary tab or a Sheet until someone acts on it. Formester can start the next step for you."
          />
          <ul class="gfa-after__list">
            <li>Send each respondent a custom confirmation email, on the Free plan.</li>
            <li>
              Send each response to an approver by email, and their choice decides which follow-up goes out next.
              <NuxtLink to="/features/workflows/">Workflows</NuxtLink> run on every plan and send email through the
              email account you connect.
            </li>
            <li>
              Turn each response into a
              <NuxtLink to="/features/document-generation/">PDF in your own layout</NuxtLink>, like an order summary or
              a signed intake form. This is part of the Business plan, $45/mo billed yearly.
            </li>
            <li>Send responses to Google Sheets, Slack, Notion or Zapier, or to your own system with a webhook.</li>
          </ul>
        </div>
        <div class="gfa-after__media">
          <img
            v-if="SHOTS.workflowApproval.url"
            :src="SHOTS.workflowApproval.url"
            :width="SHOTS.workflowApproval.width"
            :height="SHOTS.workflowApproval.height"
            :alt="SHOTS.workflowApproval.alt"
            class="gfa-shot"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Features"
      :title="featuresTitle"
      description="The features people switch from Google Forms for, with the plan that includes each one."
      :cards="featureCards"
      class="page-component-item"
    />

    <TestimonialsV2 :heading="testimonialsHeading" :testimonials="testimonials" class="page-component-item" />

    <FaqSection
      :title="faqTitle"
      description="Questions people ask before they move from Google Forms."
      :faqList="faqList"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

// Real app screenshots (see Drive formester-marketing/google-forms-alternative/screenshots.md).
// CMS upload is pending; fill in each url once uploaded. Images render only when a url is set.
const SHOTS = {
  importOptions: {
    url: '',
    width: 1440,
    height: 440,
    alt: 'Formester Import Form screen with options to import from Typeform, Google Forms, JotForm and Formstack',
  },
  importPick: {
    url: '',
    width: 1440,
    height: 680,
    alt: 'Import from Google Forms step asking to connect a Google account and pick the forms to migrate',
  },
  importedBuilder: {
    url: '',
    width: 1440,
    height: 1700,
    alt: 'A Google Forms event registration form opened in the Formester builder after import, with every question and choice intact',
  },
  workflowApproval: {
    url: '',
    width: 1440,
    height: 1116,
    alt: 'Formester workflow builder: a new registration goes to an approval step, then branches to a confirmation or waitlist email',
  },
}

const PAGE_URL = 'https://formester.com/google-forms-alternative/'
const META_TITLE = 'Free Google Forms Alternative for Business | Formester'
const META_DESCRIPTION =
  'Switch from Google Forms to Formester. Take payments, collect files without a Google sign-in, and import your forms. Free plan, unlimited responses.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up'

const heroTitle = [
  { id: 1, text: 'Formester, the free Google Forms alternative ', highlight: false },
  { id: 2, text: 'for forms that do more', highlight: true },
]
const heroDescription =
  'Take payments, collect files without a Google sign-in, and keep work moving after someone submits. Bring your Google Forms with you using the built-in importer.'
const heroButton = [{ id: 1, link: signUpUrl, text: 'Get started, it’s free', type: 'Primary' }]

const checkIcon = {
  imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
  imageAlt: '',
  width: 50,
  height: 50,
}
const tabImage = (file, alt) => ({
  imageUrl: `https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}`,
  imageAlt: alt,
  width: 644,
  height: 430,
})
const tabFeatures = (texts) => texts.map((text, i) => ({ id: i + 1, featureTitle: text, icon: checkIcon }))
const heroTabs = [
  {
    id: 1,
    navTitle: 'AI form builder',
    title: 'Describe a form and AI drafts it',
    image: tabImage('1_59b374ccda.svg', 'Formester form builder with a business loan application form'),
    feature: tabFeatures([
      'Describe the form you need and AI builds the first draft.',
      'Edit every question, page and setting in the drag-and-drop builder.',
      'Free plan includes 2 AI-built forms a day.',
    ]),
  },
  {
    id: 2,
    navTitle: 'Customize',
    title: 'Make every form look like your brand',
    image: tabImage('2_9858e4a848.svg', 'Formester theme settings changing the colors of a training evaluation form'),
    feature: tabFeatures([
      'Pick a theme and add your logo on the Free plan.',
      'Save your fonts and colors in a brand kit on Personal.',
      'Remove Formester branding from $12/mo, billed yearly.',
    ]),
  },
  {
    id: 3,
    navTitle: 'PDF documents',
    title: 'Turn each response into a PDF',
    image: tabImage('Custom_PD_Fs_540a7f8924.svg', 'A payment form response turned into a PDF invoice by Formester'),
    feature: tabFeatures([
      'Design the PDF layout once and fill it from every submission.',
      'Email the PDF to the respondent or your team automatically.',
      'Included in the Business plan, $45/mo billed yearly.',
    ]),
  },
  {
    id: 4,
    navTitle: 'Team collaboration',
    title: 'Build forms together',
    image: tabImage(
      'Collaboration_c73d6f0d4c.svg',
      'Two team members editing a flower order form together in Formester',
    ),
    feature: tabFeatures([
      'Invite team members and edit forms together in real time.',
      'Control who can edit or only view each form.',
      'Included in the Business plan, $45/mo billed yearly.',
    ]),
  },
]

const badgesTitle = [{ id: 1, text: 'Rated by Formester users', highlight: false }]

const whyTitle = 'Why look for a Google Forms alternative?'
const whyDescription =
  'Google Forms works well for simple, internal forms. These limits are what send people looking for an alternative to Google Forms once a form goes out to customers, applicants or parents.'
const whyList = [
  {
    id: 1,
    header: 'Respondents have to sign in to Google',
    body: 'File upload questions, Limit to 1 response and verified email collection only work after the respondent signs in to a Google account. People without one get stuck. Formester’s public forms don’t ask respondents to sign in, even to upload a file.',
  },
  {
    id: 2,
    header: 'Logic works only at the section level',
    body: 'Google Forms sends people to a section based on a multiple choice or dropdown answer. You can’t hide a single question or add up a total. Formester has a calculation field on the Free plan and question-level conditional logic on Personal, $12/mo billed yearly.',
  },
  {
    id: 3,
    header: 'There’s no built-in payment question',
    body: 'Google Forms has no payment question, so order and registration forms need a third-party add-on or a separate payment link. Formester has Stripe and PayPal fields on the Free plan.',
  },
  {
    id: 4,
    header: 'Forms still look and link like Google',
    body: 'You can change the theme color, header image and fonts, but forms are shared from Google’s own links. Formester adds your logo and themes on Free, removes its own branding on Personal, and lets you use your own domain and custom CSS on Business.',
  },
  {
    id: 5,
    header: 'Responses don’t start the next step',
    body: 'Google Forms can email you about new responses and send respondents a copy of their answers. Formester also sends custom emails to respondents, routes responses through approvals, and turns each submission into a PDF on the Business plan.',
  },
]

const pickTitle = [
  { text: 'Google Forms or ', highlight: false },
  { text: 'Formester?', highlight: true },
]
const pickCards = [
  {
    title: 'Google Forms is still the right pick when',
    points: [
      'Your forms are internal and everyone already signs in to Google Workspace.',
      'You run quizzes inside Google Classroom.',
      'You want responses in a Google Sheet with no setup and no extra account.',
    ],
  },
  {
    title: 'Formester is the better fit when',
    us: true,
    points: [
      'People outside your organization fill out your forms, upload files or pay.',
      'Questions should change based on earlier answers.',
      'Each response should send an email, start an approval or create a PDF.',
      'The form should carry your brand, not Google’s.',
    ],
  },
]

// Formester plan facts: constants/plan.js and formester.com/pricing (December 2026).
// Google Forms facts: Google's Docs Editors Help pages (December 2026); cells saying Google Forms has no
// built-in signature question, approval step or custom domain come from the product's question types and links.
// See Drive formester-marketing/google-forms-alternative/capability-audit.md.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Free plans',
    title: [
      { text: 'Free plan ', highlight: false },
      { text: 'comparison', highlight: true },
    ],
    description: 'What you get for $0 on each, as of December 2026. Paid prices are per month, billed yearly.',
    cols: [{ label: 'Formester Free', us: true }, { label: 'Google Forms' }],
    rows: [
      { label: 'Price', values: ['$0', '$0 for personal use'] },
      {
        label: 'Google sign-in for respondents',
        values: ['Not needed on public forms', 'Needed for file uploads, Limit to 1 response and verified emails'],
      },
      {
        label: 'File uploads',
        values: ['Included, 100 MB of storage in total', 'Included, saved to your Google Drive'],
      },
      {
        label: 'Branching',
        values: [
          'Question-level conditional logic on Personal, $12/mo',
          'Go to a section based on a multiple choice or dropdown answer',
        ],
      },
      { label: 'Calculation field', values: ['Included', 'Not available'] },
      { label: 'Payments', values: ['Stripe and PayPal', 'Third-party add-ons only'] },
      { label: 'Quizzes', values: ['Auto-scoring and instant feedback', 'Answer keys, points and feedback'] },
      { label: 'Close at a date or response count', values: ['Included', 'Included'] },
      {
        label: 'Emails to respondents',
        values: ['Custom confirmation emails', 'A copy of their answers, when you collect emails'],
      },
      { label: 'Drop-off analysis by page', values: ['Included', 'Summary charts per question'] },
      { label: 'Google Sheets', values: ['1 connected sheet, unlimited on Personal', 'Built in'] },
    ],
  },
  {
    id: 'beyond-google-forms',
    eyebrow: 'Beyond the basics',
    title: [
      { text: 'What Google Forms ', highlight: false },
      { text: 'doesn’t include', highlight: true },
    ],
    description: 'Formester plan prices in USD per month, billed yearly, as of December 2026.',
    footnote: true,
    cols: [{ label: 'Formester', us: true }, { label: 'Google Forms' }],
    rows: [
      { label: 'Payment fields (Stripe, PayPal)', values: ['Free', 'Not built in'] },
      { label: 'Signature field', values: ['Free', 'No signature question'] },
      { label: 'Approval workflows', values: ['Every plan, from Free', 'No approval step'] },
      {
        label: 'Email verification without a Google account',
        values: ['Personal, $12/mo', 'Verified emails need a Google sign-in'],
      },
      { label: 'Show or hide single questions', values: ['Personal, $12/mo', 'Section-level branching only'] },
      { label: 'Custom domain and custom CSS', values: ['Business, $45/mo', 'Shared from Google’s own links'] },
      {
        label: 'PDF of each submission',
        values: ['Business, $45/mo', 'No automatic PDF per response (Print all responses only)'],
      },
    ],
  },
]

const switchTitle = [
  { text: 'How to switch from ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const afterTitle = [
  { text: 'What happens ', highlight: false },
  { text: 'after someone submits', highlight: true },
]

const featuresTitle = [
  { text: 'Why choose ', highlight: false },
  { text: 'Formester?', highlight: true },
]
const featureCards = [
  {
    tag: 'Personal plan',
    title: 'Conditional logic',
    body: 'Show or hide questions and skip pages based on earlier answers, so people only see what applies to them.',
    link: '/features/conditional-logic/',
    linkText: 'See conditional logic',
  },
  {
    tag: 'Free plan',
    title: 'Payments in the form',
    body: 'Charge for orders, registrations and bookings with Stripe or PayPal fields, right inside the form.',
    link: '/features/online-payments/',
    linkText: 'See online payments',
  },
  {
    tag: 'Free plan',
    title: 'File uploads with no sign-in',
    body: 'Anyone with the link can attach files. Storage is 100 MB on Free, 1 GB on Personal and 50 GB on Business.',
    link: '/features/file-upload-forms/',
    linkText: 'See file upload forms',
  },
  {
    tag: 'Personal plan',
    title: 'Email verification',
    body: 'Send respondents a code to confirm their email address before they submit, with no Google account needed.',
    link: '/features/email-verification/',
    linkText: 'See email verification',
  },
  {
    tag: 'Free plan',
    title: 'Drop-off analysis',
    body: 'See which page people leave your form on, so you know what to shorten or reword.',
    link: '/features/form-analytics/',
    linkText: 'See form analytics',
  },
  {
    tag: 'Free plan',
    title: 'Signature field',
    body: 'Let people sign consent, waiver and agreement forms with a mouse or a finger.',
    link: '/features/electronic-signature/',
    linkText: 'See e-signatures',
  },
]

const testimonialsHeading = [
  { text: 'What teams say ', highlight: false },
  { text: 'on G2', highlight: true },
]
// Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026,
// as already used on pages/consent-form-generator.vue and pages/formstack-alternative.vue.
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
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester is a single, drop-in, full-service form-to-email solution that provides all the functions my website requires.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Their support is top notch. They reply quickly for any query and also help in technical queries and troubleshooting.',
  },
  {
    id: 4,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Having one place to create different types of forms and collect responses makes this part of my work easier.',
  },
]

const faqTitle = 'Frequently asked questions'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'Is there a better option than Google Forms?',
    body: 'It depends on the job. For quick internal forms and Google Classroom quizzes, Google Forms works well and costs nothing. If you need payments, file uploads without a Google sign-in, question-level logic, or an approval or PDF after each response, Formester is a better fit, and its Free plan already covers payments and uploads.',
  },
  {
    id: 2,
    header: 'Is there a free Google Forms alternative with unlimited responses?',
    body: 'Yes. Formester’s Free plan includes unlimited forms and unlimited responses, plus Stripe and PayPal payments, file uploads, quiz auto-scoring and drop-off analysis. Free forms show a small Made with Formester badge, which you can remove on the Personal plan for $12/mo billed yearly ($13 monthly).',
  },
  {
    id: 3,
    header: 'Can I import my Google Forms into Formester?',
    body: 'Yes, on every plan. Click Create new, then Import Form, choose Google Forms, connect your Google account and pick the forms in Google’s file picker. Formester rebuilds the questions, sections, answer-based section jumps, images, YouTube videos and quiz scoring for choice questions. Your existing responses stay in Google Forms and Google Sheets.',
  },
  {
    id: 4,
    header: 'Can a Formester form take payments?',
    body: 'Yes. Add a Stripe or PayPal field to any form, including on the Free plan. Google Forms has no payment question, so people usually add a third-party add-on or send a separate payment link.',
  },
  {
    id: 5,
    header: 'Do respondents need a Google account to fill out a Formester form?',
    body: 'No. Anyone with the link to a public form can answer every question, including file uploads, without signing in. In Google Forms, file upload questions, Limit to 1 response and verified email collection all ask respondents to sign in to Google. If you need to confirm who is answering, Formester’s email verification sends a code to the respondent’s inbox on the Personal plan.',
  },
  {
    id: 6,
    header: 'Does Formester have conditional logic like Google Forms sections?',
    body: 'Yes, and it works on single questions too. Google Forms sends people to a section based on a multiple choice or dropdown answer. Formester can also show or hide one question and skip pages based on earlier answers. Conditional logic is part of the Personal plan, $12/mo billed yearly.',
  },
  {
    id: 7,
    header: 'Can I keep sending responses to Google Sheets?',
    body: 'Yes. Connect a Google Sheet and new responses are added to it as they come in. The Free plan includes one connected sheet, and Personal and Business remove that limit.',
  },
  {
    id: 8,
    header: 'Can Formester grade quizzes like Google Forms?',
    body: 'Yes. Quiz auto-scoring and instant answer feedback are on the Free plan, and you can add a quiz timer on Personal. When you import a Google Forms quiz, the points and feedback for multiple choice, checkbox and dropdown questions carry over.',
  },
  {
    id: 9,
    header: 'Is Formester secure, and where is my data stored?',
    body: 'Formester is hosted on AWS through Heroku, encrypts data in transit with TLS, and stores data in the US. It follows GDPR. Every plan includes spam protection with reCAPTCHA and Cloudflare Turnstile, and paid plans add AI spam filtering.',
  },
  {
    id: 10,
    header: 'When should I stay on Google Forms?',
    body: 'Stay if your forms are internal, everyone already signs in with Google Workspace, and you want answers in a Sheet with no setup. It is also the natural choice for quizzes in Google Classroom. Switch when you need to take payments, collect files from people outside your organization, or do something with each response after it arrives.',
  },
]

const ctaValue = {
  description: 'Start free with unlimited forms and responses, and bring your Google Forms with you.',
  title: [{ id: 1, text: 'Ready to move on from Google Forms?', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Get started, it’s free', type: 'Primary' }],
}

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'google forms alternative',
        'alternative to google forms',
        'free google forms alternative',
        'google form alternative',
        'google forms limitations',
        'better than google forms',
      ],
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'en-US',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-12-01',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Google Forms Alternative', item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map((faq) => ({
          '@type': 'Question',
          name: faq.header,
          acceptedAnswer: { '@type': 'Answer', text: faq.body },
        })),
      },
    ],
  },
])
</script>

<style scoped>
.gfa-inner {
  max-width: 1080px;
  margin: 0 auto;
}
.gfa-inner--narrow {
  max-width: 960px;
}

/* Which one */
.gfa-pick {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.gfa-pick__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}
.gfa-pick__card {
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 16px;
  padding: var(--space-8);
  background: #fff;
}
.gfa-pick__card--us {
  border-color: #d9ccf5;
  background: #faf7ff;
}
.gfa-pick__title {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900, #101828);
  margin-bottom: var(--space-4);
}
.gfa-pick__list {
  margin: 0;
  padding-left: 1.2em;
  color: var(--gray-700, #344054);
  font-size: 16px;
  line-height: 1.6;
}
.gfa-pick__list li + li {
  margin-top: var(--space-2);
}

/* Comparison tables */
.gfa-compare {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.gfa-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.gfa-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 12px;
  overflow: hidden;
  font-size: 15px;
}
.gfa-table th,
.gfa-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid var(--gray-200, #eaecf0);
  color: var(--gray-700, #344054);
  vertical-align: top;
}
.gfa-table tbody tr:last-child th,
.gfa-table tbody tr:last-child td {
  border-bottom: 0;
}
.gfa-table thead th {
  background: var(--gray-50, #f9fafb);
  font-weight: 600;
  color: var(--gray-900, #101828);
}
.gfa-table tbody th {
  font-weight: 500;
  color: var(--gray-900, #101828);
  width: 32%;
}
.gfa-table .gfa-us {
  background: #faf7ff;
}
.gfa-table thead .gfa-us {
  background: #f0ebfa;
  color: #6434d0;
}
.gfa-footnote {
  margin-top: var(--space-6);
  text-align: center;
  color: var(--gray-700, #344054);
  font-size: 16px;
}
.gfa-footnote a,
.gfa-step a,
.gfa-after__list a {
  color: #6434d0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* How to switch */
.gfa-switch {
  background: var(--gray-50, #f9fafb);
  padding: var(--space-16) var(--space-6);
}
.gfa-steps {
  list-style: none;
  counter-reset: gfa-step;
  margin: 0;
  padding: 0;
}
.gfa-step {
  counter-increment: gfa-step;
  position: relative;
  padding-left: 56px;
  margin-bottom: var(--space-10, 40px);
  color: var(--gray-700, #344054);
  font-size: 16px;
  line-height: 1.6;
}
.gfa-step::before {
  content: counter(gfa-step);
  position: absolute;
  left: 0;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #6434d0;
  color: #fff;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gfa-step__title {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900, #101828);
  margin: 4px 0 var(--space-2);
}
.gfa-step p {
  margin: 0;
}
.gfa-shot {
  display: block;
  width: 100%;
  height: auto;
  margin-top: var(--space-4);
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(16, 24, 40, 0.06);
}
.gfa-shot--tall {
  max-width: 560px;
}
.gfa-switch__cta {
  display: flex;
  justify-content: center;
}

/* After submit */
.gfa-after {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.gfa-after__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-8);
  align-items: center;
}
.gfa-after__media:has(img) {
  display: block;
}
@media (min-width: 992px) {
  .gfa-after__grid:has(.gfa-after__media img) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .gfa-after__grid:not(:has(.gfa-after__media img)) {
    max-width: 760px;
  }
}
.gfa-after__list {
  margin: 0;
  padding-left: 1.2em;
  color: var(--gray-700, #344054);
  font-size: 16px;
  line-height: 1.6;
}
.gfa-after__list li + li {
  margin-top: var(--space-3, 12px);
}

@media (max-width: 720px) {
  .gfa-pick,
  .gfa-compare,
  .gfa-switch,
  .gfa-after {
    padding: var(--space-12) var(--space-4);
  }
  .gfa-pick__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .gfa-pick__card {
    padding: var(--space-6);
  }
  .gfa-step {
    padding-left: 48px;
  }
  .gfa-table,
  .gfa-table tbody,
  .gfa-table tr,
  .gfa-table th,
  .gfa-table td {
    display: block;
    width: 100%;
  }
  .gfa-table {
    border: 0;
    border-radius: 0;
  }
  .gfa-table thead {
    display: none;
  }
  .gfa-table tbody tr {
    border: 1px solid var(--gray-200, #eaecf0);
    border-radius: 12px;
    margin-bottom: 12px;
    overflow: hidden;
  }
  .gfa-table tbody th {
    width: 100%;
    background: var(--gray-50, #f9fafb);
    padding: 10px 14px;
  }
  .gfa-table td {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 14px;
    text-align: right;
  }
  .gfa-table td::before {
    content: attr(data-label);
    color: var(--gray-500, #697586);
    text-align: left;
    flex-shrink: 0;
  }
  .gfa-table tbody tr:last-child td {
    border-bottom: 1px solid var(--gray-200, #eaecf0);
  }
  .gfa-table tbody tr td:last-child {
    border-bottom: 0;
  }
}
</style>
