import { describe, expect, it, vi } from 'vitest'
import { createPeople, changeLeader, inScope, qualification, simulationHistory, leaderStatistics, usePeople, providePeople, leaderSubscriptions, leaderTerms } from '../people-model'
import { mount, flushPromises } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import PeoplePreview from '../PeoplePreview.vue'
import { createOperations } from '../operations-data'

describe('preview leader decisions', () => {
  it('isolates concurrent platform and merchant restrictions and records the reason', () => {
    const state = createPeople()
    const row = state.leaders.find(item => item.ownerId === 'MER6001' && item.business === '合约')!
    const before = state.changes.length
    expect(changeLeader(state, 'platform', row.key, '取消资格', '平台风控', { allowReapply: false })).toBe('')
    expect(changeLeader(state, 'merchant', row.key, '恢复资格', '核查通过')).toBeTruthy()
    expect(changeLeader(state, 'merchant', row.key, '取消资格', '本端复核')).toBe('')
    expect(changeLeader(state, 'merchant', row.key, '恢复资格', '商户复核完成')).toBe('')
    expect(qualification(row)).toBe('已取消')
    expect(changeLeader(state, 'platform', row.key, '解除申请限制', '允许重新申请')).toBe('')
    expect(qualification(row)).toBe('已取消')
    expect(changeLeader(state, 'platform', row.key, '恢复资格', '平台复核完成')).toBe('')
    expect(row.service).toBe('已暂停')
    expect(state.changes.length).toBe(before + 5)
    expect(state.changes[0].reason).toBe('平台复核完成')
  })
  it('allows only the platform to change or lock a grade, and checks scope and a reason', () => {
    const state = createPeople()
    const row = state.leaders[0]
    expect(inScope('merchant', row.ownerId)).toBe(false)
    for (const host of ['merchant', 'white-label'] as const) {
      expect(changeLeader(state, host, row.key, '调整等级', '复核', { grade: '黄金' })).toBeTruthy()
      expect(changeLeader(state, host, row.key, '锁定等级', '复核')).toBeTruthy()
    }
    expect(changeLeader(state, 'platform', row.key, '调整等级', ' ', { grade: '黄金' })).toBeTruthy()
    expect(changeLeader(state, 'platform', row.key, '调整等级', '复核', { grade: '黄金' })).toBe('')
    expect(changeLeader(state, 'platform', row.key, '锁定等级', '季度复核')).toBe('')
    expect(row.locked).toBe(true)
    expect(changeLeader(state, 'platform', row.key, '解除锁定', '恢复自动评定')).toBe('')
    expect(row.locked).toBe(false)
    expect(row.grade).toBe('黄金')
  })
  it('reconciles simulated fills and skipped signals to the project balance without real ledger entries', () => {
    for (const trial of createPeople().trials) {
      const timeline = simulationHistory(trial)
      expect(timeline.orders.filter(order=>order.status==='模拟成交')).toHaveLength(8)
      expect(timeline.orders.filter(order=>order.status==='已跳过')).toHaveLength(2)
      expect(timeline.flows[0].after).toBe(trial.equity)
      expect(timeline.flows.every(row=>row.account===trial.account)).toBe(true)
    }
  })
  it('keeps qualification audit IDs stable under scope filtering and rejects foreign IDs',()=>{
    const all=createPeople(),merchant=createPeople('merchant')
    const own=all.changes.filter(row=>row.ownerId==='MER6001')
    expect(merchant.changes.map(row=>row.id)).toEqual(own.map(row=>row.id))
    expect(merchant.changes.some(row=>row.id===all.changes.find(r=>r.ownerId==='WL1001')!.id)).toBe(false)
  })
  it('keeps real accounts, trial balances and changes in separate collections', () => {
    const state = createPeople()
    expect(state.relations.every(row => row.account.startsWith('COPY') && row.id.startsWith('REL'))).toBe(true)
    expect(state.trials.every(row => row.account.startsWith('SIM') && row.id.startsWith('TRY'))).toBe(true)
    expect(state.trials.every(row => state.relations.some(real => real.uid === row.uid && real.leaderKey === row.leaderKey))).toBe(true)
  })
})

