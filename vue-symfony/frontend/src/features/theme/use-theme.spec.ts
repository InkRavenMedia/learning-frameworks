import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { initializeTheme, useTheme } from './use-theme'

beforeEach(() => {
  localStorage.clear()
  initializeTheme()
})

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
  initializeTheme()
})

describe('theme preference', () => {
  it.each(['light', 'dark'])('restores a saved %s theme on the document', (value) => {
    localStorage.setItem('ai-lab.theme', value)
    initializeTheme()

    expect(useTheme().theme.value).toBe(value)
    expect(document.documentElement.dataset.theme).toBe(value)
  })

  it('uses dark for an absent or invalid preference', () => {
    expect(useTheme().theme.value).toBe('dark')
    localStorage.setItem('ai-lab.theme', 'invalid')
    initializeTheme()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('shares theme state, applies toggles, and persists them for the next startup', () => {
    const first = useTheme()
    const second = useTheme()
    first.toggleTheme()

    expect(second.theme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('ai-lab.theme')).toBe('light')
    initializeTheme()
    expect(first.theme.value).toBe('light')

    second.toggleTheme()
    expect(first.theme.value).toBe('dark')
    expect(localStorage.getItem('ai-lab.theme')).toBe('dark')
  })

  it('initializes and switches even when browser storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable')
    })

    initializeTheme()
    useTheme().toggleTheme()

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(useTheme().theme.value).toBe('light')
  })
})
