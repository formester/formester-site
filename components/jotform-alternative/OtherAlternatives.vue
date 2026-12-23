<template>
  <JotformAlternativeSection id="jot-others-heading" :heading="heading" :intro="intro">
    <div class="jot-others">
      <NuxtLink v-for="tile in tiles" :key="tile.href" :to="tile.href" class="jot-others__tile">
        <span class="jot-others__logos">
          <img v-for="logo in tile.logos" :key="logo" :src="logo" alt="" width="40" height="40" loading="lazy" />
        </span>
        <h3>{{ tile.title }}</h3>
        <p>{{ tile.text }}</p>
        <span class="jot-others__cta">
          {{ cta }}
          <IconArrowRight :size="14" />
        </span>
      </NuxtLink>
    </div>
    <NuxtLink v-slot="{ href, navigate }" :to="allLink.href" custom>
      <FButton variant="violet-outline" size="lg" :href="href" class="jot-others__all" @click="navigate">
        {{ allLink.text }}
        <IconArrowRight :size="16" />
      </FButton>
    </NuxtLink>
  </JotformAlternativeSection>
</template>

<script setup>
import FButton from '@/components/UI/FButton.vue'
import IconArrowRight from '@/components/icons/IconArrowRight.vue'

defineProps({
  heading: { type: String, required: true },
  intro: { type: [String, Array], default: null },
  // { href, logos, title, text }
  tiles: { type: Array, required: true },
  cta: { type: String, required: true },
  // { text, href } for the button under the cards
  allLink: { type: Object, required: true },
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
  flex: 1 1 230px;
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

.jot-others__logos {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.jot-others__logos img {
  border-radius: 10px;
}

.jot-others__all {
  display: flex;
  width: fit-content;
  margin: var(--space-8) auto 0;
}

@media (max-width: 575px) {
  .jot-others__all {
    max-width: 100%;
    white-space: normal;
    line-height: 1.4;
  }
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
