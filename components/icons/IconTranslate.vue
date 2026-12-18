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
    <path d="M3 6h11" />
    <path d="M8.5 4v2" />
    <path d="M5 6c0 4 3 7 6 8" />
    <path d="M11 9c-1 4-4 6-8 7" />
    <path d="m13 21 4-9 4 9" />
    <path d="M14.5 18h5" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 1.8 },
})
</script>
