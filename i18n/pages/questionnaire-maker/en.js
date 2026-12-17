// Text for pages/questionnaire-maker.vue. Every language file here has the same
// keys; tests/page-text.test.mjs checks that. Links use the English path and
// switch to the translated page on their own.
import { USER_COUNT } from '../../../constants/userCount.js'

export default {
  meta: {
    title: 'Free Online Questionnaire Maker with AI | Formester',
    description:
      'Make a questionnaire for free. Describe it or upload a PDF, and the AI writes the questions. Unlimited questionnaires and responses on the free plan.',
    keywords:
      'questionnaire maker, online questionnaire maker, free questionnaire builder, free online questionnaire, ai questionnaire, how to make likert scale questionnaire, team building questionnaire',
    published: '2024-06-07',
    modified: '2026-12-15',
    home: 'Home',
    breadcrumb: 'Questionnaire Maker',
    appName: 'Formester Questionnaire Maker',
    appDescription:
      'Online questionnaire maker with AI, templates and response reports. The free plan has unlimited questionnaires, unlimited responses and every question type. Logic starts on the Personal plan.',
  },

  hero: {
    title: 'Free Online Questionnaire Maker',
    description:
      'Describe what you want to ask, paste questions you already have, or upload a PDF or image. The AI builds a draft questionnaire that you can edit, then share by link, QR code or embed. The free plan has no limit on questionnaires or responses.',
    button: 'Create free questionnaire',
    placeholder: 'Describe your questionnaire, paste your questions, or add a PDF or image…',
    suggestionsTitle: 'Try one of the most asked for',
    templatesLink: 'Prefer a ready-made one? Browse questionnaire templates',
    // Examples built from the most common questionnaire prompts people typed into
    // the AI builder. The AI receives the text, so it's written as a short brief.
    suggestions: {
      students: {
        label: 'Student feedback on this term',
        text: 'Create a student feedback questionnaire about this term, with rating scales and one open question.',
      },
      patients: {
        label: 'Patient intake with medical history',
        text: 'Create a patient intake questionnaire with symptoms, medical history and contact details.',
      },
      research: {
        label: 'Anonymous research with consent',
        text: 'Create an anonymous questionnaire for my research project, with a consent question and Likert-scale items.',
      },
      employees: {
        label: 'Employee workload and support',
        text: 'Create an anonymous employee survey about workload, team support and growth, with rating scales.',
      },
      market: {
        label: 'Market research for a new product',
        text: 'Create a market research questionnaire about a new product: who buys it, how often, and what price feels fair.',
      },
      customers: {
        label: 'Customer satisfaction, 0 to 10',
        text: 'Create a customer satisfaction survey with a 0 to 10 recommend question and one open comment box.',
      },
    },
    footer: ['Free plan, no credit card needed', 'No coding required', `✓   Trusted by ${USER_COUNT} users`],
  },

  trustBadges: {
    title: `Trusted by ${USER_COUNT} businesses worldwide`,
  },

  steps: {
    title: 'How to Make a Free Online Questionnaire',
    description: 'Start from a prompt, a file, a template or a blank questionnaire. Then follow these four steps.',
    start: {
      title: 'Start with AI or a template',
      description_markdown:
        'Describe your questionnaire, paste questions you already have, or [upload a PDF](/features/convert-pdf-to-fillable-form/) or image. The AI writes a draft with fitting question types, such as rating scales for opinions and choices for facts. You can also pick a template or start blank.',
      imageAlt: 'Navigate to “Create with AI” Tab',
    },
    edit: {
      title: 'Edit the questions',
      description_markdown:
        'Reword, reorder or delete any question. Add the types the draft missed, like a ranking question or a matrix grid. Then [add your logo and pick a theme](/features/branding-kit/) so the questionnaire looks like your brand.',
      imageAlt: 'Describe your Form',
    },
    preview: {
      title: 'Preview and test it',
      description_markdown:
        'Open the preview and answer it yourself, on a phone and a laptop. Mark the questions people must answer. You can also [limit the number of responses or set a closing date](/features/form-limiter/).',
      imageAlt: 'Add Your Questions (Optional)',
    },
    share: {
      title: 'Share it and read the answers',
      description:
        'Publish, then share the link, print the QR code, or embed the questionnaire on your website. Answers show up in your dashboard as people submit them, with a chart for each question.',
      imageAlt: 'Customize Your Form',
    },
  },

  free: {
    title: "What's Free in Formester's Questionnaire Maker",
    description:
      'You can make, share and analyze a questionnaire without paying. Here is what the free plan covers, and what costs extra.',
    unlimited: {
      title: 'Unlimited questionnaires and responses',
      description:
        'Make as many questionnaires as you need and collect as many answers as you get. There is no cap on questions per questionnaire either.',
    },
    ai: {
      title: 'AI that reads your files',
      description:
        'Build 2 questionnaires a day with AI. Upload a PDF or an image (PNG, JPG, GIF or WebP) up to 10 MB, and the AI turns it into questions.',
    },
    questionTypes: {
      title: 'Every question type',
      description:
        'Rating scales, ranking, matrix grids, picture choice, file uploads and signatures are all on the free plan.',
    },
    sharing: {
      title: 'Sharing and reports',
      description:
        'Share by link, QR code or embed. See a chart for each question, where people drop off, and download the answers as a CSV file.',
    },
    integrations: {
      title: 'Integrations',
      description_markdown:
        'Send answers to one Google Sheet, and to [Slack](/integrations/slack/), [Notion](/integrations/notion/), Mailchimp or Zapier.',
    },
    paid: {
      title: 'What needs a paid plan',
      description_markdown:
        'Logic that shows or skips questions, and removing Formester branding, start on the [Personal plan](/pricing/). [Seeing unfinished answers](/features/partial-submissions/) and PDF exports are on Business.',
    },
  },

  questionTypes: {
    eyebrow: 'Question types',
    title: 'Question types, and when to use each',
    description:
      'Pick the type that fits the answer you need. The AI can use all of them: short and long text, single and multiple choice, picture choice, dropdown, rating scale, star rating, ranking, matrix grid, number, date, [file upload](/features/file-upload-forms/) and [signature](/features/electronic-signature/).',
    rating: {
      title: 'Rating scale',
      description:
        'Use it to measure how much someone agrees or how satisfied they are. A 5-point scale is easy to answer. Keep the labels balanced, with as many positive points as negative ones.',
    },
    choice: {
      title: 'Single and multiple choice',
      description:
        'Use them for facts and fixed categories, like age group or which features someone uses. They are fast to answer and easy to chart. Keep the list short on phones.',
    },
    text: {
      title: 'Open text',
      description:
        "Use it when you want answers in people's own words, or when you don't know the options yet. Each one takes effort to answer, so use only a few per questionnaire.",
    },
    ranking: {
      title: 'Ranking',
      description:
        'Use it when you need to know what matters most, out of several options. People drag the options into order, so keep the list to about five.',
    },
  },

  design: {
    title: 'Logic, Design and Sharing',
    description: 'Make the questionnaire fit the people answering it, then put it where they are.',
    logic: {
      title: 'Logic that skips questions',
      description_markdown:
        '[Show or skip questions](/features/conditional-logic/) based on earlier answers, so people only see what applies to them. Logic starts on the Personal plan. There, you can also ask the AI to add the rules for you.',
    },
    brand: {
      title: 'Your brand, on any plan',
      description:
        'Add your logo and pick a theme. Show one question at a time with card-style questionnaires, which are easy to answer on a phone. Removing Formester branding starts on Personal.',
    },
    share: {
      title: 'Share it where people are',
      description_markdown:
        'Share a link, [print a QR code](/features/qr-code-generator/) for a room or a flyer, or [embed the questionnaire](/features/embed-forms/) on your website. Close it on a set date or after a set number of answers.',
    },
  },

  answers: {
    title: 'See and Use the Answers',
    description:
      'Every answer is stored in your Formester account. Read it there, or send it to the tools you already use.',
    charts: {
      title: 'A chart for every question',
      description_markdown:
        'Each question gets [its own chart](/features/form-analytics/), so you see how people answered at a glance. Drop-off data shows the question where people stop.',
    },
    download: {
      title: 'Download or sync the answers',
      description_markdown:
        'Download every answer as a CSV file for Excel, SPSS or R. Or send new answers to [Google Sheets](/integrations/google-sheets/) as they come in.',
    },
    act: {
      title: 'Act on each answer',
      description_markdown:
        '[Get an email when someone submits](/features/email-notification-for-form-submission/), post answers to Slack, or [start a workflow](/features/workflows/). [Zapier](/integrations/zapier/) and webhooks connect Formester to thousands of other apps.',
    },
  },

  templates: {
    title: 'Free Questionnaire Templates',
    description:
      'Start from one of more than 70 free survey and questionnaire templates, then change the questions to fit.',
    button: 'More templates',
  },

  teams: {
    eyebrow: 'Who builds with Formester',
    title: 'Who builds questionnaires with Formester',
    description: 'Each card links to a template you can copy and edit.',
    research: {
      title: 'Market researchers',
      description:
        'Brand awareness checks, product concept tests and customer segment studies. Use rating scales and matrix grids, then download the answers as a CSV file.',
      button: 'Market research template',
    },
    hr: {
      title: 'HR and people teams',
      description:
        'Engagement pulses, onboarding check-ins, exit interviews and training feedback. Read the results for each question as answers come in.',
      button: 'Engagement template',
    },
    customerSuccess: {
      title: 'Customer success',
      description:
        '[NPS](/blog/how-to-make-a-net-promoter-score-survey/), CSAT and follow-ups after a support ticket. Send one email to happy customers and another to unhappy ones, based on their score.',
      button: 'CSAT template',
    },
    marketing: {
      title: 'Marketing and lead generation',
      description:
        'Lead qualification and content preference questionnaires. Add a [calculated score](/features/calculating-fields/) to rank leads, and send answers to [Mailchimp](/integrations/mailchimp/) or your CRM.',
      button: 'Lead-gen templates',
    },
    events: {
      title: 'Event and operations teams',
      description:
        'Questions before the event, session feedback and surveys after it. Print a QR code so people can answer from their phones at the venue.',
      button: 'Event feedback template',
    },
    academic: {
      title: 'Academic and student researchers',
      description:
        'Coursework questionnaires, dissertation fieldwork and class feedback. The free plan has no response limit, and answers download as a CSV file for SPSS or R.',
      button: 'Assessment templates',
    },
  },

  privacy: {
    eyebrow: 'Privacy and data ownership',
    title: "Your questionnaire data is yours. We don't train AI on it.",
    paragraphs: [
      "Your prompts, files, questions and answers are your data. Our Data Processing Addendum says we don't use them to train AI models, run ads or do marketing.",
      'Data is encrypted at rest and sent over TLS. Formester follows GDPR, UK GDPR and CCPA. We are not SOC 2 or ISO 27001 certified yet. For health data, we sign a HIPAA BAA on the [Enterprise plan](/enterprise/).',
    ],
    quoteLabel: 'DPA section 4.4 · January 2026',
    quote:
      '"Formester shall not use Customer Data for purposes of analytics, advertising, marketing, or training of artificial intelligence or machine learning models, except as strictly necessary to provide the Services."',
    quoteSource: 'Formester Data Processing Addendum, effective January 2026.',
    dpaLink: 'Read the DPA →',
    securityLink: 'Security overview →',
  },

  testimonials: {
    title: 'What Formester Customers Say',
    // Translations say here that the quotes were translated.
    note: '',
    jilson:
      'Formester is really easy to use and an exceptional alternative for Typeform. We use it for call for papers, lead registrations, feedback and surveys and it cannot be simpler.',
    costanza:
      "Formester is simple enough for non-developers and sophisticated enough for developers. I'd say being able to choose between simplicity and complexity is one of this product's strengths. In addition, the founder is available to answer questions and doubts, which does not happen every day.",
    deepika:
      "Formester AI form builder has lots of customisation options. It's very easy to generate online forms. Forms generated are also very user friendly it supports both mobile and desktop version. It also allows us to build our own custom themes. File upload is also possible in surveys. I love the simplicity with which I can create forms within couple of minutes without any coding knowledge. The UI is very attractive and easy to use. No prior experience is required to use it.",
    alex: "Tried like 4 quiz tools for our lead gen funnel before this and honestly this is the only one I didn't end up hating. AI did most of the work and the customization actually works.",
    chris:
      'Very intuitive and the surveys look genuinely professional out of the box. Most importantly, I requested a custom rating scale and they shipped it within hours. Stellar support that is hands-down better than the Jotform.',
    michele:
      "I'm migrating my forms from Paperform, where I've been a user for over 4 years. Loving the software so far! I've already replaced Paperform form embeds & popups on my sites & my husband's websites with Formester forms",
  },

  compare: {
    eyebrow: 'Questionnaire or survey?',
    title: "Questionnaire, survey or form: what's the difference?",
    description:
      'People often use the three words for the same thing. The difference tells you which template to start from. Read more in [survey vs questionnaire](/blog/survey-vs-questionnaire/).',
    questionnaire: 'Questionnaire',
    survey: 'Survey',
    form: 'Form',
    whatItIs: {
      label: 'What it is',
      questionnaire: 'The list of questions.',
      survey: 'The whole study: who you ask, how many, and what the answers show.',
      form: 'A page that collects details for one task.',
    },
    usedFor: {
      label: 'Used for',
      questionnaire: 'Finding out opinions, habits and facts from people.',
      survey: 'Drawing conclusions about a larger group.',
      form: 'Sign-ups, bookings, applications and payments.',
    },
    startHere: {
      label: 'Start here',
      questionnaire: 'Questionnaire templates',
      survey: 'AI Survey Generator',
      form: 'AI Form Generator',
    },
    example:
      "For example, a medical history form is a questionnaire. A study that gives it to 400 patients is a survey. A page for booking a doctor's appointment is a form.",
  },

  faq: {
    title: 'FAQs',
    items: [
      {
        question: 'How can I create my own questionnaire for free?',
        answer:
          "Type what you want to ask in the box at the top of this page, or add a PDF or image of questions you already have. The AI builds a draft you can edit, or you can start from a template. Formester's free plan has unlimited questionnaires and responses, and you don't need a credit card. When it's ready, share it as a link, a QR code or an embed.",
      },
      {
        question: 'Can AI create a questionnaire?',
        answer:
          'Yes. Describe the topic and who will answer, and the AI writes the questions and picks a type for each one. You can also upload a PDF or a photo of a paper questionnaire, and the AI turns it into an online one. Read the draft and edit it before you share it.',
      },
      {
        question: 'Can ChatGPT create a survey?',
        answer:
          "ChatGPT can write survey questions as text, but it can't put them online or collect answers. Paste those questions into Formester's AI box and it turns them into a questionnaire people can fill in.",
      },
      {
        question: 'What app can I use to create a questionnaire?',
        answer:
          "You can use Formester in your web browser, so there's nothing to install. People can answer on any phone or computer. Other online form builders work too, such as Google Forms or Typeform.",
      },
      {
        question: 'Does Formester have skip logic?',
        answer:
          'Yes, on the Personal plan and up. Logic shows or skips questions based on earlier answers, so people only see what applies to them.',
      },
      {
        question: 'What is the difference between a questionnaire and a survey?',
        answer:
          'A questionnaire is the list of questions. A survey is the whole study that uses it: who you ask, how many people, and what the answers show. A medical history form is a questionnaire, and a study that gives it to 400 patients is a survey.',
      },
      {
        question: 'Is my data used to train AI?',
        answer:
          "No. Our Data Processing Addendum says we don't use your questions or answers to train AI models, run ads or do marketing.",
      },
    ],
  },

  cta: {
    title: 'Make Your Free Questionnaire',
    description:
      'The free plan has unlimited questionnaires and responses, every question type and the AI builder. No credit card needed.',
    button: 'Start for free',
  },
}
