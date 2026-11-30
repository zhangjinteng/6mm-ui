<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import type { Host } from '../copy-applications/preview'
import { MmProTable } from '../pro-table'
import { MmButton } from '../button'
import { MmTag } from '../tag'
import { MmDrawer } from '../drawer'
import type { QueryBarField,QueryBarValue } from '../query-bar'
import { useBook } from './session-book'
import { reportRows } from './report-data'
import { choice,downloadTable,tableColumns,type Field } from './finance-view'
import { pages } from './navigation'

const props=defineProps<{host:Host;page:string}>()
const emit=defineEmits<{navigate:[page:string,ref?:string]}>()
const {locale}=useLocale()
const en=computed(()=>locale.value==='en-US')
const t=(zh:string,enLabel:string)=>en.value?enLabel:zh
const tabs=pages.filter(p=>p.screen==='reports')
const title=computed(()=>{const p=tabs.find(x=>x.id===props.page)!;return t(p.name,p.en)})
const book=useBook(()=>props.host)
const draft=ref<QueryBarValue>({}), filters=ref<QueryBarValue>({})
const current=ref(1),size=ref(20),detail=ref('')
const rows=computed(()=>reportRows(book.value,props.page,filters.value))
const visible=computed(()=>rows.value.slice((current.value-1)*size.value,current.value*size.value))
const selected=computed(()=>rows.value.find(row=>row.id===detail.value))
const shares=computed(()=>props.page==='copy-share-report')
const fields=computed<QueryBarField[]>(()=>[
  {key:'dates',type:'date-range',label:t('统计日期','Date range')},
  choice('interval',t('统计粒度','Interval'),[['day',t('按日','Day')],['month',t('按月','Month')]]),
  choice('business',t('业务','Product'),[['合约',t('合约','Futures')],['预测',t('预测','Prediction')]]),
  ...(props.host==='platform'?[choice('owner',t('归属名称','Owner'),[...new Map(book.value.followOrders.map(r=>[r.ownerId,r.ownerName])).entries()])]:[]),
  {key:'keyword',type:'keyword',label:t('搜索','Search'),placeholder:t('用户 UID / 带单员','User UID / lead trader')},
])
const columns=computed(()=>{
  const spec:Field[]=[['period','统计周期','Period']]
  if(props.host==='platform') spec.push(['owner','归属名称','Owner'])
  if(props.page==='copy-leader-report') spec.push(['identity','带单员 / UID','Leader / UID',172])
  if(props.page==='copy-user-report') spec.push(['identity','跟单用户 UID','Follower UID'])
  spec.push(['business','业务','Product'],['users','跟单人数','Followers'])
  if(shares.value) spec.push(['batches','结算批次','Batches'],['recovery','弥补亏损(U)','Loss recovery (U)'],['due','应分润(U)','Due (U)'],['paid','实际入账(U)','Paid (U)'])
  else spec.push(['orders','跟单订单数','Copy orders'],['closed','已结束订单','Closed orders'],['volume','合约成交额(U)','Futures volume (U)'],
    ['stake','预测下注额(U)','Prediction stake (U)'],['net','已实现净盈亏(U)','Realized net P&L (U)'],['winRate','胜率','Win rate'],
    ['skipped','执行跳过','Skipped'],['pending','待核查','Pending review'])
  return tableColumns(spec,en.value)
})
function query(q:QueryBarValue){filters.value={...q};current.value=1;detail.value=''}
watch(()=>[props.host,props.page],()=>{draft.value={interval:'day'};query(draft.value)},{immediate:true})
function go(page:string,ref?:string){detail.value='';emit('navigate',page,ref)}
</script>
<template>
  <section class="cw-fin"><header><h1>{{title}}</h1><MmTag type="info">{{t('示例预览','Preview data')}}</MmTag></header>
    <nav class="cw-actions" :aria-label="t('跟单报表','Copy trading reports')">
      <MmButton v-for="tab in tabs" :key="tab.id" size="sm" :variant="tab.id===page?'primary':'default'" @click="go(tab.id)">{{t(tab.name,tab.en)}}</MmButton>
    </nav>
    <MmProTable :aria-label="title" :columns="columns" :data="visible" row-key="id" :total="rows.length" v-model:current-page="current" v-model:page-size="size"
      v-model:filters="draft" :query-fields="fields" :refreshable="false" :auto-refreshable="false" @query="query" @reset="query">
      <template #toolbar-actions><MmButton size="sm" @click="downloadTable(title,columns,rows)">{{t('导出','Export')}}</MmButton></template>
      <template #cell-period="{row}"><button class="cw-link" @click="detail=row.id">{{row.period}}</button></template>
    </MmProTable>
    <MmDrawer :model-value="!!selected" :title="title+' · '+(selected?.period||'')" size="min(680px,96vw)" @update:model-value="v=>{if(!v) detail=''}">
      <template v-if="selected"><dl class="cw-dl"><template v-for="col in columns" :key="col.key"><dt>{{col.title}}</dt><dd>{{selected[col.key as keyof typeof selected]}}</dd></template></dl>
        <h3>{{t('关联明细','Source records')}}</h3><ul><li v-for="r in selected.details" :key="r.id"><button class="cw-link" @click="go(r.page,r.id)">{{r.id}}</button> · {{r.time}}</li></ul>
      </template>
    </MmDrawer>
  </section>
</template>
<style src="./finance.css"></style>
