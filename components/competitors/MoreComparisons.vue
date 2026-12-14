<template>
  <nav v-if="current" class="mc" aria-label="More form builder comparisons">
    <div class="mc__inner">
      <div class="mc__head">
        <p class="mc__eyebrow">Still comparing?</p>
        <h2 class="mc__title">More form builder comparisons</h2>
      </div>

      <ul class="mc__links">
        <li v-for="page in related" :key="page.path">
          <NuxtLink :to="page.path" class="mc__link">{{ page.title }}</NuxtLink>
        </li>
      </ul>

      <FButton href="/vs/" variant="violet-outline" size="md" class="mc__all">
        See all comparisons
        <IconArrowRight :size="16" />
      </FButton>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import FButton from '@/components/UI/FButton.vue'
import IconArrowRight from '@/components/icons/IconArrowRight.vue'
import { allComparisonPages, findComparisonPage } from '@/constants/comparisons.js'

const RELATED_COUNT = 4

const route = useRoute()

// Only renders on routes listed in constants/comparisons.js.
const current = computed(() => findComparisonPage(route.path))

// The next few comparisons of the same kind (wrapping round the list), so every page,
// not just the popular ones, gets sibling links. Blog posts are left out.
const related = computed(() => {
  const siblings = allComparisonPages.filter(
    (page) => !page.path.startsWith('/blog/') && Boolean(page.tool) === Boolean(current.value?.tool),
  )
  const start = siblings.findIndex((page) => page.path === current.value?.path)
  const count = Math.min(RELATED_COUNT, siblings.length - 1)
  return Array.from({ length: count }, (_, i) => siblings[(start + 1 + i) % siblings.length])
})
</script>

<style scoped>
.mc {
  border-top: 1px solid var(--gray-200);
  background: var(--gray-25, #fcfcfd);
  padding: var(--space-10, 40px) var(--space-6);
}

.mc__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-5) var(--space-8);
}

.mc__eyebrow {
  margin: 0 0 var(--space-1);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--violet-500);
}

.mc__title {
  margin: 0;
  font-size: var(--fs-lg);
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
}

.mc__links {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.mc__link {
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--fg-2);
  text-decoration: none;
}

.mc__link:hover,
.mc__link:focus-visible {
  color: var(--violet-600);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.mc__all {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

@media (max-width: 768px) {
  .mc__inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
