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

          <div class="source-picker" :aria-label="m.aiHero.sourcePicker">
            <span class="source-picker__label">{{ m.aiHero.startWith }}</span>
            <button
              v-for="source in SOURCES"
              :key="source"
              type="button"
              class="source-picker__option"
              :class="{ 'is-active': selectedSource === source }"
              @click="selectSource(source)"
            >{{ m.aiHero.sources[source] }}</button>
          </div>

          <div class="chat-box">
            <textarea
              ref="textareaRef"
              v-model="prompt"
              class="chat-textarea"
              :placeholder="activePlaceholder"
              rows="3"
              @paste="onPaste"
            ></textarea>

            <input
              ref="fileInputRef"
              type="file"
              :accept="ACCEPTED_TYPES.join(',')"
              multiple
              style="display: none"
              @change="handleFileSelect"
            />

            <div v-if="fileEntries.length" class="attach-tray">
              <div class="file-chips">
                <div
                  v-for="entry in fileEntries"
                  :key="entry.uid"
                  class="file-chip"
                  :title="entry.file.name"
                >
                  <span v-if="entry.status === 'uploading'" class="file-chip-spinner"></span>
                  <img v-else-if="entry.file.type.startsWith('image/')" :src="getPreviewUrl(entry)" class="file-chip-img" alt="" />
                  <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="file-chip-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  <span class="file-chip-name">{{ entry.file.name }}</span>
                  <button type="button" class="file-chip-remove" @click="removeFile(entry.uid)">✕</button>
                </div>
              </div>
            </div>

            <button type="button" class="attach-fab" :disabled="fileEntries.length >= MAX_FILES" :aria-label="m.aiHero.attach" @click="fileInputRef.click()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            </button>
            <p v-if="uploadError" class="upload-error">{{ uploadError }}</p>
          </div>

          <div v-if="suggestions && suggestions.length" class="canvas-chips">
            <button
              v-for="(chip, i) in suggestions"
              :key="i"
              class="canvas-chip"
              @click="setPrompt(chip.text)"
            >{{ chip.label || chip.text }}</button>
          </div>

          <button
            class="canvas-btn"
            :disabled="!prompt || isAnyUploading"
            @click="handleGenerate"
          >
            {{ resolvedButtonText }}
          </button>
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
            <button class="toolbar-back" @click="reset">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M5 12l7-7M5 12l7 7"/></svg>
              {{ m.aiHero.tryAnother }}
            </button>
            <span class="toolbar-title">{{ generatedTitle }}</span>
            <div class="toolbar-actions">
              <span class="toolbar-save-note">{{ m.aiHero.saveNote }}</span>
              <a :href="editUrl" target="_blank" class="toolbar-cta">{{ m.aiHero.saveCta }}</a>
            </div>
          </div>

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

const props = defineProps({
  title: { type: Array, default: () => [] },
  description: String,
  type: { type: String, default: 'form' },
  suggestions: { type: Array, default: () => [] },
  // buttonText, placeholder and footerItems default to the locale's messages when left out.
  buttonText: { type: String, default: undefined },
  placeholder: { type: String, default: undefined },
  footerItems: { type: Array, default: undefined },
})

const m = useMessages()
const resolvedButtonText = computed(() => (props.buttonText === undefined ? m.value.aiHero.button : props.buttonText))
const resolvedPlaceholder = computed(() => (props.placeholder === undefined ? m.value.aiHero.placeholder : props.placeholder))
const resolvedFooterItems = computed(() =>
  props.footerItems === undefined ? m.value.aiHero.footer.map((text) => ({ text })) : props.footerItems,
)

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
const selectedSource = ref('describe')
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

const SOURCES = ['describe', 'questions', 'pdf', 'image', 'url']

const activePlaceholder = computed(() => {
  if (selectedSource.value === 'questions') return m.value.aiHero.questionsPlaceholder
  if (selectedSource.value === 'url') return m.value.aiHero.urlPlaceholder
  return typedPlaceholder.value || resolvedPlaceholder.value
})

function selectSource(source) {
  selectedSource.value = source
  if (source === 'pdf' || source === 'image') {
    fileInputRef.value.accept = source === 'pdf' ? 'application/pdf' : 'image/*'
    fileInputRef.value.click()
    return
  }
  textareaRef.value?.focus()
}

