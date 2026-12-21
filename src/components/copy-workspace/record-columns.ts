import type { TableColumn } from '../table'
import type { QueryBarField } from '../query-bar'

type Label = [string, string]
const names: Record<string, Label> = {
  outcome: ['已入账结果', 'Posted result'],
  returned: ['实际返还 (U)', 'Returned (U)'],
  net: ['净盈亏 (U)', 'Net P&L (U)'],
  bookedAt: ['入账时间', 'Booked'],
  projectId: ['项目编号', 'Project'],
  uid: ['用户 ID', 'User ID'],
  leaderUid: ['带单员 ID', 'Leader ID'],
  executionUid: ['执行账号 ID', 'Execution ID'],
  business: ['业务', 'Business'],
  status: ['状态', 'Status'],
  ownerName: ['归属名称', 'Owner'],
  ownerType: ['归属类型', 'Owner type'],
  ownerId: ['归属 ID', 'Owner ID'],
  grade: ['带单等级', 'Grade'],
  locked: ['等级锁定', 'Grade locked'],
  occupied: ['合计占位', 'Total occupied'],
  reserved: ['入金预占', 'Joining'],
  held: ['实际占位', 'Held'],
  gridCell: ['网格区间', 'Grid range'],
  active: ['跟随中', 'Active'],
  subscriptionId: ['订阅编号', 'Subscription'],
  allowReapply: ['允许重新申请', 'Reapplication allowed'],
  cancelId: ['原取消记录', 'Cancellation ID'],
  authority: ['操作方', 'Authority'],
  initial: ['首次投入 (U)', 'Initial (U)'],
  capitalBase: ['本金基数 (U)', 'Capital base (U)'],
  cumulative: ['累计已结算盈亏 (U)', 'Settled P&L (U)'],
  confirmedShare: ['已确认分润 (U)', 'Confirmed share (U)'],
  remaining: ['本轮待补亏损 (U)', 'Subscription loss (U)'],
  play: ['玩法', 'Game'],
  seq: ['来源序号', 'Sequence'],
  sourceOrder: ['带单订单 ID', 'Lead order ID'],
  targetOrder: ['跟单订单 ID', 'Copy order ID'],
  round: ['原场次', 'Source round'],
  targetRound: ['跟随场次', 'Copy round'],
  latency: ['受理间隔 (ms)', 'Delay (ms)'],
  accepted: ['跟单受理', 'Accepted'],
  skipped: ['已跳过', 'Skipped'],
  pending: ['待确认', 'Pending'],
  reason: ['执行原因', 'Reason'],
  kind: ['结算类型', 'Bill type'],
  rate: ['分润比例', 'Share rate'],
}
const labels: Record<string, Label> = {
  WIN: ['中奖', 'Win'],
  LOSE: ['未中奖', 'Loss'],
  DRAW: ['平局', 'Draw'],
  CANCELED: ['已取消', 'Canceled'],
  CONTRACT: ['合约', 'Futures'],
  PREDICTION: ['预测', 'Prediction'],
  UP_DOWN: ['涨跌', 'Up/down'],
  GRID: ['网格', 'Grid'],
  DORMANT: ['待恢复', 'Awaiting resumption'],
  HIGH_LOW: ['自选', 'High/low'],
  白标: ['白标', 'White label'],
  商户: ['商户', 'Merchant'],
  ENABLED: ['已开启', 'Enabled'],
  DISABLED: ['未开启', 'Disabled'],
  DISQUALIFIED: ['已取消资格', 'Disqualified'],
  CANCEL: ['取消资格', 'Cancel'],
  RESTORE: ['恢复资格', 'Restore'],
  QUALIFICATION_PAUSED: ['资格变更暂停', 'Qualification paused'],
  ACTIVE: ['跟随中', 'Active'],
  PAUSED: ['已暂停', 'Paused'],
  RISK_PAUSED: ['风控暂停', 'Risk pause'],
  SHARE_RESERVE_INSUFFICIENT: ['分润预留不足', 'Insufficient reserve'],
  JOINING: ['加入中', 'Joining'],
  EXITING: ['退出中', 'Exiting'],
  CLOSED: ['已结束', 'Closed'],
  JOIN_REJECTED: ['加入失败', 'Join failed'],
  ACCEPTED: ['已受理', 'Accepted'],
  SKIPPED: ['已跳过', 'Skipped'],
  PENDING: ['待处理', 'Pending'],
  PLANNING: ['计算中', 'Planning'],
  SUBMITTING: ['提交中', 'Submitting'],
  UNKNOWN: ['待核实', 'Unconfirmed'],
  REJECTED: ['已拒绝', 'Rejected'],
  PAID: ['已支付', 'Paid'],
  WAITING_FUNDS: ['等待资金', 'Awaiting funds'],
  DAILY: ['日结', 'Daily'],
  EXIT: ['退出结算', 'Exit'],
  platform_admin: ['平台', 'Platform'],
  merchant_admin: ['商户', 'Merchant'],
  PLATFORM: ['平台', 'Platform'],
  MERCHANT: ['商户', 'Merchant'],
  BRONZE: ['青铜', 'Bronze'],
  SILVER: ['白银', 'Silver'],
  GOLD: ['黄金', 'Gold'],
  PLATINUM: ['铂金', 'Platinum'],
  BLACK_GOLD: ['黑金', 'Black gold'],
  LEGEND: ['传奇', 'Legend'],
}
const people =
  'id uid leaderUid business status capitalBase cumulative remaining confirmedShare initial executionUid projectId time'
