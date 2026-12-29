<template>
  <div>
    <div class="upper-margin text-center px-3">
      <SectionHeader
        tag="h1"
        size="xl"
        align="center"
        eyebrow="Preise"
        :title="[{ text: 'Preise, die' }, { text: 'einfach passen', highlight: true }]"
        description="Wählen Sie den Tarif, der zu Ihnen passt, und erstellen Sie gleich Ihr erstes Formular. Alle Preise in US-Dollar."
      />

      <div class="d-none d-sm-flex justify-content-center align-items-center plan_toggle__switch">
        <span>Monatliche Zahlung</span>
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span>Jährliche Zahlung <span class="text__primary">(1 Monat gratis)</span></span>
      </div>

      <div class="d-flex d-sm-none justify-content-center align-items-center plan_toggle__switch">
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span v-if="!isYearly">Monatliche Zahlung</span>
        <span v-else>Jährliche Zahlung <span class="text__primary">(1 Monat gratis)</span></span>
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
            eyebrow="Tarife vergleichen"
            :title="[{ text: 'Alle Funktionen und' }, { text: 'Tarife im Vergleich', highlight: true }]"
            description="Alles Wichtige zu Funktionen und Preisen auf einen Blick."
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
      <FaqSection title="Häufig gestellte Fragen" :faqList="faqs" :descriptionFallback="false" centered />
    </div>
  </div>
</template>

<script setup>
// German pricing page (FMST-2786), translated from pages/pricing.vue. The plans
// and the comparison table come from constants/plan.de.js, which builds them from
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
} from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const PAGE_URL = 'https://formester.com/de/preise/'
const TITLE = 'Tarife und Preise | Formester'
const DESCRIPTION = `Tarife von Formester: Free mit unbegrenzten Formularen und Antworten, Personal ab ${personalYearly.price} und Business ab ${businessYearly.price} pro Monat bei jährlicher Zahlung, in US-Dollar.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const isYearly = ref(true)

const pricingPlansMonthly = { free: free.price, personal: personalMonthly.price, business: businessMonthly.price }
const pricingPlansYearly = { free: free.price, personal: personalYearly.price, business: businessYearly.price }

const faqs = [
  {
    id: 1,
    header: 'Kann ich Formester vor dem Kauf testen?',
    body: 'Ja. Die Registrierung ist kostenlos, und Sie können sofort Antworten sammeln. Jeder Tarif, auch Free, enthält unbegrenzte Formulare und unbegrenzte Antworten. Mit einem kostenpflichtigen Tarif können Sie außerdem das Formester-Branding entfernen und zusätzliche Integrationen und Teamfunktionen nutzen.',
  },
  {
    id: 2,
    header: 'Kann ich den Tarif jederzeit wechseln?',
    body: 'Ja. Formester ist ein Pay-as-you-go-Dienst. Sie können jederzeit in einen höheren oder niedrigeren Tarif wechseln oder kündigen. Ein Upgrade können Sie jederzeit direkt in Ihrem Konto vornehmen.',
  },
  {
    id: 3,
    header: 'Was passiert, wenn ich nicht zufrieden bin?',
    body: 'Keine Sorge. Wenn Sie mit unserem Service unzufrieden sind und kündigen möchten, erstatten wir Ihnen gern den Beitrag für den letzten Monat, ohne Rückfragen.',
  },
  {
    id: 4,
    header: 'Gibt es einen Rabatt bei jährlicher Zahlung?',
    body: 'Ja. Bei jährlicher Zahlung zahlen Sie nur 11 Monate und bekommen 1 Monat gratis.',
  },
  {
    id: 5,
    header: 'In welcher Währung sind die Preise angegeben?',
    body: 'Alle Preise sind in US-Dollar (USD) angegeben.',
  },
  {
    id: 6,
    header: 'Sind Workflows in jedem Tarif enthalten?',
    body: 'Ja. In jedem Tarif, auch in Free, können Sie Workflows erstellen, die nach dem Absenden eines Formulars laufen. Die Tarife unterscheiden sich darin, wie viele Workflow-Ausführungen Sie pro Monat haben. Das Limit für jeden Tarif finden Sie in der Vergleichstabelle oben.',
  },
  {
    id: 7,
    header: 'Bieten Sie einen Auftragsverarbeitungsvertrag (AVV) an?',
    body: 'Ja. Sie können den AVV über das Formular unter formester.com/dpa/ anfordern. Weitere Informationen zu unseren Sicherheitsmaßnahmen finden Sie unter formester.com/security/.',
  },
  {
    id: 8,
    header: 'Ist Formester HIPAA-konform?',
    body: 'Ja, im Enterprise-Tarif. Wir unterzeichnen mit Ihnen ein Business Associate Agreement (BAA) und aktivieren den HIPAA-Schutz für Ihr Konto. Unser HIPAA-Compliance-Programm ist von Accountable verifiziert.',
  },
  {
    id: 9,
    header: 'Kann ich im Business-Tarif ein BAA abschließen?',
    body: 'Nein. HIPAA-Konformität und das unterzeichnete BAA gibt es nur im Enterprise-Tarif. Die Tarife Free, Personal und Business sind nicht durch ein BAA abgedeckt. Erfassen Sie damit also keine geschützten Gesundheitsdaten (PHI). Für ein Enterprise-Angebot kontaktieren Sie uns.',
  },
  {
    id: 10,
    header: 'Gibt es ein Empfehlungs- oder Partnerprogramm?',
    body: 'Ja. An unserem Partnerprogramm kann jeder kostenlos teilnehmen. Sie erhalten bis zu 12 Monate lang 30 % wiederkehrende Provision für jeden zahlenden Kunden, den Sie empfehlen.',
    linkText: 'Am Partnerprogramm teilnehmen',
    linkUrl: '/affiliate-program/',
  },
  {
    id: 11,
    header: 'Gibt es Rabatte für NGOs und Schulen?',
    body: 'Ja. Melden Sie sich bei uns, und wir finden eine Lösung.',
  },
  {
    id: 12,
    header: 'Kann ich ein Reseller-Konto bekommen?',
    body: 'Ja, wir unterstützen Reseller. Schreiben Sie uns an support@formester.com. Wir helfen Ihnen gern.',
  },
  {
    id: 13,
    header: 'Ich habe noch weitere Fragen',
    body: 'Kein Problem! Kontaktieren Sie uns, und wir melden uns schnell bei Ihnen.',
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
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: 'de' },
    {
      '@type': 'WebApplication',
      name: 'Formester',
      url: PAGE_URL,
      inLanguage: 'de',
      operatingSystem: 'all',
      browserRequirements: 'JavaScript- und HTML5-Unterstützung erforderlich',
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
      inLanguage: 'de',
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
