import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { message } from '../message'

afterEach(() => {
  message.closeAll()
  vi.useRealTimers()
})

describe('message service', () => {
  it.each(['success', 'warning', 'info', 'error', 'primary'] as const)('renders the %s shortcut without a close button by default', async (type) => {
    message[type]('测试提示')
    await nextTick()
    const item = document.body.querySelector(`.mm-message--${type}`)
    expect(item?.textContent).toBe('测试提示')
    expect(item?.querySelector('.mm-message__icon')).not.toBeNull()
    expect(item?.querySelector('button')).toBeNull()
  })

  it('queues messages and returns idempotent close handles', async () => {
    const first = message.info({ duration: 0, message: '队列第一项' })
    message.success({ duration: 0, message: '队列第二项' })
    await nextTick()

    const items = Array.from(document.body.querySelectorAll('.mm-message'))
    expect(items.map((item) => item.textContent)).toEqual([
      expect.stringContaining('队列第一项'),
      expect.stringContaining('队列第二项'),
    ])
    expect(document.body.querySelector('.mm-message-stack')?.getAttribute('aria-label')).toBe('消息通知')

    first.close()
    first.close()
    await nextTick()
    expect(document.body.textContent).not.toContain('队列第一项')
    expect(document.body.textContent).toContain('队列第二项')
  })

  it('removes timed messages and tears down an empty host', async () => {
    vi.useFakeTimers()
    message({ duration: 80, message: '短消息' })
    await nextTick()
    vi.advanceTimersByTime(80)
    await nextTick()
    await Promise.resolve()
    expect(document.body.querySelector('.mm-message-stack')).toBeNull()
  })
})
