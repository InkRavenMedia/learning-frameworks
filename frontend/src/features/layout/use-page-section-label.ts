import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { useTranslations } from '@/i18n/use-translations'

export function usePageSectionLabel() {
  const route = useRoute()
  const { translate } = useTranslations()

  return computed(() => {
    const { navigation, sectionLabelKey } = route.meta
    if (!navigation || !sectionLabelKey) return undefined

    const number = String(navigation.order).padStart(2, '0')
    return `${number} / ${translate(sectionLabelKey)}`
  })
}
