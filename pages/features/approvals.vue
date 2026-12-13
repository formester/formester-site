<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Workflows and approvals are on every plan, including Free"
      :mockupHtml="heroMockupHtml"
      blobColorA="#ecfdf3"
      blobColorB="#f5eeff"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="How it works"
      heading="How the form builder with approvals works"
      description="The form, the approver, and what happens after the decision all live in one workflow, so no request gets lost between apps."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="multi-level-approvals"
      eyebrow="Multi-level and sequential approvals"
      description="Most requests need more than one yes. Ask approvers in a set order, send only big requests up a level, or require everyone to agree."
      :title="patternsTitle"
      :rows="patternRows"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="The Approval step"
      description="Approvers shouldn’t need a login or a hunt for context to make a call. One step on the canvas sets who decides, what they can choose, and what they see."
      background="var(--gray-25, #fcfcfd)"
      :title="settingsTitle"
      :mockHtml="settingsMockHtml"
      :pins="settingsPins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Before and after the decision"
      description="The Approval step sits on the same canvas as every other workflow step. That means the work around the approval can run on its own too."
      columns="3"
      :title="aroundTitle"
      :cards="aroundCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Approval form templates"
      description="A working example is quicker to adjust than a blank canvas. Each template comes with the request form and the approval workflow. Swap in your own approvers and publish. PDF attachments need the Business plan."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <p class="ap-more">
      See all
      <NuxtLink to="/workflow-templates/categories/approvals/">approval workflow templates</NuxtLink>, or read how
      <NuxtLink to="/features/workflows/">Formester workflows</NuxtLink> handle email, AI, waits, and webhooks.
    </p>

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="ap-more ap-more--after-faq">
      Approving requests that include health information? Read about our
      <NuxtLink to="/hipaa-compliant-form-builder/">HIPAA compliant form builder</NuxtLink>.
    </p>

    <CtaDark
      badge="Workflows are on every plan"
      heading="Set up your first approval form today"
      description="Start from an approval template, add your approvers, and test it on a real submission before it goes live."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { ACCENTS } from '@/constants/workflow-steps'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/features/approvals/'
const META_TITLE = 'Form Builder with Approvals: Approval Forms | Formester'
const META_DESCRIPTION =
  'A form builder with approvals. Send requests to one approver or several, in order or all at once, with Approve and Reject buttons by email. Free to start.'

const GREEN = ACCENTS.approval
const RED = { fg: '#b42318', bg: '#fef3f2' }
const AMBER = ACCENTS.logic

const pill = (text, { fg, bg }) =>
  `<span style='display:inline-block;font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const button = (text, color) =>
  `<span style='display:inline-block;font-size:12px;font-weight:600;color:#fff;background:${color};border-radius:8px;padding:8px 16px;'>${text}</span>`
const answerRow = (label, value) =>
  `<div style='display:flex;justify-content:space-between;gap:12px;font-size:12px;padding:7px 0;border-bottom:1px solid #f2f4f7;'><span style='color:#697586;'>${label}</span><span style='color:#101828;font-weight:500;text-align:right;'>${value}</span></div>`

const node = (accent, label, detail, glyph) => {
  const a = ACCENTS[accent] || accent
  return `<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:10px;padding:9px 11px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><span style='flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:${a.bg};color:${a.fg};font-size:13px;font-weight:700;'>${glyph}</span><span style='display:flex;flex-direction:column;min-width:0;'><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.3;'>${label}</span><span style='font-size:11px;color:#697586;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>${detail}</span></span></div>`
}
const connector = `<div style='width:2px;height:14px;background:#d0d5dd;margin:0 auto;'></div>`
// A narrow node for rows of three side by side: no icon, and the text wraps so it fits a phone screen.
const miniNode = (accent, label, detail) => {
  const a = ACCENTS[accent] || accent
  return `<div style='background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:9px;padding:7px 8px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><div style='font-size:11px;font-weight:600;color:#101828;line-height:1.3;'>${label}</div><div style='font-size:10px;color:#697586;line-height:1.35;overflow-wrap:anywhere;'>${detail}</div></div>`
}
const branchLabel = (text, color) =>
  `<div style='text-align:center;line-height:1;'><span style='font-size:10px;font-weight:600;color:${color};background:#fff;border:1px solid #eaecf0;border-radius:999px;padding:2px 8px;'>${text}</span></div>`
const card = (inner, maxWidth = 520) =>
  `<div style='max-width:${maxWidth}px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:8px;text-align:left;'>${inner}</div>`

