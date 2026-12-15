<template>
  <transition name="fade" @after-leave="bannerOpen = false">
    <div v-if="visible" class="cookie-banner" role="dialog" aria-live="polite" :aria-label="m.cookieBanner.label">
      <div class="cookie-card">
        <div class="cookie-heading">{{ m.cookieBanner.heading }}</div>
        <div class="cookie-subtext">
          {{ m.cookieBanner.text }}
          <nuxt-link class="link-underline" :to="localePath('/cookie-policy/')">{{ m.cookieBanner.policyLink }}</nuxt-link>.
        </div>
        <div class="cookie-actions">
          <button class="btn reject" @click="reject">{{ m.cookieBanner.reject }}</button>
          <button class="btn accept" @click="accept">{{ m.cookieBanner.accept }}</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const m = useMessages()
const localePath = useLocalePath()
const { $getConsent, $setConsent, $enableTracking } = useNuxtApp()

const visible = ref(false)
// Shared with the language bar, which waits until the banner has fully faded out.
const bannerOpen = useCookieBanner()

onMounted(() => {
  try {
    const consent = $getConsent ? $getConsent() : window.__getConsent && window.__getConsent()
    visible.value = consent !== 'accepted' && consent !== 'rejected'
  } catch (e) {
    visible.value = true
  }
  bannerOpen.value = visible.value
})

const accept = () => {
  try {
    if ($setConsent) $setConsent('accepted')
    else if (window.__setConsent) window.__setConsent('accepted')
    if ($enableTracking) $enableTracking()
    else if (window.__enableTracking) window.__enableTracking()
  } finally {
    visible.value = false
  }
}

// Do not set any cookies on reject; simply close the banner.
const reject = () => {
  visible.value = false
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter, .fade-leave-to { opacity: 0; }

.cookie-banner {
  position: fixed;
  bottom: 24px;
  left: 24px;
  z-index: 999999; /* max 32-bit int to exceed most widget overlays (e.g., Crisp) */
  pointer-events: none; /* so only the card receives events */
}
.cookie-card {
  width: 400px;
  max-width: calc(100vw - 24px);
  background: #ffffff;
  color: #1f2937; /* slate-800 */
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  padding: 16px 16px 12px 16px;
  pointer-events: auto;
}
.cookie-heading {
  font-weight: 600;
  font-size: 16px;
  line-height: 1.4;
  color: var(--clr-text-primary);
}
.cookie-subtext {
  margin-top: 4px;
  color: var(--clr-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}
.cookie-actions {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.btn.reject {
  color: var(--clr-text-secondary);
  text-decoration: none;
  background: transparent;
  border: none;
  padding: 6px 12px;
  font-weight: 600;
}
.btn.reject:hover {
  color: var(--clr-text-primary);
  font-weight: 600;
}
.btn.accept {
  background: var(--clr-primary);
  color: #ffffff;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 600;
}
.btn.accept:hover {
  background: var(--clr-primary-hover);
}
/* Utilities */
.link-underline {
  color: var(--clr-primary);
  font-weight: 500;
  text-decoration: none;
  border-bottom: 1px solid rgba(0,0,0,0);
  transition: color .15s ease, border-color .15s ease;
}
.link-underline:hover {
  color: var(--clr-primary-hover);
  border-bottom-color: var(--clr-primary-hover);
}
.link-underline:focus-visible {
  outline: 2px solid var(--clr-primary);
  outline-offset: 2px;
  border-radius: 2px;
}

@media (max-width: 768px) {
  .cookie-banner { left: 16px; right: 16px; bottom: 16px; }
  .cookie-card { width: 100%; }
}
</style>
