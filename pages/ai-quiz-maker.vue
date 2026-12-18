<template>
  <div>
    <AiHero
      description="Build scored or outcome quizzes with Formester's free AI quiz generator. Type a topic, paste your own questions, or upload a PDF or image, then edit, share, and grade automatically."
      type="Score Quiz"
      buttonText="Create free quiz"
      placeholder="Describe your quiz, paste questions, or add a PDF or image..."
      suggestionsTitle="Try one of these quiz prompts"
      templatesUrl="/templates/categories/quizzes/"
      templatesText="Prefer a ready-made one? Browse 50+ quiz templates"
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :description="c2_description" :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <ThreeColBenefits
      :description="c3_description"
      :title="c3_title"
      :itemList="c3_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  How to create a quiz with AI in 3 steps
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Go from a prompt or PDF to a shareable, graded quiz without writing every question by hand.
                </p>
              </header>

              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">1</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">Enter a prompt or upload a file</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">
                    Describe your topic and question count, paste a list of questions you already have, or upload a PDF
                    or image of your chapter, slides, or training notes. The quiz maker AI drafts questions, answer
                    options, and an answer key from your material.
                  </p>
                </article>

                <article class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">2</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">Review, edit, and set scoring</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">
                    Open the draft in the quiz builder to check every question before publishing. Reword prompts, adjust
                    points, turn on negative marking or instant answer feedback, or add fill-in-the-blank and short
                    answer fields.
                  </p>
                </article>

                <article class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">3</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">Share and review results</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">
                    Publish a public link, download a QR code, or embed the quiz on your site. Every response shows up
                    in your dashboard with total score, field time spent, completion rate, and page drop-off analysis.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Inputs, question types, and AI question generator controls
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  See what you can feed into the AI question generator, how scoring works, and where results go.
                </p>
              </header>

              <div class="fmstr-cmp-inputs-question-types__card">
                <div class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <path d="M14 2v6h6"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">What Formester reads</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">Inputs</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      Start from a plain text prompt, a pasted list of questions, a PDF, or an image (PNG, JPG, GIF, or
                      WebP). On the public preview you can attach up to 10 files at 10 MB each. Inside your account, AI
                      uploads support up to 10 MB on the Free plan and 25 MB on Personal and Business.
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span class="fmstr-cmp-inputs-question-types__pill">Prompt</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Question list</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">PDF</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Images</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">10 MB free / 25 MB paid</span>
                    </div>
                  </div>
                </div>

                <div class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="9"></circle>
                        <path d="M9 11h6M9 15h4"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">Question types and scoring</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">Scored, outcome, and hybrid</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      The AI drafts four auto-scored question types: multiple choice, single choice (including true or
                      false), dropdown, and picture choice. Need a fill in the blank quiz generator or open-ended
                      prompts? Add short-answer and paragraph fields directly in the editor. Assign weighted points,
                      negative marking, outcome routing, and instant answer explanations on the Free plan.
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span class="fmstr-cmp-inputs-question-types__pill">Multiple choice</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Single choice</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Dropdown</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Picture choice</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Fill in the blank</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Negative marking</span>
                    </div>
                  </div>
                </div>

                <div class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                        <path d="M16 6l-4-4-4 4M12 2v14"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">Where your quiz lives</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">Sharing and embedding</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      Every quiz includes a public share link, a downloadable QR code, and an embed snippet for your
                      website, blog, or learning portal. Respondents can finish on desktop, tablet, or phone without
                      installing an app.
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span class="fmstr-cmp-inputs-question-types__pill">Public link</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">QR code</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Website embed</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Mobile ready</span>
                    </div>
                  </div>
                </div>

                <div class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M3 3v18h18"></path>
                        <path d="M7 14l4-4 4 4 5-5"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">Analytics, privacy, and integrations</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">Reports and workflows</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      Track quiz scores, field time spent, completion rate, and page drop-off in one dashboard. Connect
                      with Google Sheets, Slack, Mailchimp, Notion, Zapier, and webhooks via
                      <a href="/integrations/">Formester integrations</a>, plus HubSpot on Personal and Salesforce,
                      <a href="/features/partial-submissions/">partial submissions</a>, custom PDF certificates, and
                      REST API v2 on Business. Your quiz content is not used to train AI models; review our
                      <a href="/security/">security overview</a> and <a href="/dpa/">data processing agreement</a> for
                      full details.
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span class="fmstr-cmp-inputs-question-types__pill">Auto-score</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Outcome routing</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Page drop-off</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">Webhooks &amp; MCP</span>
                      <span class="fmstr-cmp-inputs-question-types__pill">AWS hosted</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="c10_title" :itemList="c10_itemList" class="page-component-item" />

    <CardGrid
      eyebrow="Who it's for"
      description="See how teachers, marketers, HR teams, coaches, and students use Formester's AI quiz maker."
      columns="3"
      background="#ffffff"
      :title="c7_title"
      :cards="c7_cards"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-start-from-template" aria-labelledby="fmstr-cmp-start-from-template-heading">
            <div class="fmstr-cmp-start-from-template__inner">
              <header class="fmstr-cmp-start-from-template__header">
                <h2 id="fmstr-cmp-start-from-template-heading" class="fmstr-cmp-start-from-template__heading">
                  Start from 50+ ready-to-use quiz templates
                </h2>
                <p class="fmstr-cmp-start-from-template__sub">
                  Pick a ready-made quiz and adjust the questions, scoring, or design in the editor.
                </p>
              </header>

              <div class="fmstr-cmp-start-from-template__grid">
                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/categories/quizzes/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                      <path d="M3 9h18"></path>
                      <path d="M9 3v18"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">All quiz templates (50+)</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/employee-training-quiz-assessing-key-skills-46228/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 21v-2a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">Employee Training Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/general-knowledge-mcq-quiz-27608/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M9 10a3 3 0 1 1 5 2c-1 1-2 2-2 3"></path>
                      <path d="M12 17h.01"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">General Knowledge MCQ Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/real-estate-lead-magnet-quiz-46232/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 11l9-8 9 8v10a2 2 0 0 1-2 2h-4v-8H9v8H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">Real Estate Lead Magnet Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/financial-wellness-quiz-46204/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 2v20"></path>
                      <path d="M17 5H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">Financial Wellness Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/leadership-style-quiz/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="13.5" cy="6.5" r="2.5"></circle>
                      <circle cx="19" cy="13" r="2.5"></circle>
                      <circle cx="5" cy="13" r="2.5"></circle>
                      <circle cx="13.5" cy="19" r="2.5"></circle>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">Leadership Style Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/vocabulary-quiz-27609/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">Vocabulary Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>

                <a
                  class="fmstr-cmp-start-from-template__card"
                  href="https://formester.com/templates/job-recommendation-quiz-46211/"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                      <path d="M8 8h8M8 12h8M8 16h5"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">Job Recommendation Quiz</span>
                  <svg
                    class="fmstr-cmp-start-from-template__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="See how teams use Formester for quizzes and forms."
      version="home"
      :heading="c13_heading"
      :testimonials="c13_testimonials"
      class="page-component-item"
    />

    <FaqSection :title="c16_title" :faqList="c16_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c14_ctaValue" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                More AI and quiz tools from Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools-aqm__grid">
                <a class="fmstr-cmp-more-ai-tools-aqm__card" href="/ai-form-generator/">
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9"></path>
                      <path d="M18 2l4 4-10 10H8v-4z"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">AI Form Generator</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">
                    Generate any form from a prompt, PDF, image, or pasted list of questions.
                  </p>
                </a>

                <a class="fmstr-cmp-more-ai-tools-aqm__card" href="/test-creator/">
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">Online Test Creator</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">
                    Build longer graded exams with timers, pass marks, and structured sections.
                  </p>
                </a>

                <a class="fmstr-cmp-more-ai-tools-aqm__card" href="/features/quiz-maker-features/">
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M9 11h6M9 15h4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">Quiz Maker Features</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">
                    Explore auto-scoring, outcome routing, negative marking, and instant feedback.
                  </p>
                </a>

                <a class="fmstr-cmp-more-ai-tools-aqm__card" href="/ai-survey-generator/">
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 3v18h18"></path>
                      <path d="M7 14l4-4 4 4 5-5"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">AI Survey Generator</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">
                    Create NPS, CSAT, and feedback surveys from a short brief.
                  </p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_title = [
  {
    id: 4932,
    text: 'Free AI Quiz Maker ',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 4930,
    text: 'to Turn Any Prompt or PDF Into a Scored Quiz',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_suggestions = [
  {
    id: 37,
    text: 'Create a grade 8 photosynthesis quiz with 10 multiple-choice questions and scoring.',
    label: 'Grade 8 science quiz',
  },
  {
    id: 39,
    text: 'Create a 5-question product recommendation outcome quiz with email capture.',
    label: 'Outcome quiz',
  },
  {
    id: 38,
    text: 'Create a workplace safety quiz with 10 multiple-choice questions and an 80% pass mark.',
    label: 'Compliance quiz',
  },
]
const c0_footerItems = [
  {
    id: 2652,
    text: 'Unlimited Free Quizzes',
  },
  {
    id: 2653,
    text: `${USER_COUNT} Active Users`,
  },
  {
    id: 2654,
    text: 'No Credit Card Required',
  },
]
const c2_description =
  'Create quizzes with confidence. Formester is rated highly across leading review platforms for its AI quiz generator, ease of use, and automatic scoring.'
const c2_title = [
  {
    id: 4928,
    text: `Trusted by ${USER_COUNT} teachers, trainers, HR teams, and marketers`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = [
  {
    id: 37,
    ratingNumber: '5/5',
    logo: {
      id: 4070,
      imageAlt: 'Product Hunt',
      imageUrl: null,
      width: 171,
      height: 40,
      image: {
        id: 4419,
        name: 'product-hunt.svg',
        alternativeText: null,
        caption: null,
        width: 162,
        height: 38,
        formats: null,
        hash: 'product_hunt_e2e4bc7036',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 4.24,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/product_hunt_e2e4bc7036.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2026-04-30T06:51:08.830Z',
        updatedAt: '2026-04-30T06:51:08.830Z',
      },
    },
    stars: {
      id: 4080,
      imageAlt: '5 stars',
      imageUrl: null,
      width: 139,
      height: 24,
      image: {
        id: 4422,
        name: '5-stars.svg',
        alternativeText: null,
        caption: null,
        width: 116,
        height: 20,
        formats: null,
        hash: '5_stars_1ab86c2e05',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 8.48,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/5_stars_1ab86c2e05.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2026-04-30T06:51:08.905Z',
        updatedAt: '2026-05-03T11:47:18.420Z',
      },
    },
  },
  {
    id: 36,
    ratingNumber: '4.4/5',
    logo: {
      id: 4072,
      imageAlt: 'Trustpilot',
      imageUrl: null,
      width: 163,
      height: 40,
      image: {
        id: 4420,
        name: 'trustpilot.svg',
        alternativeText: null,
        caption: null,
        width: 1133,
        height: 278,
        formats: null,
        hash: 'trustpilot_8110e8fa37',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 4.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/trustpilot_8110e8fa37.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2026-04-30T06:51:08.833Z',
        updatedAt: '2026-04-30T06:53:47.981Z',
      },
    },
    stars: {
      id: 4081,
      imageAlt: '4.5 stars',
      imageUrl: null,
      width: 139,
      height: 24,
      image: {
        id: 4417,
        name: '4.5-stars.svg',
        alternativeText: null,
        caption: null,
        width: 116,
        height: 20,
        formats: null,
        hash: '4_5_stars_a241f011b4',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 8.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4_5_stars_a241f011b4.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2026-04-30T06:51:08.788Z',
        updatedAt: '2026-04-30T06:51:08.788Z',
      },
    },
  },
  {
    id: 35,
    ratingNumber: '4.7/5',
    logo: {
      id: 4073,
      imageAlt: 'G2 Crowd',
      imageUrl: null,
      width: 40,
      height: 40,
      image: {
        id: 4418,
        name: 'g2-crowd.svg',
        alternativeText: null,
        caption: null,
        width: 54,
        height: 54,
        formats: null,
        hash: 'g2_crowd_1acb49759d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.4,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/g2_crowd_1acb49759d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2026-04-30T06:51:08.792Z',
        updatedAt: '2026-04-30T06:51:08.792Z',
      },
    },
    stars: {
      id: 4079,
      imageAlt: '4.5 stars',
      imageUrl: null,
      width: 139,
      height: 24,
      image: {
        id: 4417,
        name: '4.5-stars.svg',
        alternativeText: null,
        caption: null,
        width: 116,
        height: 20,
        formats: null,
        hash: '4_5_stars_a241f011b4',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 8.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4_5_stars_a241f011b4.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2026-04-30T06:51:08.788Z',
        updatedAt: '2026-04-30T06:51:08.788Z',
      },
    },
  },
]

const c3_description =
  'Build, share, and grade quizzes without hitting a low response cap. Here is what the Free plan covers and what starts on paid plans.'
const c3_title = [
  {
    id: 9100,
    text: "What's free in Formester's AI quiz maker",
    highlight: false,
    color: null,
    bold: null,
  },
]
const c3_itemList = [
  {
    id: 9101,
    title: 'Unlimited quizzes and responses',
    icon: 'infinity',
    description:
      'Create as many quizzes as you need and collect unlimited submissions on the Free plan. There is no cap on questions per quiz.',
    description_markdown: '',
  },
  {
    id: 9102,
    title: 'AI from prompts, PDFs, and images',
    icon: 'scan-text',
    description:
      'Generate up to 2 quizzes a day with AI on the Free plan. Upload PDFs or images up to 10 MB on Free, or up to 25 MB on Personal and Business.',
    description_markdown: '',
  },
  {
    id: 9103,
    title: 'Auto-scoring and instant feedback',
    icon: 'list-checks',
    description:
      'Build scored quizzes, outcome quizzes, or hybrids with weighted points, negative marking, and instant answer explanations included free.',
    description_markdown: '',
  },
  {
    id: 9104,
    title: 'Sharing, QR codes, and reports',
    icon: 'share-2',
    description:
      'Publish via public link, QR code, or website embed. View total scores, field time spent, page drop-off, and export responses to CSV.',
    description_markdown: '',
  },
  {
    id: 9105,
    title: 'Integrations',
    icon: 'blocks',
    title_url: '/integrations/',
    description:
      'Connect Google Sheets, Slack, Notion, Mailchimp, Zapier, and webhooks. HubSpot starts on Personal; Salesforce and REST API v2 start on Business.',
    description_markdown:
      'Connect Google Sheets, [Slack](/integrations/slack/), [Notion](/integrations/notion/), Mailchimp, Zapier, and webhooks. HubSpot starts on Personal; Salesforce and REST API v2 start on Business.',
  },
  {
    id: 9106,
    title: 'What starts on paid plans',
    icon: 'crown',
    description:
      'Removing Formester branding, countdown timers, conditional logic, and branding kit start on Personal ($13/mo, or $12/mo yearly). Partial submissions, 109-language translation, and custom PDF certificates start on Business ($49/mo).',
    description_markdown:
      'Removing Formester branding, countdown timers, conditional logic, and branding kit start on [Personal ($13/mo, or $12/mo yearly)](/pricing/). [Partial submissions](/features/partial-submissions/), 109-language translation, and custom PDF certificates start on Business ($49/mo).',
  },
]
const c7_title = [
  {
    id: 4927,
    text: "Who uses Formester's ",
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4933,
    text: 'AI quiz maker',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c7_cards = [
  {
    id: 729,
    tag: 'Teachers',
    tagColor: 'violet',
    title: 'Classroom and offline quizzes from lesson notes',
    body: 'Upload a chapter PDF or paste a lesson outline to draft a graded quiz that matches your class material. Use Formester as a free offline quiz maker for teachers when classroom wi-fi drops, and turn on instant explanations so students see why an answer is right.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 727,
    tag: 'Marketers',
    tagColor: 'blue',
    title: 'Lead-capture and product-match quizzes',
    body: 'Build outcome quizzes that route visitors to tailored recommendations and capture leads with unlimited free responses. Apply your branding kit and sync leads to HubSpot on Personal, or connect Salesforce on Business, and review page drop-off in analytics.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 728,
    tag: 'HR Teams',
    tagColor: 'green',
    title: 'Onboarding and policy compliance checks',
    body: 'Turn employee handbooks and safety PDFs into scored knowledge checks. Track completion rates, field time spent, and passing scores per hire, and add conditional logic on Personal to route employees to review material when they miss a question.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 730,
    tag: 'Coaches & Trainers',
    tagColor: 'amber',
    title: 'Pre-call diagnostics and training check-ins',
    body: 'Run quick assessments before a workshop or coaching call. Outcome logic maps answers to custom result pages with next steps, and integrations sync responses to your CRM or spreadsheet before the session starts.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 731,
    tag: 'Students & Course Creators',
    tagColor: 'rose',
    title: 'Practice tests and module assessments',
    body: 'Turn lecture slides, study guides, or syllabus PDFs into practice quizzes with multiple-choice, dropdown, and fill-in-the-blank questions. Mix scored and outcome logic in one quiz to grade knowledge and point learners to the next module.',
    mockHtml: null,
    icon: null,
  },
]
const c10_title = [
  {
    id: 4931,
    text: 'Share, translate, and run quizzes offline',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_itemList = [
  {
    id: 2485,
    title: 'Limit responses and set dates',
    description:
      'Set a start date, close date, or maximum number of submissions so your quiz closes on schedule. Useful for class windows, first-100 lead campaigns, and training cohorts. Countdown timers are available on the Personal plan and up. Learn about form limiter →',
    description_markdown:
      'Set a start date, close date, or maximum number of submissions so your quiz closes on schedule. Useful for class windows, first-100 lead campaigns, and training cohorts. Countdown timers are available on the Personal plan and up. [Learn about form limiter →](/features/form-limiter/)',
    icon: null,
    cardImage: {
      id: 4074,
      imageAlt: "formester's form limiter ui",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2306,
        name: 'Component 937.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Component_937_1232837894.png',
            hash: 'large_Component_937_1232837894',
            mime: 'image/png',
            name: 'large_Component 937.png',
            path: null,
            size: 109.23,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_937_1232837894.png',
            hash: 'small_Component_937_1232837894',
            mime: 'image/png',
            name: 'small_Component 937.png',
            path: null,
            size: 35.96,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Component_937_1232837894.png',
            hash: 'medium_Component_937_1232837894',
            mime: 'image/png',
            name: 'medium_Component 937.png',
            path: null,
            size: 69.31,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_937_1232837894.png',
            hash: 'thumbnail_Component_937_1232837894',
            mime: 'image/png',
            name: 'thumbnail_Component 937.png',
            path: null,
            size: 10.25,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_937_1232837894',
        ext: '.png',
        mime: 'image/png',
        size: 29.4,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_937_1232837894.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:31:17.845Z',
        updatedAt: '2024-11-05T18:31:17.845Z',
      },
    },
  },
  {
    id: 2487,
    title: 'QR code on every quiz',
    description:
      'Every published quiz includes a downloadable QR code. Print it on a classroom handout, put it on a presentation slide, or add it to an email footer so respondents can scan and start on their phone. Learn about QR code generator →',
    description_markdown:
      'Every published quiz includes a downloadable QR code. Print it on a classroom handout, put it on a presentation slide, or add it to an email footer so respondents can scan and start on their phone. [Learn about QR code generator →](/features/qr-code-generator/)',
    icon: null,
    cardImage: {
      id: 4076,
      imageAlt: "formester's qr code generator ui",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2307,
        name: 'Component 936.png',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 522,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_936_fbb00ec273.png',
            hash: 'small_Component_936_fbb00ec273',
            mime: 'image/png',
            name: 'small_Component 936.png',
            path: null,
            size: 44.85,
            width: 500,
            height: 383,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_936_fbb00ec273.png',
            hash: 'thumbnail_Component_936_fbb00ec273',
            mime: 'image/png',
            name: 'thumbnail_Component 936.png',
            path: null,
            size: 14.27,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_936_fbb00ec273',
        ext: '.png',
        mime: 'image/png',
        size: 11.2,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_936_fbb00ec273.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:31:25.381Z',
        updatedAt: '2024-11-05T18:31:25.381Z',
      },
    },
  },
  {
    id: 2488,
    title: 'Translate quizzes into 109 languages',
    description:
      'Generate a quiz in English and publish localized versions in 109 supported languages (80+ advertised) on the Business plan without rebuilding your scoring. Scores, outcomes, and analytics merge in one dashboard across every language. Learn about multi-language translations →',
    description_markdown:
      'Generate a quiz in English and publish localized versions in 109 supported languages (80+ advertised) on the Business plan without rebuilding your scoring. Scores, outcomes, and analytics merge in one dashboard across every language. [Learn about multi-language translations →](/features/multi-language-form-translations/)',
    icon: null,
    cardImage: {
      id: 4075,
      imageAlt: "a screenshot of formester's multi language translation feature",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2164,
        name: "a screenshot of formester's AI multi language translation feature.svg",
        alternativeText: "a screenshot of formester's AI multi language translation feature",
        caption: "a screenshot of formester's AI multi language translation feature",
        width: 682,
        height: 522,
        formats: null,
        hash: 'Component_926_2_91ff6d31b7',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 183.29,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_2_91ff6d31b7.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-10-06T05:46:22.061Z',
        updatedAt: '2025-03-04T03:09:25.289Z',
      },
    },
  },
  {
    id: 2486,
    title: 'Offline quizzes for teachers and classrooms',
    description:
      'Use Formester as a free offline quiz maker for teachers, fieldwork, or training rooms with unreliable wi-fi. Responses save locally on the device and sync automatically to your dashboard as soon as the connection returns. Learn about offline forms →',
    description_markdown:
      'Use Formester as a free offline quiz maker for teachers, fieldwork, or training rooms with unreliable wi-fi. Responses save locally on the device and sync automatically to your dashboard as soon as the connection returns. [Learn about offline forms →](/features/offline-forms/)',
    icon: null,
    cardImage: {
      id: 4077,
      imageAlt: 'an illustration of offline quizzes',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1669,
        name: 'an illustration of offline quizzes.svg',
        alternativeText: 'an illustration of offline quizzes',
        caption: 'an illustration of offline quizzes',
        width: 311,
        height: 250,
        formats: null,
        hash: 'step3_de74c10630',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 11.92,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/step3_de74c10630.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T07:23:05.639Z',
        updatedAt: '2025-03-04T03:01:09.761Z',
      },
    },
  },
]
const c13_heading = [
  {
    id: 4935,
    text: 'What customers say',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_testimonials = [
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
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      "Tried like 4 quiz tools for our lead gen funnel before this and honestly this is the only one I didn't end up hating. AI did most of the work and the customization actually works.",
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo of orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Very intuitive and the surveys look genuinely professional out of the box. Most importantly, I requested a custom rating scale and they shipped it within hours. Stellar support that is hands-down better than the Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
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
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      "Formester AI form builder has lots of customisation options. It's very easy to generate online forms. Forms generated are also very user friendly it supports both mobile and desktop version. It also allows us to build our own custom themes. File upload is also possible in surveys. I love the simplicity with which I can create forms within couple of minutes without any coding knowledge. The UI is very attractive and easy to use. No prior experience is required to use it.",
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]

const c14_ctaValue = {
  id: 229,
  documentId: 'ogp86y1o367x15n4j2i2v1h7',
  title: [
    {
      id: 3952,
      text: 'Create your first quiz free',
      highlight: false,
      color: '#475467',
      bold: false,
    },
  ],
  buttons: [
    {
      id: 1226,
      link: 'https://app.formester.com/users/sign_up',
      text: 'Start Creating Free',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c16_title = [
  {
    id: 4934,
    text: 'Frequently asked questions about our AI quiz generator',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c16_faqList = [
  {
    id: 2485,
    header: 'Which AI quiz maker is best for shareable forms, classrooms, and lead capture?',
    body: 'Formester is built for teams and educators who want a free AI quiz maker that goes beyond study flashcards. You can generate a quiz from a prompt, PDF, or image, customize auto-scoring or outcome routing, embed it on any site, and collect unlimited responses on the Free plan.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2486,
    header: 'How does Formester compare to asking ChatGPT to make a quiz?',
    body: 'ChatGPT writes raw text questions that you still have to copy into another tool to grade and share. Formester turns your prompt or PDF directly into a live, shareable quiz with automatic scoring, instant answer feedback, QR codes, website embeds, and a response dashboard.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2487,
    header: 'Is Formester AI quiz maker free, and what are the free limits?',
    body: 'Yes. The Free plan ($0/month) includes unlimited quizzes, unlimited responses, 2 AI quiz generations per day, up to 10 MB AI PDF or image uploads, auto-scoring, outcome quizzes, public links, QR codes, embeds, and CSV exports. Personal ($13/month, or $12/month yearly) removes Formester branding and adds countdown timers, conditional logic, branding kit, and HubSpot. Business ($49/month) adds partial submissions, 109-language translation, Salesforce, custom PDF certificates, and REST API v2.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2488,
    header: 'What files and question types does the AI question generator support?',
    body: 'You can enter a topic prompt, paste existing questions, or upload PDFs and images (PNG, JPG, GIF, or WebP) up to 10 MB on Free or 25 MB on Personal and Business. The AI generates four auto-scored types: multiple choice, single choice (including true or false), dropdown, and picture choice. You can also add fill-in-the-blank, short-answer, and open-text questions in the editor.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2489,
    header: 'Can I edit AI-generated questions, scoring, and answer explanations before sharing?',
    body: 'Yes. Every draft opens in the Formester quiz builder so you can edit wording, swap correct answers, add or remove questions, set weighted points or negative marking, and turn on instant hints or explanations before you publish.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2490,
    header: 'What is the difference between a scored quiz and an outcome quiz?',
    body: 'A scored quiz assigns points to answers and calculates a total score or pass/fail result, which fits classroom tests and employee training. An outcome quiz maps answer choices to personalized result pages, which fits product recommendations and lead-capture quizzes. Formester lets you combine both on the same quiz.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2491,
    header: 'Can respondents take quizzes on mobile or offline?',
    body: 'Yes. Every quiz adapts automatically to phones, tablets, and desktops. Offline mode caches quiz responses locally on the device when wi-fi drops and syncs them to your dashboard once the connection returns.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2492,
    header: 'Is my quiz content used to train AI models, and how is data secured?',
    body: 'No. Formester does not use your uploaded PDFs, prompts, or quiz responses to train AI models. Data is hosted on Amazon Web Services (AWS) with encryption in transit and at rest, automated encrypted database backups kept for 14 days, and full deletion available on request.',
    body_markdown: null,
    list: [],
  },
]

const pageTitle = 'Free AI Quiz Maker & Generator (PDF or Prompt) | Formester'
const pageDescription =
  "Create unlimited quizzes free with Formester's AI quiz maker and generator. Turn a prompt, PDF, or image into a scored or outcome quiz and share via link or QR."

useHead({
  title: pageTitle,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/ai-quiz-maker/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-18T03:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: pageDescription,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: pageTitle,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/ai-quiz-maker/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: pageTitle,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: pageDescription,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/ai-quiz-maker/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: pageTitle,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: pageDescription,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [],
    },
  ],
})

useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_',
        ],
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: '49D, Jugsalai',
            addressCountry: 'India',
            addressLocality: 'Jamshedpur',
          },
          {
            '@type': 'PostalAddress',
            addressRegion: 'Delaware',
            streetAddress: '2035 Sunset Lake',
            addressCountry: 'United States',
          },
        ],
        contactPoint: {
          url: 'https://formester.com/contact',
          '@type': 'ContactPoint',
          email: 'support@formester.com',
          contactType: 'customer support',
        },
      },
      {
        '@id': 'https://formester.com/ai-quiz-maker/#webpage',
        url: 'https://formester.com/ai-quiz-maker/',
        name: pageTitle,
        '@type': 'WebPage',
        headline: 'Free AI Quiz Maker to Turn Any Prompt or PDF Into a Scored Quiz',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/ai-quiz-maker/#breadcrumb',
        },
        dateModified: '2026-12-18',
        datePublished: '2024-06-07',
        primaryImageOfPage: {
          '@id': 'https://formester.com/#organization',
        },
      },
      {
        '@id': 'https://formester.com/ai-quiz-maker/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/ai-quiz-maker/',
            name: 'AI Quiz Maker',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/ai-quiz-maker/#software',
        url: 'https://formester.com/ai-quiz-maker/',
        name: 'Formester AI Quiz Maker',
        '@type': 'SoftwareApplication',
        offers: [
          {
            url: 'https://formester.com/pricing/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pricing/',
            name: 'Personal',
            '@type': 'Offer',
            price: '13',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '13',
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
          {
            url: 'https://formester.com/pricing/',
            name: 'Business',
            '@type': 'Offer',
            price: '49',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '49',
              priceCurrency: 'USD',
              billingDuration: 'P1M',
            },
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description: pageDescription,
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingValue: '4.7',
          reviewCount: '33',
          worstRating: '1',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': 'https://formester.com/ai-quiz-maker/#faq',
        '@type': 'FAQPage',
        mainEntity: c16_faqList.map((faq) => ({
          name: faq.header,
          '@type': 'Question',
          acceptedAnswer: {
            text: faq.body,
            '@type': 'Answer',
          },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

.fmstr-cmp-inputs-question-types {
  --fmstr-cmp-inputs-question-types-bg-section: #f9fafb;
  --fmstr-cmp-inputs-question-types-bg-card: #ffffff;
  --fmstr-cmp-inputs-question-types-bg-violet-25: #f7f3ff;
  --fmstr-cmp-inputs-question-types-bg-violet-100: #f4ebff;
  --fmstr-cmp-inputs-question-types-fg-1: #101828;
  --fmstr-cmp-inputs-question-types-fg-2: #475467;
  --fmstr-cmp-inputs-question-types-fg-3: #697586;
  --fmstr-cmp-inputs-question-types-violet-600: #6941c6;
  --fmstr-cmp-inputs-question-types-border-light: #eaecf0;
  --fmstr-cmp-inputs-question-types-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-inputs-question-types-fs-xs: 12px;
  --fmstr-cmp-inputs-question-types-fs-sm: 14px;
  --fmstr-cmp-inputs-question-types-fs-md: 16px;
  --fmstr-cmp-inputs-question-types-fs-2xl: 24px;
  --fmstr-cmp-inputs-question-types-fs-3xl: 36px;
  --fmstr-cmp-inputs-question-types-fw-semibold: 600;
  --fmstr-cmp-inputs-question-types-fw-bold: 700;
  --fmstr-cmp-inputs-question-types-lh-sm: 20px;
  --fmstr-cmp-inputs-question-types-lh-md: 24px;
  --fmstr-cmp-inputs-question-types-lh-2xl: 32px;
  --fmstr-cmp-inputs-question-types-space-1: 4px;
  --fmstr-cmp-inputs-question-types-space-2: 8px;
  --fmstr-cmp-inputs-question-types-space-3: 12px;
  --fmstr-cmp-inputs-question-types-space-4: 16px;
  --fmstr-cmp-inputs-question-types-space-5: 20px;
  --fmstr-cmp-inputs-question-types-space-6: 24px;
  --fmstr-cmp-inputs-question-types-space-7: 28px;
  --fmstr-cmp-inputs-question-types-space-8: 32px;
  --fmstr-cmp-inputs-question-types-space-10: 40px;
  --fmstr-cmp-inputs-question-types-space-12: 48px;
  --fmstr-cmp-inputs-question-types-space-16: 64px;
  --fmstr-cmp-inputs-question-types-r-lg: 8px;
  --fmstr-cmp-inputs-question-types-r-2xl: 16px;
  --fmstr-cmp-inputs-question-types-r-full: 9999px;

  background: var(--fmstr-cmp-inputs-question-types-bg-section);
  padding: var(--fmstr-cmp-inputs-question-types-space-16) var(--fmstr-cmp-inputs-question-types-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-inputs-question-types *,
.fmstr-cmp-inputs-question-types *::before,
.fmstr-cmp-inputs-question-types *::after {
  box-sizing: border-box;
}

.fmstr-cmp-inputs-question-types__inner {
  max-width: 1180px;
  margin: 0 auto;
}
.fmstr-cmp-inputs-question-types__header {
  margin: 0 auto var(--fmstr-cmp-inputs-question-types-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-inputs-question-types__heading {
  font-size: var(--fmstr-cmp-inputs-question-types-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-inputs-question-types-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-inputs-question-types-fg-1);
  margin: 0 0 var(--fmstr-cmp-inputs-question-types-space-3);
}

.fmstr-cmp-inputs-question-types__sub {
  font-size: var(--fmstr-cmp-inputs-question-types-fs-md);
  line-height: var(--fmstr-cmp-inputs-question-types-lh-md);
  color: var(--fmstr-cmp-inputs-question-types-fg-3);
  margin: 0;
}

.fmstr-cmp-inputs-question-types__card {
  background: var(--fmstr-cmp-inputs-question-types-bg-card);
  border: 1px solid var(--fmstr-cmp-inputs-question-types-border-light);
  border-radius: var(--fmstr-cmp-inputs-question-types-r-2xl);
  box-shadow: var(--fmstr-cmp-inputs-question-types-shadow-xs);
  overflow: hidden;
}

.fmstr-cmp-inputs-question-types__row {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--fmstr-cmp-inputs-question-types-space-8);
  padding: var(--fmstr-cmp-inputs-question-types-space-7) var(--fmstr-cmp-inputs-question-types-space-8);
  border-bottom: 1px solid var(--fmstr-cmp-inputs-question-types-border-light);
}

.fmstr-cmp-inputs-question-types__row:last-child {
  border-bottom: none;
}

.fmstr-cmp-inputs-question-types__label {
  display: flex;
  align-items: flex-start;
  gap: var(--fmstr-cmp-inputs-question-types-space-4);
}

.fmstr-cmp-inputs-question-types__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--fmstr-cmp-inputs-question-types-r-lg);
  background: var(--fmstr-cmp-inputs-question-types-bg-violet-25);
  color: var(--fmstr-cmp-inputs-question-types-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fmstr-cmp-inputs-question-types__label-text {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-inputs-question-types-space-1);
  padding-top: var(--fmstr-cmp-inputs-question-types-space-1);
}
.fmstr-cmp-inputs-question-types__label-name {
  font-size: var(--fmstr-cmp-inputs-question-types-fs-md);
  line-height: var(--fmstr-cmp-inputs-question-types-lh-md);
  font-weight: var(--fmstr-cmp-inputs-question-types-fw-semibold);
  color: var(--fmstr-cmp-inputs-question-types-fg-1);
}
.fmstr-cmp-inputs-question-types__label-meta {
  font-size: var(--fmstr-cmp-inputs-question-types-fs-sm);
  line-height: var(--fmstr-cmp-inputs-question-types-lh-sm);
  color: var(--fmstr-cmp-inputs-question-types-fg-3);
}

.fmstr-cmp-inputs-question-types__body {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-inputs-question-types-space-5);
}
.fmstr-cmp-inputs-question-types__desc {
  font-size: var(--fmstr-cmp-inputs-question-types-fs-md);
  line-height: var(--fmstr-cmp-inputs-question-types-lh-md);
  color: var(--fmstr-cmp-inputs-question-types-fg-2);
  margin: 0;
}

.fmstr-cmp-inputs-question-types__pills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--fmstr-cmp-inputs-question-types-space-2);
}
.fmstr-cmp-inputs-question-types__pill {
  display: inline-flex;
  align-items: center;
  padding: var(--fmstr-cmp-inputs-question-types-space-2) var(--fmstr-cmp-inputs-question-types-space-4);
  border-radius: var(--fmstr-cmp-inputs-question-types-r-full);
  background: var(--fmstr-cmp-inputs-question-types-bg-violet-100);
  color: var(--fmstr-cmp-inputs-question-types-violet-600);
  font-size: var(--fmstr-cmp-inputs-question-types-fs-sm);
  line-height: var(--fmstr-cmp-inputs-question-types-lh-sm);
  font-weight: var(--fmstr-cmp-inputs-question-types-fw-semibold);
}

@media (max-width: 760px) {
  .fmstr-cmp-inputs-question-types {
    padding: var(--fmstr-cmp-inputs-question-types-space-12) var(--fmstr-cmp-inputs-question-types-space-4);
  }
  .fmstr-cmp-inputs-question-types__heading {
    font-size: var(--fmstr-cmp-inputs-question-types-fs-2xl);
    line-height: var(--fmstr-cmp-inputs-question-types-lh-2xl);
  }
  .fmstr-cmp-inputs-question-types__row {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-inputs-question-types-space-5);
    padding: var(--fmstr-cmp-inputs-question-types-space-6);
  }
  .fmstr-cmp-inputs-question-types__pill {
    font-size: var(--fmstr-cmp-inputs-question-types-fs-xs);
    padding: var(--fmstr-cmp-inputs-question-types-space-1) var(--fmstr-cmp-inputs-question-types-space-3);
  }
}


.fmstr-cmp-inputs-question-types__desc a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.fmstr-cmp-inputs-question-types__desc a:hover {
  color: #6941c6;
}

.fmstr-cmp-how-to-build-a-quiz {
  --fmstr-cmp-how-to-build-a-quiz-bg-section: #f9fafb;
  --fmstr-cmp-how-to-build-a-quiz-bg-card: #ffffff;
  --fmstr-cmp-how-to-build-a-quiz-fg-1: #101828;
  --fmstr-cmp-how-to-build-a-quiz-fg-2: #475467;
  --fmstr-cmp-how-to-build-a-quiz-fg-3: #697586;
  --fmstr-cmp-how-to-build-a-quiz-violet-500: #7f56d9;
  --fmstr-cmp-how-to-build-a-quiz-violet-600: #6941c6;
  --fmstr-cmp-how-to-build-a-quiz-border-light: #eaecf0;
  --fmstr-cmp-how-to-build-a-quiz-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-how-to-build-a-quiz-shadow-badge: 0 4px 10px -2px rgba(127, 86, 217, 0.35);
  --fmstr-cmp-how-to-build-a-quiz-fs-sm: 14px;
  --fmstr-cmp-how-to-build-a-quiz-fs-md: 16px;
  --fmstr-cmp-how-to-build-a-quiz-fs-lg: 18px;
  --fmstr-cmp-how-to-build-a-quiz-fs-2xl: 24px;
  --fmstr-cmp-how-to-build-a-quiz-fs-3xl: 36px;
  --fmstr-cmp-how-to-build-a-quiz-fw-semibold: 600;
  --fmstr-cmp-how-to-build-a-quiz-fw-bold: 700;
  --fmstr-cmp-how-to-build-a-quiz-lh-md: 24px;
  --fmstr-cmp-how-to-build-a-quiz-lh-lg: 28px;
  --fmstr-cmp-how-to-build-a-quiz-lh-2xl: 32px;
  --fmstr-cmp-how-to-build-a-quiz-space-3: 12px;
  --fmstr-cmp-how-to-build-a-quiz-space-4: 16px;
  --fmstr-cmp-how-to-build-a-quiz-space-5: 20px;
  --fmstr-cmp-how-to-build-a-quiz-space-6: 24px;
  --fmstr-cmp-how-to-build-a-quiz-space-8: 32px;
  --fmstr-cmp-how-to-build-a-quiz-space-12: 48px;
  --fmstr-cmp-how-to-build-a-quiz-space-16: 64px;
  --fmstr-cmp-how-to-build-a-quiz-r-md: 8px;
  --fmstr-cmp-how-to-build-a-quiz-r-2xl: 16px;

  background: var(--fmstr-cmp-how-to-build-a-quiz-bg-section);
  padding: var(--fmstr-cmp-how-to-build-a-quiz-space-16) var(--fmstr-cmp-how-to-build-a-quiz-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-how-to-build-a-quiz *,
.fmstr-cmp-how-to-build-a-quiz *::before,
.fmstr-cmp-how-to-build-a-quiz *::after {
  box-sizing: border-box;
}

.fmstr-cmp-how-to-build-a-quiz__inner {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-how-to-build-a-quiz__header {
  margin: 0 auto var(--fmstr-cmp-how-to-build-a-quiz-space-12);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-how-to-build-a-quiz__heading {
  font-size: var(--fmstr-cmp-how-to-build-a-quiz-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-how-to-build-a-quiz-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-how-to-build-a-quiz-fg-1);
  margin: 0 0 var(--fmstr-cmp-how-to-build-a-quiz-space-3);
}

.fmstr-cmp-how-to-build-a-quiz__subhead {
  font-size: var(--fmstr-cmp-how-to-build-a-quiz-fs-md);
  line-height: var(--fmstr-cmp-how-to-build-a-quiz-lh-md);
  color: var(--fmstr-cmp-how-to-build-a-quiz-fg-3);
  margin: 0;
}

.fmstr-cmp-how-to-build-a-quiz__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  gap: var(--fmstr-cmp-how-to-build-a-quiz-space-6);
}

.fmstr-cmp-how-to-build-a-quiz__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-how-to-build-a-quiz-space-4);
  padding: var(--fmstr-cmp-how-to-build-a-quiz-space-8);
  background: var(--fmstr-cmp-how-to-build-a-quiz-bg-card);
  border: 1px solid var(--fmstr-cmp-how-to-build-a-quiz-border-light);
  border-radius: var(--fmstr-cmp-how-to-build-a-quiz-r-2xl);
  box-shadow: var(--fmstr-cmp-how-to-build-a-quiz-shadow-xs);
}

.fmstr-cmp-how-to-build-a-quiz__num {
  width: 40px;
  height: 40px;
  border-radius: var(--fmstr-cmp-how-to-build-a-quiz-r-md);
  background: var(--fmstr-cmp-how-to-build-a-quiz-violet-500);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--fmstr-cmp-how-to-build-a-quiz-fs-md);
  font-weight: var(--fmstr-cmp-how-to-build-a-quiz-fw-bold);
  box-shadow: var(--fmstr-cmp-how-to-build-a-quiz-shadow-badge);
}

.fmstr-cmp-how-to-build-a-quiz__title {
  font-size: var(--fmstr-cmp-how-to-build-a-quiz-fs-lg);
  line-height: var(--fmstr-cmp-how-to-build-a-quiz-lh-lg);
  font-weight: var(--fmstr-cmp-how-to-build-a-quiz-fw-bold);
  color: var(--fmstr-cmp-how-to-build-a-quiz-fg-1);
  margin: 0;
}

.fmstr-cmp-how-to-build-a-quiz__desc {
  font-size: var(--fmstr-cmp-how-to-build-a-quiz-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-how-to-build-a-quiz-fg-2);
  margin: 0;
}

@media (max-width: 1024px) {
  .fmstr-cmp-how-to-build-a-quiz__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 760px) {
  .fmstr-cmp-how-to-build-a-quiz {
    padding: var(--fmstr-cmp-how-to-build-a-quiz-space-12) var(--fmstr-cmp-how-to-build-a-quiz-space-4);
  }
  .fmstr-cmp-how-to-build-a-quiz__heading {
    font-size: var(--fmstr-cmp-how-to-build-a-quiz-fs-2xl);
    line-height: var(--fmstr-cmp-how-to-build-a-quiz-lh-2xl);
  }
  .fmstr-cmp-how-to-build-a-quiz__grid {
    grid-template-columns: 1fr;
  }
}


.fmstr-cmp-start-from-template {
  --fmstr-cmp-start-from-template-bg-section: #ffffff;
  --fmstr-cmp-start-from-template-bg-card: #ffffff;
  --fmstr-cmp-start-from-template-bg-violet-25: #f7f3ff;
  --fmstr-cmp-start-from-template-fg-1: #101828;
  --fmstr-cmp-start-from-template-fg-3: #697586;
  --fmstr-cmp-start-from-template-violet-600: #6941c6;
  --fmstr-cmp-start-from-template-border-light: #eaecf0;
  --fmstr-cmp-start-from-template-border-violet: #9777e0;
  --fmstr-cmp-start-from-template-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-start-from-template-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  --fmstr-cmp-start-from-template-fs-md: 16px;
  --fmstr-cmp-start-from-template-fs-2xl: 24px;
  --fmstr-cmp-start-from-template-fs-3xl: 36px;
  --fmstr-cmp-start-from-template-fw-semibold: 600;
  --fmstr-cmp-start-from-template-fw-bold: 700;
  --fmstr-cmp-start-from-template-lh-md: 24px;
  --fmstr-cmp-start-from-template-lh-2xl: 32px;
  --fmstr-cmp-start-from-template-space-3: 12px;
  --fmstr-cmp-start-from-template-space-4: 16px;
  --fmstr-cmp-start-from-template-space-5: 20px;
  --fmstr-cmp-start-from-template-space-6: 24px;
  --fmstr-cmp-start-from-template-space-10: 40px;
  --fmstr-cmp-start-from-template-space-12: 48px;
  --fmstr-cmp-start-from-template-space-16: 64px;
  --fmstr-cmp-start-from-template-r-lg: 8px;
  --fmstr-cmp-start-from-template-r-xl: 12px;

  background: var(--fmstr-cmp-start-from-template-bg-section);
  padding: var(--fmstr-cmp-start-from-template-space-16) var(--fmstr-cmp-start-from-template-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-start-from-template *,
.fmstr-cmp-start-from-template *::before,
.fmstr-cmp-start-from-template *::after {
  box-sizing: border-box;
}

.fmstr-cmp-start-from-template__inner {
  max-width: 1180px;
  margin: 0 auto;
}
.fmstr-cmp-start-from-template__header {
  margin: 0 auto var(--fmstr-cmp-start-from-template-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-start-from-template__heading {
  font-size: var(--fmstr-cmp-start-from-template-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-start-from-template-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-start-from-template-fg-1);
  margin: 0 0 var(--fmstr-cmp-start-from-template-space-3);
}

.fmstr-cmp-start-from-template__sub {
  font-size: var(--fmstr-cmp-start-from-template-fs-md);
  line-height: var(--fmstr-cmp-start-from-template-lh-md);
  color: var(--fmstr-cmp-start-from-template-fg-3);
  margin: 0;
}

.fmstr-cmp-start-from-template__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--fmstr-cmp-start-from-template-space-4);
}

.fmstr-cmp-start-from-template__card {
  display: flex;
  align-items: center;
  gap: var(--fmstr-cmp-start-from-template-space-4);
  padding: var(--fmstr-cmp-start-from-template-space-4) var(--fmstr-cmp-start-from-template-space-5);
  background: var(--fmstr-cmp-start-from-template-bg-card);
  border: 1px solid var(--fmstr-cmp-start-from-template-border-light);
  border-radius: var(--fmstr-cmp-start-from-template-r-xl);
  box-shadow: var(--fmstr-cmp-start-from-template-shadow-xs);
  text-decoration: none;
  color: inherit;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}

.fmstr-cmp-start-from-template__card:hover {
  border-color: var(--fmstr-cmp-start-from-template-border-violet);
  box-shadow: var(--fmstr-cmp-start-from-template-shadow-md);
  transform: translateY(-1px);
  text-decoration: none;
}

.fmstr-cmp-start-from-template__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--fmstr-cmp-start-from-template-r-lg);
  background: var(--fmstr-cmp-start-from-template-bg-violet-25);
  color: var(--fmstr-cmp-start-from-template-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fmstr-cmp-start-from-template__title {
  flex: 1;
  font-size: 14.5px;
  line-height: 1.4;
  font-weight: var(--fmstr-cmp-start-from-template-fw-semibold);
  color: var(--fmstr-cmp-start-from-template-fg-1);
}

.fmstr-cmp-start-from-template__arrow {
  flex-shrink: 0;
  color: var(--fmstr-cmp-start-from-template-fg-3);
  transition:
    transform 160ms ease,
    color 160ms ease;
}

.fmstr-cmp-start-from-template__card:hover .fmstr-cmp-start-from-template__arrow {
  color: var(--fmstr-cmp-start-from-template-violet-600);
  transform: translateX(2px);
}

@media (max-width: 1024px) {
  .fmstr-cmp-start-from-template__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 760px) {
  .fmstr-cmp-start-from-template {
    padding: var(--fmstr-cmp-start-from-template-space-12) var(--fmstr-cmp-start-from-template-space-4);
  }
  .fmstr-cmp-start-from-template__heading {
    font-size: var(--fmstr-cmp-start-from-template-fs-2xl);
    line-height: var(--fmstr-cmp-start-from-template-lh-2xl);
  }
  .fmstr-cmp-start-from-template__grid {
    grid-template-columns: 1fr;
  }
  .fmstr-cmp-start-from-template__card {
    padding: var(--fmstr-cmp-start-from-template-space-4);
  }
}


.fmstr-cmp-more-ai-tools-aqm {
  --fmstr-cmp-more-ai-tools-aqm-bg-section: #ffffff;
  --fmstr-cmp-more-ai-tools-aqm-bg-card: #ffffff;
  --fmstr-cmp-more-ai-tools-aqm-bg-violet-25: #f7f3ff;
  --fmstr-cmp-more-ai-tools-aqm-fg-1: #101828;
  --fmstr-cmp-more-ai-tools-aqm-fg-2: #475467;
  --fmstr-cmp-more-ai-tools-aqm-violet-600: #6941c6;
  --fmstr-cmp-more-ai-tools-aqm-violet-700: #53389e;
  --fmstr-cmp-more-ai-tools-aqm-border-light: #eaecf0;
  --fmstr-cmp-more-ai-tools-aqm-border-violet: #9777e0;
  --fmstr-cmp-more-ai-tools-aqm-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  --fmstr-cmp-more-ai-tools-aqm-fs-sm: 14px;
  --fmstr-cmp-more-ai-tools-aqm-fs-md: 16px;
  --fmstr-cmp-more-ai-tools-aqm-fs-2xl: 24px;
  --fmstr-cmp-more-ai-tools-aqm-fs-3xl: 36px;
  --fmstr-cmp-more-ai-tools-aqm-fw-regular: 400;
  --fmstr-cmp-more-ai-tools-aqm-fw-semibold: 600;
  --fmstr-cmp-more-ai-tools-aqm-lh-sm: 20px;
  --fmstr-cmp-more-ai-tools-aqm-lh-md: 24px;
  --fmstr-cmp-more-ai-tools-aqm-lh-2xl: 32px;
  --fmstr-cmp-more-ai-tools-aqm-space-1: 4px;
  --fmstr-cmp-more-ai-tools-aqm-space-3: 12px;
  --fmstr-cmp-more-ai-tools-aqm-space-4: 16px;
  --fmstr-cmp-more-ai-tools-aqm-space-6: 24px;
  --fmstr-cmp-more-ai-tools-aqm-space-8: 32px;
  --fmstr-cmp-more-ai-tools-aqm-space-12: 48px;
  --fmstr-cmp-more-ai-tools-aqm-space-16: 64px;
  --fmstr-cmp-more-ai-tools-aqm-r-lg: 8px;
  --fmstr-cmp-more-ai-tools-aqm-r-2xl: 16px;

  background: var(--fmstr-cmp-more-ai-tools-aqm-bg-section);
  padding: var(--fmstr-cmp-more-ai-tools-aqm-space-16) var(--fmstr-cmp-more-ai-tools-aqm-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-more-ai-tools-aqm *,
.fmstr-cmp-more-ai-tools-aqm *::before,
.fmstr-cmp-more-ai-tools-aqm *::after {
  box-sizing: border-box;
}

.fmstr-cmp-more-ai-tools-aqm__inner {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-more-ai-tools-aqm__heading {
  font-size: var(--fmstr-cmp-more-ai-tools-aqm-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-more-ai-tools-aqm-fw-semibold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-more-ai-tools-aqm-fg-1);
  text-align: center;
  margin: 0 0 var(--fmstr-cmp-more-ai-tools-aqm-space-12);
}

.fmstr-cmp-more-ai-tools-aqm__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--fmstr-cmp-more-ai-tools-aqm-space-4);
}

.fmstr-cmp-more-ai-tools-aqm__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-more-ai-tools-aqm-space-3);
  padding: var(--fmstr-cmp-more-ai-tools-aqm-space-6);
  background: var(--fmstr-cmp-more-ai-tools-aqm-bg-card);
  border: 1px solid var(--fmstr-cmp-more-ai-tools-aqm-border-light);
  border-radius: var(--fmstr-cmp-more-ai-tools-aqm-r-2xl);
  text-decoration: none;
  color: inherit;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}

.fmstr-cmp-more-ai-tools-aqm__card:hover {
  border-color: var(--fmstr-cmp-more-ai-tools-aqm-border-violet);
  box-shadow: var(--fmstr-cmp-more-ai-tools-aqm-shadow-md);
  transform: translateY(-2px);
  text-decoration: none;
}

.fmstr-cmp-more-ai-tools-aqm__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--fmstr-cmp-more-ai-tools-aqm-r-lg);
  background: var(--fmstr-cmp-more-ai-tools-aqm-bg-violet-25);
  color: var(--fmstr-cmp-more-ai-tools-aqm-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fmstr-cmp-more-ai-tools-aqm__title {
  font-size: var(--fmstr-cmp-more-ai-tools-aqm-fs-md);
  line-height: var(--fmstr-cmp-more-ai-tools-aqm-lh-md);
  font-weight: var(--fmstr-cmp-more-ai-tools-aqm-fw-semibold);
  color: var(--fmstr-cmp-more-ai-tools-aqm-fg-1);
  margin: var(--fmstr-cmp-more-ai-tools-aqm-space-1) 0 0;
}

.fmstr-cmp-more-ai-tools-aqm__desc {
  font-size: var(--fmstr-cmp-more-ai-tools-aqm-fs-sm);
  line-height: var(--fmstr-cmp-more-ai-tools-aqm-lh-sm);
  font-weight: var(--fmstr-cmp-more-ai-tools-aqm-fw-regular);
  color: var(--fmstr-cmp-more-ai-tools-aqm-fg-2);
  margin: 0;
}

@media (max-width: 1024px) {
  .fmstr-cmp-more-ai-tools-aqm__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 760px) {
  .fmstr-cmp-more-ai-tools-aqm {
    padding: var(--fmstr-cmp-more-ai-tools-aqm-space-12) var(--fmstr-cmp-more-ai-tools-aqm-space-4);
  }
  .fmstr-cmp-more-ai-tools-aqm__heading {
    font-size: var(--fmstr-cmp-more-ai-tools-aqm-fs-2xl);
    line-height: var(--fmstr-cmp-more-ai-tools-aqm-lh-2xl);
    margin-bottom: var(--fmstr-cmp-more-ai-tools-aqm-space-8);
  }
  .fmstr-cmp-more-ai-tools-aqm__grid {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-more-ai-tools-aqm-space-3);
  }
}
</style>
