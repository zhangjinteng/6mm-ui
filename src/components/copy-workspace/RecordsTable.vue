<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { MmButton, MmIcon, MmPagination, MmLoading } from '@work-gpt/6mm-ui'
import { ShieldCheck, Medal, Crown, Gem, Star } from '@lucide/vue'
import { MmProTable } from '../pro-table'
import { MmDrawer } from '../drawer'
import { MmTag } from '../tag'
import type { QueryBarValue } from '../query-bar'
import type { TableRow, TableSortState } from '../table'
import type { CopyWorkspaceData } from './data'
import type { CopyPage } from './navigation'
import QualificationForm from './QualificationForm.vue'
import { downloadTable } from './finance-view'
import { recordLayout } from './record-columns'

const props = defineProps<{
  host: CopyWorkspaceData['host']
  page: CopyPage
  reference?: string
  related?: CopyWorkspaceData['openRelated']
  save?: CopyWorkspaceData['saveManagement']
  load: NonNullable<CopyWorkspaceData['queryRecords']>
}>()
const { locale } = useLocale()
const en = computed(() => locale.value === 'en-US')
const title = computed(() => (en.value ? props.page.en : props.page.name))
const layout = computed(() => recordLayout(props.page.id, props.host === 'platform', en.value))
const gradeIcons: Record<string, typeof Crown> = {
  BRONZE: ShieldCheck, SILVER: Medal, GOLD: Crown, PLATINUM: Gem, BLACK_GOLD: Star, LEGEND: Crown,
}
const orderStats = ref(false)
const columns = computed(() => [
  ...(legacy.value?layout.value.details:layout.value.columns.map(c=>orderStats.value && ['uid','pending'].includes(c.key)?{...c,sortable:true}:c)),
  ...((props.page.id.startsWith('asset-') ? props.host !== 'merchant' : props.host === 'platform' && props.page.id !== 'copy-follow-orders' && !props.page.id.endsWith('-report')) ? [{ key: 'action', title: en.value ? 'Action' : '操作', align: 'center' as const, width: 64, fixed: 'right' as const, hideable: false }] : []),
])
const draft = ref<QueryBarValue>(props.reference ? { keyword: props.reference } : {})
const filters = ref({ ...draft.value })
const sort = ref<TableSortState>({ key: '', order: null })
const pageNo = ref(1)
const size = ref(20)
const rows = ref<TableRow[]>([])
const total = ref(0)
const loading = ref(false)
const failed = ref(false)
const revision = ref(0)
const canWrite = ref(false)
const selected = ref<TableRow>()
type Row = Record<string,unknown>
const grouped=computed(()=>['copy-exit-losses','copy-follow-accounts'].includes(props.page.id))
const summaries=ref<boolean>()
const legacy=computed(()=>grouped.value && summaries.value===false)
const firstKey=computed(()=>legacy.value?'id':layout.value.columns[0].key)
const detailPage=ref(1)
const detailCount=ref(0)
const detailBusy=ref(false)
const detailFailed=ref(false)
const retry=ref(0)
const details=ref<Row[]>([])
watch(selected,()=>{detailPage.value=1})
watch([selected,detailPage,retry],async([row,page],_,cleanup)=>{
  let active=true
  cleanup(()=>{active=false})
  detailBusy.value=false
  detailFailed.value=false
  detailCount.value=0
  details.value=[]
  if(!row)return
  if(row.recordKind!=='summary'){details.value=[row];return}
  detailBusy.value=true
  try{
    const result=await props.load({view:props.page.id,page,size:10,sort:{key:'',order:null},
      filters:{...requestFilters(filters.value),summary:'1',memberOf:String(row.id)}})
    if(!active)return
    if(!result.rows.length || result.rows.some(r=>r.recordKind!=='member' || r.memberOf!==row.id))
      throw new Error('Group changed')
    details.value=result.rows
    detailCount.value=result.total
  }catch{
    if(active)detailFailed.value=true
  }finally{
    if(active)detailBusy.value=false
  }
})
function project(r:Row) {
  if(legacy.value || props.page.id.startsWith('asset-') || props.page.id.endsWith('-report') || props.page.id==='copy-display')return r
  const name=(key:string)=>layout.value.format(key,r[key])
  const product=[r.business && name('business'),r.play && name('play')].filter(Boolean).join(' / ')
  const symbol=r.symbol ?? (typeof r.gridCell==='string'? r.gridCell.split(' ')[0]:undefined)
  const pair=name('amount')+' / '+name('actual')
  const orders=name('ordered')+' / '+name('expected')
  const relationship=r.relationship==='OPEN'?(en.value?'Following':'跟单中'):r.relationship==='CLOSED'?(en.value?'Ended':'已结束'):undefined
  return {...r,product,symbol,pair,orders,relationship}
}
function exportPage(){
  const {columns,details,format}=layout.value
  const visible=legacy.value?details:columns
  downloadTable(title.value,visible,rows.value.map(row=>Object.fromEntries(
    visible.map(c=>[c.key,format(c.key,row[c.key])]))))
}

