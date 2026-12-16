<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-hero">
          <div class="fmstr-cmp-cfg-hero__container">
            <span class="fmstr-cmp-cfg-hero__badge">Free forever. No credit card</span>
            <h1 class="fmstr-cmp-cfg-hero__h1">
              The free <span class="fmstr-cmp-cfg-hero__h1-accent">contact form generator</span> that ships in two
              minutes
            </h1>
            <p class="fmstr-cmp-cfg-hero__sub">
              Build a contact form, copy one line of embed code, paste it into any site. Unlimited responses on the free
              plan. Spam protection, autoresponder, and email routing included.
            </p>
            <div class="fmstr-cmp-cfg-hero__ctas">
              <a class="fmstr-cmp-cfg-hero__cta-primary" href="https://app.formester.com/users/sign_up"
                >Start free
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-hero__cta-secondary" href="#3-ways">See how it works</a>
            </div>
            <div class="fmstr-cmp-cfg-hero__footer">
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Trusted by {{ TEAM_COUNT }} teams</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Unlimited responses on free</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Setup in 2 minutes</span
              >
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals
      label="Trusted by leading organisations"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cfg-3ways" aria-labelledby="fmstr-cmp-cfg-3ways-h2">
            <div class="fmstr-cmp-cfg-3ways__container">
              <div class="fmstr-cmp-cfg-3ways__header">
                <div class="fmstr-cmp-cfg-3ways__eyebrow">How it works</div>
                <h2 class="fmstr-cmp-cfg-3ways__h2" id="fmstr-cmp-cfg-3ways-h2">
                  Three ways to build your contact form
                </h2>
                <p class="fmstr-cmp-cfg-3ways__sub">
                  Pick whichever start point fits how you work. Every route ends in a form you can embed on any site.
                </p>
              </div>

              <div class="fmstr-cmp-cfg-3ways__grid">
                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 12h18M3 17h12" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Start from a template</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Drop a pre-built contact form template into the editor. Swap the fields, connect your email, and
                    publish. Live in two minutes.
                  </p>
                  <p class="fmstr-cmp-cfg-3ways__example">
                    Best when the site is going live this week and you want to skip the design decisions.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="13" x2="15" y2="13" />
                      <line x1="9" y1="17" x2="15" y2="17" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Generate with AI</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Type what your contact form needs to collect. Our AI picks the right field types, wires the
                    validation, and adds routing logic. Ships in 30 seconds.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Build from scratch</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Drag fields onto a blank canvas. Full control over every field type, order, validation rule, and
                    layout. For when the design has to be exact.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-inputs" aria-labelledby="fmstr-cmp-cfg-inputs-heading">
          <div class="fmstr-cmp-cfg-inputs__container">
            <header class="fmstr-cmp-cfg-inputs__header">
              <h2 id="fmstr-cmp-cfg-inputs-heading" class="fmstr-cmp-cfg-inputs__heading">
                Every field type your contact form needs
              </h2>
              <p class="fmstr-cmp-cfg-inputs__sub">
                From short text to file upload to signature, every field ships on the free plan. Drag and drop to
                reorder, or add conditional logic to surface fields based on prior answers.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-inputs__grid">
              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Text inputs</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Name, email, phone, message, URL, address. All validated in-line, all responsive. Email has
                  domain-check, phone has country-code formatting.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M9 13h6M9 17h4" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Choice inputs</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Dropdown, radio, checkbox, rating scale, matrix. Route submissions based on any choice: support to
                  Slack, sales to CRM,
                  <a href="/integrations/asana/#capabilities">project requests to Asana</a>, feedback to Notion.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Rich inputs</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  File upload with size and type limits, date + time picker, e-signature for consent-plus-contact, image
                  upload with preview.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-quality-control" aria-labelledby="fmstr-cmp-cfg-quality-control-heading">
          <div class="fmstr-cmp-cfg-quality-control__container">
            <div class="fmstr-cmp-cfg-quality-control__inner">
              <div class="fmstr-cmp-cfg-quality-control__text">
                <span class="fmstr-cmp-cfg-quality-control__eyebrow">Quality control</span>
                <h2 id="fmstr-cmp-cfg-quality-control-heading" class="fmstr-cmp-cfg-quality-control__heading">
                  Spam protection and validation baked in, not bolted on
                </h2>
                <div class="fmstr-cmp-cfg-quality-control__body">
                  <p>
                    When the AI drafts a form, it picks the right field type for each question. "What's your email?"
                    gets email validation. "How would you rate us?" gets a 1 to 5 rating scale. "Pick the closest match"
                    gets multiple choice. "When can we follow up?" gets a date picker. These are the small calls a form
                    designer normally makes manually for every field.
                  </p>
                  <p>
                    Every draft lands in the Formester editor, never as a frozen output. Change a field type, add
                    validation, make a question conditional, group related fields, or rewrite the labels. The AI handles
                    the obvious 80%; the editor is where the last 20% gets human judgment.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-quality-control__card">
                <span class="fmstr-cmp-cfg-quality-control__pill">What the AI handles automatically</span>
                <h3 class="fmstr-cmp-cfg-quality-control__card-title">Five layers of protection, on by default</h3>
                <ul class="fmstr-cmp-cfg-quality-control__list">
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Email validation</strong> on every email field, before the response gets to your
                      inbox.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Phone formatting</strong> with country codes, no respondent guessing the right
                      format.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Date pickers</strong> for date questions, instead of a free-text field that returns "next
                      Tuesday."</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Required flags</strong> set on the questions a form genuinely needs answered, optional on
                      the rest.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Field grouping</strong> so contact info sits together, scoring questions sit together,
                      open-ended sits at the end.</span
                    >
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-who-uses" aria-labelledby="fmstr-cmp-cfg-who-uses-heading">
          <div class="fmstr-cmp-cfg-who-uses__container">
            <header class="fmstr-cmp-cfg-who-uses__header">
              <h2 id="fmstr-cmp-cfg-who-uses-heading" class="fmstr-cmp-cfg-who-uses__heading">
                Who uses our contact form generator
              </h2>
              <p class="fmstr-cmp-cfg-who-uses__sub">Teams turning prompts into live forms every week</p>
            </header>

            <div class="fmstr-cmp-cfg-who-uses__grid">
              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z" />
                    <path d="M16 8a4 4 0 0 1 0 8" />
                    <path d="M19 5a8 8 0 0 1 0 14" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Small business owners</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for lead capture, event registration, and customer feedback. Build a campaign-specific form in
                  the time it takes to write the brief.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                    <circle cx="9.5" cy="7" r="3.5" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Agencies</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for job applications, onboarding surveys, and 360&deg; feedback forms.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Freelancers</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for quizzes, assignments, and student feedback surveys. Auto-generate assessments aligned to
                  your curriculum in seconds with our AI Quiz Maker.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" href="https://formester.com/ai-quiz-maker/"
                  >Generate Quizzes in Seconds &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="12" cy="18" r="3" />
                    <path d="M8.5 8 11 16M15.5 8 13 16" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Support teams</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for training needs assessments, skill-gap diagnostics, and post-session feedback. Turn a
                  syllabus into a pre-assessment in one prompt.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M9 11a4 4 0 1 0-3-7" />
                    <path d="M5 21v-4a4 4 0 0 1 4-4h2" />
                    <path d="M16 11a4 4 0 1 1 3-7" />
                    <path d="M19 21v-4a4 4 0 0 0-4-4h-2" />
                    <circle cx="12" cy="14" r="1" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Marketing teams</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for customer interviews, product feedback, and churn surveys. See how other founders use AI to
                  analyze customer feedback faster.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" href="https://formester.com/ai-survey-generator/"
                  >Analyze Customer Feedback &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Researchers</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for survey instruments, consent forms, and participant screening. Pair it with our AI Survey
                  Generator for research-grade question design.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" href="https://formester.com/ai-survey-generator/"
                  >Generate Surveys with AI in Seconds &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M8 3v4M16 3v4" />
                    <path d="M8 14h2M8 17h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Event organizers</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for event registration, speaker submissions, and post-event feedback.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Nonprofits</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ideal for volunteer signups, donor intake, and grant applications. Generate compliance-ready forms
                  from a funding-requirement PDF in seconds.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-api-mcp" aria-labelledby="fmstr-cmp-cfg-api-mcp-title">
          <div class="fmstr-cmp-cfg-api-mcp__container">
            <header class="fmstr-cmp-cfg-api-mcp__header">
              <span class="fmstr-cmp-cfg-api-mcp__eyebrow">For developers</span>
              <h2 id="fmstr-cmp-cfg-api-mcp-title" class="fmstr-cmp-cfg-api-mcp__title">
                Your submissions, ready for the CRM you already use
              </h2>
              <p class="fmstr-cmp-cfg-api-mcp__intro">
                Every Formester form ships with a REST API and an MCP server, so submissions don't stop at a CSV. Pipe
                leads into your agent. Stream applications into your hiring copilot. Nobody else on this list ships MCP.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-api-mcp__grid">
              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="12" cy="18" r="2.5" />
                    <path d="M8 7l3 9M16 7l-3 9" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge">MCP server</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">
                  Plug Formester into Claude, ChatGPT, or any MCP-compatible model
                </h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Claude</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">ChatGPT</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Custom agents</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Connect Formester to any MCP-compatible model and let it read your form submissions directly. Ask
                  Claude "which leads from this week's webinar form look highest-fit?", or have a custom agent score job
                  applications against the role brief and flag the top candidates for the recruiter.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                  >Read the MCP docs &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="13" y1="4" x2="11" y2="20" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge fmstr-cmp-cfg-api-mcp__badge--alt">REST API v2</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">Or build directly on the REST API</h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Self-service token</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Webhooks</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Business plan +</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Pull form submissions into your data warehouse, push pre-filled form URLs back from your CRM, or build
                  a custom enrichment pipeline. Self-service token at app.formester.com/api in two clicks. No support
                  ticket, no waiting.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                  >Read the API docs &rarr;</a
                >
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-cfg-privacy-data-ownership"
          aria-labelledby="fmstr-cmp-cfg-privacy-data-ownership-heading"
        >
          <div class="fmstr-cmp-cfg-privacy-data-ownership__container">
            <div class="fmstr-cmp-cfg-privacy-data-ownership__inner">
              <div class="fmstr-cmp-cfg-privacy-data-ownership__text">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__eyebrow">Privacy and data ownership</span>
                <h2
                  id="fmstr-cmp-cfg-privacy-data-ownership-heading"
                  class="fmstr-cmp-cfg-privacy-data-ownership__heading"
                >
                  Your submissions are your data. Not ours, not our vendors\'
                </h2>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__body">
                  <p>
                    When you upload a PDF, paste a prompt, or generate a form, that content is used to generate your
                    form and nothing else. Per Section 4.4 of our DPA, Formester does not use Customer Data for
                    analytics, advertising, marketing, or product training. The Google Gemini integration we use to
                    power AI features inherits the same boundary.
                  </p>
                  <p>
                    Encrypted in transit and at rest, hosted on Heroku and AWS, automated encrypted backups with a
                    90-day retention, and full data deletion on request. We are GDPR, UK GDPR, and CCPA compliant. We
                    are not SOC 2 or ISO 27001 certified yet, and we will tell you so directly rather than dance around
                    it.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-privacy-data-ownership__card">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__pill">What's in the DPA</span>
                <blockquote class="fmstr-cmp-cfg-privacy-data-ownership__quote">
                  "Formester does not use Customer Data for analytics, advertising, marketing, or product training."
                </blockquote>
                <hr class="fmstr-cmp-cfg-privacy-data-ownership__divider" />
                <p class="fmstr-cmp-cfg-privacy-data-ownership__cite">
                  Section 4.4, Formester Data Processing Agreement, effective January 2026.
                </p>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__links">
                  <a href="https://formester.com/dpa/">Read the DPA →</a>
                  <a href="https://formester.com/security/">Security overview →</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <Trustbadges :title="c8_title" :badges="c8_badges" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-more-tools" aria-labelledby="fmstr-cmp-cfg-more-tools-heading">
          <div class="fmstr-cmp-cfg-more-tools__inner">
            <h2 id="fmstr-cmp-cfg-more-tools-heading" class="fmstr-cmp-cfg-more-tools__heading">
              More generators from Formester
            </h2>

            <div class="fmstr-cmp-cfg-more-tools__grid">
              <a class="fmstr-cmp-cfg-more-tools__card" href="https://formester.com/ai-quiz-maker/">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <path
                      d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 0 4 2.5 2.5 0 0 0 2 4v.5A2.5 2.5 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V4.5A2.5 2.5 0 0 0 9.5 2Z"
                    />
                    <path
                      d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1 0 4 2.5 2.5 0 0 1-2 4v.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 14.5 2Z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">AI Form Generator</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">Generate assessments with answer keys in seconds.</p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" href="https://formester.com/ai-survey-generator/">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <line x1="3" y1="20" x2="21" y2="20" />
                    <rect x="5" y="11" width="3.5" height="9" rx="0.5" />
                    <rect x="10.25" y="6" width="3.5" height="14" rx="0.5" />
                    <rect x="15.5" y="13" width="3.5" height="7" rx="0.5" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">AI Quiz Maker</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">Research-grade survey instruments from a brief.</p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" href="https://formester.com/ai-powered-multilingual-forms/">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a13.5 13.5 0 0 1 0 18" />
                    <path d="M12 3a13.5 13.5 0 0 0 0 18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">AI Survey Generator</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">Auto-translate any form into 50+ languages.</p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" href="https://formester.com/features/workflows/">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Workflow Automation</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">Trigger automations on form submission.</p>
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-faq">
          <div class="fmstr-cmp-cfg-faq__container">
            <div class="fmstr-cmp-cfg-faq__header">
              <h2 class="fmstr-cmp-cfg-faq__h2">Frequently asked questions</h2>
            </div>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Is the contact form generator really free?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes. Unlimited forms and unlimited responses on the free plan. No trial that expires, no card required
                at signup, no cap on how many forms you build.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Can I embed the form on WordPress, Webflow, or Framer?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes, on all three. Copy the embed code from the publish menu and paste it into a Custom HTML block
                (WordPress), Embed element (Webflow), or Embed element (Framer). The form loads inline and stays
                responsive.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Where do submissions go by default?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                To the email address associated with your Formester account, unless you route them elsewhere. You can
                add Google Sheets, Slack, or any CRM integration in one click. If you use Pipedrive, the
                <a href="/integrations/pipedrive/#capabilities">native integration can create a person and linked deal</a>
                from eligible submissions.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Can I stop spam without adding reCAPTCHA?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes. Honeypot field, rate limiting, keyword blocklist, and country blocking are all on by default and
                require no configuration. reCAPTCHA v3 is an optional add-on for very high-volume forms.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Can the form auto-respond to the person who submitted?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes. Turn on Autoresponder Email in the notifications tab. The submitter receives a customizable
                confirmation email the moment they submit, and you can attach a PDF of their responses.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Does the form work on mobile?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes. Every form is responsive by default. Fields stack, buttons resize, and the layout stays legible
                from 360px up.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Can I collect payments through the same form?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes. Add a Stripe, PayPal, or Razorpay field for one-time or recurring payments. Payment collection
                ships on the free plan.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Can I export the responses to CSV?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Yes. Export any form's responses to CSV, XLSX, or PDF from the dashboard, or connect Google Sheets for
                real-time sync.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Is my data secure?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Every submission is encrypted in transit (TLS 1.3) and at rest (AES-256). Formester is GDPR, UK GDPR,
                and CCPA compliant. For HIPAA workloads, we sign a BAA on the
                <a href="https://formester.com/enterprise/">Enterprise plan</a>.
              </div>
            </details>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-final-cta">
          <div class="fmstr-cmp-cfg-final-cta__container">
            <span class="fmstr-cmp-cfg-final-cta__eyebrow">Free forever</span>
            <h2 class="fmstr-cmp-cfg-final-cta__h2">Ship your contact form in two minutes</h2>
            <p class="fmstr-cmp-cfg-final-cta__sub">
              Unlimited responses, spam protection, and email routing on the free plan. No credit card. Live on your
              site by the end of this coffee.
            </p>
            <div class="fmstr-cmp-cfg-final-cta__ctas">
              <a class="fmstr-cmp-cfg-final-cta__cta-primary" href="https://app.formester.com/users/sign_up"
                >Start free
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-final-cta__cta-secondary" href="https://formester.com/pricing/">See pricing</a>
            </div>
            <p class="fmstr-cmp-cfg-final-cta__meta">
              Free forever plan &bull; No credit card &bull; Setup in 2 minutes
            </p>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c1_title = []
