<template>
  <section class="jot-section" :class="{ 'jot-section--tinted': tinted }" :aria-labelledby="id">
    <div class="jot-section__inner">
      <header class="jot-section__header">
        <h2 :id="id" class="jot-section__heading">{{ heading }}</h2>
        <p v-if="intro" class="jot-section__intro">
          <JotformAlternativeRichText :content="intro" />
        </p>
      </header>
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  heading: { type: String, required: true },
  intro: { type: [String, Array], default: null },
  tinted: { type: Boolean, default: false },
})
</script>

<style scoped>
.jot-section {
  padding: var(--space-16) var(--space-6);
  font-family: var(--font-primary);
  color: var(--fg-2);
}

.jot-section--tinted {
  background: var(--bg-violet-25);
}

.jot-section__inner {
  max-width: 1120px;
  margin: 0 auto;
}

.jot-section__header {
  max-width: 760px;
  margin: 0 auto var(--space-8);
  text-align: center;
}

.jot-section__heading {
  font-size: clamp(28px, 4vw, 40px);
  line-height: 1.2;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  margin: 0;
}

.jot-section__intro {
  font-size: 16px;
  line-height: 1.6;
  margin: var(--space-4) 0 0;
}

/* German splits long words site-wide; a large heading only needs that on phones. */
@media (min-width: 576px) {
  .jot-section__heading {
    hyphens: manual;
  }
}

@media (max-width: 575px) {
  .jot-section {
    padding: var(--space-12) var(--space-4);
  }
}
</style>
