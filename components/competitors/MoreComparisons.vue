<template>
  <nav v-if="current" class="mc" aria-label="More form builder comparisons">
    <div class="mc__inner">
      <SectionHeader
        eyebrow="Still comparing?"
        title="More form builder comparisons"
        description="See how other form builders compare on price, limits and features."
      />

      <ul class="mc__grid">
        <li v-for="page in related" :key="page.path">
          <NuxtLink :to="page.path" class="mc__card">
            <span class="mc__logos">
              <img
                v-for="logo in page.logos"
                :key="logo"
                :src="`/img/compare-logos/${logo}.png`"
                alt=""
                width="40"
                height="40"
                loading="lazy"
              />
            </span>
            <h3 class="mc__title">{{ page.title }}</h3>
            <p class="mc__summary">{{ page.summary }}</p>
            <span class="mc__cta">
              Compare
              <IconArrowRight :size="14" />
            </span>
          </NuxtLink>
        </li>
      </ul>

      <FButton href="/vs/" variant="violet-outline" size="lg" class="mc__all">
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
import SectionHeader from '@/components/v2/SectionHeader.vue'
import { allComparisonPages, findComparisonPage } from '@/constants/comparisons.js'

const RELATED_COUNT = 4

const route = useRoute()

// Only renders on routes listed in constants/comparisons.js. A page with its own compare
// section turns the strip off with definePageMeta({ hideMoreComparisons: true }).
const current = computed(() => (route.meta.hideMoreComparisons ? undefined : findComparisonPage(route.path)))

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
  background: var(--bg-violet-25);
  padding: var(--space-16) var(--space-6);
  font-family: var(--font-primary);
}

.mc__inner {
  max-width: 1120px;
  margin: 0 auto;
  text-align: center;
}

.mc__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-5);
  margin: 0 0 var(--space-8);
  padding: 0;
  list-style: none;
  text-align: left;
}

.mc__card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
  border-radius: var(--r-2xl);
  background: #fff;
  color: var(--fg-2);
  text-decoration: none;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.mc__card:hover,
.mc__card:focus-visible {
  border-color: var(--border-violet);
  box-shadow: var(--shadow-lg);
  color: var(--fg-2);
}

.mc__logos {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.mc__logos img {
  border-radius: 10px;
}

.mc__title {
  margin: 0 0 var(--space-2);
  font-size: 17px;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
}

.mc__summary {
  flex: 1;
  margin: 0 0 var(--space-4);
  font-size: var(--fs-sm);
  line-height: 1.6;
}

.mc__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--violet-500);
}

@media (max-width: 992px) {
  .mc__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 575px) {
  .mc {
    padding: var(--space-12) var(--space-4);
  }

  .mc__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
