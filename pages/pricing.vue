<template>
  <div>
    <div class="upper-margin text-center px-3">
      <SectionHeader
        tag="h1"
        size="xl"
        align="center"
        :eyebrow="t.header.eyebrow"
        :title="heading(t.header.title)"
        :description="t.header.description"
      />

      <div class="d-none d-sm-flex justify-content-center align-items-center plan_toggle__switch">
        <span>{{ t.toggle.monthly }}</span>
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span
          >{{ t.toggle.yearly }} <span class="text__primary">{{ t.toggle.saving }}</span></span
        >
      </div>

      <div class="d-flex d-sm-none justify-content-center align-items-center plan_toggle__switch">
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span v-if="!isYearly">{{ t.toggle.monthly }}</span>
        <span v-else
          >{{ t.toggle.yearly }} <span class="text__primary">{{ t.toggle.saving }}</span></span
        >
      </div>

      <div class="mw-1200 mx-auto">
        <div :class="['pricing-cards-container', { 'pricing-hidden': isYearly }]">
          <div class="row gx-3 d-flex align-items-start justify-content-center mt-5 pt-3">
            <PricingCard :plan="plans.free" muted />
            <PricingCard :plan="plans.personalMonthly" />
            <PricingCard :plan="plans.businessMonthly" highlighted />
            <PricingCard :plan="plans.enterprise" contact-sales />
          </div>
        </div>
        <div :class="['pricing-cards-container', { 'pricing-hidden': !isYearly }]">
          <div class="row gx-3 d-flex align-items-start justify-content-center mt-5 pt-3">
            <PricingCard :plan="plans.free" muted />
            <PricingCard :plan="plans.personalYearly" />
            <PricingCard :plan="plans.businessYearly" highlighted />
            <PricingCard :plan="plans.enterprise" contact-sales />
          </div>
        </div>
        <div class="mt-5 py-5">
          <SectionHeader
            align="center"
            :eyebrow="t.compare.eyebrow"
            :title="heading(t.compare.title)"
            :description="t.compare.description"
          />
          <PricingTable
            :comparison-table-features="plans.comparisonTableFeatures"
            :pricing-plans-monthly="pricingPlansMonthly"
            :pricing-plans-yearly="pricingPlansYearly"
            :is-yearly="isYearly"
          />
        </div>
      </div>
      <CallToActionSection />
      <FaqSection :title="t.faq.title" :faqList="t.faq.items" :descriptionFallback="false" centered />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import PricingCard from '@/components/pricing/PricingCard.vue'
import PricingTable from '@/components/pricing/PricingTable.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import * as usdPlans from '@/constants/plan'
import { heading } from '~/i18n/pageText.js'

// One layout for every language. The text is in i18n/pages/pricing/, one file
// per language, so a section added or removed here changes all of them.
const t = await usePageText(import.meta.glob('~/i18n/pages/pricing/*.js', { import: 'default' }))
const { plans } = t

const isYearly = ref(true)

const pricingPlansMonthly = {
  free: plans.free.price,
  personal: plans.personalMonthly.price,
  business: plans.businessMonthly.price,
}
const pricingPlansYearly = {
  free: plans.free.price,
  personal: plans.personalYearly.price,
  business: plans.businessYearly.price,
}

const { url } = usePageHead(t.meta)

// "$13" -> "13.00"
const amount = (plan) => Number(plan.price.replace('$', '')).toFixed(2)

useJsonld({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Formester',
  operatingSystem: 'all',
  browserRequirements: t.meta.browserRequirements,
  url,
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
    highPrice: amount(usdPlans.businessMonthly),
    lowPrice: amount(usdPlans.free),
    offerCount: '3',
    priceCurrency: 'USD',
    priceSpecification: [usdPlans.free, usdPlans.personalMonthly, usdPlans.businessMonthly].map((plan) => ({
      '@type': 'UnitPriceSpecification',
      price: amount(plan),
      priceCurrency: 'USD',
      name: `Formester ${plan.name}`,
    })),
  },
  creator: {
    '@type': 'Organization',
    url: 'https://formester.com/',
    name: 'Formester',
  },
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

/* Monthly and yearly cards are both in the HTML; the toggle hides one. */
.pricing-cards-container {
  display: block;
  transition: opacity 0.3s ease-in-out;
}

.pricing-cards-container.pricing-hidden {
  display: none;
}

.plan_toggle__switch {
  margin-block: 40px 64px;
  gap: 12px;
  font-size: 16px;
  font-weight: 500;
  line-height: normal;
}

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
  transition: 0.4s;
}

input:checked + .slider {
  background-color: var(--clr-primary);
}

input:focus + .slider {
  box-shadow: 0 0 1px var(--clr-primary);
}

input:checked + .slider:before {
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
  .plan_toggle__switch {
    margin-block: 40px 0;
  }
}
</style>
