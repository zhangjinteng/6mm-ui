import type { QueryBarValue } from '../query-bar'

export type Host = 'platform' | 'white-label' | 'merchant'
export const statuses = ['待人工审核', '检查中', '已通过', '未通过'] as const
type Status = typeof statuses[number]
export type Decision = Extract<Status, '已通过' | '未通过'>

export type Application = {
  ownerId:string; ownerType:string; ownerName:string; id:string; uid:string; nickname:string
  business:string; attempt:number; accountActive:boolean; ruleVersion:number; status:Status
  registeredDays:number; trades:number; check:string; method:string; submitted:string; processed:string
  operator:string; reason:string; note:string; historical:boolean
  checks?: {item:string; requirement:string; actual:string; result:string}[]
  authorized?:boolean
}
export function filterApplications(rows: Application[], filters: QueryBarValue) {
  const keyword = String(filters.keyword || '').trim().toLowerCase()
  const uid = String(filters.uid || '').trim()
  return rows.filter(row => (!keyword || [row.id, row.uid, row.nickname].some(s => s.toLowerCase().includes(keyword)))
    && (!uid || row.uid === uid)
    && (!filters.business || row.business === filters.business)
    && (!filters.status || row.status === filters.status)
    && (!filters.method || row.method === filters.method)
    && (!filters.check || row.check === filters.check)
    && (!filters.ownerType || row.ownerType === filters.ownerType)
    && (!filters.ownerName || row.ownerName === filters.ownerName))
}
