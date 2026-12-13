<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      :trustText="PLAN_LINE"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals label="Trusted by leading organisations" showTrustBadges class="page-component-item" />

    <section id="why-conditional-logic" class="cl-intro page-component-item">
      <SectionHeader eyebrow="Why use it" :title="introTitle" :description="introBody" spacing="none" />
      <p class="cl-more">
        New to rules? Read
        <NuxtLink to="/blog/what-is-conditional-logic-how-to-use-it/">what conditional logic is, with examples</NuxtLink
        >. Choosing a tool?
        <NuxtLink to="/blog/best-form-builders-with-conditional-logic/"
          >Compare form builders with conditional logic</NuxtLink
        >
        on rule depth, price and free plans.
      </p>
    </section>

    <StickyStepsSection
      id="how-to-add-conditional-logic"
      badge="How to"
      heading="How to add conditional logic to a form"
      description="Every rule has two parts: IF a condition is true, THEN do something. You build both from drop-downs in the form builder."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="See it work" :title="rowsTitle" :rows="rows" class="page-component-item" />

    <CardGrid
      id="actions"
      eyebrow="Actions"
      description="A rule can run one action or several at once. These are all the things it can do."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="actionsTitle"
      :cards="actionCards"
      class="page-component-item"
    />

    <section id="conditions" class="cl-conditions page-component-item">
      <SectionHeader
        eyebrow="Conditions and operators"
        :title="conditionsTitle"
        description="What you can check depends on the type of question. Rules point to the field itself, not its label, so renaming a question never breaks them."
      />
      <div class="cl-conditions__grid">
        <dl class="cl-ops">
          <div v-for="op in operators" :key="op.type" class="cl-ops__row">
            <dt>{{ op.type }}</dt>
            <dd>{{ op.ops }}</dd>
          </div>
        </dl>
        <div class="cl-combine">
          <h3>Combine and compare</h3>
          <ul>
            <li>
              <strong>AND</strong> means every condition must be true. <strong>OR</strong> means any one is enough.
            </li>
            <li>
              Use <strong>Add Group</strong> to mix them, such as plan is Business AND (country is Germany OR country is
              France).
            </li>
            <li>
              Type <strong>@</strong> to compare an answer with another field or a variable instead of a fixed value.
            </li>
            <li>
              Values passed in the form link can drive rules too, through
              <NuxtLink to="/features/pre-fill-fields/">pre-filled fields</NuxtLink>.
            </li>
          </ul>
          <a :href="HELP_GROUPS_URL" class="cl-combine__link">Read the guide to grouped rules</a>
        </div>
      </div>
    </section>

    <section id="ai" class="cl-ai page-component-item">
      <div class="cl-ai__card">
        <span class="cl-ai__eyebrow">Create with AI</span>
        <h2 class="cl-ai__title">Write rules in plain words</h2>
        <p>
          Got a long form with many rules? Click <strong>Create with AI</strong> in the rules panel and describe what
          should happen, for example show the company fields when someone picks Business. Each rule comes back as a
          suggestion you accept or reject, and clashing rules are flagged.
        </p>
        <NuxtLink to="/build-conditional-logic-forms-with-ai/" class="cl-ai__link">
          See how AI writes conditional logic from a prompt <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Templates"
      description="These templates already have working rules. Open one to see how each rule is built, then change it to fit your form."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <div id="compare" class="cl-compare page-component-item">
      <ComparisonTable
        eyebrow="Compare"
        description="Google Forms and Microsoft Forms can branch, but only from one answer to the next section or question."
        colUs="Formester"
        colThem="Google Forms"
        colThem2="Microsoft Forms"
        :title="compareTitle"
        :rows="compareRows"
      />
      <p class="cl-compare-more">
        Staying on Google Forms? Here is how to
        <NuxtLink to="/blog/how-to-add-conditional-questions-in-google-forms/"
          >add conditional questions in Google Forms</NuxtLink
        >. Ready to switch? Formester imports a Google Form with its section jumps, see the
        <NuxtLink to="/google-forms-alternative/">Google Forms alternative</NuxtLink>. Coming from Typeform or Jotform?
        Compare Formester as a <NuxtLink to="/typeform-alternative/">Typeform alternative</NuxtLink> or a
        <NuxtLink to="/jotform-alternative/">Jotform alternative</NuxtLink>.
      </p>
    </div>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      :badge="PLAN_LINE"
      heading="Build a form that adapts to everyone"
      description="Add a rule, choose what happens, preview every path and publish."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/features/conditional-logic/'
