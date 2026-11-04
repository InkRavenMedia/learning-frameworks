import { readonly, ref } from 'vue'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'ai-lab.theme'
const DEFAULT_THEME: Theme = 'dark'
const theme = ref<Theme>(DEFAULT_THEME)

function applyTheme(value: Theme): void {
  theme.value = value
  document.documentElement.dataset.theme = value
}

export function initializeTheme(): void {
  let initialTheme: Theme = DEFAULT_THEME

  try {
    if (window.localStorage.getItem(STORAGE_KEY) === 'light') initialTheme = 'light'
  } catch {
    // Keep the dark default when browser storage is unavailable.
  }

  applyTheme(initialTheme)
}

function toggleTheme(): void {
  applyTheme(theme.value === 'light' ? 'dark' : 'light')

  try {
    window.localStorage.setItem(STORAGE_KEY, theme.value)
  } catch {
    // Switching still works for this session without browser storage.
  }
}

export function useTheme() {
  return { theme: readonly(theme), toggleTheme }
}
