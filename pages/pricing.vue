<template>
  <div>
    <div class="upper-margin text-center px-3">
      <SectionHeader
        tag="h1"
        size="xl"
        align="center"
        eyebrow="Pricing"
        :title="[{ text: 'Pricing that feels' }, { text: 'just right', highlight: true }]"
        description="Select the perfect plan for your needs, and start building beautiful forms!"
      />

      <div class="d-none d-sm-flex justify-content-center align-items-center plan_toggle__switch">
        <span>Monthly pricing</span>
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span>Annual pricing <span class="text__primary">(Save 1 month)</span></span>
      </div>

      <div class="d-flex d-sm-none justify-content-center align-items-center plan_toggle__switch">
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span v-if="!isYearly">Monthly pricing</span>
        <span v-else>Annual pricing <span class="text__primary">(Save 1 month)</span></span>
      </div>

      <div class="mw-1200 mx-auto">
        <div :class="['pricing-cards-container', { 'pricing-hidden': isYearly }]" :v-show="isYearly">
          <div class="row gx-3 d-flex align-items-start justify-content-center mt-5 pt-3">
            <PricingCard :plan="free" muted />
            <PricingCard :plan="personalMonthly" />
            <PricingCard :plan="businessMonthly" highlighted />
            <PricingCard :plan="enterprise" contact-sales />
          </div>
        </div>
        <div :class="['pricing-cards-container', { 'pricing-hidden': !isYearly }]" :v-show="!isYearly">
          <div class="row gx-3 d-flex align-items-start justify-content-center mt-5 pt-3">
            <PricingCard :plan="free" muted />
            <PricingCard :plan="personalYearly" />
            <PricingCard :plan="businessYearly" highlighted />
            <PricingCard :plan="enterprise" contact-sales />
          </div>
        </div>
        <div class="mt-5 py-5">
          <SectionHeader
            align="center"
            eyebrow="Compare plans"
            :title="[{ text: 'See all features and' }, { text: 'compare plans', highlight: true }]"
            description="Everything you need to know about the product features and pricing."
          />
          <PricingTable
            :comparison-table-features="comparisonTableFeatures"
            :pricing-plans-monthly="pricingPlansMonthly"
            :pricing-plans-yearly="pricingPlansYearly"
            :is-yearly="isYearly"
          />
        </div>
      </div>
      <CallToActionSection />
      <FaqSection title="Frequently asked questions" :faqList="faqs" :descriptionFallback="false" centered />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import PricingCard from '@/components/pricing/PricingCard.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import {
  free,
  personalMonthly,
  businessMonthly,
  personalYearly,
  businessYearly,
  enterprise,
  comparisonTableFeatures,
} from '@/constants/plan'
import getSiteMeta from '@/utils/getSiteMeta'
import PricingTable from '@/components/pricing/PricingTable.vue'

const isYearly = ref(true)

const faqs = [
  {
    header: 'Can I try before I buy?',
    body: "It's free to set up an account and start collecting responses — every plan, including Free, comes with unlimited forms and unlimited responses. Paid plans add branding removal, integrations, and team features.",
  },
  {
    header: 'Can I change plans at anytime?',
    body: 'Yes. Formester is a pay-as-you-go service and you can upgrade, downgrade or cancel at any time. You can upgrade anytime right from your account page.',
  },
  {
    header: "What happens if I don't like the service?",
    body: "Don't worry, if you are ever unhappy with our service and wish to cancel, we'll happily reimburse your last month -- no questions asked.",
  },
  {
    header: 'Do I get a discount on yearly plan?',
    body: 'You do, If you buy yearly plan you only have to pay for 11 months and you get 1 month free.',
  },
  {
    header: 'Are workflows included on every plan?',
    body: 'Yes. Every plan, including Free, can build workflows that run after a form is submitted. Plans differ in how many workflow runs you get each month: 100 on Free, 1,000 on Personal, 10,000 on Business, and custom limits on Enterprise.',
  },
  {
    header: 'Which plans include approval workflows?',
    body: 'The approval step in workflows is on the Business and Enterprise plans. It sends a submission to the right person, who approves or rejects it before it moves forward. Free and Personal plans get workflows without the approval step.',
  },
  {
    header: 'Is Formester HIPAA compliant?',
    body: 'Yes, on the Enterprise plan. We sign a Business Associate Agreement (BAA) with you and turn on HIPAA protections for your account. Our HIPAA compliance program is verified by Accountable.',
  },
  {
    header: 'Can I sign a BAA on the Business plan?',
    body: 'No. HIPAA compliance and the signed BAA are only on the Enterprise plan. The Free, Personal, and Business plans are not covered by a BAA, so do not use them to collect protected health information (PHI). Contact us for an Enterprise quote.',
  },
  {
    header: 'Is there an referral/affiliate program?',
    body: "Yes we do. It's an invite only program. If you need access to this please reach out to our support.",
  },
  {
    header: 'Do you offer discount for NGO and School?',
    body: "Yes. Get in touch and we'll help you out.",
  },
  {
    header: 'What if I want a reseller account?',
    body: 'We do support resellers. Please reach out to us at support@formester.com and we will love to help you.',
  },
  {
    header: 'I have more questions',
    body: "No problem! Contact us and we'll get in touch with you shortly :)",
  },
]