const HELP_URL = 'https://help.formester.com/en/article/conditional-logic-m1mges/'
const HELP_GROUPS_URL = 'https://help.formester.com/en/article/grouped-rules-1028wc4/'
const META_TITLE = 'Form Builder with Conditional Logic (No Code) | Formester'
const META_DESCRIPTION =
  "Show, hide or skip questions based on each answer. Formester's form builder with conditional logic adds AND/OR rules, calculations and custom endings. No code."

// Plan gate for form logic. Every plan mention on this page reads from these constants,
// so moving conditional logic to another plan is a one-place edit (hero badge + trust line,
// FAQ answer, closing CTA badge, SoftwareApplication offer).
const PLAN_NAME = 'Personal'
const PLAN_PRICE = '12'
const PLAN_LINE = `Available on the ${PLAN_NAME} plan, from $${PLAN_PRICE}/mo billed yearly`
const PLAN_FAQ_ANSWER = `In Formester, form logic is part of the ${PLAN_NAME} plan and up, from $${PLAN_PRICE}/mo billed yearly. The Free plan gives you unlimited forms and responses, and its workflows include a Condition step that sends each submission down a different path, such as a different email or webhook.`

// Hero. Mockup kept from the previous version of the page.
const heroMockupHtml =
  "\u003Cstyle>.cl-opt{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;border-radius:999px;padding:5px 11px;border:1px solid #eaecf0;color:#697586;}.cl-opt .cl-dot{width:10px;height:10px;border-radius:50%;border:2px solid #d0d5dd;flex-shrink:0;}.cl-yes{border-color:#6434d0;background:#f0ebfa;color:#101828;animation:clYes 5s infinite;}.cl-yes .cl-dot{border-color:#6434d0;border-width:3px;animation:clDotYes 5s infinite;}.cl-no{animation:clNo 5s infinite;}.cl-no .cl-dot{animation:clDotNo 5s infinite;}.cl-field{display:grid;grid-template-rows:1fr;opacity:1;animation:clField 5s ease-in-out infinite;}.cl-field>div{overflow:hidden;min-height:0;}.cl-rule{animation:clRule 5s infinite;}@keyframes clYes{0%,40%,100%{border-color:#6434d0;background:#f0ebfa;color:#101828;}52%,88%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotYes{0%,40%,100%{border-color:#6434d0;border-width:3px;}52%,88%{border-color:#d0d5dd;border-width:2px;}}@keyframes clNo{0%,40%{border-color:#eaecf0;background:#fff;color:#697586;}52%,88%{border-color:#6434d0;background:#f0ebfa;color:#101828;}100%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotNo{0%,40%{border-color:#d0d5dd;border-width:2px;}52%,88%{border-color:#6434d0;border-width:3px;}100%{border-color:#d0d5dd;border-width:2px;}}@keyframes clField{0%,40%,100%{grid-template-rows:1fr;opacity:1;}52%,88%{grid-template-rows:0fr;opacity:0;}}@keyframes clRule{0%,40%,100%{opacity:1;}52%,88%{opacity:.3;}}@media (prefers-reduced-motion:reduce){.cl-yes,.cl-no,.cl-field,.cl-rule,.cl-yes .cl-dot,.cl-no .cl-dot{animation:none !important;}}\u003C/style><div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>app.formester.com · Logic</span></div><div style='padding:16px 16px 18px;text-align:left;'><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:7px;'>Rule</div><div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:#fbfaff;border:1px solid #eee9fb;border-radius:10px;padding:11px 12px;'><span style='font-size:11px;font-weight:700;color:#472594;'>IF</span><span style='font-size:11px;font-weight:600;color:#101828;background:#fff;border:1px solid #eaecf0;border-radius:6px;padding:3px 8px;'>Existing customer</span><span style='font-size:11px;color:#697586;'>is</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Yes</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:11px;font-weight:700;color:#472594;'>SHOW</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Account ID</span></div><div style='height:1px;background:#f2f4f7;margin:15px 0;'></div><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:10px;'>What respondents see</div><div style='display:flex;flex-direction:column;gap:11px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:8px;'>Are you an existing customer?</div><div style='display:flex;gap:8px;'><span class='cl-opt cl-yes'><span class='cl-dot'></span>Yes</span><span class='cl-opt cl-no'><span class='cl-dot'></span>No</span></div></div><div class='cl-field'><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;background:#fbfaff;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Account ID</div><div style='font-size:13px;color:#101828;'>FM-4827</div></div></div></div></div></div>"
