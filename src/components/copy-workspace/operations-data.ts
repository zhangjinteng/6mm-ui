import type { QueryBarValue } from '../query-bar'

// Empty monetary fields indicate that the amount is not known yet.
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
export function selectOperationRows(rows:OperationRow[],filters:QueryBarValue) {
  const contains=(s:string|undefined,v:string)=>String(s??'').toLowerCase().includes(v)
  return rows.filter(row=>Object.entries(filters).every(([k,v])=>{
    if(v===undefined||v===null||v==='') return true
    const text=String(v).trim().toLowerCase()
    if(k==='keyword') return ['id','uid','leaderUid','nickname','leaderId','relation','account','sourceOrder','followOrder','execution','settlement','transfer','symbol','basis','executionUid','relatedId'].some(key=>contains(row[key],text))
    if(k==='leader') return ['nickname','leaderId','leaderUid'].some(key=>contains(row[key],text))
    if(k==='date' && Array.isArray(v)) return (!v[0]||row.time.slice(0,10)>=v[0])&&(!v[1]||row.time.slice(0,10)<=v[1])
    return k==='account'?contains(row.account,text):row[k]===v
  }))
}