const c1_logos = []
const c8_title = []
const c8_badges = []

useHead({
  title: 'Free Contact Form Generator, Build in 2 Minutes | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/contact-form-generator/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-07-15T09:47:57.031Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Free contact form generator with unlimited forms and responses, spam protection, and email routing. No credit card. Ships to any site in two minutes.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Free Contact Form Generator, Build in 2 Minutes | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/contact-form-generator/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Free Contact Form Generator, Build in 2 Minutes | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Free contact form generator with unlimited forms and responses, spam protection, and email routing. No credit card. Ships to any site in two minutes.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/contact-form-generator/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Free Contact Form Generator, Build in 2 Minutes | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Free contact form generator with unlimited forms and responses, spam protection, and email routing. No credit card. Ships to any site in two minutes.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'contact form generator',
        'free contact form generator',
        'online contact form maker',
        'contact us form builder',
        'contact form for website',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: {
          url: 'https://formester.com/logo.png',
          '@type': 'ImageObject',
        },
        name: 'Formester',
        '@type': 'Organization',
      },
      {
        '@id': 'https://formester.com/contact-form-generator/#webpage',
        url: 'https://formester.com/contact-form-generator/',
        name: 'Free Contact Form Generator, Build in 2 Minutes',
        '@type': 'WebPage',
        headline: 'Free Contact Form Generator, Build in 2 Minutes',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/contact-form-generator/#breadcrumb',
        },
        inLanguage: 'en-US',
        description:
          'Free contact form generator with unlimited forms and responses, spam protection, and email routing. No credit card. Ships to any site in two minutes.',
        dateModified: '2026-07-13',
        datePublished: '2026-07-13',
      },
      {
        '@id': 'https://formester.com/contact-form-generator/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/contact-form-generator/',
            name: 'Contact Form Generator',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/contact-form-generator/#faq',
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'Is the contact form generator really free?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Unlimited forms and unlimited responses on the free plan. No trial that expires, no card required at signup, no cap on how many forms you build.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I embed the form on WordPress, Webflow, or Framer?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes, on all three. Copy the embed code from the publish menu and paste it into a Custom HTML block (WordPress), Embed element (Webflow), or Embed element (Framer).',
              '@type': 'Answer',
            },
          },
          {
            name: 'Where do submissions go by default?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'To the email address associated with your Formester account, unless you route them elsewhere. You can add Google Sheets, Slack, or any CRM integration in one click. If you use Pipedrive, the native integration can create a person and linked deal from eligible submissions.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I stop spam without adding reCAPTCHA?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Honeypot field, rate limiting, keyword blocklist, and country blocking are all on by default and require no configuration.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can the form auto-respond to the person who submitted?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Turn on Autoresponder Email in the notifications tab.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/#software',
        url: 'https://formester.com/',
        name: 'Formester',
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
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description: 'Reliable online form builder with unlimited forms and responses on the free plan.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
          worstRating: '1',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
.fmstr-cmp-cfg-hero a {
  text-decoration: none !important;
}
.fmstr-cmp-cfg-hero {
  --c-bg: #ffffff;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-100: #ede4ff;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-success: #12b76a;
  --c-border: #eaecf0;
  --c-shadow-lg: 0 20px 50px -12px rgba(16, 24, 40, 0.18), 0 8px 20px -8px rgba(16, 24, 40, 0.08);
  background: radial-gradient(ellipse at top, var(--c-tint) 0%, #ffffff 60%);
  padding: 88px 24px 64px;
  font-family: inherit;
  overflow: hidden;
  color: var(--c-fg-1);
  position: relative;
}
.fmstr-cmp-cfg-hero *,
.fmstr-cmp-cfg-hero *::before,
.fmstr-cmp-cfg-hero *::after {
  box-sizing: border-box;
}
.fmstr-cmp-cfg-hero__container {
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
}
.fmstr-cmp-cfg-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid var(--c-edge);
  color: var(--c-violet-700);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 24px;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.05);
}
.fmstr-cmp-cfg-hero__badge::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c-success);
  box-shadow: 0 0 0 3px rgba(18, 183, 106, 0.18);
}
.fmstr-cmp-cfg-hero__h1 {
  margin: 0 0 20px;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.07;
  letter-spacing: -0.03em;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-cfg-hero__h1-accent {
  color: var(--c-violet-600);
}
.fmstr-cmp-cfg-hero__sub {
  margin: 0 auto 34px;
  max-width: 680px;
  font-size: clamp(16px, 1.8vw, 19px);
  line-height: 1.6;
  color: var(--c-fg-2);
}
.fmstr-cmp-cfg-hero__ctas {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 26px;
  justify-content: center;
}
.fmstr-cmp-cfg-hero__cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 26px;
  border-radius: 10px;
  background: var(--c-violet-500) !important;
  color: #fff !important;
  font-weight: 600;
  font-size: 15.5px;
  border: 1px solid var(--c-violet-500);
  box-shadow: 0 6px 16px rgba(127, 86, 217, 0.25);
}
.fmstr-cmp-cfg-hero__cta-primary:hover {
  background: var(--c-violet-600) !important;
}
.fmstr-cmp-cfg-hero__cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 22px;
  border-radius: 10px;
  background: #fff !important;
  color: var(--c-fg-1) !important;
  font-weight: 600;
  font-size: 15.5px;
  border: 1px solid var(--c-border);
}
.fmstr-cmp-cfg-hero__cta-secondary:hover {
  border-color: var(--c-violet-500);
  color: var(--c-violet-600) !important;
}
.fmstr-cmp-cfg-hero__footer {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
  font-size: 13px;
  color: var(--c-fg-3);
  justify-content: center;
}
.fmstr-cmp-cfg-hero__footer-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.fmstr-cmp-cfg-hero__check {
  color: var(--c-success);
  flex-shrink: 0;
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-hero {
    padding: 72px 16px 56px;
  }
  .fmstr-cmp-cfg-hero__footer {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
}

.fmstr-cmp-cfg-3ways a {
  text-decoration: none !important;
}
.fmstr-cmp-cfg-3ways {
  --c-card: #ffffff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-border: #eaecf0;
  --c-shadow: 0 1px 3px rgba(16, 24, 40, 0.05);
  background: transparent;
  padding: 56px 24px;
  font-family: inherit;
  color: var(--c-fg-1);
  text-align: left !important;
  overflow-x: hidden;
}
.fmstr-cmp-cfg-3ways *,
.fmstr-cmp-cfg-3ways *::before,
.fmstr-cmp-cfg-3ways *::after {
  box-sizing: border-box;
}
.fmstr-cmp-cfg-3ways__container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  min-width: 0;
}
.fmstr-cmp-cfg-3ways__header {
  margin: 0 auto 40px;
  max-width: 760px;
  text-align: center;
}
.fmstr-cmp-cfg-3ways__eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-violet-600);
  background: #f4ebff;
  display: inline-block;
  padding: 4px 12px;
  border-radius: 9999px;
  margin: 0 0 16px;
}
.fmstr-cmp-cfg-3ways__h2 {
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 14px;
  color: var(--c-fg-1);
}
.fmstr-cmp-cfg-3ways__sub {
  color: var(--c-fg-2);
  font-size: 17px;
  line-height: 1.6;
  margin: 0;
}
.fmstr-cmp-cfg-3ways__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  min-width: 0;
}
.fmstr-cmp-cfg-3ways__card {
  min-width: 0;
  background: var(--c-card);
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--c-shadow);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}
.fmstr-cmp-cfg-3ways__card:hover {
  border-color: #9777e0;
  box-shadow: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
}
.fmstr-cmp-cfg-3ways__icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--c-tint);
  border: 1px solid var(--c-edge);
  display: grid;
  place-items: center;
  color: var(--c-violet-600);
}
.fmstr-cmp-cfg-3ways__icon svg {
  width: 22px;
  height: 22px;
}
.fmstr-cmp-cfg-3ways__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
  color: var(--c-fg-1);
}
.fmstr-cmp-cfg-3ways__body {
  color: var(--c-fg-2);
  font-size: 15px;
  line-height: 1.55;
  margin: 0;
}
.fmstr-cmp-cfg-3ways__example {
  background: var(--c-tint);
  border-left: 3px solid var(--c-violet-500);
  padding: 10px 14px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--c-fg-1);
  font-style: italic;
}
@media (max-width: 760px) {
  .fmstr-cmp-cfg-3ways {
    padding: 48px 16px;
  }
  .fmstr-cmp-cfg-3ways__grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .fmstr-cmp-cfg-3ways__h2 {
    font-size: 24px;
  }
}

