<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Generate My Survey"
      placeholder="Quarterly engagement pulse for a 40-person sales team. 8 questions, mix of Likert and open-ended."
      badgeText="TRY IT NOW. NO SIGN-UP REQUIRED."
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">See it work</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Example surveys to start from.
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  An AI survey generator writes survey questions from a short description. Here's what a survey can look
                  like when you start from a prompt, a PDF or a template.
                </p>
              </header>

              <div class="fmstr-cmp-survey-previews__grid">
                <div class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">From a prompt</span>
                      <h3 class="fmstr-cmp-survey-previews__name">Quarterly customer satisfaction survey</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>Prompt:</b> "Quarterly customer satisfaction survey for a SaaS team. Mix of Likert and
                        open-ended. 8 questions."
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>Good for:</b> finding out why a customer gave a low score
                      </p>
                      <div class="fmstr-cmp-survey-previews__pills"><span>8 questions</span><span>~3 min</span></div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q1 · Likert 1–5</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          On a 1 to 5 scale, how was your most recent experience with us?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q2 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          What was the single best part of that experience?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q3 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">What, if anything, fell short of expectations?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q4 · Multiple choice</div>
                        <div class="fmstr-cmp-survey-previews__qt">Which feature did you use most this month?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q5 · NPS 0–10</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          How likely are you to recommend us to a colleague?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q6 · Follow-up</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          What would have made today a 10/10? (in the editor, add a rule to show this when Q1 is 3 or
                          below)
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q7 · Yes / No</div>
                        <div class="fmstr-cmp-survey-previews__qt">Did our team respond fast enough?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q8 · Optional</div>
                        <div class="fmstr-cmp-survey-previews__qt">Anything else you want us to know?</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">Scroll to see all 8 questions.</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Write your own survey →</a>
                </div>

                <div class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">From a PDF</span>
                      <h3 class="fmstr-cmp-survey-previews__name">Quarterly engagement pulse, sales org</h3>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Source:</b> Q2 OKR brief (PDF, 4 pages)</p>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>Good for:</b> checking how a team feels each quarter
                      </p>
                      <div class="fmstr-cmp-survey-previews__pills"><span>12 questions</span><span>~5 min</span></div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q1 · eNPS 0–10</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          On a scale of 0 to 10, how likely are you to recommend us as a place to work?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q2 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          What is the one thing this quarter that has made your work harder than it should be?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q3 · Multiple choice</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          Which OKR are you most confident your team will hit?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q4 · Likert</div>
                        <div class="fmstr-cmp-survey-previews__qt">I have the resources I need to do my best work.</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q5 · Likert</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          My manager gives me the feedback I need to grow.
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q6 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          If you could change one thing about how we run sales, what would it be?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q7 · Multiple choice</div>
                        <div class="fmstr-cmp-survey-previews__qt">How often do you work with other teams?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q8 · Likert</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          I understand how my work supports company priorities.
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q9 · Likert</div>
                        <div class="fmstr-cmp-survey-previews__qt">Decisions in my org are made transparently.</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q10 · Likert</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          I feel comfortable raising concerns to leadership.
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q11 · Multi-select</div>
                        <div class="fmstr-cmp-survey-previews__qt">Which of these benefits do you most value?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q12 · Optional</div>
                        <div class="fmstr-cmp-survey-previews__qt">Anything else we should know?</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">Scroll to see all 12 questions.</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Write your own survey →</a>
                </div>

                <div class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">From a template</span>
                      <h3 class="fmstr-cmp-survey-previews__name">New-feature validation, beta cohort</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>Template:</b> Customer feedback (Formester library)
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>Good for:</b> deciding what to fix before a full launch
                      </p>
                      <div class="fmstr-cmp-survey-previews__pills"><span>10 questions</span><span>~4 min</span></div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q1 · Multiple choice</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          How often did you use the new feature in the last 14 days?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q2 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          What is the one job you hoped this feature would do for you?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q3 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          If we removed this feature tomorrow, what would you do instead?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q4 · Likert 1–5</div>
                        <div class="fmstr-cmp-survey-previews__qt">How satisfied are you with the feature today?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q5 · Follow-up</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          Which part felt rough? (in the editor, add a rule to show this when Q4 is 3 or below)
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q6 · Multi-select</div>
                        <div class="fmstr-cmp-survey-previews__qt">Which workflows did you use it in?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q7 · Open-ended</div>
                        <div class="fmstr-cmp-survey-previews__qt">What would make you a daily user?</div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q8 · NPS</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          How likely are you to tell a colleague about this feature?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q9 · Yes / No</div>
                        <div class="fmstr-cmp-survey-previews__qt">
                          Would you pay extra for an advanced version of this?
                        </div>
                      </div>
                      <div class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Q10 · Optional</div>
                        <div class="fmstr-cmp-survey-previews__qt">Anything else we should fix?</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">Scroll to see all 10 questions.</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Write your own survey →</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-attributes" aria-labelledby="fmstr-cmp-attributes-title">
            <div class="fmstr-cmp-attributes__container">
              <header class="fmstr-cmp-attributes__header">
                <span class="fmstr-cmp-attributes__eyebrow">What it accepts</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  What you can put in, and what you get back.
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Start with a prompt, a file or your own questions, and get a survey you can edit and share.
                </p>
              </header>

              <div class="fmstr-cmp-attributes__rows">
                <div class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><svg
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
                        <path d="M14 2v6h6"></path></svg
                    ></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>Inputs</strong><span>What the AI accepts</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>
                      Type a prompt, paste questions you already have, or upload a PDF or image. The AI reads the file
                      and writes survey questions from it.
                    </p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span class="fmstr-cmp-attributes__chip">Prompt</span>
                      <span class="fmstr-cmp-attributes__chip">Paste questions</span>
                      <span class="fmstr-cmp-attributes__chip">PDF upload</span>
                      <span class="fmstr-cmp-attributes__chip">Image upload</span>
                    </div>
                  </div>
                </div>

                <div class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><svg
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
                        <path d="M9 11h6M9 15h4"></path></svg
                    ></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>Question types</strong><span>What the AI generates</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>
                      Single choice, multiple choice, dropdown, rating scales, star ratings, ranking, grids, dates and
                      open questions. If you want a certain type, ask for it in your prompt.
                    </p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span class="fmstr-cmp-attributes__chip">Multiple choice</span>
                      <span class="fmstr-cmp-attributes__chip">Single choice</span>
                      <span class="fmstr-cmp-attributes__chip">Dropdown</span>
                      <span class="fmstr-cmp-attributes__chip">Ranking</span>
                      <span class="fmstr-cmp-attributes__chip">Grid</span>
                      <span class="fmstr-cmp-attributes__chip">Open questions</span>
                      <span class="fmstr-cmp-attributes__chip">Rating scale</span>
                    </div>
                  </div>
                </div>

                <div class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><svg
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
                        <path d="M16 6l-4-4-4 4M12 2v14"></path></svg
                    ></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>Sharing</strong><span>Where you can share it</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>
                      Public link, QR code (PNG / JPEG / SVG, color-customizable), or embed in six layouts. Embeds work
                      on Webflow, WordPress, Wix, Shopify, Canva, and any custom HTML.
                    </p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span class="fmstr-cmp-attributes__chip">Link</span>
                      <span class="fmstr-cmp-attributes__chip">QR code</span>
                      <span class="fmstr-cmp-attributes__chip">Standard inline</span>
                      <span class="fmstr-cmp-attributes__chip">Popup</span>
                      <span class="fmstr-cmp-attributes__chip">Sidebar</span>
                      <span class="fmstr-cmp-attributes__chip">Side Tab</span>
                      <span class="fmstr-cmp-attributes__chip">Popover</span>
                      <span class="fmstr-cmp-attributes__chip">Fullscreen</span>
                    </div>
                  </div>
                </div>

                <div class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><svg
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
                        <path d="M7 14l4-4 4 4 5-5"></path></svg
                    ></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>Integrations</strong><span>Where the data goes</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>
                      Connect HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly and n8n, plus 1,000+ more apps
                      through Zapier. Send each response to your CRM, or use webhooks to pass it to your own systems.
                    </p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span class="fmstr-cmp-attributes__chip">HubSpot</span>
                      <span class="fmstr-cmp-attributes__chip">Google Sheets</span>
                      <span class="fmstr-cmp-attributes__chip">Slack</span>
                      <span class="fmstr-cmp-attributes__chip">Stripe</span>
                      <span class="fmstr-cmp-attributes__chip">PayPal</span>
                      <span class="fmstr-cmp-attributes__chip">Calendly</span>
                      <span class="fmstr-cmp-attributes__chip">n8n</span>
                      <span class="fmstr-cmp-attributes__chip">Webhooks</span>
                      <span class="fmstr-cmp-attributes__chip">Zapier 1,000+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Question quality</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Check the questions before you send.
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      The way you word a question can change the answer you get. AI can write a biased question just
                      like a person can, so read the draft once before you share it.
                    </p>
                    <p>
                      Every draft opens in the editor first. You can reword a question, change its scale, remove it or
                      move it. You can also tell the AI what to change.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">What to look for</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Wording that skews your answers</h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li class="fmstr-cmp-asg-quality-control__item">
                      <svg
                        class="fmstr-cmp-asg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>Leading questions</strong> that nudge the respondent toward a specific answer ('Don't
                        you agree that...').</span
                      >
                    </li>
                    <li class="fmstr-cmp-asg-quality-control__item">
                      <svg
                        class="fmstr-cmp-asg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>Loaded questions</strong> that contain assumptions the respondent has not confirmed
                        ('What do you love most about our app?').</span
                      >
                    </li>
                    <li class="fmstr-cmp-asg-quality-control__item">
                      <svg
                        class="fmstr-cmp-asg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>Double-barrelled questions</strong> that ask two things at once ('Was it fast and
                        easy?').</span
                      >
                    </li>
                    <li class="fmstr-cmp-asg-quality-control__item">
                      <svg
                        class="fmstr-cmp-asg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>Absolute phrasing</strong> with words like 'always,' 'never,' 'every' that few people
                        can fully agree with.</span
                      >
                    </li>
                    <li class="fmstr-cmp-asg-quality-control__item">
                      <svg
                        class="fmstr-cmp-asg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>Uneven scales</strong> with more good options than bad ones ('Good, great,
                        excellent').</span
                      >
                    </li>
                  </ul>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <header class="fmstr-cmp-comparison-table__header">
                <span class="fmstr-cmp-comparison-table__eyebrow">Side by side</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  AI survey generator vs traditional survey builder.
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Both give you a survey at the end. The difference is how much of it you write yourself.
                </p>
              </header>

              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Task</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">Formester AI survey generator</th>
                        <th scope="col">Traditional survey builder</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Writing the questions</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">
                          The AI writes them from your prompt, PDF or image
                        </td>
                        <td>You write each question yourself</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Time to a first draft</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">Usually under a minute</td>
                        <td>As long as it takes you to write it</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Question types</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">
                          Picked for you from your prompt, and you can change any of them
                        </td>
                        <td>You pick and set up each one</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Logic and branching</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">
                          Describe the rule in the editor and the AI sets it up (Personal and up)
                        </td>
                        <td>Built by hand, rule by rule</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Matching your brand</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">
                          Add your website and Formester picks up your logo, colors and fonts
                        </td>
                        <td>You set the logo, colors and fonts yourself</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Translation</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">AI translation into 80+ languages</td>
                        <td>Translate each question yourself</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Using your own document</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">Reads your PDF and writes questions from it</td>
                        <td>You copy the details across yourself</td>
                      </tr>
                      <tr>
                        <td class="fmstr-cmp-comparison-table__row-label">Best for</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">
                          Everyday surveys where you want a quick start
                        </td>
                        <td>Clinical or legal questionnaires where the exact wording is fixed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p class="fmstr-cmp-comparison-table__caption">You decide what to ask. The AI helps you write it.</p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="It works the same way from a prompt, a PDF or a template."
      steps
      :title="c7_title"
      :itemList="c7_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">Why our generator</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  Why start with an AI survey maker?
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  It helps when you know what you want to learn but aren't sure how to ask it.
                </p>
              </header>

              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M12 2c2.5 2 4 5 4 8a8 8 0 0 1-1.5 4.5L12 17l-2.5-2.5A8 8 0 0 1 8 10c0-3 1.5-6 4-8Z"
                      ></path>
                      <circle cx="12" cy="10" r="2"></circle>
                      <path d="M9 17l-2 4 4-1"></path>
                      <path d="M15 17l2 4-4-1"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">You don't start from a blank page</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Deciding what to ask first is often the slowest part. Describe your idea, get a draft, and change
                    what doesn't fit.
                  </p>
                </article>

                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 3v18h18"></path>
                      <path d="M7 15l4-4 3 3 6-6"></path>
                      <path d="M14 8h6v6"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">It knows common survey types</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Ask for a CSAT, NPS, eNPS or pulse survey by name. For example, ask for an NPS survey with one
                    follow-up question about the score.
                  </p>
                </article>

                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6l-8-3Z"></path>
                      <path d="m9 12 2 2 4-4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">You have the final say</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Nothing is shared until you publish it. Read the draft, fix any wording you don't like, and remove
                    questions you don't need.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">Who uses Formester</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">Surveys for every team.</h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Here's what each team can ask, with a template to start from.
                </p>
              </header>

              <div class="fmstr-cmp-persona-grid__grid">
                <article class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M9 11V7a3 3 0 0 1 6 0v4"></path>
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect></svg
                  ></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">HR teams</h3>
                  <p class="fmstr-cmp-persona-grid__body">
                    Run quarterly engagement pulses, eNPS, exit interviews, and onboarding check-ins. Upload your
                    company values as a PDF and ask for questions based on them.
                  </p>
                  <a
                    class="fmstr-cmp-persona-grid__link"
                    href="https://formester.com/templates/employee-engagement-survey-template-17645/"
                    >Employee engagement template →</a
                  >
                </article>

                <article class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 11h18"></path>
                      <path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"></path>
                      <path d="M5 11v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">Marketers</h3>
                  <p class="fmstr-cmp-persona-grid__body">
                    Validate positioning and messaging, run brand-awareness checks, gather post-campaign feedback. Add
                    your logo and colors so the survey looks like your brand.
                  </p>
                  <a
                    class="fmstr-cmp-persona-grid__link"
                    href="https://formester.com/templates/brand-awareness-survey-template-1659/"
                    >Brand awareness template →</a
                  >
                </article>

                <article class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="3" width="7" height="7"></rect>
                      <rect x="14" y="3" width="7" height="7"></rect>
                      <rect x="3" y="14" width="7" height="7"></rect>
                      <rect x="14" y="14" width="7" height="7"></rect></svg
                  ></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">Product managers</h3>
                  <p class="fmstr-cmp-persona-grid__body">
                    Test feature usefulness before you build, validate naming, and find out what to build next. Upload
                    your product plan as a PDF to get questions about it.
                  </p>
                  <a
                    class="fmstr-cmp-persona-grid__link"
                    href="https://formester.com/templates/customer-feedback-survey-17647/"
                    >Customer feedback template →</a
                  >
                </article>

                <article class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="8" r="4"></circle>
                      <path d="M4 21v-1a8 8 0 0 1 16 0v1"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">Customer success</h3>
                  <p class="fmstr-cmp-persona-grid__body">
                    Send NPS, CSAT and support follow-up surveys. Use conditional logic to ask unhappy customers what
                    went wrong.
                  </p>
                  <a
                    class="fmstr-cmp-persona-grid__link"
                    href="https://formester.com/templates/customer-satisfaction-survey-696/"
                    >Customer satisfaction template →</a
                  >
                </article>

                <article class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="11" cy="11" r="7"></circle>
                      <path d="M21 21l-4.3-4.3"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">Researchers</h3>
                  <p class="fmstr-cmp-persona-grid__body">
                    Run market-research studies, screener surveys, and longitudinal cohort tracking. Start from a draft,
                    then adjust the wording to fit your method.
                  </p>
                  <a
                    class="fmstr-cmp-persona-grid__link"
                    href="https://formester.com/templates/consumer-behavior-survey-20056/"
                    >Consumer behavior template →</a
                  >
                </article>

                <article class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">Educators and trainers</h3>
                  <p class="fmstr-cmp-persona-grid__body">
                    Course feedback, instructor evaluation, post-training assessment, end-of-term reflection. Add scores
                    to the questions when you need a quiz instead.
                  </p>
                  <a
                    class="fmstr-cmp-persona-grid__link"
                    href="https://formester.com/templates/detailed-course-evaluation-survey-69254/"
                    >Course evaluation template →</a
                  >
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <header class="fmstr-cmp-templates-grid__header">
                <span class="fmstr-cmp-templates-grid__eyebrow">Templates</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Start from a free survey template.
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">Pick one, change the questions to fit, and share it.</p>
              </header>

              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  href="https://formester.com/templates/customer-satisfaction-survey-696/"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 2l3 7h7l-5.5 4.5 2 7-6.5-4.5L5.5 20.5l2-7L2 9h7z"></path></svg
                  ></span>
                  <span class="fmstr-cmp-templates-grid__name">Customer satisfaction (CSAT) survey</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href="https://formester.com/blog/how-to-make-a-net-promoter-score-survey/"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><svg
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
                      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"></path></svg
                  ></span>
                  <span class="fmstr-cmp-templates-grid__name">Net Promoter Score (NPS) survey</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href="https://formester.com/templates/employee-engagement-survey-template-17645/"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M9 11V7a3 3 0 0 1 6 0v4"></path>
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect></svg
                  ></span>
                  <span class="fmstr-cmp-templates-grid__name">Employee engagement survey</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href="https://formester.com/templates/customer-feedback-survey-17647/"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg
                  ></span>
                  <span class="fmstr-cmp-templates-grid__name">Customer feedback survey</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href="https://formester.com/templates/brand-awareness-survey-template-1659/"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 11h18"></path>
                      <path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"></path>
                      <path d="M5 11v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"></path></svg
                  ></span>
                  <span class="fmstr-cmp-templates-grid__name">Brand awareness survey</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href="https://formester.com/templates/detailed-course-evaluation-survey-69254/"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg
                  ></span>
                  <span class="fmstr-cmp-templates-grid__name">Course evaluation survey</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>

              <div class="fmstr-cmp-templates-grid__footer">
                <a href="https://formester.com/templates/categories/survey-forms/">See all survey templates →</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-trust" aria-labelledby="fmstr-cmp-privacy-data-trust-heading">
            <div class="fmstr-cmp-privacy-data-trust__container">
              <div class="fmstr-cmp-privacy-data-trust__inner">
                <div class="fmstr-cmp-privacy-data-trust__text">
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Privacy and data</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Your survey data is yours. We don't train on it.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      We don't use your survey data for training, advertising, analytics or marketing. That's written in
                      our Data Processing Agreement. AI requests go through OpenRouter, which is on the sub-processor
                      list in the same agreement.
                    </p>
                    <p>
                      Your data is encrypted at rest and sent over TLS, and Stripe handles payment details. We are GDPR,
                      UK GDPR, and CCPA compliant. We are not SOC 2 or ISO 27001 certified yet, and our security page
                      says so. For HIPAA workloads, we sign a BAA.
                      <a href="https://formester.com/enterprise/">Talk to us about HIPAA</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">From our DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    "Formester does not use Customer Data for analytics, advertising, marketing, or product training."
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">Formester Data Processing Agreement.</p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
                    <a href="https://formester.com/dpa/">Read the DPA →</a>
                    <a href="https://formester.com/security/">Security overview →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">Built for AI workflows</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  Your survey responses, ready for the AI you already use.
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Connect your surveys to other AI tools through our MCP server, or to your own systems through the REST
                  API.
                </p>
              </header>

              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">MCP server</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Plug Formester into Claude, ChatGPT, or any MCP-compatible model.
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Custom agents</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Connect Formester to any MCP-compatible model and let it read your responses directly. Ask Claude
                    "what did detractors say last quarter?", or ask it to list the customers who gave a low score.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Read the MCP docs →</a
                  >
                </article>

                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">Or build directly on the REST API.</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Self-service token</span>
                    <span class="fmstr-cmp-api-mcp__chip">Org-level scope</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Pull responses into your data warehouse, push pre-filled survey URLs back from your CRM, or build a
                    custom analytics workflow. You can create your own API token.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Read the API docs →</a
                  >
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Discover what our customers have to say about their experience with us!"
      version="home"
      :heading="c14_heading"
      :testimonials="c14_testimonials"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="c15_ctaValue" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">More from Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  More AI tools from Formester.
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">Use AI to build forms, quizzes, translations and logic too.</p>
              </header>

              <div class="fmstr-cmp-cross-sell__grid">
                <a href="/ai-form-generator/#ai-form-builder" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="4" y="3" width="16" height="18" rx="2"></rect>
                      <path d="M8 8h8M8 12h8M8 16h5"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-cross-sell__name">AI Form Generator</h3>
                  <p class="fmstr-cmp-cross-sell__body">
                    Build any form (lead capture, registration, intake) from a prompt or PDF.
                  </p>
                  <span class="fmstr-cmp-cross-sell__link">Explore →</span>
                </a>

                <a href="https://formester.com/ai-quiz-maker/" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M9 11h6M9 15h4"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-cross-sell__name">AI Quiz Maker</h3>
                  <p class="fmstr-cmp-cross-sell__body">
                    Auto-graded quizzes with weighted scoring, timers, and outcome routing.
                  </p>
                  <span class="fmstr-cmp-cross-sell__link">Explore →</span>
                </a>

                <a href="https://formester.com/ai-powered-multilingual-forms/" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path></svg
                  ></span>
                  <h3 class="fmstr-cmp-cross-sell__name">AI Multilingual Forms</h3>
                  <p class="fmstr-cmp-cross-sell__body">Translate one form into 80+ languages.</p>
                  <span class="fmstr-cmp-cross-sell__link">Explore →</span>
                </a>

                <a
                  href="https://formester.com/build-conditional-logic-forms-with-ai/"
                  class="fmstr-cmp-cross-sell__tile"
                >
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M6 3v6a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v4"></path>
                      <circle cx="6" cy="3" r="2"></circle>
                      <circle cx="18" cy="21" r="2"></circle></svg
                  ></span>
                  <h3 class="fmstr-cmp-cross-sell__name">AI Conditional Logic</h3>
                  <p class="fmstr-cmp-cross-sell__body">
                    Build conditional logic flows from a natural-language description.
                  </p>
                  <span class="fmstr-cmp-cross-sell__link">Explore →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="c17_title" :faqList="c17_faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  "Describe what you want to learn, or upload a PDF or image. Formester's AI survey maker writes the questions, answer choices and rating scales. You edit the draft, then share it."
