<template>
  <div class="formbuilder__features accordion accordion-flush">
    <div
      v-for="(category, index) in groupedFeatures"
      :key="slugify(category?.name || `cat-${index}`)"
      class="category__group accordion-item"
    >
      <h3
        class="category__name accordion-header"
        :id="`${slugify(category.name)}-header`"
      >
        <button
          class="accordion-button"
          :class="{ collapsed: openIndex !== index }"
          type="button"
          :aria-expanded="openIndex === index ? 'true' : 'false'"
          :aria-controls="`${slugify(category.name)}-panel`"
          @click="toggle(index, $event)"
        >
          {{ category.name }}
        </button>
      </h3>

      <div
        :id="`${slugify(category.name)}-panel`"
        class="accordion-collapse"
        :class="openIndex === index ? 'show' : 'collapse'"
        role="region"
        :aria-labelledby="`${slugify(category.name)}-header`"
      >
        <div class="accordion-body d-flex">
          <!-- use camelCase slot prop -->
          <slot :categoryFeatures="category.features" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  groupedFeatures: {
    type: Array,
    required: true
  },
  // if true, only one section open at a time
  exclusive: {
    type: Boolean,
    default: true
  },
  // which panel is open by default (0 = first, -1 = none)
  initialOpenIndex: {
    type: Number,
    default: 0
  }
})

import { nextTick, ref, watch } from 'vue'
const openIndex = ref(props.initialOpenIndex)

watch(
  () => props.initialOpenIndex,
  (v) => { openIndex.value = v }
)

/**
 * Opens or closes a category; an opened one is scrolled to just under the nav bar.
 * @param {number} i e.g. 3
 * @param {MouseEvent} event the click on the category's header button
 */
async function toggle(i, event) {
  const isOpening = openIndex.value !== i
  openIndex.value = isOpening ? i : -1
  if (isOpening) await scrollHeaderBelowNav(event.currentTarget)
}

/**
 * Scrolls the header to the top of the screen once the panel that was open has collapsed.
 * Without this, a shorter page leaves the clicked header far above or below the screen.
 * @param {HTMLElement} header the category's header button, e.g. the "Quiz Features" button
 */
async function scrollHeaderBelowNav(header) {
  await nextTick()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  header.scrollIntoView({ block: 'start', behavior: prefersReducedMotion ? 'auto' : 'smooth' })
}

function slugify(title = '') {
  return String(title)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
}
</script>

<style scoped>
.formbuilder__features {
  border: 1px solid #eaecf0;
}

.category__name {
  font-size: 16px;
  line-height: 24px;
}

.category__name .accordion-button {
  /* room for the floating nav bar when a header is scrolled to the top */
  scroll-margin-top: 96px;
  background-color: #f9fafb;
  font-weight: 500;
}

/* keep Bootstrap-like behavior without JS */
.accordion-collapse.collapse {
  display: none;
}
.accordion-collapse.show {
  display: block;
}

.accordion-body {
  padding: 0;
}

.accordion-button:not(.collapsed) {
  color: inherit;
  box-shadow: none;
}

.accordion-button:focus {
  box-shadow: none;
}

.accordion-button:after {
  /* same caret icon */
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23212529'><path fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/></svg>") !important;
}
</style>
