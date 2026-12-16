<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Available on the Enterprise plan. Our HIPAA program is verified by Accountable."
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#ecfdf3"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams worldwide`" showTrustBadges class="page-component-item" />

    <CardGrid
      eyebrow="What HIPAA asks of a form builder"
      :description="requirementsDescription"
      columns="3"
      :title="requirementsTitle"
      :cards="requirementCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="How it works"
      description="HIPAA is switched on for your whole account, so every form you build after that is covered."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="stepsTitle"
      :cards="stepCards"
      class="page-component-item"
    />

    <AlternatingRows
      eyebrow="Sign and connect"
      :title="signConnectTitle"
      :description="signConnectDescription"
      :rows="signConnectRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Healthcare templates"
      :description="templatesDescription"
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="What HIPAA adds"
      colUs="Other plans"
      colThem="Enterprise with HIPAA"
      :title="statusTitle"
      :rows="statusRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Who it is for"
      description="Any team that collects patient details on a form, and wants the same builder for its clinical and non-clinical forms."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="audienceTitle"
      :cards="audienceCards"
      class="page-component-item"
    />

    <section id="request-access" class="wl page-component-item">
      <div class="wl__inner">
        <div class="wl__intro">
          <span class="wl__eyebrow">HIPAA on Enterprise</span>
          <h2 class="wl__title">Tell us what you need to collect</h2>
          <p class="wl__lead">
            Formester is HIPAA compliant and ready for your patient forms. Tell us about your team and the forms you
            need, and we will set you up on the Enterprise plan with a signed Business Associate Agreement.
          </p>
          <ul class="wl__perks">
            <li>A signed BAA with Formester</li>
            <li>HIPAA protections switched on for your whole account</li>
            <li>One plan for your clinical and non-clinical forms</li>
          </ul>
          <p class="wl__proof">
            Our HIPAA compliance program is verified by Accountable.
            <a :href="TRUST_CENTER_URL" target="_blank" rel="noopener noreferrer">See its status on our Trust Center</a>.
          </p>
        </div>

        <div class="wl__card">
          <div v-if="status === 'success'" class="wl__done" role="status">
            <h3>Thanks, we got it</h3>
            <p>Thanks, {{ firstName || 'there' }}. We will email {{ form.email }} to set up your HIPAA plan.</p>
          </div>

          <form
            v-else
            :action="REQUEST_ACCESS_URL"
            method="POST"
            accept-charset="UTF-8"
            class="wl__form"
            @submit.prevent="submitRequest"
          >
            <div class="wl__grid">
              <label class="wl__field">
                <span>Full name</span>
                <input v-model="form.name" name="name" type="text" autocomplete="name" required />
              </label>
              <label class="wl__field">
                <span>Work email</span>
                <input v-model="form.email" name="email" type="email" autocomplete="email" required />
              </label>
              <label class="wl__field">
                <span>Organization</span>
                <input v-model="form.organization" name="organization" type="text" autocomplete="organization" />
              </label>
              <label class="wl__field">
                <span>Organization type</span>
                <span class="wl__select"
                  ><select v-model="form.organization_type" name="organization_type" required>
                    <option value="" disabled>Select one</option>
                    <option v-for="opt in orgTypes" :key="opt" :value="opt">{{ opt }}</option></select
                  ><ChevronDown class="wl__caret" :size="16"
                /></span>
              </label>
            </div>

            <fieldset class="wl__field wl__fieldset">
              <legend>Forms you need</legend>
              <div class="wl__checks">
                <label v-for="opt in formTypes" :key="opt" class="wl__check">
                  <input v-model="form.forms_needed" type="checkbox" name="forms_needed[]" :value="opt" />
                  {{ opt }}
                </label>
              </div>
            </fieldset>

            <div class="wl__grid">
              <label class="wl__field">
                <span>Submissions per month</span>
                <span class="wl__select"
                  ><select v-model="form.monthly_submissions" name="monthly_submissions">
                    <option value="" disabled>Select one</option>
                    <option v-for="opt in volumes" :key="opt" :value="opt">{{ opt }}</option></select
                  ><ChevronDown class="wl__caret" :size="16"
                /></span>
              </label>
              <label class="wl__field">
                <span>When do you need HIPAA?</span>
                <span class="wl__select"
                  ><select v-model="form.timeline" name="timeline">
                    <option value="" disabled>Select one</option>
                    <option v-for="opt in timelines" :key="opt" :value="opt">{{ opt }}</option></select
                  ><ChevronDown class="wl__caret" :size="16"
                /></span>
              </label>
            </div>

            <p v-if="status === 'error'" class="wl__error" role="alert">
              Something went wrong. Please try again, or email support@formester.com.
            </p>

            <FButton type="submit" variant="primary" size="lg" class="wl__submit" :disabled="status === 'submitting'">
              {{ status === 'submitting' ? 'Sending...' : 'Request HIPAA access' }}
            </FButton>
            <p class="wl__fine">Do not enter any patient or health information here.</p>
          </form>
        </div>
      </div>
    </section>

    <FaqSection centered :title="faqTitle" :faqList="faqList" :ctaButton="faqCta" class="page-component-item" />

    <CardGrid
      eyebrow="Still comparing?"
      description="Already on another form tool, or weighing a few? These guides cover what HIPAA needs on each one."
      columns="3"
      :title="compareTitle"
      :cards="compareCards"
      class="page-component-item"
    />

    <CtaDark
      badge="Available on Enterprise"
      heading="Get HIPAA compliant forms on Formester"
      description="Tell us what you need to collect and we will set up HIPAA compliant online forms for your team on the Enterprise plan, with a signed BAA."
      trustText="Our HIPAA compliance program is verified by Accountable."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import FButton from '@/components/UI/FButton.vue'
