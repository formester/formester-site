<template>
  <template v-for="(part, index) in splitLinks(text)" :key="index">
    <a v-if="part.href" :href="part.href">{{ part.text }}</a>
    <template v-else>{{ part.text }}</template>
  </template>
</template>

<script setup>
import { splitLinks } from '~/i18n/pageText.js'

// Text with Markdown links, without a wrapper, so it fits inside any <p>.
// Links are child component elements: style them with :deep(a).
defineProps({
  text: { type: String, required: true },
})
</script>
