<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MmButton } from '../button'
import { MmDrawer } from '../drawer'
import { MmTable } from '../table'
import { MmProTable } from '../pro-table'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import { MmIcon } from '../icon'
import type { TableSortState } from '../table'
import { choice, ownerFields, sortPeopleRows } from '../copy-workspace/people-tables'
import { MmTag } from '../tag'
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
const selected = ref<Application>()
const decision = ref<Decision>()
const reason = ref('')
const note = ref('')
const validation = ref('')
const filtered = computed(() => filterApplications(rows.value, filters.value))
const sort=ref<TableSortState>({key:'',order:null})
const visible = computed(() => sortPeopleRows(filtered.value,sort.value.key,sort.value.order,locale.value).slice((page.value - 1) * size.value, page.value * size.value))
watch(() => [props.host,source.value?.scopeKey], () => {
  selected.value = undefined
  decision.value = undefined
  draft.value = {}
  query({})
})
watch(() => [filtered.value.length, size.value], () => {
  page.value = Math.min(page.value, Math.max(1, Math.ceil(filtered.value.length / size.value)))
})
function query(value: QueryBarValue) { filters.value = { ...value }; page.value = 1 }
const column = (key: string, title: string, width: number) => ({ key, title: t(title), width, sortable:key!=='action', formatter: (value: unknown) => t(value) })
const columns = computed(() => [
  column('id','申请编号',132), column('uid','UID',108),
  ...(platform.value ? [column('ownerType','归属类型',96),column('ownerName','归属名称',138)] : []),
  column('nickname','带单昵称',104), column('attempt','申请次数',86), column('business','申请产品',92),
  column('check','自动检查结果',122), column('method','审核方式',88), column('status','审核状态',116),
  column('submitted','申请时间',156), column('processed','处理时间',156), column('operator','处理人',96),
  {...column('action','操作',82), fixed: 'right' as const, hideable:false},
])
const fields = computed<QueryBarField[]>(() => [
  choice('business','业务',['合约','预测'],t,true),
  {key:'uid',label:'UID',type:'keyword',placeholder:'UID',width:102},
  ...(platform.value ? ownerFields([...new Set(rows.value.map(row=>row.ownerName))],t) : []),
  {key:'keyword',label:t('申请编号 / UID / 带单昵称'),type:'keyword',placeholder:t('申请编号 / UID / 带单昵称'),width:194},
  choice('method','审核方式',['人工','自动'],t,platform.value),
  choice('check','检查结果',[...new Set(['全部符合','不符合',...rows.value.map(applicationCheck)])],t),
  choice('status','审核状态',[...new Set(['待人工审核','已通过','未通过',...rows.value.map(row=>row.status)])],t,platform.value),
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
    ...(platform.value?[['来源',row.ownerName]]:[]),['带单昵称',row.nickname],['申请时间',row.submitted]]
})
const checkColumns = computed(() => [
  ['item','检查项'],['requirement','条件'],['actual','实际情况'],['result','结果'],
].map(([key,title])=>({key,title:t(title)})))
const historyColumns = computed(()=>[['time','时间'],['status','结果'],['method','方式'],['note','说明']].map(([key,title])=>({key,title:t(title),formatter:t})))
const history=computed(()=>{
  const row=selected.value
  if(!row) return []
  return row.history ?? (row.processed ? [{time:row.processed,status:row.status,method:row.method,note:row.reason||row.note||'—'}] : [])
})
const checks = computed(() => (selected.value?.checks ?? []).map(check => ({
  ...check, item:t(check.item), result:t(check.result),
})))
function edit(value: Decision) {
  reason.value = ''; note.value = ''; validation.value = ''; decision.value = value
}
const pending = ref(false)
async function confirm() {
  const row = selected.value, result = decision.value, save = source.value?.decideApplication
  if (!row || !result || !save || pending.value) return
  if (!reason.value.trim()) { validation.value = '请填写审核意见并核对申请状态'; return }
  pending.value = true
  try {
    const ok = await save(row,result,reason.value.trim(),note.value.trim())
    if (row !== selected.value || result !== decision.value) return
    if (ok) decision.value = undefined
    else validation.value = '请填写审核意见并核对申请状态'
  } catch { if (selected.value === row) validation.value = '保存失败' }
  finally { pending.value = false }
}
</script>

