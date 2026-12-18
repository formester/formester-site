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
    <path d="M12 2c2.5 2 4 5 4 8a8 8 0 0 1-1.5 4.5L12 17l-2.5-2.5A8 8 0 0 1 8 10c0-3 1.5-6 4-8Z" />
    <circle cx="12" cy="10" r="2" />
    <path d="M9 17l-2 4 4-1" />
    <path d="M15 17l2 4-4-1" />
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 2 },
})
</script>