// Hero: the email an approver gets, with the answers and one button per outcome.
const heroMockupHtml = `<div style='max-width:500px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;text-align:left;'><div style='padding:14px 18px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><div style='font-size:11px;color:#697586;'>From: finance@yourcompany.com</div><div style='font-size:14px;font-weight:600;color:#101828;margin-top:4px;'>Approval needed: purchase request from Maya Patel</div></div><div style='padding:18px;'><p style='font-size:13px;color:#344054;margin:0 0 10px;'>Hi Daniel, please review this request.</p>${answerRow('Item', '2 standing desks')}${answerRow('Vendor', 'Office Supply Co.')}${answerRow('Total', '$1,240')}${answerRow('Needed by', 'Jan 15')}<div style='display:flex;gap:8px;margin-top:16px;'>${button('Approve', '#067647')}${button('Reject', '#dc2626')}</div></div></div>`

const heroBadge = { text: 'Approvals', tag: 'Workflows', link: null }
const heroTitle = [
  { text: 'Form builder with approvals ', highlight: false, color: '#475467', bold: false },
  { text: 'that reach the right person', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Requests sit in inboxes when nobody knows who signs off. With Formester, each approver gets an email with Approve and Reject buttons, and the workflow waits for the answer. Ask one person, a manager and then finance in order, or a group where everyone has to agree. No code and no second tool.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '#how-it-works', text: 'See how it works', type: 'Secondary', showArrow: false },
]

const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howButtons = [{ link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true }]
const howSteps = [
  {
    title: 'Build the request form',
    description:
      'Make a manager approval form for leave, expenses, invoices, or purchases with the drag-and-drop builder, or start from an approval template. Ask for anything the approver needs to decide, like the amount and the reason.',
    rawHtml: stepCard(node('trigger', 'Form submitted', 'Purchase request form', '&#9889;')),
  },
  {
    title: 'Add an Approval step',
    description:
      'Open the workflow canvas and drop in an Approval step. List the approvers: type an email, pick a teammate, or use an answer from the form, such as a Manager email field. Then pick the Gmail, Outlook, or SMTP account the request is sent from.',
    rawHtml: stepCard(
      `<div style='font-size:11px;color:#697586;'>Approvers</div><div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('daniel@yourcompany.com', ACCENTS.email)}${pill('@Manager email', ACCENTS.trigger)}</div>`,
    ),
  },
  {
    title: 'The approver decides from email',
    description:
      'They click a button in the email and confirm on a short web page, with a comment if they want to add one. They don’t need a Formester account.',
    rawHtml: stepCard(
      `<div style='font-size:12px;color:#101828;'>Your response</div><div>${pill('Approve', GREEN)}</div><div style='font-size:12px;color:#697586;border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;'>Fine, but order from the usual vendor next time.</div>`,
    ),
  },
  {
    title: 'Each answer runs its own path',
    description:
      'Approve and Reject are separate branches on the canvas. On approval, email finance. On rejection, email the requester with the approver’s comment.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('Approve &rarr; Email finance', GREEN)}${pill('Reject &rarr; Email requester', RED)}</div>`,
    ),
  },
]

const settingsTitle = [
  { text: 'Everything about the approval, ', highlight: false, color: '#475467', bold: false },
  { text: 'in one step', highlight: true, color: '#475467', bold: false },
]
const settingsMockHtml = `<div style='max-width:360px;margin:0 auto;background-color:#fff;background-image:radial-gradient(#e4e7ec 1px,transparent 1px);background-size:16px 16px;border:1px solid #eaecf0;border-radius:16px;padding:18px;box-shadow:0 12px 40px rgba(15,14,26,.08);'>${node('trigger', 'Form submitted', 'Timesheet form', '&#9889;')}${connector}${node('approval', 'Approval', 'Team manager reviews the week', '&#10003;')}<div style='width:2px;height:12px;background:#d0d5dd;margin:0 auto;'></div><div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'><div>${branchLabel('Approve', GREEN.fg)}${connector}${miniNode('email', 'Email', 'Tell payroll')}</div><div>${branchLabel('Changes', AMBER.fg)}${connector}${miniNode('email', 'Email', 'Edit link')}</div><div>${branchLabel('Reject', RED.fg)}${connector}${miniNode('email', 'Email', 'Tell employee')}</div></div></div>`
const settingsPins = [
  {
    label: 'Approvers',
    body: 'Type email addresses, pick people from your organization, or recall an email from the form. Everyone listed gets the request, and the first person to respond decides. When everyone must agree, give each person their own Approval step.',
  },
  {
    label: 'Outcomes',
    body: 'Approve and Reject are the defaults. Rename them or add your own, like Request changes or Shortlist. Each outcome gets its own path.',
  },
  {
    label: 'Email and approval page',
    body: 'Write the subject and message, and include the form answers with @. The approver sees the same message on the page where they confirm.',
  },
  {
    label: 'PDF copy',
    body: 'On the Business plan, attach a PDF of the submission to the approval email, so the approver has the full request in front of them.',
  },
  {
    label: 'Comments',
    body: 'Let approvers explain their choice, make a comment required, or turn comments off. Later steps can recall the comment with @.',
  },
  {
    label: 'Sign-in',
    body: 'Off by default, so approvers decide from the email link. Turn it on to accept answers only from signed-in members of your organization.',
  },
  {
    label: 'Your own sender',
    body: 'Approval emails go out from your connected Gmail, Outlook, or SMTP account, so approvers see an address they know.',
  },
]

