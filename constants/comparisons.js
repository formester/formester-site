// Single source of truth for every comparison page on the site.
// The /vs/ hub, its ItemList schema, and the "More comparisons" strip on each
// comparison page all read from this list. To add a new comparison page,
// add one entry to the right group below.
//
// `logos` names the files in public/img/compare-logos/ (blog entries have none).
// Keep `summary` to one short, factual line. No prices or plan limits (they drift);
// point readers to /pricing/ instead.

// "Switching from…" pages: Formester vs one tool (`*-alternative`).
export const alternativePages = [
  {
    path: '/zapier-forms-alternative/',
    logos: ['zapier-forms'],
    tool: 'Zapier Forms',
    summary: 'Zapier Forms is shutting down. Rebuild your form and keep your Zaps running.',
  },
  {
    path: '/typeform-alternative/',
    logos: ['typeform'],
    tool: 'Typeform',
    summary: 'Import a Typeform by pasting its link, then add payments, approvals, and PDF documents.',
  },
  {
    path: '/jotform-alternative/',
    logos: ['jotform'],
    tool: 'Jotform',
    summary: 'Import Jotform forms with your API key and build new ones with AI.',
  },
  {
    path: '/google-forms-alternative/',
    logos: ['google-forms'],
    tool: 'Google Forms',
    summary: 'Take payments and collect files without asking people to sign in to Google.',
  },
  {
    path: '/tally-forms-alternative/',
    logos: ['tally-forms'],
    tool: 'Tally',
    summary: 'For Tally users who now need approvals, PDF documents, or offline forms.',
  },
  {
    path: '/fillout-alternative/',
    logos: ['fillout'],
    tool: 'Fillout',
    summary: 'Offline forms for field teams and AI form generation, compared feature by feature.',
  },
  {
    path: '/formstack-alternative/',
    logos: ['formstack'],
    tool: 'Formstack',
    summary: 'Forms, approvals, and auto-filled PDF documents in one plan. Import Formstack forms too.',
  },
  {
    path: '/surveymonkey-alternative/',
    logos: ['surveymonkey'],
    tool: 'SurveyMonkey',
    summary: 'Surveys and business forms in one builder, with full access to your response data.',
  },
  {
    path: '/zoho-forms-alternative/',
    logos: ['zoho-forms'],
    tool: 'Zoho Forms',
    summary: 'Free plan, AI, offline use, and integrations compared, including where Zoho Forms still wins.',
  },
  {
    path: '/paperform-alternative/',
    logos: ['paperform'],
    tool: 'Paperform',
    summary: 'AI form building, custom subdomains, and full design control without paywalled field types.',
  },
  {
    path: '/wufoo-alternative/',
    logos: ['wufoo'],
    tool: 'Wufoo',
    summary: 'A modern builder for Wufoo users who are tired of metered entries.',
  },
  {
    path: '/cognito-forms-alternative/',
    logos: ['cognito-forms'],
    tool: 'Cognito Forms',
    summary: 'Styling controls, AI form building, and team access compared with Cognito Forms.',
  },
  {
    path: '/contact-form-7-alternative/',
    logos: ['contact-form-7'],
    tool: 'Contact Form 7',
    summary: 'Stores every submission and adds conditional logic without extra WordPress plugins.',
  },
  {
    path: '/123formbuilder-alternative/',
    logos: ['123formbuilder'],
    tool: '123FormBuilder',
    summary: 'A cleaner builder with AI form generation, compared plan by plan.',
  },
  {
    path: '/alchemer-alternative/',
    logos: ['alchemer'],
    tool: 'Alchemer',
    summary: 'Everyday surveys and forms for teams, without per-user pricing.',
  },
  {
    path: '/qualtrics-alternative/',
    logos: ['qualtrics'],
    tool: 'Qualtrics',
    summary: 'Start building today without a sales call. AI drafting and payments are built in.',
  },
  {
    path: '/surveysparrow-alternative/',
    logos: ['surveysparrow'],
    tool: 'SurveySparrow',
    summary: 'Conversational surveys compared with a full form builder that has logic, payments, and PDFs.',
  },
]

