<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { MmButton, MmDialog, MmDrawer, MmIcon, MmProTable, MmSegmented, MmTable, MmTag, MmTooltip } from '@work-gpt/6mm-ui'
import type { Host } from '../copy-applications/preview'
import type { QueryBarValue } from '../query-bar'
import type { TableRow, TableSortState } from '../table'
import { actor, qualification, leaderSubscriptions, type Business, type Leader, type PeopleAction } from './people-model'
import { emptyOrders, type CopyWorkspaceData } from './data'
import { choice, sortPeopleRows, groupFollowers, matchPeople, peopleColumns, peopleFields, peopleTitles, type PeoplePage } from './people-tables'
import { profileColumns } from './people-detail'
import { grades } from './settings-model'
import { operationPages, type OperationPage } from './operations-data'
import { peopleLabel } from './people-labels'

const props = defineProps<{ host:Host; data?:CopyWorkspaceData; page:string; reference?:string }>()
const emit = defineEmits<{ navigate:[page:string, reference?:string] }>()
const {locale} = useLocale()
const t = (item:unknown) => peopleLabel(item,locale.value)
const current = computed(() => props.page as PeoplePage)
const title = computed(() => t(peopleTitles[current.value]))
const platform = computed(() => props.host === 'platform')
const operations = computed(() => props.data?.orders ?? emptyOrders)
const business = ref<Business>('合约')
const days = ref(30)
const periods = [7,30,90,180]
const pageNumber = ref(1)
const pageSize = ref(20)
const draft = ref<QueryBarValue>({})
const applied = ref<QueryBarValue>({})
const tab = ref('数据统计')
const editing = ref<PeopleAction>()
const management = ref('')
const commandLeader=ref<Leader>()
const reason = ref('')
const targetGrade = ref('')
const reapply = ref(true)
const error = ref('')
const success = ref('')
const visibleLeaders = computed(() => props.data?.people?.leaders ?? [])
const relations = computed(() => props.data?.people?.relations ?? [])
const trials = computed(() => props.data?.people?.trials ?? [])
const changes = computed(() => props.data?.people?.changes ?? [])
const leader = computed(() => {
  if(change.value) return visibleLeaders.value.find(row=>row.key===change.value?.leaderKey)
  if (current.value !== 'copy-leaders' || !props.reference) return
  return visibleLeaders.value.find(row=>[row.key,row.account].includes(props.reference!))
    ?? visibleLeaders.value.find(row=>[row.id,row.uid,row.executionUid].includes(props.reference!) && row.business === business.value)
})
const change = computed(() => current.value === 'copy-leader-changes' ? changes.value.find(row=>row.id === props.reference) : undefined)
const linkedTrial=computed(()=>current.value==='copy-follow-accounts' ? trials.value.find(r=>r.id===props.reference) : undefined)
const follower = computed(() => {
  if(current.value!=='copy-follow-accounts') return
  const round=linkedTrial.value
  if(round) return relations.value.find(r=>r.ownerId===round.ownerId && r.uid===round.uid && r.leaderKey===round.leaderKey)
    ?? relations.value.find(r=>r.ownerId===round.ownerId && r.uid===round.uid) ?? round
  return relations.value.find(row=>[row.id,row.uid,row.executionUid,row.account].includes(props.reference ?? ''))
})
const trial = computed(() => current.value === 'copy-trials'
  ? trials.value.find(row=>[row.id,row.account].includes(props.reference ?? '')) : undefined)
