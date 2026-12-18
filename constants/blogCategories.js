// Blog categories. Every post sets `category` (and, for Formester Picks,
// `subcategory`) in its frontmatter using a slug from this list.
// Category pages live at /blog/category/<slug>/ and subcategory pages at
// /blog/category/<slug>/<sub-slug>/. Post URLs stay flat at /blog/<slug>/.
// tests/blog-categories.test.mjs fails if a post uses a slug not listed here.

export const BLOG_CATEGORIES = [
  {
    slug: 'formester-picks',
    name: 'Formester Picks',
    metaTitle: 'Best Form Builders, Alternatives and Reviews | Formester Picks',
    metaDescription:
      'Lists of the best form, survey and quiz tools, alternatives to popular form builders, head-to-head comparisons and full reviews with pricing.',
    intro: [
      'Picking a form builder is hard when every tool says it does everything. These posts compare the tools side by side, so you can see what each one costs, what the free plan really includes and where it falls short.',
      'Start with a best-of list if you know the job (HIPAA forms, quizzes, offline field work). Read the alternatives posts if you already use a tool and want to switch. Reviews and head-to-head comparisons go deeper on a single product.',
    ],
    subcategories: [
      {
        slug: 'best-tools',
        name: 'Best tools',
        metaTitle: 'Best Form Builders and Software, Compared | Formester Blog',
        metaDescription:
          'Best-of lists for form builders, survey tools, quiz makers and related software, with pricing, free plans and the best pick for each job.',
        intro: [
          'Each list covers one job, like free form builders, HIPAA forms or quiz funnels. You get the best pick for each use, what the free plan includes and what the paid plans cost.',
        ],
      },
      {
        slug: 'alternatives',
        name: 'Alternatives',
        metaTitle: 'Form Builder Alternatives: Jotform, Typeform, Google Forms and More',
        metaDescription:
          'Alternatives to Jotform, Typeform, Google Forms, SurveyMonkey, WPForms and other form tools, compared on price, limits and features.',
        intro: [
          'Thinking of leaving your current form tool? These posts list the best replacements for popular builders and show what you gain and lose with each one.',
        ],
      },
      {
        slug: 'comparisons',
        name: 'Comparisons',
        metaTitle: 'Form Builder Comparisons: Head-to-Head Matchups | Formester Blog',
        metaDescription:
          'Head-to-head comparisons of popular form and survey tools, covering features, pricing and which one fits your use case.',
        intro: [
          'Stuck between two tools? These posts put them side by side on features, limits and price, then tell you which one fits which kind of team.',
        ],
      },
      {
        slug: 'reviews',
        name: 'Reviews',
        metaTitle: 'Form Builder Reviews: Pricing, Pros and Cons | Formester Blog',
        metaDescription:
          'In-depth reviews of Jotform, Typeform, SurveyMonkey, WPForms and other form tools, with current pricing, pros and cons.',
        intro: [
          'Each review looks at one tool in detail: what it costs today, what it does well, where it falls short and who should pick something else.',
        ],
      },
    ],
  },
  {
    slug: 'google-forms',
    name: 'Google Forms',
    metaTitle: 'Google Forms Guides, Tips and How-Tos | Formester Blog',
    metaDescription:
      'Guides for Google Forms: quizzes, sections, conditional questions, response validation, Google Sheets, sharing, embedding and the limits you will hit.',
    intro: [
      'Google Forms is free and most people already have it, so it is often the first form tool a team tries. These guides show you how to do specific things in it, like adding sections, scoring a quiz, sending responses to Google Sheets or embedding a form on your site.',
      'Some tasks Google Forms cannot do on its own, such as payments, signatures or email alerts that include the answers. Where that happens, the guide shows you the add-on or workaround and when a different form builder makes more sense.',
    ],
  },
  {
    slug: 'form-guides',
    name: 'Form building guides',
    metaTitle: 'How to Build Online Forms: Guides and Best Practices | Formester Blog',
    metaDescription:
      'How to build contact, registration, intake, order and application forms, turn PDFs into online forms and add forms to Wix, Webflow, WordPress and more.',
    intro: [
      'Need a contact form, a registration form or a client intake form? These guides walk you through building the form, choosing the right fields and putting it on your website.',
      'You will also find help with PDFs (turning a PDF into an online form, or filling one out), adding forms to Wix, Webflow, Canva or WordPress, stopping spam and getting more people to finish your forms.',
    ],
  },
  {
    slug: 'surveys-and-feedback',
    name: 'Surveys & feedback',
    metaTitle: 'Survey Questions, Templates and Feedback Guides | Formester Blog',
    metaDescription:
      'Survey questions with examples, NPS and customer satisfaction guides, Likert scales and tips to get more people to answer your surveys.',
    intro: [
      'A survey is only as good as its questions. These posts give you ready-to-use questions for customers, employees, events and more, plus the reasoning behind each one.',
      'You will also learn how NPS and customer satisfaction surveys work, when to use a Likert scale and how to write questions people answer truthfully.',
    ],
  },
  {
    slug: 'quizzes-and-tests',
    name: 'Quizzes & tests',
    metaTitle: 'How to Make Online Quizzes and Tests | Formester Blog',
    metaDescription:
      'How to build scored quizzes, personality and outcome quizzes, timed tests with negative marking, and quizzes that bring in leads.',
    intro: [
      'Quizzes work for classrooms, hiring tests and marketing. These guides show you how to build scored quizzes, personality and outcome quizzes, and timed tests with negative marking.',
      'If you want a quiz to bring in leads or social shares, start with the posts on outcome and entertainment quizzes.',
    ],
  },
  {
    slug: 'automation-and-integrations',
    name: 'Automation & integrations',
    metaTitle: 'Form Automation and Integrations: Guides | Formester Blog',
    metaDescription:
      'Send form data to Google Sheets, email tools and CRMs, set up auto-replies and webhooks, track submissions and automate the work after a form is sent.',
    intro: [
      'A form is only the start. These guides show you what to do with each response after it comes in: send it to Google Sheets or your CRM, email the person who filled it out, notify your team or kick off the next step with Zapier or a webhook.',
      'You will also find tracking guides, like using hidden fields or the Facebook pixel to see which campaign brought in each submission.',
    ],
  },
  {
    slug: 'marketing-and-lead-gen',
    name: 'Marketing & lead gen',
    metaTitle: 'Lead Generation and Marketing Guides | Formester Blog',
    metaDescription:
      'Lead capture forms and pages, lead magnet ideas, event marketing and registration, and marketing ideas for small teams and agencies.',
    intro: [
      'Your forms are often the first real conversation with a new customer. These posts cover lead capture forms and pages, lead magnet ideas and event sign-ups that turn visitors into contacts.',
      'You will also find marketing ideas, stats and trends for small teams and agencies.',
    ],
  },
  {
    slug: 'hr-and-hiring',
    name: 'HR & hiring',
    metaTitle: 'HR, Hiring and Onboarding Guides | Formester Blog',
    metaDescription:
      'Interview and reference check questions, background checks, new hire paperwork and onboarding, time-off requests and training feedback.',
    intro: [
      'Hiring and onboarding come with a lot of forms and paperwork. These guides cover interview and reference check questions, background checks, new hire paperwork and the first week of onboarding.',
      'Each post sticks to what HR teams need in practice, with checklists and templates you can copy.',
    ],
  },
  {
    slug: 'product-updates',
    name: 'Product & updates',
    metaTitle: 'Formester Product Guides and Updates | Formester Blog',
    metaDescription:
      'How to use Formester features like pre-filled forms, partial submissions, webhooks, the API and response analytics, plus company news.',
    intro: [
      'Already using Formester? These posts show you how to get more out of features like pre-filled forms, partial submissions, webhooks, the forms API and response analytics.',
      'Company news and awards are here too.',
    ],
  },
]

export const BLOG_CATEGORY_SLUGS = BLOG_CATEGORIES.map((c) => c.slug)

export const getBlogCategory = (slug) => BLOG_CATEGORIES.find((c) => c.slug === slug) || null

export const getBlogSubcategory = (categorySlug, subSlug) =>
  getBlogCategory(categorySlug)?.subcategories?.find((s) => s.slug === subSlug) || null

export const blogCategoryPath = (categorySlug, subSlug) =>
  subSlug ? `/blog/category/${categorySlug}/${subSlug}/` : `/blog/category/${categorySlug}/`

// Label shown on cards and in breadcrumbs: the subcategory when there is one
// (like Zapier's "Best apps"), otherwise the category.
export const getBlogCategoryLabel = (post) => {
  const sub = getBlogSubcategory(post?.category, post?.subcategory)
  return sub?.name || getBlogCategory(post?.category)?.name || ''
}
