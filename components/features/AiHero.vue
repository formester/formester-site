<template>
  <section id="ai-form-builder" class="ai-hero">
    <div aria-hidden="true" class="ai-hero__blobs">
      <div class="ai-hero__blob ai-hero__blob--a"></div>
      <div class="ai-hero__blob ai-hero__blob--b"></div>
      <div class="ai-hero__blob ai-hero__blob--c"></div>
    </div>
    <div class="ai-hero__grid">
    <div class="ai-hero__header">
      <SectionHeader :title="title" :description="description" tag="h1" size="xl" spacing="none" align="left" />
    </div>

    <!-- Single canvas -->
    <div class="ai-canvas">
      <Transition name="canvas-fade" mode="out-in">

        <!-- State: Input -->
        <div
          v-if="!isGenerating && !surveyUrl"
          key="input"
          class="canvas-input"
          :class="{ 'is-dragging': isDragging }"
          @dragenter.prevent="onDragEnter"
          @dragover.prevent
          @dragleave.prevent="onDragLeave"
          @drop.prevent="onDrop"
        >
          <div v-if="isDragging" class="drop-overlay">{{ m.aiHero.dropFiles }}</div>

          <div class="ai-card">
            <label for="ai-prompt" class="visually-hidden">{{ resolvedPlaceholder }}</label>
            <textarea
              id="ai-prompt"
              ref="textareaRef"
              v-model="prompt"
              class="ai-card__textarea"
              :placeholder="activePlaceholder"
              rows="4"
              @paste="onPaste"
            ></textarea>

            <input
              ref="fileInputRef"
              type="file"
              :accept="ACCEPTED_TYPES.join(',')"
              multiple
              hidden
              @change="handleFileSelect"
            />

            <ul v-if="fileEntries.length" class="file-chips">
              <li v-for="entry in fileEntries" :key="entry.uid" class="file-chip" :title="entry.file.name">
                <span v-if="entry.status === 'uploading'" class="file-chip__spinner"></span>
                <img v-else-if="isImage(entry.file)" :src="getPreviewUrl(entry)" class="file-chip__img" alt="" />
                <LucideIcon v-else name="file-text" :size="16" class="file-chip__icon" />
                <span class="file-chip__name">{{ entry.file.name }}</span>
                <span class="file-chip__size">{{ formatFileSize(entry.file.size) }}</span>
                <button
                  type="button"
                  class="file-chip__remove"
                  :aria-label="m.aiHero.removeFile(entry.file.name)"
                  @click="removeFile(entry.uid)"
                >
                  <LucideIcon name="x" :size="12" :stroke-width="2.5" />
                </button>
              </li>
            </ul>
            <p v-if="uploadError" class="upload-error">{{ uploadError }}</p>

            <div class="ai-card__bar">
              <div class="ai-card__attach">
                <FButton variant="secondary" :disabled="fileEntries.length >= MAX_FILES" @click="fileInputRef.click()">
                  <LucideIcon name="paperclip" :size="16" />
                  {{ m.aiHero.attach }}
                </FButton>
                <span class="ai-card__limits">{{ m.aiHero.limits(MAX_FILES, MAX_SIZE_MB) }}</span>
              </div>
              <FTooltip :text="createHint" :disabled="canGenerate" :delay="300" class="ai-card__create-tip">
                <FButton class="ai-card__create" :aria-disabled="!canGenerate" @click="handleGenerate">
                  {{ resolvedButtonText }}
                  <LucideIcon name="arrow-right" :size="16" />
                </FButton>
              </FTooltip>
              <FButton
                class="ai-card__send"
                size="icon"
                :aria-disabled="!canGenerate"
                :aria-label="resolvedButtonText"
                @click="handleGenerate"
              >
                <LucideIcon name="arrow-right" :size="20" />
              </FButton>
            </div>
          </div>

          <div v-if="suggestions && suggestions.length" class="ai-examples">
            <span class="ai-examples__title">{{ resolvedSuggestionsTitle }}</span>
            <div class="ai-examples__list">
              <FTooltip
                v-for="chip in suggestions"
                :key="chip.id || chip.text"
                :text="chip.text"
                :hint="m.aiHero.usePrompt"
                size="lg"
                :delay="500"
                class="ai-example"
              >
                <FButton
                  variant="chip"
                  :aria-pressed="prompt === chip.text"
                  class="ai-example__button"
                  @click="usePrompt(chip.text)"
                >
                  <LucideIcon v-if="chip.icon" :name="chip.icon" :size="15" />
                  <span class="ai-example__label">{{ chip.label || chip.text }}</span>
                </FButton>
              </FTooltip>
            </div>
          </div>

          <a v-if="templatesUrl" :href="templatesUrl" class="ai-templates-link">
            {{ resolvedTemplatesText }}
            <LucideIcon name="arrow-right" :size="16" />
          </a>

          <p v-if="resolvedFooterItems && resolvedFooterItems.length" class="canvas-footer">
            <template v-for="(item, i) in resolvedFooterItems" :key="i">
              <span v-if="i > 0" class="canvas-footer__sep">·</span>
              {{ item.text }}
            </template>
          </p>
        </div>

        <!-- State: Generating -->
        <div v-else-if="isGenerating" key="loading" class="canvas-loading">
          <div class="loading-label">
            <span class="loading-dot"></span>
            {{ m.aiHero.generating }}
          </div>
          <p class="loading-hint">{{ m.aiHero.generatingHint }}</p>
          <div class="loading-skeleton" aria-hidden="true">
            <div v-for="n in 4" :key="n" class="sk-row" :style="{ animationDelay: 0.2 + n * 0.45 + 's' }">
              <span class="sk-label" :style="{ width: 28 + (n % 3) * 14 + '%' }"></span>
              <span class="sk-input"></span>
            </div>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar-fill" :style="{ width: progress + '%' }"></div>
          </div>
          <div class="progress-text">{{ m.aiHero.progress(progress) }}</div>
        </div>

        <!-- State: Result -->
        <div v-else key="result" class="canvas-result">
          <!-- Toolbar -->
          <div class="result-toolbar">
            <FButton variant="secondary" size="sm" class="toolbar-back" @click="reset">
              <LucideIcon name="arrow-left" :size="14" :stroke-width="2.5" />
              {{ m.aiHero.tryAnother }}
            </FButton>
            <span class="toolbar-title">{{ generatedTitle }}</span>
            <div class="toolbar-actions">
              <span class="toolbar-save-note">{{ m.aiHero.saveNote }}</span>
              <FButton :href="editUrl" target="_blank" size="sm">
                {{ m.aiHero.saveCta }}
                <LucideIcon name="arrow-right" :size="14" />
              </FButton>
            </div>
          </div>

          <p v-if="apiType === 'score_quiz'" class="quiz-preview-note">
            {{ m.aiHero.quizPreviewNote }}
          </p>

          <!-- Live form preview via iframe -->
          <iframe
            :src="surveyUrl"
            class="result-iframe"
            frameborder="0"
            :title="m.aiHero.previewTitle"
          ></iframe>
        </div>

      </Transition>
    </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import FButton from '@/components/UI/FButton.vue'