const setPrompt = (text) => { prompt.value = text }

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
  if (!prompt.value) return
  isGenerating.value = true
  surveyUrl.value = ''
  generatedTitle.value = ''
  previewToken.value = ''
  startProgress()

  try {
    const body = { prompt: prompt.value, type: apiType.value }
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

const editUrl = computed(() =>
  `${config.public.appUrl}/guest_sessions?preview_token=${previewToken.value}`
)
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

.canvas-footer {
  margin-top: 12px;
  font-size: 12px;
  color: var(--clr-text-secondary);
  text-align: center;
}

.canvas-footer__sep {
  margin: 0 4px;
}

.source-picker {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.source-picker__label {
  color: #667085;
  font-size: 12.5px;
  font-weight: 600;
}

.source-picker__option {
  padding: 7px 11px;
  background: #ffffff;
  border: 1px solid #e4d7ff;
  border-radius: 8px;
  color: #5b34b1;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background .15s, border-color .15s, color .15s;
}

.source-picker__option:hover,
.source-picker__option.is-active {
  background: #f4f0ff;
  border-color: #9777e0;
  color: #53389e;
}

.source-picker__option:focus-visible {
  outline: 3px solid rgba(127, 86, 217, .24);
  outline-offset: 2px;
}

/* ─── Canvas ────────────────────────────────────────────── */
.ai-canvas {
  width: 100%;
  min-width: 0;
}

/* ─── Input state ───────────────────────────────────────── */
.canvas-input {
  background: #ffffff;
  border: 1px solid #eaecf0;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 20px 50px rgba(16, 24, 40, 0.12);
}

/* Chat box: textarea + attachment tray in one bordered container */
.chat-box {
  position: relative;
  display: flex;
  flex-direction: column;
  border: 1px solid #eaecf0;
  border-radius: 10px;
  background: #ffffff;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
  margin-bottom: 16px;
}

.chat-box:focus-within {
  border-color: var(--clr-primary);
  box-shadow: 0 0 0 3px rgba(100, 52, 208, 0.1);
}

.chat-textarea {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  padding: 14px 16px 44px;
  font-size: 15px;
  font-family: inherit;
  color: var(--clr-text-primary);
  resize: none;
  line-height: 1.5;
}

.attach-tray {
  border-top: 1px solid #eaecf0;
  padding: 5px 8px;
  background: #f9fafb;
}

.attach-fab {
  position: absolute;
  left: 10px;
  bottom: 10px;
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid #d0d5dd;
  border-radius: 50%;
  background: #ffffff;
  color: #667085;
  cursor: pointer;
  transition: background .15s, border-color .15s, color .15s;
}

.attach-fab:hover:not(:disabled) {
  border-color: #9777e0;
  background: #f7f3ff;
  color: #6941c6;
}

.attach-fab:disabled { opacity: .45; cursor: not-allowed; }

.attach-fab:focus-visible {
  outline: 3px solid rgba(127, 86, 217, .24);
  outline-offset: 2px;
}

.canvas-chips {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.canvas-chip {
  padding: 6px 10px;
  background: #ffffff;
  border: 1px solid #e4d7ff;
  color: #5b34b1;
  border-radius: 9999px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, transform 0.15s;
  font-family: inherit;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.canvas-chip:hover {
  background: #f7f3ff;
  border-color: #b9a2f3;
  transform: translateY(-1px);
}

.canvas-input {
  position: relative;
}

.canvas-input.is-dragging .chat-box {
  border-color: var(--clr-primary);
  box-shadow: 0 0 0 3px rgba(100, 52, 208, 0.15);
}

.drop-overlay {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(245, 240, 255, 0.94);
  border: 2px dashed var(--clr-primary);
  border-radius: 20px;
  color: var(--clr-primary);
  font-size: 14px;
  font-weight: 600;
  pointer-events: none;
}

.file-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.file-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 160px;
  padding: 3px 7px;
  background: var(--clr-primary-light);
  border: 1px solid var(--clr-primary-light-hover);
  border-radius: 6px;
  font-size: 11px;
  color: var(--clr-primary);
}

.file-chip-icon {
  flex-shrink: 0;
  width: 12px;
  height: 12px;
}

.file-chip-img {
  width: 16px;
  height: 16px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}

.file-chip-spinner {
  width: 13px;
  height: 13px;
  border: 2px solid rgba(100, 52, 208, 0.2);
  border-top-color: var(--clr-primary);
  border-radius: 50%;
  animation: chip-spin 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes chip-spin {
  to { transform: rotate(360deg); }
}

.file-chip-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.file-chip-remove {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 11px;
  color: var(--clr-primary);
  padding: 0 2px;
  line-height: 1;
  flex-shrink: 0;
}

.attach-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.attach-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  background: none;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--clr-text-secondary);
  cursor: pointer;
  font-family: inherit;
  transition: border-color 0.15s, color 0.15s, background 0.15s;
}

.attach-btn svg {
  width: 12px;
  height: 12px;
}

.attach-btn:hover:not(:disabled) {
  border-color: var(--clr-primary);
  color: var(--clr-primary);
  background: var(--clr-primary-light);
}

.attach-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.attach-meta {
  font-size: 10px;
  color: var(--clr-text-secondary);
  opacity: 0.8;
}

.upload-error {
  font-size: 11px;
  color: #d92d20;
  margin: 8px 0 0;
}

.canvas-btn {
  width: 100%;
  min-height: 48px;
  padding: 14px 22px;
  background: #7f56d9;
  color: #fff;
  border: 1px solid #7f56d9;
  border-radius: 9999px;
  box-shadow: 0 6px 16px rgba(127, 86, 217, 0.28);
  font-size: 15.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
}

.canvas-btn:hover:not(:disabled) {
  background: #6941c6;
  border-color: #6941c6;
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(127, 86, 217, 0.34);
}

.canvas-btn:disabled {
  background: #f4f0ff;
  border-color: #e4d7ff;
  box-shadow: none;
  color: #a18ad1;
  cursor: not-allowed;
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

.toolbar-back {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--clr-text-secondary);
  background: none;
  border: 1px solid var(--clr-secondary-gray-stroke);
  border-radius: 6px;
  padding: 5px 10px;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: color 0.15s, border-color 0.15s;
  flex-shrink: 0;
}

.toolbar-back:hover {
  color: var(--clr-text-primary);
  border-color: #98a2b3;
}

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

.toolbar-cta {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: var(--clr-primary);
  color: #ffffff;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.15s;
  flex-shrink: 0;
}

.toolbar-cta:hover { background: var(--clr-primary-hover); color: #ffffff; }

@media (max-width: 640px) {
  .result-toolbar { align-items: flex-start; flex-wrap: wrap; }
  .toolbar-title { order: 3; flex-basis: 100%; text-align: left; }
  .toolbar-actions { margin-left: auto; }
  .toolbar-save-note { display: none; }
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