.fmstr-cmp-cfg-inputs {
  --fmstr-cmp-cfg-inputs-bg-card: #ffffff;
  --fmstr-cmp-cfg-inputs-bg-violet-25: #f7f3ff;
  --fmstr-cmp-cfg-inputs-fg-1: #101828;
  --fmstr-cmp-cfg-inputs-fg-2: #475467;
  --fmstr-cmp-cfg-inputs-fg-3: #697586;
  --fmstr-cmp-cfg-inputs-violet-600: #6941c6;
  --fmstr-cmp-cfg-inputs-border-light: #eaecf0;
  --fmstr-cmp-cfg-inputs-border-violet: #9777e0;
  --fmstr-cmp-cfg-inputs-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-cfg-inputs-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  --fmstr-cmp-cfg-inputs-fs-xs: 12px;
  --fmstr-cmp-cfg-inputs-fs-sm: 14px;
  --fmstr-cmp-cfg-inputs-fs-md: 16px;
  --fmstr-cmp-cfg-inputs-fs-lg: 18px;
  --fmstr-cmp-cfg-inputs-fs-2xl: 24px;
  --fmstr-cmp-cfg-inputs-fs-3xl: 36px;
  --fmstr-cmp-cfg-inputs-fw-semibold: 600;
  --fmstr-cmp-cfg-inputs-fw-bold: 700;
  --fmstr-cmp-cfg-inputs-lh-md: 24px;
  --fmstr-cmp-cfg-inputs-lh-lg: 28px;
  --fmstr-cmp-cfg-inputs-lh-2xl: 32px;
  --fmstr-cmp-cfg-inputs-space-1: 4px;
  --fmstr-cmp-cfg-inputs-space-2: 8px;
  --fmstr-cmp-cfg-inputs-space-3: 12px;
  --fmstr-cmp-cfg-inputs-space-4: 16px;
  --fmstr-cmp-cfg-inputs-space-5: 20px;
  --fmstr-cmp-cfg-inputs-space-6: 24px;
  --fmstr-cmp-cfg-inputs-space-7: 28px;
  --fmstr-cmp-cfg-inputs-space-8: 32px;
  --fmstr-cmp-cfg-inputs-space-10: 40px;
  --fmstr-cmp-cfg-inputs-space-12: 48px;
  --fmstr-cmp-cfg-inputs-space-16: 64px;
  --fmstr-cmp-cfg-inputs-r-md: 8px;
  --fmstr-cmp-cfg-inputs-r-lg: 12px;
  --fmstr-cmp-cfg-inputs-r-2xl: 16px;

  padding: var(--fmstr-cmp-cfg-inputs-space-16) var(--fmstr-cmp-cfg-inputs-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  color: var(--fmstr-cmp-cfg-inputs-fg-1);
}

.fmstr-cmp-cfg-inputs *,
.fmstr-cmp-cfg-inputs *::before,
.fmstr-cmp-cfg-inputs *::after {
  box-sizing: border-box;
}

.fmstr-cmp-cfg-inputs__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-cfg-inputs__header {
  max-width: 760px;
  margin: 0 auto var(--fmstr-cmp-cfg-inputs-space-10);
  text-align: center;
}

.fmstr-cmp-cfg-inputs__heading {
  font-size: var(--fmstr-cmp-cfg-inputs-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-cfg-inputs-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-cfg-inputs-fg-1);
  margin: 0 0 var(--fmstr-cmp-cfg-inputs-space-3);
}

.fmstr-cmp-cfg-inputs__sub {
  font-size: var(--fmstr-cmp-cfg-inputs-fs-md);
  line-height: var(--fmstr-cmp-cfg-inputs-lh-md);
  color: var(--fmstr-cmp-cfg-inputs-fg-3);
  margin: 0;
}

.fmstr-cmp-cfg-inputs__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  gap: var(--fmstr-cmp-cfg-inputs-space-5);
}

