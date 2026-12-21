<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MmButton, MmCard, MmDrawer, MmIcon, MmInfoGrid, MmInfoGridItem, MmProTable, MmTable, MmTag } from '@work-gpt/6mm-ui'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import type { TableSortState } from '../table'
import { choice, ownerFields, sortPeopleRows } from '../copy-workspace/people-tables'
import { filterApplications, applicationCheck } from './preview'
import type { Application, Decision, Host } from './preview'

import { useLocale } from '../../composables/use-locale'
import type { CopyWorkspaceData } from '../copy-workspace/data'
import { label } from './labels'

const { locale } = useLocale()
const t = (value: unknown) => label(value, locale.value)
const props = defineProps<{ host: Host; data?: CopyWorkspaceData }>()
const source = computed(() => props.data?.host === props.host ? props.data : undefined)
const platform = computed(() => props.host === 'platform')
const rows = computed(() => source.value?.applications ?? [])
const page = ref(1)
const size = ref(20)
const filters = ref<QueryBarValue>({})
const draft = ref<QueryBarValue>({})
const target = ref<Application>()
const selected = ref<Application>()
const detailLoading = ref(false)
const detailError = ref(false)
const decision = ref<Decision>()
const reason = ref('')
const note = ref('')
const validation = ref('')
const filtered = computed(() => filterApplications(rows.value, filters.value))
const sort=ref<TableSortState>({key:'',order:null})
const queryRemote = computed(() => source.value?.queryApplications)
const serverRows = ref<Application[]>([])
const serverTotal = ref(0)
const loading = ref(false)
const listError = ref(false)
const revision = ref(0)
const detailRevision = ref(0)
const total = computed(() => queryRemote.value ? serverTotal.value : filtered.value.length)
const visible = computed(() => queryRemote.value ? serverRows.value :
  sortPeopleRows(filtered.value,sort.value.key,sort.value.order,locale.value).slice((page.value - 1) * size.value, page.value * size.value))
