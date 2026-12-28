<template>
  <div class="container py-5">
    <div class="row px-0">
      <div class="heading d-flex flex-column align-items-center text-center">
        <SectionTitle :heading="title" />
        <p class="hero__subheading" v-if="description">
          {{ description }}
        </p>
      </div>
      <div
        v-if="hasCategories"
        class="template-section__categories"
        role="tablist"
        :aria-label="m.templateSection.categories"
      >
        <button
          v-for="category in resolvedCategories"
          :key="category.id"
          type="button"
          role="tab"
          class="template-section__chip"
          :class="{ active: activeCategoryId === category.id }"
          :aria-selected="activeCategoryId === category.id"
          @click="activeCategoryId = category.id"
        >
          {{ category.label }}
        </button>
      </div>
      <!-- v-show, not v-if: keeps every category's template cards and links in the HTML for search engines. -->
      <template v-if="hasCategories">
        <div
          v-for="category in resolvedCategories"
          :key="category.id"
          v-show="activeCategoryId === category.id"
          role="tabpanel"
          class="templates py-3"
        >
          <TemplateCard
            v-for="template in category.templates"
            :key="`${category.id}-${template.slug}`"
            :template="template"
            :category-label="category.label"
            @preview="openPreview"
          />
        </div>
      </template>
      <div v-else-if="templates?.length" class="templates py-3">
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
import getTemplatesAndCategories, { getRandomTemplates } from '@/utils/getTemplatesAndCategories'
import { toTemplateCard } from '@/utils/listingData'

const m = useMessages()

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
  categories: {
    type: Array,
    default: () => [],
  },
})

// Extract specific template slugs if provided
const specificSlugs = props.specificTemplate?.length > 0
  ? props.specificTemplate.map(template => template.text)
  : null

const categorySlugsKey = props.categories?.length > 0
  ? props.categories.map(cat => `${cat.id}:${(cat.slugs || []).join(',')}`).join('|')
  : ''

// Get templates from cached data (no API calls)
const cacheKey = categorySlugsKey
  ? `templates-categories-${categorySlugsKey}`
  : specificSlugs?.length
    ? `templates-${props.slug}-${specificSlugs.join(',')}`
    : `templates-${props.slug}`

const { data: templatePayload } = await useAsyncData(
  cacheKey,
  async () => {
    try {
      if (props.categories?.length > 0) {
        const { templates: allTemplates } = await getTemplatesAndCategories()
        const bySlug = new Map(allTemplates.map(template => [template.slug, template]))
        const groups = props.categories
          .map((cat) => ({
            id: cat.id,
            templates: (cat.slugs || []).map(slug => bySlug.get(slug)).filter(Boolean).map(toTemplateCard),
          }))
          .filter(cat => cat.templates.length > 0)
        return { categories: groups, templates: [] }
      }

      const list = await getRandomTemplates(3, props.slug, specificSlugs)
      return { categories: [], templates: list }
    } catch (err) {
      console.error(err)
      return { categories: [], templates: [] }
    }
  },
  { default: () => ({ categories: [], templates: [] }) }
)

// Labels come from the props, not the cached payload: pages in other languages share the cache key.
const resolvedCategories = computed(() =>
  (templatePayload.value?.categories || []).map((cat) => ({
    ...cat,
    label: props.categories.find((c) => c.id === cat.id)?.label,
  })),
)
const templates = computed(() => templatePayload.value?.templates || [])
const hasCategories = computed(() => resolvedCategories.value.length > 0)
const activeCategoryId = ref(resolvedCategories.value[0]?.id ?? null)

watch(resolvedCategories, (groups) => {
  if (groups.length && !groups.some(cat => cat.id === activeCategoryId.value)) {
    activeCategoryId.value = groups[0].id
  }
})
</script>

<style>
.template-section__categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2, 8px);
  margin-top: 16px;
  margin-bottom: 12px;
  padding: 2px 0;
}

.template-section__chip {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 14px;
  border: 1px solid var(--border-light, #eaecf0);
  border-radius: var(--r-full, 999px);
  background: #fff;
  font-size: 13.5px;
  font-weight: var(--fw-semibold, 600);
  color: var(--fg-2, #475467);
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 140ms ease,
    color 140ms ease,
    border-color 140ms ease;
}

.template-section__chip:hover {
  border-color: var(--violet-300, #d6bbfb);
  color: var(--violet-600, #6941c6);
}

/* Light secondary fill, matching BlogCategoryNav, so active chips don't compete with primary CTAs. */
.template-section__chip.active {
  background: var(--bg-violet-50, #f9f5ff);
  border-color: var(--violet-300, #d6bbfb);
  color: var(--violet-600, #6941c6);
}

@media (max-width: 768px) {
  .template-section__categories {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .template-section__categories::-webkit-scrollbar {
    display: none;
  }
}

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
