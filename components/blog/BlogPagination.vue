<template>
  <nav v-if="totalPages > 1" class="bpag" aria-label="Pagination">
    <NuxtLink v-if="currentPage > 1" class="bpag__btn bpag__btn--edge" :to="pagePath(currentPage - 1)">
      ← Previous
    </NuxtLink>
    <span v-else class="bpag__btn bpag__btn--edge disabled">← Previous</span>
    <div class="bpag__pages">
      <template v-for="item in items" :key="item.key">
        <NuxtLink
          v-if="item.page"
          class="bpag__btn"
          :class="{ active: item.page === currentPage }"
          :to="pagePath(item.page)"
          :aria-current="item.page === currentPage ? 'page' : null"
        >
          {{ item.page }}
        </NuxtLink>
        <span v-else class="bpag__gap">…</span>
      </template>
    </div>
    <NuxtLink v-if="currentPage < totalPages" class="bpag__btn bpag__btn--edge" :to="pagePath(currentPage + 1)">
      Next →
    </NuxtLink>
    <span v-else class="bpag__btn bpag__btn--edge disabled">Next →</span>
  </nav>
</template>

<script setup>
const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  // Path of page 1, with a trailing slash, e.g. /blog/category/google-forms/
  basePath: { type: String, required: true },
})

const pagePath = (n) => (n === 1 ? props.basePath : `${props.basePath}page/${n}/`)

// Like Zapier: a run of up to WINDOW page numbers around the current page,
// plus the first and last page, with a gap marker where pages are skipped.
const WINDOW = 10
const items = computed(() => {
  const { currentPage: current, totalPages: total } = props
  const start = Math.max(1, Math.min(current - Math.floor(WINDOW / 2), total - WINDOW + 1))
  const end = Math.min(total, start + WINDOW - 1)
  const run = Array.from({ length: end - start + 1 }, (_, i) => start + i)
  const pages = [...new Set([1, ...run, total])].sort((a, b) => a - b)
  const out = []
  pages.forEach((page, i) => {
    if (i > 0 && page - pages[i - 1] > 1) out.push({ key: `gap-${page}` })
    out.push({ key: `p-${page}`, page })
  })
  return out
})
</script>

<style scoped>
.bpag {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 48px auto 64px;
  padding: 32px 0;
  border-top: 1px solid var(--border-light);
}

.bpag__pages {
  display: flex;
  align-items: center;
  gap: 6px;
}

.bpag__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: var(--r-full);
  background: #fff;
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
  text-decoration: none;
}

.bpag__btn:hover {
  background: var(--bg-violet-25);
  color: var(--violet-600);
}

.bpag__btn.active {
  background: var(--violet-500);
  border-color: var(--violet-500);
  color: #fff;
}

.bpag__btn--edge {
  border-color: var(--border-dark);
  padding: 0 18px;
}

.bpag__btn.disabled {
  background: var(--gray-50);
  border-color: var(--border-light);
  color: var(--fg-muted);
}

.bpag__gap {
  min-width: 32px;
  text-align: center;
  color: #888;
}

.bpag__pages {
  flex-wrap: wrap;
  justify-content: center;
}

@media (max-width: 600px) {
  .bpag__pages {
    display: none;
  }
}
</style>