.fmstr-cmp-cfg-inputs__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-cfg-inputs-space-4);
  padding: var(--fmstr-cmp-cfg-inputs-space-8);
  background: var(--fmstr-cmp-cfg-inputs-bg-card);
  border: 1px solid var(--fmstr-cmp-cfg-inputs-border-light);
  border-radius: var(--fmstr-cmp-cfg-inputs-r-2xl);
  box-shadow: var(--fmstr-cmp-cfg-inputs-shadow-xs);
  transition:
    border-color 200ms ease,
    box-shadow 200ms ease,
    transform 200ms ease;
}
.fmstr-cmp-cfg-inputs__card:hover {
  border-color: var(--fmstr-cmp-cfg-inputs-border-violet);
  box-shadow: var(--fmstr-cmp-cfg-inputs-shadow-md);
  transform: translateY(-2px);
}

.fmstr-cmp-cfg-inputs__icon {
  width: 52px;
  height: 52px;
  border-radius: var(--fmstr-cmp-cfg-inputs-r-lg);
  background: var(--fmstr-cmp-cfg-inputs-bg-violet-25);
  color: var(--fmstr-cmp-cfg-inputs-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-bottom: var(--fmstr-cmp-cfg-inputs-space-2);
}

.fmstr-cmp-cfg-inputs__title {
  margin: 0;
  font-size: var(--fmstr-cmp-cfg-inputs-fs-lg);
  line-height: var(--fmstr-cmp-cfg-inputs-lh-lg);
  font-weight: var(--fmstr-cmp-cfg-inputs-fw-bold);
  color: var(--fmstr-cmp-cfg-inputs-fg-1);
}

.fmstr-cmp-cfg-inputs__body {
  margin: 0;
  font-size: var(--fmstr-cmp-cfg-inputs-fs-md);
  line-height: var(--fmstr-cmp-cfg-inputs-lh-md);
  color: var(--fmstr-cmp-cfg-inputs-fg-2);
}

.fmstr-cmp-cfg-inputs__body a {
  color: var(--fmstr-cmp-cfg-inputs-violet-600);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media (max-width: 1024px) {
  .fmstr-cmp-cfg-inputs__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-inputs {
    padding: var(--fmstr-cmp-cfg-inputs-space-12) var(--fmstr-cmp-cfg-inputs-space-4);
  }
  .fmstr-cmp-cfg-inputs__heading {
    font-size: var(--fmstr-cmp-cfg-inputs-fs-2xl);
    line-height: var(--fmstr-cmp-cfg-inputs-lh-2xl);
  }
  .fmstr-cmp-cfg-inputs__grid {
    grid-template-columns: 1fr;
  }
  .fmstr-cmp-cfg-inputs__card {
    padding: var(--fmstr-cmp-cfg-inputs-space-6);
  }
}

.fmstr-cmp-cfg-quality-control {
  --fmstr-cmp-cfg-quality-control-bg-section: #0f0921;
  --fmstr-cmp-cfg-quality-control-bg-glow: radial-gradient(
    ellipse 900px 600px at 95% 0%,
    rgba(127, 86, 217, 0.45) 0%,
    rgba(100, 52, 208, 0.15) 30%,
    transparent 65%
  );
  --fmstr-cmp-cfg-quality-control-bg-card: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-cfg-quality-control-bg-card-glow: radial-gradient(
    ellipse 500px 400px at 90% 5%,
    rgba(127, 86, 217, 0.3) 0%,
    transparent 60%
  );
  --fmstr-cmp-cfg-quality-control-bg-pill: rgba(255, 255, 255, 0.08);
  --fmstr-cmp-cfg-quality-control-bg-row: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-cfg-quality-control-fg-eyebrow: #bda6ff;
  --fmstr-cmp-cfg-quality-control-fg-row: rgba(255, 255, 255, 0.85);
  --fmstr-cmp-cfg-quality-control-fg-row-tag: #bda6ff;
  --fmstr-cmp-cfg-quality-control-fg-link: #d9c7ff;
  --fmstr-cmp-cfg-quality-control-fg-link-hover: #ffffff;
  --fmstr-cmp-cfg-quality-control-fs-xs: 12px;
  --fmstr-cmp-cfg-quality-control-fs-sm: 14px;
  --fmstr-cmp-cfg-quality-control-fs-md: 16px;
  --fmstr-cmp-cfg-quality-control-fs-lg: 18px;
  --fmstr-cmp-cfg-quality-control-fs-2xl: 24px;
  --fmstr-cmp-cfg-quality-control-fs-3xl: 32px;
  --fmstr-cmp-cfg-quality-control-fw-semibold: 600;
  --fmstr-cmp-cfg-quality-control-fw-bold: 700;
  --fmstr-cmp-cfg-quality-control-lh-md: 24px;
  --fmstr-cmp-cfg-quality-control-lh-lg: 28px;
  --fmstr-cmp-cfg-quality-control-lh-2xl: 32px;
  --fmstr-cmp-cfg-quality-control-space-1: 4px;
  --fmstr-cmp-cfg-quality-control-space-2: 8px;
  --fmstr-cmp-cfg-quality-control-space-3: 12px;
  --fmstr-cmp-cfg-quality-control-space-4: 16px;
  --fmstr-cmp-cfg-quality-control-space-5: 20px;
  --fmstr-cmp-cfg-quality-control-space-6: 24px;
  --fmstr-cmp-cfg-quality-control-space-7: 28px;
  --fmstr-cmp-cfg-quality-control-space-8: 32px;
  --fmstr-cmp-cfg-quality-control-space-12: 48px;
  --fmstr-cmp-cfg-quality-control-r-md: 8px;
  --fmstr-cmp-cfg-quality-control-r-2xl: 16px;
  --fmstr-cmp-cfg-quality-control-r-full: 9999px;

  background: transparent;
  padding: var(--fmstr-cmp-cfg-quality-control-space-12) var(--fmstr-cmp-cfg-quality-control-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-cfg-quality-control *,
.fmstr-cmp-cfg-quality-control *::before,
.fmstr-cmp-cfg-quality-control *::after {
  box-sizing: border-box;
}

.fmstr-cmp-cfg-quality-control__container {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  background-color: var(--fmstr-cmp-cfg-quality-control-bg-section);
  background-image: var(--fmstr-cmp-cfg-quality-control-bg-glow);
  border-radius: 28px;
  padding: var(--fmstr-cmp-cfg-quality-control-space-12);
  overflow: hidden;
}

.fmstr-cmp-cfg-quality-control__inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: var(--fmstr-cmp-cfg-quality-control-space-12);
  align-items: center;
}

.fmstr-cmp-cfg-quality-control__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-cfg-quality-control-space-2) var(--fmstr-cmp-cfg-quality-control-space-4);
  background: var(--fmstr-cmp-cfg-quality-control-bg-pill);
  color: var(--fmstr-cmp-cfg-quality-control-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-cfg-quality-control-r-full);
  font-size: var(--fmstr-cmp-cfg-quality-control-fs-xs);
  font-weight: var(--fmstr-cmp-cfg-quality-control-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-cfg-quality-control-space-5);
}

.fmstr-cmp-cfg-quality-control__heading {
  font-size: var(--fmstr-cmp-cfg-quality-control-fs-3xl);
  line-height: 40px;
  font-weight: var(--fmstr-cmp-cfg-quality-control-fw-bold);
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-cfg-quality-control-space-6);
}

.fmstr-cmp-cfg-quality-control__body p {
  font-size: var(--fmstr-cmp-cfg-quality-control-fs-md);
  line-height: var(--fmstr-cmp-cfg-quality-control-lh-md);
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 var(--fmstr-cmp-cfg-quality-control-space-4);
}
.fmstr-cmp-cfg-quality-control__body p:last-child {
  margin-bottom: 0;
}

.fmstr-cmp-cfg-quality-control__card {
  background-color: var(--fmstr-cmp-cfg-quality-control-bg-card);
  background-image: var(--fmstr-cmp-cfg-quality-control-bg-card-glow);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--fmstr-cmp-cfg-quality-control-r-2xl);
  padding: var(--fmstr-cmp-cfg-quality-control-space-7);
  backdrop-filter: blur(8px);
}

