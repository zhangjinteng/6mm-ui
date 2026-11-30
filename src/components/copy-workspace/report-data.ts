import type { OperationBook, OperationRow } from './operations-data'
import type { QueryBarValue } from '../query-bar'

interface Detail { id:string; page:string; time:string }
interface Bucket {
  period:string; identity:string; owner:string; business:string
  orders:number; closed:number; wins:number; volume:number; stake:number; net:number
  due:number; paid:number; recovery:number; batches:number; skipped:number; pending:number
  users:Set<string>; details:Map<string,Detail>
}
const cents = (value:string) => Math.round(Number(value || 0) * 100)
const money = (value:number) => (value / 100).toFixed(2)

export function reportRows(book: OperationBook, page:string, filters:QueryBarValue) {
  const shares = page === 'copy-share-report'
  const buckets = new Map<string,Bucket>()
  const dates = Array.isArray(filters.dates) ? filters.dates : []
  const keyword = String(filters.keyword || '').trim().toLowerCase()
  function record(row:OperationRow, time:string, target:string, apply:(b:Bucket)=>void) {
    const date = time.slice(0,10)
    if ((dates[0] && date < dates[0]) || (dates[1] && date > dates[1])) return
    if ((filters.business && filters.business !== row.business) || (filters.owner && filters.owner !== row.ownerId)) return
    if (keyword && ![row.uid,row.leaderUid,row.leaderId,row.nickname].some(x=>x.toLowerCase().includes(keyword))) return
    const period = filters.interval === 'month' ? date.slice(0,7) : date
    const identity = page === 'copy-user-report' ? row.uid : page === 'copy-leader-report' ? row.nickname + ' · ' + row.leaderUid : ''
    const key = [period,row.ownerId,row.business,identity].join('|')
    let bucket = buckets.get(key)
    if (!bucket) {
      bucket = {period,identity,owner:row.ownerName,business:row.business,orders:0,closed:0,wins:0,volume:0,
        stake:0,net:0,due:0,paid:0,recovery:0,batches:0,skipped:0,pending:0,users:new Set(),details:new Map()}
      buckets.set(key,bucket)
    }
    bucket.users.add(row.uid)
    bucket.details.set(target+row.id,{id:row.id,page:target,time})
    apply(bucket)
  }
  if (shares) {
    const batches = new Map(book.settlements.map(r=>[r.id,r]))
    for (const row of book.settlements) record(row,row.time,'copy-settlements',b=>{
      b.batches++; b.due+=cents(row.due); b.recovery+=cents(row.recovery)
    })
    for (const row of book.ledger) {
      const batch = batches.get(row.settlement)
      if (row.entry === '带单员分润入账' && batch) {
        record({...row,uid:batch.uid},row.time,'asset-copy-ledger',b=>{b.paid+=cents(row.amount)})
      }
    }
  } else {
    for (const row of book.followOrders) {
      record(row,row.time,'copy-follow-orders',b=>{
        b.orders++
        if (row.business === '合约') b.volume+=cents(row.volume)
        else b.stake+=cents(row.amount)
      })
      if (row.end) record(row,row.end,'copy-follow-orders',b=>{
        b.closed++; b.net+=cents(row.pnl)
        if (Number(row.pnl)>0) b.wins++
      })
    }
    for (const row of book.executions) {
      if (row.status === '已生成订单') continue
      record(row,row.time,'copy-executions',b=>{
        if (row.status === '已跳过') b.skipped++
        if (row.status === '待核查' || row.status === '核查中') b.pending++
      })
    }
  }
  return Array.from(buckets,([id,b])=>({
    id,period:b.period,identity:b.identity,owner:b.owner,business:b.business,users:b.users.size,
    orders:b.orders,closed:b.closed,volume:money(b.volume),stake:money(b.stake),net:money(b.net),
    winRate:b.closed ? (100*b.wins/b.closed).toFixed(2)+'%' : '—',skipped:b.skipped,pending:b.pending,
    batches:b.batches,due:money(b.due),paid:money(b.paid),recovery:money(b.recovery),details:[...b.details.values()],
  })).sort((a,b)=>b.period.localeCompare(a.period) || a.id.localeCompare(b.id))
}
