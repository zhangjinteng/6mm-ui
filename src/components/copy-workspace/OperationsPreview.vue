<script setup lang="ts">
import { computed, onDeactivated, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { MmButton } from '../button'
import { MmTag } from '../tag'
import { MmDrawer } from '../drawer'
import { MmProTable } from '../pro-table'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import type { TableSortState } from '../table'
import type { Host } from '../copy-applications/preview'
import { useBook } from './session-book'
import { operationPages, selectOperationRows, type OperationPage, type OperationRow } from './operations-data'
import { columnKeys, fieldLabel, lossWindow, summarizeLosses, titles, translate } from './operations-view'

const props=defineProps<{host:Host;page:string;reference?:string}>()
const emit=defineEmits<{navigate:[page:string,reference?:string]}>()
const {locale}=useLocale()
const t=(v:unknown)=>translate(v,locale.value)
const key=computed(()=>props.page as OperationPage)
const title=computed(()=>t(titles[key.value]))
const platform=computed(()=>props.host==='platform')
const book=useBook(()=>props.host)
const isLoss=computed(()=>key.value==='copy-exit-losses')
const isOrder=computed(()=>key.value==='copy-lead-orders'||key.value==='copy-follow-orders')
const all=computed(()=>book.value[operationPages[key.value]]??[])
const lossView=ref<'leaders'|'users'>('leaders')
const summary=computed(()=>isLoss.value&&lossView.value==='leaders')
const draft=ref<QueryBarValue>({}), filters=ref<QueryBarValue>({})
const pageNumber=ref(1),size=ref(20),sort=ref<TableSortState>({key:'',order:null})
const selected=ref<OperationRow>(),reviewing=ref(false),note=ref(''),receipt=ref(''),error=ref('')
const colTitle=(k:string)=>t(fieldLabel(k,key.value))
const keys=computed(()=>columnKeys(key.value,summary.value,platform.value))
const columns=computed(()=>keys.value.map(k=>({key:k,title:colTitle(k),width:k==='time'?170:k==='reason'?235:k==='uid'||k==='leaderUid'?120:Math.max(108,Math.min(222,colTitle(k).length*(locale.value==='en-US'?8:14)+36)),sortable:true,formatter:(v:unknown)=>t(v)||'—'})))
const opt=(k:string,label:string,options?:string[]):QueryBarField=>({key:k,label:t(label),type:'select',clearable:true,options:(options??[...new Set(all.value.map(r=>r[k]).filter(Boolean))]).map(value=>({label:t(value),value}))})
const fields=computed<QueryBarField[]>(()=>[
 {key:'keyword',label:t('搜索'),type:'keyword',placeholder:t('订单、账户或用户编号'),width:220},
 opt('business','业务'), ...(isOrder.value||key.value==='copy-executions'?[opt('product','业务／玩法'),opt('symbol','交易对')]:[]),
 ...(isLoss.value?[opt('condition','亏损情况',['当前有待补亏损','期间有新增亏损','期间有亏损退出','当前已无待补亏损'])]:[opt('status',fieldLabel('status',key.value))]),
 ...(isOrder.value||isLoss.value?[opt('phase',fieldLabel('phase',key.value))]:[]),
 ...(key.value==='copy-share-ledger'?[opt('entry','资金动作')]:[]),
 {key:'uid',label:'UID',type:'keyword'}, {key:'leader',label:t('带单员'),type:'keyword'}, {key:'account',label:t('所属账户'),type:'keyword'},
 ...(platform.value?[opt('ownerType','归属类型'),opt('ownerName','归属名称')]:[]),{key:'date',label:t('时间范围'),type:'date-range'},
])
const userRows=computed(()=>{
 if(!isLoss.value) return selectOperationRows(all.value,filters.value)
 const {date,condition,...rest}=filters.value
 const filtered=selectOperationRows(lossWindow(all.value,book.value.settlements,date),rest)
 return filtered.filter(r=>condition==='当前有待补亏损'?Number(r.remaining)>0:condition==='期间有新增亏损'?Number(r.added)>0:condition==='期间有亏损退出'?Number(r.terminated)>0:condition==='当前已无待补亏损'?Number(r.remaining)===0:true)
})
const filtered=computed(()=>{
 const rows=summary.value?summarizeLosses(userRows.value):userRows.value
 const {key:k,order}=sort.value
 if(!order)return rows
 return [...rows].sort((a,b)=>String(a[k]??'').localeCompare(String(b[k]??''),undefined,{numeric:true})*(order==='asc'?1:-1))
})
const visible=computed(()=>filtered.value.slice((pageNumber.value-1)*size.value,pageNumber.value*size.value))
function query(value:QueryBarValue){filters.value={...value};pageNumber.value=1}
function close(){selected.value=undefined;reviewing.value=false;note.value='';receipt.value='';error.value=''}
onDeactivated(close)
function navigate(page:string,reference:string){close();emit('navigate',page,reference)}
function open(row:OperationRow){close();selected.value=row}
function lossTab(v:'leaders'|'users'){close();lossView.value=v;pageNumber.value=1;sort.value={key:'',order:null}}

watch(()=>[props.host,props.page,props.reference],()=>{
 close();draft.value={};query({});size.value=20;lossView.value='leaders';sort.value={key:'',order:null}
 const target=props.reference?.trim();if(!target)return
 const row=all.value.find(r=>r.id===target)
 if(row){if(isLoss.value)lossView.value='users';open(row);return}
 if(isLoss.value)lossView.value='users'
 const field=/^(LEAD|COPY)\d+$|^SHARE-LDR\d+$/.test(target)?'account':'keyword'
 draft.value={[field]:target};query(draft.value)
},{immediate:true})
watch(()=>[filtered.value.length,size.value],()=>{pageNumber.value=Math.min(pageNumber.value,Math.max(1,Math.ceil(filtered.value.length/size.value)))})
function exportCsv(){
 const quote=(v:string)=>'"'+v.replace(/^[=+@]/,"'$&").replaceAll('"','""')+'"'
 const rows=[keys.value.map(colTitle),...filtered.value.map(r=>keys.value.map(k=>t(r[k])))]
 const url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(c=>c.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download=`${title.value}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
const labelKeys=computed(()=>{
 const row=selected.value;if(!row)return []
 const common=['id','uid',...(platform.value?['ownerType','ownerName']:[]),'nickname','business','account','relation']
 const section=(name:string,keys:string[])=>({name,keys:keys.filter(k=>row[k]!==undefined&&row[k]!=='')})
 if(summary.value)return [section('基本信息',['leaderUid','nickname',...(platform.value?['ownerType','ownerName']:[])]),section('亏损变动',['currentUsers','added','recovered','terminated','remaining','exitUsers','time'])]
 if(isOrder.value)return [section('基本信息',[...common,'role','contractVersion','time','end']),section('订单与成交',['product','symbol','status','direction','amount','volume','fee','pnl','floating','leverage','quantity','price','position','fill','round','period','grid','estimatedOdds','odds'])]
 if(key.value==='copy-executions')return [section('基本信息',[...common,'product','symbol','time']),section('执行记录',['signal','request','plan','status','reason','review','evidence'])]
 if(key.value==='copy-settlements')return [section('基本信息',[...common,'trigger','status','periodStart','time']),section('分润计算',['opening','net','recovery','billable','rate','rateBasis','due','reserved','actual','remaining','reason'])]
 if(isLoss.value)return [section('基本信息',[...common,'phase','status','time']),section('亏损变动',['added','recovered','terminated','remaining'])]
 return [section('基本信息',[...common,'time']),section('资金明细',['entry','transfer','amount','before','after','status'])]
})
type Related={page:string;ref:string;text:string;key:string}
const related=computed<Related[]>(()=>{
 const r=selected.value;if(!r)return []
 const links:Related[]=[]
 function add(page:string,ref:string,text:string){if(ref&&!links.some(x=>x.page===page&&x.ref===ref))links.push({page,ref,text,key:page+ref})}
 if(summary.value)return links
 const orderPage=(id:string)=>id.startsWith('LO-')?'copy-lead-orders':'copy-follow-orders'
 add('copy-leaders',r.leaderId+':'+r.business,'查看带单员')
 if(r.relation)add('copy-follow-accounts',r.relation,'查看本轮订阅')
 if(/^COPY|^LEAD/.test(r.account))add(r.account.startsWith('LEAD')?'asset-lead-subaccounts':'asset-follow-subaccounts',r.account,'查看子账户')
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
  book.value.losses.filter(e=>e.events.split(',').includes(r.id)).forEach(e=>add('copy-exit-losses',e.id,'查看本笔待补亏损'))
 }
 if(r.settlement)add('copy-settlements',r.settlement,'查看结算单')
 if(isLoss.value)r.events.split(',').forEach(id=>add('copy-settlements',id,'查看结算单'))
 return links
})
const drawerTitle=computed(()=>t(isOrder.value?'订单详情':isLoss.value?'亏损详情':key.value==='copy-executions'?'跟单执行详情':key.value==='copy-settlements'?'结算详情':'资金明细'))
function drill(row:OperationRow){lossTab('users');draft.value={...filters.value,leader:row.leaderId};query(draft.value)}
function inspectReceipt(){const row=selected.value;if(row)receipt.value=Number(row.leaderId.slice(3))%2?'交易方尚未返回最终结果':'交易方确认未成交'}
function saveReview(){
 const r=selected.value;if(!r||!receipt.value)return
 if(!note.value.trim()){error.value='请填写核查说明';return}
 r.evidence=receipt.value;r.review=note.value.trim();r.status=receipt.value==='交易方确认未成交'?'已核查':'核查中'
 if(r.status==='已核查'){
  r.reason=r.evidence
  const src=book.value.leadOrders.find(o=>o.id===r.sourceOrder);if(src)src.unresolved=String(book.value.executions.filter(e=>e.sourceOrder===src.id&&['待核查','核查中'].includes(e.status)).length)
 }
 reviewing.value=false;note.value='';receipt.value='';error.value=''
}
function statusType(value:string){return /不足|异常/.test(value)?'danger':/待|核查中|持仓|预留/.test(value)?'warning':/到账|入账|已生成|中奖|已抵扣/.test(value)?'success':'info'}
</script>

<template>
 <section class="ops">
  <header><h1>{{title}}</h1><MmTag type="info">{{t('示例预览')}}</MmTag></header>
  <div v-if="isLoss" class="ops-tabs" role="group" :aria-label="title">
   <MmButton :variant="summary?'primary':'default'" :aria-pressed="summary" @click="lossTab('leaders')">{{t('带单员汇总')}}</MmButton>
   <MmButton :variant="!summary?'primary':'default'" :aria-pressed="!summary" @click="lossTab('users')">{{t('用户明细')}}</MmButton>
  </div>
  <MmProTable :key="key + ':' + lossView" :aria-label="title" :columns="columns" :data="visible" :total="filtered.length" row-key="id"
   v-model:current-page="pageNumber" v-model:page-size="size" v-model:filters="draft" v-model:sort="sort"
   :query-fields="fields" :inline-query-field-keys="['keyword','business',isLoss?'condition':'status']" :auto-refreshable="false" :refreshable="false" max-height="64vh" @query="query" @reset="query">
   <template #toolbar-actions><MmButton size="sm" @click="exportCsv">{{t('导出')}}</MmButton></template>
   <template #cell-id="{row}"><button class="ops-link" @click="open(row)">{{row.id}}</button></template>
   <template #cell-uid="{row}"><button v-if="isLoss" class="ops-link" @click="open(row)">{{row.uid}}</button><span v-else>{{row.uid}}</span></template>
   <template #cell-leaderUid="{row}"><button class="ops-link" @click="open(row)">{{row.leaderUid}}</button></template>
   <template #cell-nickname="{row}"><button class="ops-link" @click="summary?open(row):navigate('copy-leaders',row.leaderId+':'+row.business)">{{row.nickname}}</button></template>
   <template #cell-status="{row}"><MmTag :type="statusType(row.status)">{{t(row.status)}}</MmTag></template>
   <template #cell-sourceOrder="{row}"><button class="ops-link" @click="navigate('copy-lead-orders',row.sourceOrder)">{{row.sourceOrder}}</button></template>
   <template #cell-followOrder="{row}"><button v-if="row.followOrder" class="ops-link" @click="navigate('copy-follow-orders',row.followOrder)">{{row.followOrder}}</button><span v-else>{{t(row.status==='已跳过'||row.evidence==='交易方确认未成交'?'未生成订单':'待原请求确认')}}</span></template>
   <template #cell-relation="{row}"><button class="ops-link" @click="navigate('copy-follow-accounts',row.relation)">{{row.relation}}</button></template>
   <template #cell-counts="{row}"><button class="ops-link" @click="navigate('copy-executions',row.id)">{{row.counts}}</button></template>
   <template #cell-currentUsers="{row}"><button class="ops-link" @click="drill(row)">{{row.currentUsers}}</button></template>
   <template #cell-remaining="{row}"><button class="ops-link" @click="summary?drill(row):open(row)">{{row.remaining}}</button></template>
  </MmProTable>
  <MmDrawer :model-value="!!selected" :title="drawerTitle" size="min(720px, 96vw)" @update:model-value="v=>{if(!v)close()}">
   <article v-if="selected" class="ops-detail">
    <section v-for="group in labelKeys" :key="group.name"><h3>{{t(group.name)}}</h3><dl><template v-for="k in group.keys" :key="k"><dt>{{colTitle(k)}}</dt><dd>{{t(selected[k])}}</dd></template></dl></section>
    <p v-if="key==='copy-settlements'&&Number(selected.due)>0">{{t('分润全部归带单员。')}}</p>
    <p v-if="isLoss&&selected.phase==='已退出'">{{t('正式退出后，本轮剩余亏损终止结转。')}}</p>
    <div v-if="key==='copy-executions'&&['核查中','待核查'].includes(selected.status)" class="ops-review">
     <MmButton v-if="!reviewing" @click="reviewing=true">{{t('核查执行结果')}}</MmButton>
     <template v-else><MmButton @click="inspectReceipt">{{t('核对原请求')}}</MmButton><p v-if="receipt" role="status">{{t(receipt)}}</p>
      <label>{{t('核查说明')}}<textarea v-model="note" maxlength="300" rows="2"/></label>
      <p v-if="error" role="alert">{{t(error)}}</p><MmButton variant="primary" :disabled="!receipt" @click="saveReview">{{t('保存核查记录')}}</MmButton>
     </template>
    </div>
    <section v-if="related.length"><h3>{{t('关联记录')}}</h3><ul><li v-for="link in related" :key="link.key"><button class="ops-link" @click="navigate(link.page,link.ref)">{{t(link.text)}} · {{link.ref}}</button></li></ul></section>
    <MmButton v-if="summary" @click="drill(selected)">{{t('查看用户明细')}}</MmButton>
   </article>
  </MmDrawer>
 </section>
</template>

<style scoped>
.ops{min-width:0;color:var(--mm-color-text,inherit)}.ops header,.ops-tabs{display:flex;align-items:center;gap:12px;margin-bottom:14px}.ops h1{margin:0;font-size:20px}.ops-link{padding:0;border:0;background:none;color:var(--mm-color-primary,#2877c6);cursor:pointer;font:inherit;text-align:start}.ops-link:hover{text-decoration:underline}.ops-detail h3{margin:20px 0 10px;font-size:15px}.ops-detail dl{display:grid;grid-template-columns:minmax(8em,auto) 1fr;gap:8px 16px;margin:0}.ops-detail dt{opacity:.75}.ops-detail dd{margin:0;overflow-wrap:anywhere}.ops-detail ul{list-style:none;margin:0;padding:0}.ops-detail li{margin:9px 0}.ops-review{margin:18px 0}.ops-review label{display:grid;gap:6px;margin:10px 0}.ops-review textarea{color:inherit;background:transparent;border:1px solid var(--mm-color-border,#94a3b8);border-radius:4px;padding:8px;font:inherit}.ops-review [role=alert]{color:var(--mm-color-danger,#b33535)}
</style>