.fmstr-cmp-cfg-quality-control__pill {
  display: inline-block;
  padding: var(--fmstr-cmp-cfg-quality-control-space-2) var(--fmstr-cmp-cfg-quality-control-space-4);
  background: var(--fmstr-cmp-cfg-quality-control-bg-pill);
  color: var(--fmstr-cmp-cfg-quality-control-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-cfg-quality-control-r-full);
  font-size: var(--fmstr-cmp-cfg-quality-control-fs-xs);
  font-weight: var(--fmstr-cmp-cfg-quality-control-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-cfg-quality-control-space-5);
}

.fmstr-cmp-cfg-quality-control__card-title {
  font-size: var(--fmstr-cmp-cfg-quality-control-fs-lg);
  line-height: var(--fmstr-cmp-cfg-quality-control-lh-lg);
  font-weight: var(--fmstr-cmp-cfg-quality-control-fw-bold);
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-cfg-quality-control-space-5);
}

.fmstr-cmp-cfg-quality-control__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-cfg-quality-control-space-2);
}

.fmstr-cmp-cfg-quality-control__item {
  display: flex;
  align-items: flex-start;
  gap: var(--fmstr-cmp-cfg-quality-control-space-3);
  padding: var(--fmstr-cmp-cfg-quality-control-space-3) var(--fmstr-cmp-cfg-quality-control-space-4);
  background: var(--fmstr-cmp-cfg-quality-control-bg-row);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--fmstr-cmp-cfg-quality-control-r-md);
}

.fmstr-cmp-cfg-quality-control__check {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--fmstr-cmp-cfg-quality-control-fg-row-tag);
  margin-top: 2px;
}

.fmstr-cmp-cfg-quality-control__item-text {
  font-size: var(--fmstr-cmp-cfg-quality-control-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-cfg-quality-control-fg-row);
}
.fmstr-cmp-cfg-quality-control__item-text strong {
  color: #ffffff;
  font-weight: var(--fmstr-cmp-cfg-quality-control-fw-bold);
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-quality-control {
    padding: var(--fmstr-cmp-cfg-quality-control-space-8) var(--fmstr-cmp-cfg-quality-control-space-4);
  }
  .fmstr-cmp-cfg-quality-control__container {
    padding: var(--fmstr-cmp-cfg-quality-control-space-7);
    border-radius: 20px;
  }
  .fmstr-cmp-cfg-quality-control__inner {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-cfg-quality-control-space-8);
  }
  .fmstr-cmp-cfg-quality-control__heading {
    font-size: var(--fmstr-cmp-cfg-quality-control-fs-2xl);
    line-height: var(--fmstr-cmp-cfg-quality-control-lh-2xl);
  }
  .fmstr-cmp-cfg-quality-control__card {
    padding: var(--fmstr-cmp-cfg-quality-control-space-6);
  }
}

.fmstr-cmp-cfg-who-uses {
  --fmstr-cmp-cfg-who-uses-bg-card: #ffffff;
  --fmstr-cmp-cfg-who-uses-bg-violet-25: #f7f3ff;
  --fmstr-cmp-cfg-who-uses-fg-1: #101828;
  --fmstr-cmp-cfg-who-uses-fg-2: #475467;
  --fmstr-cmp-cfg-who-uses-fg-3: #697586;
  --fmstr-cmp-cfg-who-uses-violet-600: #6941c6;
  --fmstr-cmp-cfg-who-uses-violet-700: #53389e;
  --fmstr-cmp-cfg-who-uses-border-light: #eaecf0;
  --fmstr-cmp-cfg-who-uses-border-violet: #9777e0;
  --fmstr-cmp-cfg-who-uses-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-cfg-who-uses-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  --fmstr-cmp-cfg-who-uses-fs-xs: 12px;
  --fmstr-cmp-cfg-who-uses-fs-sm: 14px;
  --fmstr-cmp-cfg-who-uses-fs-md: 16px;
  --fmstr-cmp-cfg-who-uses-fs-lg: 18px;
  --fmstr-cmp-cfg-who-uses-fs-2xl: 24px;
  --fmstr-cmp-cfg-who-uses-fs-3xl: 36px;
  --fmstr-cmp-cfg-who-uses-fw-semibold: 600;
  --fmstr-cmp-cfg-who-uses-fw-bold: 700;
  --fmstr-cmp-cfg-who-uses-lh-md: 24px;
  --fmstr-cmp-cfg-who-uses-lh-lg: 28px;
  --fmstr-cmp-cfg-who-uses-lh-2xl: 32px;
  --fmstr-cmp-cfg-who-uses-space-1: 4px;
  --fmstr-cmp-cfg-who-uses-space-2: 8px;
  --fmstr-cmp-cfg-who-uses-space-3: 12px;
  --fmstr-cmp-cfg-who-uses-space-4: 16px;
  --fmstr-cmp-cfg-who-uses-space-5: 20px;
  --fmstr-cmp-cfg-who-uses-space-6: 24px;
  --fmstr-cmp-cfg-who-uses-space-7: 28px;
  --fmstr-cmp-cfg-who-uses-space-8: 32px;
  --fmstr-cmp-cfg-who-uses-space-10: 40px;
  --fmstr-cmp-cfg-who-uses-space-12: 48px;
  --fmstr-cmp-cfg-who-uses-space-16: 64px;
  --fmstr-cmp-cfg-who-uses-r-md: 8px;
  --fmstr-cmp-cfg-who-uses-r-lg: 12px;
  --fmstr-cmp-cfg-who-uses-r-2xl: 16px;

  padding: var(--fmstr-cmp-cfg-who-uses-space-16) var(--fmstr-cmp-cfg-who-uses-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  color: var(--fmstr-cmp-cfg-who-uses-fg-1);
}

.fmstr-cmp-cfg-who-uses *,
.fmstr-cmp-cfg-who-uses *::before,
.fmstr-cmp-cfg-who-uses *::after {
  box-sizing: border-box;
}

.fmstr-cmp-cfg-who-uses__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-cfg-who-uses__header {
  max-width: 760px;
  margin: 0 auto var(--fmstr-cmp-cfg-who-uses-space-10);
  text-align: center;
}

.fmstr-cmp-cfg-who-uses__heading {
  font-size: var(--fmstr-cmp-cfg-who-uses-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-cfg-who-uses-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-cfg-who-uses-fg-1);
  margin: 0 0 var(--fmstr-cmp-cfg-who-uses-space-3);
}

.fmstr-cmp-cfg-who-uses__sub {
  font-size: var(--fmstr-cmp-cfg-who-uses-fs-md);
  line-height: var(--fmstr-cmp-cfg-who-uses-lh-md);
  color: var(--fmstr-cmp-cfg-who-uses-fg-3);
  margin: 0;
}

.fmstr-cmp-cfg-who-uses__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  gap: var(--fmstr-cmp-cfg-who-uses-space-5);
}

.fmstr-cmp-cfg-who-uses__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-cfg-who-uses-space-4);
  padding: var(--fmstr-cmp-cfg-who-uses-space-7);
  background: var(--fmstr-cmp-cfg-who-uses-bg-card);
  border: 1px solid var(--fmstr-cmp-cfg-who-uses-border-light);
  border-radius: var(--fmstr-cmp-cfg-who-uses-r-2xl);
  box-shadow: var(--fmstr-cmp-cfg-who-uses-shadow-xs);
  transition:
    border-color 200ms ease,
    box-shadow 200ms ease,
    transform 200ms ease;
}
.fmstr-cmp-cfg-who-uses__card:hover {
  border-color: var(--fmstr-cmp-cfg-who-uses-border-violet);
  box-shadow: var(--fmstr-cmp-cfg-who-uses-shadow-md);
  transform: translateY(-2px);
}

