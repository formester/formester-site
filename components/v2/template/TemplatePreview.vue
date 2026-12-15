<template>
  <div class="preview">
    <!-- A browser tab strip: each preview is a tab, and the open one joins the content below it. -->
    <div class="preview__strip">
      <span class="preview__dots" aria-hidden="true">
        <span class="preview__dot preview__dot--red"></span>
        <span class="preview__dot preview__dot--yellow"></span>
        <span class="preview__dot preview__dot--green"></span>
      </span>
      <WorkflowPreviewTabs
        v-model="active"
        :tabs="tabs"
        id-prefix="preview"
        :style="{ '--tab-surface': tabSurface }"
      />
      <TemplatePreviewDeviceSwitcher v-if="active === 'form'" v-model="device" class="preview__devices" />
    </div>

    <div
      v-if="graph"
      v-show="active === 'workflow'"
      id="preview-panel-workflow"
      role="tabpanel"
      aria-labelledby="preview-tab-workflow"
    >
      <WorkflowDiagram :graph="graph" :form-name="form?.name" />
    </div>
    <div
      v-if="form"
      v-show="active === 'form'"
      id="preview-panel-form"
      role="tabpanel"
      aria-labelledby="preview-tab-form"
      class="preview__form"
    >
      <!-- Tablet and phone narrow the form on the grey canvas; the frame keeps its size. -->
      <div class="preview__form-column" :class="`preview__form-column--${device}`">
        <TemplatePreviewIframe :survey-url="form.surveyUrl" :active-device="device" />
      </div>
    </div>
    <div
      v-if="pdfPages.length"
      v-show="active === 'pdf'"
      id="preview-panel-pdf"
      role="tabpanel"
      aria-labelledby="preview-tab-pdf"
    >
      <TemplatePdfPreviewWrap :images="pdfPages" class="preview__pdf" @expand="isGalleryOpen = true" />
    </div>

    <TemplateFullscreenGallery :images="pdfPages" :is-open="isGalleryOpen" @close="isGalleryOpen = false" />

    <TemplatePreviewModal
      :is-open="isModalOpen"
      label="Template preview"
      :banner-text="BANNER_TEXTS[active]"
      @close="closeModal"
    >
      <template #tabs>
        <WorkflowPreviewTabs
          v-model="active"
          :tabs="modalTabs"
          id-prefix="modal-preview"
          :style="{ '--tab-surface': TAB_SURFACES[active] }"
        />
      </template>

      <div
        v-if="graph"
        v-show="active === 'workflow'"
        id="modal-preview-panel-workflow"
        role="tabpanel"
        aria-labelledby="modal-preview-tab-workflow"
        class="preview-modal__panel"
      >
        <WorkflowDiagram :graph="graph" :form-name="form?.name" fill />
      </div>
      <div
        v-if="form"
        v-show="active === 'form'"
        id="modal-preview-panel-form"
        role="tabpanel"
        aria-labelledby="modal-preview-tab-form"
        class="preview-modal__panel"
      >
        <iframe :src="form.surveyUrl" class="preview-modal__iframe" loading="lazy" title="Full form preview" />
      </div>
    </TemplatePreviewModal>
  </div>
</template>

<script>
// The page's preview button is named after the open tab, e.g. "Preview the PDF".
export const PREVIEW_BUTTON_LABELS = {
  form: 'Preview full form',
  pdf: 'Preview the PDF',
  workflow: 'Preview the workflow',
}
</script>

<script setup>
import TemplateFullscreenGallery from '@/components/v2/template/TemplateFullscreenGallery.vue'
import TemplatePdfPreviewWrap from '@/components/v2/template/TemplatePdfPreviewWrap.vue'
import TemplatePreviewDeviceSwitcher from '@/components/v2/template/TemplatePreviewDeviceSwitcher.vue'
import TemplatePreviewIframe from '@/components/v2/template/TemplatePreviewIframe.vue'
import TemplatePreviewModal from '@/components/v2/template/TemplatePreviewModal.vue'
import WorkflowDiagram from '@/components/workflow-template/WorkflowDiagram.vue'
import WorkflowPreviewTabs from '@/components/workflow-template/WorkflowPreviewTabs.vue'

const props = defineProps({
  // The workflow's `graph`, e.g. {nodes: [...], edges: [...]}; null when the template has no workflow.
  graph: { type: Object, default: null },
  // The form, e.g. {name: "Expense claim form", surveyUrl: "https://app.formester.com/f/abc"}; null when none.
  form: { type: Object, default: null },
  // The form's PDF template from `pdfTemplates`, e.g. {slug, previewImages: [{image: {url, width, height}}]}; null when none.
  pdfData: { type: Object, default: null },
  // The order of the tabs; a tab shows only when the template has it, e.g. ["form", "pdf", "workflow"]
  tabOrder: { type: Array, default: () => ['workflow', 'form', 'pdf'] },
})

const TABS = {
  workflow: { id: 'workflow', label: 'Workflow', icon: 'workflow' },
  form: { id: 'form', label: 'Form', icon: 'file-text' },
  pdf: { id: 'pdf', label: 'PDF', icon: 'file-type' },
}
// The open tab takes the colour of what it shows: the diagram's grey canvas, or the white form or PDF page.
const TAB_SURFACES = { workflow: 'var(--bg-grey-50)', form: 'var(--bg-primary)', pdf: 'var(--bg-primary)' }
const BANNER_TEXTS = {
  workflow: 'A read-only view of the workflow; use the template to edit it.',
  form: "This is a read-only preview — responses won't be saved",
}

