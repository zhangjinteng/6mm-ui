import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { cmsRuntimeKey } from '../../../../runtime'
import Page from './index.vue'
import Icon from '../../../../../components/icon/Icon.vue'

const api = vi.hoisted(() => ({
  getTranslationMetadata: vi.fn(async () => ({ spaces: [{ id: '7', label: 'Test', is_enabled: true }],
    space_id: '7', space_revision: '1', space_enabled: true, source_locale: 'zh-CN', target_locales: ['en'],
    locales: [{ code: 'en', label: 'English', native: 'English', flag: '', done: 0, total: 0 }],
    modules: [], done: 0, total: 0 })),
  getTranslationList: vi.fn(async () => ({ lists: [] as {id: string; title: string; done: number; total: number}[], count: 0 })),
  getTranslationJob: vi.fn(async () => ({ job: null })),
  getTranslationSettings: vi.fn(async () => ({ space_id: '7', space_revision: '1', target_locales: ['en'],
    provider: 'google', api_version: 'v2', credential_ref: 'database', credential_configured: false,
    supported: true, is_enabled: false, concurrency_limit: 3, request_timeout_seconds: 30, max_attempts: 3 })),
  getTranslationDetail: vi.fn(), saveTranslations: vi.fn(), saveTranslationSettings: vi.fn(),
  testTranslationConnection: vi.fn(), createTranslationJob: vi.fn(), cancelTranslationJob: vi.fn(),
}))
vi.mock('../../../../api/content/translations', () => ({ useTranslationsApi: () => api }))

describe('CMS translation settings entry (Agent and Platform)', () => {
  it.each(['platform', 'white_label'] as const)('keeps the shared button and configuration action in %s', async mode => {
    api.getTranslationSettings.mockClear()
    const w = mount(Page, { global: { stubs: { teleport: true }, provide: {
      [cmsRuntimeKey as symbol]: { mode, hasPermission: () => true },
    } } })
    await flushPromises()
    const button = w.get('.translation-toolbar__actions .mm-translation-settings-button')
    expect(button.text()).toBe('翻译设置')
    expect(button.getComponent(Icon).props('name')).toBe('settings-2')
    expect(button.find('.mm-translation-settings-button__provider-dot').exists()).toBe(true)
    expect(button.attributes('disabled')).toBeUndefined()
    await button.trigger('click'); await flushPromises()
    expect(api.getTranslationSettings).toHaveBeenCalledWith('7', expect.any(AbortSignal))
    expect(w.text()).toContain('保存翻译配置')
    w.unmount()
  })
  it('does not expose the configuration button without its existing permission', async () => {
    const w = mount(Page, { global: { stubs: { teleport: true }, provide: {
      [cmsRuntimeKey as symbol]: { mode: 'white_label', hasPermission: (permissions: string[]) => !permissions.includes('cms_translation:config') },
    } } })
    await flushPromises()
    expect(w.find('.translation-toolbar__actions .mm-translation-settings-button').exists()).toBe(false)
    w.unmount()
  })
})

it('moves a single loader from the translation list to its first detail and clears it on failure', async () => {
  let resolveList!: (result: Awaited<ReturnType<typeof api.getTranslationList>>) => void
  let rejectDetail!: (error: Error) => void
  api.getTranslationList.mockReturnValueOnce(new Promise(resolve => { resolveList = resolve }))
  api.getTranslationDetail.mockReturnValueOnce(new Promise((_, reject) => { rejectDetail = reject }))
  const w = mount(Page, { global: { stubs: { teleport: true }, provide: {
    [cmsRuntimeKey as symbol]: { mode: 'white_label', hasPermission: () => true },
  } } })
  const spinner = '[data-mm-component="loading"]'
  try {
    await flushPromises()
    expect(w.get('.content-browser__list').find(spinner).exists()).toBe(true)
    resolveList({ lists: [{ id: '1', title: '课程', done: 0, total: 1 }], count: 1 })
    await flushPromises()
    expect(w.findAll(spinner)).toHaveLength(1)
    expect(w.get('.translation-editor').find(spinner).exists()).toBe(true)
    rejectDetail(new Error('无法读取译文'))
    await flushPromises()
    expect(w.find(spinner).exists()).toBe(false)
    expect(w.get('.translation-editor').text()).toContain('重新加载')
  } finally {
    w.unmount()
  }
})

describe('translation jobs on HTTP', () => {
  it('opens both dialogs and keeps a different UUID for each confirmed action', async () => {
    const getRandomValues = globalThis.crypto.getRandomValues.bind(globalThis.crypto)
    vi.stubGlobal('crypto', { getRandomValues })
    const row = { id: '541', title: '课程', done: 0, total: 1 }
    api.getTranslationList.mockResolvedValueOnce({ lists: [row], count: 1 })
    api.getTranslationDetail.mockResolvedValueOnce({ ...row, fields: [
      { key: 'title', label: '标题', source: '课程', translatable: true, translations: [] },
    ] })
    api.createTranslationJob.mockReset().mockResolvedValue({ job: null })
    const w = mount(Page, { global: { stubs: { teleport: true }, provide: {
      [cmsRuntimeKey as symbol]: { mode: 'white_label', hasPermission: () => true },
    } } })
    const button = (label: string) => w.findAll('button').find(b => b.text() === label)!
    try {
      await flushPromises()
      for (const [index, label] of ['批量翻译', '翻译当前字段'].entries()) {
        await button(label).trigger('click')
        expect(w.get('[role="dialog"]').text()).toContain('确认翻译')
        expect(api.createTranslationJob).toHaveBeenCalledTimes(index)
        await button('确认翻译').trigger('click')
        await flushPromises()
      }
      const [batch, field] = api.createTranslationJob.mock.calls.map(call => call[1])
      for (const payload of [batch, field]) {
        expect(payload.request_key).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        expect(payload.target_locales).toEqual(['en'])
      }
      expect(field.request_key).not.toBe(batch.request_key)
      expect(field).toMatchObject({ id: '541', field_name: 'title' })
    } finally {
      w.unmount()
      vi.unstubAllGlobals()
    }
  })
})