function requestFilters(input: QueryBarValue) {
  const {date,...rest}=input
  const range:QueryBarValue=Array.isArray(date) && date.length===2?{from:String(date[0]),until:String(date[1])}:{}
  return grouped.value ? {...rest,...range,summary:'1'} : {...rest,...range}
}
const fields=computed(() => {
  const fields=layout.value.fields
  if(!grouped.value || summaries.value!==true)return fields
  return [...fields,{key:'date',type:'date-range' as const,label:en.value?'Settlement period':'结算期间'}]
})
function query(value: QueryBarValue) {
  pageNo.value = 1
  draft.value = { ...value }
  filters.value = { ...value }
}
function updateDraft(value: QueryBarValue) {
  if (value.business !== draft.value.business || value.ownerType !== draft.value.ownerType)
    query({ ...filters.value, business: value.business, ownerType: value.ownerType })
  draft.value = value
}
function reset() {
  sort.value = { key: '', order: null }
  query({})
}
watch([sort, size], () => {
  pageNo.value = 1
})
watch(
  [() => props.load, pageNo, size, filters, sort, revision],
  async ([load, page, limit, params, order], _, cleanup) => {
    let active = true
    cleanup(() => {
      active = false
    })
    loading.value = true
    failed.value = false
    selected.value = undefined
    rows.value = []
    try {
      const result = await load({
        view: props.page.id,
        page,
        size: limit,
        filters: requestFilters(params),
        sort: { ...order },
      })
      if (!active) return
      if (!Array.isArray(result.rows) || !Number.isSafeInteger(result.total) || result.total < 0)
        throw new Error('Invalid records')
      if(grouped.value && result.rows.length){
        const summary=result.rows[0].recordKind==='summary'
        if(result.rows.some(r=>(r.recordKind==='summary')!==summary) || (summaries.value===true && !summary))
          throw new Error('Incompatible summary')
        summaries.value=summary
      }
      if(result.rows.length) orderStats.value=props.page.id==='copy-lead-orders' && result.rows.every(r=>'ordered' in r)
      canWrite.value = result.canWrite === true
      total.value = result.total
      const last = Math.max(1, Math.ceil(result.total / limit))
      if (page > last) pageNo.value = last
      else rows.value = result.rows.map(project)
    } catch {
      if (active) {
        failed.value = true
        total.value = 0
      }
    } finally {
      if (active) loading.value = false
    }
  },
  { immediate: true },
)
function tone(value: unknown) {
  if (['ACCEPTED', 'PAID', 'ENABLED', 'ACTIVE', 'RESTORE'].includes(String(value))) return 'success'
  if (['DISQUALIFIED', 'CANCEL', 'JOIN_REJECTED', 'REJECTED'].includes(String(value))) return 'danger'
  if (['DISABLED', 'CLOSED', 'SKIPPED'].includes(String(value))) return 'default'
  return 'warning'
}
</script>

