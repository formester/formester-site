<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="13.5" cy="6.5" r="2.5" />
    <circle cx="19" cy="13" r="2.5" />
    <circle cx="5" cy="13" r="2.5" />
    <circle cx="13.5" cy="19" r="2.5" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 1.8 },
})
</script>
