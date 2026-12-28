<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import type { Host } from '../copy-applications/preview'
import { MmTable, MmButton, MmDrawer, MmIcon, MmProTable, MmTag, MmTooltip } from '@work-gpt/6mm-ui'
import type { QueryBarField,QueryBarValue } from '../query-bar'
import type { TableSortState } from '../table'
import { emptyOrders, type CopyWorkspaceData } from './data'
import { reportRows } from './report-data'
import { choice,columnWidth,downloadTable,tableColumns,type Field } from './finance-view'
import { pages } from './navigation'

const props=defineProps<{host:Host;data?:CopyWorkspaceData;page:string}>()
const emit=defineEmits<{navigate:[page:string,ref?:string]}>()
const {locale}=useLocale()
const en=computed(()=>locale.value==='en-US')
const t=(zh:string,enLabel:string)=>en.value?enLabel:zh
const title=computed(()=>{const p=pages.find(x=>x.id===props.page)!;return t(p.name,p.en)})
const book=computed(()=>props.data?.orders ?? emptyOrders)
const draft=ref<QueryBarValue>({}), filters=ref<QueryBarValue>({})
const current=ref(1),size=ref(20),detail=ref(''),detailMetric=ref('')
const sort=ref<TableSortState>({key:'',order:null})
const rows=computed(()=>reportRows(book.value,props.page,filters.value,props.data?.people?.relations))
type Row=ReturnType<typeof reportRows>[number]
const sorted=computed(()=>{
 const {key,order}=sort.value
 if(!order)return rows.value
 return [...rows.value].sort((a,b)=>String(a[key as keyof Row]??'').localeCompare(String(b[key as keyof Row]??''),undefined,{numeric:true})*(order==='asc'?1:-1))
})
const visible=computed(()=>sorted.value.slice((current.value-1)*size.value,current.value*size.value))
const selected=computed(()=>rows.value.find(row=>row.id===detail.value))
const details=computed(()=>selected.value?.details.filter(d=>d.metrics.some(m=>m===detailMetric.value))??[])
const shares=computed(()=>props.page==='copy-share-report'), leaders=computed(()=>props.page==='copy-leader-report'),users=computed(()=>props.page==='copy-user-report')
const fields=computed<QueryBarField[]>(()=>{
 const list:QueryBarField[]=[{key:'interval',type:'segmented',label:t('统计粒度','Interval'),width:118,defaultValue:'day',options:[
  {value:'day',label:t('日报','Day')},{value:'month',label:t('月报','Month')}]}]
 if(props.host==='platform')list.push({key:'groupOwner',type:'segmented',label:t('统计视图','View'),width:140,defaultValue:'',options:[
  {value:'',label:t('汇总','Summary')},{value:'yes',label:t('按来源','By source')}]})
 list.push({...choice('business',t('业务','Product'),[['合约',t('合约','Futures')],['预测',t('预测','Prediction')]]),placeholder:t('全部业务','All products')})
 if(props.host==='platform'&&draft.value.groupOwner==='yes'){
  list.push(choice('ownerType',t('来源类型','Source type'),[['商户',t('商户','Merchant')],['白标',t('白标','White label')]]))
  const sources=[...Object.values(book.value).flat(),...props.data?.people?.relations??[]].filter(r=>!draft.value.ownerType||draft.value.ownerType===r.ownerType)
  list.push(choice('owner',t('来源名称','Source name'),[...new Map(sources.map(r=>[r.ownerId,r.ownerName])).entries()]))
 }
 if(users.value||leaders.value){const name=users.value?t('跟单用户UID','Follower UID'):t('带单员ID / UID / 昵称','Leader ID / UID / nickname')
  list.push({key:'keyword',type:'keyword',label:name,placeholder:name})}
 return list
})
const hints:Record<string,[string,string]>={
 traded:['按有效成交或下注的跟单订单去重。','Distinct copy orders with a fill or valid stake.'],
 net:['已结束跟单订单的净盈亏，含交易手续费和资金费，不含分润或浮动盈亏。','Net booked P&L after fees and funding, before profit sharing.'],
 paid:['按实际入账日期统计已付分润。','Paid shares are grouped by the actual posting date.'],
 exceptionBatches:['本期生成且当前处于结算异常的批次。','Batches created in this period that currently have a settlement exception.'],
}
const columns=computed(()=>{
 const month=filters.value.interval==='month'
 const spec:Field[]=[['period',month?'统计月份':'统计日期',month?'Report month':'Report date']]
 if(leaders.value)spec.push(['leaderId','带单员ID','Leader ID'],['leaderUid','UID','UID'],['nickname','带单昵称','Leader nickname'])
 if(users.value)spec.push(['uid','UID','UID'],['user','跟单详情','Copy details'])
 if(props.host==='platform'&&filters.value.groupOwner==='yes')spec.push(['ownerId','来源','Source'],['owner','来源名称','Source name'],['ownerType','来源类型','Source type'])
 spec.push(['business','业务','Product'])
 const finance:Field[]=[]
 if(filters.value.business!=='预测')finance.push(['volume','合约成交额(U)','Futures volume (U)'])
 if(filters.value.business!=='合约')finance.push(['stake','预测下注额(U)','Prediction stake (U)'])
 finance.push(['net','跟单交易净盈亏(U)','Net copy P&L (U)'],['fee','交易手续费(U)','Trading fees (U)'])
 if(filters.value.business!=='预测')finance.push(['funding','资金费净额(U)','Net funding (U)'])
 if(shares.value)spec.push(['dueBatches','应分润批次数','Batches due'],['dueUsers','应分润用户数','Users due'],['due','本次应分润(U)','Share due (U)'],['paid','实际入账分润(U)','Share paid (U)'],['recovery','历史亏损抵扣(U)','Loss recovery (U)'],['paidBatches','入账批次数','Paid batches'],['shareUsers','入账用户数','Paid users'],['exceptionBatches','异常批次数','Exception batches'])
 else if(leaders.value||users.value){
  spec.push(['joined','新增跟随','New subscriptions'],['cancelled','取消跟随','Ended subscriptions'])
  if(leaders.value)spec.push(['traders','交易用户','Trading users'])
  spec.push(['closed','已结束订单数','Closed orders'])
  if(users.value)spec.push(['invested','转入子账户(U)','Transfers in (U)'],['returned','子账户转回(U)','Transfers out (U)'])
  spec.push(...finance)
  if(leaders.value)spec.push(['leaderPnl','带单员交易净盈亏(U)','Leader net P&L (U)'])
  spec.push(['winRate',leaders.value?'跟单胜率':'交易胜率','Win rate'],['paid',leaders.value?'收到分润(U)':'已付分润(U)','Paid share (U)'])
 }else spec.push(['traders','交易用户','Trading users'],['leaders','交易带单员','Trading leaders'],['orders','跟单订单数','Copy orders'],['traded','有效交易订单数','Filled orders'],['closed','已结束订单数','Closed orders'],...finance,['tasks','执行次数','Executions'],['skipped','跳过次数','Skipped executions'],['pending','异常次数','Execution exceptions'])
 spec.push(['statStatus','统计状态','Report status'])
 return tableColumns(spec,en.value).map(c=>({...c,width:columnWidth(c.title,hints[c.key]?16:0),sortable:true}))
})
const visibleColumnKeys=ref<string[]>([])
watch(columns,cols=>{visibleColumnKeys.value=cols.map(c=>c.key)},{immediate:true})
const metrics=['orders','traded','closed','tasks','skipped','pending','dueBatches','paidBatches','exceptionBatches']
function query(q:QueryBarValue){
 filters.value={...q};current.value=1;detail.value=''
 if(q.groupOwner!=='yes'){delete filters.value.owner;delete filters.value.ownerType}
}
function update(q:QueryBarValue){
 if(q.groupOwner!==draft.value.groupOwner){q={...q,owner:'',ownerType:''}}
 if(q.ownerType!==draft.value.ownerType)q={...q,owner:''}
 draft.value=q
 if(q.interval!==filters.value.interval||q.groupOwner!==filters.value.groupOwner)query(q)
}
watch(()=>[props.host,props.page],()=>{draft.value={interval:'day',groupOwner:''};sort.value={key:'',order:null};query(draft.value)},{immediate:true})
function go(page:string,ref?:string){detail.value='';emit('navigate',page,ref)}
function inspect(row:Row,key:string){detail.value=row.id;detailMetric.value=key}
function exportRows(){const cols=columns.value.filter(c=>visibleColumnKeys.value.includes(c.key)&&c.key!=='user');downloadTable(title.value,cols,sorted.value)}
const detailTitle=computed(()=>({dueBatches:t('应分润批次明细','Batches due'),paidBatches:t('分润入账明细','Paid batches'),exceptionBatches:t('分润异常批次明细','Exception batches'),tasks:t('跟单执行明细','Executions'),skipped:t('跟单执行明细','Executions'),pending:t('跟单执行明细','Executions')}[detailMetric.value]??t('报表订单明细','Copy orders')))
</script>
<template>
 <MmTable v-if="!data?.orders" :aria-label="title" :data="[]"
    :columns="columns.filter(c => !['action','actions'].includes(c.key)).map(c => ({ ...c, sortable: false }))"
    :empty-text="locale === 'en-US' ? 'Not connected to the copy trading service' : '此功能尚未接入跟单服务'" />
  <section v-else class="cw-fin">
  <MmProTable keep-empty-header class="copy-full-list" :page-sizes="[20,50,100]" fill-height :key="page" :aria-label="title" :columns="columns" v-model:visible-column-keys="visibleColumnKeys" :data="visible" row-key="id" :total="rows.length" v-model:current-page="current" v-model:page-size="size"
   v-model:sort="sort" :filters="draft" @update:filters="update" :query-fields="fields" :inline-query-field-keys="fields.map(f=>f.key)" :auto-refreshable="false" @refresh="data?.refreshPage?.(page)" @query="query" @reset="query">
   <template v-for="(hint,key) in hints" :key="key" #[`header-${key}`]="{column}">{{column.title}}<MmTooltip :content="hint[en?1:0]" v-slot="{triggerAttrs}"><span v-bind="triggerAttrs" class="cw-hint" :aria-label="column.title" @click.stop><MmIcon name="circle-help" :size="12"/></span></MmTooltip></template>
   <template #toolbar-actions><MmButton size="sm" icon-only :title="t('导出','Export')" :aria-label="t('导出','Export')" @click="exportRows"><MmIcon name="download" :size="14"/></MmButton></template>
   <template v-for="metric in metrics" :key="metric" #[`cell-${metric}`]="{row}"><button v-if="row[metric]>0" class="cw-link" @click="inspect(row,metric)">{{row[metric]}}</button><span v-else>{{row[metric]}}</span></template>
   <template #cell-business="{row}"><MmTag round size="sm" :type="row.business==='合约'?'success':'default'">{{row.business==='合约'?t('合约','Futures'):t('预测','Prediction')}}</MmTag></template>
   <template #cell-statStatus="{row}"><MmTag round size="sm" :type="row.statStatus==='统计中'?'warning':'default'">{{row.statStatus==='统计中'?t('统计中','In progress'):t('已汇总','Completed')}}</MmTag></template>
   <template #cell-nickname="{row}"><button class="cw-link" @click="go('copy-leaders',row.leaderId+':'+row.business)">{{row.nickname}}</button></template>
   <template #cell-user="{row}"><button class="cw-link" @click="go('copy-follow-accounts',row.uid)">{{t('跟单详情','Copy details')}}</button></template>
   <template v-for="key in ['uid','leaderUid']" :key="key" #[`cell-${key}`]="{row}"><button v-if="data?.openUserProfile" class="cw-link" @click="data.openUserProfile(row[key])">{{row[key]}}</button><span v-else>{{row[key]}}</span></template>
  </MmProTable>
  <MmDrawer :model-value="!!selected" :title="detailTitle" size="min(780px,96vw)" @update:model-value="v=>{if(!v)detail=''}">
   <template v-if="selected"><p>{{selected.period}} · {{details.length}} {{t('条','records')}}</p>
    <MmProTable keep-empty-header :columns="tableColumns([['id','编号','ID',155],['uid','UID','UID'],['product','业务 / 玩法','Product'],['status','状态','Status'],['time','归集时间','Report time',160]],en)" :data="details" row-key="id" :columns-configurable="false" :show-pagination="false" :refreshable="false">
     <template #cell-id="{row}"><button class="cw-link" @click="row.page==='copy-follow-orders' && data?.openRelated ? data.openRelated('trade-order',row.id,row) : go(row.page,row.id)">{{row.id}}</button></template>
    </MmProTable>
   </template>
  </MmDrawer>
 </section>
</template>
<style src="./finance.css"></style>
