<template>
  <template v-for="(part, index) in parts" :key="index">
    <NuxtLink v-if="part.href" :to="part.href" class="jot-link">{{ part.text }}</NuxtLink>
    <strong v-else-if="part.strong">{{ part.strong }}</strong>
    <template v-else>{{ part }}</template>
  </template>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // e.g. ['Read the ', { text: 'docs', href: '/docs/' }, ', then click ', { strong: 'Save' }, '.']
  content: { type: [String, Array], required: true },
})

const parts = computed(() => [props.content].flat())
</script>

<style scoped>
.jot-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.jot-link:hover {
  color: var(--violet-500);
}
</style>
