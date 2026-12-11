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
          ref="headerButtons"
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
  // CSS selector of a sticky bar the opened header must stay clear of, e.g. ".formbuilder__logo-container"
  stickyHeaderSelector: {
    type: String,
    default: ''
  },
  // which panel is open by default (0 = first, -1 = none)
  initialOpenIndex: {
    type: Number,
    default: 0
  }
})

import { nextTick, ref, useTemplateRef, watch } from 'vue'
const openIndex = ref(props.initialOpenIndex)
const headerButtons = useTemplateRef('headerButtons')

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
 * Opens a category (keeps it open if it already is) and scrolls its header just under the sticky bars.
 * @param {number} i e.g. 0 for "Usage limits"
 */
async function openAndScrollTo(i) {
  openIndex.value = i
  await scrollHeaderBelowNav(headerButtons.value[i])
}

defineExpose({ openAndScrollTo })

const NAV_BAR_OFFSET_PX = 96
const GAP_BELOW_STICKY_PX = 12

/**
 * Pixels from the top of the screen that the opened header must stay below: the nav bar, or the sticky bar under it.
 * @returns {number} e.g. 244 when a 146px sticky bar is pinned at 86px
 */
function headerTopOffset() {
  const sticky = props.stickyHeaderSelector && document.querySelector(props.stickyHeaderSelector)
  if (!sticky) return NAV_BAR_OFFSET_PX
  const stickyBottom = parseFloat(getComputedStyle(sticky).top) + sticky.offsetHeight
  return Math.max(NAV_BAR_OFFSET_PX, stickyBottom + GAP_BELOW_STICKY_PX)
}

/**
 * Scrolls the header just below the sticky bars in the same frame the previous panel collapses.
 * It is instant on purpose: the site sets `scroll-behavior: smooth`, and a smooth scroll leaves the
 * header out of view for about a second while the shorter page settles.
 * @param {HTMLElement} header the category's header button, e.g. the "Quiz Features" button
 */
async function scrollHeaderBelowNav(header) {
  await nextTick()
  const top = header.getBoundingClientRect().top + window.scrollY - headerTopOffset()
  window.scrollTo({ top, behavior: 'instant' })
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
