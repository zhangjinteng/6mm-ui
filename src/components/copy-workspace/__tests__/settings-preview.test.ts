import { mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { createMmLocaleContext, mmLocaleKey } from '../../../composables/use-locale'
import SettingsPreview from '../SettingsPreview.vue'
import { demoAmount } from '../settings-catalog'

let wrapper: VueWrapper | undefined
const button = (label: string) => wrapper!.findAll('button').find(b => b.text() === label)!
function view(page: string, host: 'platform' | 'merchant' | 'white-label' = 'platform') {
  wrapper = mount(SettingsPreview, { props: { page,host }, attachTo:document.body, global: { stubs:{ teleport:true } } })
  return wrapper
}
afterEach(() => { wrapper?.unmount(); document.body.innerHTML = '' })
describe('local copy configuration', () => {
  it('supports save, cancel, validation and restores only this host on navigation', async () => {
    const w = view('copy-application-settings','white-label')
    const input = () => w.get('input[aria-label*="被拒后"]')
    const initial = (input().element as HTMLInputElement).value
    await input().setValue(366)
    await button('保存当前配置').trigger('click')
    expect(w.get('[role=alert]').text()).toContain('365')
    await button('取消修改').trigger('click')
    expect((input().element as HTMLInputElement).value).toBe(initial)
    await input().setValue(16)
    await button('保存当前配置').trigger('click')
    await w.setProps({page:'copy-products'})
    await w.setProps({page:'copy-application-settings'})
    expect((input().element as HTMLInputElement).value).toBe('16')
    await w.setProps({host:'merchant'})
    expect((input().element as HTMLInputElement).value).toBe(initial)
  })
  it('limits tenant grades to their actual rates and checks the platform ceiling', async () => {
    const w = view('copy-grade-settings','merchant')
    expect(button('编辑等级')).toBeUndefined()
    expect(button('编辑规则')).toBeUndefined()
    await button('编辑实际比例').trigger('click')
    const input = w.get('input[aria-label="青铜实际分润比例（%）"]')
    await input.setValue(11)
    await button('保存').trigger('click')
    expect(w.get('[role=alert]').text()).toContain('10')
    await w.get('input[aria-label="青铜实际分润比例（%）"]').setValue(8)
    await button('保存').trigger('click')
    expect(w.text()).toContain('已保存当前预览配置')
    await w.setProps({page:'copy-display'})
    expect(w.text()).toContain('访问权限')
  })
  it('filters games and currencies, validates and isolates edits inside a coin drawer', async () => {
    const w = view('copy-products','merchant')
    expect(w.text()).not.toContain('SOL/USDT')
    await button('预测').trigger('click')
    await w.get('select[aria-label="预测玩法"]').setValue('自选预测')
    await w.get('input[type=search]').setValue('BTC')
    await button('配置').trigger('click')
    await w.get('input[aria-label="单笔最小下注（U）"]').setValue(75)
    await w.get('input[aria-label="单笔下注上限（U）"]').setValue(50)
    await button('保存').trigger('click')
    expect(w.get('[role=alert]').text()).toContain('最小金额')
    await button('取消').trigger('click')
    await button('配置').trigger('click')
    expect((w.get('input[aria-label="单笔最小下注（U）"]').element as HTMLInputElement).value).toBe('5')
    await w.setProps({authorized:false})
    expect(w.text()).toContain('访问权限')
  })
  it('renders localized fields, tag conditions and instrument detail while preserving model values', async () => {
    const w = mount(SettingsPreview, { props:{host:'platform',page:'copy-display'}, attachTo:document.body,
      global:{provide:{[mmLocaleKey as symbol]:createMmLocaleContext('en-US')},stubs:{teleport:true}} })
    wrapper = w
    expect(w.get('h2').text()).toBe('Lead trader tags')
    expect(w.text()).toContain('High win rate')
    await w.get('input[type=search]').setValue('Bronze')
    expect(w.text()).toContain('No matching tags.')
    await w.setProps({page:'copy-products'})
    await button('Prediction').trigger('click')
    await w.get('select[aria-label="Prediction game"]').setValue('涨跌预测')
    await button('Configure').trigger('click')
    expect(w.text()).toContain('Minimum stake (U)')
    await button('30s').trigger('click')
    expect(w.text()).toContain('Period minimum (U)')
  })
  it('renders the six native pages and previews net equity after reserves', async () => {
    const w = view('copy-rules')
    expect(w.text()).toContain('原占名额保留至退出完成')
    for (const page of ['copy-application-settings','copy-grade-settings','copy-display','copy-products','copy-frontend-settings']) {
      await w.setProps({page})
      expect(w.find('h2').exists()).toBe(true)
    }
    await w.get('input[aria-label*="用户应付分润预留"]').setValue(100)
    await nextTick()
    expect(w.text()).toContain('4.00 U')
    expect(demoAmount({mode:'智能比例',signal:'1',userAssets:'5',userReserve:'0',leaderAssets:'10',leaderReserve:'10'})).toContain('跳过')
  })
})
