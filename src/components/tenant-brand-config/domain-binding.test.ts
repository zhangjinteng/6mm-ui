import { flushPromises, mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import DomainBindingPanel from './DomainBindingPanel.vue'
import type { DomainBindingRequest, DomainBindingRow } from './model'

describe('shared domain onboarding', () => {
  it('links concrete domains to HTTPS in a new tab without changing management', async () => {
    const request = vi.fn<DomainBindingRequest>(async () => ({
      bindings: [{ domain: 'shop.example.com', status: 'active', dnsRecords: [] }]
    }))
    const w = mount(DomainBindingPanel, { global: { stubs: { teleport: true } }, props: {
      siteId: '10', request, editable: true, english: false, disabled: false,
      published: ['legacy.example.com', '*.example.com', 'example.com/path']
    } })
    try {
      await flushPromises()
      const links = w.findAll('tbody a')
      expect(links.map(link => [link.text(), link.attributes('href'), link.attributes('target'), link.attributes('rel')]))
        .toEqual(['shop.example.com', 'legacy.example.com'].map(host => [
          host, 'https://' + host, '_blank', 'noopener noreferrer'
        ]))
      await w.get('tbody button').trigger('click')
      expect(w.get('[role="dialog"]').text()).toContain('shop.example.com')
      expect(request).toHaveBeenCalledTimes(1)
    } finally { w.unmount() }
  })
  it.each([0,3])('rejects root domain input without consuming quota (used: %i)',async used=>{
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[],quota:{used,limit:3}}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    await flushPromises()
    for(const root of [' IRUN.TOP. ','example.co.uk','例子。中国']){
      await w.get('input').setValue(root)
      expect(w.get('[role=alert]').text()).toBe('暂不支持根域名的添加')
      expect(w.get('button[type=submit]').element).toHaveProperty('disabled',true)
      await w.get('form').trigger('submit')
      expect(request).toHaveBeenCalledTimes(1)
    }
    await w.get('input').setValue('shop.example.co.uk')
    expect(w.find('[role=alert]').exists()).toBe(false)
    expect(w.get('button[type=submit]').element).toHaveProperty('disabled',used===3)
    w.unmount()
  })
  it('allows root domain onboarding only while the API enables it',async()=>{
    let enabled=false
    const request=vi.fn<DomainBindingRequest>(async(_,action,domain)=>({
      bindings: action==='prepare' ? [{domain:domain!,status:'waiting_for_dns',dnsRecords:[]}] : [],
      quota:{used:0,limit:5}, apexReady:enabled
    }))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    try {
      await flushPromises()
      const input=w.get('input'), submit=w.get('button[type=submit]')
      await input.setValue('example.co.uk')
      expect(submit.element).toHaveProperty('disabled',true)
      enabled=true
      await w.get('button').trigger('click')
      await flushPromises()
      expect(w.find('[role=alert]').exists()).toBe(false)
      expect(input.attributes('aria-invalid')).not.toBe('true')
      expect(submit.element).toHaveProperty('disabled',false)
      await w.get('form').trigger('submit')
      await flushPromises()
      expect(request).toHaveBeenLastCalledWith('10','prepare','example.co.uk')
      enabled=false
      await w.get('button').trigger('click')
      await flushPromises()
      await input.setValue('example.net')
      expect(submit.element).toHaveProperty('disabled',true)
    } finally { w.unmount() }
  })
  it('leaves paused cleanup read-only and polls only while another domain is pending',async()=>{
    vi.useFakeTimers()
    const paused={domain:'paused.example.com',status:'cleanup_paused',dnsRecords:[]}
    const request=vi.fn<DomainBindingRequest>()
      .mockResolvedValueOnce({bindings:[paused,{...paused,domain:'other.example.com',status:'deleting'}]})
      .mockResolvedValue({bindings:[paused]})
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    try {
      await flushPromises()
      expect(w.get('tbody').text()).toContain('解绑清理已暂停，请联系运维核查')
      expect(w.get('tbody').get('button').attributes('aria-haspopup')).toBe('dialog')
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
    const w=mount(DomainBindingPanel,{global:{stubs:{teleport:true}},props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    await flushPromises()
    const unlink=[]
    for(const row of w.findAll('tbody')){
      const manage=row.find('button')
      if(!manage.exists())continue
      await manage.trigger('click')
      const dialog=w.get('[role="dialog"]')
      expect(dialog.text()).toContain(row.get('strong').text())
      if(dialog.text().includes('取消接入 / 解绑'))unlink.push(row.get('strong').text())
      if(row.get('strong').text()==='deploying.example.com')expect(dialog.text()).toContain('手动重试')
      await dialog.get('footer').findAll('button').find(b=>b.text()==='关闭')!.trigger('click')
      expect(w.find('[role="dialog"]').exists()).toBe(false)
    }
    expect(unlink).toEqual(['waiting_for_dns.example.com','active.example.com'])
    w.unmount()
  })
  it('expedites a failed binding from the footer without resubmitting or stopping status polling', async()=>{
    vi.useFakeTimers()
    const row={domain:'shop.example.com',status:'creating',dnsRecords:[]}
    const request=vi.fn<DomainBindingRequest>()
      .mockResolvedValueOnce({bindings:[{...row,canRetryEarly:true}]})
      .mockResolvedValue({bindings:[row]})
    const w=mount(DomainBindingPanel,{global:{stubs:{teleport:true}},props:{siteId:'10',request,editable:false,disabled:false,english:false}})
    try {
      await flushPromises()
      await w.get('tbody button').trigger('click')
      const buttons=()=>w.get('[role="dialog"] footer').findAll('button')
      expect(buttons().map(b=>b.text())).toEqual(['关闭'])
      await w.setProps({editable:true,disabled:true})
      expect(buttons()[0].element.disabled).toBe(true)
      await w.setProps({disabled:false})
      expect(buttons().map(b=>b.text())).toEqual(['手动重试','关闭'])
      await buttons()[0].trigger('click')
      await flushPromises()
      expect(request).toHaveBeenLastCalledWith('10','retry',row.domain)
      expect(buttons().map(b=>b.text())).toEqual(['关闭'])
      await vi.advanceTimersByTimeAsync(15000)
      expect(request).toHaveBeenLastCalledWith('10','list',undefined,undefined,{background:true})
    } finally {w.unmount();vi.useRealTimers()}
  })
  it('marks only timer-driven status requests as background', async () => {
    vi.useFakeTimers()
    const request = vi.fn<DomainBindingRequest>().mockResolvedValue({
      bindings: [{ domain: 'shop.example.com', status: 'deploying', dnsRecords: [] }]
    })
    const w = mount(DomainBindingPanel, {
      props: { siteId: '10', request, editable: true, disabled: false, english: false }
    })
    try {
      await flushPromises()
      expect(request.mock.calls).toEqual([['10', 'list', undefined]])
      await vi.advanceTimersByTimeAsync(15000)
      expect(request).toHaveBeenLastCalledWith('10', 'list', undefined, undefined, { background: true })
      await w.findAll('button').find(button => button.text() === '刷新状态')!.trigger('click')
      await flushPromises()
      expect(request).toHaveBeenLastCalledWith('10', 'list', undefined)
      expect(request).toHaveBeenCalledTimes(3)
      await vi.advanceTimersByTimeAsync(15000)
      expect(request).toHaveBeenLastCalledWith('10', 'list', undefined, undefined, { background: true })
    } finally { w.unmount(); vi.useRealTimers() }
  })
  it('includes published-only domains once without inventing a binding or unlink action', async()=>{
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[{domain:'shop.example.co.uk',status:'active',dnsRecords:[]}]}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:true,disabled:false,english:false,published:['shop.example.co.uk','example.co.uk']}})
    await flushPromises()
    const rows=w.findAll('tbody')
    expect(rows).toHaveLength(2)
    expect(rows[0].text()).toContain('子域名')
    expect(rows[1].text()).toContain('根域名')
    expect(rows[1].text()).toContain('已配置')
    expect(rows[1].find('button').exists()).toBe(false)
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
      domain:'shop.example.com',status:action==='verify'?'creating':'waiting_for_dns',ownershipVerified:action!=='prepare',
      dnsRecords:[{type:'TXT',name:'_6mm-verify',values:['unique-proof'],ownershipZone:'example.com'},
        ...['shop','api','ws'].map(name=>({type:'CNAME',name,values:['target.example.net']}))],
      dependencies:[{domain:'api.example.com',status:'active'},{domain:'ws.example.com',status:'creating'}]
    }]}))
    const w=mount(DomainBindingPanel,{global:{stubs:{teleport:true}},props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    await flushPromises()
    await w.get('input').setValue('shop.example.com')
    await w.get('form').trigger('submit')
    await flushPromises()
    expect(request).toHaveBeenNthCalledWith(2,'10','prepare','shop.example.com')
    expect(w.get('[role="dialog"]').text()).toContain('unique-proof')
    expect(w.get('table').text()).not.toContain('unique-proof')
    expect(w.text()).toContain('请在 example.com 配置并保留此 TXT')
    expect(w.text()).toContain('无需重复添加')
    const host=w.get('[role="dialog"] table td:nth-child(2)')
    expect(host.get('code').text()).toBe('_6mm-verify')
    const writeText=vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    try {
      await host.get('button').trigger('click')
      expect(writeText).toHaveBeenCalledWith('_6mm-verify')
    } finally { vi.unstubAllGlobals() }
    await w.findAll('button').find(b=>b.text()==='验证域名归属')!.trigger('click')
    await flushPromises()
    expect(request).toHaveBeenNthCalledWith(3,'10','verifyOwnership','shop.example.com')
    const records=w.get('[role="dialog"] table').findAll('tbody tr')
    expect(w.findAll('[role="dialog"] th').map(th=>th.text())).toEqual(['类型','主机记录','记录值','验证状态'])
    expect(records.map(row=>row.findAll('code').map(cell=>cell.text())))
      .toEqual(['shop','api','ws'].map(name=>[name,'target.example.net']))
    for(const row of records) expect(row.get('td:nth-child(3) button').attributes('aria-label')).toBe('复制 target.example.net')
    await w.findAll('button').find(b=>b.text()==='立即检测')!.trigger('click')
    await flushPromises()
    expect(request).toHaveBeenNthCalledWith(4,'10','verify','shop.example.com')
    expect(w.get('.wl-progress dt').text()).toBe('域名接入状态')
    expect(w.get('.wl-progress').text()).toContain('api.example.com已启用')
    expect(w.get('.wl-progress').text()).toContain('ws.example.com正在提交开通')
    await w.setProps({english:true})
    expect(w.get('.wl-progress dt').text()).toBe('Domain connection status')
    w.unmount()
  })
  it('requires explicit confirmation and sends the displayed version for the last domain', async () => {
    const domain='shop.example.com'
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[{domain,status:'active',dnsRecords:[]}]}))
    const w=mount(DomainBindingPanel,{global:{stubs:{teleport:true}},props:{siteId:'10',request,editable:true,
      english:false,disabled:false,published:[domain],configVersion:'23'}})
    const confirm=vi.spyOn(window,'confirm').mockReturnValue(false)
    try {
      await flushPromises()
      await w.get('tbody button').trigger('click')
      const unlink=w.get('[role="dialog"] footer').findAll('button').find(b=>b.text()==='取消接入 / 解绑')!
      await unlink.trigger('click')
      expect(confirm).toHaveBeenCalledWith(expect.stringContaining('最后一个域名'))
      expect(request).toHaveBeenCalledTimes(1)
      confirm.mockReturnValue(true)
      await unlink.trigger('click')
      await flushPromises()
      expect(request).toHaveBeenLastCalledWith('10','removeLast',domain,'23')
      expect(w.emitted('publication')).toBeTruthy()
    } finally {confirm.mockRestore();w.unmount()}
  })
  it('checks app impact before each unbind, but not when cancelling pending setup', async () => {
    const domain = 'shop.example.com'
    const request = vi.fn<DomainBindingRequest>(async () => ({ bindings: [
      { domain, status: 'active', dnsRecords: [], dependencies: [{ domain: 'api.example.com', status: 'active' }] },
      { domain: 'pending.example.com', status: 'waiting_for_dns', dnsRecords: [] },
    ] }))
    const warning = vi.fn().mockResolvedValueOnce('').mockResolvedValue('APP 将无法正常访问。')
    const w = mount(DomainBindingPanel, { global: { stubs: { teleport: true } }, props: {
      siteId: '10', request, editable: true, english: false, disabled: false, published: [domain],
      configVersion: '23', domainRemovalWarning: warning,
    } })
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    try {
      await flushPromises()
      const manage = w.findAll('tbody button')
      const unlink = async () => {
        await w.get('[role="dialog"] footer button').trigger('click')
        await flushPromises()
      }
      await manage[0].trigger('click')
      await unlink()
      expect(warning).toHaveBeenCalledWith('10')
      expect(confirm.mock.calls[0][0]).not.toContain('APP')
      await unlink()
      expect(confirm.mock.calls[1][0]).toMatch(/最后一个域名.*\n.*API\/WS.*\nAPP 将无法正常访问。/)
      await w.get('[role="dialog"] footer').findAll('button').at(-1)!.trigger('click')
      await manage[1].trigger('click')
      await unlink()
      expect(warning).toHaveBeenCalledTimes(2)
      expect(confirm.mock.calls[2][0]).not.toContain('APP')
      expect(request).toHaveBeenCalledTimes(1)
    } finally { confirm.mockRestore(); w.unmount() }
  })
  it('shows API and WS without individual unbind buttons and handles cleanup after website removal', async () => {
    const api:DomainBindingRow={domain:'api.example.com',role:'api',status:'active',dnsRecords:[]}
    const ws:DomainBindingRow={...api,domain:'ws.example.com',role:'ws'}
    const website:DomainBindingRow={domain:'shop.example.com',status:'active',dnsRecords:[],dependencies:[api,ws]}
    const request=vi.fn<DomainBindingRequest>()
      .mockResolvedValueOnce({bindings:[website,api,ws],quota:{used:3,limit:3}})
      .mockResolvedValueOnce({bindings:[{...api,status:'deleting',canRetryEarly:true},{...ws,status:'deleting'}],quota:{used:2,limit:3}})
      .mockResolvedValue({bindings:[],quota:{used:0,limit:3}})
    const w=mount(DomainBindingPanel,{global:{stubs:{teleport:true}},props:{siteId:'10',configVersion:'23',request,editable:true,disabled:false,english:false,published:[website.domain]}})
    const confirm=vi.spyOn(window,'confirm').mockReturnValue(false)
    try {
      await flushPromises()
      const rows=()=>w.findAll('tbody')
      expect(rows().map(row=>row.get('td:nth-child(2)').text())).toEqual(['子域名','API','WS'])
      expect(rows()[1].get('td:nth-child(3)').text()).toBe('已启用')
      expect(rows()[1].find('button').exists()).toBe(false)
      expect(rows()[2].find('button').exists()).toBe(false)
      await rows()[0].get('button').trigger('click')
      const unlink=w.get('[role="dialog"] footer').findAll('button').find(b=>b.text()==='取消接入 / 解绑')!
      await unlink.trigger('click')
      expect(request).toHaveBeenCalledTimes(1)
      expect(confirm).toHaveBeenCalledWith(expect.stringContaining('自动绑定的 API/WS 也会解绑'))
      confirm.mockReturnValue(true)
      await unlink.trigger('click')
      await flushPromises()
      expect(request).toHaveBeenLastCalledWith('10','removeLast',website.domain,'23')
      await w.setProps({published:[]})
      expect(rows()[0].text()).toContain('解绑中')
      expect(rows()[0].get('button').text()).toBe('重试解绑')
      expect(rows()[1].find('button').exists()).toBe(false)
      await rows()[0].get('button').trigger('click')
      await flushPromises()
      expect(request).toHaveBeenLastCalledWith('10','retry',api.domain)
      expect(rows()).toEqual([])
      expect(w.emitted('publication')).toHaveLength(1)
      expect(w.emitted('updated')?.at(-1)).toEqual([[]])
      expect(w.text()).toContain('已用 0 / 3')
    } finally { confirm.mockRestore(); w.unmount() }
  })
  it('shows partial DNS progress and observes activation after closing the dialog',async()=>{
    vi.useFakeTimers()
    const row:DomainBindingRow={domain:'c.example.com',status:'waiting_for_dns',ownershipVerified:true,dnsAutoChecking:true,
      dnsRecords:['c','api','ws'].map(name=>({type:'CNAME',name,values:['target.example.net'],verified:name!=='c'}))}
    const request=vi.fn<DomainBindingRequest>().mockResolvedValueOnce({bindings:[row]})
      .mockResolvedValue({bindings:[{...row,status:'creating',dnsAutoChecking:false}]})
    const w=mount(DomainBindingPanel,{global:{stubs:{teleport:true}},props:{siteId:'10',request,editable:true,english:false,disabled:false}})
    try{
      await flushPromises()
      await w.get('tbody button').trigger('click')
      const dialog=w.get('[role=dialog]')
      expect(dialog.get('.wl-dns-notice.mm-alert--info[role=status]').text()).toContain('解析生效后将自动开通')
      expect(dialog.find('[role=alert]').exists()).toBe(false)
      expect(dialog.findAll('.wl-dns-state').map(e=>e.text())).toEqual(['等待生效','已验证','已验证'])
      expect(dialog.findAll('.wl-dns-spinner')).toHaveLength(1)
      const buttons=dialog.findAll('footer button')
      expect(buttons.map(b=>b.text())).toEqual(['取消接入','立即检测','关闭'])
      await buttons[2].trigger('click')
      await vi.advanceTimersByTimeAsync(15000)
      expect(request).toHaveBeenLastCalledWith('10','list',undefined,undefined,{background:true})
      expect(w.text()).toContain('正在提交开通')
    }finally{w.unmount();vi.useRealTimers()}
  })
  it('does not offer write actions to read-only operators', async () => {
    const request=vi.fn<DomainBindingRequest>(async()=>({bindings:[{domain:'demo.test',status:'active',dnsRecords:[]}]}))
    const w=mount(DomainBindingPanel,{props:{siteId:'10',request,editable:false,english:false,disabled:false}})
    await flushPromises()
    expect(w.find('form').exists()).toBe(false)
    expect(w.findAll('button').map(b=>b.text())).toEqual(['刷新状态','查看'])
    w.unmount()
  })
})
