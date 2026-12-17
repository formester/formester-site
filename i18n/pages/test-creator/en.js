// Text for pages/test-creator.vue. Every language file here has the same
// keys; tests/page-text.test.mjs checks that. Links use the English path and
// switch to the translated page on their own.
import { USER_COUNT } from '../../../constants/userCount.js'

export default {
  meta: {
    title: 'Online Test Maker & Exam Creator with AI (Free) | Formester',
    description:
      'Free online test maker and exam creator with AI. Turn a PDF, prompt, or URL into a timed test with an answer key, negative marking, sections, and auto-grading. For teachers and trainers.',
    keywords:
      'test creator, test maker, test generator, ai test maker, exam creator, exam maker, exam generator, ai exam generator, online exam maker, math quiz, multiple choice test, vocabulary quiz, quiz, quiz maker, ai test generator, ai test answers, ai generated test, ai testing in high schools, ai for test answers',
    published: '2025-06-07',
    modified: '2026-12-18',
    home: 'Home',
    breadcrumb: 'Test Creator',
    appName: 'Formester AI Test Creator',
    appDescription:
      'Turn a PDF, prompt, or URL into a fully scored test in seconds. Generate questions, an answer key, and grading rules with AI, then edit, publish, and auto-grade in one place.',
  },

  hero: {
    title: 'Online Test Maker and Exam Creator With AI: Turn a PDF or Prompt Into **a Scored Test**',
    description:
      'Make a test or an exam online. Drop a PDF or notes, or type a prompt like "HR compliance test, 15 questions, pulled from the policy attached." In seconds you have a full test with the answer key written, ready to time, score, and share.',
    button: 'Generate questions',
    placeholder:
      "Paste lecture notes, a policy excerpt, a training handout. We'll generate questions from what you pasted, not what we guess the topic is.",
    // The AI receives the text, so it's written as a short brief.
    suggestions: {
      first: {
        label: 'Preview questions free',
        text: "Preview the questions free. Save, export, share, and proctor when you're ready.",
      },
      compliance: {
        label: 'HR compliance test',
        text: 'Generate 15 HR compliance test questions with auto grading.',
      },
      javascript: {
        label: 'JavaScript skills test',
        text: 'Create 30-minute pre-employment JavaScript test with 8 mcq and auto grading',
      },
    },
    footer: [
      'Create tests in seconds',
      'No technical setup needed',
      `Used by ${USER_COUNT} teachers, trainers, and L&D teams.`,
    ],
  },

  trustBadges: {
    title: `Trusted by ${USER_COUNT} businesses, educators, and marketers worldwide.`,
  },

  demos: {
    eyebrow: 'Proof',
    title: 'See it work on three real inputs',
    description:
      'Three source documents, three different tests, same tool. Below: the first few questions each run actually produced. Click through to take the full version.',
    sourceLabel: 'Source:',
    outputLabel: 'Output:',
    questions: 'questions',
    seconds: (seconds) => `${seconds}s`,
    generation: 'generation',
    questionNumber: (number, count) => `Question ${number} of ${count}`,
    multipleChoice: 'Multiple choice',
    shortAnswer: 'Short answer',
    modelAnswer: 'Model answer:',
    button: 'Take the full test',
    biology: {
      kind: 'Classroom',
      title: 'Biology 101 midterm: the cell',
      source: 'Simple AI prompt',
      output: '20 MCQs + 5 short-answer items',
      description:
        'Preview of the first three items. Full test is 20 MCQs and 5 short-answer prompts with an answer key and points per item.',
      organelle: {
        question:
          "Which organelle is primarily responsible for producing the cell's ATP through oxidative phosphorylation?",
        options: ['The nucleus', 'The mitochondrion', 'The Golgi apparatus', 'The smooth endoplasmic reticulum'],
      },
      plantCell: {
        question:
          'A plant cell is placed in distilled water and observed to swell, but it does not burst. Which structure best explains why?',
        options: [
          'The plasma membrane',
          'The central vacuole',
          'The rigid cellulose cell wall',
          'The chloroplast envelope',
        ],
      },
      membrane: {
        question:
          'Explain how the folded structure of the inner mitochondrial membrane relates to its role in ATP production. Two to three sentences.',
        placeholder: 'Students type their answer here. AI-assisted review suggests a score against the rubric.',
        answer:
          'The cristae fold the inner membrane so its surface area is large relative to volume, which packs in more electron-transport-chain complexes and ATP synthase, increasing ATP output per mitochondrion.',
      },
      moreCount: '22 more questions',
      more: 'in the full test, including four more short-answer prompts.',
    },
    compliance: {
      kind: 'Corporate',
      title: 'HR anti-harassment compliance test',
      source: 'Simple AI prompt',
      output: '20 MCQs + 5 short-answer items',
      description:
        'Preview of the first three items. Full test is 20 MCQs and 5 short-answer prompts, auto-graded against the answer key.',
      definition: {
        question: 'Which of the following best describes workplace harassment under a standard company policy?',
        options: [
          "A single polite compliment about a colleague's presentation",
          "Repeated unwelcome remarks about a coworker's appearance or identity",
          'Asking a coworker how their weekend was',
          "Disagreeing with a coworker's project approach in a meeting",
        ],
      },
      firstStep: {
        question: 'If you witness what you believe to be harassment at work, the recommended first step is to:',
        options: [
          'Confront the alleged harasser one-on-one',
          'Post about the incident on a public social channel',
          'Report it through the designated internal reporting channel',
          'Wait to see whether the behavior happens again before acting',
        ],
      },
      teamLead: {
        question:
          "A team lead hears one of their reports repeatedly making unwelcome comments about a colleague's accent. Describe the two steps they should take, in order. Two to three sentences.",
        placeholder:
          'Employees type their answer here. AI-assisted review suggests a score; HR can override before results are released.',
        answer:
          'First, stop the behavior in the moment by naming it and asking it to stop. Second, report it through the designated internal reporting channel within one business day so HR can investigate.',
      },
      moreCount: '22 more questions',
      more: 'in the full test, including four more short-answer scenarios.',
    },
    football: {
      kind: 'Coaching',
      title: 'Under-15 football post-drill check',
      source: 'Pasted notes from a week of training',
      output: '10 MCQs, timed 5 minutes',
      description:
        "Preview of the first three items. Full quiz is 10 MCQs, timed at five minutes, designed to spot who picked up the week's tactical concepts.",
      wingers: {
        question: 'In a 4-3-3, the primary job of the two wingers in open play is to:',
        options: [
          'Defend the center of midfield when we lose possession',
          'Track back only on set pieces',
          'Stretch the opposition defense wide and supply crosses into the box',
          'Drop into the back four to make a five',
        ],
      },
      pressing: {
        question:
          'In the pressing drill on Wednesday, the trigger for the front three to press the opposition back line was:',
        options: [
          'Every time the opposition goalkeeper has the ball',
          'A back-pass to a defender or a heavy first touch',
          'When the opposition striker drops deep to collect',
          'Whenever the referee blows the whistle',
        ],
      },
      underPressure: {
        question:
          'You pick up the ball in your own half and two opposition players close you down at the same time. The coaching points from this week say the first option should be:',
        options: [
          'Kick it out for a throw-in to reset',
          'Try to dribble through both opponents',
          'Play a one-two with the nearest free teammate to break the press',
          'Hit a long ball forward regardless of where teammates are',
        ],
      },
      moreCount: '7 more questions',
      more: 'in the full quiz, each tied to a drill the squad ran this week.',
    },
  },

  inputs: {
    eyebrow: 'At a glance',
    title: 'Inputs and question types',
    description: 'The honest attribute list. No feature toggles buried in a pricing page.',
    upload: {
      title: 'What you can upload',
      label: 'Source materials',
      description:
        'PDF, DOCX, PPTX, TXT, pasted text, prompts, URLs, and YouTube lecture links. Up to 100 pages or 50 MB per file on the free plan. 500 pages on paid plans.',
      pills: ['PDF', 'DOCX', 'PPTX', 'TXT', 'URL', 'YouTube', 'Prompt'],
    },
    questionTypes: {
      title: 'Question types you get',
      label: 'Output formats',
      description:
        'Multiple choice, true or false, fill in the blank, short answer, matching, numeric, and open ended. Mix question types in a single test, set points per item, and pull the answer key out before you publish.',
      pills: ['MCQ', 'True or False', 'Fill in the blank', 'Short answer', 'Matching', 'Numeric', 'Open ended'],
    },
    languages: {
      title: 'Languages',
      label: 'Output',
      description:
        '180+ languages including English, Spanish, French, Hindi, Arabic, Mandarin, Japanese, German, Portuguese, and Turkish.',
    },
  },

  quality: {
    eyebrow: 'Question quality',
    title: 'Tests that ship with usable items, not items you have to vet line by line.',
    paragraphs: [
      'When the AI drafts a test, it picks the right item type for each question, writes plausible distractors instead of obvious throwaways, and sets the answer key as it goes. Multiple choice gets four options where two are real contenders, not one correct plus three jokes. Short answer gets a clean acceptance pattern. True/false stays out of double-negative traps. These are the small calls a test designer normally makes by hand for every item.',
      'Every draft lands in the Formester editor, never as a frozen output. Rewrite the stem, swap a distractor, change the difficulty, regenerate a single item, or override the answer key. The AI handles the obvious 80%; the editor is where the last 20% gets human judgment.',
    ],
    listLabel: 'What the AI handles automatically',
    listTitle: "Five calls you don't have to make.",
    // `text` carries on from the bold `name`, so it starts with its own space or comma.
    wrongAnswers: {
      name: 'Plausible distractors',
      text: ' on every multiple choice item, instead of obvious throwaways the test-taker eliminates on sight.',
    },
    answerKey: {
      name: 'Answer key set as items are written',
      text: ", so you don't have to rebuild the key after editing the questions.",
    },
    difficulty: {
      name: 'Difficulty mix',
      text: ' across the test (easy / medium / hard) so the score curves the way a real test should.',
    },
    questionTypes: {
      name: 'Item-type variety',
      text: ' across MCQ, true/false, short answer, and matching, instead of 20 multiple-choice items in a row.',
    },
    cueWords: {
      name: 'Cueing words flagged',
      text: ' ("always," "never," "all of the above") that telegraph the answer before the test-taker reads the options.',
    },
  },

  steps: {
    title: 'How to Create a Test in Seconds',
    description:
      'Create and launch a complete test quickly using AI. Follow these simple steps to generate questions, customize your test, and start collecting responses without manual work.',
    generate: {
      title: 'Generate Test with AI',
      description_markdown:
        'Log in, click **New Form**, and choose **AI Quiz**. Type your prompt, like “Generate a test on climate change,” and click **Generate**.',
      imageAlt: 'a screenshot of formester ai quiz maker',
    },
    customize: {
      title: 'Customize Your Test',
      description_markdown:
        'Edit the layout, add or remove questions, or change question types. You can **[embed images and videos](/blog/how-to-upload-photo-to-online-form/)**, or true/false and multiple-choice questions.',
      imageAlt: 'a screenshot of formester form builder ui',
    },
    design: {
      title: 'Design Your Test',
      description_markdown:
        'Scan the output. Regenerate a single question, swap a distractor, change a correct answer, or adjust the points. Add an intro, a time limit, a pass mark, and branching logic. Apply a [pre-built theme](/features/branding-kit/) from your brand kit so the test looks like it came from your school, not a SaaS default.',
      imageAlt: 'a screenshot of formester design ui',
    },
    scoring: {
      title: 'Set Scoring or Outcomes',
      description_markdown:
        'To automate the scoring process, go to the **“Advanced”** tab. Use the **“Scored Quiz”** feature to assign scores to each answer in every question.\n\nIf you want to show unique thank you pages based on the answers, use the **[“Outcome Quiz”](/blog/how-to-create-an-outcome-quiz/)** feature.',
      imageAlt: 'a screenshot of formester scoring ui',
    },
    publish: {
      title: 'Publish & Share',
      description_markdown:
        "Once you're satisfied with the test's design and functionality, click **Publish.** Then, go to the **Share** tab to adjust the sharing settings.\n\nHere you can **[set submission date, time and count limits](/features/form-limiter/)**. To share the test, simply copy the link and share it with the test takers via social media.",
      imageAlt: 'a screenshot of formester publish ui',
    },
    analyze: {
      title: 'Analyze Results',
      description_markdown:
        'To analyze test results, go to the **Results** tab to view participant responses. You can then export the results as a CSV file or **[integrate with Google Sheets](/integrations/google-sheets/)**.',
      imageAlt: 'a screenshot of formester analytics',
    },
  },

  whyPick: {
    eyebrow: 'Why pick Formester',
    title: 'Why teachers and trainers pick Formester as their AI test generator.',
    description:
      'Six things educators and L&D leads keep coming back for, sourced from how the product is actually used, not from a feature list.',
    freePlan: {
      title: 'AI test generator on the free plan',
      description:
        'Generate a complete test from a prompt, a syllabus PDF, or a question list before you decide whether to pay. You can also [turn that same source into an editable form with AI](/ai-form-generator/#ai-form-builder). No credit card, no trial expiry, no watermark on the printed test.',
    },
    answerKey: {
      title: 'Answer key set as items are written',
      description:
        'The grader is built as the questions are. Edit a stem, swap a distractor, override the key inline. Scores compute on submit. No spreadsheet, no manual rubric, no rebuilding the answer sheet at midnight before class.',
    },
    questionTypes: {
      title: 'Item-type variety in one test',
      description:
        'Multiple choice, true/false, short answer, and matching all coexist in the same test. The AI picks the right type for each question instead of defaulting to 20 multiple-choice items in a row.',
    },
    editable: {
      title: 'Every draft is editable',
      description:
        'The AI output is the first draft, never the final word. Rewrite a stem, regenerate a single item, change difficulty, swap a distractor, or pull from a template. Nothing freezes.',
    },
    routing: {
      title: 'Score-based routing with conditional logic',
      description:
        'Send the test-taker to remediation if they score below 60%, to [a certificate](/blog/how-to-pre-fill-forms-for-certificates-and-feedback/) if they pass, and to the next module if they ace it. Personal plan unlocks the full conditional engine.',
    },
    privacy: {
      title: 'Student data stays student data',
      description:
        'Test responses are not used to train AI models, run advertising, or feed analytics. Written into our DPA, Section 4.4. GDPR, UK GDPR, and CCPA compliant. Encrypted at rest, TLS in transit, audit-ready on request.',
    },
  },

  exam: {
    eyebrow: 'Exam maker',
    title: 'Run it as an exam, not just a quiz',
    description:
      "A practice quiz can be loose. A midterm or a certification exam can't. When the score counts, you need a clock, a fair way to score guesses, and a fixed window to take it. Formester gives you all of that in the same test you just generated. Making a lighter practice quiz instead? Try the [AI quiz maker](/ai-quiz-maker/).",
    timer: {
      title: 'A timer that starts where you want',
      before: 'Turn on',
      setting: 'Timed Submissions',
      after:
        "in the form settings and give students two hours, 40 minutes, or any time you need. Pick the page where the clock starts, so the instructions page doesn't eat into exam time.",
    },
    negativeMarking: {
      title: 'Negative marking for guesses',
      description:
        'Give the right option one point and a wrong option minus one. Students who guess lose points, so the score shows what they know. [See how to set up a timed exam with negative marking](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
    },
    sections: {
      title: 'Sections and a fixed exam window',
      description:
        'Put each subject on its own page, like math, science, and English. Then [schedule when the exam opens and closes](/features/form-limiter/), so nobody submits after the deadline. For essay and short answers, [AI grading](/ai-grading-software/) suggests a score you can accept or change.',
    },
  },

  audience: {
    title: 'Who uses Formester AI test generator',
    description: 'Every test has a job to do. Below is how Formester fits the jobs we see most.',
    teachers: {
      title: 'Teachers and professors',
      description:
        "Drop in the chapter you just taught. Walk out with a twenty-question midterm, Bloom's tagged and tied back to the page numbers you uploaded. Export to Google Forms, Canvas, or Moodle before the bell rings.",
      button: 'Browse our quiz templates',
    },
    corporate: {
      title: 'Corporate L&D and trainers',
      description:
        "Upload the forty-page anti-harassment policy nobody reads. Get a fifteen-question compliance test that's actually written from the policy, not a generic template. Branch questions by job family, auto-score, and push the pass or fail straight into your LMS so HR doesn't have to chase anyone.",
      button: 'Browse our training form templates',
    },
    recruiters: {
      title: 'Recruiters and hiring teams',
      description:
        'Screen candidates with a role-specific skill test built from your JD or interview rubric. Grade short answers with AI-assisted review. Shortlist in one view.',
      button: 'Browse our employee skills assessment templates',
    },
    coaches: {
      title: 'Coaches and bootcamp operators',
      description:
        "Drop the week's session notes. Get a ten-question check for understanding, shareable on Slack or WhatsApp, completion tracked live. You'll catch the two people who missed the same concept before next week's drill.",
    },
    students: {
      title: 'Students and self-learners',
      description:
        'Paste a week of lecture notes. Get a practice test with explanations you can re-take, shuffle, and mark the questions you still miss. Free forever on the basic plan.',
    },
  },

  developers: {
    eyebrow: 'For developers',
    title: 'Your test results, ready for the AI you already use.',
    description:
      "Every Formester test ships with a REST API and an MCP server, so scores don't stop at a CSV. Pipe results into your LMS. Stream item-level data into a teaching copilot. Nobody else on this list ships MCP.",
    mcp: {
      badge: 'MCP server',
      title: 'Plug Formester into Claude, ChatGPT, or any MCP-compatible model.',
      chips: ['Claude', 'ChatGPT', 'Custom agents'],
      description:
        'Connect Formester to any MCP-compatible model and let it read your test results directly. Ask Claude "which questions tripped up the most students this term?", or have a custom agent group test-takers by score band and draft a remediation plan for the bottom quartile.',
      button: 'Read the MCP docs →',
    },
    restApi: {
      badge: 'REST API v2',
      title: 'Or build directly on the REST API.',
      chips: ['Self-service token', 'Webhooks', 'Business plan +'],
      description:
        'Push scores into your LMS, pull item-level performance into a gradebook, or build a custom analytics workflow that flags struggling students. Self-service token at app.formester.com/api in two clicks. No support ticket, no waiting.',
      button: 'Read the API docs →',
    },
  },

  extras: {
    title: 'Built for Test Day, not Demo Day',
    autoresponder: {
      title: 'Email Autoresponder',
      description_markdown:
        'With the **[email autoresponder](/features/autoresponder-email/)** you can automatically send custom notifications to test takers via SMTP email.\n\nYou can also set up your own email to receive instant notifications on new submissions.',
      imageAlt: 'a screenshot of formester email autoresponder',
    },
    qrCode: {
      title: 'QR Code Generator',
      description_markdown:
        'If you want to create a unique QR code for this test, you can use the **[built-in QR code generator](/features/qr-code-generator/)**. You can then share it with others. \n\nYou can find this feature in the **“Share”** settings. Simply download the generated QR code and share it with the test takers.',
      imageAlt: 'a screenshot of formester qr code generator',
    },
    offline: {
      title: "Runs offline when the Wi-Fi doesn't",
      description_markdown:
        "Turn on [Offline Forms](/features/offline-forms/) and the test keeps working when the internet doesn't. Submissions queue on the device and sync the moment you're back online. Good for field training, off-site assessments, and any classroom where the router picks the worst possible moment to quit.",
      imageAlt: 'a screenshot of formester offline feature',
    },
    submissions: {
      title: 'Submission controls that fit a real classroom window',
      description_markdown:
        "Set the exact window your test is live with the form limiter and cap total submissions so you don't get a flood after the bell. [Email Verification](/features/email-verification/) makes sure each entry comes from a real address you expect. Spam Protection blocks bots before they waste a slot.",
      imageAlt: 'Submission controls that fit a real classroom window',
    },
  },

  privacy: {
    eyebrow: 'Privacy and data ownership',
    title: "Your content is not used to train anyone's AI. Yours, ours, or theirs.",
    paragraphs: [
      'When you upload a PDF, paste a prompt, or generate a test, that content is used to generate your test and nothing else. Per Section 4.4 of our DPA, Formester does not use Customer Data for analytics, advertising, marketing, or product training. The Google Gemini integration we use to power AI features inherits the same boundary.',
      'Encrypted in transit and at rest, hosted on Heroku and AWS, automated encrypted backups with a 90-day retention, and full data deletion on request. We are GDPR, UK GDPR, and CCPA compliant. We are not SOC 2 or ISO 27001 certified yet, and we will tell you so directly rather than dance around it.',
    ],
    quoteLabel: "What's in the DPA",
    quote: '"Formester does not use Customer Data for analytics, advertising, marketing, or product training."',
    quoteSource: 'Section 4.4, Formester Data Processing Agreement, effective January 2026.',
    dpaLink: 'Read the DPA →',
    securityLink: 'Security overview →',
  },

  testimonials: {
    title: 'What Users Feel About Formester',
    // Translations say here that the quotes were translated.
    note: '',
    thibaud: 'I really enjoy Formester. It’s clean and straight-forward and it does well, what it is supposed to do.',
    jilson:
      'Formester is really easy to use and an exceptional alternative for Typeform. We use it for call for papers, lead registrations, feedback and surveys and it cannot be simpler.',
    costanza:
      "Formester is simple enough for non-developers and sophisticated enough for developers. I'd say being able to choose between simplicity and complexity is one of this product's strengths. In addition, the founder is available to answer questions and doubts, which does not happen every day.",
    deepika:
      "Formester AI form builder has lots of customisation options. It's very easy to generate online forms. Forms generated are also very user friendly it supports both mobile and desktop version. It also allows us to build our own custom themes. File upload is also possible in surveys. I love the simplicity with which I can create forms within couple of minutes without any coding knowledge. The UI is very attractive and easy to use. No prior experience is required to use it.",
    chris:
      'Very intuitive and the surveys look genuinely professional out of the box. Most importantly, I requested a custom rating scale and they shipped it within hours. Stellar support that is hands-down better than the Jotform.',
    michele:
      "I'm migrating my forms from Paperform, where I've been a user for over 4 years. Loving the software so far! I've already replaced Paperform form embeds & popups on my sites & my husband's websites with Formester forms",
    alex: "Tried like 4 quiz tools for our lead gen funnel before this and honestly this is the only one I didn't end up hating. AI did most of the work and the customization actually works.",
  },

  more: {
    title: 'More from Formester for teachers and trainers',
    description: 'Build more than tests. Templates and guides to round out your assessment workflow.',
    quizMaker: 'Our quiz maker that scores itself',
    questionnaire: 'Online questionnaire maker',
    quizTemplates: 'Ready-to-use quiz templates',
    schools: 'Forms for schools and universities',
    training: 'Training and L&D forms',
    skills: 'Employee skills assessment template',
    teacherTools: 'Best online quiz maker for teachers',
    assessments: 'Formester for training and assessments',
  },

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        category: 'General Questions',
        question: 'What is an AI test creator?',
        answer:
          'An AI test creator is a tool that helps you generate complete tests automatically. You simply enter a topic or short prompt, and the system creates questions, answer options, and scoring rules for you. It saves time and removes the need to write every question manually.',
      },
      {
        category: 'General Questions',
        question: 'Can I use Formester as an exam maker?',
        answer:
          'Yes. Generate the questions from your syllabus, notes, or a PDF, then split the exam into sections with one page each. Set a time limit, add negative marking if you want to discourage guessing, and [schedule when the exam opens and closes](/features/form-limiter/). Formester grades the objective questions on submit, and [AI grading](/ai-grading-software/) helps with written answers.',
      },
      {
        category: 'General Questions',
        question: 'Is there a free online exam maker for teachers?',
        answer:
          'Yes. Formester is free to start. Teachers can generate an exam from notes or a PDF, add a timer and sections, and share it as a link. Objective questions are graded automatically, and [AI grading](/ai-grading-software/) suggests scores for written answers.',
      },
      {
        category: 'General Questions',
        question: 'What is the difference between a test maker and a quiz maker?',
        answer:
          'A quiz is usually short and low stakes. A test or exam counts toward a grade, so it needs a timer, scoring rules, and a fixed window. Formester does both. For short practice quizzes, see the [AI quiz maker](/ai-quiz-maker/).',
      },
      {
        category: 'General Questions',
        question: 'How does an AI test generator work?',
        answer:
          'You type a topic such as “basic algebra test” or “employee safety training quiz.” The AI analyzes your input and generates relevant questions with answer choices. You can then edit the questions, adjust difficulty, set scores, and publish the test.',
      },
      {
        category: 'General Questions',
        question: 'Who can use an AI test maker?',
        answer:
          'Teachers, students, trainers, HR teams, and businesses can all use it. Anyone who needs quick, reliable, and auto-scored assessments will benefit.',
      },
      {
        category: 'General Questions',
        question: 'Can I create a test without coding?',
        answer:
          'Yes. You can create and publish a complete online test without writing any code. Everything works through a simple interface where you enter a topic, review the generated questions, and customize as needed.',
      },
      {
        category: 'General Questions',
        question: 'What file formats can I upload?',
        answer:
          'PDF, and TXT, up to 100 pages or 50 MB per file on the free plan. You can also paste text, drop in a URL, or forms from other platform such as Jotform, Typeform, Google forms, etc. Mix sources if your test needs to cover more than one document.',
      },
      {
        category: 'General Questions',
        question: 'Is the AI test generator free?',
        answer:
          'Yes. Formester AI Test Generator is free to use. No credit card required to sign up, and you can generate and publish test on the free plan. Paid plans unlock custom branding, advanced integrations, and higher response limits.',
      },
      {
        category: 'General Questions',
        question: 'How many questions can I generate from one upload?',
        answer: 'You can generate an unlimited number of questions',
      },
      {
        category: 'General Questions',
        question: 'Can I edit the questions the AI generates?',
        answer:
          'Yes. Rewrite any stem, swap a distractor, change a correct answer, adjust the points, or regenerate a single question without touching the rest. Nothing publishes until you hit publish.',
      },
      {
        category: 'General Questions',
        question: 'What question types are supported?',
        answer: 'Multiple choice, true or false, fill in the blank, short answer, matching, numeric, and open ended.',
      },
      {
        category: 'General Questions',
        question: 'Does it generate answer keys and grading rules?',
        answer:
          'Yes. Every generated test ships with an answer key, points per question, and optional partial credit on multi-part items. Auto-grade the objective questions and grade short answers with [AI-assisted review](/features/quiz-maker-features/). Override any score and leave a note for the student.',
      },
      {
        category: 'General Questions',
        question: 'How accurate are the questions the AI generates?',
        answer:
          "Every question is graded against the source you uploaded, flagged if it can't be answered from the material.",
      },
      {
        category: 'Creating Tests',
        question: 'Can I set time limits for my test?',
        answer:
          'Yes. Turn on **Timed Submissions** under **Form Behavior**, set the time in hours, minutes, or seconds, and pick the page where the clock starts. For exams, you can pair the timer with negative marking. This guide shows both: [how to build a timed exam with negative marking](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
      },
      {
        category: 'Creating Tests',
        question: 'Does the AI also generate correct answers?',
        answer:
          'Yes. With Formester’s AI test generator, the tool not only creates questions but also suggests accurate test answers.',
      },
      {
        category: 'Creating Tests',
        question: 'Can test takers pause and continue later?',
        answer:
          'Yes, students can save their progress and continue later. Great for long tests or poor internet connections.',
      },
      {
        category: 'Creating Tests',
        question: 'Can I preview my test before sharing it?',
        answer:
          'Yes. Before publishing, you can preview your AI generated test to see exactly how it looks for test takers.',
      },
      {
        category: 'Creating Tests',
        question: 'Who owns the tests I create?',
        answer:
          'You do. Formester does not train models on your uploads or your generated tests. You can delete a test, a source file, or an entire workspace at any time.',
      },
      {
        category: 'Software and Tools',
        question: 'What is the best AI test generator for teachers?',
        answer:
          'Formester is one of the best. It creates tests with AI, auto-grades answers, supports multimedia, and is easy to use.',
      },
      {
        category: 'Software and Tools',
        question: 'Which tool helps you create your own quiz?',
        answer:
          'Formester’s AI quiz maker helps you build your own quiz fast. Just type a topic, and it generates questions, answers, and scoring.',
      },
      {
        category: 'Software and Tools',
        question: 'What is the top test generator software?',
        answer:
          'Formester ranks among the top test generator tools. It offers AI test generation, auto-scoring, offline support, and detailed analytics.',
      },
    ],
  },
}
