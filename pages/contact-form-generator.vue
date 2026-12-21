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
                  Put a contact form on your site in two minutes. Get enquiries by email, send an automatic
                  confirmation, and keep spam out without extra setup.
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
                  Build a contact form for each client site and embed it on WordPress, Webflow, or Framer. Route every
                  client's enquiries to their own inbox, Google Sheets, or CRM.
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
                  Add a contact form to your portfolio site for free, with unlimited forms and responses. Take a deposit
                  through the same form with a Stripe, PayPal, or Razorpay field.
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
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="12" cy="18" r="3" />
                    <path d="M8.5 8 11 16M15.5 8 13 16" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Support teams</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Give customers one place to reach you. Send each submission to Slack or your CRM, and let the
                  autoresponder confirm receipt the moment someone submits.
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
                  Capture leads from landing pages and send them to your CRM or Google Sheets. Export responses to CSV,
                  XLSX, or PDF for reporting.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" href="https://formester.com/features/workflows/"
                  >Automate lead follow-up &rarr;</a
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
                  Let participants and collaborators contact your lab or study team from one form. Export every message
                  to CSV or XLSX, or sync it to Google Sheets in real time.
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
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M8 3v4M16 3v4" />
                    <path d="M8 14h2M8 17h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Event organizers</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Collect attendee questions, speaker enquiries, and sponsor requests in one form. The autoresponder
                  confirms each message and you route it to the right person.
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
                  Let volunteers, donors, and partners get in touch at no cost. The free plan has unlimited forms and
                  responses, so a small budget never limits your outreach.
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
                leads into your agent. Stream applications into your hiring copilot. The MCP server lets any
                MCP-compatible AI model work with your form data.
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
                  Your submissions are your data. Not ours, not our vendors'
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
              <a class="fmstr-cmp-cfg-more-tools__card" href="https://formester.com/ai-form-generator/">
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
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Describe a form, paste a URL, or upload a PDF, and get an editable form.
                </p>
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
                <h3 class="fmstr-cmp-cfg-more-tools__title">AI Survey Generator</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Draft survey questions, scales, and branching from a prompt.
                </p>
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
                <h3 class="fmstr-cmp-cfg-more-tools__title">Multilingual Forms</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Translate a form with AI and let respondents pick their language.
                </p>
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
                <a href="/integrations/pipedrive/#capabilities"
                  >native integration can create a person and linked deal</a
                >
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

useLocalizedHead()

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
              text: 'Yes, on all three. Copy the embed code from the publish menu and paste it into a Custom HTML block (WordPress), Embed element (Webflow), or Embed element (Framer). The form loads inline and stays responsive.',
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
              text: 'Yes. Honeypot field, rate limiting, keyword blocklist, and country blocking are all on by default and require no configuration. reCAPTCHA v3 is an optional add-on for very high-volume forms.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can the form auto-respond to the person who submitted?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Turn on Autoresponder Email in the notifications tab. The submitter receives a customizable confirmation email the moment they submit, and you can attach a PDF of their responses.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Does the form work on mobile?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Every form is responsive by default. Fields stack, buttons resize, and the layout stays legible from 360px up.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I collect payments through the same form?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Add a Stripe, PayPal, or Razorpay field for one-time or recurring payments. Payment collection ships on the free plan.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I export the responses to CSV?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "Yes. Export any form's responses to CSV, XLSX, or PDF from the dashboard, or connect Google Sheets for real-time sync.",
              '@type': 'Answer',
            },
          },
          {
            name: 'Is my data secure?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Every submission is encrypted in transit (TLS 1.3) and at rest (AES-256). Formester is GDPR, UK GDPR, and CCPA compliant. For HIPAA workloads, we sign a BAA on the Enterprise plan.',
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

<style scoped src="../assets/css/pages/contact-form-generator.css"></style>
