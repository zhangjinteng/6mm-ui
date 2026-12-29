import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { message } from '../../services/message'
vi.mock('../../services/message', () => ({ message: { success: vi.fn(), error: vi.fn(), warning: vi.fn(), info: vi.fn() } }))
import { MmSelect } from '../select'
import TenantBrandSettings from './TenantBrandSettings.vue'
import { brandDomainError, brandDomainsEqual, normalizeBrandDomains, type TenantBrandDetail } from './model'

const fixture = (): TenantBrandDetail => ({ tenant_id: '101', tenant_name: 'Alpha', can_edit: true, domain_mode: 'manual', sites: [
  { site_id: '10', config_version: '8', site_name: 'Main', domains: [{ domain: 'one.example', is_primary: true }], revision: 'a'.repeat(64) },
  { site_id: '11', config_version: '8', site_name: 'Other site', domains: [], revision: 'b'.repeat(64) },
] })
const button = (wrapper: ReturnType<typeof mount>, text: string) => wrapper.findAll('button').find(item => item.text().trim() === text)!
const options = { global: { stubs: { teleport: true } } }

describe('brand domain model', () => {
  it('keeps ports on local domain names and rejects malformed or duplicate addresses', () => {
    const check = (domain: string) => brandDomainError([{ domain, is_primary: true }], false, true)
    expect(check('123.test:1231')).toBe('')
    expect(check('123.test:1')).toBe('')
    expect(check('123.test:65535')).toBe('')
    for (const bad of ['123.test:0', '123.test:01', '123.test:65536', '123.test:', '123.test:abc',
      '123.test:80.', 'https://123.test:80', '123.test:80/', '123.test:80:80', '127.0.0.1:80', 'a..test:80']) {
      expect(check(bad)).not.toBe('')
    }
    expect(brandDomainError([{ domain: '123.TEST:1231', is_primary: true },
      { domain: '123.test:1231', is_primary: false }], false, true)).toContain('重复')
  })
  it('only accepts private IPv4:port endpoints for local service roles', () => {
    const validate = (domain: string, domain_role: 'api'|'ws'|'website' = 'api', local = true) =>
      brandDomainError([{domain:'yhh.test', is_primary:true, domain_role:'website'}, {domain, domain_role, is_primary:false}], false, local)
    expect(validate('192.168.10.240:11011')).toBe('')
    expect(validate('172.31.1.2:65535', 'ws')).toBe('')
    expect(validate('10.0.0.1:1', 'ws')).toBe('')
    expect(validate('192.168.10.240:11011', 'website')).not.toBe('')
    expect(validate('192.168.10.240:11011', 'api', false)).not.toBe('')
    for (const bad of ['192.168.10.256:80', '10.0.0.1:0', '10.0.0.1:65536', '10.0.0.1:80.', '10.0.0.1:01',
      '172.32.0.1:80', '8.8.8.8:80', 'http://192.168.10.240:11011', '192.168.10.240:11011/']) {
      expect(validate(bad)).not.toBe('')
    }
  })
  it('normalizes canonical names and validates primary uniqueness, duplicate names and syntax', () => {
    expect(normalizeBrandDomains([{ domain: ' ONE.Example. ', is_primary: true }])).toEqual([{ domain: 'one.example', is_primary: true }])
    expect(brandDomainsEqual([{ domain: 'one.example', is_primary: true }], [{ domain: 'ONE.example.', is_primary: true }])).toBe(true)
    expect(brandDomainError([])).not.toBe('')
    expect(brandDomainError([{ domain: 'one.example', is_primary: false }])).toContain('主域名')
    expect(brandDomainError([{ domain: 'one.example', is_primary: true }, { domain: 'ONE.example', is_primary: false }])).toContain('重复')
    for (const name of ['http://a.test', '*.test', 'a.test:443', 'a.test/path', '127.0.0.1', 'localhost', 'a..test']) {
      expect(brandDomainError([{ domain: name, is_primary: true }])).not.toBe('')
    }
  })
})

