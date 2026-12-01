import type { Host } from '../copy-applications/preview'
export type { Host }
export type Business = '合约' | '预测'
export type PeopleAction = '取消资格' | '恢复资格' | '解除申请限制' | '调整等级' | '锁定等级' | '解除锁定' | '暂停带单' | '开启带单'
type Owner = {ownerId:string; ownerType:string; ownerName:string}
type Restriction = { host: Host; allowReapply: boolean; reason: string; at: string }
export type Leader = Owner & {
  key: string; id: string; uid: string; executionUid: string; account: string; nickname: string
  business: Business; grade: string; locked: boolean; service: string; needsConsent: boolean
  restrictions: Restriction[]; roi: string; pnl: string; equity: string; drawdown: string
  winRate: string; applied: string; lastOrder: string; description?: string
}
export type Follow = Owner & {
  id: string; uid: string; executionUid: string; nickname: string; follower: string; leaderId: string; leaderKey: string
  account: string; business: Business; product: string; status: string; budget: string
  pnl: string; equity: string; fee: string; reserve: string; started: string; ended: string
}
export type Trial = Pick<Follow,'ownerId'|'ownerType'|'ownerName'|'uid'|'leaderKey'|'leaderId'|'nickname'|'business'|'product'|'started'> & {
  id: string; account: string; status: string; budget: string; equity: string; pnl: string; roi: string; counts: string; ended: string; endRequested?: string; seatStatus?: string; progress?: string; balance?: string; available?: string; occupied?: string
}
export type Change = Owner & {
  id: string; leaderKey: string; leaderId: string; nickname: string; uid: string; business: Business
  action: string; before: string; after: string; reason: string; operator: string; time: string; method: string
}
export type People = { leaders: Leader[]; relations: Follow[]; trials: Trial[]; changes: Change[] }
export const actor: Record<Host,string> = { platform: '总后台', merchant: '商户后台', 'white-label': '白标后台' }

export function qualification(leader: Leader) {
  return leader.restrictions.length ? '已取消' : '正常'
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