const trades =
  'id uid leaderUid play status amount outcome net returned targetOrder sourceOrder gridCell round targetRound latency time bookedAt executionUid projectId subscriptionId business'
const states =
  'ACTIVE DORMANT QUALIFICATION_PAUSED PAUSED RISK_PAUSED SHARE_RESERVE_INSUFFICIENT JOINING EXITING CLOSED JOIN_REJECTED'
interface View {
  fields: string
  sortable: string
  states?: string
  id: Label
  time: Label
}
const accounts: View = {
  fields: people,
  sortable: 'time uid capitalBase cumulative',
  states,
  id: ['订阅编号', 'Subscription'],
  time: ['最近结算截止', 'Last cutoff'],
}
const orders: View = {
  fields: trades,
  sortable: 'time uid amount latency',
  id: ['执行编号', 'Execution'],
  time: ['带单受理时间', 'Lead accepted'],
}
const views: Record<string, View> = {
  'copy-leaders': {
    fields: 'id uid business status grade locked executionUid occupied reserved held active time',
    sortable: 'time uid occupied active',
    states: 'ENABLED DISABLED DISQUALIFIED',
    id: names.projectId,
    time: ['申请时间', 'Applied'],
  },
  'copy-leader-changes': {
    fields: 'id uid business status authority projectId reason allowReapply cancelId time',
    sortable: 'time uid',
    states: 'CANCEL RESTORE',
    id: ['变更编号', 'Change'],
    time: ['生效时间', 'Effective'],
  },
  'copy-follow-accounts': accounts,
  'copy-exit-losses': {
    ...accounts,
    fields: 'id uid leaderUid business status remaining cumulative time projectId executionUid',
    sortable: 'time uid remaining',
  },
  'copy-lead-orders': {
    fields:
      'id uid play status accepted skipped pending sourceOrder gridCell round seq time executionUid projectId business',
    sortable: 'time seq accepted skipped',
    id: ['受理事件 ID', 'Event ID'],
    time: orders.time,
  },
  'copy-executions': {
    ...orders,
    fields: trades.replace('status', 'status reason'),
    states: 'ACCEPTED SKIPPED PLANNING PENDING SUBMITTING UNKNOWN REJECTED',
  },
  'copy-follow-orders': orders,
  'copy-settlements': {
    fields: 'id uid leaderUid business kind status amount rate cumulative remaining time subscriptionId projectId',
    sortable: 'time uid amount cumulative',
    states: 'PAID WAITING_FUNDS PENDING',
    id: ['账单编号', 'Bill'],
    time: ['结算截止', 'Cutoff'],
  },
}
const decimals = new Set([
  'returned',
  'net',
  'initial',
  'capitalBase',
  'cumulative',
  'confirmedShare',
  'remaining',
  'amount',
  'rate',
])
const reasons: Record<string, string> = {
  EXPIRED: '已过跟随截止时间',
  BUSINESS_DISABLED: '该归属已关闭跟单',
  TARGET_EXPIRED: '目标已过期',
  BELOW_UNIT: '低于最小单位',
  INACTIVE_OR_BEFORE_BOUNDARY: '未处于可跟随状态或早于跟随起点',
  OVERALL_STOP_LOSS: '已触发整体止损',
  INSUFFICIENT_BALANCE: '余额不足',
  INSUFFICIENT_AVAILABLE_BALANCE: '可用余额不足',
  INVALID_SOURCE_ROUND: '原场次无效',
  PREDICTION_ROUND_MISMATCH: '场次不匹配',
}
const translated = new Set(['outcome', 'business', 'status', 'ownerType', 'grade', 'kind', 'play', 'authority'])

