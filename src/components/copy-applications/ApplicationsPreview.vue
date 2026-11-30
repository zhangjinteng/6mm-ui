<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MmButton } from '../button'
import { MmDrawer } from '../drawer'
import { MmDialog } from '../dialog'
import { MmTable } from '../table'
import { MmProTable } from '../pro-table'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import { MmTag } from '../tag'
import { filterApplications, statuses } from './preview'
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
const visible = computed(() => filtered.value.slice((page.value - 1) * size.value, page.value * size.value))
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
const column = (key: string, title: string, width: number) => ({ key, title: t(title), width, formatter: (value: unknown) => t(value) })
const columns = computed(() => [
  column('id','申请编号',132), column('uid','UID',108),
  ...(platform.value ? [column('ownerType','归属类型',96),column('ownerName','归属名称',138)] : []),
  column('nickname','带单昵称',104), column('attempt','申请次数',86), column('business','申请产品',92),
  column('check','自动检查结果',122), column('method','审核方式',88), column('status','审核状态',116),
  column('submitted','申请时间',156), column('processed','处理时间',156), column('operator','处理人',96),
  {...column('action','操作',82), fixed: 'right' as const, hideable:false},
])
function select(key: string, label: string, items: readonly string[]): QueryBarField {
  return { key, label:t(label), type: 'select', clearable: true, options: items.map(value => ({label:t(value), value})) }
}
const fields = computed<QueryBarField[]>(() => [
  {key:'keyword', label:t('搜索'), type:'keyword', placeholder:t('申请编号 / UID / 带单昵称'), width:235},
  {key:'uid', label:'UID', type:'keyword', placeholder:'UID'},
  ...(platform.value ? [select('ownerType','归属类型',['白标','商户']),
    select('ownerName','归属名称',[...new Set(rows.value.map(row => row.ownerName))])] : []),
  select('business','业务',['预测','合约']), select('status','审核状态',statuses),
  select('method','审核方式',['自动','人工']), select('check','自动检查结果',['通过','未通过','待核查']),
])
const checkColumns = computed(() => [
  ['item','检查项目'],['requirement','审核要求'],['actual','实际情况'],['result','结果'],
].map(([key,title])=>({key,title:t(title)})))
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

    <MmProTable :aria-label="t('带单申请')" :columns="columns" :data="visible" :total="filtered.length"
      v-model:current-page="page" v-model:page-size="size" v-model:filters="draft"
      :query-fields="fields" :inline-query-field-keys="['keyword','business','status']"
      :refreshable="false" :auto-refreshable="false" :max-height="'64vh'" @query="query" @reset="query">
      <template #cell-id="{row}"><button class="copy-link" @click="selected = row">{{row.id}}</button></template>
      <template #cell-status="{row}"><MmTag :type="row.status === '已通过' ? 'success' : row.status === '未通过' ? 'danger' : 'warning'">{{t(row.status)}}</MmTag></template>
      <template #cell-processed="{row}">{{ row.processed || '—' }}</template>
      <template #cell-operator="{row}">{{ t(row.operator) || '—' }}</template>
      <template #cell-action="{row}"><button v-if="source?.decideApplication && row.status === '待人工审核'" class="copy-link" @click="selected = row">{{ t('审核') }}</button><span v-else>—</span></template>
    </MmProTable>
    <MmDrawer :model-value="!!selected" :title="t('申请审核详情')" size="min(680px, 96vw)" @update:model-value="open => { if (!open) selected = undefined }">
      <article v-if="selected" class="copy-details">
        <h3>{{ t('申请信息') }}</h3>
        <dl><template v-for="col in columns.filter(c => c.key !== 'action')" :key="col.key">
          <dt>{{col.title}}</dt><dd>{{ t(selected[col.key as keyof Application]) || '—' }}</dd>
        </template></dl>
        <h3>{{ t('审核依据') }}</h3>
        <dl><dt>{{ t('规则版本') }}</dt><dd>{{ selected.historical ? t('历史未留存') : 'V' + selected.ruleVersion }}</dd>
          <dt>{{t('申请类型')}}</dt><dd>{{t(selected.attempt > 1 ? '重新申请' : '首次入驻')}}</dd></dl>
        <h3>{{ t('申请时自动检查') }}</h3>
        <p v-if="selected.historical">{{ t('历史未留存') }}</p>
        <p v-else-if="selected.check === '待核查'">{{ t('检查中，等待交易记录。') }}</p>
        <MmTable v-else :columns="checkColumns" :data="checks" row-key="item"/>
        <template v-if="selected.status === '待人工审核' || selected.status === '检查中'">
          <h3>{{t('当前复核')}}</h3>
          <dl><dt>{{t('账户状态')}}</dt><dd>{{t(selected.accountActive ? '正常' : '已停用')}}</dd>
            <dt>{{t('业务授权')}}</dt><dd>{{selected.authorized === undefined ? '—' : t(selected.authorized ? '已授权' : '未授权')}}</dd></dl>
        </template>
        <h3>{{ t('处理轨迹') }}</h3><p>{{selected.submitted}} · {{t('提交申请')}}</p>
        <p v-if="selected.processed">{{selected.processed}} · {{t(selected.operator)}} · {{t(selected.status)}}</p>
        <p v-if="selected.reason">{{t('驳回原因（用户可见）')}} · {{t(selected.reason)}}</p>
        <p v-if="selected.note">{{t('内部备注')}} · {{selected.note}}</p>
      </article>
      <template #footer><div v-if="source?.decideApplication && selected?.status === '待人工审核'" class="copy-actions">
        <MmButton @click="edit('未通过')">{{ t('驳回申请') }}</MmButton>
        <MmButton variant="primary" :disabled="!selected.accountActive || selected.authorized === false || selected.check !== '通过'" @click="edit('已通过')">{{ t('通过申请') }}</MmButton>
      </div></template>
    </MmDrawer>
    <MmDialog :model-value="!!decision" :title="t(decision === '未通过' ? '驳回交易员申请' : '通过交易员申请')"
      :subtitle="selected?.id" @update:model-value="open => { if (!open) decision = undefined }">
      <div class="copy-form"><label>{{t(decision === '未通过' ? '驳回原因（用户可见）' : '内部审核备注')}}
        <textarea v-model="reason" rows="3" maxlength="300" :placeholder="t('请填写具体审核意见')" /></label>
        <label v-if="decision === '未通过'">{{t('内部备注（选填）')}}<textarea v-model="note" rows="2" maxlength="300" /></label>
        <p v-if="validation" role="alert">{{t(validation)}}</p>
      </div>
      <template #footer><div class="copy-actions"><MmButton @click="decision = undefined">{{ t('取消') }}</MmButton>
        <MmButton :variant="decision === '未通过' ? 'danger' : 'primary'" :disabled="pending" @click="confirm">{{t(decision === '未通过' ? '确认驳回' : '确认通过')}}</MmButton></div></template>
    </MmDialog>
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
.copy-details dl { display:grid; grid-template-columns:minmax(7em,auto) 1fr; gap:7px 16px; margin:0 }
.copy-details dt { opacity:.7 }
.copy-details dd { margin:0 }
.copy-form label { display:grid; gap:8px; margin-bottom:12px }
.copy-form textarea { color:inherit; background:transparent; padding:8px; font:inherit; border:1px solid var(--mm-border-color,#8995a3); border-radius:5px; resize:vertical }
.copy-form [role=alert] { color:var(--mm-color-danger,#bb382c) }
</style>
