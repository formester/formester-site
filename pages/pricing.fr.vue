<template>
  <div>
    <div class="upper-margin text-center px-3">
      <SectionHeader
        tag="h1"
        size="xl"
        align="center"
        eyebrow="Tarifs"
        :title="[{ text: 'Des tarifs' }, { text: 'adaptés à vos besoins', highlight: true }]"
        description="Choisissez l’offre qui vous convient et commencez à créer de beaux formulaires. Tous les prix sont en dollars américains (USD)."
      />

      <div class="d-none d-sm-flex justify-content-center align-items-center plan_toggle__switch">
        <span>Paiement mensuel</span>
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span>Paiement annuel <span class="text__primary">(1 mois offert)</span></span>
      </div>

      <div class="d-flex d-sm-none justify-content-center align-items-center plan_toggle__switch">
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span v-if="!isYearly">Paiement mensuel</span>
        <span v-else>Paiement annuel <span class="text__primary">(1 mois offert)</span></span>
      </div>

      <div class="mw-1200 mx-auto">
        <div :class="['pricing-cards-container', { 'pricing-hidden': isYearly }]">
          <div class="row gx-3 d-flex align-items-start justify-content-center mt-5 pt-3">
            <PricingCard :plan="free" muted />
            <PricingCard :plan="personalMonthly" />
            <PricingCard :plan="businessMonthly" highlighted />
            <PricingCard :plan="enterprise" contact-sales />
          </div>
        </div>
        <div :class="['pricing-cards-container', { 'pricing-hidden': !isYearly }]">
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
            eyebrow="Comparer les offres"
            :title="[
              { text: 'Découvrez toutes les fonctionnalités et' },
              { text: 'comparez les offres', highlight: true },
            ]"
            description="Tout ce qu’il faut savoir sur les fonctionnalités et les tarifs."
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
      <FaqSection title="Questions fréquentes" :faqList="faqs" :descriptionFallback="false" centered />
    </div>
  </div>
</template>

<script setup>
// French pricing page (FMST-2786), translated from pages/pricing.vue. The plans
// and the comparison table come from constants/plan.fr.js, which builds them from
// the English data, so prices and limits always match the English page.
import { ref } from 'vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import PricingCard from '@/components/pricing/PricingCard.vue'
import PricingTable from '@/components/pricing/PricingTable.vue'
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
} from '@/constants/plan.fr'
import * as englishPlans from '@/constants/plan'

const PAGE_URL = 'https://formester.com/fr/tarifs/'
const TITLE = 'Tarifs et offres | Formester'
const DESCRIPTION = `Offre Free avec formulaires et réponses illimités, Personal dès ${personalYearly.price} et Business dès ${businessYearly.price} par mois en paiement annuel. Comparez les offres et leurs limites.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const isYearly = ref(true)

const pricingPlansMonthly = { free: free.price, personal: personalMonthly.price, business: businessMonthly.price }
const pricingPlansYearly = { free: free.price, personal: personalYearly.price, business: businessYearly.price }

const faqs = [
  {
    header: 'Puis-je essayer avant d’acheter ?',
    body: 'Oui. Créer un compte et commencer à recevoir des réponses est gratuit. Toutes les offres, y compris Free, incluent des formulaires et des réponses illimités. Les offres payantes permettent de retirer la marque Formester et ajoutent les intégrations et les fonctionnalités d’équipe.',
  },
  {
    header: 'Puis-je changer d’offre à tout moment ?',
    body: 'Oui. Formester est un service sans engagement : vous pouvez passer à une offre supérieure ou inférieure, ou résilier, à tout moment. Le changement se fait directement depuis la page de votre compte.',
  },
  {
    header: 'Et si le service ne me plaît pas ?',
    body: 'Pas d’inquiétude. Si notre service ne vous satisfait pas et que vous souhaitez résilier, nous vous remboursons volontiers votre dernier mois, sans poser de questions.',
  },
  {
    header: 'Le paiement annuel est-il moins cher ?',
    body: 'Oui. En paiement annuel, vous ne payez que 11 mois et 1 mois vous est offert.',
  },
  {
    header: 'En quelle devise sont les prix ?',
    body: 'Tous les prix sont en dollars américains (USD).',
  },
  {
    header: 'Les workflows sont-ils inclus dans toutes les offres ?',
    body: 'Oui. Toutes les offres, y compris Free, permettent de créer des workflows qui s’exécutent après l’envoi d’un formulaire. Les offres diffèrent par le nombre d’exécutions de workflows par mois. Le tableau comparatif ci-dessus indique la limite de chaque offre.',
  },
  {
    header: 'Formester respecte-t-il la loi HIPAA ?',
    body: 'Oui, avec l’offre Enterprise. HIPAA est la loi américaine qui protège les données de santé. Nous signons avec vous un Business Associate Agreement (BAA) et activons les protections HIPAA sur votre compte. Notre programme de conformité HIPAA est vérifié par Accountable.',
  },
  {
    header: 'Puis-je signer un BAA avec l’offre Business ?',
    body: 'Non. La conformité HIPAA et le BAA signé sont réservés à l’offre Enterprise. Les offres Free, Personal et Business ne sont pas couvertes par un BAA : ne les utilisez donc pas pour collecter des données de santé protégées (PHI). Contactez-nous pour un devis Enterprise.',
  },
  {
    header: 'Avez-vous un programme de parrainage ou d’affiliation ?',
    body: 'Oui. Tout le monde peut rejoindre gratuitement notre programme d’affiliation. Vous touchez une commission récurrente de 30 % pendant 12 mois maximum pour chaque client payant que vous recommandez.',
    linkText: 'Rejoindre le programme d’affiliation',
    linkUrl: '/affiliate-program/',
  },
  {
    header: 'Proposez-vous des réductions pour les ONG et les écoles ?',
    body: 'Oui. Contactez-nous et nous vous aiderons.',
  },
  {
    header: 'Puis-je avoir un compte revendeur ?',
    body: 'Oui, nous travaillons avec des revendeurs. Écrivez-nous à support@formester.com et nous serons ravis de vous aider.',
  },
  {
    header: 'J’ai d’autres questions',
    body: 'Pas de problème ! Contactez-nous et nous vous répondrons rapidement :)',
  },
]

// "$13" -> "13.00" for the structured data, from the English plans.
const amount = (plan) => Number(plan.price.replace('$', '')).toFixed(2)

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: 'fr' },
    {
      '@type': 'WebApplication',
      name: 'Formester',
      url: PAGE_URL,
      inLanguage: 'fr',
      operatingSystem: 'all',
      browserRequirements: 'Nécessite JavaScript et HTML5',
      applicationCategory: 'BusinessApplication',
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '8' },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: amount(englishPlans.free),
        highPrice: amount(englishPlans.businessMonthly),
        offerCount: '3',
        offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan) => ({
          '@type': 'Offer',
          name: `Formester ${plan.name}`,
          price: amount(plan),
          priceCurrency: 'USD',
        })),
      },
    },
    {
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: faqs.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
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