watch([() => props.host, () => source.value?.scopeKey], () => {
  target.value = undefined
  decision.value = undefined
  serverTotal.value = 0
  draft.value = {}
  sort.value = {key:'', order:null}
  query({})
})
watch([filtered, size], () => {
  if (!queryRemote.value) page.value = Math.min(page.value, Math.max(1, Math.ceil(filtered.value.length / size.value)))
})
watch([queryRemote, page, size, filters, sort, revision], async ([load, current, limit, applied, order], _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  serverRows.value = []
  loading.value = !!load
  listError.value = false
  if (!load) return
  try {
    const result = await load({page: current, size: limit, filters: {...applied}, sort: {...order}})
    if (!active) return
    serverTotal.value = result.total
    const lastPage = Math.max(1, Math.ceil(result.total / limit))
    if (current > lastPage) page.value = lastPage
    else serverRows.value = result.rows
  } catch {
    if (active) { serverTotal.value = 0; listError.value = true }
  } finally {
    if (active) loading.value = false
  }
}, {immediate: true})
watch([target, () => source.value?.getApplication, detailRevision], async ([row, load], _, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  selected.value = undefined
  detailError.value = false
  detailLoading.value = !!row && !!load
  if (!row) return
  if (!load) { selected.value = row; return }
  try {
    const detail = await load(row.id)
    if (active) selected.value = detail
  } catch {
    if (active) detailError.value = true
  } finally {
    if (active) detailLoading.value = false
  }
}, {immediate:true})
function refresh() {
  if (queryRemote.value) revision.value++
  else return source.value?.refreshPage?.('copy-applications')
}
function query(value: QueryBarValue) { filters.value = { ...value }; page.value = 1 }
const column = (key: string, title: string, width: number) => ({
  key, title: t(title), width, sortable:key !== 'action' && (!queryRemote.value || key !== 'nickname'), formatter: (value: unknown) => t(value) || '—',
})
function isReviewable(row: Application) {
  return !!source.value?.decideApplication && row.status === '待人工审核'
}
const showAction = computed(() => platform.value || visible.value.some(isReviewable))
const columns = computed(() => [
  column('id','申请编号',132), column('uid','UID',108),
  ...(platform.value ? [column('ownerType','归属类型',96),column('ownerName','归属名称',138)] : []),
  column('nickname','带单昵称',104), column('attempt','申请次数',86), column('business','申请产品',92),
  column('check','自动检查结果',122), column('method','审核方式',88), column('status','审核状态',116),
  column('submitted','申请时间',156), column('processed','处理时间',156), column('operator','处理人',96),
  ...(showAction.value ? [{...column('action','操作',56), align:'center' as const, fixed:'right' as const, hideable:false}] : []),
])
const ownerFilters = computed<QueryBarField[]>(() => queryRemote.value ? [
  choice('ownerType','归属类型',['商户','白标'],t,true),
  {key:'ownerName',type:'keyword',label:t('归属名称'),placeholder:t('归属名称'),width:156},
] : ownerFields([...new Set(rows.value.map(row=>row.ownerName))],t))
const keyword = computed(() => t(queryRemote.value ? '申请编号 / UID' : '申请编号 / UID / 带单昵称'))
const fields = computed<QueryBarField[]>(() => [
  choice('business','业务',['合约','预测'],t,true),
  {key:'uid',label:'UID',type:'keyword',placeholder:'UID',width:102},
  ...(platform.value ? ownerFilters.value : []),
  {key:'keyword',label:keyword.value,type:'keyword',placeholder:keyword.value,width:194},
  choice('method','审核方式',queryRemote.value ? ['人工','自动','历史未留存'] : ['人工','自动'],t,platform.value),
  choice('check','检查结果',queryRemote.value ? ['全部符合','不符合','历史未留存'] : [...new Set(['全部符合','不符合',...rows.value.map(applicationCheck)])],t),
  choice('status','审核状态',queryRemote.value ? ['待人工审核','已通过','未通过','已撤回'] : [...new Set(['待人工审核','已通过','未通过',...rows.value.map(row=>row.status)])],t,platform.value),
  {key:'date',label:t('提交时间'),type:'date-range'},
])
function updateDraft(value:QueryBarValue) {
  if(value.business!==draft.value.business || value.ownerType!==draft.value.ownerType)
    query({...filters.value,business:value.business,ownerType:value.ownerType})
  draft.value=value
}
const facts=computed(()=>{
  const row=selected.value
  if(!row) return []
  return [['用户UID',row.uid],['申请业务',row.business],['申请次数',row.attempt],['申请状态',row.status],
    ...(platform.value?[['来源',row.ownerName]]:[]),['带单昵称',row.nickname],['申请时间',row.submitted],
    ...(row.openingStatus === 'SUCCEEDED' && row.executionUserId ? [['带单执行账号',row.executionUserId]] : [])]
})
const checkColumns = computed(() => [
  ['item','检查项'],['requirement','条件'],['actual','实际情况'],['result','结果'],
].map(([key,title], index)=>({key,title:t(title),width:index === 0 ? '34%' : '22%',formatter:t})))
const historyColumns = computed(()=>[['time','时间'],['status','结果'],['method','方式'],['note','说明']].map(([key,title], index)=>({key,title:t(title),width:index === 0 ? '34%' : '22%',formatter:t})))
const history=computed(()=>{
  const row=selected.value
  if(!row) return []
  return row.history ?? (row.processed ? [{time:row.processed,status:row.status,method:row.method,note:row.reason||row.note||'—'}] : [])
})
function resultTone(value: string) {
  if (['符合', '通过', '已通过', '全部符合'].includes(value)) return 'success'
  if (['不符合', '未通过'].includes(value)) return 'danger'
  return 'default'
}
const canReview = computed(() => !!selected.value && isReviewable(selected.value))
watch(canReview, allowed => { if (!allowed) decision.value = undefined })
function edit(value: Decision) {
  reason.value = ''; note.value = ''; validation.value = ''; decision.value = value
}
const pending = ref(false)
async function confirm() {
  const row = selected.value, result = decision.value, save = source.value?.decideApplication
  if (!canReview.value || !row || !result || !save || pending.value) return
  if (!reason.value.trim()) { validation.value = '请填写审核意见并核对申请状态'; return }
  pending.value = true
  try {
    const ok = await save(row,result,reason.value.trim(),note.value.trim())
    if (row !== selected.value || result !== decision.value) return
    if (ok) {
      decision.value = undefined
      if (queryRemote.value) revision.value++
      if (source.value?.getApplication) detailRevision.value++
    }
    else validation.value = '请填写审核意见并核对申请状态'
  } catch { if (selected.value === row) validation.value = '保存失败' }
  finally { pending.value = false }
}
</script>

