<template>
  <section class="jot-trust" :aria-label="line">
    <span class="jot-trust__line">{{ line }}</span>
    <a v-for="seal in seals" :key="seal.name" :href="seal.href" class="jot-trust__seal" :aria-label="seal.label">
      <span v-if="seal.rating" class="jot-trust__stars" aria-hidden="true">
        <IconStar v-for="star in 5" :key="star" :size="16" />
      </span>
      <strong v-if="seal.rating">{{ seal.rating }}</strong>
      <span>{{ seal.name }}</span>
    </a>
  </section>
</template>

<script setup>
import IconStar from '@/components/icons/IconStar.vue'

defineProps({
  line: { type: String, required: true },
  // { name, href, label, rating? }
  seals: { type: Array, required: true },
})
</script>

<style scoped>
.jot-trust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-3) var(--space-8);
  padding: var(--space-5) var(--space-4);
  border-block: 1px solid var(--border-light);
  font-family: var(--font-primary);
  font-size: var(--fs-sm);
  color: var(--fg-2);
}

.jot-trust__line {
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
}

.jot-trust__seal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: inherit;
  text-decoration: none;
}

.jot-trust__seal:hover {
  color: var(--violet-500);
}

.jot-trust__stars {
  display: inline-flex;
  color: #f79009;
}

.jot-trust__stars :deep(svg) {
  fill: currentColor;
}
</style>
