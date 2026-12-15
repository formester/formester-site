import { ref } from 'vue'

// Whether the cookie banner is on screen. The language bar waits for it so only
// one prompt shows at a time. Module state is safe here: it only changes in the browser.
const open = ref(false)

export const useCookieBanner = () => open
