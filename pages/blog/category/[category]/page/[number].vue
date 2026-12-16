<template>
  <BlogCategoryListing :key="route.path" :category-slug="route.params.category" :page="route.params.number" />
</template>

<script setup>
const route = useRoute()
</script>
