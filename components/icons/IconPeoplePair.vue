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
    <path d="M9 11a4 4 0 1 0-3-7" />
    <path d="M5 21v-4a4 4 0 0 1 4-4h2" />
    <path d="M16 11a4 4 0 1 1 3-7" />
    <path d="M19 21v-4a4 4 0 0 0-4-4h-2" />
    <circle cx="12" cy="14" r="1" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 1.8 },
})
</script>
