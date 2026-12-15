<template>
  <div class="tmpl-detail">

    <div ref="stickyHeaderRef" class="tmpl-detail__sticky-header" :style="{ '--hero-h': heroHeight + 'px' }">
      <div ref="heroWrapRef">
        <slot name="hero">
          <TemplateHero :template="template" :pdf-data="pdfData" :workflow="workflow" :clear-navbar="clearNavbar" />
        </slot>
      </div>

      <TemplateTabNav v-if="template.tabs?.length" :tabs="template.tabs" :active-tab-id="activeTabId"
        @update:active-tab-id="activeTabId = $event" />
    </div>

    <TemplateTabContent :template="template" :active-tab-id="activeTabId" :scroll-offset="contentScrollOffset" />

  </div>
</template>

<script setup>
import TemplateHero from './TemplateHero.vue'
import TemplateTabNav from './TemplateTabNav.vue'
import TemplateTabContent from './TemplateTabContent.vue'

const props = defineProps({
  template: { type: Object, required: true },
  pdfData: { type: Object, default: null },
  // The workflow template that comes with this form, shown as a Workflow tab in the preview; null when none.
  workflow: { type: Object, default: null },
  categories: { type: [Object, Array], default: () => ({}) },
  showcaseTabs: { type: Array, default: () => [] },
  hasCustomShowcase: { type: Boolean, default: false },
  moreTemplatesTitle: { type: Array, default: () => [] },
  moreTemplatesDescription: { type: String, default: '' },
  showMoreTemplates: { type: Boolean, default: true },
  // Passed to the default hero: starts it below the fixed navbar on tablets and phones.
  clearNavbar: { type: Boolean, default: false },
})

const activeTabId = ref(props.template.tabs?.[0]?.id ?? null)

const heroWrapRef = useTemplateRef('heroWrapRef')
const stickyHeaderRef = useTemplateRef('stickyHeaderRef')
const heroHeight = ref(0)
const stickyHeaderHeight = ref(0)

// visible sticky height = total sticky height - hidden hero portion + 80px site navbar
const contentScrollOffset = computed(() => stickyHeaderHeight.value - heroHeight.value + 80)

onMounted(() => {
  const ro = new ResizeObserver(([entry]) => {
    heroHeight.value = entry.contentRect.height
  })
  const roSticky = new ResizeObserver(([entry]) => {
    stickyHeaderHeight.value = entry.contentRect.height
  })
  if (heroWrapRef.value) ro.observe(heroWrapRef.value)
  if (stickyHeaderRef.value) roSticky.observe(stickyHeaderRef.value)
  onBeforeUnmount(() => { ro.disconnect(); roSticky.disconnect() })
})
</script>

<style scoped>
.tmpl-detail {
  /* consumed by TemplateHero via CSS custom property cascade */
  --hero-top-pad: 6rem;
}

.tmpl-detail__sticky-header {
  position: sticky;
  /* stick when hero has scrolled fully out; 80px = site navbar height */
  top: calc(-1 * var(--hero-h, 0px) + 80px);
  z-index: 20;
  background: var(--bg-primary);
}
</style>
