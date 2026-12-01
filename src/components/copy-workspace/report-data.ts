import type { OperationBook, OperationRow } from './operations-data'
import type { Follow } from './people-model'
import type { QueryBarValue } from '../query-bar'

type Metric = 'orders'|'traded'|'closed'|'tasks'|'skipped'|'pending'|'dueBatches'|'paidBatches'|'exceptionBatches'|'joined'|'cancelled'|'transfer'|'leaderPnl'|'settled'
type Detail = { id:string; page:string; time:string; uid:string; product:string; status:string; metrics:Metric[] }
type Context = Pick<OperationRow,'id'|'uid'|'nickname'|'leaderId'|'ownerType'|'ownerName'|'ownerId'|'business'>
type EventContext = Context & { product?:string; status?:string }
type Event = { row:Context; leaderUid:string; detail:Detail; amounts:Partial<Record<'net'|'fee'|'funding'|'volume'|'stake'|'due'|'recovery'|'paid'|'leaderPnl'|'invested'|'returned',string>> }
const cents = (value:string|undefined) => Math.round(Number(value || 0) * 100)
const money = (value:number) => (value / 100).toFixed(2)

export function reportRows(book:OperationBook, page:string, filters:QueryBarValue, relations:Follow[] = []) {
  const share=page==='copy-share-report', leader=page==='copy-leader-report', user=page==='copy-user-report'
  const dates=Array.isArray(filters.dates)?filters.dates:[]
  const search=String(filters.keyword||'').trim().toLowerCase()
  const buckets=new Map<string,{period:string;events:Event[]}>()
  function record(row:EventContext,time:string,target:string,metrics:Metric[],amounts:Event['amounts']={},leaderUid=''){
    const day=time?.slice(0,10)
    if(!day || (dates[0]&&day<dates[0]) || (dates[1]&&day>dates[1]))return
    if(filters.business&&row.business!==filters.business)return
    if(filters.owner&&row.ownerId!==filters.owner || filters.ownerType&&row.ownerType!==filters.ownerType)return
    if(search&&(user?row.uid!==search:![row.leaderId,leaderUid,row.nickname].some(v=>String(v??'').toLowerCase().includes(search))))return
    const period=filters.interval==='month'?day.slice(0,7):day
    const key=JSON.stringify([period,row.business,leader||user||filters.groupOwner==='yes'?row.ownerId:'',leader?row.leaderId:user?row.uid:''])
    const group=buckets.get(key)??{period,events:[]}
    group.events.push({row,leaderUid,amounts,detail:{id:row.id,page:target,time,uid:row.uid,product:row.product||row.business,status:row.status||'',metrics}})
    buckets.set(key,group)
  }

  if(!share){
    for(const row of book.followOrders){
      const filled=row.business==='合约'?Number(row.quantity??row.volume)>0:Number(row.amount)>0&&!/退款|作废|取消|撤销|失败|拒绝/.test(row.status)
      record(row,row.time,'copy-follow-orders',filled?['orders','traded']:['orders'],filled?(row.business==='合约'?{volume:row.volume}:{stake:row.amount}):{},row.leaderUid)
      if(filled&&row.end)record(row,row.end,'copy-follow-orders',['closed'],{net:row.pnl,fee:row.fee,funding:row.fundingNet},row.leaderUid)
    }
    if(leader){
      for(const row of book.leadOrders)if(row.end)record(row,row.end,'copy-lead-orders',['leaderPnl'],{leaderPnl:row.pnl},row.leaderUid)
    }
    if(!leader&&!user){
      for(const row of book.executions){
        const metrics:Metric[]=['tasks']
        if(row.status==='已跳过')metrics.push('skipped')
        if(/待核查|核查中|失败|异常/.test(row.status))metrics.push('pending')
        record(row,row.time,'copy-executions',metrics,{},row.leaderUid)
      }
    }else{
      const leaderUids=new Map([...book.leadOrders,...book.followOrders].map(row=>[row.ownerId+':'+row.leaderId,row.leaderUid]))
      for(const row of relations){
        const uid=leaderUids.get(row.ownerId+':'+row.leaderId)
        record(row,row.started,'copy-follow-accounts',['joined'],{},uid)
        if(row.ended)record(row,row.ended,'copy-follow-accounts',['cancelled'],{},uid)
      }
    }
  }
  if(share||leader||user){
    const settlements=new Map(book.settlements.map(row=>[row.ownerId+':'+row.id,row]))
    if(share)for(const row of book.settlements){
      const metrics:Metric[]=['settled']
      if(Number(row.due)>0)metrics.push('dueBatches')
      if(row.status==='结算异常')metrics.push('exceptionBatches')
      record(row,row.time,'copy-settlements',metrics,{due:row.due,recovery:row.recovery},row.leaderUid)
    }
    const followerAccounts=new Set([...book.followOrders.map(row=>row.account),...relations.map(row=>row.account)])
    for(const row of book.ledger){
      if(row.entry==='带单员分润入账'){
        const batch=settlements.get(row.ownerId+':'+row.settlement)
        if(batch)record(batch,row.time,'copy-settlements',['paidBatches'],{paid:row.amount},row.leaderUid)
      }else if(user&&followerAccounts.has(row.account)){
        if(row.entry==='项目资金转入')record(row,row.time,'asset-copy-ledger',['transfer'],{invested:row.amount},row.leaderUid)
        if(row.entry==='退出返款')record(row,row.time,'asset-copy-ledger',['transfer'],{returned:String(Math.abs(Number(row.amount)))},row.leaderUid)
      }
    }
  }

  const today=new Date(Date.now()+8*60*60*1000).toISOString().slice(0,10)
  return Array.from(buckets,([id,{period,events}])=>{
    const {row}=events[0]
    const count=(metric:Metric)=>events.filter(e=>e.detail.metrics.includes(metric)).length
    const unique=(metric:Metric,key:'uid'|'leaderId')=>new Set(events.filter(e=>e.detail.metrics.includes(metric)).map(e=>e.row.ownerId+':'+e.row[key])).size
    const sum=(key:keyof Event['amounts'])=>money(events.reduce((total,e)=>total+cents(e.amounts[key]),0))
    const wins=events.filter(e=>e.detail.metrics.includes('closed')&&Number(e.amounts.net)>0).length
    const closed=count('closed')
    return {
      id,period,uid:row.uid,leaderId:row.leaderId,leaderUid:events.find(e=>e.leaderUid)?.leaderUid||'',nickname:row.nickname,
      ownerId:row.ownerId,owner:row.ownerName,ownerType:row.ownerType,business:row.business,
      traders:unique('traded','uid'),leaders:unique('traded','leaderId'),orders:count('orders'),traded:count('traded'),closed,
      volume:sum('volume'),stake:sum('stake'),net:sum('net'),fee:sum('fee'),funding:sum('funding'),leaderPnl:sum('leaderPnl'),
      winRate:closed?(100*wins/closed).toFixed(2)+'%':'—',joined:count('joined'),cancelled:count('cancelled'),invested:sum('invested'),returned:sum('returned'),
      tasks:count('tasks'),skipped:count('skipped'),pending:count('pending'),batches:count('settled'),dueBatches:count('dueBatches'),
      dueUsers:unique('dueBatches','uid'),due:sum('due'),paid:sum('paid'),recovery:sum('recovery'),paidBatches:count('paidBatches'),
      shareUsers:unique('paidBatches','uid'),exceptionBatches:count('exceptionBatches'),users:new Set(events.map(e=>e.row.ownerId+':'+e.row.uid)).size,
      statStatus:today.startsWith(period)?'统计中':'已汇总',details:events.map(e=>e.detail),
    }
  }).sort((a,b)=>b.period.localeCompare(a.period)||a.business.localeCompare(b.business)||a.id.localeCompare(b.id))
}