const patternsTitle = [
  { text: 'Multi-level approvals, ', highlight: false, color: '#475467', bold: false },
  { text: 'in the order you need', highlight: true, color: '#475467', bold: false },
]
const chainMock = (steps) =>
  card(steps.map((s, i) => (i ? connector : '') + node(s[0], s[1], s[2], s[3])).join(''), 360)
// Three approvers on parallel paths, joined by a Merge that waits for all of them.
const parallelMock = card(
  `${node('trigger', 'Form submitted', 'Policy change request', '&#9889;')}${connector}<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'>${[
    'Legal',
    'Finance',
    'HR',
  ]
    .map((who) => `<div>${miniNode('approval', 'Approval', who)}</div>`)
    .join(
      '',
    )}</div>${connector}${node('logic', 'Merge branches', 'Wait for all approvals', '&#8627;')}${connector}${node('email', 'Send email', 'Tell the requester', '&#9993;')}`,
  400,
)
const patternRows = [
  {
    kicker: 'Sequential approval',
    title: 'Ask your approvers one after another',
    body: 'Connect Approval steps in a row. The second approver only gets the request after the first one approves, and a rejection at any level can email the requester straight away.',
    bullets: [{ text: 'Manager, then finance, then the COO' }, { text: 'Each level has its own approvers and email' }],
    mediaHtml: chainMock([
      ['trigger', 'Form submitted', 'Purchase order', '&#9889;'],
      ['approval', 'Approval', 'Department head', '&#10003;'],
      ['approval', 'Approval', 'Finance', '&#10003;'],
      ['approval', 'Approval', 'COO', '&#10003;'],
      ['email', 'Send email', 'Send the PO to the vendor', '&#9993;'],
    ]),
  },
  {
    kicker: 'Everyone must approve',
    title: 'Get a yes from every approver at once',
    body: 'Send the request to several approvers at the same time, each on their own path, and join the paths with a Merge step set to wait for all of them. The workflow moves on only when everyone has approved. If anyone rejects, a Stop workflow step ends the run and withdraws the requests still waiting.',
    bullets: [
      { text: 'No fixed order, so nobody waits on the person before them' },
      { text: 'When any one person can decide, list them all on one step instead' },
    ],
    mediaHtml: parallelMock,
  },
  {
    kicker: 'Route by amount',
    title: 'Send big requests to a second approver',
    body: 'Put a Condition after the first approval. If the total is over your limit, the request also goes to finance. Smaller requests go straight through after the manager says yes.',
    bullets: [
      { text: 'Branch on any answer, like amount or department' },
      { text: 'Merge the paths back before the final email' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Approval', 'Employee’s manager', '&#10003;'],
      ['logic', 'Condition', 'If total is over $5,000', '&#8627;'],
      ['approval', 'Approval', 'Finance', '&#10003;'],
      ['logic', 'Merge branches', 'Joins the two paths', '&#8627;'],
      ['email', 'Send email', 'Tell the requester', '&#9993;'],
    ]),
  },
  {
    kicker: 'Send it back',
    title: 'Ask for changes instead of rejecting',
    body: 'Add a Request changes outcome. The workflow emails the requester a link to edit their answers, waits for the update, and sends it back to the same approver.',
    bullets: [
      { text: 'Custom outcomes, like Request changes' },
      { text: 'Edit links let people fix their own answers' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Approval', 'Outcome: Request changes', '&#10003;'],
      ['email', 'Send email', 'Edit link to the employee', '&#9993;'],
      ['wait', 'Wait until', 'The submission is updated', '&#9719;'],
      ['approval', 'Approval', 'Manager reviews again', '&#10003;'],
    ]),
  },
  {
    kicker: 'Run history',
    title: 'See who decided, and when',
    body: 'Every run records who the request went to, the outcome, who chose it, their comment, and the time. Waiting runs show which approvers haven’t answered yet.',
    bullets: [
      { text: 'Filter runs by status and date' },
      { text: 'Save the outcome to a submission column with an Update submission step' },
    ],
    mediaHtml: card(
      `<div style='display:flex;justify-content:space-between;font-size:12px;color:#475467;margin-bottom:2px;'><span>Run · Submission #1187</span><span>Yesterday, 4:12 PM</span></div>${answerRow('Requested from', 'daniel@yourcompany.com')}${answerRow('Outcome', pill('Approved', GREEN))}${answerRow('Decided by', 'daniel@yourcompany.com')}${answerRow('Comment', 'Order from the usual vendor next time.')}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;'>${pill('Waiting for approval from finance@yourcompany.com', ACCENTS.email)}</div>`,
    ),
  },
]