import FTooltip from '@/components/UI/FTooltip.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import { DEFAULT_LOCALE } from '~/i18n/routes.js'

const props = defineProps({
  title: { type: Array, default: () => [] },
  description: String,
  type: { type: String, default: 'form' },
  // Example prompts, e.g. [{ id: 1, text: "Create a patient intake…", label: "Patient intake", icon: "stethoscope" }].
  // label and icon are optional; without a label the pill shows the whole text.
  suggestions: { type: Array, default: () => [] },
  // This, templatesText, buttonText, placeholder and footerItems default to the locale's messages when left out.
  suggestionsTitle: { type: String, default: undefined },
  // A link under the examples, e.g. to the matching templates. Hidden when empty.
  templatesUrl: { type: String, default: null },
  templatesText: { type: String, default: undefined },
  buttonText: { type: String, default: undefined },
  placeholder: { type: String, default: undefined },
  footerItems: { type: Array, default: undefined },
})

const m = useMessages()
const locale = useLocale()
// Only a left-out prop falls back. An empty one from the CMS stays empty.
const withDefault = (name, message) => computed(() => (props[name] === undefined ? message() : props[name]))
const resolvedSuggestionsTitle = withDefault('suggestionsTitle', () => m.value.aiHero.suggestionsTitle)
const resolvedTemplatesText = withDefault('templatesText', () => m.value.aiHero.templatesText)
const resolvedButtonText = withDefault('buttonText', () => m.value.aiHero.button)
const resolvedPlaceholder = withDefault('placeholder', () => m.value.aiHero.placeholder)
const resolvedFooterItems = withDefault('footerItems', () => m.value.aiHero.footer.map((text) => ({ text })))

