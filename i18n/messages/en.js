// Text that lives inside shared components (buttons, labels, mockups, defaults).
// Page copy stays in the page files. Components read this through useMessages(),
// which picks the file for the page's locale, so a translated page gets
// translated component text without passing props.
//
// Other locales must have exactly the same keys; tests/messages.test.mjs checks that.

export default {
  links: {
    signup: 'https://app.formester.com/users/sign_up',
    login: 'https://app.formester.com/users/sign_in',
  },

  // English pages keep the full nav with its dropdowns (Navbar.vue). Translated
  // pages get a short nav that links to the pages that exist in their language.
  nav: {
    login: 'Log in',
    startFree: 'Start free',
    toggle: 'Toggle navigation',
    menuIconAlt: 'Nav-menu-button',
    short: {
      aiFormGenerator: 'AI Form Generator',
      surveys: 'Surveys',
      questionnaires: 'Questionnaires',
      quizzes: 'Quizzes',
      tests: 'Tests',
      pricing: 'Pricing',
    },
  },

  // Same split as the nav: English pages keep their footer columns, translated
  // pages get the short columns.
  footer: {
    tagline: 'The AI form builder for teams that move fast — without breaking compliance.',
    hipaaTitle: 'View our HIPAA compliance status',
    hipaaAlt: 'HIPAA Compliant - Verified by Accountable',
    copyright: (year) => `© ${year} Formester, Inc. All rights reserved.`,
    legal: {
      dpa: 'DPA',
      privacy: 'Privacy',
      terms: 'Terms',
      cookies: 'Cookies',
      status: 'Status',
      security: 'Security',
    },
    short: {
      product: 'Product',
      company: 'Company',
      aiFormGenerator: 'AI Form Generator',
      surveys: 'AI Survey Generator',
      questionnaires: 'Questionnaire Maker',
      quizzes: 'AI Quiz Maker',
      tests: 'AI Test Creator',
      pricing: 'Pricing',
      about: 'About',
      security: 'Security',
      contact: 'Contact',
      help: 'Help Center',
    },
  },

  languageSwitcher: {
    // Names the button, e.g. "English – Choose a language".
    label: (language) => `${language} – Choose a language`,
  },

  // Suggests this language's version of a page to visitors whose browser prefers
  // it, so each file holds the text in its own language.
  languageBar: {
    text: 'This page is also available in English.',
    cta: 'View in English',
    close: 'Close',
  },

  cookieBanner: {
    label: 'Cookie consent',
    heading: 'We use cookies to improve your experience',
    // Followed by the policy link and a full stop.
    text: 'Cookies help us understand site performance, visitor interactions, and technical issues. Learn more in our',
    policyLink: 'Cookie Policy',
    reject: 'Reject',
    accept: 'Accept',
  },

  callToAction: {
    heading: 'Ready to build your perfect form?',
    description: 'Formester is the easiest way to create forms, collect data and automate your workflow',
    button: 'Get Started – It’s Free!',
  },

  faq: {
    badge: 'FAQ',
    heading: 'Questions we get a lot.',
    description: 'Find answers to common questions below, or reach out to our team for more help.',
  },

  testimonials: {
    badge: 'Testimonials',
    readMore: 'Read more',
    readLess: 'Read less',
    previous: 'Previous testimonial',
    next: 'Next testimonial',
    quote: (text) => `"${text}"`,
  },

  trustSeals: {
    label: 'Trusted by leading organisations',
  },

  trustBadges: {
    fiveStars: '5 stars',
    fourAndHalfStars: '4.5 stars',
  },

  integrations: {
    badge: 'Integrations',
    heading: 'Plays well with your stack.',
    description: 'Native connections to 50+ tools, plus webhooks and a typed API for the rest.',
    browseAll: 'Browse all integrations',
  },

  cardCarousel: {
    previous: 'Previous card',
    next: 'Next card',
  },

  cardGrid: {
    learnMore: 'Learn more',
  },

  featureShowcase: {
    step: (n) => `STEP ${n}`,
    imageAlt: 'Feature image',
  },

  benefits: {
    iconAlt: 'Feature icon',
  },

  heroV2: {
    screenshotAlt: 'Formester dashboard',
  },

  templateCard: {
    preview: 'Preview',
    useTemplate: 'Use template',
  },

  templateSection: {
    categories: 'Template categories',
  },

  templatePreview: {
    label: 'Form preview',
    banner: "This is a read-only preview — responses won't be saved",
    badge: 'Preview Mode',
    close: 'Close preview',
    frameTitle: 'Full form preview',
  },

  aiHero: {
    button: 'Generate Form',
    placeholder: 'Describe the form you need…',
    footer: ['Free forever', 'No credit card', 'Your prompt stays private'],
    suggestionsTitle: 'Try an example',
    usePrompt: 'Click to use this prompt',
    templatesText: 'Prefer a ready-made one? Browse templates',
    dropFiles: 'Drop files here',
    attach: 'Add PDF or image',
    removeFile: (name) => `Remove ${name}`,
    limits: (files, mb) => `Up to ${files} files, ${mb} MB each`,
    waitForUploads: 'Wait for your files to finish uploading',
    promptFirst: 'Type your prompt first, or pick an example below',
    generating: 'Generating your form…',
    generatingHint: 'This may take a minute. Hang tight!',
    progress: (n) => `${n}% completed`,
    tryAnother: 'Try another',
    saveNote: 'No account yet? Save your form and keep editing it free.',
    saveCta: 'Save this form free',
    previewTitle: 'Form preview',
    error: 'Unable to generate your form. Please try again.',
    uploadErrors: {
      tooMany: (max) => `Maximum ${max} files allowed.`,
      unsupported: 'Unsupported file type. Please upload a PDF or image file.',
      tooLarge: 'File exceeds 10 MB limit.',
      failed: 'Upload failed. Please try again.',
    },
  },

  pricing: {
    plans: {
      free: 'Free',
      personal: 'Personal',
      business: 'Business',
    },
    perMonth: 'per month',
    letsTalk: "Let's Talk",
    popular: 'Popular',
    mostPopular: 'MOST POPULAR',
    freeForever: 'Free forever',
    contactSales: 'Contact sales',
    startForFree: 'Start for free',
    // The cards and the mobile table say "Get Started"; the desktop table says "Get started".
    getStarted: 'Get Started',
    getStartedTable: 'Get started',
    included: 'Included',
    infoIconAlt: 'question icon',
  },

  // Home page: the "One connected platform" tabs and the mockups inside them.
  platform: {
    eyebrow: 'One connected platform',
    heading: 'Collect data once. Use it everywhere.',
    description:
      'Bring data in through forms or connected systems, then use it to generate documents, run workflows, and automate what happens next.',
    tabs: {
      forms: {
        label: 'Forms',
        cta: 'Explore forms',
        title: 'Collect the right information from anyone.',
        description: 'Create with AI, start from a template or PDF, and prefill each form with data you already have.',
        features: [
          { title: 'Build faster', description: 'Turn a prompt, template, or PDF into an editable form in minutes.' },
          {
            title: 'Ask only what matters',
            description: 'Use logic and existing data to ask only what each person needs to answer.',
          },
        ],
      },
      database: {
        label: 'Database',
        cta: 'Explore connected data',
        title: 'Bring your business data together—and put it to work.',
        description:
          'Store form responses, import records from other systems, and reuse the same data across forms, documents, workflows, and automations.',
        features: [
          {
            title: 'Bring data in',
            description: 'Combine form responses with records from spreadsheets, apps, and APIs.',
          },
          {
            title: 'Use it everywhere',
            description: 'Prefill forms, populate documents, and power every process from one data layer.',
          },
        ],
      },
      documents: {
        label: 'Documents',
        cta: 'Explore documents',
        title: 'Turn live data into documents that are ready to use.',
        description:
          'Populate agreements, invoices, certificates, and PDFs using data from forms, the database, or connected systems.',
        features: [
          {
            title: 'Use your own templates',
            description: 'Design polished documents that match your brand and existing process.',
          },
          {
            title: 'Generate and deliver',
            description: 'Create the right document from current data and send it automatically.',
          },
        ],
      },
      workflows: {
        label: 'Workflows',
        cta: 'Explore workflows',
        title: 'Guide data and people through every step.',
        description:
          'Build multi-step processes involving forms, assignments, approvals, documents, and human decisions.',
        features: [
          {
            title: 'Coordinate every participant',
            description: 'Give each person the right step, data, and decision at the right time.',
          },
          {
            title: 'Keep the full context',
            description: 'Carry the same record from intake through review, approval, and delivery.',
          },
        ],
      },
      automations: {
        label: 'Automations',
        cta: 'Explore automations',
        title: 'Run the next action without manual follow-up.',
        description:
          'React to form submissions, record updates, and workflow events with emails, integrations, AI actions, and background tasks.',
        features: [
          {
            title: 'React to any event',
            description: 'Trigger timely messages and actions whenever data or status changes.',
          },
          {
            title: 'Connect every system',
            description: 'Send data to the apps and APIs your business already depends on.',
          },
        ],
      },
    },
    formsMock: {
      ai: 'AI',
      prompt: 'Create a client intake form',
      title: 'Client intake',
      ready: 'Ready',
      fields: [
        { label: 'Full name', type: 'Short text' },
        { label: 'Work email', type: 'Email' },
        { label: 'Upload documents', type: 'File upload' },
      ],
      logic: 'Conditional follow-up added',
      flowLabel: 'Submission data flows into the connected platform',
      flow: ['Submission', 'Database', 'Workflow'],
    },
    databaseMock: {
      eyebrow: 'Database',
      title: 'Client records',
      sources: '3 sources connected',
      columns: ['Name', 'Status', 'Source'],
      statuses: { ready: 'Ready', review: 'Review', new: 'New' },
      sourceNames: { form: 'Form', hubspot: 'HubSpot', csv: 'CSV import' },
      usesLabel: 'Use this data in',
      uses: ['Forms', 'Documents', 'Workflows'],
    },
    documentsMock: {
      invoice: 'INVOICE',
      certificate: 'CERTIFICATE',
      contract: 'CONTRACT',
      quote: 'QUOTE',
    },
    workflowsMock: {
      eyebrow: 'Client onboarding',
      title: 'Workflow',
      live: 'Live',
      steps: [
        { title: 'Client submits intake', detail: 'Form step', state: 'Done' },
        { title: 'Team reviews details', detail: 'Human approval', state: 'Active' },
        { title: 'Generate agreement', detail: 'Document step', state: 'Next' },
        { title: 'Send for signature', detail: 'Final step', state: 'Queued' },
      ],
    },
    automationsMock: {
      newMessage: 'New Message',
      to: 'To',
      subject: 'Subject',
      subjectText: 'Thanks for your submission! 🎉',
    },
  },

  // Home page: the "From an idea to a working form" section.
  aiBuilderDemo: {
    eyebrow: 'AI Form Builder',
    heading: 'From an idea to a working form',
    description:
      'Describe what you need. Formester’s AI agent structures the questions, adds logic and validation, and gives you a form that is ready to edit and publish.',
    frameTitle: 'Formester AI agent building and reviewing a client onboarding form',
    frameSrc: '/ai-form-builder-motion/index.html',
    cta: 'Try the AI form builder',
    mobile: {
      label: 'AI-generated client onboarding form ready to publish',
      ai: 'AI',
      agentTitle: 'Built from your brief',
      agentDetail: '7 fields · logic and validation added',
      ready: 'Ready',
      formTitle: 'Client onboarding',
      formIntro: 'Tell us about your company and project.',
      publish: 'Ready to publish',
      companySection: 'Company details',
      contactName: 'Contact name',
      contactNameHint: 'First and last name',
      workEmail: 'Work email',
      workEmailHint: 'name@company.com',
      companyName: 'Company name',
      companyNameHint: 'Registered company name',
      projectSection: 'Project requirements',
      projectType: 'Project type',
      projectChoices: ['Website redesign', 'New product'],
      documents: 'Supporting documents',
      upload: 'Upload files',
      consent: 'Approval consent included',
    },
  },
}
