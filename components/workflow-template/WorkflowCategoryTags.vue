<template>
  <WorkflowCategoryTag v-for="category in leadingTags" :key="category.slug" :category="category" />
  <!-- The last tag and the "+N" chip share a row, so the chip never takes one of its own. -->
  <span v-if="lastTag" class="tag-group">
    <WorkflowCategoryTag :category="lastTag" />
    <FTooltip v-if="hiddenTags.length" :text="hiddenTagNames" class="tag-group__more">
      <FTag tabindex="0" role="note" :aria-label="`${hiddenTags.length} more: ${hiddenTagNames}`">
        +{{ hiddenTags.length }}
      </FTag>
    </FTooltip>
  </span>
</template>

<script setup>
import FTag from '@/components/UI/FTag.vue'
import FTooltip from '@/components/UI/FTooltip.vue'
import WorkflowCategoryTag from '@/components/workflow-template/WorkflowCategoryTag.vue'

const props = defineProps({
  // e.g. [{slug: "approvals", name: "Approvals"}]
  categories: { type: Array, required: true },
  // More tags than this collapse into a "+N" chip. Two keep a card's tags within two rows.
  maxTags: { type: Number, default: 3 },
})

const shownTags = computed(() => props.categories.slice(0, props.maxTags))
const leadingTags = computed(() => shownTags.value.slice(0, -1))
const lastTag = computed(() => shownTags.value.at(-1))
const hiddenTags = computed(() => props.categories.slice(props.maxTags))
const hiddenTagNames = computed(() => hiddenTags.value.map((category) => category.name).join(', '))
</script>

<style scoped>
.tag-group {
  display: inline-flex;
  gap: var(--space-2);
  max-width: 100%;
}

.tag-group__more {
  flex: none;
  cursor: pointer;
}
</style>