const CMS_TYPE_MAP = {
  'Form': 'form',
  'Score Quiz': 'score_quiz',
  'Outcome Quiz': 'outcome_quiz',
}
const apiType = computed(() => CMS_TYPE_MAP[props.type] || props.type || 'form')

const config = useRuntimeConfig()
const { $notify } = useNuxtApp()
const prompt = ref('')
const textareaRef = ref(null)
const isGenerating = ref(false)
const surveyUrl = ref('')
const generatedTitle = ref('')
const previewToken = ref('')
const progress = ref(0)
let progressInterval = null
let slowInterval = null

function startProgress() {
  progress.value = 0
  // Phase 1 — fast initial burst to 60%
  progressInterval = setInterval(() => {
    if (progress.value < 60) {
      progress.value = Math.min(60, progress.value + Math.floor(Math.random() * 5) + 1)
    } else {
      clearInterval(progressInterval)
    }
  }, 1000)
  // Phase 2 — slow crawl from 60% to 97%
  slowInterval = setInterval(() => {
    if (progress.value >= 60 && progress.value < 97) {
      progress.value = Math.min(97, progress.value + Math.floor(Math.random() * 5) + 1)
    }
  }, 5000)
}

function stopProgress() {
  clearInterval(progressInterval)
  clearInterval(slowInterval)
  progressInterval = null
  slowInterval = null
}

const fileInputRef = ref(null)
const {
  fileEntries,
  uploadError,
  isDragging,
  isAnyUploading,
  readyFiles,
  ACCEPTED_TYPES,
  MAX_SIZE,
  MAX_FILES,
  getPreviewUrl,
  onDragEnter,
  onDragLeave,
  onDrop,
  onPaste,
  handleFileSelect,
  removeFile,
  clearFiles,
} = useAiFileAttachments()

const MAX_SIZE_MB = MAX_SIZE / (1024 * 1024)

const activePlaceholder = computed(() => typedPlaceholder.value || resolvedPlaceholder.value)

// A prompt, a file or both is enough; the app builds the form from whichever it gets.
const hasInput = computed(() => prompt.value.trim() !== '' || readyFiles.value.length > 0)
const canGenerate = computed(() => hasInput.value && !isAnyUploading.value)
// Why Create can't run yet, shown when hovering it.
const createHint = computed(() =>
  isAnyUploading.value ? m.value.aiHero.waitForUploads : m.value.aiHero.promptFirst,
)

/** Puts an example's full prompt in the box, ready to edit or send. */
function usePrompt(text) {
  prompt.value = text
  textareaRef.value?.focus()
}

const isImage = (file) => file.type.startsWith('image/')

/**
 * Shows a file size the way people read it, in the page's number format.
 * @param {number} bytes e.g. 245760
 * @returns {string} e.g. "240 KB" or "2.4 MB" ("2,4 MB" in German)
 */
