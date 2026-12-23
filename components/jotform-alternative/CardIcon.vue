<template>
  <span class="jot-icon"><component :is="icon" :size="22" /></span>
</template>

<script setup>
defineProps({
  icon: { type: Object, required: true },
})
</script>

<style scoped>
.jot-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: var(--space-4);
  border-radius: var(--r-lg);
  background: var(--violet-50);
  color: var(--violet-600);
}
</style>