// Head-to-head pages that compare two other tools ("X vs Y").
export const headToHeadPages = [
  {
    path: '/jotform-vs-typeform/',
    logos: ['jotform', 'typeform'],
    title: 'Jotform vs Typeform',
    summary: 'What each one costs once you count responses, plus features and templates.',
  },
  {
    path: '/typeform-vs-google-forms/',
    logos: ['typeform', 'google-forms'],
    title: 'Typeform vs Google Forms',
    summary: 'Pricing, features, and completion rates, and when each tool is the better pick.',
  },
  {
    path: '/google-forms-vs-microsoft-forms/',
    logos: ['google-forms', 'microsoft-forms'],
    title: 'Google Forms vs Microsoft Forms',
    summary: 'Response caps, question limits, branching, and HIPAA paperwork for the two suite tools.',
  },
  {
    path: '/tally-vs-typeform/',
    logos: ['tally-forms', 'typeform'],
    title: 'Tally vs Typeform',
    summary: 'Free plan limits, editor feel, and pricing for two popular modern builders.',
  },
  {
    path: '/jotform-vs-formstack/',
    logos: ['jotform', 'formstack'],
    title: 'Jotform vs Formstack',
    summary: 'Pricing, HIPAA, and integrations, and when each one wins.',
  },
  {
    path: '/typeform-vs-surveymonkey/',
    logos: ['typeform', 'surveymonkey'],
    title: 'Typeform vs SurveyMonkey',
    summary: 'Pricing, features, and ease of use for forms versus surveys.',
  },
]

// Tools, deep dives, and the strongest roundups from the blog.
export const comparisonGuides = [
  {
    path: '/comparison-tool/',
    logos: ['formester'],
    title: 'Form builder comparison tool',
    tag: 'Tool',
    summary: 'Pick up to four form builders and see their plans and features side by side.',
  },
  {
    path: '/jotform-101/',
    logos: ['jotform'],
    title: 'Jotform 101',
    tag: 'Guide',
    summary: 'What Jotform does well, its key features, and where it falls short.',
  },
  {
    path: '/typeform-101/',
    logos: ['typeform'],
    title: 'Typeform 101',
    tag: 'Guide',
    summary: 'What Typeform does well, its key features, and where it falls short.',
  },
  {
    path: '/blog/google-forms-vs-jotform-the-comparison-everyone-asked-for/',
    title: 'Google Forms vs Jotform',
    tag: 'Blog',
    summary: 'A free Google tool against a paid all-rounder, compared on features and price.',
  },
  {
    path: '/blog/jotform-vs-surveymonkey-forms-surveys-or-both/',
    title: 'Jotform vs SurveyMonkey',
    tag: 'Blog',
    summary: 'Which one to pick when you need forms, surveys, or both.',
  },
  {
    path: '/blog/best-microsoft-forms-alternative/',
    title: 'Microsoft Forms alternatives',
    tag: 'Blog',
    summary: 'Form builders to try when Microsoft Forms is too basic for the job.',
  },
  {
    path: '/blog/wpforms-alternatives/',
    title: 'WPForms alternatives',
    tag: 'Blog',
    summary: 'Form plugins and hosted builders for WordPress sites.',
  },
  {
    path: '/blog/best-gravity-forms-alternatives/',
    title: 'Gravity Forms alternatives',
    tag: 'Blog',
    summary: 'The best WordPress form plugins and hosted options compared.',
  },
]

const titleFor = (page) => page.title || `Formester vs ${page.tool}`

// Every comparison URL, in hub order. Used for the hub's ItemList schema.
export const allComparisonPages = [...alternativePages, ...headToHeadPages, ...comparisonGuides].map((page) => ({
  ...page,
  title: titleFor(page),
}))

const stripSlash = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

// The comparison page (not blog post) that matches a route path, if any.
export const findComparisonPage = (routePath) => {
  const target = stripSlash(routePath || '')
  return allComparisonPages.find((page) => !page.path.startsWith('/blog/') && stripSlash(page.path) === target)
}
