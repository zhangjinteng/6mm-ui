import type { ProTableColumn } from '../pro-table'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import type { Follow } from './people-model'
import type { TableRow } from '../table'

export type PeoplePage = 'copy-leaders' | 'copy-leader-changes' | 'copy-follow-accounts' | 'copy-trials'
export const peopleTitles = {
  'copy-leaders': '带单员管理', 'copy-leader-changes': '资格变更', 'copy-follow-accounts': '跟单用户', 'copy-trials': '模拟跟单',
}
type Column = [key: string, title: string, width?: number]
const lists: Record<PeoplePage, Column[]> = {
  'copy-leaders': [
    ['id','带单员ID',128],['uid','UID',115],['nickname','带单昵称'],['grade','业务等级'],
    ['service','带单状态'],['subscribed','订阅人数'],['executing','执行人数'],['roi','近30天收益率',125],['periodPnl','带单员盈亏(U)',140],['followPnl','跟单者收益(U)',140],
    ['winRate','胜率'],['drawdown','近30天最大回撤',140],['winsLosses','盈利／亏损'],['seat','跟随人数／上限',140],['managed','管理资金规模(U)',150],['equity','总资产(U)',132],['shareRate','当前分润比例',126],
    ['applied','申请时间',162],['lastOrder','最近带单时间',165],
  ],
  'copy-leader-changes': [
    ['id','记录编号',138],['uid','UID',116],['nickname','带单昵称'],['business','业务'],['action','变更类型',128],['before','变更前'],
    ['after','变更后'],['reason','变更原因',180],['operator','操作人'],['time','变更时间',165],
  ],
  'copy-follow-accounts': [
    ['uid','UID',120],['follower','用户名称'],['status','跟单情况'],['subscriptions','当前／累计'],
    ['roi','收益率'],['net','跟单净盈亏(U)',140],['equityChange','权益变化(U)',136],['invested','期间投入(U)',136],
    ['paid','期间已支付分润(U)',166],['remaining','剩余待补(U)',140],['first','首次跟单时间',168],['last','最近跟单时间',168],
  ],
  'copy-trials': [
    ['id','模拟编号',125],['uid','UID',116],['nickname','带单员'],['product','业务／玩法'],['budget','初始资金(U)',126],
    ['equity','模拟权益(U)',126],['roi','收益率'],['pnl','模拟盈亏(U)',125],['counts','成功／跳过／失败',153],
    ['status','状态'],['started','开始时间',168],['ended','结束时间',168],
  ],
}
export function peopleColumns(page: PeoplePage, platform: boolean, t: (value: unknown) => string, days = 30): ProTableColumn[] {
  const columns = lists[page].filter(([key]) => !platform || key !== 'follower')
  if (platform) {
    columns.splice(page === 'copy-follow-accounts' ? 1 : 2,0,['ownerType','归属类型'],['ownerName','归属名称',140])
    columns.push(['actions','操作',56])
  }
  return columns.map(([key,title,width]) => ({key, title:t(title.replace('30天',days+'天')), width:width ?? 108,
    align:key === 'actions'?'center':undefined,sortable:key !== 'actions',fixed:key === 'actions' ? 'right' : undefined, formatter:value=>t(value) || '—'}))
}