const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: 'https://formester.com/pricing/',
    title: 'Pricing that feels just right',
    description: 'Select the perfect plan for your needs, and start building beautiful forms!',
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Formester Logo',
  }
  return getSiteMeta(metaData)
})

const pricingPlansMonthly = {
  free: free.price,
  personal: personalMonthly.price,
  business: businessMonthly.price,
}

const pricingPlansYearly = {
  free: free.price,
  personal: personalYearly.price,
  business: businessYearly.price,
}

// Use useHead for Nuxt 3 head management
useHead({
  title: 'Plans & Pricing | Formester',
  meta: computed(() => [...meta.value]),
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/pricing/',
    },
  ],
})

// JSON-LD structured data
const jsonLd = {
  '@context': 'http://schema.org',
  '@type': 'WebApplication',
  name: 'Formester - HTML Form Backend',
  operatingSystem: 'all',
  browserRequirements: 'Requires Javascript and HTML5 support',
  url: 'https://formester.com',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '8',
  },
  offers: {
    '@type': 'AggregateOffer',
    offeredBy: {
      '@type': 'Organization',
      name: 'Formester',
    },
    highPrice: '49.00',
    lowPrice: '0',
    offerCount: '3',
    priceCurrency: 'USD',
    priceSpecification: [
      {
        '@type': 'UnitPriceSpecification',
        price: '0.00',
        priceCurrency: 'USD',
        name: 'Formester FREE subscription',
      },
      {
        '@type': 'UnitPriceSpecification',
        price: '13.00',
        priceCurrency: 'USD',
        name: 'Formester personal subscription',
      },
      {
        '@type': 'UnitPriceSpecification',
        price: '49.00',
        priceCurrency: 'USD',
        name: 'Formester business subscription',
      },
    ],
  },
  creator: {
    '@type': 'Organization',
    url: 'https://formester.com/',
    name: 'Formester',
  },
}

// Add JSON-LD to head
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd),
    },
  ],
})
</script>

<style scoped>
.upper-margin {
  margin-top: 10rem;
}

@media (max-width: 991px) {
  .upper-margin {
    margin-top: 8rem;
  }
}

.mw-1200 {
  max-width: 1200px;
}

/* Pricing cards container - both monthly and yearly in DOM for SEO */
.pricing-cards-container {
  display: block;
  transition: opacity 0.3s ease-in-out;
}

.pricing-cards-container.pricing-hidden {
  display: none;
}

.pricing__subtitle {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.pricing__heading {
  color: var(--clr-text-primary);
  font-size: 48px;
  font-weight: 600;
  line-height: 60px;
  letter-spacing: -0.96px;
}

.pricing__subheading {
  color: var(--clr-text-secondary);
  font-size: 20px;
  line-height: 30px;
}

.comparison__table-heading {
  color: var(--clr-text-primary);
  font-size: 36px;
  font-weight: 600;
  line-height: 44px;
  letter-spacing: -0.72px;
}

.comparison__table-description {
  color: var(--clr-text-secondary);
  font-size: 20px;
  line-height: 30px;
}

.plan_toggle__switch {
  margin-block: 40px 64px;
  gap: 12px;
  font-size: 16px;
  font-weight: 500;
  line-height: normal;
}

/* Toggle Button */
.switch {
  position: relative;
  display: inline-block;
  width: 55px;
  height: 27px;
  margin-bottom: 0px;
}

.switch input {
  display: none;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: '';
  height: 20px;
  width: 20px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked + .slider {
  background-color: var(--clr-primary);
}

input:focus + .slider {
  box-shadow: 0 0 1px var(--clr-primary);
}

input:checked + .slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}

.text__primary {
  color: var(--clr-primary);
}

@media screen and (max-width: 768px) {
  .pricing__subtitle {
    font-size: 14px;
  }

  .pricing__heading {
    font-size: 36px;
    line-height: 44px;
    letter-spacing: -0.72px;
  }

  .pricing__subheading {
    font-size: 18px;
    line-height: 28px;
  }

  .comparison__table-heading {
    font-size: 30px;
    line-height: 38px;
  }

  .comparison__table-description {
    font-size: 18px;
    line-height: 28px;
  }

  .plan_toggle__switch {
    margin-block: 40px 0;
  }
}
</style>