const heroBadge = { text: 'Conditional logic', tag: PLAN_NAME, link: '#how-to-add-conditional-logic' }
const heroTitle = [
  { text: 'Form builder with ', highlight: false, color: '#475467', bold: false },
  { text: 'conditional logic', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Forms that adapt to every answer. Formester is a form builder with conditional logic: show, hide or skip questions based on what people choose, using rules you pick from drop-downs. No code.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Start Building', type: 'Primary', showArrow: true },
  { link: 'https://youtu.be/ZDU-YOyvXEU', text: 'Watch demo', type: 'Secondary', showArrow: false },
]

// Section: why. Replaces the old six benefit cards, which repeated each other.
const introTitle = [
  { text: 'Ask only what ', highlight: false, color: '#475467', bold: false },
  { text: 'applies to each person', highlight: true, color: '#475467', bold: false },
]
const introBody =
  "People give up on forms when they scroll past questions that don't apply to them. With rules, a new customer never sees the account questions, and a survey skips the pages that don't fit. The form gets shorter for each person, and your responses only hold answers that matter."

// Section: how to. Steps follow the app UI (Advanced tab > Conditional logic and rules).
// Real screenshots of the current app (demo data), stored in the CMS folder Feature-pages/conditional-logic.
const STEP_SHOTS = {
  open: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/5fe6a7a426a1c75b_conditional-logic-advanced-tab.webp',
    width: 1440,
    height: 900,
    alt: 'Formester form builder Advanced tab with Conditional logic and rules at the top of the list',
  },
  condition: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/df1ce6faf452cc79_conditional-logic-and-or-group.webp',
    width: 1440,
    height: 1308,
    alt: 'Rule editor: if existing customer is Yes AND a group where company size is greater than 50 OR department is Billing, then make the billing fields required',
  },
  actions: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/30e4f6257c2c6ba4_conditional-logic-rule-show-field.webp',
    width: 1440,
    height: 808,
    alt: 'One rule with two actions: if existing customer is Yes, show Account ID and make it required',
  },
  publish: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/61c32ce204c26a38_conditional-logic-live-form-before-after.webp',
    width: 1440,
    height: 888,
    alt: 'Live form side by side: answering No hides Account ID, answering Yes reveals the required Account ID field',
  },
}
const stepShot = (shot) =>
  shot
    ? `<img src='${shot.src}' alt='${shot.alt}' width='${shot.width}' height='${shot.height}' loading='lazy' class='cl-step-img' />`
    : ''
const howButtons = [
  { link: SIGN_UP_URL, text: 'Start Building', type: 'Primary', showArrow: true },
  { link: HELP_URL, text: 'Read the setup guide', type: 'Secondary', showArrow: false },
]
const howSteps = [
  {
    title: 'Open Conditional logic and rules',
    description:
      'Open your form in the builder, go to the Advanced tab and click Conditional logic and rules. Then click Add Rule.',
    rawHtml: stepShot(STEP_SHOTS.open),
  },
  {
    title: 'Add a condition',
    description:
      'Pick a question, an operator such as is equal to or contains, and a value. Add more conditions with AND or OR, or put some in a group.',
    rawHtml: stepShot(STEP_SHOTS.condition),
  },
  {
    title: 'Choose the actions',
    description:
      'Pick what happens when the condition is true: show or hide a field, skip to a page, make a question required, and more. One rule can run several actions.',
    rawHtml: stepShot(STEP_SHOTS.actions),
  },
  {
    title: 'Preview and publish',
    description:
      'Preview the form and answer it a few different ways to check every path. Then publish and share the link.',
    rawHtml: stepShot(STEP_SHOTS.publish),
  },
]

