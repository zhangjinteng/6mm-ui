import { inject, provide, reactive, type InjectionKey } from 'vue'

export type SettingsHost = 'platform' | 'white-label' | 'merchant'
export type Business = '合约' | '预测'
export type Values = Record<string, string>
export interface SettingField {
  key: string
  label: string
  initial: string
  kind: 'number' | 'switch' | 'choice'
  min?: number
  max?: number
  step?: number
  options?: string[]
  hint?: string
  when?: [string, string]
  locked?: boolean
}

export function numberField(key: string, label: string, initial: number, min: number, max: number, step = 1, hint?: string): SettingField {
  return { key, label, initial: String(initial), kind: 'number', min, max, step, hint }
}
export function switchField(key: string, label: string, initial = true, hint?: string): SettingField {
  return { key, label, initial: initial ? '开启' : '关闭', kind: 'switch', hint }
}
export function choice(key: string, label: string, options: string[], initial = options[0]): SettingField {
  return { key, label, options, initial, kind: 'choice' }
}
export interface SettingGroup { title: string; hint?: string; fields: SettingField[] }

export const pageTitles: Record<string, string> = {
  'copy-rules': '业务设置', 'copy-application-settings': '申请设置', 'copy-grade-settings': '带单员等级',
  'copy-display': '带单标签', 'copy-products': '币种配置', 'copy-frontend-settings': '前端配置演示',
}
export const aliases: Record<string, string> = {
  'copy-trial-settings': 'copy-rules', 'copy-business-settings': 'copy-rules', 'copy-levels': 'copy-grade-settings',
  'copy-tags': 'copy-display', 'copy-coins': 'copy-products',
}
export function pageAvailable(host: SettingsHost, page: string) {
  return Object.hasOwn(pageTitles, page) && (host === 'platform' || ['copy-application-settings', 'copy-grade-settings', 'copy-products'].includes(page))
}

// Each preview workspace owns a local session and keeps its host-specific changes through navigation.
function createSettings() {
  const snapshots = reactive<Record<string, Values>>({})
  return {
    loadSettings(scope: string, fields: SettingField[]): Values {
      return { ...Object.fromEntries(fields.map(f => [f.key, f.initial])), ...snapshots[scope] }
    },
    saveSettings(scope: string, values: Values) { snapshots[scope] = { ...values } },
  }
}
export type ReadSettings = ReturnType<typeof createSettings>['loadSettings']
const settingsKey: InjectionKey<ReturnType<typeof createSettings>> = Symbol('copy-preview-settings')
export function provideSettings() {
  const session = createSettings()
  provide(settingsKey, session)
  return session
}
export function useSettings() { return inject(settingsKey, createSettings, true) }

export function validateFields(fields: SettingField[], values: Values) {
  for (const field of fields) {
    if (field.when && values[field.when[0]] !== field.when[1]) continue
    if (field.kind !== 'number') continue
    const raw = values[field.key]
    const value = Number(raw)
    if (!raw?.trim() || !Number.isFinite(value) || value < field.min! || value > field.max!) {
      return `${field.label}须在 ${field.min} 至 ${field.max} 之间`
    }
    const units = value / (field.step || 1)
    if (Math.abs(units - Math.round(units)) > 0.000001) return `${field.label}的最小调整单位为 ${field.step || 1}`
  }
  return ''
}