<template>
  <section class="copy-applications">

    <MmProTable keep-empty-header class="copy-full-list" fill-height v-model:sort="sort" :aria-label="t('带单申请')" :columns="columns" :data="visible" :total="total"
      :loading="loading" :error="listError ? t('申请列表加载失败') : undefined"
      v-model:current-page="page" v-model:page-size="size" :filters="draft" @update:filters="updateDraft"
      :query-fields="fields" :inline-query-field-keys="platform?['business','uid','ownerType','ownerName','keyword']:['business','uid','keyword','method','check']" :auto-refreshable="false" :columns-configurable="false"
      @refresh="refresh" @retry="refresh" @query="query" @reset="query">
      <template #cell-id="{row}">
        <button v-if="!platform && !isReviewable(row)" class="copy-link" :title="row.id" @click="target=row">{{ row.id }}</button>
        <span v-else :title="row.id">{{ row.id }}</span>
      </template>
      <template #cell-uid="{row}"><button v-if="source?.openUserProfile" class="copy-link" @click="source.openUserProfile(String(row.uid))">{{row.uid}}</button><span v-else>{{row.uid}}</span></template>
      <template #cell-check="{row}">{{t(applicationCheck(row))}}</template>
      <template #cell-status="{row}"><MmTag :type="row.status === '已通过' ? 'success' : row.status === '未通过' ? 'danger' : 'warning'">{{t(row.status)}}</MmTag></template>
      <template #cell-processed="{row}">{{ row.processed || '—' }}</template>
      <template #cell-operator="{row}">{{ t(row.operator) || '—' }}</template>
      <template #cell-action="{row}">
        <MmButton v-if="platform || isReviewable(row)" size="sm" icon-only
          :title="t(platform ? '查看详情' : '审核申请')" :aria-label="t(platform ? '查看详情' : '审核申请') + ' ' + row.id" @click="target=row">
          <template #icon><MmIcon :name="platform ? 'eye' : 'clipboard-check'" :size="15" /></template>
        </MmButton>
      </template>
    </MmProTable>
    <MmDrawer :model-value="!!target && !decision" :title="t('申请审核详情')" :subtitle="target?.id" size="min(620px, 96vw)" @update:model-value="open => { if (!open) target = undefined }">
      <p v-if="detailLoading" role="status">{{ t('正在加载申请详情') }}</p>
      <div v-else-if="detailError"><p role="alert">{{ t('申请详情加载失败') }}</p><MmButton @click="detailRevision++">{{ t('重试') }}</MmButton></div>
      <article v-if="selected" class="copy-details">
        <MmCard :title="t('基本信息')">
          <MmInfoGrid class="copy-facts">
            <MmInfoGridItem v-for="[name, value] in facts" :key="name" :label="t(name)">{{ t(value) || '—' }}</MmInfoGridItem>
          </MmInfoGrid>
        </MmCard>
        <MmCard :title="t('申请检查')">
          <MmTable v-if="selected.checks?.length" :columns="checkColumns" :data="selected.checks" row-key="item">
            <template #cell-result="{row}"><MmTag :type="resultTone(row.result)" size="sm" round>{{ t(row.result) }}</MmTag></template>
          </MmTable>
          <MmInfoGrid v-else :columns="1">
            <MmInfoGridItem :label="t('检查结果')">{{ t(selected.historical ? '历史未留存' : selected.check === '待核查' ? '检查中，等待交易记录。' : '暂无记录') }}</MmInfoGridItem>
          </MmInfoGrid>
        </MmCard>
        <MmCard :title="t('历史审核') + (locale === 'en-US' ? ' (' + history.length + ')' : '（共' + history.length + '次）')">
          <MmTable v-if="history.length" :columns="historyColumns" :data="history" row-key="time">
            <template #cell-status="{row}"><MmTag :type="resultTone(row.status)" size="sm" round>{{ t(row.status) }}</MmTag></template>
          </MmTable>
          <p v-else class="copy-detail-text">{{ t('暂无记录') }}</p>
          <template v-if="selected.reason || selected.note" #footer>
            <div class="copy-review-notes">
              <p v-if="selected.reason">{{ t(selected.status === '未通过' ? '驳回原因（用户可见）' : '审核说明') }} · {{ t(selected.reason) }}</p>
              <p v-if="selected.note">{{ t('内部备注') }} · {{ selected.note }}</p>
            </div>
          </template>
        </MmCard>
        <MmCard v-if="canReview" :title="t('管理操作')">
          <div class="copy-actions">
            <MmButton @click="edit('未通过')">{{t('驳回申请')}}</MmButton>
            <MmButton variant="primary" :disabled="!selected.accountActive || selected.authorized===false || !['通过','全部符合'].includes(selected.check)" @click="edit('已通过')">{{t('通过申请')}}</MmButton>
          </div>
        </MmCard>
      </article>
    </MmDrawer>
    <MmDrawer :model-value="!!decision" size="min(680px,96vw)" :title="t(decision === '未通过' ? '驳回交易员申请' : '通过交易员申请')"
      @update:model-value="open => { if (!open) decision = undefined }">
      <div v-if="selected" class="copy-form">
        <p class="copy-subtitle">{{selected.id}} · {{selected.nickname}} · {{t(selected.business)}}</p>
        <h3>{{t('审核说明')}}</h3>
        <p>{{t(decision==='未通过'?'驳回原因向申请人展示，内部备注仅供管理人员查看。':'按本申请留存门槛复核；通过开通对应业务资格及持续配置，不划转资金。')}}</p>
        <label v-if="decision === '未通过'">{{t('内部备注（选填）')}}<textarea v-model="note" rows="2" maxlength="300" /></label>
        <h3>{{t('审核意见')}}</h3>
        <label>{{t(decision === '未通过' ? '驳回原因（用户可见）' : '内部审核备注')}} *
          <textarea v-model="reason" required rows="3" maxlength="300" :placeholder="t('请填写具体审核意见')" /></label>
        <p v-if="validation" role="alert">{{t(validation)}}</p>
      </div>
      <template #footer><div class="copy-actions"><MmButton @click="decision = undefined">{{ t('取消') }}</MmButton>
        <MmButton :variant="decision === '未通过' ? 'danger' : 'primary'" :disabled="pending" @click="confirm">{{t(decision === '未通过' ? '确认驳回' : '确认通过')}}</MmButton></div></template>
    </MmDrawer>
  </section>