import ChevronDown from '@/components/icons/ChevronDown.vue'

// Formester HTML form backend endpoint for HIPAA access requests.
const REQUEST_ACCESS_URL = 'https://app.formester.com/forms/ljbqxsDs1/submissions.json'
const REQUEST_ACCESS_ANCHOR = '#request-access'
// Same booking calendar as the Enterprise page.
const BOOK_DEMO_URL = 'https://calendar.app.google/So3CCei31oYjhoM47'

const orgTypes = [
  'Medical clinic or practice',
  'Therapy or mental health',
  'Dental, chiro, or physical therapy',
  'Telehealth',
  'Health tech or SaaS',
  'Lab, pharmacy, or wellness',
  'Other',
]
const formTypes = [
  'Patient intake',
  'Medical history',
  'Consent forms',
  'Insurance details',
  'Screening questionnaires',
  'Appointment requests',
  'Other',
]
const volumes = ['Under 100', '100 to 1,000', '1,000 to 10,000', 'Over 10,000']
const timelines = ['Right away', 'Within 3 months', 'Within 6 months', 'Just exploring']

const form = reactive({
  name: '',
  email: '',
  organization: '',
  organization_type: '',
  forms_needed: [],
  monthly_submissions: '',
  timeline: '',
})
const status = ref('idle')
const firstName = computed(() => form.name.trim().split(' ')[0])

const submitRequest = async () => {
  status.value = 'submitting'
  const body = new FormData()
  Object.entries(form).forEach(([key, value]) => {
    if (Array.isArray(value)) value.forEach((v) => body.append(`${key}[]`, v))
    else body.append(key, value)
  })
  body.append('source', 'hipaa-compliant-form-builder')
  try {
    // Needs CORS + a JSON response on the Formester submissions endpoint.
    const res = await fetch(REQUEST_ACCESS_URL, { method: 'POST', body, headers: { Accept: 'application/json' } })
    status.value = res.ok ? 'success' : 'error'
  } catch (e) {
    status.value = 'error'
  }
}
const PAGE_URL = 'https://formester.com/hipaa-compliant-form-builder/'
const TRUST_CENTER_URL = 'https://app.accountablehq.com/trust/formester'
const META_TITLE = 'HIPAA Compliant Forms & Form Builder with a BAA | Formester'
const META_DESCRIPTION =
  'Formester is HIPAA compliant. Build HIPAA compliant online forms and web forms with a signed BAA, encryption, and audit logs. Verified by Accountable.'