const aroundTitle = [
  { text: 'More than an ', highlight: false, color: '#475467', bold: false },
  { text: 'approve button', highlight: true, color: '#475467', bold: false },
]
const chain = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([accent, label]) => pill(label, ACCENTS[accent]))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const aroundCards = [
  {
    tag: 'AI',
    tagColor: 'violet',
    title: 'Check the request before a person does',
    body: 'An AI Agent step reads the answers and attachments first. If a document is missing, a Condition emails the requester and the workflow waits for the update. Your approver only sees complete requests.',
    mockHtml: chain([
      ['ai', 'AI check'],
      ['logic', 'Missing?'],
      ['email', 'Ask requester'],
      ['approval', 'Approval'],
    ]),
  },
  {
    tag: 'Follow-up forms',
    tagColor: 'blue',
    title: 'Collect more details after a yes',
    body: 'After approval, a Send form step can email the requester a second form, such as payment or delivery details, and wait until they fill it in.',
    mockHtml: chain([
      ['approval', 'Approved'],
      ['email', 'Send form'],
      ['email', 'Confirm'],
    ]),
  },
  {
    tag: 'Your systems',
    tagColor: 'green',
    title: 'Update other tools once it’s approved',
    body: 'Send approved requests to your own system with a Webhook step, or text the requester through your Twilio or AWS SMS account. Nothing goes out before the decision.',
    mockHtml: chain([
      ['approval', 'Approved'],
      ['webhook', 'Webhook'],
      ['email', 'SMS'],
    ]),
  },
]

const templatesTitle = [
  { text: 'Start from an ', highlight: false, color: '#475467', bold: false },
  { text: 'approval template', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'HR',
    tagColor: 'violet',
    title: 'Leave request approval',
    body: 'Each time off request goes to the employee’s manager. The employee gets the decision, and HR gets each approved request as a PDF.',
    mockHtml: chain([
      ['trigger', 'Submitted'],
      ['approval', 'Manager'],
      ['email', 'Employee + HR'],
    ]),
    link: '/workflow-templates/leave-request-approval/',
    linkText: 'Leave approval template',
  },
  {
    tag: 'Finance',
    tagColor: 'green',
    title: 'Expense reimbursement approval',
    body: 'The manager approves each claim. Claims over your limit also go to finance, and payroll gets every approved claim.',
    mockHtml: chain([
      ['approval', 'Manager'],
      ['logic', 'Over limit?'],
      ['approval', 'Finance'],
    ]),
    link: '/workflow-templates/expense-reimbursement-approval/',
    linkText: 'Expense approval template',
  },
  {
    tag: 'Purchasing',
    tagColor: 'blue',
    title: 'Purchase order approval',
    body: 'The department head, finance, and the COO approve each order in turn. The vendor then gets the purchase order as a PDF.',
    mockHtml: chain([
      ['approval', 'Head'],
      ['approval', 'Finance'],
      ['approval', 'COO'],
    ]),
    link: '/workflow-templates/purchase-order-approval-workflow/',
    linkText: 'PO approval template',
  },
  {
    tag: 'Payroll',
    tagColor: 'amber',
    title: 'Timesheet approval with change requests',
    body: 'Managers approve, reject, or send a timesheet back for changes. Approved timesheets go to payroll as a PDF.',
    mockHtml: chain([
      ['approval', 'Manager'],
      ['wait', 'Fix and resend'],
      ['approval', 'Review again'],
    ]),
    link: '/workflow-templates/timesheet-approval-with-change-requests/',
    linkText: 'Timesheet approval template',
  },
  {
    tag: 'Budgets',
    tagColor: 'rose',
    title: 'Budget approval form',
    body: 'A ready budget request form. Add an Approval step to send each request to the budget owner by email.',
    mockHtml: chain([
      ['trigger', 'Budget request'],
      ['approval', 'Budget owner'],
    ]),
    link: '/templates/budget-approval-form-35164/',
    linkText: 'Budget approval form',
  },
  {
    tag: 'Support',
    tagColor: 'blue',
    title: 'Refund approval for returns',
    body: 'Requests outside your return window get a polite reply. The rest go to your support lead to approve or decline.',
    mockHtml: chain([
      ['logic', 'In window?'],
      ['approval', 'Support lead'],
      ['email', 'Customer'],
    ]),
    link: '/workflow-templates/refund-and-return-request-approval/',
    linkText: 'Refund approval template',
  },
]

