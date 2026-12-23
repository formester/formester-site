<template>
  <section class="jot-banner" aria-labelledby="jot-banner-heading">
    <div class="jot-banner__card">
      <h2 id="jot-banner-heading">{{ heading }}</h2>
      <p>{{ text }}</p>
      <FButton variant="white" size="lg" :href="cta.href">{{ cta.text }}</FButton>
    </div>
  </section>
</template>

<script setup>
import FButton from '@/components/UI/FButton.vue'

defineProps({
  heading: { type: String, required: true },
  text: { type: String, required: true },
  // { text, href }
  cta: { type: Object, required: true },
})
</script>

<style scoped>
.jot-banner {
  padding: var(--space-12) var(--space-4);
  font-family: var(--font-primary);
}

.jot-banner__card {
  max-width: 1120px;
  margin: 0 auto;
  padding: 56px var(--space-6);
  border-radius: 28px;
  background: var(--violet-500);
  color: #fff;
  text-align: center;
}

.jot-banner__card h2 {
  font-size: clamp(26px, 4vw, 36px);
  font-weight: 800;
  color: #fff;
  margin: 0 0 var(--space-4);
}

.jot-banner__card p {
  max-width: 640px;
  margin: 0 auto var(--space-8);
  line-height: 1.6;
}
</style>
