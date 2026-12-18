<template>
  <div class="container py-5">
    <div class="row px-0">
      <div class="heading d-flex flex-column align-items-center text-center">
        <SectionTitle :heading="title" />
        <p class="hero__subheading" v-if="description">
          {{ description }}
        </p>
      </div>
      <div v-if="templates?.length" class="templates py-3">
        <TemplateCard
          v-for="(template, idx) in templates"
          :key="idx"
          :template="template"
          @preview="openPreview"
        />
      </div>
      <TemplatePreviewModal :is-open="!!previewUrl" :survey-url="previewUrl || ''" @close="closePreview" />
      <div class="d-flex align-items-center justify-content-center mt-4">
        <NuxtLink :to="button.link" custom v-slot="{ href, navigate }">
          <FButton :href="href" variant="secondary" @click="navigate">{{ button.text }}</FButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import FButton from '@/components/UI/FButton.vue'
import TemplateCard from '@/components/template/TemplateCard.vue'
import TemplatePreviewModal from '@/components/v2/template/TemplatePreviewModal.vue'
import { getRandomTemplates } from '@/utils/getTemplatesAndCategories'

const previewUrl = ref(null)
function openPreview(template) {
  previewUrl.value = template.surveyUrl
  document.body.style.overflow = 'hidden'
}
function closePreview() {
  previewUrl.value = null
  document.body.style.overflow = ''
}

const props = defineProps({
  slug: {
    type: String,
    default: '',
  },
  title: {
    type: Array,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  button: {
    type: Object,
    required: true,
  },
  specificTemplate: {
    type: Array,
    default: () => [],
  },
})

// Extract specific template slugs if provided
const specificSlugs = props.specificTemplate?.length > 0
  ? props.specificTemplate.map(template => template.text)
  : null

// Get templates from cached data (no API calls)
const cacheKey = specificSlugs?.length
  ? `templates-${props.slug}-${specificSlugs.join(',')}`
  : `templates-${props.slug}`

const { data: templates } = await useAsyncData(
  cacheKey,
  async () => {
    try {
      return await getRandomTemplates(3, props.slug, specificSlugs)
    } catch (err) {
      console.error(err)
      return []
    }
  }
)
</script>

<style>
.templates {
  /* padding: 24px; */
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-auto-rows: min-content;
  gap: 24px;
}

@media (max-width: 991px) {
  .templates {
    grid-template-columns: 1fr;
  }
}
</style>