const pdfPages = computed(() => toPdfPages(props.pdfData))
const hasTab = computed(() => ({ workflow: !!props.graph, form: !!props.form, pdf: pdfPages.value.length > 0 }))
const tabs = computed(() => props.tabOrder.filter((id) => hasTab.value[id]).map((id) => TABS[id]))
// The PDF opens in its own page gallery, so the pop-up has no PDF tab.
const modalTabs = computed(() => tabs.value.filter((tab) => tab.id !== 'pdf'))

// The size the form is previewed at on the page, "desktop", "tablet" or "mobile"
const device = ref('desktop')
const tabSurface = computed(() => {
  // A narrowed form sits on the grey canvas, so its tab stays grey too.
  if (active.value === 'form' && device.value !== 'desktop') {
    return TAB_SURFACES.workflow
  }
  return TAB_SURFACES[active.value]
})

// The open tab, "workflow", "form" or "pdf"; the page names its preview button after it.
const active = defineModel('tab', { type: String, default: 'workflow' })
// The pop-up shares the open tab with the page, so it opens on the tab being looked at.
const isModalOpen = ref(false)
const isGalleryOpen = ref(false)

/** Opens the open tab full screen: the PDF in its page gallery, anything else in the pop-up. */
function openPreview() {
  if (active.value === 'pdf') {
    isGalleryOpen.value = true
    return
  }
  isModalOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  isModalOpen.value = false
  document.body.style.overflow = ''
}

// Checks if the page gallery is open; if so, Escape closes it first, then the pop-up.
function onKeydown(event) {
  if (event.key !== 'Escape') return
  if (isGalleryOpen.value) {
    isGalleryOpen.value = false
  } else if (isModalOpen.value) {
    closeModal()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

defineExpose({ openPreview })

/**
 * The PDF's page images, from either shape Strapi sends them in.
 * @param {?Object} pdfData e.g. {slug: "nda-agreement-pdf-form-template-49898", previewImages: [{id: 2661, imageAlt: "...", image: {url, width, height}}]}
 * @returns {Array<{id: number, url: string, alt: string, width: ?number, height: ?number}>} e.g. [{id: 2661, url: "https://formester-strapi.s3.../nda_page_0001.jpg", alt: "NDA page 1", width: 1241, height: 1755}]
 */
function toPdfPages(pdfData) {
  const pages = (pdfData?.previewImages || []).map(toPdfPage)
  return pages.filter((page) => page.url)
}

function toPdfPage(item) {
  const image = item.image?.data?.attributes || item.image
  const alt = image?.alternativeText || item.imageAlt || 'Template Preview'
  if (image?.url) {
    return { id: item.id, url: image.url, alt, width: item.width || image.width, height: item.height || image.height }
  }
  return { id: item.id, url: item.imageUrl, alt, width: item.width, height: item.height }
}
</script>

<style scoped>
.preview {
  overflow: hidden;
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  background: var(--bg-grey-50);
  box-shadow: var(--shadow-lg);
}

.preview__strip {
  display: flex;
  align-items: flex-end;
  gap: var(--space-4);
  height: 44px;
  padding: 0 var(--space-3) 0 var(--space-4);
  border-bottom: 1px solid var(--border-light);
  background: var(--gray-100);
}

.preview__dots {
  display: flex;
  align-self: center;
  gap: 6px;
}

.preview__dot {
  width: 10px;
  height: 10px;
  border-radius: var(--r-full);
}

/* The same window-button colours as the form template preview's browser bar. */
.preview__dot--red {
  background: #ff5f57;
}

.preview__dot--yellow {
  background: #ffbd2e;
}

.preview__dot--green {
  background: #28c840;
}

/* On a phone the window buttons give their room to the tabs. */
@media (max-width: 480px) {
  .preview__dots {
    display: none;
  }
}

.preview__devices {
  align-self: center;
  margin-left: auto;
  background: var(--bg-primary);
}

/* On the white pill, the picked size is marked in violet rather than white. */
.preview__devices :deep(.device-btn.active) {
  background: var(--violet-50);
  box-shadow: none;
}

/* Device sizes mean little on a small screen, as on form template pages. */
@media (max-width: 1024px) {
  .preview__devices {
    display: none;
  }
}

.preview__form {
  display: flex;
  justify-content: center;
}

.preview__form-column {
  width: 100%;
  background: var(--bg-primary);
}

.preview__form-column--tablet,
.preview__form-column--mobile {
  border-inline: 1px solid var(--border-light);
  box-shadow: var(--shadow-lg);
}

.preview__form-column--tablet {
  width: 520px;
  max-width: 100%;
}

.preview__form-column--mobile {
  width: 320px;
  max-width: 100%;
}

/* The PDF page fills the panel; the panel's own border and corners already frame it. */
.preview__pdf {
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

.preview-modal__panel {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.preview-modal__iframe {
  flex: 1;
  width: 100%;
  min-height: 0;
  border: 0;
  display: block;
}
</style>
