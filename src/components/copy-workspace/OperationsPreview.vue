<script setup lang="ts">
import { computed, onDeactivated, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { addDays, todayDateValue } from '../../shared/date'
import { MmTable, MmButton, MmDrawer, MmIcon, MmProTable, MmTag, MmTooltip } from '@work-gpt/6mm-ui'
import { columnWidth, downloadTable, tableColumns } from './finance-view'
import type { QueryBarField, QueryBarSegmentedField, QueryBarValue } from '../query-bar'
import type { TableSortState } from '../table'
import type { Host } from '../copy-applications/preview'
import { emptyOrders, type CopyWorkspaceData } from './data'
import { operationPages, selectOperationRows, type OperationPage, type OperationRow } from './operations-data'
import { columnKeys, fieldLabel, lossWindow, orderPnl, summarizeLosses, titles, translate } from './operations-view'

const props=defineProps<{host:Host;data?:CopyWorkspaceData;page:string;reference?:string}>()
const emit=defineEmits<{navigate:[page:string,reference?:string]}>()
const {locale}=useLocale()
const t=(v:unknown)=>translate(v,locale.value)
const key=computed(()=>props.page as OperationPage)
const title=computed(()=>t(titles[key.value]))
const platform=computed(()=>props.host==='platform')
const book=computed(()=>props.data?.orders ?? emptyOrders)
const isLoss=computed(()=>key.value==='copy-exit-losses')
const isOrder=computed(()=>key.value==='copy-lead-orders'||key.value==='copy-follow-orders')
const isLedger=computed(()=>key.value==='copy-share-ledger')
const all=computed<OperationRow[]>(()=>{
 const rows=book.value[operationPages[key.value]]??[]
 if(!isLedger.value)return rows
 const snapshots=new Map<string,{snapshot:Record<string,string>;role:string}>()
 for(const follows of [false,true]){
  for(const snapshot of props.data?.accounts?.(follows)??[])snapshots.set(snapshot.account,{snapshot,role:follows?'跟单子账户':'带单子账户'})
 }
 return rows.map(row=>{
  const account=snapshots.get(row.account)
  return {...row,purpose:row.purpose||account?.snapshot.purpose||'',accountType:row.accountType||account?.snapshot.type||'',accountRole:row.accountRole||account?.role||'',
   executionUid:row.executionUid||account?.snapshot.executionUid||'',relatedId:row.relatedId||row.order||row.settlement||row.transfer||''}
 })
})
const lossView=ref<'leaders'|'users'>('leaders')
const summary=computed(()=>isLoss.value&&lossView.value==='leaders')
const draft=ref<QueryBarValue>({}), filters=ref<QueryBarValue>({})
const pageNumber=ref(1),size=ref(20),sort=ref<TableSortState>({key:'',order:null})
const selected=ref<OperationRow>(),reviewing=ref(false),note=ref(''),receipt=ref(''),error=ref('')
const colTitle=(k:string)=>t(fieldLabel(k,key.value,filters.value.phase))
const keys=computed(()=>columnKeys(key.value,summary.value,platform.value))
const orderHints:Record<string,[string,string]>={
 counts:['已生成订单用户数 / 应执行用户数，按用户去重。','Distinct users with orders / distinct expected users.'],
 unresolved:['尚待核查的执行异常次数。','Execution exceptions awaiting review.'],
 copyVolume:['关联跟单用户订单的实际成交额合计。','Total filled volume on related copy orders.'],
 copyFee:['关联跟单用户订单的实际手续费合计。','Total fees on related copy orders.'],
 orderPnl:['进行中含已实现和浮动盈亏，历史按已实现盈亏显示。','Current orders include booked and floating P&L. History shows booked P&L.'],
 followersPnl:['本笔带单关联用户的盈亏，进行中含浮动盈亏。','P&L of the linked follower orders, including floating P&L on current orders.'],
 plannedActual:['计划金额 / 实际执行金额，合约按保证金，预测按本金。','Planned / executed amount in margin or prediction stake.'],
 volume:['合约按实际成交额，预测按实际下注本金。','Filled futures value or prediction stake.'],
 fee:['订单实际发生的交易手续费。','Trading fee incurred by this order.'],
}
const hints=computed(()=>isOrder.value?keys.value.filter(k=>orderHints[k]):[])
const columns=computed(()=>keys.value.map(k=>{
 const min:Record<string,number>={id:154,time:isLoss.value?132:128,symbol:109,reason:164,sourceOrder:150,followOrder:150,relatedId:155}
 return {key:k,title:colTitle(k),align:k==='action'?'center' as const:undefined,width:k==='action'?56:Math.max(min[k]||0,columnWidth(colTitle(k),hints.value.includes(k)?15:0)),
  fixed:k==='action'?'right' as const:undefined,sortable:k!=='action',formatter:(v:unknown)=>t(v)||'—'}
}))
const opt=(k:string,label:string,options?:string[]):Extract<QueryBarField,{type:'select'}>=>({key:k,label:t(label),type:'select',clearable:true,filterable:k==='ownerName',placeholder:k==='ownerName'?(locale.value==='en-US'?'Search or select owner':'搜索或选择归属名称'):t('全部')+(locale.value==='en-US'?' ':'')+t(label),options:(options??[...new Set(all.value.map(r=>r[k]).filter(Boolean))]).map(value=>({label:t(value),value}))})
function segment(key:string,label:string,values:string[],width=150): QueryBarSegmentedField {
 return {key,type:'segmented',label:t(label),width,defaultValue:'',options:values.map(value=>({value,label:t(value||'全部')}))}
}
const fields=computed<QueryBarField[]>(()=>{
 const page=key.value
 const placeholders:Record<OperationPage,string>={
  'copy-lead-orders':'订单号 / 交易对','copy-follow-orders':'订单号 / 来源带单订单号','copy-executions':'执行编号 / 订单号 / 带单员',
  'copy-settlements':'结算编号 / 跟单编号 / 账户','copy-exit-losses':summary.value?'带单员UID / 昵称':'用户UID / 带单员UID / 昵称','copy-share-ledger':'流水编号 / 关联单号 / 子账户',
 }
 const result:QueryBarField[]=[]
 if(isLoss.value)result.push({key:'view',type:'segmented',label:t('视图'),width:165,defaultValue:'leaders',options:[
  {value:'leaders',label:t('带单员汇总')},{value:'users',label:t('用户明细')}]})
 if(isLedger.value)result.push(platform.value?segment('accountType','账户类型',['','资金账户','合约账户'],194):opt('accountType','账户类型',['资金账户','合约账户']),opt('accountRole','子账户身份'))
 else result.push(segment('business','业务',['','合约','预测']))
 if(isOrder.value){
  const phase=segment('phase','记录范围',['','进行中','已结束'])
  phase.options=phase.options.map(o=>typeof o==='object'&&o.value==='已结束'?{...o,label:t('历史')}:o)
  result.push(platform.value?phase:{...opt('phase','记录范围',['进行中','已结束']),options:phase.options.filter(o=>typeof o==='object'&&o.value!=='') as {value:string;label:string}[]})
 }
 if(isLoss.value){
  result.push({key:'period',type:'select',label:t('统计时间'),width:96,defaultValue:30,clearable:false,
   options:[...[7,30,90,180].map(value=>({value,label:value+(locale.value==='en-US'?' days':'天')})),{value:'custom',label:t('自定义')}]})
  if(draft.value.period==='custom')result.push({key:'date',type:'date-range',label:t('时间范围')})
 }
 result.push({key:'keyword',label:t('搜索'),type:'keyword',placeholder:t(placeholders[page]),width:188})
 if(!isLoss.value)result.push({key:'uid',type:'keyword',label:'UID',placeholder:'UID',width:115})
 if(platform.value)result.push(segment('ownerType','归属类型',['','商户','白标']),opt('ownerName','归属名称'))
 if(draft.value.business==='预测' && !isLedger.value)result.push(opt('product','业务／玩法'))
 if(isLoss.value)result.push(opt('condition','亏损情况',['当前有待补亏损','期间有新增亏损','期间有亏损退出','当前已无待补亏损']))
 else if(isLedger.value)result.push(opt('entry','变动类型'))
 else {
  result.push({key:'leader',label:t('带单员'),placeholder:t('带单员ID / 昵称'),type:'keyword',width:150})
  if(isOrder.value)result.push({key:'account',label:t('账户编号'),type:'keyword'})
  if(isOrder.value||page==='copy-executions')result.push(opt('symbol','交易对'))
  result.push(opt('status',fieldLabel('status',page)),{key:'date',label:t('时间范围'),type:'date-range'})
 }
 return result
})
const inline=computed(()=>fields.value.map(f=>f.key))
const lossRange=computed(()=>{
 const end=todayDateValue()
 return filters.value.period==='custom'?filters.value.date:[addDays(end,1-Number(filters.value.period||30)),end]
})
const userRows=computed<OperationRow[]>(()=>{
 if(!isLoss.value) {
  const rows=selectOperationRows(all.value,filters.value)
  return isOrder.value?rows.map(row=>({...row,orderPnl:orderPnl(row,false,filters.value.phase),followersPnl:orderPnl(row,true,filters.value.phase)})):rows
 }
 const {date,period,condition,...rest}=filters.value
 return selectOperationRows(lossWindow(all.value,book.value.settlements,lossRange.value),rest)
})
const filtered=computed(()=>{
 let rows=summary.value?summarizeLosses(userRows.value):userRows.value
 if(isLoss.value){
  const condition=filters.value.condition
  rows=rows.filter(r=>condition==='当前有待补亏损'?Number(r.remaining)>0:condition==='期间有新增亏损'?Number(r.added)>0:condition==='期间有亏损退出'?Number(r.terminated)>0:condition==='当前已无待补亏损'?Number(r.remaining)===0:true)
  rows.sort((a,b)=>Number(b.remaining)-Number(a.remaining)||b.time.localeCompare(a.time))
 }else if(isOrder.value)rows.sort((a,b)=>Number(!!a.end)-Number(!!b.end)||b.time.localeCompare(a.time))
 const {key:k,order}=sort.value
 if(!order)return rows
 return [...rows].sort((a,b)=>String(a[k]??'').localeCompare(String(b[k]??''),undefined,{numeric:true})*(order==='asc'?1:-1))
})
const visible=computed(()=>filtered.value.slice((pageNumber.value-1)*size.value,pageNumber.value*size.value))
function updateDraft(value: QueryBarValue) {
 if(value.business!==draft.value.business && value.business!=='预测') {
  value={...value,product:''};filters.value={...filters.value,product:''}
 }
 draft.value=value
 if(isLoss.value && value.view && lossView.value!==value.view) lossTab(value.view==='users'?'users':'leaders')
 for(const field of ['business','period','phase','ownerType','accountType']){
  if(value[field]!==filters.value[field]){filters.value={...filters.value,[field]:value[field]};pageNumber.value=1}
 }
}
function query(value:QueryBarValue){
 updateDraft(value)
 const {view,...criteria}=value
 filters.value=criteria;pageNumber.value=1
}
function close(){selected.value=undefined;reviewing.value=false;note.value='';receipt.value='';error.value=''}
onDeactivated(close)
function navigate(page:string,reference:string){close();emit('navigate',page,reference)}
function open(row:OperationRow){close();selected.value=row}
function originalOrder(row:OperationRow,id=row.id){
 if(props.data?.openRelated)props.data.openRelated('trade-order',id,row)
 else if(id===row.id&&isOrder.value)open(row)
 else if(id===row.id&&key.value==='copy-settlements')navigate('copy-follow-orders',id)
 else navigate(id===row.sourceOrder?'copy-lead-orders':'copy-follow-orders',id)
}
const actionTitle = computed(() => t(isOrder.value && props.data?.openRelated ? '查看原始交易' : '查看详情'))
function openRow(row:OperationRow){if(isOrder.value)originalOrder(row);else open(row)}
function lossTab(v:'leaders'|'users'){close();lossView.value=v;draft.value={...draft.value,view:v};pageNumber.value=1;sort.value={key:'',order:null}}

watch(()=>[props.host,props.page,props.reference],()=>{
 close();draft.value={};query({});size.value=20;lossView.value='leaders';sort.value={key:'',order:null}
 const target=props.reference?.trim();if(!target)return
 const row=all.value.find(r=>r.id===target)
 if(row){if(isLoss.value)lossTab('users');open(row);return}
 if(isLoss.value)lossTab('users')
 const field=all.value.some(r=>r.account===target)||/^(LEAD|COPY)\d+$|^SHARE-LDR\d+$/.test(target)?'account':'keyword'
 draft.value={...draft.value,[field]:target};query(draft.value)
},{immediate:true})
watch(()=>[filtered.value.length,size.value],()=>{pageNumber.value=Math.min(pageNumber.value,Math.max(1,Math.ceil(filtered.value.length/size.value)))})
function exportCsv(){ downloadTable(title.value,columns.value.filter(c=>c.key!=='action'),filtered.value,t) }
const labelKeys=computed(()=>{
 const row=selected.value;if(!row)return []
 const common=['id','uid',...(platform.value?['ownerType','ownerName']:[]),'nickname','business','account','relation']
 const section=(name:string,keys:string[])=>({name,keys:keys.filter(k=>row[k]!==undefined&&row[k]!=='')})
 if(summary.value)return [section('基本信息',['nickname','leaderUid',...(platform.value?['ownerType','ownerName']:[])])]
 if(isOrder.value)return [section('基本信息',[...common,'role','contractVersion','time','end']),section('订单与成交',['product','symbol','status','direction','amount','volume','fee','pnl','floating','leverage','quantity','price','position','fill','round','period','grid','estimatedOdds','odds'])]
 if(key.value==='copy-executions')return [section('基本信息',[...common,'product','symbol','time']),section('下单结果',['status','plan','sourceOrder','followOrder','reason','signal','request','review','evidence'])]
 if(key.value==='copy-settlements')return [section('结算信息',['uid','nickname','product','trigger','status','periodStart','time']),section('分润结果',['opening','net','recovery','billable','rate','rateBasis','due','reserved','actual','remaining','reason'])]
 if(isLoss.value)return [section('基本信息',['uid','nickname','product','phase','time']),section('待补情况',['added','recovered','terminated','remaining'])]
 return [section('资金变动',columnKeys('copy-share-ledger',false,platform.value).filter(k=>k!=='action'))]
})
type Related={page:string;ref:string;text:string;key:string}
const related=computed<Related[]>(()=>{
 const r=selected.value;if(!r)return []
 const links:Related[]=[]
 function add(page:string,ref:string,text:string){if(ref&&!links.some(x=>x.page===page&&x.ref===ref))links.push({page,ref,text,key:page+ref})}
 if(summary.value)return links
 const orderPage=(id:string)=>book.value.leadOrders.some(o=>o.id===id)?'copy-lead-orders':'copy-follow-orders'
 add('copy-leaders',r.leaderId?r.leaderId+':'+r.business:'','查看带单员')
 if(r.relation)add('copy-follow-accounts',r.relation,'查看本轮订阅')
 if(r.account){for(const follows of [false,true])if(props.data?.accounts?.(follows).some(a=>a.account===r.account))add(follows?'asset-follow-subaccounts':'asset-lead-subaccounts',r.account,'查看子账户')}
 if(r.sourceOrder)add('copy-lead-orders',r.sourceOrder,'带单订单号')
 if(r.followOrder)add('copy-follow-orders',r.followOrder,'跟单订单号')
 if(r.order)add(orderPage(r.order),r.order,'入账依据')
 if(isOrder.value){
  const executions=book.value.executions.filter(e=>e.sourceOrder===r.id||e.followOrder===r.id)
  executions.forEach(e=>{add('copy-executions',e.id,'执行记录');if(e.followOrder&&e.followOrder!==r.id)add('copy-follow-orders',e.followOrder,'跟单订单')})
 }
 if(key.value==='copy-settlements'){
  book.value.followOrders.filter(o=>o.settlement===r.id).forEach(o=>add('copy-follow-orders',o.id,'本期订单'))
  book.value.ledger.filter(e=>e.settlement===r.id).forEach(e=>add('copy-share-ledger',e.id,e.entry))
  book.value.losses.filter(e=>(e.events||'').split(',').includes(r.id)).forEach(e=>add('copy-exit-losses',e.id,'查看本笔待补亏损'))
 }
 if(r.settlement)add('copy-settlements',r.settlement,'查看结算单')
 if(isLoss.value)(r.events||'').split(',').forEach(id=>add('copy-settlements',id,'查看结算单'))
 return links
})
const drawerTitle=computed(()=>t(isOrder.value?'订单详情':isLoss.value?(summary.value?'待补亏损明细':'用户待补亏损详情'):key.value==='copy-executions'?'跟单执行详情':key.value==='copy-settlements'?'结算详情':'子账户资金流水详情'))
const lossDetails=computed(()=>summary.value&&selected.value?userRows.value.filter(r=>r.leaderId===selected.value?.leaderId&&r.ownerId===selected.value.ownerId):[])
const lossEvents=computed(()=>{
 if(!isLoss.value || summary.value || !selected.value)return []
 const ids=new Set((selected.value.events||'').split(','))
 return book.value.settlements.filter(r=>r.ownerId===selected.value?.ownerId&&ids.has(r.id)).flatMap(r=>{
  const events: {id:string;kind:string;amount:string;basis:string;time:string}[]=[]
  const add=(kind:string,amount:number)=>{if(amount>0)events.push({id:r.id+kind,kind,amount:amount.toFixed(2),basis:r.id,time:r.time})}
  add('新增待补',-Number(r.net));add('盈利抵扣',Number(r.recovery))
  if(r.trigger==='退出最终核算')add('终止结转',Number(r.remaining))
  return events
 }).sort((a,b)=>b.time.localeCompare(a.time))
})
const basisOrders=computed(()=>key.value==='copy-settlements'&&selected.value?book.value.followOrders.filter(r=>r.ownerId===selected.value?.ownerId && r.settlement===selected.value?.id):[])
function drill(row:OperationRow){lossTab('users');draft.value={...filters.value,view:'users',leader:row.leaderId,ownerId:row.ownerId};query(draft.value)}
const pending = ref(false)
async function inspectReceipt() {
  const row = selected.value, inspect = props.data?.inspectReceipt
  if (!row || !inspect || pending.value) return
  pending.value = true
  try {
    const result = await inspect(row)
    if (selected.value === row) receipt.value = result
  } catch { if (selected.value === row) error.value = '查询失败' }
  finally { pending.value = false }
}
async function saveReview() {
  const row = selected.value, save = props.data?.reviewExecution
  if (!row || !save || pending.value || !receipt.value) return
  if (!note.value.trim()) { error.value = '请填写核查说明'; return }
  pending.value = true
  try {
    await save(row, receipt.value, note.value.trim())
    if (selected.value === row) { reviewing.value = false; note.value = ''; receipt.value = ''; error.value = '' }
  } catch { if (selected.value === row) error.value = '保存失败' }
  finally { pending.value = false }
}
function statusType(value:string){return /不足|异常/.test(value)?'danger':/待|核查中|持仓|预留/.test(value)?'warning':/到账|入账|已生成|中奖|已抵扣/.test(value)?'success':'info'}
</script>

<template>
 <MmTable v-if="isLedger && !data?.orders" :aria-label="title" :data="[]"
    :columns="columns.filter(c => host !== 'merchant' || !['action','actions'].includes(c.key)).map(c => ({ ...c, sortable: false }))"
    :empty-text="locale === 'en-US' ? 'Not connected to the copy trading service' : '此功能尚未接入跟单服务'" />
  <section v-else class="ops">

  <MmProTable keep-empty-header :key="key" class="copy-full-list" :page-sizes="[20,50,100]" :columns-configurable="false" fill-height :aria-label="title" :columns="columns" :data="visible" :total="filtered.length" row-key="id"
   v-model:current-page="pageNumber" v-model:page-size="size" :filters="draft" @update:filters="updateDraft" v-model:sort="sort"
   :query-fields="fields" :inline-query-field-keys="inline" :auto-refreshable="false" @refresh="data?.refreshPage?.(isLedger?'asset-copy-ledger':page)" @query="query" @reset="query">
   <template #toolbar-actions><MmButton v-if="isLedger && data?.openRelated" size="sm" icon-only :title="t('查看对应划转记录')" :aria-label="t('查看对应划转记录')" @click="data.openRelated('asset-transfers','',{})"><MmIcon name="arrow-left-right" :size="14"/></MmButton><MmButton size="sm" icon-only :aria-label="t('导出')" :title="t('导出')" @click="exportCsv"><MmIcon name="download" :size="14"/></MmButton></template>
   <template v-for="k in hints" :key="k" #[`header-${k}`]="{column}">{{column.title}}<MmTooltip :content="orderHints[k][locale==='en-US'?1:0]" v-slot="{triggerAttrs}"><span v-bind="triggerAttrs" class="ops-hint" :aria-label="colTitle(k)" @click.stop><MmIcon name="circle-help" :size="12"/></span></MmTooltip></template>
   <template #cell-symbol="{row}"><span class="ops-symbol"><img v-if="row.iconUrl" alt="" :src="row.iconUrl"/><strong>{{String(row.symbol||'—').split('/')[0]}}</strong><small v-if="String(row.symbol).includes('/')">/{{String(row.symbol).split('/')[1]}}</small></span></template>
   <template #cell-ownerType="{row}"><MmTag round size="sm" :type="row.ownerType==='商户'?'warning':'primary'">{{t(row.ownerType)}}</MmTag></template>
   <template #cell-product="{row}"><MmTag round size="sm" :type="row.product==='合约'?'primary':'default'">{{t(row.product)||'—'}}</MmTag></template>
   <template #cell-action="{row}"><MmButton size="sm" icon-only :aria-label="actionTitle+' '+row.id" :title="actionTitle" @click="openRow(row)"><template #icon><MmIcon :name="isOrder && data?.openRelated ? 'external-link' : 'eye'" :size="15"/></template></MmButton></template>
   <template #cell-id="{row}"><button class="ops-link" @click="openRow(row)">{{row.id}}</button></template>
   <template #cell-uid="{row}"><button v-if="key==='copy-follow-orders'" class="ops-link" @click="navigate('copy-follow-accounts',row.uid)">{{row.uid}}</button><button v-else-if="data?.openUserProfile" class="ops-link" @click="data.openUserProfile(row.uid)">{{row.uid}}</button><button v-else-if="isLoss" class="ops-link" @click="open(row)">{{row.uid}}</button><span v-else>{{row.uid}}</span></template>
   <template #cell-leaderUid="{row}"><button class="ops-link" @click="open(row)">{{row.leaderUid}}</button></template>
   <template #cell-nickname="{row}"><button class="ops-link" @click="summary?open(row):navigate('copy-leaders',row.leaderId+':'+row.business)">{{row.nickname}}</button></template>
   <template #cell-status="{row}"><MmTag round size="sm" :type="statusType(row.status)">{{t(row.status)}}</MmTag></template>
   <template #cell-account="{row}"><button v-if="row.accountRole==='跟单子账户'||row.accountRole==='带单子账户'" class="ops-link" @click="navigate(row.accountRole==='跟单子账户'?'asset-follow-subaccounts':'asset-lead-subaccounts',row.account)">{{row.account}}</button><span v-else>{{row.account||'—'}}</span></template>
   <template #cell-relatedId="{row}"><button v-if="row.order" class="ops-link" @click="data?.openRelated?data.openRelated('trade-order',row.order,row):navigate(book.leadOrders.some(o=>o.ownerId===row.ownerId&&o.id===row.order)?'copy-lead-orders':'copy-follow-orders',row.order)">{{row.order}}</button><button v-else-if="row.settlement" class="ops-link" @click="navigate('copy-settlements',row.settlement)">{{row.settlement}}</button><span v-else>{{row.relatedId||'—'}}</span></template>
   <template #cell-sourceOrder="{row}"><button class="ops-link" @click="originalOrder(row,row.sourceOrder)">{{row.sourceOrder}}</button></template>
   <template #cell-followOrder="{row}"><button v-if="row.followOrder" class="ops-link" @click="originalOrder(row,row.followOrder)">{{row.followOrder}}</button><span v-else>{{t(row.status==='已跳过'||row.evidence==='交易方确认未成交'?'未生成订单':'待原请求确认')}}</span></template>
   <template #cell-relation="{row}"><button class="ops-link" @click="navigate('copy-follow-accounts',row.relation)">{{row.relation}}</button></template>
   <template #cell-unresolved="{row}"><button class="ops-link" @click="navigate('copy-executions',row.id)">{{row.unresolved}}</button></template>
   <template #cell-performance="{row}"><button class="ops-link" @click="navigate('copy-executions',row.id)">{{t(row.performance)}}</button></template>
   <template #cell-counts="{row}"><button class="ops-link" @click="navigate('copy-executions',row.id)">{{row.counts}}</button></template>
   <template #cell-currentUsers="{row}"><button class="ops-link" @click="drill(row)">{{row.currentUsers}}</button></template>
   <template #cell-remaining="{row}"><button class="ops-link" @click="summary?drill(row):open(row)">{{row.remaining}}</button></template>
  </MmProTable>
  <MmDrawer :model-value="!!selected" :title="drawerTitle" size="min(720px, 96vw)" @update:model-value="v=>{if(!v)close()}">
   <article v-if="selected" class="ops-detail">
    <p v-if="!summary">{{selected.id}}</p>
    <section v-for="group in labelKeys" :key="group.name"><h3>{{t(group.name)}}</h3><dl><template v-for="k in group.keys" :key="k"><dt>{{colTitle(k)}}</dt><dd>{{t(selected[k])}}</dd></template></dl></section>
    <section v-if="isLoss && !summary"><h3>{{t('变动明细')}}</h3>
     <MmProTable keep-empty-header :columns="tableColumns([['kind','变动类型','Movement'],['amount','金额(U)','Amount (U)'],['basis','依据','Basis'],['time','时间','Time',145]],locale==='en-US')" :data="lossEvents" row-key="id" :columns-configurable="false" :show-pagination="false" :refreshable="false">
      <template #cell-basis="{row}"><button class="ops-link" @click="navigate('copy-settlements',row.basis)">{{row.basis}}</button></template>
     </MmProTable>
    </section>
    <section v-if="summary"><p>{{t('业务范围')}}　{{t(String(filters.business || '全部业务'))}}</p><p v-if="Array.isArray(lossRange)">{{t('统计期间')}}　{{lossRange.filter(Boolean).join(' – ')}}</p><h3>{{t('用户待补明细')}}</h3>
     <MmProTable keep-empty-header :columns="tableColumns([['uid','用户UID','User UID'],['product','业务／玩法','Product'],['added','期间新增(U)','New loss (U)'],['recovered','期间抵扣(U)','Recovered (U)'],['remaining','当前待补(U)','Outstanding (U)']],locale==='en-US')" :data="lossDetails" row-key="id" :columns-configurable="false" :show-pagination="false" :refreshable="false"/>
    </section>
    <section v-if="key==='copy-settlements'"><h3>{{t('计算依据')}}</h3>
     <MmProTable keep-empty-header :columns="tableColumns([['id','本期订单号','Order ID'],['end','结束时间','End time'],['pnl','净盈亏(U)','Net P&L (U)']],locale==='en-US')" :data="basisOrders" row-key="id" :columns-configurable="false" :show-pagination="false" :refreshable="false">
      <template #cell-id="{row}"><button class="ops-link" @click="originalOrder(row,row.id)">{{row.id}}</button></template>
     </MmProTable>
    </section>
    <p v-if="key==='copy-settlements'&&Number(selected.due)>0">{{t('分润全部归带单员。')}}</p>
    <p v-if="isLoss&&selected.phase==='已退出'">{{t('正式退出后，本轮剩余亏损终止结转。')}}</p>
    <div v-if="data?.inspectReceipt && data.reviewExecution && key==='copy-executions'&&['核查中','待核查'].includes(selected.status)" class="ops-review">
     <MmButton v-if="!reviewing" @click="reviewing=true">{{t('核查执行结果')}}</MmButton>
     <template v-else><MmButton @click="inspectReceipt">{{t('核对原请求')}}</MmButton><p v-if="receipt" role="status">{{t(receipt)}}</p>
      <label>{{t('核查说明')}}<textarea v-model="note" maxlength="300" rows="2"/></label>
      <p v-if="error" role="alert">{{t(error)}}</p><MmButton variant="primary" :disabled="!receipt || pending" @click="saveReview">{{t('保存核查记录')}}</MmButton>
     </template>
    </div>
    <section v-if="related.length"><h3>{{t('关联记录')}}</h3><ul><li v-for="link in related" :key="link.key"><button class="ops-link" @click="navigate(link.page,link.ref)">{{t(link.text)}} · {{link.ref}}</button></li></ul></section>
    <MmButton v-if="summary" @click="drill(selected)">{{t('查看用户明细')}}</MmButton>
   </article>
  </MmDrawer>
 </section>
</template>

<style scoped>
.ops-symbol{display:inline-flex;align-items:center}.ops-symbol img{width:20px;height:20px;border-radius:50%;margin-inline-end:5px}.ops-symbol small{color:var(--mm-color-text-muted)}.ops-hint{display:inline-flex;vertical-align:middle;margin-inline-start:3px}.ops{min-width:0;color:var(--mm-color-text,inherit)}.ops-link{padding:0;border:0;background:none;color:var(--mm-color-primary,#2877c6);cursor:pointer;font:inherit;text-align:start}.ops-link:hover{text-decoration:underline}.ops-detail h3{margin:20px 0 10px;font-size:var(--mm-font-size-md)}.ops-detail dl{display:grid;grid-template-columns:minmax(8em,auto) 1fr;gap:8px 16px;margin:0}.ops-detail dt{opacity:.75}.ops-detail dd{margin:0;overflow-wrap:anywhere}.ops-detail ul{list-style:none;margin:0;padding:0}.ops-detail li{margin:9px 0}.ops-review{margin:18px 0}.ops-review label{display:grid;gap:6px;margin:10px 0}.ops-review textarea{color:inherit;background:transparent;border:1px solid var(--mm-color-border,#94a3b8);border-radius:4px;padding:8px;font:inherit}.ops-review [role=alert]{color:var(--mm-color-danger,#b33535)}
</style>