</template>

<style scoped>
.copy-applications { min-width:0; color:var(--mm-text-primary,inherit) }
.copy-actions { display:flex; align-items:center; gap:12px }
.copy-applications h1 { margin:0; font-size:var(--mm-font-size-xl) }
.copy-link { padding:0; border:0; background:none; color:var(--mm-color-primary,#2877c6); cursor:pointer; font:inherit }
.copy-link:hover { text-decoration:underline }
.copy-actions { justify-content:flex-end }
.copy-subtitle { color:var(--mm-color-text-muted) }
.copy-details { display:grid; gap:var(--mm-space-3); min-width:0 }
.copy-details :deep(.mm-card__title) { border-inline-start:3px solid var(--mm-color-primary); padding-inline-start:var(--mm-space-2) }
.copy-details :deep(.mm-card__body) { padding:0 }
.copy-details :deep(.mm-info-grid), .copy-details :deep(.mm-table) { border:0; border-radius:0 }
@media (min-width:641px) {
  .copy-facts:has(> :last-child:nth-child(odd))::after { content:''; background:var(--mm-color-panel) }
}
.copy-details :deep(.mm-table td) { white-space:normal; overflow-wrap:anywhere; vertical-align:top }
.copy-details .copy-actions { justify-content:flex-start; padding:var(--mm-space-3) }
.copy-detail-text { margin:0; padding:var(--mm-space-3) }
.copy-review-notes { display:grid; gap:var(--mm-space-1); overflow-wrap:anywhere }
.copy-review-notes p { margin:0 }
.copy-form label { display:grid; gap:8px; margin-bottom:12px }
.copy-form textarea { color:inherit; background:transparent; padding:8px; font:inherit; border:1px solid var(--mm-border-color,#8995a3); border-radius:5px; resize:vertical }
.copy-form [role=alert] { color:var(--mm-color-danger,#bb382c) }
</style>
