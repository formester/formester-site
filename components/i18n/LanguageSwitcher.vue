<template>
  <div v-if="versions.length" ref="root" class="lang-switch" @keydown.esc="closeAndFocus" @focusout="closeOnFocusOut">
    <button
      ref="trigger"
      type="button"
      class="lang-switch__button"
      :aria-label="m.languageSwitcher.label(LOCALES[locale].name)"
      :aria-expanded="String(open)"
      aria-controls="lang-switch-menu"
      @click="open = !open"
    >
      <IconGlobe :size="16" />
      <span>{{ LOCALES[locale].name }}</span>
      <ChevronDown :size="14" class="lang-switch__chevron" :class="{ 'lang-switch__chevron--open': open }" />
    </button>

    <!-- v-show keeps the links in the HTML, so crawlers see every version. -->
    <ul v-show="open" id="lang-switch-menu" class="lang-switch__menu">
      <!-- Capture runs before the link's own navigation, so choose() can cancel it. -->
      <li v-for="version in versions" :key="version.locale" @click.capture="choose(version, $event)">
        <NuxtLink
          :to="mounted ? versionLink(version.path, route.fullPath) : version.path"
          :hreflang="LOCALES[version.locale].hreflang"
          :lang="LOCALES[version.locale].lang"
          :aria-current="version.locale === locale ? 'page' : undefined"
          class="lang-switch__link"
        >
          {{ LOCALES[version.locale].name }}
          <IconCheck v-if="version.locale === locale" :size="14" :stroke-width="2.5" />
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import ChevronDown from '@/components/icons/ChevronDown.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconGlobe from '@/components/icons/IconGlobe.vue'
import { LOCALES, pageVersions, versionLink } from '~/i18n/routes.js'

// Lists the languages the current page exists in; hidden on pages without a translation.
const route = useRoute()
const m = useMessages()
const locale = useLocale()
const versions = computed(() => pageVersions(route.path))
const { dismiss: dismissLanguageBar } = useLanguageBar()

const open = ref(false)
// The prerendered HTML links to the bare paths, which is what crawlers should see.
// Once mounted, the links keep the visitor's query string and #section.
const mounted = ref(false)
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')

// Picking a language here is a clear choice, so the browser language bar shouldn't second-guess it.
const choose = (version, event) => {
  open.value = false
  dismissLanguageBar()
  // Already on this language: stay put. Modified clicks (new tab) are left alone.
  const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
  if (version.locale === locale.value && plainClick) {
    event.preventDefault()
    trigger.value?.focus()
  }
}

const closeAndFocus = () => {
  if (!open.value) return
  open.value = false
  trigger.value?.focus()
}

// Tabbing out of the menu closes it.
const closeOnFocusOut = (event) => {
  if (open.value && !root.value?.contains(event.relatedTarget)) open.value = false
}

const closeOnOutsideClick = (event) => {
  if (open.value && root.value && !root.value.contains(event.target)) open.value = false
}
onMounted(() => {
  mounted.value = true
  document.addEventListener('click', closeOnOutsideClick)
})
onBeforeUnmount(() => document.removeEventListener('click', closeOnOutsideClick))
</script>

<style scoped>
.lang-switch {
  position: relative;
}

.lang-switch__button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  background: #fff;
  color: var(--fg-2, #475467);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
}

.lang-switch__button:hover,
.lang-switch__button[aria-expanded='true'] {
  color: var(--clr-text-primary);
  border-color: #d0d5dd;
}

.lang-switch__button:focus-visible,
.lang-switch__link:focus-visible {
  outline: 2px solid var(--clr-primary);
  outline-offset: 2px;
}

.lang-switch__chevron {
  transition: transform 150ms ease;
}

.lang-switch__chevron--open {
  transform: rotate(180deg);
}

/* Opens upwards: the switcher sits at the bottom of the page. */
.lang-switch__menu {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
  z-index: 10;
  min-width: 160px;
  margin: 0;
  padding: 6px;
  list-style: none;
  background: #fff;
  border: 1px solid var(--border-light);
  border-radius: 10px;
  box-shadow: 0 12px 24px -8px rgba(16, 24, 40, 0.18);
}

.lang-switch__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 6px;
  color: var(--clr-text-primary);
  font-size: 14px;
  text-decoration: none;
}

.lang-switch__link:hover {
  background: #f9fafb;
}

.lang-switch__link[aria-current='page'] {
  color: var(--clr-primary);
  font-weight: 600;
}
</style>
