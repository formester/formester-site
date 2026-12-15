import { ref } from 'vue'

// The language bar stays closed for good once the visitor closes it, follows it,
// or picks a language in the footer switcher. The flag is shared so the switcher
// can close the bar even when the choice doesn't change the page.
// Module state is safe here: it only changes from browser events, never on the server.
const STORAGE_KEY = 'formester_language_bar'
const dismissed = ref(false)

const loadDismissal = () => {
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'dismissed') dismissed.value = true
  } catch {
    // Storage blocked: treat the bar as not dismissed.
  }
}

const dismiss = () => {
  dismissed.value = true
  try {
    localStorage.setItem(STORAGE_KEY, 'dismissed')
  } catch {
    // Storage blocked: the bar stays closed until the next full page load.
  }
}

export const useLanguageBar = () => ({ dismissed, loadDismissal, dismiss })
