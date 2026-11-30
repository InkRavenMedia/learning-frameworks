import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import HeaderNavigation from './HeaderNavigation.vue'
import itemStyles from './components/HeaderNavigationItem/HeaderNavigationItem.module.scss'

describe('HeaderNavigation', () => {
  it('localizes route labels and reacts to locale changes', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/chat',
          name: 'chat',
          component: { template: '<div />' },
          meta: {
            navigation: {
              translationKey: HEADER_TRANSLATION.chat,
              order: 1,
            },
          },
        },
        {
          path: '/knowledge',
          name: 'knowledge',
          component: { template: '<div />' },
          meta: {
            navigation: {
              translationKey: HEADER_TRANSLATION.knowledge,
              order: 2,
            },
          },
        },
      ],
    })
    const i18n = createI18n({
      legacy: false,
      locale: 'en',
      fallbackLocale: 'en',
      messages: { en, de },
    })

    await router.push('/chat')
    await router.isReady()

    const wrapper = mount(HeaderNavigation, {
      global: { plugins: [router, i18n] },
    })

    const labelSelector = `.${itemStyles.header_navigation_label}`
    expect(wrapper.findAll(labelSelector).map((item) => item.text())).toEqual([
      'Chat',
      'Knowledge',
    ])

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.findAll(labelSelector).map((item) => item.text())).toEqual([
      'Chat',
      'Wissen',
    ])
  })
})
