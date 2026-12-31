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
      tools: 'Tools',
      polls: 'Poll Maker',
      fillablePdf: 'Fillable PDF Creator',
      consentForms: 'Consent Form Generator',
      orderForms: 'Order Form Creator',
      googleFormsAlternative: 'Google Forms Alternative',
      compare: 'Compare',
      contactForms: 'Contact Form Generator',
      contracts: 'Contract Generator',
      canvaForms: 'Canva Form Builder',
      jotformAlternative: 'Jotform Alternative',
      typeformAlternative: 'Typeform Alternative',
      surveymonkeyAlternative: 'SurveyMonkey Alternative',
      product: 'Product',
      company: 'Company',
      aiFormGenerator: 'AI Form Generator',
      surveys: 'AI Survey Generator',
      questionnaires: 'Questionnaire Maker',
      quizzes: 'AI Quiz Maker',
      tests: 'AI Test Generator',
      pricing: 'Pricing',
      about: 'About',
      security: 'Security',
      contact: 'Contact',
      help: 'Help Center',
      features: 'Features',
      featuresOverview: 'All Features',
      conditionalLogic: 'Conditional Logic',
      fileUpload: 'File Upload Forms',
      payments: 'Payment Forms',
      embedForms: 'Embed Forms',
      offlineForms: 'Offline Forms',
      autoresponder: 'Autoresponder Emails',
      eSignature: 'E-Signatures',
      qrCodes: 'QR Code Generator',
      formLimiter: 'Form Limiter',
      integrations: 'Integrations',
      saveAndContinue: 'Save and Continue',
      approvals: 'Approval Workflows',
      inspection: 'Inspection Form Builder',
      grading: 'AI Grading',
      tallyAlternative: 'Tally Alternative',
      formstackAlternative: 'Formstack Alternative',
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
    subheading: 'Discover what our customers have to say about their experience with us',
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

  integrationsDirectory: {
    heading: 'All integrations',
    searchPlaceholder: 'Search integrations…',
    searchLabel: 'Search integrations',
    showing: (n) => `Showing ${n} integration${n === 1 ? '' : 's'}`,
    emptyTitle: 'No integrations match your search',
    emptyBody: 'Try a different name, or connect it through Zapier and webhooks — they cover 8,000+ apps.',
    request: 'Request an integration',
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
    heading: 'Pre-Designed Templates',
    subheading: 'Get Started Quickly with Ready-Made Form Templates',
    moreTemplates: 'More Templates',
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
    quizPreviewNote: 'Preview only. Submit to see your score here. Your answers and score won’t be saved.',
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
  // Fillable PDF creator (components/tools/pdf/*).
  pdfTool: {
    counts: {
      pages: (n) => `${n} ${n === 1 ? 'page' : 'pages'}`,
      fields: (n) => `${n} ${n === 1 ? 'field' : 'fields'}`,
    },
    fieldTypes: {
      text: 'Text',
      multiline: 'Paragraph',
      checkbox: 'Checkbox',
      radio: 'Radio',
      dropdown: 'Dropdown',
      date: 'Date',
      signature: 'Signature',
    },
    fieldTitles: {
      text: 'Text field',
      multiline: 'Paragraph field',
      checkbox: 'Checkbox field',
      radio: 'Radio field',
      dropdown: 'Dropdown field',
      date: 'Date field',
      signature: 'Signature field',
    },
    layoutTypes: { header: 'Heading', text: 'Text', line: 'Line', rectangle: 'Box', image: 'Image' },
    palette: {
      fields: 'Fields',
      layout: 'Layout',
      add: (label) => `Add ${label}`,
      hint: 'Drag a field onto the page, or click one to place it below the last field.',
    },
    editor: {
      savedInBrowser: 'saved in this browser',
      resumeTitle: 'Continue where you left off',
      resume: 'Resume editing',
      startOver: 'Start over',
      startOverConfirm: 'Start over? This clears the current document from this browser.',
      dropAria: 'Drop a PDF here or click to choose one',
      reading: 'Reading your PDF…',
      dropTitle: 'Drop a PDF to make it fillable',
      dropSub: 'Up to 10 MB · 50 pages · existing fields are kept',
      choose: 'Choose a PDF',
      blankTitle: 'Start from a blank page',
      blankSub: 'Lay out headings, text and fields yourself.',
      letterDims: '8.5 × 11 in',
      a4Dims: '210 × 297 mm',
      portrait: 'Portrait',
      landscape: 'Landscape',
      openBlank: 'Open blank editor',
      brand: 'Fillable PDF creator',
      untitled: 'untitled',
      undo: 'Undo (⌘Z)',
      redo: 'Redo (⇧⌘Z)',
      zoomOut: 'Zoom out',
      zoomIn: 'Zoom in',
      edit: 'Edit',
      testFill: 'Test fill',
      download: 'Download',
      bookmark: 'Bookmark this tool',
      close: 'Close editor (your work is saved)',
      testBannerTitle: 'Test-fill mode.',
      testBannerText:
        'This is exactly what recipients get. Type into the fields to check sizes and tab order. Nothing you type here is saved into the download.',
      pages: 'Pages',
      addPage: 'Add page',
      removePage: (n) => `Remove page ${n}`,
      pageLabel: (n, total) => `Page ${n} of ${total}`,
      generating: 'Generating your PDF…',
      previewTitle: 'Test-fill preview',
      tipsTitle: 'Nothing selected',
      tipsIntro: 'Click a field on the page to edit its name, options and look.',
      tipsDrag: 'Drag from the palette, or click a palette item to place it.',
      tipsRadios: 'Radios with the same field name become one group.',
      tipsSwitchBefore: 'Switch to ',
      tipsSwitchAfter: ' to try the form before downloading.',
      foundFields: (n) => `Found ${n} existing fields in this PDF.`,
      bookmarkHint: (key) => `Press ${key} + D to bookmark this tool.`,
      previewFailed: 'Could not build the preview. Try again.',
      downloadedFlat: 'Downloaded a flattened copy.',
      downloadedFillable: 'Downloaded your fillable PDF.',
      downloadFailed: 'Download failed. Try again.',
    },
    props: {
      page: (n, w, h) => `Page ${n} · ${w} × ${h} pt`,
      duplicate: 'Duplicate (⌘D)',
      delete: 'Delete',
      fieldType: 'Field type',
      fieldName: 'Field name',
      nameClash: (name) => `Another field uses this name. It will be exported as ${name}_2.`,
      nameHelp: 'Shown to tools that read the PDF. Keep it unique.',
      optionValue: "This option's value",
      optionHelp: 'Radios with the same field name form one group.',
      options: 'Options (one per line)',
      tooltip: 'Tooltip',
      tooltipDate: 'MM/DD/YYYY',
      tooltipText: 'Shown on hover',
      defaultValue: 'Default value',
      none: 'None',
      required: 'Required',
      checkedByDefault: 'Checked by default',
      allowCustom: 'Allow custom text',
      readOnly: 'Read only',
      fontSize: 'Font size',
      maxLength: 'Max length',
      comb: 'Comb cells (one character per box)',
      align: 'Align',
      alignLeft: 'Left',
      alignCenter: 'Center',
      alignRight: 'Right',
      border: 'Border',
      textColour: 'Text colour',
      whiteFill: 'White fill behind the field',
      text: 'Text',
      colour: 'Colour',
      bold: 'Bold',
      borderColour: 'Border colour',
      thickness: 'Thickness',
      position: 'Position and size (pt)',
      geoX: 'X',
      geoY: 'Y',
      geoW: 'W',
      geoH: 'H',
      shortcutsTitle: 'Shortcuts',
      shortcuts: '⌘D duplicate · ⌫ delete · arrows nudge · ⌘Z undo',
    },
    download: {
      title: 'Looks right? Choose how to use it.',
      sub: (fields) => `${fields} · opens fillable in Acrobat, Preview, Chrome and Firefox.`,
      cardTitle: 'Download the PDF',
      cardSub: 'Free. No account.',
      fillable: 'Fillable PDF',
      flattened: 'Flattened copy',
      preparing: 'Preparing…',
      downloadingFlat: 'Your flattened copy is downloading.',
      downloadingFillable: 'Your fillable PDF is downloading.',
      shareNote: 'Know someone who still sends non-fillable PDFs? Share this free tool.',
      nextText: 'Want people to fill this online and get the answers in one place? Turn it into an online form.',
      nextButton: 'Turn it into an online form',
      copied: 'Link copied',
      copyLink: 'Copy link',
      share: 'Share…',
      email: 'Email',
      recommended: 'Recommended',
      fillLinkTitle: 'Get a fill link instead',
      fillLinkSub: 'Send a link, not a file.',
      fillLinkCopy: 'People fill it on any device, every answer lands in one place, and you stop chasing attachments.',
      fillLinkBold: 'Free and unlimited.',
      businessBefore: 'Want this PDF auto-filled for every response? That is Formester Business, ',
      businessPrice: '$49/mo',
      businessAfter: '.',
      createFillLink: 'Create fill link',
      signaturesTitle: 'Request signatures',
      signaturesSub: 'Legally binding, with audit trail.',
      privacy: 'Saved in this browser. Nothing was uploaded.',
      shareText: 'Free fillable PDF creator: add real form fields to any PDF in your browser. No signup, no watermark.',
      emailSubject: 'A free fillable PDF creator',
      nativeTitle: 'Free fillable PDF creator',
      copyPrompt: 'Copy this link',
    },
  },

  testimonialWall: {
    aggregateLabel: 'Aggregate ratings',
    reviews: (n) => `${n} review${n === 1 ? '' : 's'}`,
    outOf5: (rating) => `${rating} out of 5`,
    showLess: 'Show less',
    readMore: 'Read more',
    verified: 'Verified',
  },

  comparisonTable: {
    alternative: 'Alternative',
    // Cell values that count as "no" and get a cross instead of a tick (lower case, split on |).
    negative: 'no|none|not included|n/a|—|-',
  },

  mostUsedFeatures: {
    tagline: 'Impress users. Capture more leads. Grow your brand.',
  },

  simpleSteps: {
    imageAlt: 'Step image',
  },

  usecases: {
    description: 'Learn how Formester can help your business.',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    previousAlt: 'Previous',
    nextAlt: 'Next',
  },

  heroTabs: {
    learnMore: 'Learn More',
    tickAlt: 'tick',
    iconAlt: (label) => `${label} icon`,
    screenshotAlt: (label) => `${label} screenshot`,
  },

  threeSteps: {
    heading: 'How to create an online form with Formester in 3 simple steps',
    subheading:
      'Skip the hassle of learning how to create HTML forms from scratch. With Formester, you can concentrate on the questions you want to ask and easily build free online forms. Increase your response rates with our user-friendly form creator!',
    step: (n) => `Step ${n}`,
    step1Title: 'Create a Custom Form',
    step1Description:
      "Open the online form maker in Formester. Decide if you want to start with a blank page or use one of the available pre-designed templates. Combine blocks to create a survey, quiz, registration form, online order form, or any other custom web form. Add standard fields like Name, Email, Phone, Date, Text Input, or File Upload by simply dragging and dropping these blocks into your form. Create multiple choice questions, drop-down lists, ratings, and scales – all with just a few clicks. Once your questions are ready, open the form designer. Choose a built-in form design theme that suits your preferences. Customize the colors, fonts, and buttons until you achieve a web form design that truly represents your brand! That's it – your form is ready.",
    step1Alt: 'build your form easy with formester form builder',
    step2Title: 'Publish and Share',
    step2Description:
      "Activate the form in the Publish section so that people can view and fill it out. Now let everyone access your online form: Add the link to the form page to a button on your website. Alternatively, share a direct link to your form on social networks. If you need a website form, use the embed code that is automatically generated by Formester's website form creator. Simply copy and paste it to the desired web page – no HTML coding required. Whichever sharing method you choose, there's no need to set up any additional server integrations. Everything will be processed through Formester's software.",
    step2Alt: 'share your form',
    step3Title: 'Gather and Analyze Responses',
    step3Description:
      "You don't have to constantly check your dashboard for new responses – you'll receive email notifications when submissions occur. Sit back and get to know your customers one person at a time. Export results as Excel documents or Google Sheets for analysis at your convenience. Alternatively, evaluate key stats and response data in informative visualizations through Formester's web interface. With this valuable data, you can plan ahead for the next steps of your project or business!\"",
    step3Alt: 'Third slide',
  },

  featureHero: {
    headingStart: 'Unleash Your Form',
    headingHighlight: 'Potential',
    headingEnd: 'with Formester',
    subheading:
      'Experience the perfect blend of simplicity and versatility, empowering you to create engaging and efficient forms effortlessly.',
    button: 'Create Form for Free',
    noCard: 'No credit card required',
    unlimited: 'Unlimited forms',
    imageAlt: 'Feature Hero image',
  },

  featureContainer: {
    viewMore: 'View More',
  },
}
