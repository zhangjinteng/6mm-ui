import { inject, provide, reactive, type InjectionKey } from 'vue'
import { createOperations, operationAccountStats, type OperationBook } from './operations-data'
import { grades } from './settings-model'
import type { Host } from '../copy-applications/preview'

const owners = [
  { ownerId: 'WL1001', ownerType: '白标', ownerName: 'AlphaEx' },
  { ownerId: 'MER6001', ownerType: '商户', ownerName: 'Alpha Embed' },
  { ownerId: 'WL1002', ownerType: '白标', ownerName: 'NovaTrade' },
]
const names = ['北辰','海盐','林舟','青禾','南星','小满','阿远','山月','云帆','冬青','临川','秋池']
export { grades }
export type Business = '合约' | '预测'
export type PeopleAction = '取消资格' | '恢复资格' | '解除申请限制' | '调整等级' | '锁定等级' | '解除锁定' | '暂停带单' | '开启带单'
type Owner = typeof owners[number]
type Restriction = { host: Host; allowReapply: boolean; reason: string; at: string }
export type Leader = Owner & {
  key: string; id: string; uid: string; executionUid: string; account: string; nickname: string
  business: Business; grade: string; locked: boolean; service: string; needsConsent: boolean
  restrictions: Restriction[]; roi: string; pnl: string; equity: string; drawdown: string
  winRate: string; applied: string; lastOrder: string
}
export type Follow = Owner & {
  id: string; uid: string; executionUid: string; nickname: string; follower: string; leaderId: string; leaderKey: string
  account: string; business: Business; product: string; status: string; budget: string
  pnl: string; equity: string; fee: string; reserve: string; started: string; ended: string
}
export type Trial = Pick<Follow,'ownerId'|'ownerType'|'ownerName'|'uid'|'leaderKey'|'leaderId'|'nickname'|'business'|'product'|'started'> & {
  id: string; account: string; status: string; budget: string; equity: string; pnl: string; roi: string; counts: string; ended: string
}
export type Change = Owner & {
  id: string; leaderKey: string; leaderId: string; nickname: string; uid: string; business: Business
  action: string; before: string; after: string; reason: string; operator: string; time: string; method: string
}
export type People = { leaders: Leader[]; relations: Follow[]; trials: Trial[]; changes: Change[] }
export const actor: Record<Host,string> = { platform: '总后台', merchant: '商户后台', 'white-label': '白标后台' }

export function inScope(host: Host, ownerId: string) {
  return host === 'platform' || ownerId === (host === 'white-label' ? 'WL1001' : 'MER6001')
}
export function qualification(leader: Leader) {
  return leader.restrictions.length ? '已取消' : '正常'
}
function audit(state: People, leader: Leader, action: string, before: string, after: string, reason: string, operator: string, time: string) {
  const { key, uid, nickname, business, ownerId, ownerType, ownerName } = leader
  const sequence = state.changes.filter(change=>change.leaderKey===key).length + 1
  state.changes.unshift({
    id: 'CHG' + leader.account.slice(4) + '-' + String(sequence).padStart(3,'0'), leaderId: leader.id, leaderKey: key,
    uid, nickname, business, ownerId, ownerType, ownerName, action, before, after, reason, operator, time,
    method: operator === '系统' ? '自动' : '人工',
  })
}

