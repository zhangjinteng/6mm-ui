import type { Host } from '../copy-applications/preview'
import type { QueryBarValue } from '../query-bar'

// Fictional records are local to this preview. Empty monetary fields mean the amount is not known yet.
export interface OperationRow extends Record<string, string> {
  id: string; uid: string; leaderId: string; leaderUid: string; nickname: string
  ownerId: string; ownerName: string; ownerType: string; business: string; product: string
  time: string; status: string
}
export const operationPages = {
  'copy-lead-orders': 'leadOrders', 'copy-follow-orders': 'followOrders',
  'copy-executions': 'executions', 'copy-settlements': 'settlements',
  'copy-exit-losses': 'losses', 'copy-share-ledger': 'ledger',
} as const
export type OperationPage = keyof typeof operationPages
export type OperationBook = Record<typeof operationPages[OperationPage], OperationRow[]>
const names = ['北辰','海盐','林舟','青禾','南星','小满','阿远','山月','云帆','冬青','临川','秋池']
const scopes = [['WL1001','白标','AlphaEx'],['MER6001','商户','Alpha Embed'],['WL1002','白标','NovaTrade']]
const games = ['涨跌预测','自选预测','预测网格']
const money = (n: number) => n.toFixed(2)
const stamp = (day: number, hour='09:30:00') => `2026-11-${day} ${hour}`
function context(i: number, b: number): OperationRow {
  const [ownerId, ownerType, ownerName] = scopes[i % scopes.length]
  const leaderUid = String(93611001 + i)
  const business = b ? '预测' : '合约'
  return { id:'', time:'', status:'', ownerId, ownerType, ownerName, leaderUid,
    uid:leaderUid, leaderId:`LDR${1001+i}`, nickname:names[i], business, product:business,
    account:`LEAD${7001+i*2+b}`, symbol:b ? 'BTC/USDT' : 'ETH/USDT' }
}
function follower(c: OperationRow, n: number): OperationRow {
  return {...c, uid:String(93621001+n), relation:`REL${2001+n}`, account:`COPY${8001+n}`}
}
function order(c: OperationRow, id: string, day: number, j: number, pnl: number|null, isLead=false, stakeOverride?:number): OperationRow {
  const contract = c.business === '合约'
  const product = contract ? '合约' : games[j % games.length]
  const amount = stakeOverride ?? (!contract && pnl !== null && pnl < 0 ? -pnl : isLead ? 100 : 50)
  const status = pnl === null ? (contract ? '持仓中' : '待开奖') : contract ? '已平仓' : pnl > 0 ? '已中奖' : '未中奖'
  const hour = pnl===null?'18':'10'
  const time = stamp(day,`${hour}:${String(10+j).padStart(2,'0')}:${isLead?'00':'01'}`)
  const end = pnl === null ? '' : stamp(day,`11:${String(10+j).padStart(2,'0')}:00`)
  return {...c, product, id, time, end, status, phase:end?'已结束':'进行中', amount:money(amount),
    plan:money(amount), volume:money(amount * (contract ? 5 : 1)), fee:contract ? '0.15' : '0.00',
    pnl:pnl === null ? '' : money(pnl), floating:!end && contract ? '3.50' : '',
    direction:contract ? '做多' : product === '预测网格' ? '目标格子' : '看涨',
    position:contract ? `POS-${id}` : '', fill:contract ? `FILL-${id}` : '', leverage:contract ? '5×' : '',
    quantity:contract ? money(amount*5/2500) : '', price:contract ? '2500.00' : '',
    round:product==='涨跌预测'?`BTC-${day}-10${10+j}`:'', period:product==='自选预测'?'60s':'',
    estimatedOdds:product==='涨跌预测'?'1.80':'',
    grid:product==='预测网格'?'BTC 92,000–92,100 · 10:00–12:00':'', odds:contract || (product==='涨跌预测' && pnl===null)?'':pnl!==null&&pnl>0?money(1+pnl/amount):'1.80',
    contractVersion:'V3', role:isLead?'带单':'跟单'}
}
function buildAccount(book: OperationBook, i: number, b: number) {
  const lead = context(i,b)
  const group = `${String(i+1).padStart(2,'0')}${b}`
  const count = b ? 3 : 1
  const kind = Math.floor(i / scopes.length) % 4
  const settledGain = kind === 3 ? 10 : 40
  const subs = [follower(lead,i*4+b*2),follower(lead,i*4+b*2+1)]
  function addSource(slot: number, day: number, pnl: number|null, legs: { f:number; result:string; pnl?:number|null }[]) {
    const key = `${group}-${String(slot+10)}`
    const src = order(lead,`LO-${key}`,day,slot,pnl,true)
    const linked: OperationRow[] = []
    for (const {f,result,pnl:followPnl} of legs) {
      const sub = subs[f]
      const execId = `EX-${key}-${f}`
      const exec = {...sub, id:execId, time:src.time, status:result, product:src.product, sourceOrder:src.id,
        followOrder:'', signal:`SIG-${key}`, request:`REQ-${key}-${f}`, plan:'50.00',
        reason:result==='已生成订单'?'已收到业务订单回执':result==='已跳过'?'可执行资金不足':'请求超时，等待原请求回执'}
      if(result==='已生成订单') {
        // This open trade leaves 0.50 U free at cutoff against a 2.00 U share.
        const heldAmount=slot===3 && kind===2?300+10*(i*4+b*2+f)+settledGain-20-0.50:undefined
        const actual = order(sub,`FO-${key}-${f}`,day,slot,followPnl??null,false,heldAmount)
        Object.assign(actual,{sourceOrder:src.id, execution:execId, performance:'正常执行', plannedActual:`${actual.plan} / ${actual.amount}`})
        linked.push(actual); book.followOrders.push(actual); exec.followOrder = actual.id; exec.plan = actual.plan
      }
      book.executions.push(exec)
    }
    const sum = (field:string) => money(linked.reduce((n,r)=>n+Number(r[field]||0),0))
    Object.assign(src,{counts:`${linked.length} / ${legs.length}`,unresolved:String(legs.filter(l=>l.result==='待核查').length),
      copyVolume:sum('volume'),copyFee:sum('fee'),copyPnl:linked.some(r=>r.pnl!=='')?sum('pnl'):'',
      copyFloating:linked.some(r=>r.floating!=='')?sum('floating'):''})
    book.leadOrders.push(src)
    return linked
  }
  // Both subscriptions have their own UID, project wallet and settlement history.
  const prior = addSource(6,12,-24,[{f:0,result:'已生成订单',pnl:-20}])[0]
  const basis: OperationRow[][] = [[],[]]
  for(let j=0;j<count;j++) {
    const gain = b ? (settledGain===10?[4,3,3]:[30,6,4])[j] : settledGain
    // Positive/negative figures are booked net results after fees.
    // These subscriptions select different signals. A copied prediction has the
    // same round, direction, outcome and final odds as its source order.
    const [winning] = addSource(j,20,b ? gain*2 : 24+j,[{f:0,result:'已生成订单',pnl:gain}])
    const [losing] = addSource(j+9,20,b ? -10 : -30,[{f:1,result:'已生成订单',pnl:b ? -5 : -15}])
    basis[0].push(winning)
    basis[1].push(losing)
  }
  addSource(3,20,null,[{f:0,result:'已生成订单',pnl:null}])
  addSource(4,20,null,[{f:0,result:'待核查'}])
  addSource(5,29,null,[{f:0,result:'已跳过'}])

  // Project-equity entries use the booked net result, including trading fees exactly once.
  const balances = new Map<string,number>()
  function post(c:OperationRow,id:string,time:string,entry:string,amount:number,extra:Record<string,string>={}) {
    const before=balances.get(c.account)??0, after=before+amount
    balances.set(c.account,after)
    book.ledger.push({...c,id,time,entry,status:'已入账',amount:money(amount),before:money(before),after:money(after),settlement:'',transfer:`TX-${id}`,...extra})
  }
  for(const c of [lead,...subs]) post(c,`FL-${c.account}-IN`,stamp(10),'项目资金转入',c===lead?1000:300+10*(Number(c.relation.slice(3))-2001))
  const tradingRows=[...book.leadOrders,...book.followOrders].filter(r=>r.leaderId===lead.leaderId && r.business===lead.business && r.end)
  for(const r of tradingRows.sort((a,b)=>a.end.localeCompare(b.end))) {
    post(r,`FL-${r.id}`,r.end,'交易净盈亏入账',Number(r.pnl),{order:r.id})
  }
  function batch(f:number,suffix:string,day:number,orders:OperationRow[],opening:number,trigger:string) {
    const sub = subs[f], id = `ST-${group}-${suffix}`
    const net = orders.reduce((sum,r)=>sum+Number(r.pnl),0)
    const recovery = Math.min(opening,Math.max(net,0)), billable = Math.max(net-opening,0)
    const remaining = Math.max(opening-net,0), due = billable*0.1
    const status = !due?'无需分润':kind===1?'已预留待发放':kind===2?'预留不足':'已到账'
    const paid = status==='已到账', time=stamp(day,'00:00:00')
    const row = {...sub,id,time,status,trigger,periodStart:stamp(day-1,'00:00:00'), net:money(net), recovery:money(recovery),
      opening:money(opening),remaining:money(remaining),billable:money(billable),rate:'10%',due:money(due),
      reserved:money(paid||status==='已预留待发放'?due:0),actual:money(paid?due:0),rateBasis:trigger==='退出最终核算'?'退出核算时锁定':'北京时间零点比例',
      reason:status==='预留不足'?'项目闲置资金不足，暂停新增，旧交易继续收尾':status==='已预留待发放'?'已确认分润并足额预留，等待发放':'',
      basis:orders.map(r=>r.id).join(' · ')}
    orders.forEach(o=>o.settlement=id)
    book.settlements.push(row)
    if(paid) {
      const tx = `TX-${group}-${suffix}`, transferTime=stamp(day,'00:02:00')
      post(sub,`FL-${group}-${suffix}-D`,transferTime,'用户分润扣款',-due,{settlement:id,transfer:tx})
      const income = {...sub,uid:lead.leaderUid, account:`SHARE-${lead.leaderId}`}
      // The same leader income wallet receives shares across both business accounts.
      const previous=book.ledger.filter(r=>r.account===income.account).at(-1)
      if(previous) balances.set(income.account,Number(previous.after))
      post(income,`FL-${group}-${suffix}-C`,transferTime,'带单员分润入账',due,{settlement:id,transfer:tx})
    }
    return row
  }
  const closed = i%2===0
  const first = batch(0,'A',13,[prior],0,'每日核算')
  const daily = batch(0,'B',21,basis[0],20,'每日核算')
  const final = batch(1,'C',21,basis[1],0,'每日核算')
  const exit = closed ? batch(1,'D',26,[],15,'退出最终核算') : undefined
  if(exit) Object.assign(exit,{time:stamp(26,'10:04:00'),periodStart:stamp(26,'00:00:00')})
  if(exit) post(subs[1],`FL-${group}-OUT`,stamp(26,'10:05:00'),'退出返款',-(balances.get(subs[1].account)??0),{settlement:exit.id})
  const loss=(f:number,day:number,added:number,recovered:number,ended:number,remaining:number,events:string[])=>{
    book.losses.push({...subs[f],id:`LS-${group}-${f}`,time:stamp(day,'00:00:00'),status:ended?'已终止结转':remaining?'待抵扣':'已抵扣',
      phase:ended?'已退出':'跟随中',added:money(added),recovered:money(recovered),terminated:money(ended),remaining:money(remaining),
      events:events.join(','),settlement:f?(exit??final).id:daily.id})
  }
  loss(0,21,20,Number(daily.recovery),0,Number(daily.remaining),[first.id,daily.id])
  loss(1,closed?26:21,15,0,closed?15:0,closed?0:15,exit?[final.id,exit.id]:[final.id])
}
export function createOperations(host:Host): OperationBook {
  const book:OperationBook = {leadOrders:[],followOrders:[],executions:[],settlements:[],losses:[],ledger:[]}
  for(let i=0;i<names.length;i++) {
    if(host!=='platform' && scopes[i%3][0] !== (host==='white-label'?'WL1001':'MER6001')) continue
    buildAccount(book,i,0); buildAccount(book,i,1)
  }
  Object.values(book).forEach(rows=>rows.sort((a:OperationRow,b:OperationRow)=>b.time.localeCompare(a.time)||a.id.localeCompare(b.id)))
  return book
}
export function selectOperationRows(rows:OperationRow[],filters:QueryBarValue) {
  const contains=(s:string|undefined,v:string)=>String(s??'').toLowerCase().includes(v)
  return rows.filter(row=>Object.entries(filters).every(([k,v])=>{
    if(v===undefined||v===null||v==='') return true
    const text=String(v).trim().toLowerCase()
    if(k==='keyword') return ['id','uid','leaderUid','nickname','leaderId','relation','account','sourceOrder','followOrder','execution','settlement','transfer','symbol','basis'].some(key=>contains(row[key],text))
    if(k==='leader') return ['nickname','leaderId','leaderUid'].some(key=>contains(row[key],text))
    if(k==='date' && Array.isArray(v)) return (!v[0]||row.time.slice(0,10)>=v[0])&&(!v[1]||row.time.slice(0,10)<=v[1])
    return k==='account'?contains(row.account,text):row[k]===v
  }))
}

export function operationAccountStats(book: OperationBook, account:string) {
  const orders = (account.startsWith('LEAD')?book.leadOrders:book.followOrders).filter(r=>r.account===account)
  const entries = book.ledger.filter(r=>r.account===account)
  const budgets = entries.filter(r=>r.entry==='项目资金转入')
  const reserved = book.settlements.filter(r=>r.account===account && r.status==='已预留待发放')
  const sum=(rows:OperationRow[],field:string)=>rows.reduce((n,r)=>n+Number(r[field]||0),0)
  return {budget:money(sum(budgets,'amount')),pnl:money(sum(orders,'pnl')),fee:money(sum(orders,'fee')),
    equity:money(sum(entries,'amount')+sum(orders,'floating')),reserve:money(sum(reserved,'reserved'))}
}