// Shared mock styles. Mockups are inline HTML so they render without image assets.
const CARD = `background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);line-height:1.35;`
const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const GREEN = ['#027a48', '#ecfdf3']
const AMBER = ['#b54708', '#fffaeb']
const VIOLET = ['#6434d0', '#f0ebfa']
const GRAY = ['#475467', '#f2f4f7']

const row = (label, status) =>
  `<div style='display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:9px;padding:8px 10px;'><span>${label}</span>${status}</div>`
const field = (label, value) =>
  `<div style='display:flex;flex-direction:column;gap:3px;'><span style='font-size:10px;font-weight:600;color:#697586;text-transform:uppercase;letter-spacing:.04em;'>${label}</span><span style='font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:8px;padding:6px 9px;'>${value}</span></div>`

// Hero: a patient intake form with PHI fields tagged, next to the HIPAA checklist.
const intakeMock = `<div style='flex:1 1 230px;min-width:0;max-width:250px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>New patient intake</span>${pill('PHI', ...VIOLET)}</div>${field('Full name', 'Maria Lopez')}${field('Date of birth', '04/12/1986')}${field('Reason for visit', 'Follow-up, lower back pain')}${row('Insurance card', pill('Uploaded', ...GREEN))}</div>`
const checklistMock = `<div style='flex:1 1 230px;min-width:0;max-width:250px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>HIPAA plan</span>${pill('Enterprise', ...VIOLET)}</div>${row('Signed BAA', pill('Live', ...GREEN))}${row('Encrypted at rest', pill('Live', ...GREEN))}${row('Audit log', pill('Live', ...GREEN))}${row('TLS encryption', pill('Live', ...GREEN))}${row('Team 2FA', pill('Live', ...GREEN))}</div>`
const heroMockupHtml = `<div style='display:flex;align-items:flex-start;justify-content:center;gap:14px;flex-wrap:wrap;max-width:560px;margin:0 auto;'>${intakeMock}${checklistMock}</div>`