function formatFileSize(bytes) {
  const kilobytes = bytes / 1024
  if (kilobytes < 1024) return `${Math.max(1, Math.round(kilobytes))} KB`

  const megabytes = (kilobytes / 1024).toLocaleString(locale.value, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
  return `${megabytes} MB`
}

const typedPlaceholder = ref('')
let typeTimer = null
onMounted(() => {
  const examples = (props.suggestions || []).map((s) => s.text).filter(Boolean)
  if (!examples.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let i = 0
  let len = 0
  typeTimer = setInterval(() => {
    if (prompt.value) return
    const text = examples[i % examples.length]
    len += 2
    typedPlaceholder.value = text.slice(0, len)
    if (len >= text.length + 60) { i++; len = 0 }
  }, 30)
})
onBeforeUnmount(() => clearInterval(typeTimer))

const reset = () => {
  prompt.value = ''
  surveyUrl.value = ''
  generatedTitle.value = ''
  previewToken.value = ''
  clearFiles()
}

/**
 * Lets the page put a ready prompt in the box, e.g. from a list of examples further down.
 * Does nothing while a form is being generated. It only fills the box; the visitor still has to press Create.
 */
function fillPrompt(text) {
  if (isGenerating.value) return
  if (surveyUrl.value) reset()
  prompt.value = text
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  textareaRef.value?.focus({ preventScroll: true })
}

defineExpose({ fillPrompt })

const pollStatus = async (processId) => {
  return new Promise((resolve, reject) => {
    const interval = setInterval(async () => {
      try {
        const { data } = await axios.get(`${config.public.appUrl}/api/site/public_ai_previews/status`, {
          params: { process_id: processId }
        })
        if (data.status === 'success') {
          clearInterval(interval)
          resolve(data)
        } else if (data.status === 'failed') {
          clearInterval(interval)
          reject(new Error(data.error || 'Generation failed'))
        }
      } catch (err) {
        clearInterval(interval)
        reject(err)
      }
    }, 3000)
  })
}

const handleGenerate = async () => {
  if (!canGenerate.value) {
    textareaRef.value?.focus()
    return
  }
  isGenerating.value = true
  surveyUrl.value = ''
  generatedTitle.value = ''
  previewToken.value = ''
  startProgress()

  try {
    const body = { prompt: prompt.value.trim(), type: apiType.value }
    if (readyFiles.value.length) body.files = readyFiles.value

    const { data } = await axios.post(`${config.public.appUrl}/api/site/public_ai_previews`, body)
    const result = await pollStatus(data.process_id)

    stopProgress()
    progress.value = 100
    await new Promise((resolve) => setTimeout(resolve, 500))

    generatedTitle.value = result.form_name
    surveyUrl.value = result.survey_url
    previewToken.value = result.preview_token
  } catch (err) {
    stopProgress()
    console.error('Generation failed:', err)
    $notify({ text: m.value.aiHero.error, type: 'error' })
  } finally {
    isGenerating.value = false
  }
}

const editUrl = computed(() => {
  const url = `${config.public.appUrl}/guest_sessions?preview_token=${previewToken.value}`
  return locale.value === DEFAULT_LOCALE ? url : `${url}&locale=${locale.value}`
})
</script>

<style scoped>
/* ─── Section ───────────────────────────────────────────── */
.ai-hero {
  min-height: 0;
  padding: 104px 24px 80px;
  position: relative;
  isolation: isolate;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.ai-hero__blobs {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.ai-hero__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: .76;
  will-change: transform;
}

.ai-hero__blob--a {
  width: 900px;
  height: 594px;
  background: #f5eeff;
  animation: ai-hero-blob-a 14s ease-in-out infinite alternate;
}

.ai-hero__blob--b {
  width: 700px;
  height: 497px;
  background: #f1ebff;
  animation: ai-hero-blob-b 17s ease-in-out infinite alternate;
}

.ai-hero__blob--c {
  width: 600px;
  height: 420px;
  background: #f4efff;
  animation: ai-hero-blob-c 16s ease-in-out infinite alternate;
}

@keyframes ai-hero-blob-a {
  from { transform: translate(42vw, -260px) scale(.96); }
  to { transform: translate(58vw, -160px) scale(1.06); }
}

@keyframes ai-hero-blob-b {
  from { transform: translate(-340px, 210px) scale(1.04); }
  to { transform: translate(-120px, 310px) scale(.94); }
}

@keyframes ai-hero-blob-c {
  from { transform: translate(18vw, 230px) scale(.96); }
  to { transform: translate(42vw, 140px) scale(1.05); }
}

.ai-hero__grid {
  position: relative;
  z-index: 1;
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  align-items: center;
}

.ai-hero__header {
  max-width: 780px;
  margin: 0 auto;
  text-align: center;
}

@media (max-width: 991px) {
  .ai-hero {
    min-height: 0;
  }

  .ai-hero__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

/* ─── Header ────────────────────────────────────────────── */
.ai-hero__header { text-align: center; }

.ai-hero__header :deep(.sh) {
  align-items: center;
  text-align: center;
}

.ai-canvas {
  max-width: 900px;
  margin: 0 auto;
}

/* ─── Canvas ────────────────────────────────────────────── */
.ai-canvas {
  width: 100%;
  min-width: 0;
}

/* ─── Input state ───────────────────────────────────────── */
.canvas-input {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-5);
}

.ai-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: var(--space-2) var(--space-2) var(--space-3);
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: 18px;
  box-shadow: 0 20px 50px rgba(16, 24, 40, 0.12);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.ai-card:focus-within,
.canvas-input.is-dragging .ai-card {
  border-color: var(--border-violet);
  box-shadow: 0 20px 50px rgba(16, 24, 40, 0.12), 0 0 0 3px rgba(100, 52, 208, 0.1);
}

.ai-card__textarea {
  display: block;
  width: 100%;
  min-height: 112px;
  padding: 14px var(--space-4) var(--space-2);
  border: none;
  outline: none;
  background: transparent;
  color: var(--fg-1);
  font-family: inherit;
  font-size: var(--fs-md);
  line-height: 1.5;
  resize: none;
}

.ai-card__textarea::placeholder { color: var(--fg-muted); }

.ai-card__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 0 var(--space-1) 0 var(--space-2);
}

.ai-card__attach {
  display: flex;
  align-items: center;
  gap: 10px;
  /* The limits wrap first. Create only moves to its own line when long texts, e.g. German, still don't fit. */
  flex: 1 1 0;
  min-width: min-content;
}

.ai-card__limits {
  color: var(--fg-3);
  font-size: var(--fs-xs);
  line-height: 1.4;
}

.ai-card__create-tip {
  flex-shrink: 0;
  margin-left: auto;
}

.ai-card__create {
  min-height: 44px;
  font-size: 15px;
}

.ai-card__create:not([aria-disabled="true"]) {
  box-shadow: 0 14px 30px rgba(100, 52, 208, 0.28), 0 4px 10px rgba(86, 37, 189, 0.16);
}

/* Shown only on phones. Two classes, so it wins over FButton's own display rule. */
.ai-card__bar .ai-card__send { display: none; }

.drop-overlay {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(245, 240, 255, 0.94);
  border: 2px dashed var(--violet-500);
  border-radius: 20px;
  color: var(--violet-500);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  pointer-events: none;
}

/* Attached files */
.file-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
  padding: var(--space-1) var(--space-3) var(--space-2);
  list-style: none;
}

.file-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  max-width: 100%;
  padding: 6px var(--space-2) 6px 10px;
  border: 1px solid var(--border-light);
  border-radius: var(--r-lg);
  background: var(--bg-grey-50);
  color: var(--fg-strong);
  font-size: 13px;
}

