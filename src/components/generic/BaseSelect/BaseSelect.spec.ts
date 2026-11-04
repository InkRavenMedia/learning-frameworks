import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import BaseSelect from './BaseSelect.vue'

enableAutoUnmount(afterEach)

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
]

function render() {
  return mount(BaseSelect, {
    props: { modelValue: 'apple', label: 'Fruit', options },
    attachTo: document.body,
  })
}

describe('BaseSelect', () => {
  it('navigates with arrow keys and commits the highlighted option with Enter', async () => {
    const wrapper = render()
    const trigger = wrapper.get<HTMLButtonElement>('[role="combobox"]')
    trigger.element.focus()
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'ArrowDown' })

    const activeId = trigger.attributes('aria-activedescendant')
    expect(wrapper.get(`[id="${activeId}"]`).text()).toBe('Banana')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(document.activeElement).toBe(trigger.element)

    await trigger.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toEqual([['banana']])
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger.element)
  })

  it('cancels keyboard navigation with Escape without changing the selection', async () => {
    const wrapper = render()
    const trigger = wrapper.get('[role="combobox"]')
    await trigger.trigger('keydown', { key: 'End' })
    await trigger.trigger('keydown', { key: 'Escape' })

    expect(wrapper.find('[role="listbox"]').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(trigger.text()).toBe('Apple')
  })

  it('matches typed labels and commits on Tab without preventing focus navigation', async () => {
    const wrapper = render()
    const trigger = wrapper.get('[role="combobox"]')
    await trigger.trigger('keydown', { key: 'c' })
    await trigger.trigger('keydown', { key: 'h' })
    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
    trigger.element.dispatchEvent(event)

    expect(wrapper.emitted('update:modelValue')).toEqual([['cherry']])
    expect(event.defaultPrevented).toBe(false)
  })

  it('closes on an outside pointer event and prevents opening when disabled or empty', async () => {
    const wrapper = render()
    const trigger = wrapper.get('[role="combobox"]')
    await trigger.trigger('click')
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await wrapper.setProps({ disabled: true })
    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await wrapper.setProps({ disabled: false, options: [] })
    expect(trigger.attributes('disabled')).toBeDefined()
  })
})