export function createPeople(host: Host='platform', book: OperationBook=createOperations(host)): People {
  const state: People = { leaders: [], relations: [], trials: [], changes: [] }
  names.forEach((nickname, i) => {
    const owner = owners[i % owners.length]
    if (!inScope(host,owner.ownerId)) return
    const id = 'LDR' + (1001 + i)
    const uid = String(93611001 + i)
    for (const [b, business] of (['合约','预测'] as const).entries()) {
      const key = id + ':' + business
      const k = i * 2 + b
      const applied = '2026-10-' + String(10 + i) + ' 09:00'
      const account = 'LEAD' + (7001 + k)
      const stats = operationAccountStats(book, account)
      const trades = book.leadOrders.filter(order => order.account === account && order.end)
      const winners = trades.filter(order => Number(order.pnl) > 0).length
      const leader: Leader = {
        ...owner, id, uid, nickname, business, key, executionUid: String(93631001 + i), account,
        grade: grades[k % grades.length], locked: k % 7 === 4, service: k % 9 === 7 ? '已暂停' : '带单中', needsConsent: false, restrictions: [],
        roi: (100 * Number(stats.pnl) / Number(stats.budget)).toFixed(2) + '%', pnl: stats.pnl, equity: stats.equity,
        drawdown: (100 * 24 / Number(stats.budget)).toFixed(2) + '%', winRate: (100 * winners / trades.length).toFixed(1) + '%', applied,
        lastOrder: book.leadOrders.find(order => order.account === account)?.time ?? '',
      }
      state.leaders.push(leader)
      audit(state, leader, '获得资格', '未开通', '正常', '带单申请审核通过', '系统', applied)
      if (k % 8 === 5) {
        leader.restrictions.push({ host: 'platform', allowReapply: false, reason: '资格复核中', at: '2026-11-30 10:30' })
        leader.service = '已暂停'
        leader.needsConsent = true
        audit(state, leader, '取消资格', '正常', '总后台取消', '资格复核中', '总后台', '2026-11-30 10:30')
      }
      for (let f = 0; f < 2; f++) {
        const n = i * 4 + b * 2 + f
        const followAccount = 'COPY' + (8001 + n)
        const balance = operationAccountStats(book, followAccount)
        const ended = f === 1 && i % 2 === 0 ? '2026-11-26 10:05' : ''
        const relation: Follow = {
          ...owner, id: 'REL' + (2001 + n), uid: String(93621001 + n), executionUid: String(93641001 + n),
          nickname, follower: ['星河','白露','听海','木舟'][n % 4] + String(n + 1).padStart(2,'0'),
          leaderId: id, leaderKey: key, business, product: business === '合约' ? '合约' : ['涨跌预测','自选预测','预测网格'][n % 3],
          account: followAccount, status: ended ? '已退出' : leader.restrictions.length || n % 8 === 4 ? '已暂停' : '跟单中',
          ...balance, started: '2026-11-10 08:30', ended,
        }
        state.relations.push(relation)
        if (f === 0) {
          const simPnl = 32 - n
          state.trials.push({
            ...owner, leaderId: id, leaderKey: key, uid: relation.uid, nickname, business, product: relation.product,
            id: 'TRY' + (4001 + k), account: 'SIM' + (9001 + k), budget: '1000.00', pnl: simPnl.toFixed(2),
            equity: (1000 + simPnl).toFixed(2), roi: (simPnl / 10).toFixed(2) + '%', counts: '8 / 2 / 0',
            status: k % 3 === 2 ? '已结束' : '模拟中', started: relation.started, ended: k % 3 === 2 ? '2026-11-27 13:00' : '',
          })
        }
      }
    }
  })
  state.changes.sort((a,b) => b.time.localeCompare(a.time))
  return state
}

const peopleKey: InjectionKey<() => People> = Symbol('copy-preview-people')
export function providePeople(host: () => Host, book: () => OperationBook) {
  let session: People | undefined
  provide(peopleKey, () => session ??= reactive(createPeople(host(),book())))
}
export function usePeople(): People {
  const session = inject(peopleKey, undefined)
  return session ? session() : reactive(createPeople())
}

export function availableActions(leader: Leader, host: Host): PeopleAction[] {
  if (!inScope(host, leader.ownerId)) return []
  const own = leader.restrictions.find(rule => rule.host === host)
  const actions: PeopleAction[] = own ? ['恢复资格'] : ['取消资格']
  if (own && !own.allowReapply) actions.push('解除申请限制')
  if (host === 'platform') actions.push('调整等级', leader.locked ? '解除锁定' : '锁定等级')
  if (!leader.restrictions.length && !leader.needsConsent) actions.push(leader.service === '带单中' ? '暂停带单' : '开启带单')
  return actions
}

export function changeLeader(state: People, host: Host, key: string, action: PeopleAction, reason: string,
  options: { grade?: string; allowReapply?: boolean } = {}) {
  const row = state.leaders.find(leader => leader.key === key)
  if (!row || !availableActions(row, host).includes(action)) return '当前身份或业务状态不允许此操作'
  if (!reason.trim()) return '请填写操作原因'
  const now = new Date().toLocaleString('sv-SE').slice(0,19)
  const own = row.restrictions.find(rule => rule.host === host)
  let before: string
  let after: string
  switch (action) {
    case '取消资格':
      before = qualification(row)
      row.restrictions.push({ host, allowReapply: options.allowReapply ?? true, reason: reason.trim(), at: now })
      row.service = '已暂停'
      row.needsConsent = true
      for (const item of state.relations) {
        if (item.leaderKey === key && item.status === '跟单中') item.status = '已暂停'
      }
      after = actor[host] + '取消'
      break
    case '恢复资格':
      before = actor[host] + '取消'
      row.restrictions = row.restrictions.filter(rule => rule.host !== host)
      after = qualification(row)
      break
    case '解除申请限制':
      if (!own) return '当前没有可解除的申请限制'
      before = '禁止重新申请'
      own.allowReapply = true
      after = '允许重新申请'
      break
    case '调整等级':
      if (!options.grade || !grades.includes(options.grade) || options.grade === row.grade) return '请选择不同的目标等级'
      before = row.grade
      row.grade = options.grade
      after = row.grade
      break
    case '锁定等级':
    case '解除锁定':
      before = row.locked ? '已锁定' : '自动评定'
      row.locked = action === '锁定等级'
      after = row.locked ? '已锁定' : '自动评定'
      break
    default:
      before = row.service
      row.service = action === '暂停带单' ? '已暂停' : '带单中'
      after = row.service
  }
  audit(state, row, action, before, after, reason.trim(), actor[host], now)
  return ''
}

