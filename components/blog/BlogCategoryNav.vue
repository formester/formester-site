<template>
  <nav class="bcat-nav" aria-label="Blog categories">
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

.bcat-nav__link.active {
  background: var(--violet-500);
  border-color: var(--violet-500);
  color: #fff;
}
</style>