.file-chip__icon {
  flex-shrink: 0;
  color: var(--violet-500);
}

.file-chip__img {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border-radius: 4px;
  object-fit: cover;
}

.file-chip__spinner {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  border: 2px solid rgba(100, 52, 208, 0.2);
  border-top-color: var(--violet-500);
  border-radius: 50%;
  animation: chip-spin 0.7s linear infinite;
}

@keyframes chip-spin {
  to { transform: rotate(360deg); }
}

.file-chip__name {
  min-width: 0;
  overflow: hidden;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-chip__size {
  flex-shrink: 0;
  color: var(--fg-3);
}

.file-chip__remove {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  padding: 0;
  border: none;
  border-radius: var(--r-full);
  background: transparent;
  color: var(--fg-3);
  cursor: pointer;
}

.file-chip__remove:hover {
  background: var(--gray-200);
  color: var(--fg-1);
}

.upload-error {
  margin: 0 var(--space-3) var(--space-2);
  color: #d92d20;
  font-size: var(--fs-xs);
}

/* Example prompts */
.ai-examples {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ai-examples__title {
  color: var(--fg-3);
  font-size: 13px;
  font-weight: var(--fw-semibold);
}

.ai-examples__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
}

.ai-examples .ai-example__button {
  max-width: 100%;
  min-height: 38px;
  padding: 0 14px 0 12px;
  gap: 7px;
  font-size: 13.5px;
}

.ai-example__label {
  overflow: hidden;
  /* FButton's line-height of 1 cuts off the bottom of letters like g. */
  line-height: 1.4;
  text-overflow: ellipsis;
}

.ai-templates-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--violet-500);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  text-decoration: none;
}

.ai-templates-link:hover { color: var(--violet-600); }

.canvas-footer {
  margin: 0;
  color: var(--fg-2);
  font-size: 13px;
  text-align: center;
}

.canvas-footer__sep { margin: 0 4px; }

