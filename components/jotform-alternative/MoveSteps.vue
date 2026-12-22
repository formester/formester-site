<template>
  <JotformAlternativeSection id="jot-move-heading" :heading="heading" :intro="intro" tinted>
    <ol class="jot-steps">
      <li v-for="(step, index) in steps" :key="step.title" class="jot-steps__step">
        <span class="jot-steps__number" aria-hidden="true">{{ index + 1 }}</span>
        <h3>{{ step.title }}</h3>
        <p><JotformAlternativeRichText :content="step.text" /></p>
      </li>
    </ol>
  </JotformAlternativeSection>
</template>

<script setup>
defineProps({
  heading: { type: String, required: true },
  intro: { type: String, default: null },
  // { title, text }
  steps: { type: Array, required: true },
})
</script>

<style scoped>
.jot-steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
  list-style: none;
  padding: 0;
  margin: 0;
}

.jot-steps__step {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  padding: var(--space-6);
}

.jot-steps__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-bottom: var(--space-3);
  border-radius: var(--r-full);
  background: var(--violet-500);
  color: #fff;
  font-weight: var(--fw-bold);
}

.jot-steps__step h3 {
  font-size: 18px;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  margin: 0 0 var(--space-2);
}

.jot-steps__step p {
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 640px) {
  .jot-steps {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