// Section: three visual examples (kept from the previous page; kicker on the hide row fixed).
const rowsTitle = [
  { text: 'Three ways logic', highlight: false, color: '#475467', bold: false },
  { text: 'reshapes a form', highlight: true, color: '#475467', bold: false },
]
const rows = [
  {
    kicker: 'Branching',
    title: 'Skip to the right page',
    body: "Send respondents past pages that don't apply to them, so a long survey becomes a short, tailored one.",
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;'><div style='display:flex;align-items:center;gap:8px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Page 1</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;position:relative;'></span><span style='font-size:11px;color:#98a2b3;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 12px;text-decoration:line-through;'>Page 2</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;'></span><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Page 3</span></div><div style='margin-top:9px;font-size:11px;color:#472594;text-align:center;'>Page 2 skipped for this answer</div></div>",
  },
  {
    kicker: 'Reveal',
    title: 'Reveal follow-up questions',
    body: 'When an answer needs more detail, show the follow-up only then, instead of cluttering the form for everyone.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;display:flex;justify-content:space-between;'><span>Did this solve your issue?</span><span style='font-weight:600;color:#d92d20;'>No</span></div><div style='display:flex;align-items:center;gap:7px;font-size:11px;color:#472594;padding-left:8px;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2'><path d='M12 5v14M5 12l7 7 7-7'/></svg>reveals</div><div style='border:1px solid #6434d0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;box-shadow:0 0 0 4px #f0ebfa;'>What went wrong?</div></div>",
  },
  {
    kicker: 'Show and hide',
    title: "Hide what doesn't apply",
    body: "Pick the conditions and choose which fields to hide. Respondents only see what's meant for them.",
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#101828;'><span style='width:30px;height:18px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Company size&nbsp;·&nbsp;<span style='color:#027a48;font-weight:600;'>shown</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#697586;'><span style='width:30px;height:18px;border-radius:999px;background:#e4e7ec;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>VAT number&nbsp;·&nbsp;hidden</div></div>",
  },
]

// Section: every action type. Source: formester-app lib/ai/rule_actions.rb (see capability-audit.md).
const actionsTitle = [
  { text: 'Everything a rule ', highlight: false, color: '#475467', bold: false },
  { text: 'can do', highlight: true, color: '#475467', bold: false },
]
const actionCards = [
  {
    tag: 'Show / hide',
    tagColor: 'violet',
    title: 'Show or hide fields and pages',
    body: 'Show a question only when it applies, or hide a whole page. Headings, images and payment fields can be shown or hidden too.',
  },
  {
    tag: 'Skip',
    tagColor: 'blue',
    title: 'Skip to a page or ending',
    body: 'When someone clicks Next, send them to a later page or straight to a thank-you page.',
  },
  {
    tag: 'Required',
    tagColor: 'green',
    title: 'Make a question required',
    body: 'Require an answer only in some cases, such as asking for a reason when someone picks Other.',
  },
  {
    tag: 'Validation',
    tagColor: 'amber',
    title: 'Show a custom error message',
    body: 'Stop the respondent with your own message while a condition is true, such as when two emails do not match.',
  },
  {
    tag: 'Options',
    tagColor: 'rose',
    title: 'Hide answer options',
    body: "Remove choices that don't fit from a dropdown, checkbox or multiple choice question, or rows and columns in a matrix.",
  },
  {
    tag: 'Endings',
    tagColor: 'violet',
    title: 'Show a different thank-you page',
    body: 'Send each person to the ending that fits their answers. Each ending can redirect to its own URL, like a booking page.',
  },
  {
    tag: 'Screen out',
    tagColor: 'blue',
    title: "Don't save the response",
    body: "Send people who don't qualify to an ending and turn on Don't save response, so the entry is never stored.",
  },
  {
    tag: 'Calculations',
    tagColor: 'green',
    title: 'Keep running totals and scores',
    body: 'Add, subtract, multiply or divide a variable as people answer, then show the result or use it as a payment amount.',
    link: '/features/calculating-fields/',
    linkText: 'Calculation fields',
  },
  {
    tag: 'Emails',
    tagColor: 'amber',
    title: 'Send emails based on answers',
    body: 'Notify the right teammate, or send the respondent an autoresponder only when their answers match a rule.',
    link: '/features/email-notification-for-form-submission/',
    linkText: 'Email notifications',
  },
]

// Section: operators by field type. Source: form-initials.json clauses (capability-audit.md).
const conditionsTitle = [
  { text: 'Conditions you can ', highlight: false, color: '#475467', bold: false },
  { text: 'check', highlight: true, color: '#475467', bold: false },
]
const operators = [
  {
    type: 'Text, email, URL, address, date and time',
    ops: 'is equal to, is not equal to, contains, does not contain, is empty, is filled',
  },
  {
    type: 'Numbers, calculations, quiz score and variables',
    ops: 'equal to, not equal to, greater than, less than, at least, at most',
  },
  { type: 'Star and scale ratings', ops: 'equal to, not equal to, greater than, less than, is empty, is filled' },
  { type: 'Multiple choice and dropdown', ops: 'is equal to, is not equal to, is empty, is filled' },
  { type: 'Checkboxes and multi-select', ops: 'the same, plus contains and does not contain' },
  { type: 'Email or phone with verification on', ops: 'is verified' },
]

