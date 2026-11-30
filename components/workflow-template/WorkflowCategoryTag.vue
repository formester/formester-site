<template>
  <FTooltip :text="category.name" when-cut-off>
    <FTag :to="workflowCategoryUrl(category.slug)">{{ category.name }}</FTag>
  </FTooltip>
</template>

<script setup>
import FTag from '@/components/UI/FTag.vue'
import FTooltip from '@/components/UI/FTooltip.vue'
import { workflowCategoryUrl } from '@/utils/getWorkflowTemplates'

defineProps({
  // e.g. {slug: "approvals", name: "Approvals"}
  category: { type: Object, required: true },
})
</script>
