<template>
  <JotformAlternativeSection id="jot-reasons-heading" :heading="heading" :intro="intro" tinted>
    <div class="jot-reasons">
      <article v-for="item in items" :key="item.title" class="jot-reasons__card">
        <JotformAlternativeCardIcon :icon="item.icon" />
        <h3>{{ item.title }}</h3>
        <p><JotformAlternativeRichText :content="item.text" /></p>
      </article>
    </div>
    <p class="jot-reasons__footer"><JotformAlternativeRichText :content="footer" /></p>
  </JotformAlternativeSection>
</template>

<script setup>
defineProps({
  heading: { type: String, required: true },
  intro: { type: String, default: null },
  // { icon, title, text }
  items: { type: Array, required: true },
  footer: { type: [String, Array], required: true },
})
</script>

<style scoped>
.jot-reasons {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
}

.jot-reasons__card {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  padding: var(--space-6);
}

.jot-reasons__card h3 {
  font-size: 18px;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  margin: 0 0 var(--space-2);
}

.jot-reasons__card p {
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

.jot-reasons__footer {
  text-align: center;
  margin: var(--space-8) 0 0;
}

@media (max-width: 640px) {
  .jot-reasons {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
