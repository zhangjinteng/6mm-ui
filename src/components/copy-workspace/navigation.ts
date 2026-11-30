import type { Host } from '../copy-applications/preview'
import type { IconName } from '../icon'

export type Area = 'copy' | 'assets' | 'report'
export type Section = 'lead' | 'follow' | 'execution' | 'config' | 'accounts' | 'ledger' | 'reports'
export type Screen = 'applications' | 'people' | 'operations' | 'settings' | 'assets' | 'reports'
export interface CopyPage {
  id: string
  name: string
  en: string
  icon: IconName
  screen: Screen
  section: Section
  platformOnly?: boolean
}
export const sections: Record<Section, { area: Area; name: string; en: string }> = {
  lead: {area:'copy', name:'带单管理', en:'Lead trading'},
  follow: {area:'copy', name:'跟单管理', en:'Following'},
  execution: {area:'copy', name:'执行与分润', en:'Execution and sharing'},
  config: {area:'copy', name:'业务配置', en:'Settings'},
  accounts: {area:'assets', name:'子账户资产', en:'Subaccounts'},
  ledger: {area:'assets', name:'资金记录', en:'Funding records'},
  reports: {area:'report', name:'跟单报表', en:'Copy trading reports'},
}
export const areas: {id:Area; name:string; en:string; icon:IconName}[] = [
  {id:'assets', name:'资产', en:'Assets', icon:'wallet-cards'},
  {id:'copy', name:'跟单', en:'Copy trading', icon:'copy'},
  {id:'report', name:'报表', en:'Reports', icon:'file-bar-chart'},
]
export const pages: readonly CopyPage[] = [
  {id:'copy-applications', name:'申请审核', en:'Applications', icon:'clipboard-check', screen:'applications', section:'lead'},
  {id:'copy-leaders', name:'带单员管理', en:'Lead traders', icon:'users-round', screen:'people', section:'lead'},
  {id:'copy-leader-changes', name:'资格变更', en:'Qualification history', icon:'history', screen:'people', section:'lead'},
  {id:'copy-lead-orders', name:'带单订单', en:'Lead orders', icon:'list-ordered', screen:'operations', section:'lead'},
  {id:'copy-follow-accounts', name:'跟单用户', en:'Followers', icon:'wallet-cards', screen:'people', section:'follow'},
  {id:'copy-follow-orders', name:'跟单订单', en:'Copy orders', icon:'files', screen:'operations', section:'follow'},
  {id:'copy-trials', name:'模拟跟单', en:'Simulated copies', icon:'flask-conical', screen:'people', section:'follow'},
  {id:'copy-executions', name:'执行记录', en:'Executions', icon:'arrow-left-right', screen:'operations', section:'execution'},
  {id:'copy-settlements', name:'结算记录', en:'Settlements', icon:'receipt-text', screen:'operations', section:'execution'},
  {id:'copy-exit-losses', name:'待补亏损', en:'Exit losses', icon:'trending-down', screen:'operations', section:'execution'},
  {id:'copy-rules', name:'业务设置', en:'Business settings', icon:'sliders-horizontal', screen:'settings', section:'config', platformOnly:true},
  {id:'copy-application-settings', name:'申请设置', en:'Application settings', icon:'file-pen-line', screen:'settings', section:'config'},
  {id:'copy-grade-settings', name:'带单员等级', en:'Leader grades', icon:'medal', screen:'settings', section:'config'},
  {id:'copy-display', name:'带单标签', en:'Leader tags', icon:'tags', screen:'settings', section:'config', platformOnly:true},
  {id:'copy-products', name:'币种配置', en:'Trading symbols', icon:'coins', screen:'settings', section:'config'},
  {id:'copy-frontend-settings', name:'前端演示', en:'Player preview', icon:'monitor', screen:'settings', section:'config', platformOnly:true},
  {id:'asset-lead-subaccounts', name:'带单子账户', en:'Lead subaccounts', icon:'wallet', screen:'assets', section:'accounts'},
  {id:'asset-follow-subaccounts', name:'跟单子账户', en:'Copy subaccounts', icon:'wallet-cards', screen:'assets', section:'accounts'},
  {id:'asset-copy-ledger', name:'子账户资金流水', en:'Subaccount ledger', icon:'book-open-text', screen:'operations', section:'ledger'},
  {id:'copy-trade-report', name:'跟单交易', en:'Copy trading', icon:'chart-candlestick', screen:'reports', section:'reports'},
  {id:'copy-leader-report', name:'带单员统计', en:'Lead trader statistics', icon:'users', screen:'reports', section:'reports'},
  {id:'copy-user-report', name:'跟单用户统计', en:'Follower statistics', icon:'user-round', screen:'reports', section:'reports'},
  {id:'copy-share-report', name:'分润统计', en:'Profit sharing', icon:'badge-dollar-sign', screen:'reports', section:'reports'},
]
export function findPage(host: Host, id: string) {
  const canonical = id === 'copy-share-ledger' ? 'asset-copy-ledger' : id
  return pages.find(page => page.id === canonical && (host === 'platform' || !page.platformOnly))
}
