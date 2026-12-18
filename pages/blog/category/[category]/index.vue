<template>
  <BlogCategoryListing :key="route.path" :category-slug="route.params.category" />
</template>

<script setup>
const route = useRoute()
</script>