export function recordLayout(page: string, platform: boolean, english: boolean) {
  const view = views[page]
  const lang = english ? 1 : 0
  const title: Record<string, Label> = {
    ...names,
    id: view.id,
    time: view.time,
    amount: page === 'copy-settlements' ? ['应付分润 (U)', 'Share due (U)'] : ['跟单金额 (U)', 'Copy amount (U)'],
  }
  function format(key: string, value: unknown) {
    if (value == null || value === '') return '—'
    const text = String(value)
    if (key === 'locked' || key === 'allowReapply') return value ? (english ? 'Yes' : '是') : english ? 'No' : '否'
    if (translated.has(key)) return labels[text]?.[lang] ?? text
    if (key === 'reason' && !english) return reasons[text] || text
    if (!decimals.has(key)) return text
    // Keep decimal strings intact, including amounts below JS floating-point precision.
    return (text.includes('.') ? text.replace(/0+$/, '').replace(/\.$/, '') : text) + (key === 'rate' ? '%' : '')
  }
  const keys = view.fields.split(' ')
  if (platform) {
    keys.splice(keys.indexOf('status') + 1, 0, 'ownerName')
    keys.push('ownerType', 'ownerId')
  }
  const columns: TableColumn[] = keys.map((key) => ({
    key,
    title: title[key][lang],
    sortable: view.sortable.split(' ').includes(key),
    align: decimals.has(key) ? 'right' : 'left',
    width:
      key === 'id'
        ? 210
        : [
              'round',
              'time',
              'targetRound',
              'sourceOrder',
              'targetOrder',
              'subscriptionId',
              'projectId',
              'reason',
              'bookedAt',
            ].includes(key)
          ? 198
          : decimals.has(key)
            ? 176
            : key === 'status' || key === 'ownerName'
              ? 158
              : 128,
    formatter: (value) => format(key, value),
  }))
  const fields: QueryBarField[] = []
  const select = (key: string, values: string, width: number) =>
    fields.push({
      key,
      type: 'select',
      label: title[key][lang],
      placeholder: title[key][lang],
      clearable: true,
      width,
      options: values.split(' ').map((value) => ({ label: format(key, value), value })),
    })
  const keyword = (key: string, label: string, maxlength: number, width: number) =>
    fields.push({
      key,
      type: 'keyword',
      label,
      placeholder: label,
      clearable: true,
      maxlength,
      width,
    })
  if (!['copy-executions', 'copy-follow-orders', 'copy-lead-orders'].includes(page))
    select('business', 'CONTRACT PREDICTION', 128)
  keyword('userId', names.uid[lang], 64, 125)
  if (view.states) select('status', view.states, 162)
  keyword('keyword', english ? 'Record / project / user ID' : '记录编号 / 项目 / 用户 ID', 160, 214)
  if (platform) {
    select('ownerType', '白标 商户', 145)
    keyword('ownerName', names.ownerName[lang], 128, 148)
  }
  return { columns, fields, format }
}
