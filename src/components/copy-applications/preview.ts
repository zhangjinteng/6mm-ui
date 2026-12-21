import type { QueryBarValue } from '../query-bar'

export type Host = 'platform' | 'white-label' | 'merchant'
export const statuses = ['待人工审核', '检查中', '已通过', '未通过', '已撤回'] as const
type Status = typeof statuses[number]
export type Decision = Extract<Status, '已通过' | '未通过'>

export type Application = {
  ownerId:string; ownerType:string; ownerName:string; id:string; uid:string; nickname:string
  business:string; attempt:number; accountActive:boolean|null; ruleVersion:number|null; status:Status
  registeredDays:number|null; trades:number|null; check:string; method:string; submitted:string; processed:string
  operator:string; reason:string; note:string; historical:boolean
  checks?: {item:string; requirement:string; actual:string; result:string}[]
  history?: {time:string; status:string; method:string; note:string}[]
  openingStatus?: 'SUCCEEDED' | 'SUBMITTING' | null; executionUserId?: string | null
  authorized?:boolean
}
export function filterApplications(rows: Application[], filters: QueryBarValue) {
  const keyword = String(filters.keyword || '').trim().toLowerCase()
  const range = Array.isArray(filters.date) ? filters.date : []
  const uid = String(filters.uid || '').trim()
  return rows.filter(row => (!keyword || [row.id, row.uid, row.nickname].some(s => s.toLowerCase().includes(keyword)))
    && (!uid || row.uid === uid)
    && (!filters.business || row.business === filters.business)
    && (!filters.status || row.status === filters.status)
    && (!filters.method || row.method === filters.method)
    && (!filters.check || applicationCheck(row) === filters.check || row.check === filters.check)
    && (!range[0] || row.submitted.slice(0,10) >= range[0]) && (!range[1] || row.submitted.slice(0,10) <= range[1])
    && (!filters.ownerType || row.ownerType === filters.ownerType)
    && (!filters.ownerName || row.ownerName === filters.ownerName))
}

export function applicationCheck(row:Application) {
  if(row.historical) return '历史未留存'
  return row.check==='通过'?'全部符合':row.check==='未通过'?'不符合':row.check
}