const heroBadge = { text: 'HIPAA compliant form builder', tag: 'Enterprise', link: REQUEST_ACCESS_ANCHOR }
const heroTitle = [
  { text: 'HIPAA compliant forms, ', highlight: false, color: '#475467', bold: false },
  { text: 'with a signed BAA', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Formester is HIPAA compliant. Build patient intake, consent, and medical history forms, then share them as online forms or embed them as web forms on your site. A signed Business Associate Agreement (BAA) covers every one. HIPAA is on the Enterprise plan.'
const heroButtons = [
  { id: 1, link: REQUEST_ACCESS_ANCHOR, text: 'Request HIPAA access', type: 'Primary', showArrow: true },
  { id: 2, link: BOOK_DEMO_URL, text: 'Book a demo', type: 'Secondary', showArrow: false },
]

const requirementsTitle = [
  { text: 'What makes online forms ', highlight: false, color: '#475467', bold: false },
  { text: 'HIPAA compliant', highlight: true, color: '#475467', bold: false },
]
const requirementsDescription =
  'There is no official HIPAA certification for software. Online and web forms are safe for protected health information only when the form builder vendor signs a BAA with you and the product protects PHI the way the HIPAA Security Rule expects. Here is what to look for.'
const requirementCards = [
  {
    tag: 'Contract',
    tagColor: 'violet',
    title: 'A signed BAA',
    body: 'The Business Associate Agreement makes the vendor legally responsible for protecting your PHI. Without it, no amount of encryption makes a form builder HIPAA compliant.',
  },
  {
    tag: 'Encryption',
    tagColor: 'blue',
    title: 'PHI encrypted in transit and at rest',
    body: 'Submissions travel over TLS and are stored encrypted, so a leaked database or intercepted request does not expose patient data.',
  },
  {
    tag: 'Access',
    tagColor: 'green',
    title: 'Access only for the people who need it',
    body: 'Role-based permissions and two-factor sign-in keep front-desk staff, clinicians, and admins to the records they actually work with.',
  },
  {
    tag: 'Audit',
    tagColor: 'amber',
    title: 'An audit trail',
    body: 'A log of who viewed, edited, exported, or deleted each submission and when, so you can answer questions during an audit or after an incident.',
  },
  {
    tag: 'Notifications',
    tagColor: 'rose',
    title: 'No PHI in plain email',
    body: 'Email alerts tell your team a new submission arrived without putting the patient details in the email body.',
  },
  {
    tag: 'Retention',
    tagColor: 'violet',
    title: 'Control over how long data stays',
    body: 'Set how long submissions are kept and delete them for good when they are no longer needed.',
  },
]

const stepsTitle = [
  { text: 'From first call to ', highlight: false, color: '#475467', bold: false },
  { text: 'your first patient form', highlight: true, color: '#475467', bold: false },
]
const stepCards = [
  {
    tag: 'Step 1',
    tagColor: 'violet',
    title: 'Tell us what you collect',
    body: 'Request access or book a demo. We go through your forms, your team and where the answers need to go.',
  },
  {
    tag: 'Step 2',
    tagColor: 'blue',
    title: 'Sign the BAA',
    body: 'We sign a Business Associate Agreement with you and switch on HIPAA protections for your account.',
  },
  {
    tag: 'Step 3',
    tagColor: 'green',
    title: 'Build and share your forms',
    body: 'Start from a healthcare template or a blank form, then send it as a link or embed it on your website.',
  },
]

const signConnectTitle = [
  { text: 'Collect signatures, ', highlight: false, color: '#475467', bold: false },
  { text: 'send answers where they belong', highlight: true, color: '#475467', bold: false },
]
const signConnectDescription =
  'Consent and authorization forms need a signature, and the answers usually need to reach another system. Both work on a HIPAA account.'

const signMock = `<div style='max-width:340px;margin:0 auto;${CARD}padding:16px;display:flex;flex-direction:column;gap:10px;text-align:left;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:13px;font-weight:700;color:#101828;'>Telehealth consent</span>${pill('Signed', ...GREEN)}</div><div style='font-size:11.5px;color:#475467;line-height:1.45;'>I agree to receive care by video or phone and understand I can ask for an in-person visit at any time.</div><div style='border:1px dashed #d0d5dd;border-radius:10px;height:74px;display:flex;align-items:center;justify-content:center;font-family:"Brush Script MT","Segoe Script",cursive;font-size:30px;color:#3b2a8a;'>Maria Lopez</div><div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('Drawn or typed', ...VIOLET)}${pill('Name, email and time saved', ...GRAY)}</div></div>`

const tool = (name, icon, status) =>
  `<div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:9px;padding:8px 10px;'><img src='${icon}' alt='' width='18' height='18' style='flex-shrink:0;'/><span style='flex:1;min-width:0;'>${name}</span>${status}</div>`
const connectMock = `<div style='max-width:340px;margin:0 auto;${CARD}padding:16px;display:flex;flex-direction:column;gap:8px;text-align:left;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:13px;font-weight:700;color:#101828;'>Where answers go</span>${pill('HIPAA account', ...VIOLET)}</div>${tool('Your own system (webhook)', '/integrations/webhook.svg', pill('Your servers', ...GREEN))}${tool('Google Sheets', '/icons/googlesheets.svg', pill('Vendor BAA first', ...AMBER))}${tool('Salesforce', '/icons/salesforce.svg', pill('Vendor BAA first', ...AMBER))}${tool('HubSpot', '/icons/hubspot.svg', pill('Vendor BAA first', ...AMBER))}${tool('Slack alert', '/icons/slack.svg', pill('No PHI', ...GRAY))}</div>`

const signConnectRows = [
  {
    kicker: 'E-signatures',
    title: 'Get consent forms signed before the visit',
    body: 'Add a signature field to any form. Patients sign on their phone, tablet or computer, and the signature is saved with the rest of their answers.',
    bullets: [
      { text: 'Patients draw their signature or type their name' },
      { text: 'Signer name, email and the time of signing are saved with the response' },
      { text: 'Use it on consent, HIPAA authorization and acknowledgement forms' },
      { text: 'Signed responses are stored encrypted and covered by your BAA' },
    ],
    mediaHtml: signMock,
    link: '/features/electronic-signature/',
    linkText: 'See e-signatures',
  },
  {
    kicker: 'Integrations',
    title: 'Send answers to the tools your team uses',
    body: 'Connect Formester to Google Sheets, Salesforce, HubSpot, Slack, Zapier, Make, webhooks and 30+ other tools. Our BAA covers Formester. Before a tool receives PHI, that vendor needs to sign a BAA with you too.',
    bullets: [
      { text: 'Webhooks send each response straight to your own system or EHR' },
      { text: 'Many vendors, including Google Workspace and Salesforce, sign a BAA on their business plans' },
      { text: 'For tools without a BAA, send only non-health fields, or just an alert that a form came in' },
    ],
    mediaHtml: connectMock,
    link: '/integrations/',
    linkText: 'Browse all integrations',
  },
]

const templatesTitle = [
  { text: 'Start from a ', highlight: false, color: '#475467', bold: false },
  { text: 'healthcare form template', highlight: true, color: '#475467', bold: false },
]
const templatesDescription =
  'Ready-made patient forms you can copy into your account and edit. Consent and authorization forms collect the patient\'s e-signature. On a HIPAA account, every response is covered by your BAA.'
const T = (slug) => `/templates/${slug}/`
const templateCards = [
  {
    tag: 'Intake',
    tagColor: 'violet',
    title: 'Patient intake form',
    body: 'Contact details, date of birth, reason for visit, medications, allergies, insurance and an insurance card upload.',
    link: T('patient-intake-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'HIPAA',
    tagColor: 'blue',
    title: 'HIPAA authorization form',
    body: 'Patients choose who releases and receives their records, which records, the purpose and an end date, then sign.',
    link: T('hipaa-authorization-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'HIPAA',
    tagColor: 'blue',
    title: 'HIPAA acknowledgement form',
    body: 'Patients confirm they received your Notice of Privacy Practices, name who you may talk to, pick contact methods and sign.',
    link: T('hipaa-acknowledgement-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'Consent',
    tagColor: 'green',
    title: 'Informed consent form',
    body: 'Patients confirm they were told the purpose, benefits, risks and alternatives of a procedure, then sign online.',
    link: T('informed-consent-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'Consent',
    tagColor: 'green',
    title: 'Telehealth consent form',
    body: 'Patients agree to the limits of video and phone visits, their right to an in-person visit and what to do in an emergency.',
    link: T('telehealth-consent-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'History',
    tagColor: 'amber',
    title: 'Medication list form',
    body: 'Prescription and over-the-counter medicines, supplements, allergies and pharmacy, so the care team has the full picture.',
    link: T('medication-list-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'History',
    tagColor: 'amber',
    title: 'Immunization record form',
    body: 'Vaccines with dates and doses, a vaccination card upload, and any past reactions.',
    link: T('immunization-record-form'),
    linkText: 'Use this template',
  },
  {
    tag: 'Clinical',
    tagColor: 'rose',
    title: 'Nursing head-to-toe assessment',
    body: 'Vital signs, each body system, skin and mobility, with a summary and the nurse\'s signature.',
    link: T('nursing-head-to-toe-assessment'),
    linkText: 'Use this template',
  },
  {
    tag: 'Clinical',
    tagColor: 'rose',
    title: 'Against medical advice (AMA) form',
    body: 'The reason a patient is leaving early and the risks explained, signed by the patient and a witness.',
    link: T('against-medical-advice-form'),
    linkText: 'Use this template',
  },
]

const statusTitle = [
  { text: 'What every plan gets, ', highlight: false, color: '#475467', bold: false },
  { text: 'and what HIPAA adds', highlight: true, color: '#475467', bold: false },
]
const statusRows = [
  { feature: 'Signed BAA', us: 'No', them: 'Yes' },
  { feature: 'Encryption in transit', us: 'TLS on every form', them: 'TLS on every form' },
  { feature: 'Encryption at rest', us: 'Yes, on AWS', them: 'Yes, on AWS' },
  { feature: 'Log of who viewed, edited, exported, or deleted submissions', us: 'On plans with the activity log', them: 'Yes' },
  { feature: 'AI features that read form answers', us: 'Available', them: 'Turned off, so answers never reach an AI provider' },
  { feature: 'Hosting', us: 'AWS', them: 'AWS, covered by our BAA with AWS' },
  { feature: 'Safe for PHI', us: 'No', them: 'Yes, once your BAA is signed' },
]

const audienceTitle = [
  { text: 'Built for teams that ', highlight: false, color: '#475467', bold: false },
  { text: 'handle patient data', highlight: true, color: '#475467', bold: false },
]
const audienceCards = [
  {
    tag: 'Private practice',
    tagColor: 'violet',
    title: 'Clinics and medical offices',
    body: 'New patient intake, medical history, insurance details, and consent forms the patient fills out before the visit.',
  },
  {
    tag: 'Mental health',
    tagColor: 'green',
    title: 'Therapists and counselors',
    body: 'Intake questionnaires, screening forms, and signed consent for treatment, without paper in the waiting room.',
  },
  {
    tag: 'Dental and specialty',
    tagColor: 'blue',
    title: 'Dental, chiro, and physical therapy',
    body: 'Treatment consent, pre-appointment health questions, and progress check-ins with e-signatures.',
  },
  {
    tag: 'Telehealth',
    tagColor: 'amber',
    title: 'Virtual care providers',
    body: 'Pre-visit symptom forms and eligibility checks that patients complete on their phone before the call.',
  },
  {
    tag: 'Health tech',
    tagColor: 'rose',
    title: 'Health-adjacent SaaS and startups',
    body: 'Embedded forms and API access for products that collect health data on behalf of covered entities.',
  },
  {
    tag: 'Wellness',
    tagColor: 'violet',
    title: 'Labs, pharmacies, and wellness clinics',
    body: 'Test requests, prescription refill forms, and health assessments that link to a patient record.',
  },
]

const faqTitle = [{ text: 'Common questions', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Is Formester HIPAA compliant?',
    body: 'Yes, on the Enterprise plan. We sign a Business Associate Agreement with you and switch on HIPAA protections for your account. Our HIPAA compliance program is verified by Accountable, and you can see its status on our Trust Center at app.accountablehq.com/trust/formester.',
  },
  {
    id: 2,
    header: 'How do I get HIPAA on Formester?',
    body: 'Request HIPAA access on this page, or book a demo and we will walk you through it. We sign the BAA with you, then turn on HIPAA for your account. Do not collect PHI until both are done.',
  },
  {
    id: 3,
    header: 'What makes a form builder HIPAA compliant?',
    body: 'HIPAA has no official certification for software. A form builder is HIPAA compliant for your practice when the vendor signs a BAA with you, encrypts PHI in transit and at rest, limits who can access it, and keeps an audit trail. Your team still has to configure it correctly and train staff.',
  },
  {
    id: 4,
    header: 'What is a BAA and why does it matter?',
    body: 'A Business Associate Agreement is a contract between a covered entity (like a clinic) and a vendor that handles its PHI. It makes the vendor legally responsible for protecting that data. Under HIPAA, you need a signed BAA with any form builder that stores patient information.',
  },
  {
    id: 5,
    header: 'How much does HIPAA cost?',
    body: 'HIPAA is part of the Enterprise plan, which is priced for your team. Book a demo or request access for a quote.',
  },
  {
    id: 6,
    header: 'Can I use other Formester plans for healthcare forms?',
    body: 'Yes, for forms that do not collect PHI. Event registrations, staff surveys, general contact forms, and patient feedback without health details are fine on any plan. Anything that ties a person to their health information needs the Enterprise plan with a signed BAA.',
  },
  {
    id: 7,
    header: 'Can I embed HIPAA compliant web forms on my website?',
    body: 'Yes. On a HIPAA account you can share a form as a link or embed it on your website as a web form. Answers go to your Formester account over TLS and are stored encrypted, the same as any other HIPAA form.',
  },
  {
    id: 8,
    header: 'Which form builders are HIPAA compliant?',
    body: 'Formester on the Enterprise plan, and Jotform, Formstack, Cognito Forms, Zoho Forms, and Google Forms on a Workspace plan all offer a BAA on specific paid tiers. Our comparison of the best HIPAA form builders, linked below, lists the plan and price each one needs.',
  },
]

const faqCta = { link: '/blog/best-hipaa-form-builders/', text: 'Compare HIPAA form builders' }

const compareTitle = [
  { text: 'Comparing ', highlight: false, color: '#475467', bold: false },
  { text: 'HIPAA form options', highlight: true, color: '#475467', bold: false },
]
const compareCards = [
  {
    tag: 'Comparison',
    tagColor: 'violet',
    title: 'Best HIPAA compliant form builders',
    body: 'The plan, price, and BAA terms each HIPAA form builder needs, side by side.',
    link: '/blog/best-hipaa-form-builders/',
    linkText: 'See the comparison',
  },
  {
    tag: 'Google Forms',
    tagColor: 'blue',
    title: 'Is Google Forms HIPAA compliant?',
    body: 'What Google\'s BAA covers for Forms, which accounts qualify, and why add-ons fall outside it.',
    link: '/blog/is-google-form-hipaa-compliant/',
    linkText: 'Read the Google Forms guide',
  },
  {
    tag: 'Jotform',
    tagColor: 'green',
    title: 'Is Jotform HIPAA compliant?',
    body: 'Which Jotform plans include HIPAA features and a BAA, and what to check before you collect PHI.',
    link: '/blog/is-jotform-hipaa-compliant/',
    linkText: 'Read the Jotform guide',
  },
]

const ctaButtons = [
  { id: 1, link: REQUEST_ACCESS_ANCHOR, text: 'Request HIPAA access', type: 'Primary', showArrow: true },
  { id: 2, link: BOOK_DEMO_URL, text: 'Book a demo', type: 'White', showArrow: false },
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
    { property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester HIPAA Compliant Form Builder',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'HIPAA compliant online forms',
    operatingSystem: 'Web',
    url: PAGE_URL,
    image: 'https://formester.com/formester-logo-meta-image.png',
    description: META_DESCRIPTION,
    featureList: [
      'Signed Business Associate Agreement (BAA)',
      'Encryption in transit (TLS) and at rest',
      'Audit log of who viewed, edited, exported, or deleted submissions',
      'Role-based access and two-factor sign-in',
      'E-signatures on consent and authorization forms',
      'Healthcare form templates',
    ],
    offers: {
      '@type': 'Offer',
      name: 'Enterprise',
      description: 'HIPAA compliance with a signed BAA. Priced for your team.',
      url: PAGE_URL,
      availability: 'https://schema.org/InStock',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Formester',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped>
.wl {
  padding: var(--space-20) var(--space-6);
  background: var(--violet-25);
  scroll-margin-top: var(--space-20);
}
.wl__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: var(--space-12);
  align-items: start;
}
.wl__eyebrow {
  display: inline-block;
  font-size: var(--fs-xs);
  font-weight: var(--fw-semibold);
  color: var(--violet-500);
  background: var(--violet-50);
  border-radius: var(--r-full);
  padding: var(--space-1) var(--space-3);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.wl__title {
  margin: var(--space-4) 0 var(--space-3);
  font-size: var(--fs-3xl);
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  line-height: 1.2;
}
.wl__lead {
  font-size: var(--fs-md);
  color: var(--fg-2);
  line-height: 1.6;
}
.wl__perks {
  list-style: none;
  padding: 0;
  margin: var(--space-6) 0 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.wl__perks li {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  font-size: var(--fs-sm);
  line-height: 1.5;
  color: var(--fg-strong);
}
.wl__perks li::before {
  content: '';
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: var(--r-full);
  background: var(--violet-500);
}
.wl__proof {
  margin: var(--space-6) 0 0;
  font-size: var(--fs-sm);
  line-height: 1.5;
  color: var(--fg-2);
}
.wl__proof a {
  color: var(--violet-500);
  font-weight: var(--fw-medium);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.wl__card {
  background: #fff;
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  box-shadow: 0 8px 24px rgba(15, 14, 26, 0.06);
  padding: var(--space-8);
}
.wl__form {
  display: flex;
  flex-direction: column;
}
.wl__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: var(--space-4);
}
.wl__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0 0 var(--space-4);
  min-width: 0;
}
.wl__fieldset {
  border: 0;
  padding: 0;
}
.wl__fieldset legend {
  margin-bottom: 6px;
}
.wl__field > span:not(.wl__select),
.wl__field legend {
  float: none;
  width: auto;
  margin: 0;
  padding: 0;
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  line-height: 1.4;
  color: var(--fg-strong);
}
.wl__field input:not([type='checkbox']),
.wl__field select {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  margin: 0;
  font: inherit;
  font-size: var(--fs-sm);
  line-height: 1.4;
  color: var(--fg-1);
  background-color: #fff;
  border: 1px solid var(--border-dark);
  border-radius: var(--r-lg);
  padding: 0 12px;
}
.wl__field input:not([type='checkbox']):focus,
.wl__field select:focus {
  outline: none;
  border-color: var(--violet-300);
  box-shadow: 0 0 0 3px var(--violet-50);
}
.wl__select {
  position: relative;
  display: block;
}
.wl__select select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 40px;
  cursor: pointer;
}
.wl__select select:invalid,
.wl__select select:has(option[value='']:checked) {
  color: var(--fg-muted);
}
.wl__select option {
  color: var(--fg-1);
}
.wl__caret {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--fg-3);
  pointer-events: none;
}
.wl__error {
  font-size: var(--fs-sm);
  color: var(--error);
  background: var(--error-50);
  border-radius: var(--r-lg);
  padding: var(--space-3);
}
.wl__checks {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.wl__check {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--fs-sm);
  color: var(--fg-strong);
  border: 1px solid var(--border-light);
  border-radius: var(--r-full);
  padding: 7px 12px;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
}
.wl__check:has(input:checked) {
  border-color: var(--violet-300);
  background: var(--violet-25);
}
.wl__check input {
  width: 14px;
  height: 14px;
  margin: 0;
  padding: 0;
  flex-shrink: 0;
  accent-color: var(--violet-500);
}
.wl__submit {
  width: 100%;
  margin-top: var(--space-2);
}
.wl__submit:disabled {
  opacity: 0.7;
  cursor: wait;
}
.wl__fine {
  margin: var(--space-3) 0 0;
  font-size: var(--fs-xs);
  color: var(--fg-3);
  text-align: center;
}
.wl__done {
  text-align: center;
  padding: var(--space-10) var(--space-4);
}
.wl__done h3 {
  font-size: var(--fs-2xl);
  font-weight: var(--fw-bold);
  color: var(--fg-1);
}
.wl__done p {
  color: var(--fg-2);
  margin: 0;
}
@media (max-width: 860px) {
  .wl {
    padding: var(--space-14) var(--space-4);
  }
  .wl__inner {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }
  .wl__title {
    font-size: var(--fs-2xl);
  }
  .wl__card {
    padding: var(--space-6);
  }
  .wl__grid {
    grid-template-columns: 1fr;
  }
}
</style>