<template>
  <MmProTable
    keep-empty-header
    class="copy-full-list"
    fill-height
    :aria-label="title"
    :columns="columns"
    :data="rows"
    :total="total"
    :loading="loading"
    :error="failed ? (en ? 'Failed to load records' : '记录加载失败') : undefined"
    v-model:sort="sort"
    v-model:current-page="pageNo"
    v-model:page-size="size"
    :filters="draft"
    @update:filters="updateDraft"
    :query-fields="fields"
    :inline-query-field-keys="fields.filter(f=>f.key!=='date').map((f) => f.key)"
    :auto-refreshable="false"
    :columns-configurable="false"
    @query="query"
    @reset="reset"
    @refresh="revision++"
    @retry="revision++"
  >
    <template #toolbar-actions>
      <span v-if="legacy">{{ en ? 'Subscription details' : '订阅明细' }}</span>
      <MmButton size="sm" icon-only :disabled="loading || failed || !rows.length" :title="en?'Export page':'导出当前页'" :aria-label="en?'Export page':'导出当前页'" @click="exportPage">
        <MmIcon name="download" :size="14"/>
      </MmButton>
    </template>
    <template #[`cell-${firstKey}`]="{ row }">
      <button class="record-link" :title="en ? 'View details' : '查看详情'" @click="selected = row">{{ row[firstKey] || (en ? 'Details' : '查看详情') }}</button>
    </template>
    <template #cell-grade="{ row }">
      <span class="grade">
        <component v-if="gradeIcons[String(row.grade)]" :is="gradeIcons[String(row.grade)]" :size="16" aria-hidden="true" />
        {{ layout.format('grade', row.grade) }}
      </span>
    </template>
    <template #cell-action="{ row }">
      <MmButton size="sm" icon-only :title="en ? 'View details' : '查看详情'"
        :aria-label="(en ? 'View details ' : '查看详情 ') + row.id" @click="selected = row">
        <template #icon><MmIcon name="eye" :size="15" /></template>
      </MmButton>
    </template>
    <template #cell-status="{ row }">
      <MmTag size="sm" :type="tone(row.status)">{{ layout.format('status', row.status) }}</MmTag>
    </template>
  </MmProTable>
  <MmDrawer
    :model-value="!!selected"
    :title="title"
    size="min(560px,96vw)"
    @update:model-value="
      (open) => {
        if (!open) selected = undefined
      }
    "
  >
    <MmLoading v-if="detailBusy"/>
    <MmButton v-else-if="detailFailed" @click="retry++">{{en?'Retry':'重试'}}</MmButton>
    <MmPagination v-if="detailCount>10" v-model:current-page="detailPage" :page-size="10" :total="detailCount"/>
    <dl v-for="entry in details" :key="String(entry.id)" class="record-details">
      <template v-for="column in layout.details" :key="column.key">
        <dt>{{ column.title }}</dt>
        <dd>
          <button v-if="related && entry[column.key] && (column.key==='targetOrder' && entry.targetLink || column.key==='sourceOrder' && entry.sourceLink)"
            class="record-link" :title="en?'View original order':'查看原始交易'"
            @click="related('trade-order',String(entry[column.key]),{ play:String(entry.play) })">{{ entry[column.key] }}</button>
          <template v-else>{{ layout.format(column.key, entry[column.key]) }}</template>
        </dd>
      </template>
    </dl>
    <QualificationForm v-if="selected && canWrite && save && page.id === 'copy-leaders'" :key="String(selected.id)"
      :row="selected" :platform="host === 'platform'" :save="save" @saved="revision++"/>
  </MmDrawer>
</template>

<style scoped>
.grade { display: inline-flex; align-items: center; gap: var(--mm-space-2) }
.grade :deep(svg) { color: var(--mm-color-primary) }
.record-link {
  display: block;
  text-align: left;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: var(--mm-color-primary);
}
.record-link:hover {
  text-decoration: underline;
}
.record-details {
  display: grid;
  grid-template-columns: minmax(105px, 36%) minmax(0, 1fr);
  gap: 14px;
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.record-details dt {
  color: var(--mm-color-text-muted);
}
.record-details dd {
  margin: 0;
  overflow-wrap: anywhere;
}
</style>
