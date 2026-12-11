import { computed, onMounted, onUnmounted, ref } from 'vue'

import { fetchJson, isJsonObject } from '@/api/json/fetch'
import { useTranslations } from '@/i18n/use-translations'

const APP_MODE = {
  Demo: 'demo',
  Live: 'live',
} as const

type AppMode = (typeof APP_MODE)[keyof typeof APP_MODE]

const MODE_UNAVAILABLE = 'unavailable'

const FOOTER_TRANSLATION = {
  demo: 'footer.demo',
  live: 'footer.live',
  [MODE_UNAVAILABLE]: 'footer.unavailable',
  localOnly: 'footer.localOnly',
  tagline: 'footer.tagline',
  saved: 'footer.saved',
  session: 'footer.session',
  storageHint: 'footer.storageHint',
} as const

export function useFooterTranslations() {
  const { translate } = useTranslations()
  const mode = ref<AppMode | typeof MODE_UNAVAILABLE>(APP_MODE.Demo)
  const request = new AbortController()

  onMounted(async () => {
    try {
      const data = await fetchJson('/api/app-info', { signal: request.signal })
      if (isJsonObject(data) && (data.mode === APP_MODE.Demo || data.mode === APP_MODE.Live)) {
        mode.value = data.mode
      } else {
        mode.value = MODE_UNAVAILABLE
      }
    } catch {
      if (!request.signal.aborted) {
        mode.value = MODE_UNAVAILABLE
      }
    }
  })

  onUnmounted(() => request.abort())

  return computed(() => ({
    modeLabel: translate(FOOTER_TRANSLATION[mode.value]),
    localOnly: translate(FOOTER_TRANSLATION.localOnly),
    tagline: translate(FOOTER_TRANSLATION.tagline),
  }))
}

export function useFooterStorageTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    saved: translate(FOOTER_TRANSLATION.saved),
    session: translate(FOOTER_TRANSLATION.session),
    storageHint: translate(FOOTER_TRANSLATION.storageHint),
  }))
}