const faqTitle = [{ text: 'Form approval questions', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'What is a form approval workflow?',
    body: 'It is a set of steps that sends a form submission to someone for a decision, then acts on the answer. In Formester, the form starts the workflow, an Approval step emails the approver, and each outcome, like Approve or Reject, runs its own next steps.',
  },
  {
    id: 2,
    header: 'What are approval steps in an approval process?',
    body: 'An approval step is the point where a request stops and waits for someone to decide. It names who decides, the choices they have (like approve, reject, or request changes), and what happens after each choice. A purchase request might have two: the manager first, then finance for large amounts.',
  },
  {
    id: 3,
    header: 'Do approvers need a Formester account?',
    body: 'No. Approvers click a button in the email and confirm on a web page. If you want only signed-in members of your organization to respond, turn on "Require approvers to sign in" for that step.',
  },
  {
    id: 4,
    header: 'Can I set up multi-level or sequential approvals?',
    body: 'Yes. Connect Approval steps one after another, for example a manager, then finance, then the COO. The next approver only gets the request after the one before approves, and a rejection at any level can go straight back to the requester. You can also add a Condition so only some requests, like large purchases, go to the next level.',
  },
  {
    id: 5,
    header: 'Can a request have more than one approver?',
    body: 'Yes. If any one person can decide, list them all on one Approval step: everyone gets the email, the first response decides, and anyone who opens the link later sees who already answered. If everyone has to approve, give each person their own Approval step, either one after another or side by side on parallel paths joined by a Merge step that waits for all of them. Add a Stop workflow step on each Reject path so one rejection ends the request.',
  },
  {
    id: 6,
    header: 'Can the approver leave a comment?',
    body: 'Yes. You choose whether the comment is optional, required, or turned off. Later steps can include the comment, so a rejection email can tell the requester why.',
  },
  {
    id: 7,
    header: 'What happens if an approver doesn’t respond?',
    body: 'The request waits until someone answers. The Approval step doesn’t send reminders or expire on its own yet, so it helps to list a backup approver on the same step. You can see every waiting run in the run history.',
  },
  {
    id: 8,
    header: 'Can people approve from Slack?',
    body: 'Not from a workflow yet. Workflow approvals are answered from the email link. Formester’s Slack app has its own approvals for forms filled in Slack, which work separately from workflows.',
  },
  {
    id: 9,
    header: 'Is it free?',
    body: 'Yes. Workflows and the Approval step are on every plan, including Free. Each plan includes a set number of workflow runs each month, and the Workflow Runs meter on your plan’s usage page shows how many you have left. A run counts once however many approvers it has, and test runs from the builder are not counted. When you reach your limit, new submissions don’t start a run until your next billing period. Attaching a PDF of the submission to an email needs the Business plan. Approval emails go out from your own Gmail, Outlook, or SMTP account, which you can connect on any plan.',
  },
  {
    id: 10,
    header: 'Can you do approvals in Google Forms or Microsoft Forms?',
    body: 'Not on their own. Google Forms needs a third-party add-on, and Microsoft Forms needs a separate flow in Power Automate. In Formester, the form and the approval workflow are in the same app.',
  },
]

const ctaButtons = [{ link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true }]

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://formester.com/features/' },
      { '@type': 'ListItem', position: 3, name: 'Approvals', item: PAGE_URL },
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
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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
.ap-more {
  padding: var(--space-10, 40px) var(--space-6, 24px) 0;
  text-align: center;
  font-size: 15px;
  color: #475467;
}
.ap-more--after-faq {
  padding-bottom: var(--space-10, 40px);
}
.ap-more a {
  color: #6434d0;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