// Section: templates whose public form ships real rules (template_rules.json, all 200).
const templatesTitle = [
  { text: 'Templates with ', highlight: false, color: '#475467', bold: false },
  { text: 'logic built in', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Orders',
    tagColor: 'violet',
    title: 'Bakery product order form',
    body: "Hides fields that don't apply and adds each item to a running total. Some rules use OR to match any of several answers.",
    link: '/templates/bakery-product-order-form-12962/',
    linkText: 'Open the bakery order form',
  },
  {
    tag: 'Payments',
    tagColor: 'green',
    title: 'Stripe online food order form',
    body: 'Adds each dish to a variable, and that total is what Stripe charges.',
    link: '/templates/stripe-online-food-order-form-21581/',
    linkText: 'Open the food order form',
  },
  {
    tag: 'Applications',
    tagColor: 'blue',
    title: 'Security job application form',
    body: "Shows follow-up questions based on earlier answers and skips pages that don't apply to the applicant.",
    link: '/templates/security-job-application-form-17394/',
    linkText: 'Open the job application',
  },
  {
    tag: 'Surveys',
    tagColor: 'amber',
    title: 'Product feedback survey',
    body: 'Skips to different pages based on earlier answers, so each person gets a shorter survey.',
    link: '/templates/product-feedback-survey-703/',
    linkText: 'Open the feedback survey',
  },
  {
    tag: 'Reports',
    tagColor: 'rose',
    title: 'Construction daily report',
    body: "Shows an extra field when it's needed and makes it required, so that detail can't be skipped.",
    link: '/templates/construction-daily-report-template/',
    linkText: 'Open the daily report',
  },
  {
    tag: 'Orders',
    tagColor: 'violet',
    title: 'Customizable T-shirt order form',
    body: "Hides fields that don't match the options a customer picked, using OR conditions.",
    link: '/templates/customizable-tshirt-order-form-12955/',
    linkText: 'Open the T-shirt order form',
  },
]

// Section: comparison. Competitor facts from vendor help pages (competitor-facts.md, checked 13 Dec 2026).
const compareTitle = [
  { text: 'Formester vs Google Forms and ', highlight: false, color: '#475467', bold: false },
  { text: 'Microsoft Forms', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Show or hide a single question',
    us: 'Yes',
    them: 'No, whole sections only',
    them2: 'Only by branching past it',
  },
  {
    feature: 'Where a jump can go',
    us: 'Any later page or ending',
    them: 'Another section, or submit',
    them2: 'A later question, or the end',
  },
  {
    feature: 'Questions that can trigger logic',
    us: 'Text, number, choice, rating, date and more',
    them: 'Multiple choice and dropdown only',
    them2: 'One branch per answer option',
  },
  { feature: 'Combine conditions with AND / OR', us: 'Yes, with nested groups', them: 'No', them2: 'No' },
  {
    feature: 'Running totals and prices',
    us: 'Calculation field and variables',
    them: 'Quiz scoring only',
    them2: 'Quiz scoring only',
  },
  {
    feature: 'Different ending per answer',
    us: 'Yes, and each can redirect',
    them: 'One confirmation message',
    them2: 'One thank-you message',
  },
]

const testimonialsHeading = [
  { text: 'Teams build smarter forms with Formester', highlight: false, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      "I'm migrating my forms from Paperform, where I've been a user for over 4 years. Loving the software so far! I've already replaced Paperform form embeds & popups on my sites & my husband's websites with Formester forms",
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      "Formester is simple enough for non-developers and sophisticated enough for developers. I'd say being able to choose between simplicity and complexity is one of this product's strengths. In addition, the founder is available to answer questions and doubts, which does not happen every day.",
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester is really easy to use and an exceptional alternative for Typeform. We use it for call for papers, lead registrations, feedback and surveys and it cannot be simpler.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'I was searching for a long time for a product I could use to send newsletters and surveys to my database. I tried so many different types of software and I found many of them difficult to use and slow to learn how to operate. But Formester was super easy to set up, and the usability is seamless! I highly recommend!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester is one of the best underrated survey tools out there… It’s extremely customizable… Their support is awesome… I absolutely recommend this to anyone looking for an alternative to the usual form creators.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'I use Formester for my form-building needs and I’m thoroughly impressed. The platform is rich with features… What really sets them apart is their exceptional customer service (responses typically within 10 minutes). The pricing is also very reasonable… Highly recommended!\n',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
      },
    },
  },
]