const simTab = ref('轮次概况')
const simHistory = computed(() => trial.value ? props.data?.simulationHistory?.(trial.value) : undefined)
const detail = computed(() => leader.value || follower.value)
const drawer = computed(() => trial.value || (!leader.value ? change.value : undefined))
const followerRelations = computed(() => relations.value.filter(row=>row.uid===follower.value?.uid && row.ownerId===follower.value?.ownerId))
const userGroup = computed(() => groupFollowers(followerRelations.value)[0])
const detailScope = ref('')
const scopedRelations = computed(() => followerRelations.value.filter(r=>!detailScope.value||r.business===detailScope.value))
const followerStats = computed(() => props.data?.followerStats?.(scopedRelations.value,days.value) ?? {})
const leaderFollowers = computed(() => relations.value.filter(row=>row.leaderKey === leader.value?.key))
const userTrials = computed(() => trials.value.filter(row=>row.uid === follower.value?.uid && row.ownerId===follower.value?.ownerId))
function termsFor(row: Leader) {
  return props.data?.leaderTerms?.(row) ?? {cap:'—', shareRate:'—'}
}
function statsFor(row: Leader) {
  return props.data?.leaderStats?.(row, days.value) ?? {roi:'—', periodPnl:'—', followPnl:'—', winRate:'—', drawdown:'—', winsLosses:'—'}
}
const profileTitle = computed(() => leader.value?.nickname || (follower.value ? 'UID '+follower.value.uid : ''))
const help=computed(():Record<string,string>=>{
  if(current.value==='copy-leaders') return {
    periodPnl:'已结束交易净盈亏加当前浮动盈亏，计入手续费及资金费。',followPnl:'真实跟单用户净盈亏加当前浮动盈亏，尚未扣除分润。',
    winRate:'盈利笔数占已结束订单数的比例，持平订单计入总数。',drawdown:'所选周期内按每日净值统计的最大回撤。',
    winsLosses:'已结束订单的盈利笔数／亏损笔数，持平订单不计入。',seat:'当前执行跟随的去重用户人数／当前业务允许的最大人数。',
    managed:'带单员账户权益与当前跟单用户账户权益之和。',equity:'当前业务的带单员自身账户权益。'}
  if(current.value==='copy-follow-accounts') return {
    subscriptions:'当前和累计跟随人数均按带单员去重，不随统计周期变化。',roi:'按已结束订单净盈亏和每日资金进出计算合并账户收益率，未计浮动盈亏或分润。',
    net:'已结束订单的净盈亏，已扣手续费并计入资金费，未扣分润。',equityChange:'实际净转入加已结束交易净盈亏，再减实际支付分润。',
    invested:'统计周期内实际转入跟单账户的金额，包括初始投入和追加投入。',paid:'按实际支付时间计入所选周期内已支付的分润。',
    remaining:'当前有效订阅剩余待补亏损的合计，不随统计周期变化。'}
  return {}
})
const columns = computed(() => peopleColumns(current.value,platform.value,t,days.value))
const allRows = computed<TableRow[]>(() => {
  switch(current.value) {
    case 'copy-leaders': return visibleLeaders.value.filter(row=>row.business===business.value && !row.restrictions.length).map(row=>{
      const subscriptions = leaderSubscriptions(relations.value,row)
      const terms=termsFor(row)
      return { ...row,...statsFor(row),qualification:qualification(row),
        assessment:row.locked ? '已锁定' : '自动评定', shareRate:terms.shareRate,subscribed:subscriptions.occupied,seat:subscriptions.executing + ' / ' + terms.cap, executing:subscriptions.executing, managed:subscriptions.managed }
    })
    case 'copy-leader-changes': return changes.value.filter(row=>!['暂停带单','开启带单'].includes(row.action))
    case 'copy-follow-accounts': {
      const records=relations.value.filter(r=>!draft.value.scope || r.business===draft.value.scope)
      return groupFollowers(records).map(row=>({...row,subscriptions:row.active+' / '+row.cumulative,
        ...props.data?.followerStats?.(row.records,days.value)}))
    }
    case 'copy-trials': return trials.value
    default: return []
  }
})
const fields = computed(()=>peopleFields(current.value,platform.value,t,allRows.value))
const inlineFields=computed(()=>{
  switch(current.value) {
    case 'copy-leaders': return platform.value?['scope','period','grade','uid','ownerType','ownerName']:['scope','period','grade','uid','keyword']
    case 'copy-leader-changes': return platform.value?['scope','keyword','uid','ownerType','ownerName']:['scope','keyword','uid','action','method']
    case 'copy-trials': return platform.value?['scope','range','keyword','uid','ownerType']:['scope','range','keyword','uid','status']
    default: return fields.value.map(f=>f.key)
  }
})
const sort = ref<TableSortState>({key:'',order:null})
const rows = computed(() => allRows.value.filter(row=>{
  if (props.reference && !detail.value && !drawer.value
    && !['leaderId','leaderKey','uid','id','account'].some(k=>row[k]===props.reference)) return false
  if (!['copy-leaders','copy-follow-accounts'].includes(current.value) && draft.value.scope && row.business!==draft.value.scope) return false
  return matchPeople(row,applied.value)
}))
const visible = computed(() => sortPeopleRows(rows.value,sort.value.key,sort.value.order,locale.value)
  .slice((pageNumber.value-1)*pageSize.value,pageNumber.value*pageSize.value))
const tabs = computed(() => leader.value
  ? ['数据统计','账户资产','带单配置','带单记录','分润记录','跟单用户','收藏用户','待补亏损','申请与变更记录']
  : ['数据统计','账户资产','跟随记录','跟单订单','分润记录','待补亏损','模拟资金','模拟跟单'])
