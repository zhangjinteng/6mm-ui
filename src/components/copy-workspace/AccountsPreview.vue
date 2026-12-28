<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import type { Host } from '../copy-applications/preview'
import { MmTable, MmButton, MmDrawer, MmIcon, MmProTable, MmTag } from '@work-gpt/6mm-ui'
import type { QueryBarField,QueryBarValue } from '../query-bar'
import type { TableSortState } from '../table'
import type { CopyWorkspaceData } from './data'
import { choice,tableColumns,downloadTable,type Field } from './finance-view'
const props=defineProps<{host:Host;data?:CopyWorkspaceData;page:string;reference?:string}>()
const emit=defineEmits<{navigate:[page:string,ref?:string]}>()
const {locale}=useLocale(), english=computed(()=>locale.value==='en-US')
const t=(zh:string,en:string)=>english.value?en:zh
const follows=computed(()=>props.page==='asset-follow-subaccounts')
const platform=computed(()=>props.host==='platform')
const title=computed(()=>follows.value?t('跟单子账户','Copy subaccounts'):t('带单子账户','Lead subaccounts'))
const records=computed(()=>props.data?.accounts?.(follows.value) ?? [])
const draft=ref<QueryBarValue>({}), filters=ref<QueryBarValue>({})
const current=ref(1), size=ref(20), selectedId=ref('')
const sort=ref<TableSortState>({key:'',order:null})
const selected=computed(()=>records.value.find(r=>r.account===selectedId.value))
const movements=computed(()=>props.data?.orders?.ledger.filter(e=>e.account===selectedId.value)??[])
const spec=computed<Field[]>(()=>[
  ['executionUid','子账户编号','Subaccount ID',110],['account','账户编号','Account',134],['uid','UID','UID',96],
  ...(platform.value?[['ownerType','归属类型','Owner type'],['ownerName','归属名称','Owner name']] as Field[]:[]),
  ['nickname','带单员','Leader'],['type','账户类型','Wallet type'],['balance','账户余额(U)','Wallet balance (U)'],['equity','账户权益(U)','Equity (U)'],
  ['available','可用余额(U)','Available (U)'],['occupied','交易占用(U)','Trading allocation (U)'],['frozen','人工冻结(U)','Manual freeze (U)'],
  ...(follows.value?[['reserve','分润预留(U)','Share reserve (U)']] as Field[]:[]),['accountStatus','账户状态','Account status'],
])
const columns=computed(()=>[...tableColumns(spec.value,english.value).map(c=>({...c,sortable:true,formatter:(v:unknown)=>String(v??'—')})),
  {key:'action',title:t('操作','Actions'),width:56,align:'center' as const,fixed:'right' as const}])