<template>
  <section class="copy-applications">

    <MmProTable keep-empty-header class="copy-full-list" fill-height v-model:sort="sort" :aria-label="t('带单申请')" :columns="columns" :data="visible" :total="filtered.length"
      v-model:current-page="page" v-model:page-size="size" :filters="draft" @update:filters="updateDraft"
      :query-fields="fields" :inline-query-field-keys="platform?['business','uid','ownerType','ownerName','keyword']:['business','uid','keyword','method','check']" :auto-refreshable="false" :columns-configurable="false"
      @refresh="source?.refreshPage?.('copy-applications')" @query="query" @reset="query">
      <template #cell-uid="{row}"><button v-if="source?.openUserProfile" class="copy-link" @click="source.openUserProfile(String(row.uid))">{{row.uid}}</button><span v-else>{{row.uid}}</span></template>
      <template #cell-check="{row}">{{t(applicationCheck(row))}}</template>
      <template #cell-status="{row}"><MmTag :type="row.status === '已通过' ? 'success' : row.status === '未通过' ? 'danger' : 'warning'">{{t(row.status)}}</MmTag></template>
      <template #cell-processed="{row}">{{ row.processed || '—' }}</template>
      <template #cell-operator="{row}">{{ t(row.operator) || '—' }}</template>
      <template #cell-action="{row}"><button class="copy-link" @click="selected=row" :aria-label="t(source?.decideApplication && row.status==='待人工审核'?'审核':'查看详情')" :title="t(source?.decideApplication && row.status==='待人工审核'?'审核申请':'查看详情')"><MmIcon name="panel-right-open" :size="15" /></button></template>
    </MmProTable>
    <MmDrawer :model-value="!!selected && !decision" :title="t('申请审核详情')" size="min(620px, 96vw)" @update:model-value="open => { if (!open) selected = undefined }">
      <article v-if="selected" class="copy-details">
        <p class="copy-subtitle">{{selected.id}}</p>
        <h3>{{t('基本信息')}}</h3>
        <dl><div v-for="[name,value] in facts" :key="name"><dt>{{t(name)}}</dt><dd>{{t(value) || '—'}}</dd></div></dl>
        <h3>{{t('申请检查')}}</h3>
        <MmTable :columns="checkColumns" :data="checks" row-key="item" :empty-text="t(selected.historical?'历史未留存':selected.check==='待核查'?'检查中，等待交易记录。':'暂无记录')" />
        <h3>{{t('历史审核')}}{{locale==='en-US'?' ('+history.length+')':'（共'+history.length+'次）'}}</h3>
        <MmTable :columns="historyColumns" :data="history" row-key="time" :empty-text="t('暂无记录')"/>
        <p v-if="selected.reason">{{t('驳回原因（用户可见）')}} · {{t(selected.reason)}}</p>
        <p v-if="selected.note">{{t('内部备注')}} · {{selected.note}}</p>
        <template v-if="source?.decideApplication && selected.status==='待人工审核'">
          <h3>{{t('管理操作')}}</h3><div class="copy-actions">
            <MmButton @click="edit('未通过')">{{t('驳回申请')}}</MmButton>
            <MmButton variant="primary" :disabled="!selected.accountActive || selected.authorized===false || !['通过','全部符合'].includes(selected.check)" @click="edit('已通过')">{{t('通过申请')}}</MmButton>
          </div>
        </template>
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
.copy-applications h1 { margin:0; font-size:20px }
.copy-link { padding:0; border:0; background:none; color:var(--mm-color-primary,#2877c6); cursor:pointer; font:inherit }
.copy-link:hover { text-decoration:underline }
.copy-actions { justify-content:flex-end }
.copy-details h3 { margin:20px 0 10px; font-size:15px }
.copy-details dl { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:14px; margin:0 }
.copy-subtitle,.copy-details dt {color:var(--mm-color-text-muted)}
.copy-details dd {margin-top:4px}
.copy-details .copy-actions {justify-content:flex-start}
.copy-details dt { opacity:.7 }
.copy-details dd { margin:0 }
.copy-form label { display:grid; gap:8px; margin-bottom:12px }
.copy-form textarea { color:inherit; background:transparent; padding:8px; font:inherit; border:1px solid var(--mm-border-color,#8995a3); border-radius:5px; resize:vertical }
.copy-form [role=alert] { color:var(--mm-color-danger,#bb382c) }
</style>
