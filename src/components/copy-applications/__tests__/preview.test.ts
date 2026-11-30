import { describe, expect, it } from 'vitest'
import { createApplications, decide, filterApplications } from '../preview'

describe('application preview', () => {
  it('keeps white-label examples separate and applies combined filters', () => {
    const partner = createApplications('white-label')
    expect(partner.every(row => row.ownerId === 'WL1001')).toBe(true)
    const all = createApplications('platform')
    const target = all.find(row => row.ownerId === 'MER6001')!
    expect(filterApplications(all, { keyword: target.uid, ownerType: '商户', business: target.business })).toEqual([target])
    expect(filterApplications(partner, { keyword: target.uid })).toEqual([])
  })
  it('records a decision once, keeping private notes separate from a rejection', () => {
    const rows = createApplications('platform')
    const pending = rows.find(row => row.status === '待人工审核')!
    expect(decide(pending, '未通过', ' ', '', 'now')).toBe(false)
    expect(decide(pending, '未通过', '交易记录不完整', '已复核', 'now')).toBe(true)
    expect(pending.reason).toBe('交易记录不完整')
    expect(pending.note).toBe('已复核')
    expect(decide(pending, '已通过', '重试', '', 'later')).toBe(false)
    expect(createApplications('platform').find(row => row.id === pending.id)?.status).toBe('待人工审核')
  })
})