describe('people screens', () => {
  it('opens the matching business profile and saves a grade with an audit row', async () => {
    const view = mount(PeoplePreview, { attachTo: document.body, props: { host:'platform',page:'copy-leaders',reference:'LDR1001:预测' } })
    const button = (name:string) => view.findAll('button').find(el => el.text()===name)!
    expect(view.get('h1').text()).toBe('北辰')
    await button('调整等级').trigger('click')
    await flushPromises()
    const dialog = document.querySelector<HTMLElement>('[role=dialog]')!
    const select = dialog.querySelector('select')!
    select.value='传奇'
    select.dispatchEvent(new Event('change'))
    const area = dialog.querySelector('textarea')!
    area.value='完成收益复核'
    area.dispatchEvent(new Event('input'))
    const save = [...dialog.querySelectorAll('button')].find(el=>el.textContent==='确认')!
    save.click()
    await flushPromises()
    expect(view.text()).toContain('传奇')
    await button('申请与变更记录').trigger('click')
    expect(view.text()).toContain('完成收益复核')
    await view.setProps({page:'copy-leader-changes', reference:''})
    expect(view.text()).toContain('完成收益复核')
    view.unmount()
  })
  it('excludes foreign deep links and hides platform grading controls for a merchant', async () => {
    const view = mount(PeoplePreview, { props: { host:'merchant',page:'copy-leaders',reference:'LDR1001' } })
    expect(view.text()).not.toContain('北辰')
    await view.setProps({reference:'LDR1002'})
    expect(view.text()).toContain('海盐')
    expect(view.text()).not.toContain('调整等级')
    await view.setProps({page:'copy-trials',reference:'TRY4001'})
    expect(view.text()).not.toContain('1000.00')
    view.unmount()
  })
  it('links the real relationship and simulated copy separately and honors scoped search', async () => {
    const view = mount(PeoplePreview, { props: { host:'white-label',page:'copy-follow-accounts',reference:'COPY8001' } })
    const tab = view.findAll('button').find(el=>el.text()==='模拟资金')!
    await tab.trigger('click')
    expect(view.text()).toContain('SIM9001')
    await view.findAll('button').find(el=>el.text()==='TRY4001')!.trigger('click')
    expect(view.emitted('navigate')?.at(-1)).toEqual(['copy-trials','TRY4001'])
    await view.setProps({page:'copy-trials', reference:'LDR1002'})
    expect(view.get('h1').text()).toBe('模拟跟单')
    expect(view.text()).not.toContain('TRY4003')
    view.unmount()
  })
})

describe('leader performance period',()=>{
  it('counts booked trades and floating results separately while preserving the opening equity',()=>{
    const book=createOperations('white-label'), l=createPeople().leaders[0]
    const seven=leaderStatistics(book,l,7), month=leaderStatistics(book,l,30)
    expect(seven.winsLosses).toBe('0 / 0')
    expect(seven.winRate).toBe('—')
    expect(month.winsLosses).toBe('1 / 2')
    expect(month.winRate).toBe('33.33%')
    expect(Number(seven.periodPnl)).toBeGreaterThan(0)
    expect(month.drawdown).toBe('3.00%')
  })
})

describe('workspace preview state',()=>{
  it('seeds once on first use, applies the host scope and discards state with the workspace', async ()=>{
    const readBook=vi.fn(()=>createOperations('merchant'))
    const show=ref(false)
    const Child=defineComponent({ setup() {
      const state=usePeople(),row=state.leaders[0]
      expect(state.leaders.every(r=>r.ownerId==='MER6001')).toBe(true)
      return ()=>h('button',{onClick:()=>changeLeader(state,'merchant',row.key,'取消资格','本端复核')},qualification(row))
    }})
    const Host=defineComponent({ setup() {
      providePeople(()=>'merchant',readBook)
      return ()=>show.value?h(Child):h('span')
    }})
    const w=mount(Host)
    expect(readBook).not.toHaveBeenCalled()
    show.value=true;await flushPromises()
    expect(readBook).toHaveBeenCalledTimes(1)
    await w.get('button').trigger('click')
    show.value=false;await flushPromises()
    show.value=true;await flushPromises()
    expect(w.text()).toBe('已取消')
    expect(readBook).toHaveBeenCalledTimes(1)
    w.unmount()
    const fresh=mount(Host)
    expect(fresh.text()).toBe('正常')
    expect(readBook).toHaveBeenCalledTimes(2)
    fresh.unmount()
  })
})

describe('leader seat occupancy',()=>{
  it('counts paused subscribers until exit and tracks executing users separately',()=>{
    const state=createPeople(),leader=state.leaders.find(row=>row.id==='LDR1001' && row.business==='合约')!
    expect(leaderSubscriptions(state.relations,leader)).toMatchObject({occupied:1,executing:1})
    expect(changeLeader(state,'platform',leader.key,'取消资格','复核')).toBe('')
    expect(leaderSubscriptions(state.relations,leader)).toMatchObject({occupied:1,executing:0})
  })
})

describe('grade rights',()=>{
  it('recomputes seats and the allowed current rate against settings when the grade changes',()=>{
    const leader={...createPeople().leaders[0],equity:'1000.00'}
    const rules={start0:'0',seats0:'0',start1:'100',seats1:'40',start2:'1000',seats2:'80',extra0:'0',extra5:'300',cap0:'10',cap5:'15'}
    expect(leaderTerms(leader,rules,{})).toEqual({cap:80,shareRate:'10%'})
    leader.grade='传奇'
    expect(leaderTerms(leader,rules,{rate5:'20'})).toEqual({cap:380,shareRate:'15%'})
  })
})
