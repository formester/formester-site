<template>
  <section class="tmpl-detail__hero" :class="{ 'tmpl-detail__hero--clear-navbar': clearNavbar }">
    <div class="tmpl-detail__hero-inner">

      <div class="tmpl-detail__preview-col">
        <slot name="preview">
          <!-- A form a workflow template uses shows the workflow too, opening on the form. -->
          <WorkflowTemplatePreview
            v-if="workflow"
            ref="workflowPreviewRef"
            v-model:tab="workflowTab"
            :graph="workflow.graph"
            :form="workflow.formTemplate"
            form-first
          />
          <TemplatePreviewPanel
            v-else
            ref="previewPanelRef"
            :pdf-data="pdfData"
            :survey-url="template.surveyUrl"
          />
        </slot>
      </div>

      <div class="tmpl-detail__info-col">

        <!-- Breadcrumb -->
        <nav class="tmpl-detail__breadcrumb" aria-label="breadcrumb">
          <NuxtLink :to="`${basePath}/`" class="tmpl-detail__bc-link">{{ rootLabel }}</NuxtLink>
          <span class="tmpl-detail__bc-sep" aria-hidden="true">›</span>
          <NuxtLink
            v-if="template.category?.slug"
            :to="`${basePath}/categories/${template.category.slug}/`"
            class="tmpl-detail__bc-link"
          >{{ template.category.name }}</NuxtLink>
          <span v-else class="tmpl-detail__bc-text">Templates</span>
        </nav>

        <!-- Title -->
        <h1 class="tmpl-detail__title">{{ template.name }}</h1>

        <!-- Description + Read more -->
        <div v-if="template.description" class="tmpl-detail__desc-wrap">
          <p
            class="tmpl-detail__desc"
            :class="{ 'tmpl-detail__desc--clamped': !descExpanded }"
            :style="{ '--desc-lines': descriptionLines }"
          >{{ template.description }}</p>
          <button
            v-if="isDescLong"
            class="tmpl-detail__desc-toggle"
            :class="{ expanded: descExpanded }"
            @click="descExpanded = !descExpanded"
          >
            {{ descExpanded ? 'Read less' : 'Read more' }}
            <IconChevronDown />
          </button>
        </div>

        <!-- Metadata chips -->
        <slot name="meta">
          <div v-if="hasAnyMeta" class="tmpl-detail__meta">
            <span v-if="template.category?.name" class="tmpl-detail__chip tmpl-detail__chip--violet">
              <IconDocument />
              {{ template.category.name }}
            </span>
            <span v-if="template.fieldCount" class="tmpl-detail__chip">
              <IconListLines />
              {{ template.fieldCount }} {{ template.fieldCount === 1 ? 'Field' : 'Fields' }}
            </span>
            <span v-if="template.sectionCount" class="tmpl-detail__chip">
              <IconLayout />
              {{ template.sectionCount }} {{ template.sectionCount === 1 ? 'Section' : 'Sections' }}
            </span>
            <span v-if="template.estimatedSeconds" class="tmpl-detail__chip">
              <IconClock />
              {{ formattedTime }}
            </span>
          </div>
        </slot>

        <!-- CTA group -->
        <div class="tmpl-detail__cta-group">
          <slot name="actions">
            <FButton size="lg" class="tmpl-detail__cta-full" @click="redirectTo">
              <IconCopy :size="17" />
              Use Template
            </FButton>
            <FButton size="lg" variant="violet-text" class="tmpl-detail__cta-full" @click="openPreviewModal">
              <IconEye :size="15" />
              {{ previewButtonLabel }}
            </FButton>
          </slot>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import FButton              from '@/components/UI/FButton.vue'
import TemplatePreviewPanel from './TemplatePreviewPanel.vue'
import WorkflowTemplatePreview from '@/components/workflow-template/WorkflowTemplatePreview.vue'
import IconDocument     from '@/components/icons/Document.vue'
import IconListLines    from '@/components/icons/ListLines.vue'
import IconLayout       from '@/components/icons/Layout.vue'
import IconClock        from '@/components/icons/Clock.vue'
import IconChevronDown  from '@/components/icons/ChevronDown.vue'
import IconCopy         from '@/components/icons/Copy.vue'
import IconEye          from '@/components/icons/Eye.vue'

const props = defineProps({
  template: { type: Object, required: true },
  pdfData:  { type: Object, default: null },
  // The workflow template that comes with this form, e.g. {slug, name, graph, formTemplate}; null when none.
  workflow: { type: Object, default: null },
  // The breadcrumb's first link and the root of its category link, e.g. "Workflow Templates" and "/workflow-templates".
  rootLabel: { type: String, default: 'Form Templates' },
  basePath:  { type: String, default: '/templates' },
  // Lines of description shown before Read more, e.g. 6 on workflow template pages.
  descriptionLines: { type: Number, default: 8 },
  // Starts the hero below the fixed navbar on tablets and phones, e.g. on workflow template pages.
  clearNavbar: { type: Boolean, default: false },
})

const config = useRuntimeConfig()

// About how many characters fit on one line of the info column; 8 lines keeps the form pages' 400.
const CHARS_PER_LINE = 50
const descExpanded = ref(false)
const isDescLong = computed(
  () => (props.template.description?.length ?? 0) > props.descriptionLines * CHARS_PER_LINE
)