function options(key:string){return [...new Set(records.value.map(r=>r[key]).filter(Boolean))].map(v=>[v,v] as const)}
const fields=computed<QueryBarField[]>(()=>{
  const types=[['资金账户',t('资金账户','Funding')],['合约账户',t('合约账户','Futures')]] as const
  const type=choice('type',t('账户类型','Account type'),types)
  const scoped:QueryBarField[]=platform.value?[
    {key:'ownerType',type:'segmented',label:t('归属类型','Owner type'),defaultValue:'',width:150,
      options:[{value:'',label:t('全部','All')},{value:'商户',label:t('商户','Merchant')},{value:'白标',label:t('白标','White label')}]},
    choice('ownerName',t('归属名称','Owner name'),options('ownerName'))]:[]
  return [platform.value?{...type,type:'segmented',defaultValue:'',width:194,options:[{value:'',label:t('全部','All')},...types.map(([value,label])=>({value,label}))]}:type,
    ...scoped,{key:'uid',label:'UID',type:'keyword',placeholder:'UID',width:115},
    {key:'key',label:t('搜索','Search'),type:'keyword',placeholder:t('子账户 / 账户编号 / 带单员','Subaccount / account / leader')},
    {key:'leader',label:t('带单员','Leader'),type:'keyword',placeholder:t('带单员ID / 昵称','Leader ID / nickname')},
    choice('accountStatus',t('账户状态','Account status'),options('accountStatus'))]
})
const filtered=computed(()=>{
  const match=(text:string|undefined,q:unknown)=>String(text??'').toLowerCase().includes(String(q??'').trim().toLowerCase())
  const rows=records.value.filter(row=>Object.entries(filters.value).every(([k,v])=>{
    if(!v)return true
    if(k==='key')return ['account','executionUid','uid','nickname','leaderId'].some(k=>match(row[k],v))
    if(k==='leader')return ['nickname','leaderId'].some(k=>match(row[k],v))
    return row[k]===v
  }))
  const {key,order}=sort.value
  return order?rows.sort((a,b)=>String(a[key]??'').localeCompare(String(b[key]??''),undefined,{numeric:true})*(order==='asc'?1:-1)):rows
})
const visible=computed(()=>filtered.value.slice((current.value-1)*size.value,current.value*size.value))
function query(q:QueryBarValue){filters.value={...q};current.value=1}
function update(q:QueryBarValue){
 draft.value=q
 if(platform.value)for(const key of ['type','ownerType'])if(filters.value[key]!==q[key]){filters.value={...filters.value,[key]:q[key]};current.value=1}
}
watch(()=>[props.host,props.page,props.reference],()=>{draft.value={};query({});sort.value={key:'',order:null};selectedId.value=props.reference||''},{immediate:true})
function ledger(){const id=selectedId.value;selectedId.value='';emit('navigate','asset-copy-ledger',id)}
const detailFields=computed<Field[]>(()=>[
 ['uid','用户UID','User UID'],['nickname','带单员','Leader'],['type','账户类型','Wallet type'],['currency','币种','Currency'],
 ...spec.value.filter(c=>['balance','equity','available'].includes(c[0])),
 ...(selected.value?.type==='合约账户'?[['margin','持仓保证金(U)','Position margin (U)'],['orderHold','委托占用(U)','Order hold (U)'],['floating','未实现盈亏(U)','Unrealized P&L (U)']] as Field[]:[['unsettled','待开奖本金(U)','Unsettled stake (U)']] as Field[]),
 ...spec.value.filter(c=>['frozen','reserve'].includes(c[0])),
])
</script>
<template>
  <MmTable v-if="!data?.accounts" :aria-label="title" :data="[]"
    :columns="columns.filter(c => host !== 'merchant' || !['action','actions'].includes(c.key)).map(c => ({ ...c, sortable: false }))"
    :empty-text="locale === 'en-US' ? 'Not connected to the copy trading service' : '此功能尚未接入跟单服务'" />
  <section v-else class="cw-fin">
    <MmProTable keep-empty-header class="copy-full-list" :page-sizes="[20,50,100]" :columns-configurable="false" fill-height :aria-label="title" :columns="columns" :data="visible" row-key="account" :total="filtered.length" v-model:current-page="current"
      v-model:page-size="size" v-model:sort="sort" :filters="draft" @update:filters="update" :query-fields="fields" :inline-query-field-keys="fields.map(f=>f.key)" :auto-refreshable="false" @refresh="data?.refreshPage?.(page)" @query="query" @reset="query">
      <template #toolbar-actions>
       <MmButton v-if="data?.openRelated" icon-only size="sm" :title="t('查看对应划转记录','View transfers')" :aria-label="t('查看对应划转记录','View transfers')" @click="data.openRelated('asset-transfers','',{accountRole:title})"><MmIcon name="arrow-left-right" :size="14"/></MmButton>
       <MmButton icon-only size="sm" :title="t('导出','Export')" :aria-label="t('导出','Export')" @click="downloadTable(title,columns.filter(c=>c.key!=='action'),filtered)"><MmIcon name="download" :size="14"/></MmButton>
      </template>
      <template #cell-ownerType="{row}"><MmTag round size="sm" :type="row.ownerType==='商户'?'warning':'primary'">{{row.ownerType}}</MmTag></template>
      <template #cell-accountStatus="{row}"><MmTag v-if="row.accountStatus" round size="sm" :type="row.accountStatus==='正常'?'success':'warning'">{{row.accountStatus}}</MmTag><span v-else>—</span></template>
      <template #cell-account="{row}"><button class="cw-link" @click="selectedId=row.account">{{row.account}}</button></template>
      <template #cell-uid="{row}"><button v-if="data?.openUserProfile" class="cw-link" @click="data.openUserProfile(row.uid)">{{row.uid}}</button><span v-else>{{row.uid}}</span></template>
      <template #cell-action="{row}"><MmButton size="sm" icon-only :title="t('查看详情','View details')" :aria-label="t('查看详情','View details')+' '+row.account" @click="selectedId=row.account"><template #icon><MmIcon name="eye" :size="15"/></template></MmButton></template>
    </MmProTable>
    <MmDrawer :model-value="!!selected" :title="title+t('详情',' details')" size="min(680px,96vw)" @update:model-value="v=>{if(!v) selectedId=''}">
      <template v-if="selected"><p>{{selected.account}}</p><h3>{{t('账户资金','Account funds')}}</h3>
       <dl class="cw-dl"><template v-for="[key,zh,en] in detailFields" :key="key"><dt>{{t(zh,en)}}</dt><dd>{{selected[key]||'—'}}</dd></template></dl>
       <h3>{{t('资金流水','Fund movements')}}</h3>
       <MmProTable keep-empty-header :columns="tableColumns([['entry','变动类型','Movement'],['amount','金额(U)','Amount (U)'],['after','变动后(U)','After (U)'],['time','时间','Time',155]],english)" :data="movements" row-key="id" :refreshable="false" :show-pagination="false" :columns-configurable="false"/>
       <div class="cw-actions"><MmButton @click="ledger">{{t('查看完整资金流水','View full ledger')}}</MmButton>
        <MmButton v-if="data?.openRelated" @click="data.openRelated('main-account',selected.uid,selected)">{{t('查看对应主账户','View main account')}}</MmButton></div>
      </template>
    </MmDrawer>
  </section>
</template>
<style src="./finance.css"></style>