/* Phone: attach and a round send button in one row; examples as a list. */
@media (max-width: 575px) {
  .canvas-input { align-items: stretch; }
  .ai-card { padding: 6px var(--space-3) var(--space-3); border-radius: 16px; gap: 10px; }
  .ai-card__textarea { min-height: 124px; padding: 10px var(--space-1) 0; }
  .ai-card__bar { padding: 0; }
  .ai-card__bar .ai-card__limits,
  .ai-card__bar .ai-card__create-tip { display: none; }
  .ai-card__bar .ai-card__send { display: inline-flex; }
  .file-chips { padding: 0; }
  .upload-error { margin: 0; }

  .ai-examples { align-items: stretch; gap: var(--space-2); }
  .ai-examples__list { flex-direction: column; flex-wrap: nowrap; }
  .ai-examples .ai-example { display: flex; }
  .ai-examples .ai-example__button {
    flex: 1;
    justify-content: flex-start;
    min-height: 44px;
    padding: var(--space-2) var(--space-3);
    gap: 10px;
    border-radius: var(--r-xl);
    box-shadow: none;
    white-space: normal;
    text-align: left;
    line-height: 18px;
  }
  .ai-templates-link { justify-content: center; text-align: center; }
}

/* ─── Loading state ─────────────────────────────────────── */
.canvas-loading {
  background: #ffffff;
  border: 1px solid #eaecf0;
  border-radius: 18px;
  padding: 28px 24px;
  min-height: 420px;
  box-shadow: 0 20px 50px rgba(16, 24, 40, 0.12);
}

.loading-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--clr-primary);
  margin-bottom: 24px;
}

.loading-dot {
  width: 8px;
  height: 8px;
  background: var(--clr-primary);
  border-radius: 50%;
  animation: pulse 1.2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.4; transform: scale(0.7); }
}


.loading-hint {
  font-size: 13px;
  color: var(--clr-text-secondary);
  margin-bottom: 24px;
}

.loading-skeleton {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
}

.sk-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  opacity: 0;
  animation: skIn 0.4s ease forwards;
}

.sk-label {
  height: 8px;
  border-radius: 4px;
  background: var(--clr-secondary-gray-stroke);
}

.sk-input {
  height: 34px;
  border-radius: 8px;
  background: linear-gradient(90deg, #f2f4f7 25%, #e9ecf1 37%, #f2f4f7 63%);
  background-size: 400% 100%;
  animation: skShimmer 1.4s ease infinite;
}

@keyframes skIn {
  to { opacity: 1; }
}

@keyframes skShimmer {
  0% { background-position: 100% 0; }
  100% { background-position: 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ai-hero__blob { animation: none; }
  .sk-row { animation: none; opacity: 1; }
  .sk-input { animation: none; }
}

.progress-bar-wrap {
  width: 100%;
  height: 6px;
  background: var(--clr-secondary-gray-stroke);
  border-radius: 100px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-bar-fill {
  height: 100%;
  background: var(--clr-primary);
  border-radius: 100px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 12px;
  color: var(--clr-text-secondary);
  text-align: right;
}

/* ─── Result state ──────────────────────────────────────── */
.canvas-result {
  border: 1px solid #eaecf0;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(16, 24, 40, 0.12);
  background: #ffffff;
}

.result-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid var(--clr-secondary-gray-stroke);
}

.toolbar-back { flex-shrink: 0; }

.toolbar-title {
  flex: 1;
  font-size: 13px;
  font-weight: 600;
  color: var(--clr-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.toolbar-save-note {
  max-width: 170px;
  color: var(--clr-text-secondary);
  font-size: 11px;
  line-height: 1.3;
  text-align: right;
}

@media (max-width: 640px) {
  .result-toolbar { align-items: flex-start; flex-wrap: wrap; }
  .toolbar-title { order: 3; flex-basis: 100%; text-align: left; }
  .toolbar-actions { margin-left: auto; }
  .toolbar-save-note { display: none; }
}

.quiz-preview-note {
  margin: 0;
  padding: 8px 16px;
  color: var(--clr-text-secondary);
  font-size: 14px;
  text-align: center;
}

.result-iframe {
  width: 100%;
  height: 520px;
  display: block;
  border: none;
}

/* ─── Transition ────────────────────────────────────────── */
.canvas-fade-enter-active,
.canvas-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.canvas-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.canvas-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