const faqTitle = [{ text: 'Conditional logic FAQs', highlight: false, color: '#475467', bold: false }]
// Visible FAQ and FAQPage JSON-LD are both built from this array.
const faqList = [
  {
    id: 1,
    header: 'What is a conditional logic form?',
    body: 'It is a form that changes based on the answers people give. It shows, hides or skips questions, so each respondent sees only what applies to them.',
  },
  {
    id: 2,
    header: 'How do I create a form with conditional logic?',
    body: 'Open your form in the Formester builder, go to the Advanced tab and click "Conditional logic and rules". Add a rule, set the condition (question, operator and value), pick one or more actions, then preview and publish.',
  },
  {
    id: 3,
    header: 'What can conditional logic do in Formester?',
    body: 'Show or hide fields and pages, skip to a later page or ending, make a question required, show a custom error message, hide answer options, send people to a different thank-you page, screen out responses without saving them, keep running totals, and send emails based on answers.',
  },
  {
    id: 4,
    header: 'Can I combine multiple conditions with AND and OR?',
    body: 'Yes. Choose AND when every condition must be true, or OR when any one is enough. Use groups to mix both in one rule, and compare an answer with another field instead of a fixed value.',
  },
  {
    id: 5,
    header: 'Can I redirect people based on their answers?',
    body: 'Yes. Use a rule to send each person to a different thank-you page, and set that ending to redirect to a URL, such as a booking page or a pricing page.',
  },
  {
    id: 6,
    header: 'Do fields hidden by logic still collect data?',
    body: 'No. Answers in questions hidden by your rules are cleared before submission, so they never reach your responses, emails or PDFs. A field you mark as Hidden to pass values in the form link is different: it does collect data, and it can drive your rules.',
  },
  {
    id: 7,
    header: 'Does renaming a question break my rules?',
    body: 'No. Rules point to the question itself, not its label, so you can rename or reword questions freely.',
  },
  {
    id: 8,
    header: 'Which free form builder has conditional logic?',
    body: PLAN_FAQ_ANSWER,
  },
  {
    id: 9,
    header: 'Can Google Forms do conditional logic?',
    body: 'Partly. Google Forms can send people to a different section based on their answer, but only from multiple choice and dropdown questions. It cannot show or hide a single question or combine conditions.',
  },
  {
    id: 10,
    header: 'Does Microsoft Forms have conditional logic?',
    body: 'Yes, as branching. For each answer option you pick which question comes next, or the end of the form. Branches can only go to a later question.',
  },
  {
    id: 11,
    header: 'Does it work on payment forms?',
    body: 'Yes. Hide payment fields that do not apply and the first visible one charges. A calculation field or a variable can set the total.',
  },
  {
    id: 12,
    header: 'Do I need to code anything?',
    body: 'No. You pick conditions and actions from drop-downs, or describe the rule in plain words and let AI build it.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Start Building', type: 'Primary', showArrow: true },
  { link: '/pricing/', text: 'See pricing', type: 'White', showArrow: false },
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
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://formester.com/features/' },
      { '@type': 'ListItem', position: 3, name: 'Conditional logic', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: {
      '@type': 'Offer',
      name: `${PLAN_NAME} plan`,
      price: PLAN_PRICE,
      priceCurrency: 'USD',
      description: PLAN_LINE,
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

<style>
/* Raw-HTML hero mockup and step screenshots: unscoped, namespaced. */
.hero-v2__media:has(.cl-opt) {
  min-width: 0;
}
.cl-step-img {
  display: block;
  width: 100%;
  max-width: 520px;
  height: auto;
  margin-top: 16px;
  border-radius: 12px;
  border: 1px solid #eaecf0;
  background: #fff;
}
</style>

<style scoped>
.cl-intro {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.cl-intro :deep(.sh__desc) {
  max-width: 760px;
  margin-left: auto;
  margin-right: auto;
}
.cl-more {
  max-width: 760px;
  margin: var(--space-4) auto 0;
  text-align: center;
  color: var(--gray-600, #475467);
  font-size: 15px;
}
.cl-more a,
.cl-compare-more a,
.cl-conditions a {
  color: var(--violet-600, #6941c6);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.cl-conditions {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.cl-conditions__grid {
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: var(--space-6);
  align-items: start;
}
.cl-ops {
  margin: 0;
  border: 1px solid #eaecf0;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
}
.cl-ops__row {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: var(--space-4);
  padding: 14px 18px;
  border-top: 1px solid #eaecf0;
}
.cl-ops__row:first-child {
  border-top: 0;
}
.cl-ops dt {
  font-weight: 600;
  color: #101828;
  font-size: 15px;
}
.cl-ops dd {
  margin: 0;
  color: var(--gray-600, #475467);
  font-size: 15px;
}
.cl-combine {
  border: 1px solid #e9d7fe;
  background: #f9f5ff;
  border-radius: 16px;
  padding: 20px 22px;
}
.cl-combine h3 {
  font-size: 18px;
  font-weight: 600;
  color: #101828;
  margin: 0 0 10px;
}
.cl-combine ul {
  margin: 0 0 14px;
  padding-left: 18px;
  color: var(--gray-600, #475467);
  font-size: 15px;
  line-height: 1.6;
}
.cl-combine li + li {
  margin-top: 8px;
}

.cl-ai {
  background: #fff;
  padding: 0 var(--space-6) var(--space-16);
}
.cl-ai__card {
  max-width: 880px;
  margin: 0 auto;
  border-radius: 20px;
  padding: 32px;
  background: linear-gradient(135deg, #f4efff 0%, #eff8ff 100%);
  border: 1px solid #e9d7fe;
}
.cl-ai__eyebrow {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  color: #6434d0;
  background: #fff;
  border-radius: 999px;
  padding: 4px 12px;
}
.cl-ai__title {
  font-size: 28px;
  line-height: 1.25;
  font-weight: 600;
  color: #101828;
  margin: 12px 0 10px;
}
.cl-ai__card p {
  color: var(--gray-600, #475467);
  font-size: 16px;
  line-height: 1.6;
  margin: 0 0 14px;
}
.cl-ai__link {
  color: #6434d0;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.cl-compare {
  background: var(--gray-25, #fcfcfd);
}
.cl-compare :deep(.cmp-section) {
  background: transparent;
}
.cl-compare-more {
  margin: calc(-1 * var(--space-10)) auto 0;
  padding: 0 var(--space-6) var(--space-16);
  max-width: 880px;
  text-align: center;
  font-size: 15px;
  line-height: 1.7;
  color: var(--gray-600, #475467);
}

@media (max-width: 860px) {
  .cl-conditions__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 600px) {
  /* Comparison: stacked cards instead of a sideways-scrolling 4-column table. */
  .cl-compare :deep(.cmp-table--wide) {
    min-width: 0;
  }
  .cl-compare :deep(.cmp-table thead) {
    display: none;
  }
  .cl-compare :deep(.cmp-table tr) {
    display: block;
    padding: 14px 16px;
    border-bottom: 1px solid var(--gray-200);
  }
  .cl-compare :deep(.cmp-table tr:last-child) {
    border-bottom: none;
  }
  .cl-compare :deep(.cmp-table td) {
    display: grid;
    grid-template-columns: 104px minmax(0, 1fr);
    gap: 10px;
    padding: 4px 0;
    border-bottom: none;
    background: none;
  }
  .cl-compare :deep(.cmp-table td.cmp-feat) {
    display: block;
    font-weight: 600;
    padding-bottom: 8px;
  }
  .cl-compare :deep(.cmp-table td:nth-child(n + 2))::before {
    font-size: 12px;
    font-weight: 600;
    color: var(--gray-500, #667085);
  }
  .cl-compare :deep(.cmp-table td:nth-child(2))::before {
    content: 'Formester';
    color: #6434d0;
  }
  .cl-compare :deep(.cmp-table td:nth-child(3))::before {
    content: 'Google Forms';
  }
  .cl-compare :deep(.cmp-table td:nth-child(4))::before {
    content: 'Microsoft Forms';
  }
  .cl-ops__row {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }
  .cl-ai__card {
    padding: 24px 20px;
  }
  .cl-ai__title {
    font-size: 24px;
  }
}
</style>
