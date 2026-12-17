// Text for pages/ai-quiz-maker.vue. Every language file here has the same
// keys; tests/page-text.test.mjs checks that. Links use the English path and
// switch to the translated page on their own.
import { personalMonthly } from '../../../constants/plan.js'
import { USER_COUNT } from '../../../constants/userCount.js'

export default {
  meta: {
    title: 'Free AI Quiz Maker for Teachers, Trainers, HR | Formester',
    description:
      'Turn a prompt or a PDF into a scored or outcome quiz in seconds with Formester free AI quiz maker for teachers, trainers, HR, and marketers. Edit, share, and track.',
    keywords: '',
    published: '2024-06-07',
    modified: '2026-12-18',
    home: 'Home',
    breadcrumb: 'AI Quiz Maker',
    appName: 'Formester AI Quiz Maker',
    appDescription:
      'Turn any prompt or PDF into a scored, outcome, or personality quiz in 30 seconds. Edit every AI-drafted question, share via link, QR code, or embed, and track results in one dashboard.',
  },

  hero: {
    // The words between ** are highlighted.
    title: 'AI Quiz Maker that turns any prompt or a PDF into **a scored quiz** in 30 seconds',
    description:
      'Create quizzes faster with AI. Just enter a topic and our AI quiz generator will generate questions, answers, and scoring for you.',
    button: 'Generate my quiz',
    placeholder: 'Photosynthesis for grade 8: 10 multiple-choice questions with explanations',
    // The AI receives the text, so it's written as a short brief.
    suggestions: {
      science: {
        label: 'Grade 8 science quiz',
        text: 'Create a grade 8 photosynthesis quiz with 10 multiple-choice questions and scoring.',
      },
      outcome: {
        label: 'Outcome quiz',
        text: 'Create a 5-question "which plan fits you" outcome quiz with email capture.',
      },
      compliance: {
        label: 'Compliance quiz',
        text: 'Create a workplace harassment quiz with 10 questions, 80% pass mark, and certificate.',
      },
    },
    footer: ['No Coding Required', `${USER_COUNT} Active Users`, 'No Credit Card Required'],
  },

  trustBadges: {
    title: `Trusted by ${USER_COUNT} Teachers, HR, Marketers, and Trainers`,
    description:
      'Create quizzes with confidence. Formester is rated highly across leading review platforms for its AI quiz generator, ease of use, and automatic scoring features.',
  },

  overview: {
    title: 'Inputs, question types, and everywhere your quiz goes',
    description: 'What you can feed in, what comes out, and where it can live.',
    inputs: {
      title: 'What Formester reads',
      label: 'Inputs',
      description:
        'A plain text prompt, a list of questions you already have, or a PDF of the source material (up to 100 MB on Free, 1 GB on Personal, 50 GB on Business). Type the topic and let the AI write from there, or upload the chapter, deck, or article you want to test on.',
      tags: ['Prompt', 'Question list', 'PDF', 'Up to 50 GB'],
    },
    questionTypes: {
      title: 'What the AI generates',
      label: 'Question types',
      description:
        'Multiple choice, single choice, dropdowns, and true or false (delivered as single-choice with True and False as the two options). Mix question types in a single quiz, weight them differently per question, add negative marking for wrong answers, and turn on answer validation so each wrong pick gets an instant hint or explanation.',
      tags: ['Multiple choice', 'Single choice', 'Dropdown', 'True / false', 'Negative marking', 'Answer validation'],
    },
    sharing: {
      title: 'Where your quiz lives',
      label: 'Sharing and embedding',
      description:
        'Public link, QR code, and embed snippet out of the box. Email it, post it on a product page, drop it in a training portal, or print the QR onto a handout.',
      tags: ['Link', 'QR code', 'Embed', 'Email', 'Print'],
    },
    results: {
      title: 'What you get back',
      label: 'Scoring and analytics',
      description:
        'Per-quiz score, per-question breakdown, time spent, completion rate, partial-submission recovery, and drop-off by question. Push results into HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion, or any of the 1,000+ apps Formester connects to, or trigger a webhook on every submission.',
      tags: ['Auto-score', 'Pass / fail', 'Outcome routing', 'Partial submissions', 'Webhook', '1,000+ integrations'],
    },
  },

  quality: {
    eyebrow: 'Question quality',
    title: 'The model writes the first draft. You ship the final one.',
    description:
      'Formester runs on Google Gemini, grounds every question in the content you uploaded, shows you the source passage next to each question during review, flags any answer the model marked correct where the source text is ambiguous, and locks nothing until you click publish. Your uploaded content is not used to train any third-party model. The review workflow is not optional, and that is on purpose.',
    quoteLabel: 'Why review matters',
    quote: '"AI-generated test items need human review before use."',
    quoteNote:
      "Independent research consistently finds that AI-generated questions require human review before they are used with students or trainees. Formester's review workflow makes that step the default, not an afterthought.",
  },

  steps: {
    title: 'How to build a quiz in under a minute',
    description: 'Four steps from zero to a quiz you can send.',
    content: {
      title: 'Bring your content',
      description:
        'Paste a prompt like "Algebra basics for grade 9, 10 multiple-choice questions" or upload a PDF of the chapter, training deck, or article you want to test on. Formester reads it and pulls out the facts worth testing.',
    },
    shape: {
      title: 'Pick the shape',
      description:
        'Choose how many questions and the format you want (multiple choice, single choice, dropdown, image-based, or video). Scored or outcome, timed or untimed, with answer validation on or off.',
    },
    review: {
      title: 'Review and edit',
      description:
        'The draft lands in the quiz builder. Rewrite the wording, swap a correct answer, add a question the AI missed, change the point values, set a passing score. Nothing ships until you say so.',
    },
    share: {
      title: 'Share and track',
      description:
        'Publish a public link, generate a QR, or embed the quiz on your site. Every submission lands in the dashboard with score, time taken, completion rate, and partial-submission recovery. Push results into HubSpot, Salesforce, Google Sheets, Slack, or any of the 1,000+ apps Formester connects to.',
    },
  },

  benefits: {
    title: 'Why teams pick Formester over the ten other AI quiz makers',
    description: 'Generating the quiz is the easy part. The reason you stay is what happens after.',
    faster: {
      title: 'Create Engaging Quizzes Faster',
      description:
        "Design fun and interactive quizzes that keep your users engaged using AI, whether they're for learning or entertainment.",
    },
    setup: {
      title: 'Quick and Easy Setup',
      description:
        'With our AI-powered outcome quiz maker, you can create quizzes quickly, even if you have no prior experience.',
    },
    scoring: {
      title: 'Score it your way',
      description:
        'Scored quizzes with pass/fail thresholds, outcome quizzes that route people to a result based on their answers, or a hybrid that does both. Weighted points per question, negative marking for wrong answers, quiz timers, and answer validation that fires an instant hint or explanation when a learner picks wrong. All built in.',
    },
    outcomes: {
      title: 'Fully Customizable Outcomes',
      description: "Tailor quiz outcomes based on users' responses, making every quiz unique and relevant.",
    },
    editing: {
      title: 'Edit every question before you ship',
      description:
        "AI writes the first draft, not the final one. Reorder questions, rewrite answer choices, change the correct answer, or delete the ones that don't fit. Your quiz, your wording.",
    },
    results: {
      title: 'Instant Results and Feedback',
      description:
        "Get immediate results for your participants. They'll know their scores or outcomes right after finishing the quiz.",
    },
    sharing: {
      title: 'Share as a link, QR code, or embed',
      description:
        'Every quiz comes with a public link and a QR code, and embeds on any site with a two-line snippet. Put it in an email, a training module, a Slack message, or a product page. Responses land in the same dashboard either way.',
    },
    useCases: {
      title: 'Use for Multiple Use Cases',
      description:
        'Use quizzes for various purposes, like education, customer feedback, or team training, making your quizzes valuable across different fields.',
    },
  },

  audience: {
    eyebrow: "Who it's for",
    title: 'Who uses the **AI quiz maker**',
    description: 'Built for anyone who needs fast, reliable, professional quizzes without manual work.',
    teachers: {
      tag: 'Teachers',
      body: 'Upload a chapter PDF or paste your lesson outline, and Formester drafts a graded quiz that maps to what you actually taught. Auto-score it, turn on answer validation so each wrong answer comes with a hint or explanation, and watch the dashboard for the kid who is falling behind in week four, not week fourteen.',
    },
    marketing: {
      tag: 'Marketers',
      body: 'Lead-magnet quizzes that score the visitor, route them to a result page with their outcome, and drop the qualified lead into HubSpot, Salesforce, or Mailchimp via the integrations Formester ships with. Apply your branding kit, split-test the result-page copy, and watch drop-off by question in the analytics view.',
    },
    hr: {
      tag: 'HR Teams',
      body: 'Onboarding knowledge checks, annual compliance refreshers, and policy-comprehension tests that prove people read what you sent. Formester tracks attempts, time spent, and passing scores per hire, with conditional-logic branching so a missed question routes the employee back to the right policy doc before they retake.',
    },
    coaches: {
      tag: 'Coaches & Trainers',
      body: 'Pre-call diagnostics, personality-style intake quizzes, and progress check-ins. Outcome logic routes each client to a custom result page with their own image, copy, and next step, and responses sync into your CRM so you walk into every session already briefed on what they answered.',
    },
    courses: {
      tag: 'Course creators',
      body: 'Generate a diagnostic quiz from a prompt that names the course topic, a module check from each chapter PDF, and a final summary quiz from the whole syllabus. Mix scored and outcome logic so the same quiz grades knowledge and routes students to the next module based on what they got wrong.',
    },
  },

  templates: {
    title: 'Start from a quiz template',
    description: 'Every template below is fully editable. Swap the questions, change the scoring, rebrand in a click.',
    all: 'All quiz templates (50+)',
    training: 'Employee Training Quiz',
    generalKnowledge: 'General Knowledge MCQ Quiz',
    realEstate: 'Real Estate Lead Magnet Quiz',
    finance: 'Financial Wellness Quiz',
    leadership: 'Leadership Style Quiz',
    vocabulary: 'Vocabulary Quiz',
    job: 'Job Recommendation Quiz',
  },

  compare: {
    title: 'AI quiz maker vs the traditional way',
    description: 'When the AI is worth it, and when a drag-and-drop builder still wins.',
    task: 'Task',
    formester: 'Formester AI Quiz Maker',
    traditional: 'Traditional quiz builder',
    time: {
      label: 'Time to first question',
      formester: 'Under 20 seconds from a prompt or PDF',
      traditional: '15 to 45 minutes to write 10 questions from scratch',
    },
    writing: {
      label: 'Question writing',
      formester: 'AI drafts, you edit',
      traditional: 'You write every word',
    },
    grading: {
      label: 'Grading logic',
      formester: 'Auto-scored, pass/fail thresholds, outcome routing, weighted points, timers',
      traditional: 'Auto-scored, usually with templates',
    },
    pdf: {
      label: 'Generate from a PDF source',
      formester: 'Yes. Upload the chapter or deck.',
      traditional: 'No. You read the source, then type.',
    },
    editing: {
      label: 'Editing control',
      formester: 'Every question editable before publish',
      traditional: 'Every question editable',
    },
    validation: {
      label: 'Answer validation (instant feedback / hints)',
      formester: 'Built in',
      traditional: 'Usually a separate config',
    },
    bestFor: {
      label: 'Best for',
      formester: 'First drafts, knowledge checks on large content, training at scale',
      traditional: 'Small custom quizzes where every word matters',
    },
    weakness: {
      label: 'Honest weakness',
      formester: '5 to 10% of generated questions need rewording',
      traditional: 'Slow when you have a lot of source material',
    },
    note: 'Both live in Formester. Start a quiz with AI, edit by hand, or skip the AI and build from scratch. Same dashboard either way.',
  },

  extras: {
    title: 'What Teachers, Trainers, and Marketers love about Our Quizzes',
    limit: {
      title: 'Limit responses',
      description_markdown:
        'Set a max number of submissions, a close date, or a passing-score cutoff that hides the quiz after it is met. Useful for timed tests, first-100-respondents lead gen, and waves of training that need to end on a specific day. [Learn about form limiter →](/features/form-limiter/)',
      imageAlt: "formester's form limiter ui",
    },
    qrCode: {
      title: 'QR code on every quiz',
      description_markdown:
        'Every published quiz ships with a QR code. Print it on a handout, put it on a slide at the back of the room, drop it in an email footer. The QR links to the same takeable quiz as the share link. Learn more about [QR code generator →](/features/qr-code-generator/)',
      imageAlt: "formester's qr code generator ui",
    },
    translate: {
      title: 'Auto-translate the quiz',
      description_markdown:
        "Generate a quiz in English, then publish localized versions in additional languages with AI translation, without rewriting the logic. Scores, outcomes, and analytics merge across languages so you're reporting on one quiz, not many. Learn more about [Multi-language translations →](/features/multi-language-form-translations/)",
      imageAlt: "a screenshot of formester's multi language translation feature",
    },
    offline: {
      title: 'Offline quizzes that sync without internet',
      description_markdown:
        'Install the Formester app on a laptop, tablet, or phone and the quiz works without a connection. Responses cache locally, and the moment the device reconnects, every submission syncs into the dashboard automatically. Useful for fieldwork, on-site events, or training rooms with bad wi-fi. Learn more about [Offline forms →](/features/offline-forms/)',
      imageAlt: 'an illustration of offline quizzes',
    },
  },

  developers: {
    eyebrow: 'For developers and AI agents',
    title: 'Your quiz data, ready for the AI you already use',
    description:
      'Connect Claude, ChatGPT, or any AI agent directly to your submissions. Or hit the REST API and pull what you need.',
    mcp: {
      badge: 'Plug in any AI agent',
      title: 'MCP server for Claude, ChatGPT, and any MCP-compatible model',
      tags: ['Claude', 'ChatGPT', 'Custom agents'],
      description:
        'Formester ships an MCP server that any MCP-compatible model can read in one connection. Ask plain-language questions: "Show me everyone who scored under 60% on this week\'s onboarding quiz," "Which question did students answer wrong most often?", "Summarize the feedback from yesterday\'s training submissions." No CSV export, no copy-paste, no glue code.',
      link: 'MCP server guide',
    },
    api: {
      badge: 'REST API v2',
      title: 'Or build directly on the REST API',
      tags: ['Self-service token', 'Org-level scope', 'Business plan and up'],
      description:
        'Organization-level scope, self-service token in two clicks at app.formester.com/api, and full read access to forms and submissions. v1 is still around for legacy form-level integrations, but new builds should start on v2.',
      link: 'API documentation',
    },
  },

  privacy: {
    eyebrow: 'Privacy and data ownership',
    title: "Your content is not used to train anyone's AI. Yours, ours, or theirs.",
    paragraphs: [
      'When you upload a PDF, paste a prompt, or generate a quiz, that content is used to generate your quiz and nothing else. Per Section 4.4 of our DPA, Formester does not use Customer Data for analytics, advertising, marketing, or product training. The Google Gemini integration we use to power AI features inherits the same boundary.',
      'Encrypted in transit and at rest, hosted on Heroku and AWS, automated encrypted backups with a 90-day retention, and full data deletion on request. We are GDPR, UK GDPR, and CCPA compliant. We are not SOC 2 or ISO 27001 certified yet, and we will tell you so directly rather than dance around it.',
    ],
    quoteLabel: "What's in the DPA",
    quote: '"Formester does not use Customer Data for analytics, advertising, marketing, or product training."',
    quoteSource: 'Section 4.4, Formester Data Processing Agreement, effective January 2026.',
    dpaLink: 'Read the DPA →',
    securityLink: 'Security overview →',
  },

  testimonials: {
    title: 'Testimonials',
    // Translations say here that the quotes were translated.
    note: '',
    jilson:
      'Formester is really easy to use and an exceptional alternative for Typeform. We use it for call for papers, lead registrations, feedback and surveys and it cannot be simpler.',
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
    title: 'Generate your first quiz. Free, no credit card.',
    description: 'Or try the generator above first, no sign-up needed.',
    button: 'Start Generating For Free',
  },

  moreTools: {
    title: 'More AI tools from Formester',
    forms: {
      title: 'AI Form Generator',
      description: 'Generate any form from a prompt, PDF, or paste-list of questions.',
    },
    surveys: {
      title: 'AI Survey Generator',
      description: 'NPS, CSAT, employee engagement, from a one-line brief.',
    },
    multilingual: {
      title: 'AI Multilingual Forms',
      description: 'Write once, auto-publish in 180+ languages.',
    },
    workflows: {
      title: 'Workflow Automation',
      description: 'Trigger logic, routing, and notifications from form responses.',
    },
  },

  faq: {
    title: 'FAQs About AI Quiz Generator',
    items: [
      {
        question: 'Is the AI quiz maker really free?',
        answer: `Yes. AI quiz generation and quiz building are on every plan, including the Free plan at $0/month. Free includes unlimited forms, unlimited responses, all field types, quiz auto-scoring, drop-off analysis, and payment collection. Free-plan quizzes show Formester branding (removed on Personal at ${personalMonthly.price}/month). API access starts on the Business plan. Full breakdown on the pricing page.`,
      },
      {
        question: 'What is an outcome quiz?',
        answer:
          'An outcome quiz gives personalized results based on user answers. It helps users get tailored recommendations or insights instead of just a score.',
      },
      {
        question: 'What is a scored quiz?',
        answer:
          'A scored quiz assigns points to answers and shows a final score at the end. It is useful for tests, assessments, and knowledge checks.',
      },
      {
        question: 'How does Formester generate quiz questions from my content?',
        answer:
          'Paste a prompt that names the topic ("Algebra basics for grade 9, 10 questions") or upload a PDF of the chapter, deck, or article you want to test on. Formester reads the source, pulls out the facts worth testing, and drafts questions with answer choices, the correct answer, and optional explanations. You then review, edit, and publish. Nothing goes live without your sign-off.',
      },
      {
        question: 'Can I customize quiz results and scoring?',
        answer:
          'Yes. You can set scoring rules, adjust points, and customize outcomes based on user responses to match your goal.',
      },
      {
        question: 'Can I edit AI-generated quizzes?',
        answer:
          'Yes. You can modify questions, answers, scoring, design, and logic anytime before or after publishing.',
      },
      {
        question: 'What types of quizzes can I create?',
        answer:
          'You can create scored quizzes, outcome-based quizzes, personality quizzes, assessments, and feedback quizzes for any use.',
      },
      {
        question: 'How do I share or embed the quiz?',
        answer:
          'Three options ship with every quiz: a public link you can send anywhere, a QR code for handouts or in-person sessions, and an embed snippet that drops the quiz into any webpage. Responses land in the same dashboard whichever channel they came through.',
      },
      {
        question: 'Will my quizzes work on mobile devices?',
        answer: 'Yes. All quizzes are mobile-friendly and work smoothly on desktop, tablet, and phone.',
      },
      {
        question: 'What can I feed into the AI quiz generator?',
        answer:
          'A short prompt, a list of questions you already have, or a PDF of the source material. Type the topic and let the AI write the questions, paste in your own list and let it format and score them, or upload the document you want the quiz to be built from.',
      },
      {
        question: 'What question types does the AI generate?',
        answer:
          'Multiple choice, single choice, dropdowns, image-based questions, and video questions. A single quiz can mix any of them, and each question can carry its own point value, a correct-answer explanation that fires through answer validation, and a place in a timed or untimed section.',
      },
      {
        question: 'Can I edit every question the AI generates?',
        answer:
          'Yes. Each question lands in the editor with the source passage next to it. Rewrite the wording, swap the correct answer, add distractors, delete the question, or add one the AI missed. The review step is the default step; you do not have to click around to find it.',
      },
      {
        question: 'Scored quiz or outcome quiz: which should I use?',
        answer:
          'Use a scored quiz when you care about right and wrong — training checks, employee certifications, classroom tests. Use an outcome quiz when the goal is to route the taker to a result based on their answers — lead magnets, personality tests, product recommenders. Formester lets you combine both in one quiz if you want, so a marketing quiz can score the lead and route them to the right offer at the same time.',
      },
      {
        question: 'How flexible is the quiz scoring?',
        answer:
          'Per-question point values, weighted categories, pass/fail thresholds, quiz timers, and conditional branching based on score or specific answers. Outcome routing lets you map any combination of answers to a custom result page with its own copy, image, and CTA. Answer validation can show an instant hint or explanation when a learner picks the wrong answer.',
      },
      {
        question: 'Can respondents take the quiz on mobile?',
        answer:
          'Yes. Every quiz is responsive by default, and quiz takers can finish on phone, tablet, or desktop. Offline mode captures responses on flaky wi-fi and syncs when the device reconnects.',
      },
      {
        question: 'How accurate are the AI-generated questions?',
        answer:
          'Published research (BMC Medical Education, 2025) shows that AI-generated multiple-choice questions hit a decent discrimination bar roughly 38% of the time on the first draft, and around 6% carry a factual error. That is why Formester grounds every question in the content you uploaded, shows the source passage next to the question during review, and ships nothing until you click publish.',
      },
      {
        question: 'Is my uploaded content used to train the AI?',
        answer:
          'No. Per Section 4.4 of our Data Processing Agreement, Formester does not use Customer Data for analytics, advertising, marketing, or product training. The same boundary applies to the Google Gemini integration that powers our AI features. Your uploaded PDFs, prompts, and quiz responses stay on your account, encrypted in transit and at rest, with full deletion available on request. Read the DPA and the security overview.',
      },
      {
        question: 'Can I connect my quiz to Claude or ChatGPT to query the responses?',
        answer:
          'Yes. Formester ships an MCP server (Model Context Protocol) that any MCP-compatible AI agent Claude, ChatGPT, custom agents can read in one connection. Ask plain-language questions like "Which students scored under 60% this week?" or "Show me everyone who got Q4 wrong," directly from your AI assistant. There\'s also a public REST API (v2) with a self-service token at app.formester.com/api for direct integration. See the API docs and the MCP server guide.',
      },
    ],
  },
}
