<template>
  <div class="col-lg-3 col-sm-8 mt-3">
    <div
      class="pricing__card d-flex flex-column"
      :class="{ hglt: highlighted }"
      :data-badge="highlighted ? m.pricing.mostPopular : undefined"
    >
      <div class="d-flex flex-column align-items-stretch text-start p-4">
        <h2 class="pricing__category">{{ plan.name }}</h2>
        <div class="d-flex align-items-baseline mt-2 mb-3">
          <span v-if="false" class="pricing__striked me-2">
            {{ plan.prevPrice }}
          </span>
          <div v-if="plan.id === 'enterprise'">
            <span class="pricing__amount">{{ m.pricing.letsTalk }}</span>
          </div>
          <div v-else>
            <span class="pricing__amount">{{ plan.price }}</span>
            <span class="pricing__timeline ms-1">{{ m.pricing.perMonth }}</span>
          </div>
        </div>
        <p class="pricing__description mb-4">
          {{ plan.description }}
        </p>
        <a
          class="button pricing__button text-center"
          :href="buttonLink"
          :class="{ muted: muted }"
          >{{ planTextButton }}</a
        >
      </div>
      <ul
        class="pricing__features d-flex flex-column align-items-start p-4 border-top mb-0 text-start"
      >
        <div class="d-flex align-items-start gap-2 justify-content-start" v-for="feature in plan.features">
          <img  class="mt-1" src="../../assets/images/check.svg" alt="" />
          <li>
            {{ feature }}
          </li>
        </div>
      </ul>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  // plan.id ('free', 'personal', 'business', 'enterprise') drives the button text;
  // plan.name is display text and can be translated.
  plan: { type: Object, required: true },
  highlighted: { type: Boolean, default: false },
  muted: { type: Boolean, default: false },
  contactSales: { type: Boolean, default: false },
})

const m = useMessages()

const planTextButton = computed(() => {
  if (props.plan.id === 'free') return m.value.pricing.freeForever
  if (props.plan.id === 'enterprise') return m.value.pricing.contactSales
  return m.value.pricing.getStarted
})

const buttonLink = computed(() => (props.contactSales ? 'mailto:sales@formester.com' : m.value.links.signup))
</script>

<style scoped>
.pricing__card {
  position: relative;
  height: 100%;
  border-radius: 16px;
  background: #fff;
  border: 1px solid #eaecf0;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);
  transition: box-shadow 160ms ease, transform 160ms ease, border-color 160ms ease;
}

.pricing__card:hover {
  box-shadow: 0 14px 30px -14px rgba(16, 24, 40, 0.16);
  transform: translateY(-3px);
  border-color: #e0d8f5;
}

.pricing__card.hglt {
  border: 1.5px solid var(--clr-primary);
  box-shadow: 0 22px 50px -18px rgba(100, 52, 208, 0.34);
  transform: scale(1.05);
  z-index: 2;
}

.pricing__card.hglt:hover {
  transform: scale(1.05) translateY(-3px);
  border-color: var(--clr-primary);
}

@media screen and (max-width: 992px) {
  .pricing__card.hglt {
    transform: none;
  }
}

.pricing__card.hglt::before {
  content: attr(data-badge);
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--clr-primary);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 5px 14px;
  border-radius: 999px;
  white-space: nowrap;
}

.pricing__category {
  color: var(--clr-primary);
  font-size: 20px;
  font-weight: 600;
  line-height: 30px;
}

.pricing__description {
  font-size: 16px;
  line-height: 24px;
  color: #525252;
  height: 72px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pricing__striked {
  font-size: 28px;
  color: #a3a3a3;
  height: 28px;
  position: relative;
  display: inline-block;
}

.pricing__striked::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 15%;
  right: 0;
  border-top: 2px solid #a3a3a3;
  transform: rotate(-20deg);
  transform-origin: left center;
}

.pricing__amount {
  color: var(--clr-text-primary);
  font-size: 48px;
  font-weight: 600;
  line-height: 60px;
  letter-spacing: -0.96px;
}

/* The Enterprise price is text, alone in its wrapper. "Let's Talk" fits at 48px,
   longer translations such as "Auf Anfrage" wrap, so they get a smaller size with
   the same line height to keep the cards aligned. */
.pricing__amount:only-child:not(:lang(en)) {
  font-size: 36px;
  letter-spacing: -0.72px;
  white-space: nowrap;
}

.pricing__timeline {
  color: var(--clr-text-secondary);
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

.pricing__button {
  color: var(--clr-primary);
  background-color: var(--clr-primary-light);
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  transition: background 160ms ease, color 160ms ease;
}

/* Title case is English only: German capitalizes nouns, not every word. */
.pricing__button:lang(en) {
  text-transform: capitalize;
}

.pricing__button.muted {
  color: var(--clr-text-secondary);
  border-radius: 4px;
  border: 1px solid #d0d5dd;
  background: white;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
}

.pricing__button.muted:hover {
  border: 1px solid #d0d5dd;
  background: #f9fafb;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
}

.pricing__card.hglt .pricing__button {
  background-color: var(--clr-primary);
  color: white;
}

.pricing__card.hglt .pricing__button:hover {
  background: var(--clr-primary-hover);
}

.pricing__button:hover {
  color: #371d72;
  background: #d1ceff;
}

.pricing__features {
  list-style: none;
  font-size: 16px;
  line-height: 24px;
  gap: 8px;
  padding: 0;
}

.key__features-heading {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.key__features {
  list-style: url('../../assets/images/check.svg');
  gap: 8px;
  font-size: 16px;
  line-height: 24px;
}
</style>