.fmstr-cmp-cfg-who-uses__icon {
  width: 44px;
  height: 44px;
  border-radius: var(--fmstr-cmp-cfg-who-uses-r-md);
  background: var(--fmstr-cmp-cfg-who-uses-bg-violet-25);
  color: var(--fmstr-cmp-cfg-who-uses-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fmstr-cmp-cfg-who-uses__title {
  margin: 0;
  font-size: var(--fmstr-cmp-cfg-who-uses-fs-lg);
  line-height: var(--fmstr-cmp-cfg-who-uses-lh-lg);
  font-weight: var(--fmstr-cmp-cfg-who-uses-fw-bold);
  color: var(--fmstr-cmp-cfg-who-uses-fg-1);
}

.fmstr-cmp-cfg-who-uses__body {
  margin: 0;
  font-size: var(--fmstr-cmp-cfg-who-uses-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-cfg-who-uses-fg-2);
}

.fmstr-cmp-cfg-who-uses__divider {
  margin-top: auto;
  border: none;
  border-top: 1px solid var(--fmstr-cmp-cfg-who-uses-border-light);
}

.fmstr-cmp-cfg-who-uses__cta {
  color: var(--fmstr-cmp-cfg-who-uses-violet-600);
  font-size: var(--fmstr-cmp-cfg-who-uses-fs-sm);
  font-weight: var(--fmstr-cmp-cfg-who-uses-fw-bold);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: var(--fmstr-cmp-cfg-who-uses-space-1);
  transition: color 150ms ease;
}
.fmstr-cmp-cfg-who-uses__cta:hover {
  color: var(--fmstr-cmp-cfg-who-uses-violet-700);
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .fmstr-cmp-cfg-who-uses__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-who-uses {
    padding: var(--fmstr-cmp-cfg-who-uses-space-12) var(--fmstr-cmp-cfg-who-uses-space-4);
  }
  .fmstr-cmp-cfg-who-uses__heading {
    font-size: var(--fmstr-cmp-cfg-who-uses-fs-2xl);
    line-height: var(--fmstr-cmp-cfg-who-uses-lh-2xl);
  }
  .fmstr-cmp-cfg-who-uses__grid {
    grid-template-columns: 1fr;
  }
  .fmstr-cmp-cfg-who-uses__card {
    padding: var(--fmstr-cmp-cfg-who-uses-space-6);
  }
}

.fmstr-cmp-cfg-api-mcp {
  --fmstr-cmp-cfg-api-mcp-bg-card: #ffffff;
  --fmstr-cmp-cfg-api-mcp-bg-tint: #f7f3ff;
  --fmstr-cmp-cfg-api-mcp-bg-pill: #f4ebff;
  --fmstr-cmp-cfg-api-mcp-bg-chip: #f2f4f7;
  --fmstr-cmp-cfg-api-mcp-fg-1: #101828;
  --fmstr-cmp-cfg-api-mcp-fg-2: #475467;
  --fmstr-cmp-cfg-api-mcp-fg-strong: #344054;
  --fmstr-cmp-cfg-api-mcp-violet-500: #7f56d9;
  --fmstr-cmp-cfg-api-mcp-violet-600: #6941c6;
  --fmstr-cmp-cfg-api-mcp-violet-300: #9777e0;
  --fmstr-cmp-cfg-api-mcp-border: #eaecf0;
  --fmstr-cmp-cfg-api-mcp-fs-xs: 12px;
  --fmstr-cmp-cfg-api-mcp-fs-sm: 14px;
  --fmstr-cmp-cfg-api-mcp-fs-md: 16px;
  --fmstr-cmp-cfg-api-mcp-fs-lg: 18px;
  --fmstr-cmp-cfg-api-mcp-fs-xl: 20px;
  --fmstr-cmp-cfg-api-mcp-fs-2xl: 24px;
  --fmstr-cmp-cfg-api-mcp-fs-3xl: 36px;
  --fmstr-cmp-cfg-api-mcp-lh-md: 24px;
  --fmstr-cmp-cfg-api-mcp-lh-lg: 28px;
  --fmstr-cmp-cfg-api-mcp-lh-xl: 30px;
  --fmstr-cmp-cfg-api-mcp-fw-semibold: 600;
  --fmstr-cmp-cfg-api-mcp-fw-bold: 700;
  --fmstr-cmp-cfg-api-mcp-space-2: 8px;
  --fmstr-cmp-cfg-api-mcp-space-3: 12px;
  --fmstr-cmp-cfg-api-mcp-space-4: 16px;
  --fmstr-cmp-cfg-api-mcp-space-5: 20px;
  --fmstr-cmp-cfg-api-mcp-space-6: 24px;
  --fmstr-cmp-cfg-api-mcp-space-7: 28px;
  --fmstr-cmp-cfg-api-mcp-space-8: 32px;
  --fmstr-cmp-cfg-api-mcp-space-10: 40px;
  --fmstr-cmp-cfg-api-mcp-space-12: 48px;
  --fmstr-cmp-cfg-api-mcp-space-16: 64px;
  --fmstr-cmp-cfg-api-mcp-r-md: 6px;
  --fmstr-cmp-cfg-api-mcp-r-lg: 12px;
  --fmstr-cmp-cfg-api-mcp-r-2xl: 16px;
  --fmstr-cmp-cfg-api-mcp-r-full: 9999px;
  --fmstr-cmp-cfg-api-mcp-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);

  padding: var(--fmstr-cmp-cfg-api-mcp-space-16) var(--fmstr-cmp-cfg-api-mcp-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-cfg-api-mcp *,
.fmstr-cmp-cfg-api-mcp *::before,
.fmstr-cmp-cfg-api-mcp *::after {
  box-sizing: border-box;
}

.fmstr-cmp-cfg-api-mcp__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-cfg-api-mcp__header {
  margin: 0 auto var(--fmstr-cmp-cfg-api-mcp-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-cfg-api-mcp__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-cfg-api-mcp-space-2) var(--fmstr-cmp-cfg-api-mcp-space-4);
  background: var(--fmstr-cmp-cfg-api-mcp-bg-pill);
  color: var(--fmstr-cmp-cfg-api-mcp-violet-600);
  border-radius: var(--fmstr-cmp-cfg-api-mcp-r-full);
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-xs);
  font-weight: var(--fmstr-cmp-cfg-api-mcp-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-cfg-api-mcp-space-4);
}

.fmstr-cmp-cfg-api-mcp__title {
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-cfg-api-mcp-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-cfg-api-mcp-fg-1);
  margin: 0 0 var(--fmstr-cmp-cfg-api-mcp-space-3);
}

.fmstr-cmp-cfg-api-mcp__intro {
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-lg);
  line-height: var(--fmstr-cmp-cfg-api-mcp-lh-lg);
  color: var(--fmstr-cmp-cfg-api-mcp-fg-2);
  margin: 0;
}

.fmstr-cmp-cfg-api-mcp__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--fmstr-cmp-cfg-api-mcp-space-5);
  align-items: stretch;
}

.fmstr-cmp-cfg-api-mcp__card {
  background: var(--fmstr-cmp-cfg-api-mcp-bg-card);
  border: 1px solid var(--fmstr-cmp-cfg-api-mcp-border);
  border-radius: var(--fmstr-cmp-cfg-api-mcp-r-2xl);
  padding: var(--fmstr-cmp-cfg-api-mcp-space-8);
  display: flex;
  flex-direction: column;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}
.fmstr-cmp-cfg-api-mcp__card:hover {
  border-color: var(--fmstr-cmp-cfg-api-mcp-violet-300);
  box-shadow: var(--fmstr-cmp-cfg-api-mcp-shadow-md);
}

.fmstr-cmp-cfg-api-mcp__icon {
  width: 52px;
  height: 52px;
  border-radius: var(--fmstr-cmp-cfg-api-mcp-r-lg);
  background: var(--fmstr-cmp-cfg-api-mcp-bg-tint);
  color: var(--fmstr-cmp-cfg-api-mcp-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--fmstr-cmp-cfg-api-mcp-space-5);
  flex-shrink: 0;
}

.fmstr-cmp-cfg-api-mcp__badge {
  display: inline-block;
  padding: 4px 10px;
  background: var(--fmstr-cmp-cfg-api-mcp-violet-500);
  color: #ffffff;
  border-radius: var(--fmstr-cmp-cfg-api-mcp-r-md);
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-xs);
  font-weight: var(--fmstr-cmp-cfg-api-mcp-fw-bold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-cfg-api-mcp-space-3);
  align-self: flex-start;
}
.fmstr-cmp-cfg-api-mcp__badge--alt {
  background: var(--fmstr-cmp-cfg-api-mcp-bg-tint);
  color: var(--fmstr-cmp-cfg-api-mcp-violet-600);
}

.fmstr-cmp-cfg-api-mcp__card-title {
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-xl);
  line-height: var(--fmstr-cmp-cfg-api-mcp-lh-xl);
  font-weight: var(--fmstr-cmp-cfg-api-mcp-fw-semibold);
  letter-spacing: -0.01em;
  color: var(--fmstr-cmp-cfg-api-mcp-fg-1);
  margin: 0 0 var(--fmstr-cmp-cfg-api-mcp-space-4);
}

.fmstr-cmp-cfg-api-mcp__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--fmstr-cmp-cfg-api-mcp-space-2);
  margin-bottom: var(--fmstr-cmp-cfg-api-mcp-space-4);
}

.fmstr-cmp-cfg-api-mcp__chip {
  display: inline-block;
  padding: 4px 10px;
  background: var(--fmstr-cmp-cfg-api-mcp-bg-chip);
  color: var(--fmstr-cmp-cfg-api-mcp-fg-strong);
  border-radius: var(--fmstr-cmp-cfg-api-mcp-r-md);
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-sm);
  font-weight: var(--fmstr-cmp-cfg-api-mcp-fw-semibold);
  line-height: 20px;
}

.fmstr-cmp-cfg-api-mcp__body {
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-md);
  line-height: var(--fmstr-cmp-cfg-api-mcp-lh-md);
  color: var(--fmstr-cmp-cfg-api-mcp-fg-2);
  margin: 0 0 var(--fmstr-cmp-cfg-api-mcp-space-5);
  flex: 1 1 auto;
}

