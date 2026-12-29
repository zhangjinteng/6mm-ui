import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { MmDeleteConfirmDialog } from '..'

const props = {
  modelValue: true, loading: false, title: '删除角色', target: '运营', message: '确认删除该角色？',
  description: '删除后，角色权限将失效。',
}

describe('MmDeleteConfirmDialog', () => {
  it('does not dismiss on mask click or confirm until the caller closes it', async () => {
    const wrapper = mount(MmDeleteConfirmDialog, { props, global: { stubs: { teleport: true } } })
    const panel = wrapper.get('[role="dialog"]')
    expect(panel.get('.mm-dialog__subtitle').text()).toBe('操作对象：运营')
    expect(panel.get('.mm-delete-confirm__icon svg').attributes('stroke')).toBe('var(--mm-color-danger)')
    expect(panel.attributes('aria-describedby')).toContain(panel.get('.mm-delete-confirm__content').attributes('id'))
    await wrapper.get('.mm-dialog__overlay').trigger('click')
    await wrapper.get('.mm-button--danger').trigger('click')
    expect(wrapper.emitted('confirm')).toHaveLength(1)
    await wrapper.setProps({ loading: true })
    expect(wrapper.get('.mm-button--danger').attributes('disabled')).toBeDefined()
    await wrapper.get('.mm-button--danger').trigger('click')
    await wrapper.get('.mm-button--default').trigger('click')
    expect(wrapper.find('.mm-dialog__close').exists()).toBe(false)
    expect(wrapper.emitted('confirm')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.setProps({ loading: false, error: '该角色仍在使用中' })
    expect(wrapper.text()).toContain('该角色仍在使用中')
    await wrapper.get('.mm-button--default').trigger('click')
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    wrapper.unmount()
  })

  it('treats the close button as cancel and reacts to changes of target', async () => {
    const wrapper = mount(MmDeleteConfirmDialog, { props, global: { stubs: { teleport: true } } })
    await wrapper.setProps({ target: 42 })
    expect(wrapper.get('.mm-dialog__subtitle').text()).toBe('操作对象：42')
    await wrapper.get('.mm-dialog__close').trigger('click')
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('confirm')).toBeUndefined()
    wrapper.unmount()
  })
})