const previewPanelRef = useTemplateRef('previewPanelRef')
const workflowPreviewRef = useTemplateRef('workflowPreviewRef')
// The open tab of the workflow preview, "form" or "workflow"; the preview button is named after it.
const workflowTab = ref('form')
const PREVIEW_BUTTON_LABELS = { form: 'Preview full form', workflow: 'Preview the workflow' }
const previewButtonLabel = computed(() => PREVIEW_BUTTON_LABELS[props.workflow ? workflowTab.value : 'form'])

const hasAnyMeta = computed(() =>
  !!(props.template.category?.name || props.template.fieldCount || props.template.sectionCount || props.template.estimatedSeconds)
)

const formattedTime = computed(() => {
  const secs = props.template.estimatedSeconds
  if (!secs) return ''
  if (secs < 60) return `~${secs}s`
  const mins = Math.round(secs / 60)
  return `~${mins} min`
})

function redirectTo() {
  // Guest mode: mint a guest workspace seeded from this template, straight into the builder.
  window.open(
    `${config.public.appUrl}/guest_sessions?template_id=${props.template.id}`,
    '_blank',
  )
}

function openPreviewModal() {
  if (props.workflow) {
    workflowPreviewRef.value?.openPreview()
  } else {
    previewPanelRef.value?.openModal()
  }
}
</script>

<style scoped>
.tmpl-detail__hero {
  padding-bottom: var(--space-8);
  background: var(--bg-primary);
}

.tmpl-detail__hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 40px 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 52px;
  margin-top: 40px;
}

@media (max-width: 767px) {
  .tmpl-detail__hero-inner {
    margin-top: 0;
    padding-top: 24px !important;
  }
}

/* ── Preview column ── */
.tmpl-detail__preview-col {
  position: sticky;
  top: 80px;
  align-self: start;
  min-width: 0;
}

/* ── Info column ── */
.tmpl-detail__info-col {
  position: sticky;
  top: 80px;
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding-top: 2px;
  min-width: 0;
}

/* Breadcrumb */
.tmpl-detail__breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
}

.tmpl-detail__bc-link {
  color: var(--violet-500);
  text-decoration: none;
  font-size: var(--fs-sm);
}

.tmpl-detail__bc-link:hover {
  text-decoration: underline;
}

.tmpl-detail__bc-sep {
  color: var(--fg-muted);
}

.tmpl-detail__bc-text {
  color: var(--fg-2);
}

/* Title */
.tmpl-detail__title {
  font-size: 28px;
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  line-height: 1.2;
  letter-spacing: -0.025em;
  margin: 0;
}

/* Description */
.tmpl-detail__desc-wrap {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.tmpl-detail__desc {
  font-size: var(--fs-sm);
  color: var(--fg-2);
  line-height: var(--lh-md);
  margin: 0;
}

.tmpl-detail__desc--clamped {
  display: -webkit-box;
  -webkit-line-clamp: var(--desc-lines, 8);
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tmpl-detail__desc-toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  margin-top: 6px;
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-primary);
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
  color: var(--violet-600);
  cursor: pointer;
  transition: color 120ms;
}

.tmpl-detail__desc-toggle:hover {
  color: var(--violet-700);
}

.tmpl-detail__desc-toggle :deep(svg) {
  transition: transform 200ms;
}

.tmpl-detail__desc-toggle.expanded :deep(svg) {
  transform: rotate(180deg);
}

/* Metadata chips */
.tmpl-detail__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.tmpl-detail__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 10px;
  border-radius: 9999px;
  border: 1px solid var(--border-light);
  background: var(--bg-grey-50);
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
  color: var(--fg-strong);
}

.tmpl-detail__chip--violet {
  background: var(--violet-50);
  color: var(--violet-700);
  border-color: var(--violet-100);
}

/* Social proof */
.tmpl-detail__social-proof {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border-light);
}

.tmpl-detail__avatars {
  display: flex;
}

.tmpl-detail__avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid #fff;
  margin-left: -6px;
  font-size: var(--fs-tiny);
  font-weight: var(--fw-bold);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tmpl-detail__avatars .tmpl-detail__avatar:first-child {
  margin-left: 0;
}

.tmpl-detail__social-text {
  font-size: var(--fs-xs);
  color: var(--fg-3);
}

/* CTA group */
.tmpl-detail__cta-group {
  display: flex;
  flex-direction: column;
  margin-top: var(--space-4);
  gap: 10px;
}

.tmpl-detail__cta-full {
  width: 100%;
  justify-content: center;
}

/* ── Responsive ── */
@media (max-width: 1024px) {
  .tmpl-detail__hero-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;
    padding: 32px 20px 0;
  }

  .tmpl-detail__info-col {
    position: relative;
    top: auto;
    order: -1;
  }

  .tmpl-detail__preview-col {
    position: static;
    top: auto;
  }

  /* ~70px fixed navbar (12px offset + its height) + 24px gap. !important beats the 767px rule above. */
  .tmpl-detail__hero--clear-navbar .tmpl-detail__hero-inner {
    margin-top: 0;
    padding-top: 96px !important;
  }
}

</style>
