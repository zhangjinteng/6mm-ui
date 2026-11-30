<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import type { Host } from '../copy-applications/preview'
import { MmProTable } from '../pro-table'
import { MmTag } from '../tag'
import { MmButton } from '../button'
import { MmDrawer } from '../drawer'
import type { QueryBarField,QueryBarValue } from '../query-bar'
import { useBook } from './session-book'
import { usePeople } from './people-model'
import { accountSnapshots } from './asset-data'
import { choice,tableColumns,downloadTable,type Field } from './finance-view'
const props=defineProps<{host:Host;page:string;reference?:string}>()
const emit=defineEmits<{navigate:[page:string,ref?:string]}>()
const {locale}=useLocale(), english=computed(()=>locale.value==='en-US')
const t=(zh:string,en:string)=>english.value?en:zh
const follows=computed(()=>props.page==='asset-follow-subaccounts')
const title=computed(()=>follows.value?t('跟单子账户','Copy subaccounts'):t('带单子账户','Lead subaccounts'))
const people=usePeople(), book=useBook(()=>props.host)
const records=computed(()=>accountSnapshots(people,book.value,props.host,follows.value))
const draft=ref<QueryBarValue>({}), filters=ref<QueryBarValue>({})
const current=ref(1), size=ref(20), selectedId=ref('')
const selected=computed(()=>records.value.find(r=>r.account===selectedId.value))
const spec=computed<Field[]>(()=>[
  ['executionUid','子账户编号','Execution UID',118],['account','账户编号','Account',118],['uid','主账户 UID','Owner UID',116],
  ...(props.host==='platform'?[['ownerType','归属类型','Owner type'],['ownerName','归属名称','Owner name']] as Field[]:[]),
  ['nickname','带单员','Leader'],['type','账户类型','Wallet type'],['equity','账户权益(U)','Equity (U)'],
  ['balance','钱包余额(U)','Wallet balance (U)'],['available','可用资金(U)','Available (U)'],['occupied','交易占用(U)','Trading allocation (U)'],
  ['reserve','分润预留(U)','Share reserve (U)'],['status','业务状态','Business status'],
])
const columns=computed(()=>tableColumns(spec.value,english.value))
const fields=computed<QueryBarField[]>(()=>[
  {key:'key',label:t('搜索','Search'),type:'keyword',placeholder:t('账户编号 / UID / 带单员','Account / UID / leader')},
  choice('business',t('业务','Product'),[['合约',t('合约','Futures')],['预测',t('预测','Prediction')]]),
  ...(props.host==='platform'?[choice('ownerName',t('归属名称','Owner'),[...new Set(records.value.map(x=>x.ownerName))].map(x=>[x,x]))]:[]),
])
const filtered=computed(()=>records.value.filter(row=>{
  const q=String(filters.value.key||'').trim().toLowerCase()
  return (!q||[row.account,row.executionUid,row.uid,row.nickname,row.leaderId].some(x=>x.toLowerCase().includes(q)))
    &&(!filters.value.business||row.business===filters.value.business)&&(!filters.value.ownerName||row.ownerName===filters.value.ownerName)
}))
const visible=computed(()=>filtered.value.slice((current.value-1)*size.value,current.value*size.value))
function query(q:QueryBarValue){filters.value={...q};current.value=1}
watch(()=>[props.host,props.page,props.reference],()=>{draft.value={};query({});selectedId.value=props.reference||''},{immediate:true})
function go(page:string,reference:string){selectedId.value='';emit('navigate',page,reference)}
</script>
<template>
  <section class="cw-fin"><header><h1>{{title}}</h1><MmTag type="info">{{t('示例预览','Preview data')}}</MmTag></header>
    <MmProTable :aria-label="title" :columns="columns" :data="visible" row-key="account" :total="filtered.length" v-model:current-page="current"
      v-model:page-size="size" v-model:filters="draft" :query-fields="fields" :refreshable="false" :auto-refreshable="false" @query="query" @reset="query">
      <template #toolbar-actions><MmButton size="sm" @click="downloadTable(title,columns,filtered)">{{t('导出','Export')}}</MmButton></template>
      <template #cell-account="{row}"><button class="cw-link" @click="selectedId=row.account">{{row.account}}</button></template>
    </MmProTable>
    <MmDrawer :model-value="!!selected" :title="title+' · '+(selected?.account||'')" size="min(680px,96vw)" @update:model-value="v=>{if(!v) selectedId=''}">
      <template v-if="selected"><dl class="cw-dl"><template v-for="c in columns" :key="c.key"><dt>{{c.title}}</dt><dd>{{selected[c.key as keyof typeof selected]}}</dd></template>
        <dt>{{t('持仓保证金(U)','Position margin (U)')}}</dt><dd>{{selected.margin}}</dd>
        <dt>{{t('待开奖本金(U)','Unsettled stake (U)')}}</dt><dd>{{selected.unsettled}}</dd>
        <dt>{{t('浮动盈亏(U)','Unrealized P&L (U)')}}</dt><dd>{{selected.floating}}</dd></dl>
        <div class="cw-actions">
          <MmButton @click="go('asset-copy-ledger',selected.account)">{{t('查看资金流水','View ledger')}}</MmButton>
          <MmButton @click="go(follows?'copy-follow-accounts':'copy-leaders',selected.personRef)">{{follows?t('查看跟随关系','Subscription'):t('查看带单员','Lead trader')}}</MmButton>
        </div>
      </template>
    </MmDrawer>
  </section>
</template>
<style src="./finance.css"></style>
