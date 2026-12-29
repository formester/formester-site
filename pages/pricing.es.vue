<template>
  <div>
    <div class="upper-margin text-center px-3">
      <SectionHeader
        tag="h1"
        size="xl"
        align="center"
        eyebrow="Precios"
        :title="[{ text: 'Precios que' }, { text: 'se ajustan a ti', highlight: true }]"
        description="Elige el plan perfecto para lo que necesitas y empieza a crear formularios atractivos. Todos los precios están en dólares estadounidenses."
      />

      <div class="d-none d-sm-flex justify-content-center align-items-center plan_toggle__switch">
        <span>Pago mensual</span>
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span>Pago anual <span class="text__primary">(Ahorra 1 mes)</span></span>
      </div>

      <div class="d-flex d-sm-none justify-content-center align-items-center plan_toggle__switch">
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span v-if="!isYearly">Pago mensual</span>
        <span v-else>Pago anual <span class="text__primary">(Ahorra 1 mes)</span></span>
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
            eyebrow="Comparar planes"
            :title="[{ text: 'Mira todas las funciones y' }, { text: 'compara los planes', highlight: true }]"
            description="Todo lo que necesitas saber sobre las funciones y los precios."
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
      <FaqSection title="Preguntas frecuentes" :faqList="faqs" :descriptionFallback="false" centered />
    </div>
  </div>
</template>

<script setup>
// Spanish pricing page (FMST-2786), translated from pages/pricing.vue. The plans
// and the comparison table come from constants/plan.es.js, which builds them from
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
} from '@/constants/plan.es'
import * as englishPlans from '@/constants/plan'

const PAGE_URL = 'https://formester.com/es/precios/'
const TITLE = 'Planes y precios | Formester'
const DESCRIPTION = `Precios de Formester: plan Free con formularios y respuestas ilimitados, Personal desde ${personalYearly.price} y Business desde ${businessYearly.price} al mes con pago anual. Compara planes y límites.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const isYearly = ref(true)

const pricingPlansMonthly = { free: free.price, personal: personalMonthly.price, business: businessMonthly.price }
const pricingPlansYearly = { free: free.price, personal: personalYearly.price, business: businessYearly.price }

const faqs = [
  {
    header: '¿Puedo probar antes de comprar?',
    body: 'Sí. Crear una cuenta y empezar a recibir respuestas es gratis. Todos los planes, incluido Free, tienen formularios y respuestas ilimitados. Los planes de pago permiten además quitar la marca de Formester y suman integraciones y funciones para equipos.',
  },
  {
    header: '¿Puedo cambiar de plan en cualquier momento?',
    body: 'Sí. Formester es un servicio de pago por uso y puedes subir de plan, bajar de plan o cancelar cuando quieras. Para subir de plan, entra a la página de tu cuenta en cualquier momento.',
  },
  {
    header: '¿Qué pasa si no me gusta el servicio?',
    body: 'No te preocupes. Si no estás a gusto con nuestro servicio y quieres cancelar, te reembolsamos el último mes sin hacer preguntas.',
  },
  {
    header: '¿Hay descuento en el plan anual?',
    body: 'Sí. Con el plan anual solo pagas 11 meses y tienes 1 mes gratis.',
  },
  {
    header: '¿En qué moneda están los precios?',
    body: 'Todos los precios están en dólares estadounidenses (USD).',
  },
  {
    header: '¿Todos los planes incluyen flujos de trabajo?',
    body: 'Sí. En todos los planes, incluido Free, puedes crear flujos de trabajo que se ejecutan después de enviar un formulario. La diferencia está en cuántas ejecuciones tienes al mes. La tabla comparativa de arriba muestra el límite de cada plan.',
  },
  {
    header: '¿Formester cumple con HIPAA?',
    body: 'Sí, en el plan Enterprise. Firmamos contigo un Business Associate Agreement (BAA) y activamos las protecciones de HIPAA en tu cuenta. Accountable verifica nuestro programa de cumplimiento de HIPAA.',
  },
  {
    header: '¿Puedo firmar un BAA en el plan Business?',
    body: 'No. El cumplimiento de HIPAA y el BAA firmado solo están en el plan Enterprise. Los planes Free, Personal y Business no están cubiertos por un BAA, así que no los uses para recopilar información médica protegida (PHI). Contáctanos para recibir una cotización de Enterprise.',
  },
  {
    header: '¿Tienen programa de referidos o afiliados?',
    body: 'Sí. Cualquiera puede unirse gratis a nuestro programa de afiliados. Ganas una comisión recurrente del 30 % durante un máximo de 12 meses por cada cliente de pago que recomiendes.',
    linkText: 'Únete al programa de afiliados',
    linkUrl: '/affiliate-program/',
  },
  {
    header: '¿Ofrecen descuentos a ONG y escuelas?',
    body: 'Sí. Escríbenos y te ayudamos.',
  },
  {
    header: '¿Puedo tener una cuenta de revendedor?',
    body: 'Sí, trabajamos con revendedores. Escríbenos a support@formester.com y te ayudamos con gusto.',
  },
  {
    header: 'Tengo más preguntas',
    body: '¡Sin problema! Contáctanos y te respondemos pronto :)',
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
    { '@type': 'WebPage', url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: 'es' },
    {
      '@type': 'WebApplication',
      name: 'Formester',
      url: PAGE_URL,
      inLanguage: 'es',
      operatingSystem: 'all',
      browserRequirements: 'Requiere compatibilidad con JavaScript y HTML5',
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
      inLanguage: 'es',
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