const detailOperations: Record<string,OperationPage> = {
  带单记录:'copy-lead-orders', 跟单订单:'copy-follow-orders', 分润记录:'copy-settlements', 待补亏损:'copy-exit-losses',
}
const opPage = computed(() => detailOperations[tab.value])
const detailAccounts=computed(()=> (props.data?.accounts?.(!!follower.value) ?? []).filter(row=>row.ownerId===detail.value?.ownerId && row.uid===detail.value?.uid))
const accountType=ref('资金账户')
const simView=ref('模拟账户')
const detailFilter=ref<QueryBarValue>({})
const detailPage=ref(1)
const detailSize=ref(20)
const profileLeaders=computed(()=>visibleLeaders.value.filter(row=>row.id===leader.value?.id && row.ownerId===leader.value?.ownerId))
const simulationRows=computed(()=>userTrials.value.filter(r=>!linkedTrial.value || r.id===linkedTrial.value.id).flatMap(r=>(props.data?.simulationHistory?.(r)?.orders ?? []).map(o=>({...o,nickname:r.nickname,product:r.product,business:r.business,trialId:r.id}))))
function ledgerRows(rows:Record<string,string>[] | undefined) {
  return (rows ?? []).map(r=>({...r,balanceChange:(r.before||'—')+' / '+(r.after||'—')}))
}
const detailRows=computed<TableRow[]>(()=>{
  if(!detail.value) return []
  if(opPage.value) return operations.value[operationPages[opPage.value]].filter(r=>r.ownerId===detail.value!.ownerId && (leader.value?r.leaderId===leader.value.id:r.uid===follower.value?.uid))
  switch(tab.value){
    case '账户资产':return detailAccounts.value.filter(r=>r.type===accountType.value)
    case '带单配置':return leader.value?props.data?.leaderConfigs?.(leader.value) ?? []:[]
    case '收藏用户':return leader.value?props.data?.leaderFavorites?.(leader.value) ?? []:[]
    case '跟随记录':return followerRelations.value
    case '跟单用户':return relations.value.filter(r=>r.leaderId===leader.value?.id && r.ownerId===leader.value?.ownerId)
    case '申请与变更记录':return changes.value.filter(r=>r.leaderId===leader.value?.id && r.ownerId===leader.value?.ownerId)
    case '模拟资金':return simView.value==='模拟账户'?userTrials.value:userTrials.value.flatMap(r=>ledgerRows(props.data?.simulationHistory?.(r)?.flows).map(flow=>({...flow,business:r.business,account:r.account})))
    case '模拟跟单':return simulationRows.value
    default:return []
  }
})
const profileLayout=computed(()=>tab.value==='模拟资金' && simView.value==='资金流水' ? simView.value : tab.value)
const detailCols=computed(()=>profileColumns(profileLayout.value,t,!!leader.value))
const detailFields=computed(()=>{
  if(tab.value==='账户资产') return []
  const items=detailRows.value
  const fields=[choice('scope','业务',['合约','预测'],t,true)]
  if(tab.value==='申请与变更记录'){
    fields.push(choice('action','记录类型',[...new Set(items.map(r=>String(r.action)))],t),
      choice('method','处理方式',['自动','人工'],t,platform.value),choice('operator','操作人',[...new Set(items.map(r=>String(r.operator)))],t))
  } else if(tab.value==='跟随记录') {
    fields.push(choice('relationRange','记录范围',['进行中','已结束'],t,platform.value),choice('status','跟随状态',[...new Set(items.map(r=>String(r.status)))],t))
  } else if(tab.value==='模拟资金') {
    fields.push(choice('account','模拟账户',userTrials.value.map(r=>r.account),t))
  } else if(['跟单订单','带单记录','模拟跟单'].includes(tab.value)){
    fields.push(choice('phase','记录范围',['进行中','历史'],t,platform.value),choice('symbol','交易对',[...new Set(items.map(r=>String(r.symbol||'')).filter(Boolean))],t))
  } else {
    const statuses=[...new Set(items.map(r=>String(r.status||'')).filter(Boolean))]
    if(statuses.length) fields.push(choice('status',tab.value==='跟随记录'?'跟随状态':'状态',statuses,t))
  }
  return fields
})
const filteredDetail=computed(()=>detailRows.value.filter(row=>Object.entries(detailFilter.value).every(([key,v])=>{
  if(!v) return true
  if(key==='scope') return row.business===v
  if(key==='relationRange') return (row.ended || ['已退出','已结束','已取消'].includes(String(row.status)) ? '已结束':'进行中')===v
  if(key==='phase') return (row.phase || (row.end?'历史':'进行中'))===v
  return row[key]===v
})))
const detailVisible=computed(()=>filteredDetail.value.slice((detailPage.value-1)*detailSize.value,detailPage.value*detailSize.value))
const activeRecord=computed(()=>opPage.value || (tab.value==='跟单用户'?'copy-follow-accounts':tab.value==='跟随记录'?'asset-follow-subaccounts':tab.value==='模拟跟单'?'copy-trials':''))
function openDetailRecord(row:TableRow) {
  if(tab.value==='模拟跟单') go('copy-trials',String(row.trialId))
  else if(tab.value==='跟随记录') go('asset-follow-subaccounts',String(row.account))
  else if(activeRecord.value) go(activeRecord.value,String(row.id))
}
type Pair = [string, string | number]
function total(rows:TableRow[],key:string) {
  if(!rows.length || rows.some(row=>row[key]==null || row[key]==='' || !Number.isFinite(Number(row[key])))) return '—'
  return (rows.reduce((amount,row)=>amount+Math.round(Number(row[key])*100),0)/100).toFixed(2)
}
const pairs = computed<Pair[]>(()=>{
  const l=leader.value, f=follower.value
  if(tab.value==='账户资产') {
    const rows=detailAccounts.value
    return [['总资产估值(U)',total(rows,'equity')],['资金账户余额(U)',total(rows.filter(r=>r.type==='资金账户'),'balance')],['合约账户权益(U)',total(rows.filter(r=>r.type==='合约账户'),'equity')],['可用总额(U)',total(rows,'available')]]
  }
  if(tab.value==='模拟资金') {
    const rows=userTrials.value.filter(r=>r.status!=='已结束')
    return [['当前初始资金(U)',total(rows,'budget')],['当前模拟权益(U)',total(rows,'equity')],['当前可用资金(U)',total(rows,'available')],['当前占用资金(U)',total(rows,'occupied')]]
  }
  if(l && tab.value==='数据统计'){
    const terms=termsFor(l),stats=statsFor(l),subscriptions=leaderSubscriptions(relations.value,l)
    return [['期间带单员盈亏(U)',stats.periodPnl],['期间收益率',stats.roi],['期间最大回撤',stats.drawdown],['期间跟单用户盈亏(U)',stats.followPnl],['当前执行人数／上限',subscriptions.executing+' / '+terms.cap],['当前管理资金(U)',subscriptions.managed],['当前账户权益',l.equity],['累计跟随人数',new Set(leaderFollowers.value.map(r=>r.uid)).size],['当前分润比例',terms.shareRate]]
  }
  if(f && tab.value==='数据统计'){
    const v=followerStats.value
    return [['已结束交易收益率',v.roi??'—'],['期间净盈亏(U)',v.net??'—'],['期间胜率',v.winRate??'—'],['日结最大回撤',v.drawdown??'—'],['交易笔数',v.winsLosses??'—'],['已结束订单',v.completed??'—'],['期间投入',v.invested??'—'],['期间已付分润',v.paid??'—']]
  }
  return []
})
const drawerPairs = computed<Pair[]>(() => {
  const r = trial.value, c = change.value
  if (r) return [['模拟编号',r.id],['用户UID',r.uid],['带单员',r.nickname],['业务／玩法',r.product],['状态',r.status],
    ['名额占用',r.seatStatus||'—'],['开始时间',r.started],['申请结束时间',r.endRequested||'—'],['结束时间',r.ended||'—'],['成功／跳过／失败',r.counts],['初始／当前权益(U)',r.budget+' / '+r.equity],['本轮净盈亏(U)',r.pnl]]
  if (c) return [['记录编号',c.id],['带单员ID',c.leaderId],['带单昵称',c.nickname],['业务',c.business],['变更类型',c.action],['变更前',c.before],['变更后',c.after],['处理方式',c.method],['操作人',c.operator],['变更原因',c.reason],['变更时间',c.time]]
  return []
})
const simTabRows=computed(()=>{
  const h=simHistory.value
  if(simTab.value==='订单') return h?.orders.map(row=>({...row,trialId:trial.value?.id ?? ''})) ?? []
  if(simTab.value==='资金流水') return ledgerRows(h?.flows)
  if(simTab.value==='执行记录') return h?.executions ?? []
  return h?.events ?? []
})
const simulationCaption:Record<string,string>={'订单':'本轮订单','资金流水':'本轮独立模拟账本','执行记录':'本轮执行','处理记录':'本轮处理记录'}
const pendingRange=ref('')
watch([tab,()=>props.reference],()=>{detailFilter.value=pendingRange.value?{relationRange:pendingRange.value}:{};pendingRange.value='';detailPage.value=1;accountType.value='资金账户';simView.value='模拟账户'})
function updateDraft(value: QueryBarValue) {
  draft.value = value
  if (current.value==='copy-leaders') business.value=value.scope==='预测' ? '预测':'合约'
  days.value=Number(value.period ?? 30)
  pageNumber.value=1
}
function query(v: QueryBarValue) {
  updateDraft(v)
  const {scope,period,...filters}=v
  applied.value=filters
}
function go(page:string,reference?:string) { emit('navigate',page,reference) }
const pendingTab=ref('')
function selectRow(row:TableRow, targetTab='', relationRange='') {
  pendingTab.value=targetTab
  pendingRange.value=relationRange
  go(current.value,String(current.value === 'copy-leaders' ? row.key : row.id))
}
function openSimulationOrders(row:TableRow) {
  if(platform.value) {selectRow(row); return}
  pendingTab.value='模拟跟单'
  go('copy-follow-accounts',String(row.id))
}
function selectBusiness(v:string | number) {
  business.value = v === '预测' ? '预测' : '合约'
  pageNumber.value = 1
  if (leader.value) go('copy-leaders',leader.value.id + ':' + business.value)
}
function isManagementAction(action:PeopleAction, group:string) {
  return group==='管理带单资格'?['取消资格','恢复资格','解除申请限制'].includes(action):['开启带单','暂停带单'].includes(action)
}
function start(action: PeopleAction, target=leader.value) {
  commandLeader.value=target
  management.value=''
  reason.value=''; reapply.value=true; error.value=''; success.value=''
  targetGrade.value=grades.find(grade=>grade!==target?.grade) ?? ''
  editing.value=action
}
const pending = ref(false)
async function confirm() {
  const action = editing.value, row = commandLeader.value, save = props.data?.changeLeader
  if (!action || !row || !save || pending.value) return
  pending.value = true
  try {
    const message = await save(row,action,reason.value,{grade:targetGrade.value,allowReapply:reapply.value})
    if (editing.value !== action || commandLeader.value !== row) return
    error.value = message
    if (!message) { success.value=t('已保存') + ' · ' + t(action); editing.value=undefined }
  } catch { error.value = t('保存失败') }
  finally { pending.value = false }
}
watch(()=>[props.host,props.page],()=>{draft.value={}; query({}); business.value='合约';sort.value={key:'',order:null}})
watch(()=>[props.host,props.page,props.reference],()=>{tab.value=pendingTab.value||(linkedTrial.value?'模拟跟单':'数据统计');pendingTab.value='';detailScope.value='';simTab.value='轮次概况';management.value='';editing.value=undefined;success.value=''}, {immediate:true})
watch(()=>[rows.value.length,pageSize.value],()=>{pageNumber.value=Math.min(pageNumber.value,Math.max(1,Math.ceil(rows.value.length/pageSize.value)))})
</script>

