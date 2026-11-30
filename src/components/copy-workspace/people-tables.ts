import type { ProTableColumn } from '../pro-table'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import { grades } from './settings-model'
import type { TableRow } from '../table'

export type PeoplePage = 'copy-leaders' | 'copy-leader-changes' | 'copy-follow-accounts' | 'copy-trials'
export const peopleTitles = {
  'copy-leaders': '带单员管理', 'copy-leader-changes': '资格变更', 'copy-follow-accounts': '跟单用户', 'copy-trials': '模拟跟单',
}
type Column = [key: string, title: string, width?: number]
const lists: Record<PeoplePage, Column[]> = {
  'copy-leaders': [
    ['id','带单员ID',128],['uid','UID',115],['nickname','带单昵称'],['grade','业务等级'],['qualification','资格状态'],
    ['service','带单状态'],['assessment','评定方式'],['roi','近30天收益率',125],['periodPnl','带单员盈亏(U)',140],['followPnl','跟单者收益(U)',140],
    ['winRate','胜率'],['drawdown','最大回撤'],['winsLosses','盈利／亏损'],['seat','占用名额／上限',140],['executing','执行人数'],['managed','管理资金规模(U)',150],['equity','账户权益(U)',132],['shareRate','当前分润比例',126],
    ['applied','申请时间',162],['lastOrder','最近带单时间',165],
  ],
  'copy-leader-changes': [
    ['id','变更编号',125],['uid','UID',116],['nickname','带单昵称'],['business','业务'],['action','变更类型',128],['before','变更前'],
    ['after','变更后'],['operator','处理人'],['reason','变更原因',180],['time','变更时间',165],
  ],
  'copy-follow-accounts': [
    ['uid','UID',116],['follower','用户名称'],['id','订阅编号',125],['nickname','跟随带单员'],['business','业务'],
    ['status','跟单状态'],['account','跟单账户',126],['budget','初始投入(U)',126],['equity','账户权益(U)',132],
    ['pnl','跟单净收益(U)',136],['started','开始时间',168],['ended','退出时间',168],
  ],
  'copy-trials': [
    ['id','模拟编号',125],['uid','UID',116],['nickname','跟随带单员'],['product','业务／玩法'],['budget','初始资金(U)',126],
    ['equity','模拟权益(U)',126],['roi','收益率'],['pnl','模拟盈亏(U)',125],['counts','成功／跳过／失败',153],
    ['status','模拟状态'],['started','开始时间',168],['ended','结束时间',168],
  ],
}
export function peopleColumns(page: PeoplePage, platform: boolean, t: (value: unknown) => string, days = 30): ProTableColumn[] {
  const columns = [...lists[page]]
  if (platform) columns.splice(2,0,['ownerType','归属类型'],['ownerName','归属名称',140])
  return columns.map(([key,title,width]) => ({ key, title: key==='roi' && page==='copy-leaders' ? t('近'+days+'天收益率') : t(title), width: width ?? 108,
    formatter: value => t(value) || '—' }))
}
function options(key: string, label: string, values: string[], t: (value: unknown) => string): QueryBarField {
  return { key, label:t(label), type:'select', clearable:true, options:values.map(value=>({value,label:t(value)})) }
}
export function peopleFields(page: PeoplePage, platform: boolean, t: (value: unknown) => string): QueryBarField[] {
  const fields: QueryBarField[] = [{key:'keyword',label:t('搜索'),type:'keyword',placeholder:t('编号 / UID / 昵称'),width:215}]
  if (page !== 'copy-leaders') fields.push(options('business','业务',['合约','预测'],t))
  switch(page) {
    case 'copy-leaders':
      fields.push(options('qualification','资格状态',['正常','已取消'],t),options('service','带单状态',['带单中','已暂停'],t),
        options('grade','业务等级',grades,t))
      break
    case 'copy-leader-changes':
      fields.push(options('action','变更类型',['获得资格','取消资格','恢复资格','解除申请限制','调整等级','锁定等级','解除锁定'],t),
        options('method','处理方式',['人工','自动'],t))
      break
    case 'copy-follow-accounts':
      fields.push(options('status','跟单状态',['跟单中','已暂停','已退出'],t))
      break
    case 'copy-trials':
      fields.push(options('status','模拟状态',['模拟中','已结束'],t),
        options('product','业务／玩法',['合约','涨跌预测','自选预测','预测网格'],t))
      break
  }
  fields.push({key:'date',label:t(page === 'copy-leaders' ? '最近带单时间' : page === 'copy-leader-changes' ? '变更时间' : '开始时间'),type:'date-range'})
  if (platform) fields.push(options('ownerType','归属类型',['白标','商户'],t),options('ownerName','归属名称',['AlphaEx','Alpha Embed','NovaTrade'],t))
  return fields
}
export function matchPeople(row: TableRow, filters: QueryBarValue) {
  return Object.entries(filters).every(([key,v])=>{
    if (!v) return true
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
