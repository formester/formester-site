<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" />
    <polyline points="8 12 11 15 16 9" :stroke="checkColor" />
  </svg>
</template>

<script setup>
// A filled circle in the text colour with a check cut out in `checkColor`.
defineProps({
  size: { type: [Number, String], default: 24 },
  checkColor: { type: String, default: '#7c3aed' },
})
</script>
