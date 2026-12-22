<template>
  <JotformAlternativeSection id="jot-others-heading" :heading="heading" :intro="intro">
    <div class="jot-others">
      <NuxtLink v-for="tile in tiles" :key="tile.href" :to="tile.href" class="jot-others__tile">
        <img :src="tile.logo" alt="" width="40" height="40" loading="lazy" class="jot-others__logo" />
        <h3>{{ tile.title }}</h3>
        <p>{{ tile.text }}</p>
        <span class="jot-others__cta">
          {{ cta }}
          <IconArrowRight :size="14" />
        </span>
      </NuxtLink>
    </div>
  </JotformAlternativeSection>
</template>

<script setup>
import IconArrowRight from '@/components/icons/IconArrowRight.vue'

defineProps({
  heading: { type: String, required: true },
  intro: { type: [String, Array], default: null },
  // { href, logo, title, text }
  tiles: { type: Array, required: true },
  cta: { type: String, required: true },
})
</script>

<style scoped>
.jot-others {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-5);
}

.jot-others__tile {
  display: flex;
  flex-direction: column;
  flex: 1 1 190px;
  max-width: 360px;
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  padding: var(--space-6);
  color: var(--fg-2);
  text-decoration: none;
}

.jot-others__tile:hover {
  border-color: var(--border-violet);
  box-shadow: var(--shadow-lg);
  color: var(--fg-2);
}

.jot-others__logo {
  margin-bottom: var(--space-4);
  border-radius: 10px;
}

.jot-others__tile h3 {
  font-size: 17px;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  margin: 0 0 var(--space-2);
}

.jot-others__tile p {
  flex: 1;
  font-size: var(--fs-sm);
  line-height: 1.6;
}

.jot-others__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--violet-500);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
}
</style>
