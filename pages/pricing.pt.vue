<template>
  <div>
    <div class="upper-margin text-center px-3">
      <SectionHeader
        tag="h1"
        size="xl"
        align="center"
        eyebrow="Preços"
        :title="[{ text: 'Planos e preços' }, { text: 'na medida certa', highlight: true }]"
        description="Escolha o plano ideal para o que você precisa e comece a criar formulários bonitos. Todos os preços estão em dólares americanos (USD)."
      />

      <div class="d-none d-sm-flex justify-content-center align-items-center plan_toggle__switch">
        <span>Pagamento mensal</span>
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span>Pagamento anual <span class="text__primary">(Economize 1 mês)</span></span>
      </div>

      <div class="d-flex d-sm-none justify-content-center align-items-center plan_toggle__switch">
        <label class="switch">
          <input type="checkbox" class="plan_toggle" v-model="isYearly" />
          <div class="slider round"></div>
        </label>
        <span v-if="!isYearly">Pagamento mensal</span>
        <span v-else>Pagamento anual <span class="text__primary">(Economize 1 mês)</span></span>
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
            eyebrow="Comparar planos"
            :title="[{ text: 'Veja todos os recursos e' }, { text: 'compare os planos', highlight: true }]"
            description="Tudo o que você precisa saber sobre os recursos e os preços."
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
      <FaqSection title="Perguntas frequentes" :faqList="faqs" :descriptionFallback="false" centered />
    </div>
  </div>
</template>

<script setup>
// Portuguese pricing page (FMST-2786), translated from pages/pricing.vue. The plans
// and the comparison table come from constants/plan.pt.js, which builds them from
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
} from '@/constants/plan.pt'
import * as englishPlans from '@/constants/plan'

const PAGE_URL = 'https://formester.com/pt/precos/'
const TITLE = 'Planos e preços | Formester'
const DESCRIPTION = `Plano Free com formulários e respostas ilimitados, Personal a partir de ${personalYearly.price} e Business a partir de ${businessYearly.price} por mês no plano anual. Compare planos e limites.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const isYearly = ref(true)

const pricingPlansMonthly = { free: free.price, personal: personalMonthly.price, business: businessMonthly.price }
const pricingPlansYearly = { free: free.price, personal: personalYearly.price, business: businessYearly.price }

const faqs = [
  {
    header: 'Posso testar antes de comprar?',
    body: 'Sim. Criar uma conta e começar a receber respostas é grátis. Todos os planos, incluindo o Free, têm formulários e respostas ilimitados. Os planos pagos permitem remover a marca do Formester e incluem integrações e recursos para equipes.',
  },
  {
    header: 'Posso mudar de plano a qualquer momento?',
    body: 'Sim. No Formester, você paga conforme o uso e pode fazer upgrade, downgrade ou cancelar quando quiser. O upgrade pode ser feito quando você quiser, direto na página da sua conta.',
  },
  {
    header: 'E se eu não gostar do serviço?',
    body: 'Fique tranquilo. Se em algum momento você não estiver satisfeito com o nosso serviço e quiser cancelar, reembolsamos o seu último mês, sem perguntas.',
  },
  {
    header: 'Tenho desconto no plano anual?',
    body: 'Sim. No plano anual, você paga só 11 meses e ganha 1 mês grátis.',
  },
  {
    header: 'Em que moeda estão os preços?',
    body: 'Todos os preços estão em dólares americanos (USD).',
  },
  {
    header: 'Os fluxos de trabalho estão incluídos em todos os planos?',
    body: 'Sim. Em todos os planos, incluindo o Free, você pode criar fluxos de trabalho que rodam depois que um formulário é enviado. A diferença entre os planos está em quantas execuções de fluxo você tem por mês. A tabela comparativa acima mostra o limite de cada plano.',
  },
  {
    header: 'Formester está em conformidade com a HIPAA?',
    body: 'Sim, no plano Enterprise. Assinamos com você um Business Associate Agreement (BAA) e ativamos as proteções da HIPAA na sua conta. Nosso programa de conformidade com a HIPAA é verificado pela Accountable.',
  },
  {
    header: 'Posso assinar um BAA no plano Business?',
    body: 'Não. A conformidade com a HIPAA e o BAA assinado estão disponíveis só no plano Enterprise. Os planos Free, Personal e Business não são cobertos por um BAA, então não os use para coletar informações de saúde protegidas (PHI). Fale com a gente para pedir um orçamento do plano Enterprise.',
  },
  {
    header: 'Vocês têm programa de indicação ou de afiliados?',
    body: 'Sim. Qualquer pessoa pode participar de graça do nosso programa de afiliados. Você ganha uma comissão recorrente de 30% por até 12 meses para cada cliente pagante que indicar.',
    linkText: 'Participar do programa de afiliados',
    linkUrl: '/affiliate-program/',
  },
  {
    header: 'Vocês oferecem desconto para ONGs e escolas?',
    body: 'Sim. Fale com a gente e vamos ajudar você.',
  },
  {
    header: 'Posso ter uma conta de revendedor?',
    body: 'Sim, trabalhamos com revendedores. Escreva para support@formester.com e teremos o maior prazer em ajudar.',
  },
  {
    header: 'Tenho mais perguntas',
    body: 'Sem problema! Fale com a gente e responderemos em breve :)',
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
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', url: PAGE_URL, name: TITLE, description: DESCRIPTION, inLanguage: 'pt' },
    {
      '@type': 'WebApplication',
      name: 'Formester',
      url: PAGE_URL,
      inLanguage: 'pt',
      operatingSystem: 'all',
      browserRequirements: 'Requer suporte a JavaScript e HTML5',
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
      inLanguage: 'pt',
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