describe('shared tenant brand settings', () => {
  it.each([true, false])('saves a local website port with or without usage selection (roles=%s)', async roles => {
    const detail = fixture()
    if (roles) {
      detail.sites[0].roles_revision = 'c'.repeat(64)
      detail.sites[0].domains[0].domain_role = 'website'
    }
    const save = vi.fn().mockResolvedValue({ changed: true, config_version: '9' })
    const w = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    const input = w.get('.mm-tenant-brand-settings__domains input')
    await input.setValue('123.TEST:65536')
    expect(button(w, '保存配置').attributes('disabled')).toBeDefined()
    await input.setValue('123.TEST:1231')
    await button(w, '保存配置').trigger('click')
    await button(w, '确认保存').trigger('click')
    await flushPromises()
    expect(save.mock.calls[0][0].domains).toEqual([
      { domain: '123.test:1231', is_primary: true, ...(roles ? { domain_role: 'website' } : {}) },
    ])
    expect((w.get('.mm-tenant-brand-settings__domains input').element as HTMLInputElement).value).toBe('123.test:1231')
    w.unmount()
  })
  it('groups the manual domain toolbar and table below the separate name section', async () => {
    const detail = fixture()
    detail.sites[0].roles_revision = 'c'.repeat(64)
    const w = mount(TenantBrandSettings, { ...options, props: {
      allowSiteRename: true, load: async () => detail, save: vi.fn(),
    } })
    await flushPromises()
    const card = w.get('section.mm-tenant-brand-settings__name + section.mm-tenant-brand-settings__access')
    expect(card.get('h3').text()).toBe('访问域名')
    expect(card.findAll('th').map(th => th.text())).toEqual(['域名', '域名用途', '域名角色', '操作'])
    const add = card.get('.mm-tenant-brand-settings__toolbar button')
    expect(add.text()).toBe('添加域名')
    await add.trigger('click')
    expect(card.findAll('tbody tr')).toHaveLength(2)
    w.unmount()
  })

  it('edits the site name above onboarding, retains rejected changes and resets after save', async () => {
    const detail = fixture()
    detail.domain_mode = 'managed'
    const save = vi.fn().mockRejectedValueOnce({ response: { data: { data: { errors: { site_name: ['站点名称已被使用'] } } } } })
      .mockResolvedValue({ changed: true, site_name: '新站点' })
    const w = mount(TenantBrandSettings, { ...options, props: {
      allowSiteRename: true, load: async () => detail, bindingRequest: async () => ({ bindings: [] }), save,
    } })
    await flushPromises()
    const input = w.get<HTMLInputElement>('input[name="site_name"]')
    expect(input.element.value).toBe('Main')
    expect(w.text().indexOf('站点名称')).toBeLessThan(w.text().indexOf('域名接入'))
    expect(w.find('.mm-tenant-brand-settings__access').exists()).toBe(false)
    await input.setValue('   ')
    expect(button(w, '保存配置').attributes('disabled')).toBeDefined()
    await button(w, '放弃修改').trigger('click')
    expect(input.element.value).toBe('Main')
    for (const name of ['Taken', '  新站点  ']) {
      await input.setValue(name)
      await button(w, '保存配置').trigger('click')
      await button(w, '确认保存').trigger('click')
      await flushPromises()
      expect(save).toHaveBeenLastCalledWith(expect.objectContaining({
        site_id: '10', expected_site_name: 'Main', site_name: name.trim(),
      }))
      if (name === 'Taken') {
        expect(w.text()).toContain('站点名称已被使用')
        expect(input.element.value).toBe('Taken')
        expect(detail.sites[0].site_name).toBe('Main')
      }
    }
    expect(detail.sites[0].site_name).toBe('新站点')
    expect(input.element.value).toBe('新站点')
    expect(button(w, '保存配置').attributes('disabled')).toBeDefined()
    w.unmount()
  })

  it('allows one confirmed save for a binding that has not been published yet', async () => {
    const detail = fixture()
    const site = detail.sites[0]
    site.roles_revision = 'c'.repeat(64)
    site.has_unpublished_endpoints = true
    site.domains.push({ domain: '192.168.10.240:11010', domain_role: 'api', is_primary: false })
    const save = vi.fn().mockResolvedValue({ changed: true, config_version: '9' })
    const w = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    expect(w.text()).toContain('内网服务地址尚未发布')
    expect(save).not.toHaveBeenCalled()
    await button(w, '保存配置').trigger('click')
    await button(w, '确认保存').trigger('click')
    await flushPromises()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ domains: expect.arrayContaining([
      { domain: '192.168.10.240:11010', domain_role: 'api', is_primary: false },
    ]) }))
    expect(w.text()).not.toContain('内网服务地址尚未发布')
    expect(button(w, '保存配置').attributes('disabled')).toBeDefined()
    w.unmount()
  })

  it('saves manual roles separately from primary and tracks role-only edits', async () => {
    const detail = fixture()
    const site = detail.sites[0]
    site.roles_revision = 'c'.repeat(64)
    site.domains = [
      { domain: 'one.example', is_primary: true, domain_role: 'website' },
      { domain: 'two.example', is_primary: false, domain_role: 'website' },
    ]
    const save = vi.fn().mockResolvedValue({ changed: true, roles_revision: 'e'.repeat(64) })
    const w = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    const change = async (role: string) => {
      w.get('.mm-tenant-brand-settings__usage').getComponent(MmSelect).vm.$emit('update:modelValue', role)
      await nextTick()
      expect(w.findAll('.mm-tenant-brand-settings__role')).toHaveLength(1)
      await button(w, '保存配置').trigger('click')
      await button(w, '确认保存').trigger('click')
      await flushPromises()
      expect(save).toHaveBeenLastCalledWith(expect.objectContaining({
        expected_roles_revision: (role === 'api' ? 'c' : 'e').repeat(64),
        domains: [{ domain: 'one.example', is_primary: false, domain_role: role },
          { domain: 'two.example', is_primary: true, domain_role: 'website' }],
      }))
    }
    await change('api')
    await change('ws')
    await button(w, '添加域名').trigger('click')
    expect(w.findAll('.mm-tenant-brand-settings__usage')[2].getComponent(MmSelect).props('modelValue')).toBe('website')
    w.unmount()
  })
  it.each([true, false])('confirms manual last-domain removal without submitting brand fields (fullPage=%s)', async fullPage => {
    const detail = fixture()
    if (fullPage) detail.sites[0].domains[0].domain = '123.test:1231'
    detail.can_remove_last_manual_domain = true
    detail.sites[0].brand_revision = 'd'.repeat(64)
    const save = vi.fn().mockResolvedValue({ changed: true, config_version: '9' })
    const domainRemovalWarning = vi.fn().mockResolvedValue('APP 将无法正常访问。')
    const w = mount(TenantBrandSettings, { ...options, props: { fullPage, load: async () => detail, save, domainRemovalWarning } })
    await flushPromises()
    await w.get('.mm-tenant-brand-settings__delete').trigger('click')
    await button(w, '保存配置').trigger('click')
    await flushPromises()
    expect(domainRemovalWarning).toHaveBeenCalledWith('10')
    expect(w.text()).toContain('APP 将无法正常访问。')
    expect(w.text()).toContain('确认解绑最后一个域名')
    expect(save).not.toHaveBeenCalled()
    await button(w, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledWith({ site_id: '10', expected_revision: 'a'.repeat(64), expected_config_version: '8', domains: [], confirm_remove_last_domain: true })
    expect(w.text()).toContain('未绑定域名')
    w.unmount()
  })
  it('saves an unpublished template without inventing a domain', async () => {
    const detail = fixture()
    Object.assign(detail.sites[0], { domains: [], config_version: '0', brand_revision: 'd'.repeat(64) })
    const save = vi.fn(async () => ({ changed: true, config_version: '0' }))
    const w = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    await w.get('input[value="template-2"]').setValue(true)
    await button(w, '保存配置').trigger('click')
    await button(w, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ domains: [], template_id: 'template-2', expected_config_version: '0' }))
    w.unmount()
  })
  it.each([false, true, undefined])('respects the primary settings visibility flag (%s) without hiding managed bindings', async flag => {
    const w = mount(TenantBrandSettings, { ...options, props: {
      bindingRequest: vi.fn().mockResolvedValue({ bindings: [] }), save: vi.fn(),
      load: async () => ({ ...fixture(), domain_mode: 'managed', show_primary_domain_settings: flag }),
    } })
    await flushPromises()
    expect(!!button(w, '主域名设置')).toBe(flag !== false)
    expect(w.find('fieldset.mm-tenant-brand-settings__domains').exists()).toBe(flag !== false)
    expect(w.get('form button[type="submit"]').text()).toBe('添加域名')
    w.unmount()
  })
  it.each([true, false])('uses the server mode for the domain editor (fullPage=%s)', async fullPage => {
    for (const mode of ['manual', 'managed', undefined] as const) {
      const bindingRequest = vi.fn().mockResolvedValue({ bindings: [] })
      const wrapper = mount(TenantBrandSettings, { ...options, props: { fullPage, bindingRequest,
        load: async () => ({ ...fixture(), domain_mode: mode }), save: vi.fn() } })
      await flushPromises()
      expect(wrapper.findAll('button').some(b => b.text() === '添加域名' && b.attributes('type') !== 'submit')).toBe(mode === 'manual')
      expect(wrapper.get('input[aria-label="访问域名 1"]').attributes('readonly') === undefined).toBe(mode === 'manual')
      expect(bindingRequest.mock.calls.length > 0).toBe(mode !== 'manual')
      wrapper.unmount()
    }
  })

  it('does not fall back to manual editing when the binding adapter and mode are absent', async () => {
    const wrapper = mount(TenantBrandSettings, { ...options, props: {
      load: async () => ({ ...fixture(), domain_mode: undefined }), save: vi.fn() } })
    await flushPromises()
    expect(button(wrapper, '添加域名')).toBeUndefined()
    expect(wrapper.get('input[aria-label="访问域名 1"]').attributes('readonly')).toBeDefined()
    expect(wrapper.find('.mm-tenant-brand-settings__delete').exists()).toBe(false)
    wrapper.unmount()
  })
  it('follows the template until overridden and restores its default', async () => {
    const detail = fixture()
    detail.sites[0].brand_revision = 'a'.repeat(64)
    const save = vi.fn(async () => ({ changed: true }))
    const w = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    const picker = w.get('input[type=color]')
    expect((picker.element as HTMLInputElement).value).toBe('#ffb13f')
    await w.get('input[value="template-2"]').setValue(true)
    expect((picker.element as HTMLInputElement).value).toBe('#b7f214')
    await w.get('input[value="6mm"]').setValue(true)
    expect(w.get('.is-selected img').attributes('alt')).toBe('6MM')
    expect((picker.element as HTMLInputElement).value).toBe('#0accaa')
    await w.get('input[aria-label="主题色色值"]').setValue('#XYZ')
    expect(button(w, '保存配置').attributes('disabled')).toBeDefined()
    await picker.setValue('#2457d6')
    await button(w, '保存配置').trigger('click')
    await button(w, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ template_id: '6mm', color_primary: '#2457D6' }))
    await button(w, '恢复模板默认色').trigger('click')
    expect((picker.element as HTMLInputElement).value).toBe('#0accaa')
    w.unmount()
  })
  it.each([true, false])('defaults missing templates to template 1 without modifying saved template 2 (fullPage=%s)', async fullPage => {
    for (const storedTemplate of [undefined, null, 'template-2', '6mm'] as const) {
      const detail = fixture()
      Object.assign(detail.sites[0], { brand_revision: 'd'.repeat(64), template_id: storedTemplate })
      const save = vi.fn()
      const wrapper = mount(TenantBrandSettings, { ...options, props: { fullPage, load: async () => detail, save } })
      await flushPromises()
      await button(wrapper, '模板').trigger('click')
      const expectedTemplate = storedTemplate ?? 'template-1'
      expect((wrapper.get(`input[value="${expectedTemplate}"]`).element as HTMLInputElement).checked).toBe(true)
      expect(wrapper.get('.mm-tenant-brand-settings__theme.is-selected strong').text()).toBe({ 'template-1': '模板1', 'template-2': '模板2', '6mm': '6MM' }[expectedTemplate])
      expect(wrapper.text()).not.toContain('尚未选择新模板')
      expect(wrapper.text()).not.toContain('保留站点原有模板')
      expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
      expect(save).not.toHaveBeenCalled()
      if (fullPage) {
        await wrapper.get(`input[value="${expectedTemplate === 'template-1' ? 'template-2' : 'template-1'}"]`).setValue(true)
        await button(wrapper, '放弃修改').trigger('click')
        expect((wrapper.get(`input[value="${expectedTemplate}"]`).element as HTMLInputElement).checked).toBe(true)
        expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
      }
      wrapper.unmount()
    }
  })

  it('keeps the implicit default template when saving unrelated changes', async () => {
    const detail = fixture()
    Object.assign(detail.sites[0], { brand_revision: 'd'.repeat(64), template_id: null })
    const save = vi.fn(async (_input: unknown) => ({ changed: true, brand_revision: 'e'.repeat(64) }))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    await wrapper.get('input[aria-label="访问域名 1"]').setValue('updated.example')
    await button(wrapper, '保存配置').trigger('click')
    await button(wrapper, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ site_id: '10' }))
    expect(save.mock.calls[0]?.[0]).not.toHaveProperty('template_id')
    expect(detail.sites[0].template_id).toBeNull()
    wrapper.unmount()
  })

  it.each([true, false])('hides the template tab but keeps the current theme when none is selectable (fullPage=%s)', async fullPage => {
    const detail = { ...fixture(), selectable_template_ids: [] }
    Object.assign(detail.sites[0], { brand_revision: 'd'.repeat(64), template_id: '6mm' })
    const save = vi.fn(async (_input: unknown) => ({ changed: true }))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { fullPage, load: async () => detail, save } })
    await flushPromises()
    expect(button(wrapper, '模板')).toBeUndefined()
    expect(wrapper.find('input[name$="-theme"]').exists()).toBe(false)
    await button(wrapper, '品牌外观').trigger('click')
    expect((wrapper.get('input[type=color]').element as HTMLInputElement).value).toBe('#0accaa')
    await wrapper.get('input[type=color]').setValue('#2457d6')
    await button(wrapper, '保存配置').trigger('click')
    await button(wrapper, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ color_primary: '#2457D6' }))
    expect(save.mock.calls[0][0]).not.toHaveProperty('template_id')
    expect(detail.sites[0].template_id).toBe('6mm')
    wrapper.unmount()
  })

  it('keeps the current hidden card disabled and only allows choosing listed templates', async () => {
    const detail: TenantBrandDetail = { ...fixture(), selectable_template_ids: ['template-2'] }
    Object.assign(detail.sites[0], { brand_revision: 'd'.repeat(64), template_id: '6mm' })
    const save = vi.fn(async () => ({ changed: true }))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save } })
    await flushPromises()
    await button(wrapper, '模板').trigger('click')
    expect(wrapper.find('input[value="template-1"]').exists()).toBe(false)
    expect(wrapper.get('input[value="6mm"]').attributes('disabled')).toBeDefined()
    expect((wrapper.get('input[value="6mm"]').element as HTMLInputElement).checked).toBe(true)
    expect(wrapper.text()).toContain('当前使用 · 不可重新选择')
    await wrapper.get('input[value="template-2"]').setValue(true)
    await button(wrapper, '保存配置').trigger('click')
    await button(wrapper, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ template_id: 'template-2' }))
    expect(wrapper.find('input[value="6mm"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('separates domains, templates and brand appearance without losing edits in page and dialog layouts', async () => {
    for (const fullPage of [true, false]) {
      const detail = fixture()
      Object.assign(detail.sites[0], { brand_revision: 'd'.repeat(64), template_id: 'template-1', logo_url: 'https://cdn.example/old.png', favicon_url: null })
      const save = vi.fn(async () => ({ changed: true, brand_revision: 'e'.repeat(64) }))
      const uploadImage = vi.fn(async (_site, file: File) => ({ url: 'https://cdn.example/' + file.name, media_id: '1' }))
      const wrapper = mount(TenantBrandSettings, { ...options, attachTo: document.body, props: { fullPage, load: async () => detail, save, uploadImage } })
      await flushPromises()
      expect(wrapper.findAll('[role="tab"]').map(tab => tab.text().replace(/\s+/g, ''))).toEqual(['域名1', '模板', '品牌外观'])
      await button(wrapper, '模板').trigger('click')
      expect(wrapper.findAll('.mm-tenant-brand-settings__theme img')).toHaveLength(3)
      expect(wrapper.get('.mm-tenant-brand-settings__themes').isVisible()).toBe(true)
      expect(wrapper.get('.mm-tenant-brand-settings__themes legend').text()).toBe('网站模板')
      expect(wrapper.findAll('.mm-tenant-brand-settings__theme strong').map(label => label.text())).toEqual(['6MM', '模板1', '模板2'])
      expect(wrapper.get('.mm-tenant-brand-settings__image-grid').isVisible()).toBe(false)
      await wrapper.get('input[value="template-2"]').setValue(true)
      await button(wrapper, '品牌外观').trigger('click')
      expect(wrapper.get('.mm-tenant-brand-settings__themes').isVisible()).toBe(false)
      expect(wrapper.get('.mm-tenant-brand-settings__image-grid').isVisible()).toBe(true)
      expect(wrapper.findAll('.mm-tenant-brand-settings__asset h3').map(label => label.text())).toEqual(['主题色', '网站 Logo', '浏览器标签页图标'])
      expect(wrapper.text()).toContain('JPG / PNG / WebP / SVG / ICO，最大 5 MB')
      const pick = async (index: number, file: File) => {
        const input = wrapper.findAll('input[type=file]')[index]
        Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
        await input.trigger('change'); await flushPromises()
      }
      await pick(0, new File(['logo'], 'logo.png', { type: 'image/png' }))
      await pick(1, new File(['dark'], 'dark.png', { type: 'image/png' }))
      await pick(2, new File(['favicon'], 'favicon.webp', { type: 'image/webp' }))
      expect(uploadImage.mock.calls.map(args => args[0])).toEqual(['10', '10', '10'])
      expect(wrapper.get('img[alt="网站 Logo"]').attributes('src')).toBe('https://cdn.example/logo.png')
      const text = wrapper.get('.mm-brand-logo-label input')
      expect(wrapper.find('.mm-brand-logo-preview span').exists()).toBe(false)
      await text.setValue('  Example  ')
      expect(wrapper.get('.mm-brand-logo-preview span').text()).toBe('Example')
      await text.setValue(' ')
      expect(wrapper.find('.mm-brand-logo-preview span').exists()).toBe(false)
      await text.setValue('  Example  ')
      await button(wrapper, '模板').trigger('click')
      expect((wrapper.get('input[value="template-2"]').element as HTMLInputElement).checked).toBe(true)
      await button(wrapper, '保存配置').trigger('click')
      await button(wrapper, '确认保存').trigger('click'); await flushPromises()
      expect(save).toHaveBeenCalledWith(expect.objectContaining({ site_id: '10', template_id: 'template-2',
        expected_brand_revision: 'd'.repeat(64), logo_text: 'Example', logo_url: 'https://cdn.example/logo.png', logo_dark_url: 'https://cdn.example/dark.png', favicon_url: 'https://cdn.example/favicon.webp' }))
      expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
      wrapper.unmount()
    }
  })

  it('rejects unsupported or oversized images and preserves the current logo on upload failure', async () => {
    const detail = fixture()
    Object.assign(detail.sites[0], { brand_revision: 'd'.repeat(64), logo_url: 'https://cdn.example/old.png' })
    const uploadImage = vi.fn().mockRejectedValue(new Error('图床不可用'))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => detail, save: vi.fn(), uploadImage } })
    await flushPromises(); await button(wrapper, '品牌外观').trigger('click')
    for (const file of [new File(['gif'], 'icon.gif', { type: 'image/gif' }), new File([new Uint8Array(5242881)], 'large.png', { type: 'image/png' }), new File(['test'], 'logo.png', { type: 'image/png' })]) {
      const input = wrapper.findAll('input[type=file]')[0]
      Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
      await input.trigger('change'); await flushPromises()
      expect(wrapper.get('img[alt="网站 Logo"]').attributes('src')).toBe('https://cdn.example/old.png')
    }
    expect(uploadImage).toHaveBeenCalledTimes(1)
    expect(wrapper.text()).toContain('图床不可用')
    wrapper.unmount()
  })

  it('navigates all three tabs in both directions using the keyboard', async () => {
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => fixture(), save: vi.fn() } })
    await flushPromises()
    for (const [key, label] of [['ArrowRight', '模板'], ['ArrowRight', '品牌外观'], ['ArrowRight', '域名1'], ['ArrowLeft', '品牌外观'], ['ArrowLeft', '模板'], ['ArrowLeft', '域名1']]) {
      await wrapper.get('[role="tab"][aria-selected="true"]').trigger('keydown', { key })
      expect(wrapper.get('[role="tab"][aria-selected="true"]').text().replace(/\s+/g, '')).toBe(label)
      expect(wrapper.findAll('[role="tab"][tabindex="0"]')).toHaveLength(1)
      expect(wrapper.get('[role="tabpanel"]').attributes('aria-labelledby')).toBe(wrapper.get('[aria-selected="true"]').attributes('id'))
    }
    wrapper.unmount()
  })

  it('loads, adds a domain and requires confirmation before saving the site-scoped revision', async () => {
    const save = vi.fn(async () => ({ changed: true, revision: 'c'.repeat(64), snapshot_version: '9' }))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => fixture(), save } })
    await flushPromises()
    expect(button(wrapper, '添加域名').get('.mm-button__icon .mm-icon').attributes('stroke')).toBe('currentColor')
    expect(button(wrapper, '保存配置').get('.mm-button__icon .mm-icon').attributes('stroke')).toBe('currentColor')
    expect(wrapper.get('input[aria-label="访问域名 1"]').attributes('readonly')).toBeUndefined()
    expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
    await button(wrapper, '添加域名').trigger('click')
    expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
    await wrapper.get('input[aria-label="访问域名 2"]').setValue(' BACKUP.Example. ')
    await button(wrapper, '保存配置').trigger('click')
    expect(save).not.toHaveBeenCalled()
    await button(wrapper, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledExactlyOnceWith({ site_id: '10', expected_config_version: '8', expected_revision: 'a'.repeat(64), domains: [
      { domain: 'one.example', is_primary: true }, { domain: 'backup.example', is_primary: false },
    ] })
    expect(wrapper.emitted('saved')).toHaveLength(1)
    expect(message.success).toHaveBeenLastCalledWith('保存成功')
    expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('edits an existing domain, supports discard, and confirms replacement before saving', async () => {
    const save = vi.fn(async () => ({ changed: true, revision: 'c'.repeat(64) }))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => fixture(), save } })
    await flushPromises()
    const input = wrapper.get('input[aria-label="访问域名 1"]')
    await input.setValue('renamed.example')
    expect(button(wrapper, '保存配置').attributes('disabled')).toBeUndefined()
    await button(wrapper, '放弃修改').trigger('click')
    expect((wrapper.get('input[aria-label="访问域名 1"]').element as HTMLInputElement).value).toBe('one.example')
    await wrapper.get('input[aria-label="访问域名 1"]').setValue('renamed.example')
    await button(wrapper, '保存配置').trigger('click')
    expect(save).not.toHaveBeenCalled()
    expect(wrapper.get('.mm-tenant-brand-settings__removed').text()).toContain('one.example')
    await button(wrapper, '确认保存').trigger('click'); await flushPromises()
    expect(save).toHaveBeenCalledExactlyOnceWith({ site_id: '10', expected_config_version: '8', expected_revision: 'a'.repeat(64), domains: [{ domain: 'renamed.example', is_primary: true }] })
    expect((wrapper.get('input[aria-label="访问域名 1"]').element as HTMLInputElement).value).toBe('renamed.example')
    expect(button(wrapper, '保存配置').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('requires a new primary when removing the old one, and supports discarding changes', async () => {
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => fixture(), save: vi.fn() } })
    await flushPromises()
    await button(wrapper, '添加域名').trigger('click')
    await wrapper.get('input[aria-label="访问域名 2"]').setValue('two.example')
    await wrapper.get('button[aria-label="删除域名 one.example"]').trigger('click')
    expect(wrapper.text()).toContain('请指定一个主域名')
    await wrapper.get('[aria-label="设为主域名 two.example"] input').setValue(true)
    expect(button(wrapper, '保存配置').attributes('disabled')).toBeUndefined()
    await button(wrapper, '放弃修改').trigger('click')
    expect((wrapper.get('input[aria-label="访问域名 1"]').element as HTMLInputElement).value).toBe('one.example')
    wrapper.unmount()
  })

  it('protects unsaved changes when switching sites', async () => {
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async () => fixture(), save: vi.fn() } })
    await flushPromises(); await button(wrapper, '添加域名').trigger('click')
    wrapper.findComponent(MmSelect).vm.$emit('update:modelValue', '11'); await nextTick()
    expect(wrapper.text()).toContain('放弃未保存的域名修改？')
    expect(wrapper.findAll('input[aria-label^="访问域名 "]')).toHaveLength(2)
    await button(wrapper, '切换站点').trigger('click')
    expect(wrapper.text()).toContain('未绑定域名')
    wrapper.unmount()
  })

  it('enforces host and server read-only flags', async () => {
    for (const props of [{ canEdit: false, load: async () => fixture() }, { canEdit: true, load: async () => ({ ...fixture(), can_edit: false }) }]) {
      const save = vi.fn()
      const wrapper = mount(TenantBrandSettings, { ...options, props: { ...props, save } })
      await flushPromises()
      expect(wrapper.get('input[aria-label="访问域名 1"]').attributes('disabled')).toBeDefined()
      expect(button(wrapper, '添加域名')).toBeUndefined()
      expect(button(wrapper, '保存配置')).toBeUndefined()
      expect(save).not.toHaveBeenCalled(); wrapper.unmount()
    }
  })

  it('retries failed loads and preserves drafts after save failure', async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error()).mockImplementation(async () => fixture())
    const save = vi.fn().mockRejectedValue(new Error('conflict'))
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load, save } })
    await flushPromises(); expect(wrapper.text()).toContain('域名配置读取失败')
    await button(wrapper, '重新加载').trigger('click'); await flushPromises()
    await button(wrapper, '添加域名').trigger('click'); await wrapper.get('input[aria-label="访问域名 2"]').setValue('draft.example')
    await button(wrapper, '保存配置').trigger('click'); await button(wrapper, '确认保存').trigger('click'); await flushPromises()
    expect(wrapper.text()).not.toContain('保存失败')
    expect(message.error).toHaveBeenLastCalledWith('保存失败，请重试')
    expect((wrapper.get('input[aria-label="访问域名 2"]').element as HTMLInputElement).value).toBe('draft.example')
    await button(wrapper, '放弃并重新加载').trigger('click'); await flushPromises()
    expect(wrapper.findAll('input[aria-label^="访问域名 "]')).toHaveLength(1)
    wrapper.unmount()
  })

  it('aborts pending reads on unmount', async () => {
    let signal: AbortSignal | undefined
    const wrapper = mount(TenantBrandSettings, { ...options, props: { load: async value => { signal = value; return new Promise(() => {}) }, save: vi.fn() } })
    await nextTick(); expect(wrapper.find('[data-mm-component="loading"]').exists()).toBe(true)
    wrapper.unmount(); expect(signal?.aborted).toBe(true)
  })
})