export const businessGroups: SettingGroup[] = [
  { title: '业务总控', fields: [switchField('enabled', '跟单总开关', true, '关闭后暂停真实和模拟的新开仓、加仓与下注，已有交易、退出和结算继续处理。')] },
  { title: '真实跟单限制', fields: [
    numberField('maxFollowing', '每位用户最多同时执行的带单员数', 5, 1, 100, 1, '同一所属范围内按带单员去重，调低上限只限制新增。'),
    numberField('insufficientDays', '连续资金不足（天）', 7, 1, 365, 1, '达到期限且无未完成交易或划转，可释放名额并转为待恢复。'),
  ] },
  { title: '模拟跟单设置', fields: [
    switchField('trialEnabled', '允许新建模拟项目'),
    numberField('trialBudget', '每个项目的初始模拟资金（U）', 10000, 100, 1000000),
    numberField('maxTrials', '每位用户同时模拟项目数', 5, 1, 100),
  ] },
]
export const fixedRules = [
  ['预测资金与分润', '涨跌、自选和网格共用一笔预测订阅及资金，三个玩法的已入账净盈亏合并核算。合约独立核算。'],
  ['每日分润结算', '每日服务器时间 00:00 对已入账净盈利先补亏，再对超过已确认盈利基准的部分计提。未平仓或待开奖订单留待其结果入账。日批锁定零点有效等级及实际比例，足额预留并确认账单后推进基准。'],
  ['智能比例', '跟单金额＝带单员本笔金额 × 用户交易前可计入权益 ÷ 带单员交易前可计入权益。合约使用交易前最新权益，预测使用交易前总资产，扣除不可交易的应付分润预留。'],
  ['退出与名额', '用户取消后先停止新增，原占名额保留至退出完成。待恢复订阅退出时无需重新占位。整体止损暂停新增并处理旧交易，保留订阅与补亏基准。'],
]
export function applicationGroups(): SettingGroup[] {
  return [
    { title: '申请与审核（共用）', fields: [
      switchField('accept', '接受申请', true, '同时控制合约、预测的新申请。'),
      switchField('manual', '人工审核', false, '关闭时条件达标自动通过，开启后转人工审核。'),
    ] },
    ...(['合约', '预测'] as const).map(b => ({ title: b + '申请条件', fields: [
      switchField(b + 'daysOn', '检查注册天数'),
      { ...numberField(b + 'days', '注册天数至少（天）', 30, 0, 3650), when: [b + 'daysOn', '开启'] as [string, string] },
      switchField(b + 'tradesOn', '检查累计已结束交易笔数'),
      { ...numberField(b + 'trades', '累计已结束交易至少（笔）', 20, 0, 100000, 1, b === '合约' ? '仅统计已结束实盘仓位。' : '合并统计三个预测玩法已结算的真实订单。'), when: [b + 'tradesOn', '开启'] as [string, string] },
    ] })),
    { title: '重新申请（共用）', fields: [numberField('reapply', '被拒后再次申请间隔（天）', 7, 0, 365)] },
  ]
}

export const grades = ['青铜', '白银', '黄金', '铂金', '黑金', '传奇']
const fundingStarts = [0, 100, 1000, 5000, 10000, 50000]
const fundingSeats = [0, 100, 300, 500, 800, 1000]
const gradeRates = [10, 11, 12, 14, 15, 20]
export const gradeCommonFields = [
  numberField('downgrade', '连续不达标天数', 3, 1, 30),
  numberField('inactive', '连续未带单天数', 30, 0, 365, 1, '填写 0 表示关闭自动取消资格。'),
]
export function gradeFields(business: Business) {
  const fields: SettingField[] = []
  grades.forEach((grade, i) => {
    const volume = (business === '合约' ? [100, 30000, 50000, 100000, 500000, 1000000] : [100, 3000, 5000, 10000, 50000, 100000])[i]
    fields.push(
      numberField('start' + i, `第${i + 1}档起点（U）`, fundingStarts[i], 0, 1e8, .01),
      numberField('seats' + i, `第${i + 1}档基础名额`, fundingSeats[i], 0, 100000),
      numberField('volume' + i, grade + '近7天' + (business === '合约' ? '成交额' : '已结算下注额') + '（U）', volume, .01, 1e10, .01),
      numberField('equity' + i, grade + '跟单用户总权益（U）', [0, 0, 500, 5000, 50000, 500000][i], 0, 1e9, .01),
      numberField('count' + i, grade + '跟单人数', [0, 0, 50, 100, 300, 500][i], 0, 1000000),
      numberField('extra' + i, grade + '额外名额', [0, 100, 250, 250, 500, 500][i], 0, 100000),
      numberField('cap' + i, grade + '分润上限（%）', gradeRates[i], 0, 20, .1),
    )
  })
  return fields
}
export function gradeError(values: Values) {
  for (let i = 0; i < grades.length; i++) {
    if ((+values['equity' + i] === 0) !== (+values['count' + i] === 0)) return `${grades[i]}权益与人数需同时填写或均为 0`
    if (!i) continue
    if (['start', 'seats'].some(k => +values[k + i] <= +values[k + (i - 1)])) return '资金起点和基础名额须逐档增加'
    if (['volume', 'equity', 'count', 'extra', 'cap'].some(k => +values[k + i] < +values[k + (i - 1)])) return '高等级的条件、名额及上限不能低于前一等级'
  }
  return ''
}
