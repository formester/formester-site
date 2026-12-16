<template>
  <nav ref="nav" class="bcat-nav" aria-label="Blog categories">
    <ul class="bcat-nav__list">
      <li>
        <NuxtLink to="/blog/" class="bcat-nav__link" :class="{ active: !active }">All</NuxtLink>
      </li>
      <li v-for="category in BLOG_CATEGORIES" :key="category.slug">
        <NuxtLink
          :to="blogCategoryPath(category.slug)"
          class="bcat-nav__link"
          :class="{ active: active === category.slug }"
          :aria-current="active === category.slug ? 'page' : null"
        >
          {{ category.name }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { BLOG_CATEGORIES, blogCategoryPath } from '@/constants/blogCategories'

defineProps({
  // Slug of the category to highlight; empty highlights All.
  active: { type: String, default: '' },
})

// On phones the nav is a sideways-scrolling row. Scroll the selected pill
// into the middle of the row so it isn't hidden off-screen on page load.
const nav = useTemplateRef('nav')
onMounted(() => {
  const el = nav.value
  const pill = el?.querySelector('.bcat-nav__link.active')
  if (!el || !pill || el.scrollWidth <= el.clientWidth) return
  el.scrollLeft = pill.offsetLeft - (el.clientWidth - pill.offsetWidth) / 2
})
</script>

<style scoped>
/* Wraps onto two lines on desktop so every category is visible without
   horizontal scrolling (a mouse wheel can't scroll sideways). Phones and
   tablets get a single swipeable row instead. */
.bcat-nav {
  overflow: visible;
}

.bcat-nav::-webkit-scrollbar {
  display: none;
}

.bcat-nav__list {
  display: flex;
  gap: var(--space-2);
  list-style: none;
  margin: 0;
  padding: 2px 0;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .bcat-nav {
    position: relative;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .bcat-nav__list {
    flex-wrap: nowrap;
    white-space: nowrap;
  }
}

.bcat-nav__link {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 14px;
  border: 1px solid var(--border-light);
  border-radius: var(--r-full);
  background: #fff;
  font-size: 13.5px;
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
  text-decoration: none;
  transition:
    background 140ms ease,
    color 140ms ease,
    border-color 140ms ease;
}

.bcat-nav__link:hover {
  border-color: var(--violet-300);
  color: var(--violet-600);
}

/* Light fill, not solid violet, so the selected filter doesn't compete
   with the solid primary CTA in the navbar. */
.bcat-nav__link.active {
  background: var(--bg-violet-50);
  border-color: var(--violet-300);
  color: var(--violet-600);
}
</style>
