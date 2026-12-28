import type { TableColumn } from '../table'
import type { QueryBarField } from '../query-bar'

type Label = [string, string]
const names: Record<string, Label> = {
  outcome: ['已入账结果', 'Posted result'],
  returned: ['实际返还 (U)', 'Returned (U)'],
  net: ['净盈亏 (U)', 'Net P&L (U)'],
  bookedAt: ['入账时间', 'Booked'],
  projectId: ['项目编号', 'Project'],
  uid: ['UID', 'UID'],
  leaderUid: ['带单员UID', 'Leader UID'],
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
  openedAt:['开始跟随时间','Joined at'],
  closedAt:['退出完成时间','Closed at'],
  acceptedAt:['跟单受理时间','Copy accepted at'],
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
  'currentRate',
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

const listKeys: Record<string, string> = {
  'copy-leaders': 'id uid nickname grade status subscribers active return30 leaderNet followNet winRate drawdown30 winsLosses seats managed assets currentRate time lastLead',
  'copy-leader-changes': 'id uid nickname business status before after reason actor time',
  'copy-lead-orders': 'sourceOrder uid nickname product symbol tradeStatus orders pending followTurnover followFee leaderNet followNet orderedAt',
  'copy-follow-orders': 'targetOrder uid nickname product symbol tradeStatus status pair turnover fee net sourceOrder subscriptionId orderedAt',
  'copy-executions': 'id uid nickname product symbol sourceOrder targetOrder amount status reason executedAt',
  'copy-follow-accounts': 'uid relationship counts returns periodNet equityDelta deposits paid remaining firstJoin lastJoin',
  'copy-exit-losses': 'leaderUid nickname affected added offset terminated remaining exited latest',
  'copy-settlements': 'id uid nickname product periodNet offset eligible rate amount paid status time',
}
const headers: Record<string, Label> = {
  nickname:['带单昵称','Lead nickname'], userName:['用户名称','User name'],grade:['业务等级','Business grade'],
  subscribers:['订阅人数','Subscribers'],active:['执行人数','Executing'],return30:['近30天收益率','30d return'],
  leaderNet:['带单员盈亏(U)','Lead P&L (U)'],followNet:['跟单者收益(U)','Follower P&L (U)'],winRate:['胜率','Win rate'],
  drawdown30:['近30天最大回撤','30d drawdown'],winsLosses:['盈利／亏损','Wins / losses'],seats:['跟随人数／上限','Followers / limit'],
  managed:['管理资金规模(U)','AUM (U)'],assets:['总资产(U)','Assets (U)'],currentRate:['当前分润比例','Current share rate'],
  lastLead:['最近带单时间','Latest lead'],before:['变更前','Before'],after:['变更后','After'],reason:['变更原因','Reason'],actor:['操作人','Operator'],
  product:['交易业务','Product'],symbol:['交易对','Pair'],tradeStatus:['交易状态','Trade status'],orders:['已下单／应执行','Orders / expected'],
  pending:['待核查数','Pending checks'],followTurnover:['跟单成交额(U)','Copy volume (U)'],followFee:['跟单手续费(U)','Copy fees (U)'],
  orderedAt:['下单时间','Ordered at'],targetOrder:['跟单订单号','Copy order'],sourceOrder:['来源带单订单号','Lead order'],
  pair:['计划／实际(U)','Planned / actual (U)'],turnover:['成交额(U)','Volume (U)'],fee:['手续费(U)','Fee (U)'],net:['跟单盈亏(U)','Copy P&L (U)'],
  subscriptionId:['跟随记录','Subscription'],executedAt:['执行时间','Executed at'],relationship:['跟单情况','Follow status'],counts:['当前／累计','Current / all'],
  returns:['收益率','Return'],periodNet:['跟单净盈亏(U)','Net P&L (U)'],equityDelta:['权益变化(U)','Equity change (U)'],deposits:['期间投入(U)','Period invested (U)'],
  paid:['期间已支付分润(U)','Period paid (U)'],remaining:['剩余待补(U)','Outstanding (U)'],firstJoin:['首次跟单时间','First follow'],lastJoin:['最近跟单时间','Last follow'],
  affected:['当前待补用户数','Users with loss'],added:['期间新增待补(U)','Added (U)'],offset:['期间盈利抵扣(U)','Offset (U)'],terminated:['期间终止结转(U)','Terminated (U)'],
  exited:['期间亏损退出人数','Loss exits'],latest:['最近发生时间','Latest event'],eligible:['可分润盈利(U)','Eligible (U)'],rate:['分润比例','Rate'],
}
const leader:Label=['带单员','Leader'], play:Label=['业务／玩法','Business / game']
const overrides: Record<string, Record<string,Label>> = {
  'copy-leaders': { id:['带单员ID','Leader ID'],status:['带单状态','Leader status'] },
  'copy-leader-changes': { id:['记录编号','Record ID'],status:['变更类型','Change'],time:['变更时间','Changed at'] },
  'copy-lead-orders': { sourceOrder:['订单号','Order'],uid:names.leaderUid,tradeStatus:['当前状态','Current status'],followNet:['跟单用户盈亏(U)','Follower P&L (U)'] },
  'copy-follow-orders': { status:['执行情况','Execution'] },
  'copy-executions': { uid:['用户UID','User UID'],nickname:leader,product:play,amount:['计划金额(U)','Planned (U)'],status:['执行状态','Execution status'],reason:['原因摘要','Reason'] },
  'copy-exit-losses': { nickname:leader,remaining:['当前待补亏损(U)','Current loss (U)'] },
  'copy-settlements': { id:['结算编号','Settlement'],nickname:leader,product:play,periodNet:['结算净盈亏(U)','Settlement P&L (U)'],offset:['抵扣历史亏损(U)','Loss offset (U)'],amount:['应分润(U)','Due (U)'],paid:['实际分润(U)','Paid (U)'],status:['结算状态','Settlement status'],time:['时间','Time'] },
}

type FieldSpec = [string,string,string]
const ownerFields:FieldSpec[]=[['ownerType','归属类型','Owner type'],['ownerName','归属名称','Owner']]
const accountFields:FieldSpec[]=[['executionUid','子账户编号','Subaccount ID'],['account','账户编号','Account'],['uid','UID','UID']]
const ledgerFields:FieldSpec[]=[['nickname','带单员','Leader'],['wallet','账户类型','Wallet']]
const identityFields:FieldSpec[]=[['period','统计日期','Report date']]
const finance:FieldSpec[]=[['volume','合约成交额(U)','Volume (U)'],['stake','预测下注额(U)','Stakes (U)'],['net','跟单交易净盈亏(U)','Copy P&L (U)'],['fee','交易手续费(U)','Fees (U)'],['funding','资金费净额(U)','Net funding (U)']]
const reportStatus:FieldSpec=['statStatus','统计状态','Report status']
const extraSort:Record<string,string[]>={
  'asset-copy-ledger':['id','time','amount','uid'],
  'asset-lead-subaccounts':['account','uid','available','balance'],
  'asset-follow-subaccounts':['account','uid','available','balance'],
  'copy-display':['name','matched'],
  'copy-share-report':['period','due','paid','dueBatches','paidBatches','shareUsers','dueUsers'],
  'copy-leader-report':['period','net','leaderUid','stake'],
  'copy-user-report':['period','net','uid','stake'],
  'copy-trade-report':['period','net','stake'],
}
function extraColumns(page:string, platform:boolean):FieldSpec[]{
  const owners=platform?ownerFields:[]
  if(page==='copy-display') return [['name','标签名称','Tag'],['period','统计范围','Period'],['rule','固定判定条件','Rule'],['matched','达标人数','Qualified'],['priority','显示排序','Order'],['on','标签开关','Enabled']]
  if(page==='asset-copy-ledger')return [['id','流水编号','Entry'],accountFields[2],...owners,['role','子账户身份','Role'],accountFields[0],accountFields[1],...ledgerFields,['purpose','账户用途','Purpose'],['type','变动类型','Type'],['amount','变动金额(U)','Amount (U)'],['before','变动前(U)','Before (U)'],['after','变动后(U)','After (U)'],['related','关联单号','Reference'],['time','时间','Time']]
  if(page.startsWith('asset-')){
    const result:FieldSpec[]=[...accountFields,...owners,...ledgerFields,['balance','账户余额(U)','Balance (U)'],['equity','账户权益(U)','Equity (U)'],['available','可用余额(U)','Available (U)'],['occupied','交易占用(U)','Trading (U)'],['frozen','人工冻结(U)','Frozen (U)']]
    if(page==='asset-follow-subaccounts') result.push(['reserve','分润预留(U)','Reserved (U)'])
    result.push(['accountStatus','账户状态','Status'])
    return result
  }
  const fields=[...identityFields]
  const leaders=page==='copy-leader-report',users=page==='copy-user-report'
  if(leaders)fields.push(['leaderId','带单员ID','Leader ID'],['leaderUid','UID','UID'],['nickname','带单昵称','Lead nickname'])
  if(users)fields.push(['uid','UID','UID'],['user','跟单详情','Copy details'])
  fields.push(['business','业务','Business'])
  if(page==='copy-share-report')fields.push(['dueBatches','应分润批次数','Batches due'],['dueUsers','应分润用户数','Users due'],['due','本次应分润(U)','Due (U)'],['paid','实际入账分润(U)','Paid (U)'],['recovery','历史亏损抵扣(U)','Loss recovery (U)'],['paidBatches','入账批次数','Paid batches'],['shareUsers','入账用户数','Paid users'],['exceptionBatches','异常批次数','Exceptions'])
  else if(leaders||users){
    fields.push(['joined','新增跟随','New subscriptions'],['cancelled','取消跟随','Ended subscriptions'])
    if(leaders)fields.push(['traders','交易用户','Trading users'])
    fields.push(['closed','已结束订单数','Closed orders'])
    if(users)fields.push(['invested','转入子账户(U)','Transfers in (U)'],['returned','子账户转回(U)','Transfers out (U)'])
    fields.push(...finance)
    if(leaders)fields.push(['leaderPnl','带单员交易净盈亏(U)','Leader net P&L (U)'])
    fields.push(['winRate',leaders?'跟单胜率':'交易胜率','Win rate'],['paid',leaders?'收到分润(U)':'已付分润(U)','Paid share (U)'])
  }else fields.push(['traders','交易用户','Trading users'],['leaders','交易带单员','Trading leaders'],['orders','跟单订单数','Copy orders'],['traded','有效交易订单数','Filled orders'],['closed','已结束订单数','Closed orders'],...finance,['tasks','执行次数','Executions'],['skipped','跳过次数','Skipped'],['pending','异常次数','Exceptions'])
  fields.push(reportStatus)
  return fields
}

export function recordLayout(page: string, platform: boolean, english: boolean) {
  const view = views[page]
  const lang = english ? 1 : 0
  const title: Record<string, Label> = {
    ...names,
    id: view?.id,
    time: view?.time,
    amount: page === 'copy-settlements' ? ['应付分润 (U)', 'Share due (U)'] : ['跟单金额 (U)', 'Copy amount (U)'],
  }
  function format(key: string, value: unknown) {
    if (value == null || value === '') return '—'
    const text = String(value)
    if (key === 'locked' || key === 'allowReapply') return value ? (english ? 'Yes' : '是') : english ? 'No' : '否'
    if (key==='tradeStatus') return labels[text]?.[lang] ?? text
    if (translated.has(key)) return labels[text]?.[lang] ?? text
    if (key === 'reason' && !english) return reasons[text] || text
    if (!decimals.has(key)) return text
    // Keep decimal strings intact, including amounts below JS floating-point precision.
    return (text.includes('.') ? text.replace(/0+$/, '').replace(/\.$/, '') : text) + (['rate','currentRate'].includes(key) ? '%' : '')
  }
  if(extraSort[page]){
    const fields:QueryBarField[]=[]
    if(!page.startsWith('asset-'))fields.push({key:'business',label:title.business[lang],type:'segmented',width:172,defaultValue:'',
      options:['','CONTRACT','PREDICTION'].map(value=>({value,label:value?format('business',value):english?'All':'全部'}))})
    if(page.endsWith('-report') || page==='asset-copy-ledger')
      fields.push({key:'date',type:'date-range',label:english?'Date':'日期'})
    if(!['copy-trade-report','copy-share-report'].includes(page)){
      const label=page==='copy-display'?(english?'Tag':'标签名称'):page.startsWith('asset-')?'UID / '+(english?'Account':'账户编号'):page==='copy-leader-report'?'UID / ID':'UID'
      fields.push({key:'keyword',label,type:'keyword',placeholder:label,clearable:true,width:170})
    }
    if(platform && page!=='copy-display')fields.push({key:'ownerName',label:title.ownerName[lang],type:'keyword',placeholder:title.ownerName[lang],clearable:true,width:148})
    const columns:TableColumn[]=extraColumns(page,platform).map(([key,zh,en])=>({
      key,title:english?en:zh,width:key==='time'?190:Math.max(134,zh.length*16+38),sortable:extraSort[page].includes(key),
      formatter:value=>format(key,value),
    }))
    return {columns,details:columns,fields,format}
  }
  const keys = view.fields.split(' ')
  if (['copy-follow-accounts','copy-exit-losses'].includes(page)) keys.push('openedAt','closedAt')
  if (['copy-follow-orders','copy-executions'].includes(page)) keys.push('acceptedAt')
  if (platform) {
    keys.splice(keys.indexOf('uid') + 1, 0, 'ownerType', 'ownerName')
    keys.push('ownerId')
  }
  const details: TableColumn[] = keys.map((key) => ({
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
  const visible = listKeys[page].split(' ')
  if (platform) visible.splice(page === 'copy-exit-losses' ? 2 : visible.indexOf('uid') + 1, 0, 'ownerType','ownerName')
  else if (page === 'copy-follow-accounts') visible.splice(1,0,'userName')
  const captions = {...title,...headers,...overrides[page]}
  const columns: TableColumn[] = visible.map(key => ({
    key, title:captions[key][lang],
    width: ['id','sourceOrder','targetOrder','subscriptionId','reason'].includes(key) ? 218 :
      (key==='time' || key.endsWith('At') || key.endsWith('Join')) ? 184 : Math.max(128, captions[key][lang].length * (english ? 9 : 14) + 44),
    sortable:page==='copy-exit-losses'?['leaderUid','affected','added','offset','terminated','remaining','exited','latest'].includes(key):
      page==='copy-follow-accounts'?['uid','periodNet','paid','remaining'].includes(key):view.sortable.split(' ').includes(key),
    align:decimals.has(key) || captions[key][0].endsWith('(U)') ? 'right' : 'left',
    formatter: (value) => format(key,value),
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
  const choice = (key: string, values: string[]) =>
    fields.push({
      key, type: 'segmented', label: title[key][lang], defaultValue: '', width: english ? 214 : 158,
      options: [{ value: '', label: english ? 'All' : '全部' },
        ...values.map((value) => ({ value, label: format(key, value) }))],
    })
  choice('business', ['CONTRACT', 'PREDICTION'])
  keyword('userId', names.uid[lang], 64, 125)
  if (view.states) select('status', view.states, 162)
  keyword('keyword', english ? 'Record / project / user ID' : '记录编号 / 项目 / 用户 ID', 160, 214)
  if (platform) {
    choice('ownerType', ['商户', '白标'])
    keyword('ownerName', names.ownerName[lang], 128, 148)
  }
  return { columns, details, fields, format }
}
