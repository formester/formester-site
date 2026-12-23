<template>
  <StickyStepsSection
    :badge="badge"
    :heading="heading"
    :description="intro"
    :buttons="buttons"
    :steps="steps"
    background="var(--bg-violet-25)"
  >
    <template #body="{ step }"><JotformAlternativeRichText :content="step.description" /></template>
    <template #visual="{ step }"><JotformAlternativeMoveVisual v-bind="step.visual" /></template>
  </StickyStepsSection>
</template>

<script setup>
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'

defineProps({
  badge: { type: String, required: true },
  heading: { type: String, required: true },
  intro: { type: String, required: true },
  // StickyStepsSection buttons
  buttons: { type: Array, default: () => [] },
  // { title, description: RichText content, visual: MoveVisual props }
  steps: { type: Array, required: true },
})
</script>
