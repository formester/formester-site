<template>
  <div class="markdown-content" v-html="processedContent"/>
</template>

<script>
import { marked } from 'marked'

export default {
  props: {
    content: {
      type: String,
      required: true,
    },
  },
  computed: {
    processedContent() {
      return marked(this.content)
    },
  },
}
</script>

<style>
.markdown-content a {
    color: var(--violet-500);
    text-decoration: underline;
    text-underline-offset: 2px;
}

.markdown-content a:hover {
    color: var(--violet-600);
}
</style>
