// Text for pages/pricing.vue. Every language file here has the same keys;
// tests/page-text.test.mjs checks that. Links use the English path and switch to
// the translated page on their own.
import {
  free,
  personalMonthly,
  personalYearly,
  businessMonthly,
  businessYearly,
  enterprise,
  comparisonTableFeatures,
} from '../../../constants/plan.js'

export default {
  meta: {
    title: 'Plans & Pricing | Formester',
    description: `Formester pricing: a free plan with unlimited forms and responses, then Personal from ${personalYearly.price}/mo and Business from ${businessYearly.price}/mo billed yearly. Compare plans and limits.`,
    modified: '2026-12-14',
    browserRequirements: 'Requires Javascript and HTML5 support',
  },

  // Prices, limits and the comparison table.
  plans: {
    free,
    personalMonthly,
    personalYearly,
    businessMonthly,
    businessYearly,
    enterprise,
    comparisonTableFeatures,
  },

  header: {
    eyebrow: 'Pricing',
    // The words between ** are highlighted.
    title: 'Pricing that feels **just right**',
    description: 'Select the perfect plan for your needs, and start building beautiful forms!',
  },

  toggle: {
    monthly: 'Monthly pricing',
    yearly: 'Annual pricing',
    saving: '(Save 1 month)',
  },

  compare: {
    eyebrow: 'Compare plans',
    title: 'See all features and **compare plans**',
    description: 'Everything you need to know about the product features and pricing.',
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'Can I try before I buy?',
        answer:
          "It's free to set up an account and start collecting responses — every plan, including Free, comes with unlimited forms and unlimited responses. Paid plans add branding removal, integrations, and team features.",
      },
      {
        question: 'Can I change plans at anytime?',
        answer:
          'Yes. Formester is a pay-as-you-go service and you can upgrade, downgrade or cancel at any time. You can upgrade anytime right from your account page.',
      },
      {
        question: "What happens if I don't like the service?",
        answer:
          "Don't worry, if you are ever unhappy with our service and wish to cancel, we'll happily reimburse your last month -- no questions asked.",
      },
      {
        question: 'Do I get a discount on yearly plan?',
        answer: 'You do, If you buy yearly plan you only have to pay for 11 months and you get 1 month free.',
      },
      {
        question: 'Are workflows included on every plan?',
        answer:
          'Yes. Every plan, including Free, can build workflows that run after a form is submitted. Plans differ in how many workflow runs you get each month. The comparison table above lists the limit for each plan.',
      },
      {
        question: 'Is Formester HIPAA compliant?',
        answer:
          'Yes, on the Enterprise plan. We sign a Business Associate Agreement (BAA) with you and turn on HIPAA protections for your account. Our HIPAA compliance program is verified by Accountable.',
      },
      {
        question: 'Can I sign a BAA on the Business plan?',
        answer:
          'No. HIPAA compliance and the signed BAA are only on the Enterprise plan. The Free, Personal, and Business plans are not covered by a BAA, so do not use them to collect protected health information (PHI). Contact us for an Enterprise quote.',
      },
      {
        question: 'Is there an referral/affiliate program?',
        answer: "Yes we do. It's an invite only program. If you need access to this please reach out to our support.",
      },
      { question: 'Do you offer discount for NGO and School?', answer: "Yes. Get in touch and we'll help you out." },
      {
        question: 'What if I want a reseller account?',
        answer:
          'We do support resellers. Please reach out to us at support@formester.com and we will love to help you.',
      },
      {
        question: 'I have more questions',
        answer: "No problem! Contact us and we'll get in touch with you shortly :)",
      },
    ],
  },
}
