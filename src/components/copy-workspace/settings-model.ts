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
  optional?: boolean
  locked?: boolean
}

export function numberField(key: string, label: string, initial: number | string, min: number, max: number, step = 1, hint?: string): SettingField {
  return { key, label, initial: String(initial), kind: 'number', min, max, step, hint }
}
export interface SettingGroup { panel?: 'leader' | 'follower'; title: string; hint?: string; fields: SettingField[] }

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

export type ReadSettings = (scope:string, fields:SettingField[]) => Values
export function validateFields(fields: SettingField[], values: Values) {
  for (const field of fields) {
    if (field.when && values[field.when[0]] !== field.when[1]) continue
    if (field.kind !== 'number') continue
    const raw = values[field.key]
    if (field.optional && !raw?.trim()) continue
    const value = Number(raw)
    if (!raw?.trim() || !Number.isFinite(value) || value < field.min! || value > field.max!) {
      return `${field.label}须在 ${field.min} 至 ${field.max} 之间`
    }
    const units = value / (field.step || 1)
    if (Math.abs(units - Math.round(units)) > 0.000001) return `${field.label}的最小调整单位为 ${field.step || 1}`
  }
  return ''
}

export const fixedRules = [
  ['预测资金与分润', '涨跌、自选和网格共用一笔预测订阅及资金，三个玩法的已入账净盈亏合并核算。合约独立核算。'],
  ['每日分润结算', '每日服务器时间 00:00 对已入账净盈利先补亏，再对超过已确认盈利基准的部分计提。未平仓或待开奖订单留待其结果入账。日批锁定零点有效等级及实际比例，足额预留并确认账单后推进基准。'],
  ['智能比例', '跟单金额＝带单员本笔金额 × 用户交易前可计入权益 ÷ 带单员交易前可计入权益。合约使用交易前最新权益，预测使用交易前总资产，扣除不可交易的应付分润预留。'],
  ['退出与名额', '用户取消后先停止新增，原占名额保留至退出完成。待恢复订阅退出时无需重新占位。整体止损暂停新增并处理旧交易，保留订阅与补亏基准。'],
]
export const tagGuide = [
  ['基础标签','带单资格按业务授予。资格生效未满30天显示新晋带单，满30天显示入驻满30天。'],
  ['低门槛标签','首笔完成要求累计有一笔有效交易，近期交易要求近七天至少一笔。两项都只统计已结束的实盘交易。'],
  ['合约笔数','同一仓位全部平仓后计一笔，加仓和分批平仓合并计算。'],
  ['预测笔数','已开奖且已结算的有效订单逐笔计入，模拟、退款和无效订单排除。'],
  ['统计时间','交易按结束日期统计，自然周从周一到周日。交易天数按有交易的日期去重。'],
  ['盈亏与回撤','净值剔除出入金影响，合约权益含浮动盈亏。带单员最大回撤按每分钟有效净值计算。'],
  ['人数与授予','同一业务的用户按UID去重。每日按有效实盘数据评定，同时满足本标签的全部条件才授予。'],
]
export const grades = ['青铜', '白银', '黄金', '铂金', '黑金', '传奇']
export function gradeError(values: Values) {
  for (let i = 0; i < grades.length; i++) {
    if ((+values['equity' + i] === 0) !== (+values['count' + i] === 0)) return `${grades[i]}权益与人数需同时填写或均为 0`
    if (!i) continue
    if (['start', 'seats'].some(k => +values[k + i] <= +values[k + (i - 1)])) return '资金起点和基础名额须逐档增加'
    if (['volume', 'equity', 'count', 'extra', 'cap'].some(k => +values[k + i] < +values[k + (i - 1)])) return '高等级的条件、名额及上限不能低于前一等级'
  }
  return ''
}