/** Book the simulated fills only into the matching trial wallet. */
export function simulationHistory(trial: Trial) {
  const cents = (n:number) => (n / 100).toFixed(2)
  let balance = Math.round(Number(trial.budget) * 100)
  const net = Math.round(Number(trial.pnl) * 100)
  const flows = [{ id: 'SF-' + trial.id + '-00', account:trial.account, order:'—', entry:'初始模拟资金',
    amount:trial.budget, before:'0.00', after:trial.budget, time:trial.started }]
  const orders = Array.from({length:10},(_,index)=>{
    const slot = String(index + 1).padStart(2,'0')
    const id = 'SO-' + trial.id + '-' + slot
    const time = '2026-11-' + (11 + index) + ' 14:00'
    const filled = index < 8
    const pnl = index === 7 ? net - 7 * Math.trunc(net/8) : Math.trunc(net/8)
    if (filled) {
      flows.unshift({ id:'SF-' + trial.id + '-' + slot, account:trial.account, order:id, entry:'模拟交易净盈亏',
        amount:cents(pnl), before:cents(balance), after:cents(balance + pnl), time })
      balance += pnl
    }
    return { id, time, product:trial.product, status:filled ? '模拟成交' : '已跳过',
      pnl:filled ? cents(pnl) : '—', reason:filled ? '—' : '超出模拟单笔限额' }
  }).reverse()
  return {flows,orders}
}

export function leaderStatistics(book: ReturnType<typeof createOperations>, leader:Leader, days:number) {
  // All displayed periods end at the fixed reporting date of the preview dataset.
  const cutoff = new Date(Date.UTC(2026,10,30 - days + 1)).toISOString().slice(0,10)
  const rows = book.leadOrders.filter(row=>row.account===leader.account)
  const done = rows.filter(row=>row.end && row.end >= cutoff)
  const floating = rows.reduce((total,row)=>total + Number(row.floating || 0),0)
  const closedPnl = done.reduce((total,row)=>total + Number(row.pnl),0)
  const net = closedPnl + floating
  const wins = done.filter(row=>Number(row.pnl)>0).length
  const losses = done.filter(row=>Number(row.pnl)<0).length
  const entries = book.ledger.filter(row=>row.account===leader.account)
  const initial = entries.filter(row=>row.entry==='项目资金转入' || row.time < cutoff)
    .reduce((total,row)=>total + Number(row.amount),0)
  const daily = new Map<string,number>()
  for (const row of done) {
    const day=row.end.slice(0,10)
    daily.set(day,(daily.get(day) || 0) + Number(row.pnl))
  }
  daily.set('2026-11-30',(daily.get('2026-11-30') || 0) + floating)
  let equity=initial, peak=initial, drawdown=0
  for (const day of [...daily.keys()].sort()) {
    equity += daily.get(day) || 0
    peak = Math.max(peak,equity)
    if (peak > 0) drawdown=Math.max(drawdown,100 * (peak-equity)/peak)
  }
  const follows = book.followOrders.filter(row=>row.leaderId===leader.id && row.business===leader.business)
  const followPnl = follows.reduce((sum,row)=>sum+Number(row.floating || 0)+(row.end >= cutoff ? Number(row.pnl) : 0),0)
  return { periodPnl:net.toFixed(2), followPnl:followPnl.toFixed(2), roi:initial ? (net*100/initial).toFixed(2)+'%' : '—',
    winRate:done.length ? (100*wins/done.length).toFixed(2)+'%' : '—', winsLosses:wins+' / '+losses, drawdown:drawdown.toFixed(2)+'%' }
}

export function leaderSubscriptions(relations:Follow[], leader:Leader) {
  const subscribed = relations.filter(row=>row.leaderKey===leader.key && row.status!=='已退出')
  const executing = subscribed.filter(row=>row.status==='跟单中')
  return {
    occupied:new Set(subscribed.map(row=>row.uid)).size,
    executing:new Set(executing.map(row=>row.uid)).size,
    managed:(Number(leader.equity)+subscribed.reduce((sum,row)=>sum+Number(row.equity),0)).toFixed(2),
  }
}

export function leaderTerms(leader:Leader, rules:Record<string,string>, rates:Record<string,string>) {
  let base = 0
  for (let i=0;i<grades.length;i++) {
    if (Number(leader.equity) >= Number(rules['start'+i])) base = Number(rules['seats'+i])
  }
  const rank = grades.indexOf(leader.grade)
  const shareRate = Math.min(Number(rates['rate'+rank] ?? 10),Number(rules['cap'+rank]))
  return {cap:base + Number(rules['extra'+rank]), shareRate:shareRate+'%'}
}
