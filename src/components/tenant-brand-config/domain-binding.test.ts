import { flushPromises, mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import DomainBindingPanel from './DomainBindingPanel.vue'
import type { DomainBindingRequest } from './model'

describe('shared domain onboarding', () => {
  it('leaves paused cleanup read-only and polls only while another domain is pending',async()=>{
    vi.useFakeTimers()
    const paused={domain:'paused.example.com',status:'cleanup_paused',dnsRecords:[]}
    const request=vi.fn<DomainBindingRequest>()
      .mockResolvedValueOnce({bindings:[paused,{...paused,domain:'other.example.com',status:'deleting'}]})
      .mockResolvedValue({bindings:[paused]})
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    try {
      await flushPromises()
      expect(w.get('article').text()).toContain('解绑清理已暂停，请联系运维核查')
      expect(w.get('article').find('button').exists()).toBe(false)
      await vi.advanceTimersByTimeAsync(15000)
      expect(request).toHaveBeenCalledTimes(2)
      await vi.advanceTimersByTimeAsync(60000)
      expect(request).toHaveBeenCalledTimes(2)
    } finally { w.unmount(); vi.useRealTimers() }
  })
  it('hides cancellation during onboarding without hiding retry or the active binding’s unlink action',async()=>{
    const statuses=['waiting_for_dns','creating','provisioning','pending_validation','deploying','publishing','deleting','active']
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:statuses.map(status=>({
      domain:status+'.example.com',status,dnsRecords:[],retryable:status==='deploying'
    }))}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    await flushPromises()
    const cards=w.findAll('article')
    expect(cards.filter(card=>card.text().includes('取消接入 / 解绑')).map(card=>card.get('strong').text()))
      .toEqual(['waiting_for_dns.example.com','active.example.com'])
    expect(cards.find(card=>card.get('strong').text()==='deploying.example.com')!.get('button').text()).toBe('重试原操作')
    w.unmount()
  })
  it('shows tenant usage and blocks new requests when over quota, without offering tenant-side edits',async()=>{
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[],quota:{used:5,limit:3}}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    await flushPromises()
    expect(w.text()).toContain('5 / 3')
    expect(w.find('input[type="number"]').exists()).toBe(false)
    await w.get('input').setValue('fourth.example.com')
    await w.get('form').trigger('submit')
    expect(request).toHaveBeenCalledTimes(1)
    w.unmount()
  })
  it('lets a platform editor allocate slots independently of the brand draft',async()=>{
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[],quota:{used:3,limit:3}}))
    const saveQuota=vi.fn(async()=>({quota:{used:3,limit:5}}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,saveQuota,editable:true,english:false,disabled:false}})
    await flushPromises()
    const limit=w.get('input[type="number"]')
    const save=w.findAll('button').find(b=>b.text()==='保存配额')!
    expect((limit.element as HTMLInputElement).value).toBe('3')
    for(const invalid of ['', '0', '21', '1.5', '3']){
      await limit.setValue(invalid)
      expect(save.element.disabled).toBe(true)
    }
    await limit.setValue('5')
    expect(save.element.disabled).toBe(false)
    await save.trigger('click')
    await flushPromises()
    expect(saveQuota).toHaveBeenCalledWith('10',5)
    expect(w.text()).toContain('3 / 5')
    w.unmount()
  })
  it('obtains DNS records, then verifies the saved hostname as a separate action', async () => {
    const request=vi.fn<DomainBindingRequest>(async (_,action)=>({bindings:action==='list'?[]:[{
      domain:'shop.example.com',status:action==='prepare'?'waiting_for_dns':'creating',
      dnsRecords:[{type:'TXT',name:'_6mm-verify',values:['unique-proof'],ownershipZone:'example.com'}]
    }]}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    await flushPromises()
    await w.get('input').setValue('shop.example.com')
    await w.get('form').trigger('submit')
    await flushPromises()
    expect(request).toHaveBeenNthCalledWith(2,'10','prepare','shop.example.com')
    expect(w.text()).toContain('unique-proof')
    expect(w.text()).toContain('请在 example.com 配置并保留此 TXT')
    expect(w.text()).toContain('无需重复添加')
    await w.findAll('button').find(b=>b.text().includes('开始验证'))!.trigger('click')
    await flushPromises()
    expect(request).toHaveBeenNthCalledWith(3,'10','verify','shop.example.com')
    w.unmount()
  })
  it('does not offer write actions to read-only operators', async () => {
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[{domain:'demo.test',status:'active',dnsRecords:[]}]}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:false,english:false,disabled:false}})
    await flushPromises()
    expect(w.find('form').exists()).toBe(false)
    expect(w.findAll('button').map(b=>b.text())).toEqual(['刷新状态'])
    w.unmount()
  })
})