type Translate = (value: unknown) => string
export function choice(key:string, label:string, values:string[], t:Translate, segmented=false): QueryBarField {
  const options = [{value:'',label:t('全部')},...values.map(value=>({value,label:t(value)}))]
  return segmented ? {key,label:t(label),type:'segmented',defaultValue:'',options,width:144}
    : {key,label:t(label),type:'select',placeholder:t('全部')+t(label),clearable:true,options:options.slice(1),width:134}
}
export function ownerFields(owners:string[],t:Translate): QueryBarField[] {
  return [choice('ownerType','归属类型',['商户','白标'],t,true),
    {key:'ownerName',type:'select',label:t('归属名称'),placeholder:t('搜索或选择归属名称'),width:156,filterable:true,
      options:owners.map(value=>({value,label:value}))}]
}
export function peopleFields(page:PeoplePage,platform:boolean,t:Translate,rows:TableRow[]): QueryBarField[] {
  const values = (key:string) => [...new Set(rows.map(row=>String(row[key] ?? '')).filter(Boolean))]
  const uid:QueryBarField={key:'uid',type:'keyword',label:'UID',placeholder:'UID',width:106}
  const owner = platform ? ownerFields(values('ownerName'),t) : []
  const scope=choice('scope','业务',['合约','预测'],t,true)
  const period:QueryBarField={key:'period',type:'select',label:t('统计周期'),defaultValue:30,clearable:false,width:82,
    options:[7,30,90,180].map(value=>({value,label:value+' '+t('天')}))}
  const keyword=(label:string):QueryBarField=>({key:'keyword',type:'keyword',label:t(label),placeholder:t(label),width:202})
  switch(page) {
    case 'copy-leaders': return [
      {...scope,type:'segmented',defaultValue:'合约',width:101,options:['合约','预测'].map(value=>({value,label:t(value)}))},
      period,choice('grade','业务等级',values('grade'),t),uid,...owner,keyword('带单员ID / UID / 带单昵称'),
      choice('service','带单状态',['带单中','已暂停'],t),{key:'date',label:t('最近带单时间'),type:'date-range'}]
    case 'copy-leader-changes': return [scope,keyword('记录编号 / UID / 带单员'),uid,...owner,
      choice('action','变更类型',values('action'),t),choice('method','处理方式',['自动','人工'],t,platform),
      choice('operator','操作人',values('operator'),t),{key:'date',label:t('变更时间'),type:'date-range'}]
    case 'copy-follow-accounts': return [scope,period,uid,...owner,choice('status','用户跟单情况',['跟单中','待恢复','退出处理中','已全部结束'],t)]
    case 'copy-trials': return [scope,choice('range','记录范围',['进行中','历史'],t,platform),keyword('模拟编号 / 带单员'),uid,...owner,
      choice('status','状态',['模拟中','已暂停','结束中','已结束'],t,platform)]
  }
}

export function groupFollowers(relations:Follow[]) {
  const groups=new Map<string,Follow[]>()
  for(const row of relations) {
    const key=row.ownerId+':'+row.uid
    const group=groups.get(key)
    if(group) group.push(row)
    else groups.set(key,[row])
  }
  return Array.from(groups.values(),records=>{
    const row=records[0], active=records.filter(r=>!['已退出','已取消','已结束'].includes(r.status))
    const statuses=active.map(r=>r.status)
    const status=statuses.includes('跟单中')?'跟单中':statuses.some(s=>['已暂停','待恢复'].includes(s))?'待恢复':active.length?'退出处理中':'已全部结束'
    const count=(items:Follow[])=>new Set(items.map(r=>r.leaderId)).size
    const starts=records.map(r=>r.started).filter(Boolean).sort()
    return {...row,status,active:count(active),cumulative:count(records),first:starts[0],last:starts.at(-1),records}
  })
}
export function matchPeople(row: TableRow, filters: QueryBarValue) {
  return Object.entries(filters).every(([key,v])=>{
    if (!v) return true
    if (key === 'scope') return row.business === v
    if (key === 'range') return (row.status === '已结束' ? '历史' : '进行中') === v
    if (key === 'keyword') {
      const term = String(v).trim().toLowerCase()
      return ['id','uid','executionUid','account','leaderId','nickname','follower'].some(field=>String(row[field] ?? '').toLowerCase().includes(term))
    }
    if (key === 'date' && Array.isArray(v)) {
      const stamp = String(row.lastOrder || row.time || row.started || '').slice(0,10)
      return (!v[0] || stamp >= v[0]) && (!v[1] || stamp <= v[1])
    }
    return row[key] === v
  })
}

export function sortPeopleRows<T extends TableRow>(rows:T[],key:string,order:'asc'|'desc'|null,locale:string) {
  if(!key || !order) return rows
  const collator=new Intl.Collator(locale,{numeric:true,sensitivity:'base'})
  const number=(v:string)=>/^-?[\d,]+(?:\.\d+)?%?$/.test(v) ? Number(v.replace(/[,%]/g,'')) : NaN
  return [...rows].sort((a,b)=>{
    const left=String(a[key] ?? ''),right=String(b[key] ?? '')
    if(!left || !right) return Number(!left)-Number(!right)
    const difference=number(left)-number(right)
    return (order==='asc'?1:-1)*(Number.isFinite(difference)?difference:collator.compare(left,right))
  })
}
