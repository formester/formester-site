<template>
  <template v-if="suggestion">
    <!-- Room at the end of the page, so the bar never covers the footer's last row. -->
    <div class="lang-bar-spacer" aria-hidden="true"></div>
    <div class="lang-bar" :lang="LOCALES[suggestion.locale].lang">
      <span class="lang-bar__text">{{ text.text }}</span>
      <NuxtLink
        :to="versionLink(suggestion.path, route.fullPath)"
        :hreflang="LOCALES[suggestion.locale].hreflang"
        class="lang-bar__link"
        @click="dismiss"
      >
        {{ text.cta }}
      </NuxtLink>
      <button type="button" class="lang-bar__close" :aria-label="text.close" @click="dismiss">
        <IconX :size="12" />
      </button>
    </div>
  </template>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import IconX from '@/components/icons/X.vue'
import { MESSAGES } from '~/i18n/messages/index.js'
import { LOCALES, suggestedVersion, versionLink } from '~/i18n/routes.js'

// Offers the visitor's browser language version of the page. It never redirects,
// renders only in the browser (so it can't affect what search engines index),
// waits until the cookie banner is answered, and stays closed for good once
// dismissed or used.
const route = useRoute()
const { dismissed, loadDismissal, dismiss } = useLanguageBar()
const cookieBannerOpen = useCookieBanner()
// Set after mount, so the bar never renders on the server.
const browserLanguages = ref(null)

const suggestion = computed(() => {
  if (!browserLanguages.value || dismissed.value || cookieBannerOpen.value) return null
  const match = suggestedVersion(route.path, browserLanguages.value)
  // Only suggest languages we have bar text for.
  return match && MESSAGES[match.locale] ? match : null
})
// The suggestion is written in the language it suggests.
const text = computed(() => MESSAGES[suggestion.value?.locale]?.languageBar ?? {})

onMounted(() => {
  loadDismissal()
  browserLanguages.value = navigator.languages?.length ? [...navigator.languages] : [navigator.language]
})
</script>

<style scoped>
.lang-bar-spacer {
  height: 96px;
}

/* Same spot as the cookie banner, which it waits for, and clear of the chat bubble on the right. */
.lang-bar {
  position: fixed;
  left: 24px;
  bottom: 24px;
  z-index: 999998;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: calc(100vw - 48px);
  padding: 10px 10px 10px 16px;
  background: #fff;
  border: 1px solid var(--border-light);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  font-size: 14px;
  line-height: 1.4;
  color: var(--clr-text-primary);
}

.lang-bar__link {
  flex-shrink: 0;
  white-space: nowrap;
  color: var(--clr-primary);
  font-weight: 600;
  text-decoration: none;
}

.lang-bar__link:hover {
  text-decoration: underline;
}

.lang-bar__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--clr-text-secondary);
  cursor: pointer;
}

.lang-bar__close:hover {
  background: #f2f4f7;
  color: var(--clr-text-primary);
}

/* main.css removes button outlines, so keyboard focus needs its own ring. */
.lang-bar__close:focus-visible {
  outline: 2px solid var(--clr-primary);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .lang-bar {
    left: 16px;
    right: 16px;
    bottom: 16px;
    max-width: none;
  }

  .lang-bar__text {
    flex: 1;
  }
}
</style>
