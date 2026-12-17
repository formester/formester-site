// Text for pages/ai-form-generator.vue. Every language file here has the same
// keys; tests/page-text.test.mjs checks that. Links use the English path and
// switch to the translated page on their own.
import { businessMonthly, personalMonthly, personalYearly } from '../../../constants/plan.js'
import { TEAM_COUNT } from '../../../constants/userCount.js'

export default {
  meta: {
    title: 'Free AI Form Builder & Generator | Formester',
    description: `Create a live form in 30 seconds from a prompt, PDF, image, or URL. Edit every field, publish it, and collect unlimited responses on the free plan. Trusted by ${TEAM_COUNT} teams.`,
    keywords:
      'ai form generator free online, ai form generator, ai form, ai form builder, ai form tool, ai form fill assistance, ai html form generator',
    published: '2024-07-12',
    modified: '2026-12-15',
    home: 'Home',
    breadcrumb: 'AI Form Generator',
    appName: 'Formester AI Form Generator',
    appDescription:
      "Formester's AI form builder turns a prompt, PDF, URL, or image into an editable, live form in 30 seconds. The Free plan includes unlimited forms and responses.",
    howTo: 'How to turn a PDF into a fillable form',
  },

  hero: {
    // The words between ** are highlighted.
    title: 'Free **AI Form Builder** — create, edit, and publish a form in 30 seconds',
    description:
      'Describe the outcome, paste a URL, or upload a PDF or image. Formester generates an editable form in 30 seconds, then you can publish it and collect responses. Free includes unlimited forms and responses.',
    button: 'Generate my form',
    placeholder:
      'Describe the form you need. Example: A customer satisfaction survey with a 5-star rating, an open feedback field, and a follow-up permission toggle',
    // The AI receives the text, so it's written as a short brief.
    suggestions: {
      jobApplication: {
        label: 'Job application form',
        text: 'Create Job application form for a senior React developer with résumé upload, salary dropdown.',
      },
      churn: {
        label: 'Churn survey',
        text: 'Create 5-question churn survey for B2B SaaS users who cancelled this month.',
      },
      eventFeedback: {
        label: 'Event feedback form',
        text: 'Create Post-event feedback form with star ratings for each session and a "what should we cut" box.',
      },
    },
    footer: [`Trusted by ${TEAM_COUNT} teams`, 'Rated 4.7/5 on G2', 'Free forever', 'No credit card required'],
  },

  steps: {
    eyebrow: 'From idea to live form',
    title: 'Your form is real — and fully editable',
    description: 'Start with a prompt, PDF, image, or URL. Formester builds a live form you can edit and publish.',
    edit: {
      title: 'Get editable fields, not a text draft',
      description: 'Review field types, validation, and conditional logic in the Formester editor.',
    },
    publish: {
      title: 'Publish wherever your work happens',
      description: 'Share a link, embed the form, collect payments, or send responses to your CRM.',
    },
    imageAlt: 'Formester AI creating a real editable form from a typed prompt',
  },

  pdf: {
    eyebrow: 'PDF to form',
    title: 'Turn any PDF into a fillable form',
    description:
      'Plenty of the forms teams need already exist as PDFs: intake packets, registration sheets, consent forms, applications. Instead of rebuilding them field by field, [upload the file](/features/convert-pdf-to-fillable-form/).',
    // The names are only in the structured data.
    upload: {
      name: 'Upload your PDF',
      text: 'Upload your PDF. It can be a designed document or a scan of a paper form.',
    },
    detect: {
      name: 'AI detects the fields',
      text: 'The AI detects the fields and recreates each one as an interactive input: text boxes, checkboxes, dropdowns.',
    },
    publish: {
      name: 'Publish',
      text: 'Publish. Respondents fill it out at a link, and submissions land in your dashboard instead of your inbox.',
    },
    imageAlt: 'Uploading a PDF and Formester AI converting it into a fillable form',
    note: 'Formester can also send every respondent [a PDF copy of their submission](/features/form-to-pdf/) automatically, so signed intake forms and applications go back into your document workflow on their own.',
  },

  compare: {
    eyebrow: 'Comparison',
    title: 'How Formester compares to Jotform, Fillout, and Google Forms',
    description: 'Compare current free-plan limits and pricing.',
    logoAlts: {
      formester: 'Formester logo',
      jotform: 'Jotform logo',
      fillout: 'Fillout logo',
      googleForms: 'Google Forms logo',
    },
    responses: {
      label: 'Free plan responses',
      formester: 'Unlimited',
      jotform: '100 per month',
      fillout: '1,000 per month',
      googleForms: 'No set cap (limited by Drive storage)',
    },
    forms: {
      label: 'Free plan forms',
      formester: 'Unlimited',
      jotform: '5',
      fillout: 'Unlimited',
      googleForms: 'No set limit',
    },
    paidPlan: {
      label: 'First paid plan',
      formester: `${personalMonthly.price}/month (${personalYearly.price} on annual)`,
      jotform: '$34/month on annual billing',
      fillout: 'From $15/month on annual billing',
      googleForms: '$6 per user/month (Workspace)',
    },
    paidFeatures: {
      label: 'What the first paid plan buys',
      formester: 'Branding removal, conditional logic, GA4 and GTM',
      jotform: 'Higher caps: 1,000 submissions, 25 forms',
      fillout: 'Higher caps: 2,000 responses a month',
      googleForms: 'More storage and admin controls',
    },
    note: 'Every Formester plan, including Free, has unlimited forms, responses, and fields. Paid tiers add features. On most competitors, paid tiers add volume. Pricing last checked August 2026.',
  },

  teams: {
    title: 'Templates for every team. Make yours with AI.',
    description:
      'For marketers, HR teams, educators, and operations teams: choose a proven template, then use AI to adapt the questions, fields, and flow to your workflow.',
    marketing: {
      title: 'Marketers',
      description:
        'Lead capture, event registration, and campaign feedback. Build a campaign-specific form in the time it takes to write the brief, then push responses straight to your CRM.',
      button: 'Browse lead generation templates →',
    },
    hr: {
      title: 'HR teams',
      description:
        'Job applications, onboarding surveys, and 360° feedback. Paste the job description and the AI drafts the application form, resume upload and salary dropdown included.',
      button: 'Browse job application templates →',
    },
    teachers: {
      title: 'Teachers',
      description:
        'Quizzes, assignments, and student feedback. Auto-generate assessments aligned to your curriculum in seconds with the AI Quiz Maker.',
      button: 'Browse quiz templates →',
    },
    trainers: {
      title: 'Trainers and coaches',
      description:
        'Training needs assessments, skill-gap diagnostics, and post-session feedback. Turn a syllabus into a pre-assessment in one prompt.',
      button: 'Browse training templates →',
    },
    founders: {
      title: 'Founders',
      description:
        'Customer interviews, product feedback, and churn surveys. Generate the survey, share the link, and read the drop-off analytics the same day.',
      button: 'Browse feedback templates →',
    },
    researchers: {
      title: 'Researchers',
      description:
        'Survey instruments, [consent forms](/consent-form-generator/), and participant screening. Pair it with the AI Survey Generator for research-grade question design.',
      button: 'Browse assessment templates →',
    },
    events: {
      title: 'Event organizers',
      description:
        'Registration, speaker submissions, and post-event feedback. Build the whole event stack from three prompts, then watch responses arrive live.',
      button: 'Browse event registration templates →',
    },
    nonprofits: {
      title: 'Nonprofits',
      description:
        'Volunteer signups, donor intake, and grant applications. Generate compliance-ready forms from a funding-requirement PDF in seconds.',
      button: 'Browse donation templates →',
    },
  },

  developers: {
    eyebrow: 'For developers',
    title: 'Your form data, ready for the AI you already use.',
    description:
      "Every Formester form ships with a REST API and an MCP server, so submissions don't stop at a CSV. Pipe leads into your agent. Stream applications into your hiring copilot. Nobody else on this list ships MCP.",
    mcp: {
      badge: 'MCP server',
      title: 'Plug Formester into Claude, ChatGPT, or any MCP-compatible model.',
      chips: ['Claude', 'ChatGPT', 'Custom agents'],
      description:
        'Connect Formester to any MCP-compatible model and let it read your form submissions directly. Ask Claude "which leads from this week\'s webinar form look highest-fit?", or have a custom agent score job applications against the role brief and flag the top candidates for the recruiter.',
      button: 'Read the MCP docs →',
    },
    api: {
      badge: 'REST API v2',
      title: 'Or build directly on the REST API.',
      chips: ['Self-service token', 'Webhooks', 'Business plan +'],
      description:
        'Pull form submissions into your data warehouse, push pre-filled form URLs back from your CRM, or build a custom enrichment pipeline. Self-service token at app.formester.com/api in two clicks. No support ticket, no waiting.',
      button: 'Read the API docs →',
    },
  },

  privacy: {
    eyebrow: 'Privacy and data ownership',
    title: "Your content is not used to train anyone's AI. Yours, ours, or theirs.",
    paragraphs: [
      'When you upload a PDF, paste a prompt, or generate a form, that content is used to generate your form and nothing else. Per Section 4.4 of our DPA, Formester does not use Customer Data for analytics, advertising, marketing, or product training. The Google Gemini integration we use to power AI features inherits the same boundary.',
      'Your form content is encrypted in transit and at rest, with encrypted backups and deletion on request. Formester supports GDPR, UK GDPR, and CCPA compliance, and HIPAA with a signed BAA on the Enterprise plan.',
    ],
    quoteLabel: "What's in the DPA",
    quote: '"Formester does not use Customer Data for analytics, advertising, marketing, or product training."',
    quoteSource: 'Section 4.4, Formester Data Processing Agreement, effective January 2026.',
    dpaLink: 'Read the DPA →',
    securityLink: 'Security overview →',
  },

  features: {
    title: 'What the AI handles for you',
    button: 'Learn more →',
    quiz: {
      title: 'AI Quiz Maker',
      description:
        'Describe the topic and the AI writes the questions, picks the formats, and sets up auto-scoring. Add pass marks, weighted points, or negative marking without touching a formula.',
    },
    logic: {
      title: 'AI Conditional Logic',
      description:
        'Branching used to mean mapping every path by hand. Tell the AI "if they answer no, skip to the end" and it wires the logic for you, so respondents only see questions that apply to them.',
    },
    translation: {
      title: 'AI Translation',
      description:
        'Turn one form into 180+ languages in a click. The AI translates every field, you can hand-edit any string afterward, and you maintain a single form instead of a copy per language.',
    },
    test: {
      title: 'AI Test Creator',
      description:
        'Give it a subject and a difficulty in the prompt and it returns a scored test with questions, options, and feedback. Add a timer and retake limits before you share it.',
    },
    survey: {
      title: 'AI Survey Generator',
      description:
        'State the decision you are trying to make and the AI drafts the survey that informs it: question order, scale types, and an open-ended field where it earns its place.',
    },
    poll: {
      title: 'AI Poll Maker',
      description:
        'Type the question you want settled and get a ready-to-share poll, with summary analytics on the results.',
    },
  },

  testimonials: {
    title: 'What teams are saying about Formester',
    // Translations say here that the quotes were translated.
    note: '',
    shawn: {
      position: 'Trustpilot reviewer · April 2026',
      comment:
        "The AI form builder makes things a breeze to set up and completed 75% of my build and then another 25% tweaking. Combined with the AI agent workflow automation after forms are submitted, it's one amazing package.",
    },
    natasha: {
      position: 'Trustpilot reviewer · June 2026',
      comment:
        'Figured out a creative solution for making my form look and function exactly as I intended. Very quick to respond too and so helpful!',
    },
    helene: {
      position: 'Trustpilot reviewer · August 2025',
      comment: "The free plan is the best out of all the options I've compared. The AI is also very helpful.",
    },
  },

  cta: {
    title: 'Need a form? Generate it now.',
    description:
      'Start with a generated form, make it yours, then publish it when it is ready. Free includes unlimited forms and responses.',
    button: 'Generate a form',
  },

  moreTools: {
    title: 'More AI tools from Formester',
    quiz: {
      title: 'AI Quiz Maker',
      description: 'Generate assessments with answer keys in seconds.',
    },
    survey: {
      title: 'AI Survey Generator',
      description: 'Research-grade survey instruments from a brief.',
    },
    multilingual: {
      title: 'AI Multilingual Forms',
      description: 'Auto-translate any form into 50+ languages.',
    },
    workflows: {
      title: 'Workflow Automation',
      description: 'Run AI, emails, and webhooks after every submission.',
    },
  },

  faq: {
    title: 'FAQs',
    items: [
      {
        question: 'What is an AI Form Generator?',
        answer:
          'An AI form generator turns a plain-English description, a PDF, an image, or a block of text into a structured, fillable form. Instead of dragging fields onto a canvas, you describe the form you need ("a job application form for a frontend developer with resume upload and a LinkedIn field") and the AI builds the questions, picks the field types, and sets up the conditional logic for you.',
      },
      {
        question: 'How does the AI Form Generator work?',
        answer:
          'You give it an input: a written description, a list of questions you already have, or a PDF. The AI reads it, writes the fields, picks the right question type for each, and assembles a live form. From there you can edit any field, restyle the form, or ask the AI to make the changes for you. Most generations finish in 30 seconds.',
      },
      {
        question: 'Is an AI form builder free?',
        answer:
          'Yes. No credit card at signup, and the free plan has no caps on forms or responses. Paid plans add custom branding, conditional logic, and API access. See pricing for plan details.',
      },
      {
        question: 'Can I edit a generated form?',
        answer:
          'Yes. You describe the form and the generator returns a working version, so there is nothing to learn before you start. Editing afterward is drag and drop, and if you would rather not touch the editor, you can tell the AI what to change instead.',
      },
      {
        question: 'Can I customize the forms generated by the AI?',
        answer:
          'Yes. Every generated form opens in the standard editor, where you can add or remove fields, change layouts, apply your branding kit, and adjust the design down to custom CSS.',
      },
      {
        question: 'Can ChatGPT make a form?',
        answer:
          'ChatGPT can draft form questions and field labels, but it cannot host a live, fillable form you can share with respondents, collect answers in, or connect to your CRM. An AI form generator like Formester does both halves. It generates the questions and deploys them as a live form at a shareable URL with a backend that stores responses.',
      },
      {
        question: 'Can I turn a PDF, image, or URL into a form?',
        answer:
          "Yes. Upload a non-fillable PDF, for example a scanned tax form or a printable registration sheet, and Formester's AI detects the fields, recreates them as interactive inputs, and publishes the result as a fillable online form. No manual rebuilding.",
      },
      {
        question: 'Which AI is best for creating forms?',
        answer:
          'Tools built specifically for AI form generation include Formester, Jotform, Fillout, Makeform, Weavely, and Typeform. General-purpose assistants like ChatGPT and Gemini can suggest form content but do not publish live forms. When choosing, look for free generation without sign-up, support for multiple input sources (prompt, PDF, image, URL), and a direct connection to your CRM and automation tools.',
      },
      {
        question: 'Can AI fill out a form for me?',
        answer:
          "Formester's AI generates the form. Filling it out is a separate workflow. If your goal is to auto-populate a form from source data (for example, auto-filling a shipping address from a CRM record), you can connect Formester to your CRM via our integrations. For respondent-facing forms, the person completing the form enters their own answers.",
      },
      {
        question: 'How much does the AI form generator cost?',
        answer: `Nothing to start. The free plan is $0 forever with unlimited forms and unlimited responses. Personal is ${personalMonthly.price} per month and removes Formester branding, Business is ${businessMonthly.price} per month and adds API access and PDF exports. No plan charges per form or per response.`,
      },
      {
        question: "How is Formester different from Jotform's AI form generator?",
        answer:
          "Both generate forms from a prompt. The difference shows up on the free tier: Jotform's free plan allows 5 forms and 100 submissions a month, while Formester's free plan has no caps on either. Jotform counters with a much larger template and integration catalog, which matters for complex enterprise workflows. If you are choosing on what you get without paying, Formester is the stronger option.",
      },
      {
        question: 'What inputs can I use to generate a form?',
        answer:
          'A plain-English prompt, a list of questions you already have, a PDF, an image, or a public URL. PDFs can be designed documents or scans of paper forms; the AI reads the structure either way and rebuilds it as interactive fields.',
      },
      {
        question: 'Does Formester train AI models on my form data?',
        answer:
          "No. Customer data is not used for analytics, advertising, or model training, whether ours or a third party's. That covers your prompts, your form content, and your respondents' submissions. Data is encrypted in transit and at rest, and Formester is GDPR, UK GDPR, and CCPA compliant.",
      },
      {
        question: 'Do respondents need an account to fill out my form?',
        answer:
          'No. You share a link, a QR code, or an embed, and anyone can complete the form in their browser. Anonymous submissions are supported if you prefer not to collect identity at all.',
      },
    ],
  },
}