const c0_title = [
  {
    id: 4936,
    text: 'The AI Survey Generator that ',
    highlight: false,
    color: '#000000',
    bold: true,
  },
  {
    id: 4937,
    text: 'writes your first draft',
    highlight: true,
    color: '#000000',
    bold: true,
  },
]
const c0_suggestions = [
  {
    id: 40,
    text: 'Create a 6-question CSAT survey for SaaS customers with NPS and one open-ended question.',
    label: 'CSAT survey',
  },
  {
    id: 41,
    text: 'Create a quarterly engagement pulse for a 40-person sales team with 8 Likert questions.',
    label: 'Engagement pulse',
  },
  {
    id: 42,
    text: 'Create a brand awareness survey for Gen Z shoppers with 7 questions and unaided recall.',
    label: 'Brand awareness survey',
  },
]
const c0_footerItems = [
  {
    id: 2655,
    text: '✓ Unlimited Forms',
  },
  {
    id: 2657,
    text: '✓ No Credit Card Required',
  },
  {
    id: 2656,
    text: `✓ Trusted by ${USER_COUNT} Users`,
  },
  {
    id: 2658,
    text: '✓ Free Forever',
  },
  {
    id: 2659,
    text: '✓ Unlimited Responses',
  },
  {
    id: 2660,
    text: '✓ 650+ free templates',
  },
  {
    id: 2661,
    text: '✓ 1,000+ integrations',
  },
]
const c1_title = []
const c1_logos = [
  {
    id: 4083,
    imageAlt: 'Tedx Paris Organizer',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_3c0e17bf72.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4084,
    imageAlt: 'Vue Jobs',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vue_jobs_9705e4cfbe.svg',
    width: 110,
    height: null,
    image: null,
  },
  {
    id: 4085,
    imageAlt: 'Mayple',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/mayple_67fe487816.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4087,
    imageAlt: 'Equipal',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/equipment_connect_b753319419.png',
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4086,
    imageAlt: 'Vue Conference Toronto',
    imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_black_43e8b6a164.png',
    width: null,
    height: null,
    image: null,
  },
]
const c2_title = [
  {
    id: 4941,
    text: `Trusted by ${USER_COUNT} Users Around the World`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c7_title = [
  {
    id: 4940,
    text: 'How the AI Survey Generator Works in Four Steps',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c7_itemList = [
  {
    id: 2495,
    title: 'Describe Your Survey',
    description:
      'Type a prompt, upload a PDF or image, or pick a template. Say who the survey is for, what you want to learn and how many questions you want. The more you tell it, the less you have to edit.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 4088,
      imageAlt: "a screenshot of formester's ai survey generator",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2695,
        name: 'ai survey1.svg',
        alternativeText: "a screenshot of formester's ai survey generator",
        caption: "a screenshot of formester's ai survey generator",
        width: 450,
        height: 384,
        formats: null,
        hash: 'ai_survey1_d2f9d4b592',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1032.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_survey1_d2f9d4b592.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-01-31T03:35:44.607Z',
        updatedAt: '2025-01-31T03:35:58.514Z',
      },
    },
  },
  {
    id: 2490,
    title: 'Customize and Design',
    description:
      'Use the drag and drop interface to edit questions, remove unwanted ones, or add new ones. Include images, videos, or branding elements. Adjust themes, fonts, and layouts to match your style.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 4089,
      imageAlt:
        'Rewrite any question, swap question types, add images or videos, and apply your brand kit (logo, colors, fonts) in one pass. Add conditional logic so detractors and promoters route into different follow-ups automatically',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2382,
        name: "a screenshot of formester's custom branding.svg",
        alternativeText: "a screenshot of formester's custom branding",
        caption: "a screenshot of formester's custom branding",
        width: 682,
        height: 521,
        formats: null,
        hash: 'a_screenshot_of_formester_s_custom_branding_fa5fdd549d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 404.25,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-11T03:27:24.259Z',
        updatedAt: '2024-11-11T03:27:24.259Z',
      },
    },
  },
  {
    id: 2489,
    title: 'Share by Link, QR Code or Embed',
    description:
      'Share a public link, print a QR code, or embed the survey on your website. You can also send each response to tools like HubSpot, Google Sheets and Slack.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 4090,
      imageAlt: "a screenshot of formester's partial submission",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1998,
        name: "a screenshot of formester's partial submission.svg",
        alternativeText: "a screenshot of formester's partial submission",
        caption: "a screenshot of formester's partial submission",
        width: 682,
        height: 522,
        formats: null,
        hash: 'Component_926_734dda95ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 170.65,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_734dda95ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:47:36.803Z',
        updatedAt: '2024-09-06T10:48:14.042Z',
      },
    },
  },
  {
    id: 2493,
    title: 'Analyze Results',
    description:
      'See how many people finished your survey, and where others stopped, in form analytics. Export the answers as a CSV when you want to look closer.',
    description_markdown:
      'See how many people finished your survey, and where others stopped, in **[form analytics](/features/form-analytics/)**. Export the answers as a CSV when you want to look closer.',
    icon: null,
    cardImage: {
      id: 4091,
      imageAlt: "a screenshot of formester's partial submission",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1999,
        name: "a screenshot of formester's partial submission.svg",
        alternativeText: "a screenshot of formester's partial submission",
        caption: "a screenshot of formester's partial submission",
        width: 682,
        height: 522,
        formats: null,
        hash: 'Component_925_1_ee09d93084',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 259.57,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_1_ee09d93084.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:47:37.598Z',
        updatedAt: '2024-09-06T10:48:31.600Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 4939,
    text: 'More Survey Features',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c9_itemList = [
  {
    id: 2496,
    title: 'Offline Survey Collection',
    description: 'People can fill out your survey offline. Their answers sync once they reconnect.',
    description_markdown:
      'People can **[fill out your survey offline](/features/offline-forms/)**. Their answers sync once they reconnect.',
    icon: null,
    cardImage: {
      id: 4092,
      imageAlt: 'a screenshot of formester offline form feature',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1671,
        name: 'offiline-forms-hero-illustration.svg',
        alternativeText: 'a screenshot of formester offline form feature',
        caption: 'a screenshot of formester offline form feature',
        width: 484,
        height: 433,
        formats: null,
        hash: 'offiline_forms_hero_illustration_d85eb96a5d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 51.3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/offiline_forms_hero_illustration_d85eb96a5d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T07:23:06.410Z',
        updatedAt: '2024-12-11T03:47:51.376Z',
      },
    },
  },
  {
    id: 2492,
    title: 'QR Code Generator',
    description:
      'Each survey gets its own QR code. Print it on a poster, receipt or handout, and people scan it to open the survey.',
    description_markdown:
      'Each survey gets its own **[QR code](/features/qr-code-generator/)**. Print it on a poster, receipt or handout, and people scan it to open the survey.',
    icon: null,
    cardImage: {
      id: 4094,
      imageAlt: 'a screenshot of sharing a custom qr code in formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2013,
        name: 'a screenshot of sharing a custom qr code in formester.svg',
        alternativeText: 'a screenshot of sharing a custom qr code in formester',
        caption: 'a screenshot of sharing a custom qr code in formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_3_35ae251d81',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 110.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_3_35ae251d81.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:21.303Z',
        updatedAt: '2024-09-06T10:58:02.629Z',
      },
    },
  },
  {
    id: 2494,
    title: 'Email Autoresponder',
    description:
      'Send a thank-you or confirmation email after each response with the email autoresponder. You can get an email for each new response too.',
    description_markdown:
      'Send a thank-you or confirmation email after each response with the **[email autoresponder](/features/autoresponder-email/)**. You can get an email for each new response too.',
    icon: null,
    cardImage: {
      id: 4095,
      imageAlt: "a screenshot of sharing a formester's email autoresponder",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1548,
        name: "a screenshot of sharing a formester's email autoresponder.svg",
        alternativeText: "a screenshot of sharing a formester's email autoresponder",
        caption: "a screenshot of sharing a formester's email autoresponder",
        width: 442,
        height: 320,
        formats: null,
        hash: 'easy_email_builder_illus_f925072ee7',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 62.9,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/easy_email_builder_illus_f925072ee7.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-07-31T15:04:32.544Z',
        updatedAt: '2025-01-31T03:31:21.505Z',
      },
    },
  },
  {
    id: 2491,
    title: 'Integrate with 1,000+ Apps',
    description: 'Add each response to a Google Sheet, post it in Slack or create a contact in HubSpot.',
    description_markdown:
      'Add each response to a Google Sheet, post it in Slack or create a contact in HubSpot. **[See all integrations](/integrations/)**.',
    icon: null,
    cardImage: {
      id: 4093,
      imageAlt: "a screenshot of formester's publish form ui",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2021,
        name: "a screenshot of formester's publish form ui.svg",
        alternativeText: "a screenshot of formester's publish form ui",
        caption: "a screenshot of formester's publish form ui",
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_14616b0736',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 171.79,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_14616b0736.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T11:00:40.509Z',
        updatedAt: '2024-09-06T11:01:04.955Z',
      },
    },
  },
]
const c14_heading = [
  {
    id: 4943,
    text: 'Testimonials',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c14_testimonials = [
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
const c15_ctaValue = {
  id: 67,
  description: 'Describe what you want to learn, edit the draft and share it. It’s free, with no credit card.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Ready to create your survey?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up',
      text: 'Create a Free Survey',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c17_title = [
  {
    id: 4942,
    text: 'FAQs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c17_faqList = [
  {
    id: 2503,
    header: 'How does AI help in survey creation?',
    body: 'You describe what you want to learn, and the AI writes the questions, answer choices and rating scales. You then edit the draft instead of writing every question yourself.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2505,
    header: 'Can I edit AI-generated survey questions?',
    body: 'Yes. You can fully customize questions, add new ones, and adjust layouts anytime.',
    body_markdown: null,
    list: [],
  },
  {
    id: 90001,
    header: 'Can I use it as an AI questionnaire generator?',
    body: 'Yes. Ask for a questionnaire in your prompt and it writes one the same way. You can share it as a link or QR code, and the answers are collected in your dashboard.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2504,
    header: 'Is Formester’s AI survey generator free?',
    body: 'Yes. You can create, share and collect responses for free, with no credit card. Some features need a paid plan, and the pricing page lists them.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2506,
    header: 'Can I convert my survey into a quiz or poll?',
    body: 'Yes. Add scores to the questions to turn a survey into a quiz, with a timer if you need one. For a poll, keep one question and share it.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2508,
    header: 'What inputs does the AI survey generator accept?',
    body: 'You can type a prompt, paste questions you already have, or upload a PDF or image. Word and PowerPoint files need to be saved as a PDF first.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2509,
    header: 'Which question types does the AI generate?',
    body: 'Single choice, multiple choice, dropdown, rating scales, star ratings, ranking, grids, dates, and short or long open questions. You can change any question to another type in the editor.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2510,
    header: 'What does the free plan include?',
    body: 'Unlimited forms and responses, the AI survey generator, all question types and drop-off analytics. Free surveys show Formester branding.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2511,
    header: 'How does Formester handle the data I submit to the AI?',
    body: "We don't use your data for training, advertising, analytics or marketing, and our Data Processing Agreement says so. AI requests go through OpenRouter, which is on the sub-processor list in that agreement. Data is sent over TLS and encrypted at rest.",
    body_markdown: null,
    list: [],
  },
  {
    id: 2512,
    header: 'How do I share an AI-generated survey?',
    body: 'Share a public link, download a QR code as PNG, JPEG or SVG, or embed the survey on your website. The embed works on Webflow, WordPress, Wix, Shopify, Canva and any site that accepts custom HTML.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2513,
    header: 'Can I run a survey in another language?',
    body: 'Yes. Write your prompt in your own language and the AI writes the questions in it. AI translation also covers 80+ languages, and you can edit any translated question yourself.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2514,
    header: 'What integrations fire automatically on a new response?',
    body: 'Formester connects to HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 and GTM. Webhooks can send new, updated and deleted responses to your own systems. Zapier connects 1,000+ more apps.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2516,
    header: 'How accurate are AI-generated survey questions?',
    body: 'Treat them as a first draft. The AI can miss context or word a question in a way that pushes people toward an answer, so read each question before you share the survey.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2515,
    header: 'Can a survey be filled offline?',
    body: 'Yes. People can fill out your survey without an internet connection, and their answers sync when the device reconnects. This helps with field research, in-store surveys and events with poor Wi-Fi.\n',
    body_markdown: null,
    list: [],
  },
]

useLocalizedHead()

useHead({
  title: 'Free AI Survey Generator: Build a Survey From a Prompt or PDF',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/ai-survey-generator/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-07-13T04:48:28.612Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Free AI survey generator. Describe your survey or upload a PDF, get questions with rating scales and answer choices, then edit and share by link or QR code.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Free AI Survey Generator: Build a Survey From a Prompt or PDF',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/ai-survey-generator/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Free AI Survey Generator: Build a Survey From a Prompt or PDF',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Free AI survey generator. Describe your survey or upload a PDF, get questions with rating scales and answer choices, then edit and share by link or QR code.',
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
      content: 'https://formester.com/ai-survey-generator/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Free AI Survey Generator: Build a Survey From a Prompt or PDF',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Free AI survey generator. Describe your survey or upload a PDF, get questions with rating scales and answer choices, then edit and share by link or QR code.',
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
      content: [
        'ai survey answers',
        'survey ai',
        'ai for questionnaire',
        'ai survey questions',
        'ai survey maker',
        'ai survey',
        'ai survey generator',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        email: 'support@formester.com',
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_?utm_medium=copy_link',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_?t=-m1pNwXvxR6KOf9kfPi9lQ&s=09',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressCountry: 'IN',
          addressLocality: 'Jamshedpur',
        },
        contactPoint: {
          url: 'https://formester.com/contact',
          '@type': 'ContactPoint',
          email: 'support@formester.com',
          contactType: 'Customer Support',
        },
      },
      {
        '@id': 'https://formester.com/ai-survey-generator/#webpage',
        url: 'https://formester.com/ai-survey-generator/',
        name: 'Free AI Survey Generator: Build a Survey From a Prompt or PDF',
        '@type': 'WebPage',
        headline: 'The AI Survey Generator that drafts your questions, not your job description.',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/ai-survey-generator/#breadcrumb',
        },
        inLanguage: 'en-US',
        dateModified: '2026-05-09',
        datePublished: '2024-06-07',
      },
      {
        '@id': 'https://formester.com/ai-survey-generator/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/ai-survey-generator/',
            name: 'AI Survey Generator',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/ai-survey-generator/#software',
        url: 'https://formester.com/ai-survey-generator/',
        name: 'Formester AI Survey Generator',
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
              billingIncrement: 'P1M',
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
              billingIncrement: 'P1M',
            },
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Free AI survey generator that turns a prompt, a PDF, an image or your own list of questions into a survey. Edit the questions, then share the survey by link, QR code or embed.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '33',
          ratingValue: '4.7',
          worstRating: '1',
        },
        operatingSystem: 'Web-based',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': 'https://formester.com/ai-survey-generator/#faq',
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'How does AI help in survey creation?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'You describe what you want to learn, and the AI writes the questions, answer choices and rating scales. You then edit the draft instead of writing every question yourself.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I edit AI-generated survey questions?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. You can fully customize questions, add new ones, and adjust layouts anytime.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I use it as an AI questionnaire generator?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Ask for a questionnaire in your prompt and it writes one the same way. You can share it as a link or QR code, and the answers are collected in your dashboard.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Is Formester’s AI survey generator free?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. You can create, share and collect responses for free, with no credit card. Some features need a paid plan, and the pricing page lists them.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I convert my survey into a quiz or poll?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Add scores to the questions to turn a survey into a quiz, with a timer if you need one. For a poll, keep one question and share it.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What inputs does the AI survey generator accept?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'You can type a prompt, paste questions you already have, or upload a PDF or image. Word and PowerPoint files need to be saved as a PDF first.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Which question types does the AI generate?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Single choice, multiple choice, dropdown, rating scales, star ratings, ranking, grids, dates, and short or long open questions. You can change any question to another type in the editor.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What does the free plan include?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Unlimited forms and responses, the AI survey generator, all question types and drop-off analytics. Free surveys show Formester branding.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How does Formester handle the data I submit to the AI?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "We don't use your data for training, advertising, analytics or marketing, and our Data Processing Agreement says so. AI requests go through OpenRouter, which is on the sub-processor list in that agreement. Data is sent over TLS and encrypted at rest.",
              '@type': 'Answer',
            },
          },
          {
            name: 'How do I share an AI-generated survey?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Share a public link, download a QR code as PNG, JPEG or SVG, or embed the survey on your website. The embed works on Webflow, WordPress, Wix, Shopify, Canva and any site that accepts custom HTML.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I run a survey in another language?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Write your prompt in your own language and the AI writes the questions in it. AI translation also covers 80+ languages, and you can edit any translated question yourself.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What integrations fire automatically on a new response?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Formester connects to HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 and GTM. Webhooks can send new, updated and deleted responses to your own systems. Zapier connects 1,000+ more apps.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How accurate are AI-generated survey questions?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Treat them as a first draft. The AI can miss context or word a question in a way that pushes people toward an answer, so read each question before you share the survey.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can a survey be filled offline?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. People can fill out your survey without an internet connection, and their answers sync when the device reconnects. This helps with field research, in-store surveys and events with poor Wi-Fi.',
              '@type': 'Answer',
            },
          },
        ],
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
</style>

<!-- Shared with the translated copies (pages/ai-survey-generator.<lang>.vue). -->
<style scoped src="../assets/css/pages/ai-survey-generator.css"></style>
