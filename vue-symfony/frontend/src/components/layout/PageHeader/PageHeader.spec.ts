import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { PAGE_SECTION_TRANSLATION } from '@/features/layout/page-section-config'
import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import PageHeader from './PageHeader.vue'
import { PageHeaderVariant } from './page-header-variant'

async function mountHeader(variant?: PageHeaderVariant) {
  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
  const component = { template: '<div />' }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/conversation',
        component,
        meta: {
          navigation: { translationKey: HEADER_TRANSLATION.chat, order: 7 },
          sectionLabelKey: PAGE_SECTION_TRANSLATION.conversation,
        },
      },
      {
        path: '/workspace',
        component,
        meta: {
          navigation: { translationKey: HEADER_TRANSLATION.activity, order: 12 },
          sectionLabelKey: PAGE_SECTION_TRANSLATION.workspace,
        },
      },
      { path: '/other', component },
    ],
  })
  await router.push('/conversation')
  const wrapper = mount(PageHeader, {
    props: { title: 'Page title', variant },
    global: { plugins: [router, i18n] },
  })
  return { wrapper, router, i18n }
}

describe('PageHeader', () => {
  it('generates the breadcrumb from the current route and locale', async () => {
    const { wrapper, router, i18n } = await mountHeader()
    const breadcrumb = () => wrapper.get('p.page-header__breadcrumb')

    expect(breadcrumb().text()).toBe('07 / The conversation')
    expect(breadcrumb().get('svg').attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('h1').text()).toBe('Page title')

    await router.push('/workspace')
    await nextTick()
    expect(breadcrumb().text()).toBe('12 / Workspace')

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(breadcrumb().text()).toBe('12 / Arbeitsbereich')

    await router.push('/other')
    await nextTick()
    expect(wrapper.find('.page-header__breadcrumb').exists()).toBe(false)
    expect(wrapper.get('h1').text()).toBe('Page title')
  })

  it('uses the breadcrumb as the compact heading and falls back to the title', async () => {
    const { wrapper, router } = await mountHeader(PageHeaderVariant.Compact)
    const heading = wrapper.get('h1.page-header__breadcrumb')
    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(heading.text()).toBe('07 / The conversation')
    expect(heading.get('svg').attributes('aria-hidden')).toBe('true')

    await router.push('/other')
    await nextTick()
    expect(heading.text()).toBe('Page title')
  })
})