<template>
  <MmTable v-if="page === 'copy-trials' && !data?.people" :aria-label="title" :data="[]"
    :columns="columns.filter(c => !['action','actions'].includes(c.key)).map(c => ({ ...c, sortable: false }))"
    :empty-text="locale === 'en-US' ? 'Not connected to the copy trading service' : '此功能尚未接入跟单服务'" />
  <section v-else class="people-page">
    <template v-if="!detail">

      <div v-if="reference && !drawer" class="people-context"><span>{{t('关联编号')}} · {{reference}}</span><button class="people-link" @click="go(current)">{{t('查看全部')}}</button></div>
      <MmProTable keep-empty-header :key="current" class="copy-full-list" fill-height :aria-label="title" :columns="columns" :data="visible" :total="rows.length"
        v-model:sort="sort" v-model:current-page="pageNumber" v-model:page-size="pageSize" :filters="draft" @update:filters="updateDraft"
        :query-fields="fields" :inline-query-field-keys="inlineFields" :auto-refreshable="false" :columns-configurable="false"
        @refresh="data?.refreshPage?.(current)" @query="query" @reset="query">
        <template v-for="(description,key) in help" :key="key" #[`header-${key}`]="{column}">{{column.title}} <MmTooltip :content="t(description)"><template #default="{triggerAttrs}"><span class="people-help" v-bind="triggerAttrs" :aria-label="column.title+' '+t('说明')" tabindex="0" @click.stop>?</span></template></MmTooltip></template>
        <template #cell-id="{row}"><button v-if="current==='copy-leaders' || (platform ? current==='copy-trials' : current==='copy-leader-changes')" class="people-link" @click="selectRow(row)">{{row.id}}</button><span v-else>{{row.id}}</span></template>
        <template #cell-uid="{row}"><button v-if="data?.openUserProfile" class="people-link" @click="data.openUserProfile(String(row.uid))">{{row.uid}}</button><span v-else>{{row.uid}}</span></template>
        <template #cell-actions="{row}"><MmButton size="sm" icon-only :title="t('详情')" :aria-label="t('详情')+' '+(row.id || row.uid)" @click="selectRow(row)"><template #icon><MmIcon name="eye" :size="15"/></template></MmButton></template>
        <template #cell-subscriptions="{row}"><button class="people-link" @click="selectRow(row,'跟随记录','进行中')">{{row.active}}</button> / <button class="people-link" @click="selectRow(row,'跟随记录')">{{row.cumulative}}</button></template>
        <template #cell-remaining="{row}"><button v-if="Number(row.remaining)>0" class="people-link" @click="selectRow(row,'待补亏损')">{{row.remaining}}</button><span v-else>{{row.remaining || '—'}}</span></template>
        <template #cell-counts="{row}"><button class="people-link" @click="openSimulationOrders(row)">{{row.counts}}</button></template>
        <template #cell-nickname="{row}"><button v-if="current==='copy-leaders'" class="people-link" @click="selectRow(row)">{{row.nickname}}</button><button v-else class="people-link" @click="go('copy-leaders',String(row.leaderKey))">{{row.nickname}}</button></template>
        <template #cell-follower="{row}"><button class="people-link" @click="selectRow(row)">{{row.follower}}</button></template>
        <template #cell-service="{row}"><MmTag :type="row.service==='带单中'?'success':'warning'">{{t(row.service)}}</MmTag></template>
        <template #cell-status="{row}"><MmTag :type="['模拟中','跟单中'].includes(String(row.status))?'success':'default'">{{t(row.status)}}</MmTag></template>
      </MmProTable>
    </template>
    <template v-else>
      <div class="people-toolbar"><MmButton size="sm" @click="go(linkedTrial?'copy-trials':current)">← {{linkedTrial?t('返回')+t('模拟跟单'):change?t('返回变更记录'):t('返回')+title}}</MmButton>
        <MmButton v-if="follower" size="sm" @click="go('asset-follow-subaccounts',follower.uid)">{{t('查看该用户跟单资产')}}</MmButton>
        <template v-if="leader"><MmButton v-for="group in ['调整带单状态','管理带单资格']" :key="group" size="sm" @click="management=group">{{t(group)}}</MmButton><MmButton v-for="a in data?.changeLeader ? data.actions?.(leader)?.filter(action=>!isManagementAction(action,'管理带单资格')&&!isManagementAction(action,'调整带单状态')) : []" :key="a" size="sm" @click="start(a)">{{t(a)}}</MmButton></template>
      </div>
      <header class="people-profile"><div v-if="leader" class="people-avatar" aria-hidden="true">{{profileTitle.slice(0,1)}}</div><div>
        <div class="people-heading"><h1>{{profileTitle}}</h1>
          <template v-if="leader"><MmTag v-for="l in profileLeaders" :key="l.key" :type="l.restrictions.length?'danger':'success'">{{t(l.business)}}{{t(l.restrictions.length?'资格已取消':l.service)}}</MmTag></template>
          <template v-else><MmTag v-if="userGroup">{{t(userGroup.status)}}</MmTag><MmTag v-if="userTrials.some(r=>r.status==='模拟中')">{{t('模拟中')}}</MmTag></template>
        </div>
        <p v-if="leader||platform"><template v-if="leader">{{leader.id}} · UID {{leader.uid}}</template><template v-if="platform">{{leader?' · ':''}}{{t(detail.ownerType)}} / {{detail.ownerName}}</template></p>
        <p v-if="leader?.description">{{leader.description}}</p>
        <div v-if="leader" class="people-inline"><span v-for="l in profileLeaders" :key="l.key">{{t(l.business)}}{{t('等级')}} {{t(l.grade)}} · {{t('执行人数')}} {{leaderSubscriptions(relations,l).executing}} / {{termsFor(l).cap}}</span></div>
        <p v-if="userGroup">{{t('当前／累计跟随')}} {{userGroup.active}} / {{userGroup.cumulative}} · {{t('首次跟单')}} {{userGroup.first}}</p>
      </div></header>
      <template v-if="leader">
        <p v-for="r in leader.restrictions" :key="r.host" class="people-note">{{t(actor[r.host])}} · {{t('已取消')}} · {{t(r.allowReapply?'允许重新申请':'禁止重新申请')}} · {{t(r.reason)}}</p>
        <p v-if="!leader.restrictions.length && leader.needsConsent" class="people-note">{{t('恢复资格后须由带单员重新开启，跟随者需自行确认恢复。')}}</p>
      </template>
      <p v-if="success" role="status" class="people-note">{{success}}</p>
      <nav class="people-tabs" :aria-label="t('详情')"><button v-for="item in tabs" :key="item" type="button" :aria-pressed="tab===item" @click="tab=item">{{t(item)}}</button></nav>
      <section class="people-panel">
        <div v-if="tab==='数据统计'" class="people-buttons">
          <MmSegmented v-if="leader" :model-value="leader.business" :options="profileLeaders.map(l=>({value:l.business,label:t(l.business)}))" @update:model-value="selectBusiness"/>
          <MmSegmented v-else :model-value="detailScope" :options="['','合约','预测'].map(value=>({value,label:t(value||'全部')}))" @update:model-value="detailScope=String($event)"/>
          <label>{{t('统计周期')}} <select v-model.number="days" class="people-select"><option v-for="d in periods" :key="d" :value="d">{{d}} {{t('天')}}</option></select></label>
        </div>
        <h2 v-if="follower&&tab==='数据统计'">{{locale==='en-US'?days+'-day trading performance':'近'+days+'天交易表现'}}</h2>
        <dl v-if="pairs.length" class="people-metrics"><div v-for="[key,value] in pairs" :key="key"><dt>{{t(key)}}</dt><dd>{{t(value)}}</dd></div></dl>
        <template v-if="leader&&tab==='数据统计'"><h2>{{t('交易表现')}}</h2><dl class="people-metrics"><div><dt>{{t('盈利／亏损')}}</dt><dd>{{statsFor(leader).winsLosses}}</dd></div><div><dt>{{t('期间胜率')}}</dt><dd>{{statsFor(leader).winRate}}</dd></div></dl></template>
        <template v-if="follower&&tab==='数据统计'"><h2>{{t('当前资金')}}</h2><dl class="people-metrics">
          <div v-for="[name,value] in [['当前跟单权益(U)',total(scopedRelations,'equity')],['当前浮动盈亏(U)',followerStats.floating],['当前剩余待补(U)',followerStats.remaining],['累计投入',followerStats.allInvestment],['累计已付分润',followerStats.allPaid]]" :key="name"><dt>{{t(name)}}</dt><dd>{{value??'—'}}</dd></div></dl></template>
        <template v-if="tab==='账户资产'"><div class="people-buttons"><MmSegmented :model-value="accountType" :options="['资金账户','合约账户'].map(value=>({value,label:t(value)}))" @update:model-value="accountType=String($event)"/><MmButton size="sm" @click="go(leader?'asset-lead-subaccounts':'asset-follow-subaccounts',detail.uid)">{{t('查看子账户')}}</MmButton></div></template>
        <div v-if="tab==='模拟资金'" class="people-buttons"><MmSegmented :model-value="simView" :options="['模拟账户','资金流水'].map(value=>({value,label:t(value)}))" @update:model-value="simView=String($event)"/></div>
        <MmProTable keep-empty-header v-if="tab!=='数据统计'" :key="tab" :aria-label="t(tab)" :columns="detailCols" :data="detailVisible" :total="filteredDetail.length"
          v-model:page-size="detailSize" v-model:current-page="detailPage" :query-fields="detailFields" v-model:filters="detailFilter"
          :refreshable="false" :auto-refreshable="false" :columns-configurable="false" @query="detailPage=1" @reset="detailPage=1">
          <template #cell-id="{row}"><button v-if="activeRecord" class="people-link" @click="openDetailRecord(row)">{{row.id}}</button><span v-else>{{row.id}}</span></template>
          <template #cell-account="{row}"><button v-if="tab==='模拟资金'" class="people-link" @click="go('copy-trials',row.id)" :aria-label="row.id">{{row.account}}</button><span v-else>{{row.account}}</span></template>
        </MmProTable>
      </section>
    </template>
    <MmDrawer :model-value="!!drawer" :title="t(trial?'模拟项目详情':'资格变更详情')" size="min(720px,96vw)" @update:model-value="v=>{if(!v)go(current)}">
      <template v-if="drawer"><p class="people-note">{{drawer.id}}<template v-if="trial"> · {{t(trial.product)}}</template></p>
        <nav v-if="trial" class="people-tabs" :aria-label="t('模拟项目详情')"><button v-for="v in ['轮次概况','订单','执行记录','资金流水','处理记录']" :key="v" :aria-pressed="v===simTab" @click="simTab=v">{{t(v)}}</button></nav>
        <template v-if="!trial || simTab==='轮次概况'">
          <h3 v-if="trial">{{t('本轮模拟')}}</h3><dl class="people-facts"><template v-for="[key,value] in drawerPairs" :key="key"><dt>{{t(key)}}</dt><dd>{{t(value)}}</dd></template></dl>
          <template v-if="trial"><h3>{{t('结束进度')}}</h3><p v-if="trial.progress">{{t(trial.progress)}}</p><MmTable :columns="profileColumns('结束进度',t)" :data="simHistory?.blockers??[]" row-key="id" :empty-text="t('暂无记录')"/></template>
        </template>
        <template v-else><h3>{{t(simulationCaption[simTab])}}</h3><MmTable :key="simTab" :columns="profileColumns(simTab,t)" :data="simTabRows" row-key="id" :empty-text="t('暂无记录')"/></template>
      </template>
    </MmDrawer>
    <MmDrawer :model-value="!!management" :title="t(management)" size="min(620px,96vw)" @update:model-value="v=>{if(!v) management=''}">
      <template v-if="leader"><p>{{leader.id}} · {{leader.nickname}}</p>
        <section v-for="l in profileLeaders" :key="l.key" class="people-panel">
          <h3>{{t(l.business)}}{{t(management==='管理带单资格'?'资格':'带单')}}</h3>
          <p>{{t(management==='管理带单资格'?qualification(l):l.service)}}</p>
          <div class="people-buttons"><MmButton v-for="action in data?.changeLeader ? data.actions?.(l)?.filter(a=>isManagementAction(a,management)) : []" :key="action" size="sm" @click="start(action,l)">{{t(action)}}</MmButton></div>
        </section>
        <template v-if="management==='管理带单资格'"><h3>{{t('资格记录')}}</h3>
          <MmTable :columns="[['business','业务'],['time','时间'],['after','结果'],['operator','操作人'],['reason','原因']].map(([key,label])=>({key,title:t(label),formatter:t}))"
            :data="changes.filter(r=>r.leaderId===leader?.id && r.ownerId===leader?.ownerId && !['暂停带单','开启带单'].includes(r.action))" row-key="id" :empty-text="t('暂无记录')"/></template>
      </template>
    </MmDrawer>
    <MmDialog :model-value="!!editing" :title="t(editing)" :subtitle="commandLeader ? commandLeader.nickname+' · '+t(commandLeader.business):''" @update:model-value="v=>{if(!v) editing=undefined}">
      <form v-if="editing && commandLeader" class="people-form" @submit.prevent="confirm">
        <p v-if="editing==='取消资格'">{{t('取消后停止新增带单，已有订单继续处理。')}}</p>
        <p v-if="editing==='恢复资格'">{{t('此操作解除本端取消记录，其他有效限制继续生效。')}}</p>
        <p v-if="editing==='解除申请限制'">{{t('解除后可重新提交申请，带单资格仍为已取消。')}}</p>
        <label v-if="editing==='调整等级'">{{t('目标等级')}}<select v-model="targetGrade"><option v-for="g in grades.filter(g=>g!==commandLeader?.grade)" :key="g" :value="g">{{t(g)}}</option></select></label>
        <label v-if="editing==='取消资格'" class="people-check"><input v-model="reapply" type="checkbox" />{{t('允许重新申请')}}</label>
        <label>{{t('操作原因')}}<textarea v-model="reason" rows="3" maxlength="300" /></label>
        <p v-if="error" role="alert">{{t(error)}}</p>
      </form>
      <template #footer><div class="people-buttons end"><MmButton @click="editing=undefined">{{t('取消')}}</MmButton><MmButton :variant="editing==='取消资格'?'danger':'primary'" @click="confirm">{{t('确认')}}</MmButton></div></template>
    </MmDialog>
  </section>