.fmstr-cmp-cfg-api-mcp__cta {
  color: var(--fmstr-cmp-cfg-api-mcp-violet-600);
  font-weight: var(--fmstr-cmp-cfg-api-mcp-fw-semibold);
  font-size: var(--fmstr-cmp-cfg-api-mcp-fs-sm);
  text-decoration: none;
  align-self: flex-start;
}
.fmstr-cmp-cfg-api-mcp__cta:hover {
  text-decoration: underline;
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-api-mcp {
    padding: var(--fmstr-cmp-cfg-api-mcp-space-12) var(--fmstr-cmp-cfg-api-mcp-space-4);
  }
  .fmstr-cmp-cfg-api-mcp__title {
    font-size: var(--fmstr-cmp-cfg-api-mcp-fs-2xl);
    line-height: 32px;
  }
  .fmstr-cmp-cfg-api-mcp__intro {
    font-size: var(--fmstr-cmp-cfg-api-mcp-fs-md);
    line-height: var(--fmstr-cmp-cfg-api-mcp-lh-md);
  }
  .fmstr-cmp-cfg-api-mcp__grid {
    grid-template-columns: 1fr;
  }
  .fmstr-cmp-cfg-api-mcp__card {
    padding: var(--fmstr-cmp-cfg-api-mcp-space-6);
  }
}

.fmstr-cmp-cfg-privacy-data-ownership {
  --fmstr-cmp-cfg-privacy-data-ownership-bg-section: #0f0921;
  --fmstr-cmp-cfg-privacy-data-ownership-bg-glow: radial-gradient(
    ellipse 900px 600px at 95% 0%,
    rgba(127, 86, 217, 0.45) 0%,
    rgba(100, 52, 208, 0.15) 30%,
    transparent 65%
  );
  --fmstr-cmp-cfg-privacy-data-ownership-bg-card: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-cfg-privacy-data-ownership-bg-card-glow: radial-gradient(
    ellipse 500px 400px at 90% 5%,
    rgba(127, 86, 217, 0.3) 0%,
    transparent 60%
  );
  --fmstr-cmp-cfg-privacy-data-ownership-bg-pill: rgba(255, 255, 255, 0.08);
  --fmstr-cmp-cfg-privacy-data-ownership-fg-eyebrow: #bda6ff;
  --fmstr-cmp-cfg-privacy-data-ownership-fg-link: #bda6ff;
  --fmstr-cmp-cfg-privacy-data-ownership-fg-link-hover: #ffffff;
  --fmstr-cmp-cfg-privacy-data-ownership-fs-xs: 12px;
  --fmstr-cmp-cfg-privacy-data-ownership-fs-sm: 14px;
  --fmstr-cmp-cfg-privacy-data-ownership-fs-md: 16px;
  --fmstr-cmp-cfg-privacy-data-ownership-fs-lg: 18px;
  --fmstr-cmp-cfg-privacy-data-ownership-fs-2xl: 24px;
  --fmstr-cmp-cfg-privacy-data-ownership-fs-3xl: 32px;
  --fmstr-cmp-cfg-privacy-data-ownership-fw-semibold: 600;
  --fmstr-cmp-cfg-privacy-data-ownership-fw-bold: 700;
  --fmstr-cmp-cfg-privacy-data-ownership-lh-md: 24px;
  --fmstr-cmp-cfg-privacy-data-ownership-lh-lg: 28px;
  --fmstr-cmp-cfg-privacy-data-ownership-lh-2xl: 32px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-1: 4px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-2: 8px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-3: 12px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-4: 16px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-5: 20px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-6: 24px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-7: 28px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-8: 32px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-12: 48px;
  --fmstr-cmp-cfg-privacy-data-ownership-space-16: 64px;
  --fmstr-cmp-cfg-privacy-data-ownership-r-2xl: 16px;
  --fmstr-cmp-cfg-privacy-data-ownership-r-full: 9999px;

  background: transparent;
  padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-12) var(--fmstr-cmp-cfg-privacy-data-ownership-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-cfg-privacy-data-ownership *,
.fmstr-cmp-cfg-privacy-data-ownership *::before,
.fmstr-cmp-cfg-privacy-data-ownership *::after {
  box-sizing: border-box;
}

.fmstr-cmp-cfg-privacy-data-ownership__container {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  background-color: var(--fmstr-cmp-cfg-privacy-data-ownership-bg-section);
  background-image: var(--fmstr-cmp-cfg-privacy-data-ownership-bg-glow);
  border-radius: 28px;
  padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-12);
  overflow: hidden;
}

.fmstr-cmp-cfg-privacy-data-ownership__inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: var(--fmstr-cmp-cfg-privacy-data-ownership-space-12);
  align-items: center;
}

.fmstr-cmp-cfg-privacy-data-ownership__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-2) var(--fmstr-cmp-cfg-privacy-data-ownership-space-4);
  background: var(--fmstr-cmp-cfg-privacy-data-ownership-bg-pill);
  color: var(--fmstr-cmp-cfg-privacy-data-ownership-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-cfg-privacy-data-ownership-r-full);
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-xs);
  font-weight: var(--fmstr-cmp-cfg-privacy-data-ownership-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-cfg-privacy-data-ownership-space-5);
}

.fmstr-cmp-cfg-privacy-data-ownership__heading {
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-3xl);
  line-height: 40px;
  font-weight: var(--fmstr-cmp-cfg-privacy-data-ownership-fw-bold);
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-cfg-privacy-data-ownership-space-6);
}

.fmstr-cmp-cfg-privacy-data-ownership__body p {
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-md);
  line-height: var(--fmstr-cmp-cfg-privacy-data-ownership-lh-md);
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 var(--fmstr-cmp-cfg-privacy-data-ownership-space-4);
}
.fmstr-cmp-cfg-privacy-data-ownership__body p:last-child {
  margin-bottom: 0;
}

.fmstr-cmp-cfg-privacy-data-ownership__card {
  background-color: var(--fmstr-cmp-cfg-privacy-data-ownership-bg-card);
  background-image: var(--fmstr-cmp-cfg-privacy-data-ownership-bg-card-glow);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--fmstr-cmp-cfg-privacy-data-ownership-r-2xl);
  padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-7);
  backdrop-filter: blur(8px);
}

.fmstr-cmp-cfg-privacy-data-ownership__pill {
  display: inline-block;
  padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-2) var(--fmstr-cmp-cfg-privacy-data-ownership-space-4);
  background: var(--fmstr-cmp-cfg-privacy-data-ownership-bg-pill);
  color: var(--fmstr-cmp-cfg-privacy-data-ownership-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-cfg-privacy-data-ownership-r-full);
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-xs);
  font-weight: var(--fmstr-cmp-cfg-privacy-data-ownership-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-cfg-privacy-data-ownership-space-5);
}

.fmstr-cmp-cfg-privacy-data-ownership__quote {
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-lg);
  line-height: var(--fmstr-cmp-cfg-privacy-data-ownership-lh-lg);
  font-weight: var(--fmstr-cmp-cfg-privacy-data-ownership-fw-semibold);
  font-style: italic;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-cfg-privacy-data-ownership-space-5);
}

.fmstr-cmp-cfg-privacy-data-ownership__divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  margin: 0 0 var(--fmstr-cmp-cfg-privacy-data-ownership-space-5);
}

.fmstr-cmp-cfg-privacy-data-ownership__cite {
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-sm);
  line-height: var(--fmstr-cmp-cfg-privacy-data-ownership-lh-md);
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 var(--fmstr-cmp-cfg-privacy-data-ownership-space-3);
}

.fmstr-cmp-cfg-privacy-data-ownership__links {
  display: flex;
  gap: var(--fmstr-cmp-cfg-privacy-data-ownership-space-4);
  flex-wrap: wrap;
}

.fmstr-cmp-cfg-privacy-data-ownership__links a {
  color: var(--fmstr-cmp-cfg-privacy-data-ownership-fg-link);
  font-weight: var(--fmstr-cmp-cfg-privacy-data-ownership-fw-semibold);
  font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-sm);
  text-decoration: none;
}

.fmstr-cmp-cfg-privacy-data-ownership__links a:hover {
  color: var(--fmstr-cmp-cfg-privacy-data-ownership-fg-link-hover);
  text-decoration: underline;
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-privacy-data-ownership {
    padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-8) var(--fmstr-cmp-cfg-privacy-data-ownership-space-4);
  }
  .fmstr-cmp-cfg-privacy-data-ownership__container {
    padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-7);
    border-radius: 20px;
  }
  .fmstr-cmp-cfg-privacy-data-ownership__inner {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-cfg-privacy-data-ownership-space-8);
  }
  .fmstr-cmp-cfg-privacy-data-ownership__heading {
    font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-2xl);
    line-height: var(--fmstr-cmp-cfg-privacy-data-ownership-lh-2xl);
  }
  .fmstr-cmp-cfg-privacy-data-ownership__quote {
    font-size: var(--fmstr-cmp-cfg-privacy-data-ownership-fs-md);
    line-height: var(--fmstr-cmp-cfg-privacy-data-ownership-lh-md);
  }
  .fmstr-cmp-cfg-privacy-data-ownership__card {
    padding: var(--fmstr-cmp-cfg-privacy-data-ownership-space-6);
  }
}

