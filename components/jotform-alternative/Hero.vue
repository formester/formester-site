<template>
  <section class="jot-hero" aria-labelledby="jot-hero-heading">
    <div class="jot-hero__inner">
      <p class="jot-hero__eyebrow">{{ eyebrow }}</p>
      <h1 id="jot-hero-heading" class="jot-hero__heading">
        <span v-for="part in heading" :key="part.text" :class="{ 'jot-hero__highlight': part.highlight }">{{
          part.text
        }}</span>
      </h1>
      <p class="jot-hero__sub">{{ subheading }}</p>

      <div class="jot-hero__actions">
        <FButton size="lg" :href="primaryCta.href">{{ primaryCta.text }}</FButton>
        <NuxtLink v-slot="{ href, navigate }" :to="secondaryCta.href" custom>
          <FButton variant="violet-outline" size="lg" :href="href" @click="navigate">{{ secondaryCta.text }}</FButton>
        </NuxtLink>
      </div>

      <ul class="jot-hero__notes">
        <li v-for="note in notes" :key="note">
          <IconCheck :size="14" />
          {{ note }}
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import IconCheck from '@/components/icons/IconCheck.vue'
import FButton from '@/components/UI/FButton.vue'

defineProps({
  eyebrow: { type: String, required: true },
  // e.g. [{ text: 'A free form builder ' }, { text: 'without limits', highlight: true }]
  heading: { type: Array, required: true },
  subheading: { type: String, required: true },
  // { text, href }
  primaryCta: { type: Object, required: true },
  secondaryCta: { type: Object, required: true },
  notes: { type: Array, default: () => [] },
})
</script>

<style scoped>
.jot-hero {
  background: radial-gradient(60% 70% at 50% 0%, var(--bg-violet-25) 0%, var(--bg-primary) 70%);
  padding: 128px var(--space-6) 56px;
  font-family: var(--font-primary);
  text-align: center;
}

.jot-hero__inner {
  max-width: 880px;
  margin: 0 auto;
}

.jot-hero__eyebrow {
  display: inline-block;
  padding: 6px 14px;
  margin-bottom: var(--space-5);
  border-radius: var(--r-full);
  background: var(--violet-100);
  color: var(--violet-600);
  font-size: var(--fs-xs);
  font-weight: var(--fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.jot-hero__heading {
  font-size: clamp(34px, 6vw, 56px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--fg-1);
  margin: 0 0 var(--space-5);
}

.jot-hero__highlight {
  color: var(--violet-500);
}

.jot-hero__sub {
  max-width: 720px;
  text-wrap: balance;
  margin: 0 auto var(--space-8);
  font-size: 18px;
  line-height: 1.6;
  color: var(--fg-2);
}

.jot-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.jot-hero__notes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-5);
  list-style: none;
  padding: 0;
  margin: 0;
  color: var(--fg-3);
  font-size: 13px;
}

.jot-hero__notes li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.jot-hero__notes svg {
  color: var(--violet-500);
}

/* German splits long words site-wide; a large heading only needs that on phones. */
@media (min-width: 576px) {
  .jot-hero__heading {
    hyphens: manual;
  }
}

@media (max-width: 575px) {
  .jot-hero {
    padding: 96px var(--space-4) 40px;
  }
}
</style>