</template>

<style scoped>
.people-page{min-width:0;color:var(--mm-color-text,inherit)}.people-page>header,.people-heading,.people-profile,.people-buttons,.people-context{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.people-page header,.people-page>.mm-segmented{margin-bottom:14px}.people-page h1{font-size:var(--mm-font-size-xl);margin:0}.people-page h2{font-size:var(--mm-font-size-lg);margin:0 0 15px}.people-page p{line-height:1.55}.people-context,.people-note{margin:10px 0;font-size:var(--mm-font-size-sm)}.people-link{border:0;padding:0;background:none;color:var(--mm-color-primary,#2877c6);font:inherit;cursor:pointer;text-align:left}.people-link:hover{text-decoration:underline}.people-profile{margin-top:18px}.people-profile p{margin:5px 0 0;color:var(--mm-color-text-muted);font-size:var(--mm-font-size-sm)}.people-avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-size:var(--mm-font-size-xl);font-weight:var(--mm-font-weight-semibold);background:var(--mm-color-primary-soft,#e8f1ff);color:var(--mm-color-primary,#2877c6)}.people-buttons{margin:12px 0}.people-buttons h2{margin:0}.people-select{font:inherit;background:var(--mm-color-panel);color:inherit;border:1px solid var(--mm-color-border);border-radius:4px;padding:4px 8px}.people-buttons.end{justify-content:flex-end;margin:0}.people-tabs{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--mm-color-border,#bcc6d544);margin-top:18px}.people-tabs button{background:transparent;border:0;color:inherit;padding:8px 12px;cursor:pointer;font:inherit;font-size:var(--mm-font-size-sm);border-bottom:2px solid transparent}.people-tabs button[aria-pressed=true]{color:var(--mm-color-primary,#2877c6);border-bottom-color:currentColor}.people-panel{border:1px solid var(--mm-color-border,#bcc6d544);border-radius:6px;padding:18px;margin-top:14px}.people-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:18px;margin:0}.people-metrics dt,.people-facts dt{color:var(--mm-color-text-muted);font-size:var(--mm-font-size-sm)}.people-metrics dd{margin:5px 0 0;font-size:var(--mm-font-size-lg);font-weight:var(--mm-font-weight-semibold);font-variant-numeric:tabular-nums}.people-facts{display:grid;grid-template-columns:minmax(100px,auto) 1fr;gap:10px 18px}.people-facts dd{margin:0;overflow-wrap:anywhere}.people-form label{display:grid;gap:8px;margin:12px 0}.people-form label.people-check{display:flex;align-items:center}.people-form select,.people-form textarea{padding:7px;color:inherit;background:var(--mm-color-bg,transparent);border:1px solid var(--mm-color-border,#8c99ad);border-radius:5px;font:inherit}.people-form [role=alert]{color:var(--mm-color-danger,#b63428)}
.people-help{font-size:var(--mm-font-size-sm);color:var(--mm-color-text-muted);border:1px solid currentColor;border-radius:100%;display:inline-grid;place-items:center;min-width:14px;line-height:12px}.people-toolbar,.people-inline{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.people-inline{margin-top:10px;font-size:var(--mm-font-size-sm)}.people-profile,.people-panel{background:var(--mm-color-panel);border:1px solid var(--mm-color-border);border-radius:8px;padding:16px}.people-panel h2{margin:18px 0 12px}.people-metrics{gap:1px;background:var(--mm-color-border);border-radius:6px;overflow:hidden}.people-metrics>div{background:var(--mm-color-panel);padding:12px}.people-panel:has(.mm-pro-table){padding:12px}.people-tabs button:focus-visible,.people-link:focus-visible{outline:2px solid currentColor;outline-offset:2px}
</style>
