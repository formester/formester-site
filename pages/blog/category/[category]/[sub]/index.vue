<template>
  <BlogCategoryListing :key="route.path" :category-slug="route.params.category" :subcategory-slug="route.params.sub" />
</template>

<script setup>
const route = useRoute()
</script>