.fmstr-cmp-cfg-more-tools {
  --fmstr-cmp-cfg-more-tools-bg-card: #ffffff;
  --fmstr-cmp-cfg-more-tools-bg-violet-25: #f7f3ff;
  --fmstr-cmp-cfg-more-tools-fg-1: #101828;
  --fmstr-cmp-cfg-more-tools-fg-2: #475467;
  --fmstr-cmp-cfg-more-tools-violet-600: #6941c6;
  --fmstr-cmp-cfg-more-tools-violet-700: #53389e;
  --fmstr-cmp-cfg-more-tools-border-light: #eaecf0;
  --fmstr-cmp-cfg-more-tools-border-violet: #9777e0;
  --fmstr-cmp-cfg-more-tools-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  --fmstr-cmp-cfg-more-tools-fs-sm: 14px;
  --fmstr-cmp-cfg-more-tools-fs-md: 16px;
  --fmstr-cmp-cfg-more-tools-fs-2xl: 24px;
  --fmstr-cmp-cfg-more-tools-fs-3xl: 36px;
  --fmstr-cmp-cfg-more-tools-fw-regular: 400;
  --fmstr-cmp-cfg-more-tools-fw-semibold: 600;
  --fmstr-cmp-cfg-more-tools-lh-sm: 20px;
  --fmstr-cmp-cfg-more-tools-lh-md: 24px;
  --fmstr-cmp-cfg-more-tools-lh-2xl: 32px;
  --fmstr-cmp-cfg-more-tools-space-1: 4px;
  --fmstr-cmp-cfg-more-tools-space-3: 12px;
  --fmstr-cmp-cfg-more-tools-space-4: 16px;
  --fmstr-cmp-cfg-more-tools-space-6: 24px;
  --fmstr-cmp-cfg-more-tools-space-8: 32px;
  --fmstr-cmp-cfg-more-tools-space-12: 48px;
  --fmstr-cmp-cfg-more-tools-space-16: 64px;
  --fmstr-cmp-cfg-more-tools-r-lg: 8px;
  --fmstr-cmp-cfg-more-tools-r-2xl: 16px;
  padding: var(--fmstr-cmp-cfg-more-tools-space-16) var(--fmstr-cmp-cfg-more-tools-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-cfg-more-tools *,
.fmstr-cmp-cfg-more-tools *::before,
.fmstr-cmp-cfg-more-tools *::after {
  box-sizing: border-box;
}

.fmstr-cmp-cfg-more-tools__inner {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-cfg-more-tools__heading {
  font-size: var(--fmstr-cmp-cfg-more-tools-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-cfg-more-tools-fw-semibold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-cfg-more-tools-fg-1);
  text-align: center;
  margin: 0 0 var(--fmstr-cmp-cfg-more-tools-space-12);
}

.fmstr-cmp-cfg-more-tools__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--fmstr-cmp-cfg-more-tools-space-4);
}

.fmstr-cmp-cfg-more-tools__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-cfg-more-tools-space-3);
  padding: var(--fmstr-cmp-cfg-more-tools-space-6);
  background: var(--fmstr-cmp-cfg-more-tools-bg-card);
  border: 1px solid var(--fmstr-cmp-cfg-more-tools-border-light);
  border-radius: var(--fmstr-cmp-cfg-more-tools-r-2xl);
  text-decoration: none;
  color: inherit;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}

.fmstr-cmp-cfg-more-tools__card:hover {
  border-color: var(--fmstr-cmp-cfg-more-tools-border-violet);
  box-shadow: var(--fmstr-cmp-cfg-more-tools-shadow-md);
  transform: translateY(-2px);
  text-decoration: none;
}

.fmstr-cmp-cfg-more-tools__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--fmstr-cmp-cfg-more-tools-r-lg);
  background: var(--fmstr-cmp-cfg-more-tools-bg-violet-25);
  color: var(--fmstr-cmp-cfg-more-tools-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fmstr-cmp-cfg-more-tools__title {
  font-size: var(--fmstr-cmp-cfg-more-tools-fs-md);
  line-height: var(--fmstr-cmp-cfg-more-tools-lh-md);
  font-weight: var(--fmstr-cmp-cfg-more-tools-fw-semibold);
  color: var(--fmstr-cmp-cfg-more-tools-fg-1);
  margin: var(--fmstr-cmp-cfg-more-tools-space-1) 0 0;
}

.fmstr-cmp-cfg-more-tools__desc {
  font-size: var(--fmstr-cmp-cfg-more-tools-fs-sm);
  line-height: var(--fmstr-cmp-cfg-more-tools-lh-sm);
  font-weight: var(--fmstr-cmp-cfg-more-tools-fw-regular);
  color: var(--fmstr-cmp-cfg-more-tools-fg-2);
  margin: 0;
}

@media (max-width: 760px) {
  .fmstr-cmp-cfg-more-tools {
    padding: var(--fmstr-cmp-cfg-more-tools-space-12) var(--fmstr-cmp-cfg-more-tools-space-4);
  }
  .fmstr-cmp-cfg-more-tools__heading {
    font-size: var(--fmstr-cmp-cfg-more-tools-fs-2xl);
    line-height: var(--fmstr-cmp-cfg-more-tools-lh-2xl);
    margin-bottom: var(--fmstr-cmp-cfg-more-tools-space-8);
  }
  .fmstr-cmp-cfg-more-tools__grid {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-cfg-more-tools-space-3);
  }
}

.fmstr-cmp-cfg-faq a {
  text-decoration: none !important;
  color: #6941c6 !important;
}
.fmstr-cmp-cfg-faq a:hover {
  text-decoration: underline !important;
}
.fmstr-cmp-cfg-faq {
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-border: #eaecf0;
  background: transparent;
  padding: 96px 24px;
  font-family: inherit;
  color: var(--c-fg-1);
}
.fmstr-cmp-cfg-faq *,
.fmstr-cmp-cfg-faq *::before,
.fmstr-cmp-cfg-faq *::after {
  box-sizing: border-box;
}
.fmstr-cmp-cfg-faq__container {
  max-width: 820px;
  margin: 0 auto;
}
.fmstr-cmp-cfg-faq__header {
  text-align: center;
  margin: 0 0 40px;
}
.fmstr-cmp-cfg-faq__h2 {
  font-size: clamp(28px, 3.5vw, 40px);
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-weight: 700;
  margin: 0;
}
.fmstr-cmp-cfg-faq__item {
  background: #fff;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  padding: 4px 6px;
  margin: 0 0 12px;
  transition: border-color 0.15s ease;
}
.fmstr-cmp-cfg-faq__item:hover {
  border-color: var(--c-edge);
}
.fmstr-cmp-cfg-faq__item[open] {
  border-color: var(--c-edge);
  background: var(--c-tint);
}
.fmstr-cmp-cfg-faq__q {
  cursor: pointer;
  list-style: none;
  padding: 16px 44px 16px 20px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--c-fg-1);
  position: relative;
}
.fmstr-cmp-cfg-faq__q::-webkit-details-marker {
  display: none;
}
.fmstr-cmp-cfg-faq__q::after {
  content: '+';
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 22px;
  color: var(--c-violet-600);
  font-weight: 400;
  line-height: 1;
}
.fmstr-cmp-cfg-faq__item[open] .fmstr-cmp-cfg-faq__q::after {
  content: '–';
}
.fmstr-cmp-cfg-faq__a {
  padding: 0 20px 20px;
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--c-fg-2);
}
@media (max-width: 600px) {
  .fmstr-cmp-cfg-faq {
    padding: 64px 16px;
  }
  .fmstr-cmp-cfg-faq__q {
    padding: 14px 40px 14px 16px;
    font-size: 15px;
  }
}

.fmstr-cmp-cfg-final-cta a {
  text-decoration: none !important;
}
.fmstr-cmp-cfg-final-cta {
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  background: linear-gradient(135deg, #2a1568 0%, #5b34b1 100%);
  padding: 96px 24px;
  font-family: inherit;
  color: #fff;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.fmstr-cmp-cfg-final-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
}
.fmstr-cmp-cfg-final-cta *,
.fmstr-cmp-cfg-final-cta *::before,
.fmstr-cmp-cfg-final-cta *::after {
  box-sizing: border-box;
}
.fmstr-cmp-cfg-final-cta__container {
  max-width: 720px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}
.fmstr-cmp-cfg-final-cta__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 22px;
}
.fmstr-cmp-cfg-final-cta__eyebrow::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #12b76a;
  box-shadow: 0 0 0 3px rgba(18, 183, 106, 0.35);
  animation: fmstr-cmp-cfg-final-cta-pulse 2s infinite;
}
@keyframes fmstr-cmp-cfg-final-cta-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 3px rgba(18, 183, 106, 0.35);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(18, 183, 106, 0.15);
  }
}
.fmstr-cmp-cfg-final-cta__h2 {
  font-size: clamp(30px, 4vw, 46px);
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-weight: 700;
  margin: 0 0 18px;
  color: #fff;
}
.fmstr-cmp-cfg-final-cta__sub {
  font-size: clamp(16px, 1.6vw, 18px);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  margin: 0 auto 32px;
  max-width: 560px;
}
.fmstr-cmp-cfg-final-cta__ctas {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-bottom: 24px;
}
.fmstr-cmp-cfg-final-cta__cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 10px;
  background: #fff !important;
  color: #2a1568 !important;
  font-weight: 700;
  font-size: 15.5px;
  border: 1px solid #fff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.fmstr-cmp-cfg-final-cta__cta-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
}
.fmstr-cmp-cfg-final-cta__cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 22px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(10px);
  color: #fff !important;
  font-weight: 600;
  font-size: 15.5px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.fmstr-cmp-cfg-final-cta__cta-secondary:hover {
  background: rgba(255, 255, 255, 0.14) !important;
}
.fmstr-cmp-cfg-final-cta__meta {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
}
@media (max-width: 600px) {
  .fmstr-cmp-cfg-final-cta {
    padding: 72px 16px;
  }
}
</style>
