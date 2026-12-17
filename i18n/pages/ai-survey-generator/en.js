// Text for pages/ai-survey-generator.vue. Every language file here has the same
// keys; tests/page-text.test.mjs checks that. Links use the English path and
// switch to the translated page on their own.
import { personalMonthly } from '../../../constants/plan.js'
import { USER_COUNT } from '../../../constants/userCount.js'

export default {
  meta: {
    title: 'Free AI Survey Generator: Build a Survey From a Prompt or PDF',
    description:
      'Paste a prompt or upload a PDF. The free AI survey maker drafts your questions in seconds, then ships the survey via link, QR code, or embed. 100+ templates, 1,000+ integrations',
    keywords:
      'ai survey answers, survey ai, ai for questionnaire, ai survey questions, ai survey maker, ai survey, ai survey generator',
    published: '2024-06-07',
    modified: '2026-12-18',
    home: 'Home',
    breadcrumb: 'AI Survey Generator',
    appName: 'Formester AI Survey Generator',
    appDescription:
      'Free AI survey generator that turns a prompt, a PDF brief, or a paste-list of questions into a working survey. Edit before publishing, ship in 180+ languages, fill responses online or offline.',
  },

  hero: {
    // The words between ** are highlighted.
    title: 'The AI Survey Generator that **drafts your questions**, not your job description.',
    description:
      "Paste a prompt, upload a PDF, or pick a template. Formester's AI survey maker drafts question logic, response scales, and branching, then hands you a survey you can send in two clicks.",
    button: 'Generate My Survey',
    placeholder: 'Quarterly engagement pulse for a 40-person sales team. 8 questions, mix of Likert and open-ended',
    // The AI receives the text, so it's written as a short brief.
    suggestions: {
      csat: {
        label: 'CSAT survey',
        text: 'Create a 6-question CSAT survey for SaaS customers with NPS and one open-ended question.',
      },
      engagement: {
        label: 'Engagement pulse',
        text: 'Create a quarterly engagement pulse for a 40-person sales team with 8 Likert questions.',
      },
      brand: {
        label: 'Brand awareness survey',
        text: 'Create a brand awareness survey for Gen Z shoppers with 7 questions and unaided recall.',
      },
    },
    footer: [
      '✓ Unlimited Forms',
      '✓ No Credit Card Required',
      `✓ Trusted by ${USER_COUNT} Users`,
      '✓ Free Forever',
      '✓ Unlimited Responses',
      '✓ 100+ survey templates',
      '✓ 1,000+ integrations',
    ],
  },

  trustBadges: {
    title: `Trusted by ${USER_COUNT} Businesses Across Globe`,
  },

  previews: {
    eyebrow: 'See it work',
    title: 'Three real surveys it drafted in under a minute.',
    description:
      'Same generator, three different starting points: a prompt, a PDF, and a template. Scroll inside each card to see the questions that came out.',
    outputLabel: 'Output:',
    questionCount: (count) => `${count} questions`,
    questionNumber: (number) => `Q${number}`,
    button: 'Open this draft in the editor →',
    prompt: {
      category: 'From a prompt',
      title: 'Quarterly CSAT, post-purchase email',
      inputLabel: 'Prompt:',
      input: '"Quarterly customer satisfaction survey for a SaaS team. Mix of Likert and open-ended. 8 questions."',
      output: '8 questions, CSAT-ready scoring, conditional logic on Q6',
      duration: '~3 min',
      note: 'All 8 questions visible. Scroll to see logic.',
      questions: [
        { type: 'Likert 1–5', text: 'On a 1 to 5 scale, how was your most recent experience with us?' },
        { type: 'Open-ended', text: 'What was the single best part of that experience?' },
        { type: 'Open-ended', text: 'What, if anything, fell short of expectations?' },
        { type: 'Multiple choice', text: 'Which feature did you use most this month?' },
        { type: 'NPS 0–10', text: 'How likely are you to recommend us to a colleague?' },
        { type: 'Conditional', text: 'What would have made today a 10/10? (shown when Q1 is 3 or below)' },
        { type: 'Yes / No', text: 'Did our team respond fast enough?' },
        { type: 'Optional', text: 'Anything else you want us to know?' },
      ],
    },
    pdf: {
      category: 'From a PDF',
      title: 'Quarterly engagement pulse, sales org',
      inputLabel: 'Source:',
      input: 'Q2 OKR brief (PDF, 4 pages)',
      output: '12 questions, eNPS scoring, three theme clusters',
      duration: '~5 min',
      note: '12 questions, three theme clusters auto-tagged.',
      questions: [
        { type: 'eNPS 0–10', text: 'On a scale of 0 to 10, how likely are you to recommend us as a place to work?' },
        {
          type: 'Open-ended',
          text: 'What is the one thing this quarter that has made your work harder than it should be?',
        },
        { type: 'Multiple choice', text: 'Which OKR are you most confident your team will hit?' },
        { type: 'Likert', text: 'I have the resources I need to do my best work.' },
        { type: 'Likert', text: 'My manager gives me the feedback I need to grow.' },
        { type: 'Open-ended', text: 'If you could change one thing about how we run sales, what would it be?' },
        { type: 'Multiple choice', text: 'How often do you collaborate with adjacent teams?' },
        { type: 'Likert', text: 'I understand how my work ladders to company priorities.' },
        { type: 'Likert', text: 'Decisions in my org are made transparently.' },
        { type: 'Likert', text: 'I feel comfortable raising concerns to leadership.' },
        { type: 'Multi-select', text: 'Which of these benefits do you most value?' },
        { type: 'Optional', text: 'Anything else we should know?' },
      ],
    },
    template: {
      category: 'From a template',
      title: 'New-feature validation, beta cohort',
      inputLabel: 'Template:',
      input: 'Customer feedback (Formester library)',
      output: '10 questions, conditional branching by usage frequency',
      duration: '~4 min',
      note: '10 questions, branched by usage frequency.',
      questions: [
        { type: 'Multiple choice', text: 'How often did you use the new feature in the last 14 days?' },
        { type: 'Open-ended', text: 'What is the one job you hoped this feature would do for you?' },
        { type: 'Open-ended', text: 'If we removed this feature tomorrow, what would you do instead?' },
        { type: 'Likert 1–5', text: 'How satisfied are you with the feature today?' },
        { type: 'Conditional', text: 'Which part felt rough? (shown when Q4 is 3 or below)' },
        { type: 'Multi-select', text: 'Which workflows did you use it in?' },
        { type: 'Open-ended', text: 'What would make you a daily user?' },
        { type: 'NPS', text: 'How likely are you to tell a colleague about this feature?' },
        { type: 'Yes / No', text: 'Would you pay extra for an advanced version of this?' },
        { type: 'Optional', text: 'Anything else we should fix?' },
      ],
    },
  },

  attributes: {
    eyebrow: 'What it accepts',
    title: 'Everything the generator accepts, ships, and connects to.',
    description:
      'Three places where you can start, three formats it produces, six ways to send it, and a native integrations list you can read at a glance.',
    inputs: {
      title: 'Inputs',
      subtitle: 'What the AI accepts',
      description:
        'Plain-text prompt, paste-list of existing questions, or a PDF brief. The AI reads the file and drafts a survey from the source rather than pasting it back.',
      chips: ['Prompt', 'Paste questions', 'PDF upload'],
    },
    questionTypes: {
      title: 'Question types',
      subtitle: 'What the AI generates',
      description:
        'Multiple choice, single choice, dropdown. True/false ships as a single-choice with True and False as the two options. Open-ended, scale, rating, NPS, and date fields are added in the editor in one click.',
      chips: [
        'Multiple choice',
        'Single choice',
        'Dropdown',
        'True / false',
        'Open-ended (editor)',
        'NPS / CSAT scale',
      ],
    },
    sharing: {
      title: 'Sharing',
      subtitle: 'Where the survey ships',
      description:
        'Public link, QR code (PNG / JPEG / SVG, color-customizable), or embed in six layouts. Embeds work on Webflow, WordPress, Wix, Shopify, Canva, and any custom HTML.',
      chips: ['Link', 'QR code', 'Standard inline', 'Popup', 'Sidebar', 'Side Tab', 'Popover', 'Fullscreen'],
    },
    integrations: {
      title: 'Integrations',
      subtitle: 'Where the data goes',
      description:
        'Native HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, plus webhooks (Submission Created / Updated / Deleted) and Zapier for the long tail. Fire workflows on submit, push responses straight into a CRM, or auto-route based on the answer.',
      chips: ['HubSpot', 'Google Sheets', 'Slack', 'Stripe', 'PayPal', 'Calendly', 'n8n', 'Webhooks', 'Zapier 1,000+'],
    },
  },

  quality: {
    eyebrow: 'Question quality',
    title: 'Catch the bias before launch.',
    paragraphs: [
      'Leading, loaded, double-barrelled, absolute, and prescriptive phrasing get flagged before you send. The generator does not pretend to be perfect. The editor is where the last pass happens, with the bias warnings inline next to each suspect question.',
      'Every draft lands in the editor before it ships. Rewrite the question, change the scale, drop the field, swap the order. The AI handles the obvious 80 percent; you spend time on the 20 percent that needs human judgment.',
    ],
    flagsLabel: 'What the editor flags',
    flagsTitle: 'Five bias patterns the AI catches.',
    // The description continues the bold name, so it starts with a space or a comma.
    flags: [
      {
        name: 'Leading questions',
        description: " that nudge the respondent toward a specific answer ('Don't you agree that...').",
      },
      {
        name: 'Loaded questions',
        description: " that contain assumptions the respondent has not confirmed ('How often do you...').",
      },
      {
        name: 'Double-barrelled questions',
        description: " that ask two things at once ('Was it fast and easy?').",
      },
      {
        name: 'Absolute phrasing',
        description: " with words like 'always,' 'never,' 'every' that force a binary read.",
      },
      {
        name: 'Prescriptive scales',
        description: " where the option labels themselves carry a value judgment ('excellent / poor').",
      },
    ],
  },

  compare: {
    eyebrow: 'Side by side',
    title: 'AI survey generator vs traditional survey builder.',
    description:
      'Both ship surveys. Only one knows the difference between a Likert scale and a leading question. Eight rows of where each one earns its keep.',
    task: 'Job to be done',
    ai: 'Formester AI survey generator',
    traditional: 'Traditional survey builder',
    firstDraft: {
      label: 'Time to first draft',
      ai: '~30 seconds from prompt or PDF',
      traditional: '60 to 90 minutes of manual writing',
    },
    bias: {
      label: 'Bias-trap detection',
      ai: 'Flags leading, double-barrel, absolute, and prescriptive phrasing before launch',
      traditional: 'None',
    },
    questionTypes: {
      label: 'Question-type variety',
      ai: 'Multi-choice, single, dropdown, scale, rating, NPS, true/false, open-ended',
      traditional: 'Same set, manually configured per question',
    },
    logic: {
      label: 'Logic and branching',
      ai: 'Suggested conditional logic auto-applied (route detractors and promoters separately)',
      traditional: 'Built by hand, rule by rule',
    },
    brand: {
      label: 'Brand consistency',
      ai: 'AI rewrites in your tone of voice once your brand kit is uploaded',
      traditional: 'Manual edit per question',
    },
    languages: {
      label: 'Multi-language',
      ai: '180+ languages via AI translation, kept in sync as you edit',
      traditional: 'Translate manually or pay per language',
    },
    source: {
      label: 'Source-grounded drafting',
      ai: 'Reads a PDF brief and drafts questions from your own source material',
      traditional: 'Cannot draft from a brief',
    },
    traditionalWins: {
      label: 'When traditional wins',
      ai: 'None for everyday survey work',
      traditional: 'Highly regulated questionnaires (clinical, legal disclosures) where literal phrasing is mandated',
    },
    caption: 'The AI is the editor. You are still the strategist.',
  },

  steps: {
    title: 'How the AI Survey Generator Works in Four Steps',
    description: 'Same flow whether you start from a prompt, a PDF brief, or one of the 100+ templates.',
    prompt: {
      title: 'Input Your Prompt',
      description:
        'Type a prompt, drop a PDF brief, or pick a template. Be as specific as you want. "Quarterly engagement pulse for a 40-person sales team, 8 questions, Likert plus two open-ended" lands a better draft than "make me an employee survey."',
      imageAlt: "a screenshot of formester's ai survey generator",
    },
    customize: {
      title: 'Customize and Design',
      description:
        'Use the drag and drop interface to edit questions, remove unwanted ones, or add new ones. Include images, videos, or branding elements. Adjust themes, fonts, and layouts to match your style.',
      imageAlt:
        'Rewrite any question, swap question types, add images or videos, and apply your brand kit (logo, colors, fonts) in one pass. Add conditional logic so detractors and promoters route into different follow-ups automatically',
    },
    share: {
      title: 'Send it as a link, QR code, or embed',
      description:
        'Drop a public link, scan a QR code, or embed the survey on any site in six layouts (Standard, Popup, Sidebar, Side Tab, Popover, Fullscreen). Native HubSpot, Google Sheets, Slack, Stripe, and Calendly trigger off each submission',
      imageAlt: "a screenshot of formester's partial submission",
    },
    analyze: {
      title: 'Analyze Results',
      description_markdown:
        'Track real-time responses in the **[form analytics](/features/form-analytics/)** dashboard. Export results as CSV or Google Sheets for deeper analysis. Use partial submissions to see incomplete or abandoned responses.',
      imageAlt: "a screenshot of formester's partial submission",
    },
  },

  benefits: {
    eyebrow: 'Why our generator',
    title: 'Three things our survey generator does that a blank canvas cannot.',
    description:
      'Create surveys instantly with an AI survey maker that generates relevant questions from your prompt, reducing manual effort.',
    start: {
      title: 'Skips the blank-canvas tax.',
      description:
        'Most surveys eat 90 minutes of writing time, not because the questions are hard but because choosing a starting point is. Paste your idea, get a draft, edit. The first useful question lands in under 30 seconds.',
    },
    questions: {
      title: 'Borrows from the questions that actually work.',
      description:
        'The generator is grounded in CSAT, NPS, eNPS, and pulse-survey patterns that earn 20 to 30% response rates in customer surveys and 76% on the average employee survey, per 2025 industry benchmarks. Use the patterns, rewrite the questions, ship the survey.',
    },
    bias: {
      title: 'Catch the bias before launch.',
      description:
        'Leading, double-barrel, absolute, and prescriptive phrasing get flagged before you send. The generator does not pretend to be perfect. About one third of AI-drafted survey items pass psychometric checks without edits, per a 2025 Current Psychology study, which is why every draft lands in the editor before it ships.',
    },
  },

  features: {
    title: 'Advanced AI Survey Features',
    offline: {
      title: 'Offline Survey Collection',
      description_markdown:
        'No internet? No problem! Allow respondents to **[fill out surveys offline](/features/offline-forms/)**. Once back online, responses will sync automatically.',
      imageAlt: 'a screenshot of formester offline form feature',
    },
    qrCode: {
      title: 'QR Code Generator',
      description_markdown:
        'Each survey gets a **[unique QR code](/features/qr-code-generator/)**, making it easy for participants to access and complete the survey with a simple scan.',
      imageAlt: 'a screenshot of sharing a custom qr code in formester',
    },
    autoresponder: {
      title: 'Email Autoresponder',
      description_markdown:
        'Automatically send confirmation emails, thank-you messages, or follow-up emails to respondents using the **[email autoresponder](/features/autoresponder-email/)**. You can also receive instant notifications when new responses arrive.',
      imageAlt: "a screenshot of sharing a formester's email autoresponder",
    },
    integrations: {
      title: 'Integrate with 1,000+ Apps',
      description_markdown:
        'Integrate with Google Sheets, Slack, HubSpot, Zapier, and more to **[automate workflows](/integrations/)** and gain insights effortlessly.',
      imageAlt: "a screenshot of formester's publish form ui",
    },
  },

  teams: {
    eyebrow: 'Who uses Formester',
    title: 'Built for the team that has to send the survey on Monday.',
    description:
      'Six teams pull this generator open every week. Each one starts somewhere different. Each one ships in the same flow.',
    hr: {
      title: 'HR teams',
      description:
        'Run quarterly engagement pulses, eNPS, exit interviews, and onboarding check-ins. Drop a job description or a values doc as the PDF and the AI keeps the language consistent across the cycle.',
      button: 'Employee engagement template →',
    },
    marketing: {
      title: 'Marketers',
      description:
        'Validate positioning and messaging, run brand-awareness checks, gather post-campaign feedback. The AI rewrites questions to match your brand tone instead of sounding like a market-research vendor.',
      button: 'Brand awareness template →',
    },
    product: {
      title: 'Product managers',
      description:
        'Test feature usefulness before you build, validate naming, find the question your roadmap already needs. Paste a PRD and the survey lands on the right respondents inside an hour.',
      button: 'Customer feedback template →',
    },
    customerSuccess: {
      title: 'Customer success',
      description:
        'NPS, CSAT, churn-risk scoring, post-resolution surveys. Conditional logic routes detractors and promoters into the right follow-up automatically.',
      button: 'Customer satisfaction template →',
    },
    research: {
      title: 'Researchers',
      description:
        'Run market-research studies, screener surveys, and longitudinal cohort tracking. The AI helps you avoid the four most common bias traps (leading, double-barrel, absolute, and prescriptive) before you launch.',
      button: 'Consumer behavior template →',
    },
    education: {
      title: 'Educators and trainers',
      description:
        'Course feedback, instructor evaluation, post-training assessment, end-of-term reflection. Convert the same survey into a quiz with one click when you need to score answers.',
      button: 'Course evaluation template →',
    },
  },

  templates: {
    eyebrow: 'Templates',
    title: '100+ survey templates that already pass the bias check.',
    description:
      'Every template is a real survey we have shipped or modeled on a published benchmark. Pick one, paste a prompt to localize it, send it.',
    csat: 'Customer satisfaction (CSAT) survey',
    nps: 'Net Promoter Score (NPS) survey',
    engagement: 'Employee engagement survey',
    feedback: 'Customer feedback survey',
    brand: 'Brand awareness survey',
    course: 'Course evaluation survey',
    button: 'See all 100+ survey templates →',
  },

  privacy: {
    eyebrow: 'Privacy and data',
    title: "Your survey data is yours. We don't train on it.",
    paragraphs: [
      "Customer Data submitted to Formester is not used to train AI models, run advertising, run analytics, or feed marketing. That is written into our Data Processing Addendum, Section 4.4, not buried in a help article. The AI engine that drafts your questions is Google Gemini, named in our DPA's sub-processor list so you can audit it in 30 seconds.",
      'Your account is encrypted at rest, your responses move over TLS, and payment data carries an additional AES-256 layer through Stripe. We are GDPR, UK GDPR, and CCPA compliant. We are not SOC 2 or ISO 27001 certified yet, and we say so on the security page rather than implying otherwise. For HIPAA workloads, we sign a BAA on the [Enterprise plan](/enterprise/).',
    ],
    quoteLabel: 'DPA §4.4 · January 2026',
    quote:
      '"Formester shall not use Customer Data for purposes of analytics, advertising, marketing, or training of artificial intelligence or machine learning models, except as strictly necessary to provide the Services."',
    quoteSource: 'Formester Data Processing Addendum, effective January 2026.',
    dpaLink: 'Read the DPA →',
    securityLink: 'Security overview →',
  },

  api: {
    eyebrow: 'Built for AI workflows',
    title: 'Your survey responses, ready for the AI you already use.',
    description:
      'Every Formester survey ships with a REST API and an MCP server, so the answers do not stop at a CSV. Pipe NPS into your customer-success agent. Stream eNPS into your HR copilot. Nobody else on this list ships MCP.',
    mcp: {
      badge: 'MCP server',
      title: 'Plug Formester into Claude, ChatGPT, or any MCP-compatible model.',
      chips: ['Claude', 'ChatGPT', 'Custom agents'],
      description:
        'Connect Formester to any MCP-compatible model and let it read your responses directly. Ask Claude "what did detractors say last quarter?", or have a custom agent flag low-CSAT responses for the on-call account manager. The same integration powers HR copilots watching eNPS in real time.',
      button: 'Read the MCP docs →',
    },
    rest: {
      badge: 'REST API v2',
      title: 'Or build directly on the REST API.',
      chips: ['Self-service token', 'Org-level scope', 'Business plan +'],
      description:
        'Pull responses into your data warehouse, push pre-filled survey URLs back from your CRM, or build a custom analytics workflow. Self-service token at app.formester.com/api in two clicks. No support ticket, no waiting.',
      button: 'Read the API docs →',
    },
  },

  testimonials: {
    title: 'Testimonials',
    // Translations say here that the quotes were translated.
    note: '',
    alex: "Tried like 4 quiz tools for our lead gen funnel before this and honestly this is the only one I didn't end up hating. AI did most of the work and the customization actually works.",
    chris:
      'Very intuitive and the surveys look genuinely professional out of the box. Most importantly, I requested a custom rating scale and they shipped it within hours. Stellar support that is hands-down better than the Jotform.',
    costanza:
      "Formester is simple enough for non-developers and sophisticated enough for developers. I'd say being able to choose between simplicity and complexity is one of this product's strengths. In addition, the founder is available to answer questions and doubts, which does not happen every day.",
    michele:
      "I'm migrating my forms from Paperform, where I've been a user for over 4 years. Loving the software so far! I've already replaced Paperform form embeds & popups on my sites & my husband's websites with Formester forms",
    deepika:
      "Formester AI form builder has lots of customisation options. It's very easy to generate online forms. Forms generated are also very user friendly it supports both mobile and desktop version. It also allows us to build our own custom themes. File upload is also possible in surveys. I love the simplicity with which I can create forms within couple of minutes without any coding knowledge. The UI is very attractive and easy to use. No prior experience is required to use it.",
  },

  cta: {
    title: 'Ready to build your perfect form?',
    description: 'Get access to advanced AI, unlimited forms & more. See pricing for more details.',
    button: 'Get Started–It’s Free!',
  },

  tools: {
    eyebrow: 'More from Formester',
    title: 'More AI tools from Formester.',
    description: 'The same drafting engine, applied to four other things you probably also need to build today.',
    button: 'Explore →',
    forms: {
      title: 'AI Form Generator',
      description: 'Build any form (lead capture, registration, intake) from a prompt or PDF.',
    },
    quizzes: {
      title: 'AI Quiz Maker',
      description: 'Auto-graded quizzes with weighted scoring, timers, and outcome routing.',
    },
    multilingual: {
      title: 'AI Multilingual Forms',
      description: 'One source form, 180+ languages, kept in sync.',
    },
    logic: {
      title: 'AI Conditional Logic',
      description: 'Build conditional logic flows from a natural-language description.',
    },
  },

  // FaqSection shows plain text, so the answers have no links.
  faq: {
    title: 'FAQs',
    items: [
      {
        question: 'How does AI help in survey creation?',
        answer:
          'Formester’s AI generates smart questions, improves structure, and creates ready-to-use surveys based on your input.',
      },
      {
        question: 'Can I edit AI-generated survey questions?',
        answer: 'Yes. You can fully customize questions, add new ones, and adjust layouts anytime.',
      },
      {
        question: 'Is Formester’s AI survey generator free?',
        answer: 'Yes. You can use basic AI survey features for free. Advanced tools are available in premium plans.',
      },
      {
        question: 'Can I convert my survey into a quiz or poll?',
        answer:
          'Yes, both. A survey turns into a scored quiz with weighted points, pass/fail thresholds, and timer support in the same editor. A survey turns into a single-question poll with one click for embedding on social or in a side-tab popover.',
      },
      {
        question: 'How do I share my AI-generated survey?',
        answer: 'You get a shareable link and embed option to distribute via email, social media, or your website.',
      },
      {
        question: 'What inputs does the AI survey generator accept?',
        answer:
          'Three. A plain-text prompt (write what you need in your own words), a paste-list of questions (Formester re-orders, edits, and structures them), or a PDF brief (the AI reads the file and drafts questions from your own source material). DOCX, PowerPoint, image, and public-URL inputs are not supported today.',
      },
      {
        question: 'Which question types does the AI generate?',
        answer:
          'Multiple choice, single choice, and dropdown. True/false ships as a single-choice with True and False as the two options. Open-ended, scale, rating, NPS, and date fields are added in the editor in one click.',
      },
      {
        question: 'What does the free plan actually include?',
        answer: `Unlimited forms, unlimited responses, the AI survey generator, all field types, drop-off analytics, and payment collection. Formester branding shows on free-plan surveys; brand removal starts on the Personal plan at ${personalMonthly.price}/month.`,
      },
      {
        question: 'How does Formester handle the data I submit to the AI?',
        answer:
          "Customer Data is not used to train AI models, run advertising, run marketing, or feed analytics, written into our DPA at section 4.4. The AI engine is Google Gemini, named in the same DPA's sub-processor list. We are GDPR, UK GDPR, and CCPA compliant. Data moves over TLS, sits encrypted at rest, and payment data carries an additional AES-256 layer via Stripe.",
      },
      {
        question: 'How do I share an AI-generated survey?',
        answer:
          'Three options. A public link (with optional password protection), a QR code (downloadable as PNG, JPEG, or SVG and color-customizable), or an embed snippet in six layouts: Standard inline, Popup, Sidebar, Side Tab, Popover, and Fullscreen. The embed works on Webflow, WordPress, Wix, Shopify, Canva, or any custom HTML.',
      },
      {
        question: 'Can I run a survey in another language?',
        answer:
          'Yes. AI translation supports 180+ languages from a single source survey, and translations stay in sync if you edit the original. Manual translation is also supported field-by-field if you want full control over phrasing.',
      },
      {
        question: 'What integrations fire automatically on a new response?',
        answer:
          'Native: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4, GTM. Webhooks fire on Submission Created, Updated, and Deleted. Zapier covers the long tail with 1,000+ apps. Auto-fill back from Google Sheets, Airtable, Notion, Excel, and most CRMs is also supported.',
      },
      {
        question: 'How accurate are AI-generated survey questions?',
        answer:
          'A 2025 BMC Medical Education study found that 22% of AI-drafted single-best-answer questions were usable as-is, 47% needed minor revisions, and 31% required full rework. A separate 2025 Current Psychology study found about two-thirds of AI-generated survey items showed good psychometric properties (factor loadings above 0.40), with one-third equivalent to established human-written measures. The honest framing: AI gets you a good draft fast. The editor gets you a survey worth fielding.',
      },
      {
        question: 'Can a survey be filled offline?',
        answer:
          'Yes. Respondents can complete a survey without an internet connection on the Formester offline-form mode. Responses sync automatically when the device reconnects. Useful for field research, in-store surveys, conferences, and rural data collection.',
      },
    ],
  },
}
