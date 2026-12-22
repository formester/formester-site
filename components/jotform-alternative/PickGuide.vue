<template>
  <JotformAlternativeSection id="jot-pick-heading" :heading="heading" :intro="intro">
    <div class="jot-pick">
      <article v-for="card in cards" :key="card.title" class="jot-pick__card">
        <JotformAlternativeCardIcon :icon="card.icon" />
        <h3>{{ card.title }}</h3>
        <p v-for="(paragraph, index) in card.paragraphs" :key="index">
          <JotformAlternativeRichText :content="paragraph" />
        </p>
      </article>
      <article class="jot-pick__card jot-pick__card--stay">
        <JotformAlternativeCardIcon :icon="stay.icon" />
        <h3>{{ stay.title }}</h3>
        <ul>
          <li v-for="(reason, index) in stay.reasons" :key="index">
            <JotformAlternativeRichText :content="reason" />
          </li>
        </ul>
      </article>
    </div>
  </JotformAlternativeSection>
</template>

<script setup>
defineProps({
  heading: { type: String, required: true },
  intro: { type: String, default: null },
  // { icon, title, paragraphs: RichText content[] }
  cards: { type: Array, required: true },
  // { icon, title, reasons: RichText content[] }, for staying with the other tool
  stay: { type: Object, required: true },
})
</script>

<style scoped>
.jot-pick {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
}

.jot-pick__card {
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  box-shadow: var(--shadow-xs);
  padding: var(--space-6);
  font-size: 15px;
  line-height: 1.6;
}

.jot-pick__card--stay {
  grid-column: 1 / -1;
  background: var(--bg-grey-50);
}

.jot-pick__card h3 {
  font-size: 18px;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  margin: 0 0 var(--space-3);
}

.jot-pick__card p {
  margin: 0 0 var(--space-3);
}

.jot-pick__card p:last-child {
  margin-bottom: 0;
}

.jot-pick__card ul {
  margin: 0;
  padding-left: var(--space-5);
}

.jot-pick__card li + li {
  margin-top: var(--space-2);
}

@media (max-width: 640px) {
  .jot-pick {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
