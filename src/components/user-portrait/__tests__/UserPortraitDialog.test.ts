import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { MmQueryBar, type QueryBarField } from '../../query-bar'
import Dialog from '../UserPortraitDialog.vue'
import type { UserPortrait } from '../types'

afterEach(() => { document.body.innerHTML = '' })
const snapshot = (id: number): UserPortrait => ({
  detail: { user_id: id, public_user_id: 91000 + id, username: 'profile-' + id },
  account: {wallet_balance: '421.25'}, positions: [], orders: null, volume_30d: '32', realized_pnl: '-2',
})

it('uses the exact selected UID for lazy tables and never renders privileged actions by default', async () => {
  const position = vi.fn(async () => ({rows: [], total: 0}))
  const wrapper = mount(Dialog, {props: {
    modelValue: true, subject: 1, request: async () => snapshot(1), tables: {position}, marketPrices: {},
  }})
  await flushPromises()
  expect(document.body.textContent).toContain('421.25')
  expect(document.body.textContent).not.toContain('重置密码')
  expect(document.body.textContent).not.toContain('合约流水')
  expect(position).not.toHaveBeenCalled()
  const tab = Array.from(document.body.querySelectorAll<HTMLElement>('[role="menuitem"]')).find(el => el.textContent?.includes('当前仓位'))
  expect(tab).toBeDefined()
  tab!.click()
  await flushPromises()
  expect(position).toHaveBeenCalledWith(expect.objectContaining({keyword:'uid:91001'}), expect.anything())
  wrapper.unmount()
})

it('does not show a late response for the previously selected user', async () => {
  let finish!: (data: UserPortrait) => void
  const wrapper = mount(Dialog, {props: {
    modelValue:true, subject:1, tables:{}, marketPrices:{},
    request: async (id: number | string) => id === 1 ? new Promise<UserPortrait>(resolve => {finish = resolve}) : snapshot(2),
  }})
  await wrapper.setProps({subject:2})
  await flushPromises()
  finish(snapshot(1))
  await flushPromises()
  expect(document.body.textContent).toContain('profile-2')
  expect(document.body.textContent).not.toContain('profile-1')
  wrapper.unmount()
})

it('opens and resets account changes to seven local dates without blocking custom ranges', async () => {
  vi.setSystemTime(new Date(2026, 11, 3, 12))
  const fundFlow = vi.fn(async () => ({ rows: [], hasMore: false }))
  const wrapper = mount(Dialog, { props: {
    modelValue: true, subject: 1, initialTab: 'fundFlow', request: async () => snapshot(1),
    tables: { fundFlow }, marketPrices: {},
  } })
  try {
    await flushPromises()
    const tabs = Array.from(document.body.querySelectorAll('[role="menuitem"]'), el => el.textContent?.trim())
    expect(tabs).toContain('合约流水')
    expect(tabs).not.toContain('资金流水')
    expect(document.body.querySelector('section[aria-label="合约流水"]')).not.toBeNull()
    const calls = () => fundFlow.mock.calls
    const defaults = { start_time: '2026-11-27 00:00:00', end_time: '2026-12-03 23:59:59' }
    expect(calls()).toHaveLength(1)
    expect(fundFlow).toHaveBeenLastCalledWith(expect.objectContaining({ ...defaults, keyword: 'uid:91001' }), expect.anything())
    const queryBar = wrapper.getComponent(MmQueryBar)
    expect((queryBar.props('fields') as QueryBarField[]).find(field => field.key === 'time_range')?.defaultValue)
      .toEqual(['2026-11-27', '2026-12-03'])
    queryBar.vm.$emit('query', { time_range: ['2026-10-02', '2026-10-04'] })
    await flushPromises()
    expect(fundFlow).toHaveBeenLastCalledWith(expect.objectContaining({
      start_time: '2026-10-02 00:00:00', end_time: '2026-10-04 23:59:59',
    }), expect.anything())

    const reset = queryBar.findAll('button').find(button => button.text().trim() === '重置')
    expect(reset).toBeDefined()
    await reset!.trigger('click')
    await flushPromises()
    expect(calls()).toHaveLength(3)
    expect(fundFlow).toHaveBeenLastCalledWith(expect.objectContaining(defaults), expect.anything())
  } finally {
    wrapper.unmount()
    vi.useRealTimers()
  }
})
