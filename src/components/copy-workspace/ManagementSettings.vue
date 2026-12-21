<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useLocale } from '../../composables/use-locale'
import {
  label,
  commandSender,
  type Settings,
  type Section,
  type Fields,
} from './management'
import type { CopyWorkspaceData } from './data'
const props = defineProps<{
  page: string
  load: NonNullable<CopyWorkspaceData['readSettings']>
  save?: CopyWorkspaceData['saveManagement']
}>()
const { locale } = useLocale()
const en = computed(() => locale.value === 'en-US')
const t = (zh: string, eng: string) => (en.value ? eng : zh)
const { busy, failed, submit } = commandSender()
const loading = ref(false),
  error = ref(false),
  saved = ref('')
const current = ref<Settings>(),
  drafts = ref<Record<string, Fields>>({})
let revision = 0
let active = true
onUnmounted(() => {
  active = false
  revision++
})
onMounted(() => reload())
async function reload(target?: string) {
  const id = ++revision
  loading.value = true
  error.value = false
  failed.value = false
  drafts.value = {}
  try {
    const result = await props.load(props.page, target)
    if (id !== revision) return
    if (
      !Array.isArray(result.targets) ||
      !Array.isArray(result.sections) ||
      (target && result.target !== target)
    )
      throw Error('Invalid settings')
    for (const section of result.sections)
      drafts.value[section.id] = { ...section.values }
    current.value = result
  } catch {
    if (id === revision) {
      error.value = true
      current.value = undefined
    }
  } finally {
    if (id === revision) loading.value = false
  }
}
function changes(section: Section) {
  return Object.fromEntries(
    Object.entries(drafts.value[section.id] ?? {}).filter(
      ([k, v]) => String(section.values[k] ?? '') !== String(v ?? ''),
    ),
  )
}
const editing = computed(
  () =>
    current.value?.sections.find(
      (section) => Object.keys(changes(section)).length,
    )?.id,
)
function discardChanges() {
  return (
    !editing.value ||
    window.confirm(t('放弃本次未保存的修改？', 'Discard your unsaved changes?'))
  )
}
async function publish(section: Section) {
  const doc = current.value
  if (
    !props.save ||
    !doc?.canWrite ||
    !doc.target ||
    !section.writable ||
    loading.value ||
    busy.value
  )
    return
  const patch = changes(section)
  if (!Object.keys(patch).length) return
  saved.value = ''
  if (
    (await submit(props.save, props.page, {
      target: doc.target,
      version: doc.version,
      section: section.id,
      changes: patch,
    })) &&
    active
  ) {
    saved.value = section.nextDay
      ? t('已保存，北京时间次日零点生效', 'Saved for midnight Beijing time')
      : t('已保存', 'Saved')
    await reload(doc.target)
  }
}
function refresh() {
  if (!discardChanges()) return
  saved.value = ''
  void reload(current.value?.target || undefined)
}
function select(e: Event) {
  if (!discardChanges()) {
    const select = e.target as HTMLSelectElement
    select.value = current.value?.target ?? ''
    return
  }
  saved.value = ''
  void reload((e.target as HTMLSelectElement).value)
}
function fieldLabel(key: string, id: string) {
  if (key === 'Enabled' && id === 'application')
    return t('开放申请', 'Accept applications')
  return label(key, en.value)
}
const optional = [
  'InactiveDays',
  'InsufficientDays',
  'MinRegistrationDays',
  'MinTradingDays',
  'MinClosedOrders',
  'MaxDrawdown',
]
</script>
<template>
  <section class="management" :aria-busy="loading || busy">
    <header>
      <label v-if="current?.target"
        >{{ t('归属与业务', 'Owner and product') }}
        <select
          :value="current.target"
          :disabled="busy || loading"
          @change="select"
        >
          <option v-for="o in current.targets" :key="o.id" :value="o.id">
            {{ label(o.ownerType, en) }} · {{ o.ownerName }} ({{ o.ownerId }}) ·
            {{ label(o.business, en) }} · {{ o.scope }}
          </option>
        </select>
      </label>
      <button type="button" :disabled="busy || loading" @click="refresh">
        {{ t('刷新', 'Refresh') }}
      </button>
      <span v-if="saved" role="status" class="management-success">{{
        saved
      }}</span>
      <span v-if="failed" role="alert" class="management-error">{{
        t(
          '未确认保存，请核对范围和权限。原内容重试会沿用请求号。',
          'Save unconfirmed. Check limits and permissions. Retry unchanged to reuse the request ID.',
        )
      }}</span>
    </header>
    <p v-if="loading">{{ t('正在读取配置…', 'Loading settings…') }}</p>
    <p v-else-if="error" role="alert">
      {{ t('读取失败，请刷新重试', 'Unable to load. Refresh to retry.') }}
    </p>
    <p v-else-if="!current?.target">
      {{
        t(
          '暂无已绑定归属并初始化的业务规则',
          'No initialized rules for an authorized owner',
        )
      }}
    </p>
    <template v-else>
      <form
        v-for="s in current.sections"
        :key="s.id"
        class="management-form"
        @submit.prevent="publish(s)"
      >
        <div class="bar">
          <strong>{{ label(s.id, en) }}</strong>
          <small v-if="s.pending"
            >{{ t('已有待生效版本', 'Scheduled') }}
            {{
              new Date(s.pending).toLocaleString(en ? 'en-US' : 'zh-CN', {
                timeZone: 'Asia/Shanghai',
              })
            }}
            (UTC+8)</small
          >
          <small v-else-if="!current.canWrite || !s.writable || !save">{{
            t('只读', 'Read only')
          }}</small>
          <small v-else>{{
            s.nextDay
              ? t('北京时间次日零点生效', 'Effective at midnight Beijing time')
              : t('保存后生效', 'Effective on save')
          }}</small>
          <button
            v-if="current.canWrite && s.writable && save"
            type="submit"
            :disabled="busy || !Object.keys(changes(s)).length"
          >
            {{ t('保存', 'Save') }}
          </button>
        </div>
        <p v-if="s.id === 'business'">
          {{
            t(
              '开放跟单和最多跟随人数适用于当前归属的全部业务。其余设置只影响所选业务。',
              'Trading access and leader count apply across products. Other settings apply to the selected product.',
            )
          }}
        </p>
        <p v-if="s.id === 'business' || s.id === 'limits'">
          {{
            s.id === 'business'
              ? t(
                  '连续资金不足天数可填 0 至 365。0 表示关闭释放名额。当前只保存天数，尚未启用自动释放。',
                  'Enter 0 to 365 days. Zero disables seat release. This setting is stored only. Automatic release is not active.',
                )
              : t(
                  '分润上限可填 0 至 20%，精度为 0.1%。连续未带单天数可填 0 至 365，0 表示关闭自动取消。当前只保存天数，尚未启用自动取消资格。',
                  'Share caps range from 0 to 20% in 0.1% steps. Inactivity accepts 0 to 365 days. Zero disables cancellation. Automatic cancellation is not active.',
                )
          }}
        </p>
        <p v-if="s.id === 'capacity'">
          {{
            t(
              '按带单执行子账号的可用 USDT 加已扣未开奖本金定档，分润钱包不计入。招新名额为基础名额加等级奖励。基础为 0 时不招新，降档不影响已跟随用户。',
              'Equity includes available USDT and pending stakes in the lead trading account. Profit sharing is excluded. Add the grade bonus only if base seats exceed zero. Existing followers keep their seats.',
            )
          }}
          <template v-if="s.values['Start.1'] == null">
            {{
              t(
                '当前沿用固定名额。启用前须确认权益读取已就绪，填全六档及各等级奖励。第一档从 0 开始，各档起点递增，基础名额不能递减。',
                'Fixed limits are in use. Verify equity access first, then complete all six tiers and bonuses. Start at zero, increase thresholds and never reduce base seats between tiers.',
              )
            }}
          </template>
        </p>
        <p v-if="s.id === 'application'">
          {{
            t(
              '可选条件留空表示不检查。设置交易条件时需填写统计天数。',
              'Leave optional conditions blank to disable them. Trading conditions require a period.',
            )
          }}
        </p>
        <p v-if="Object.keys(s.bounds).length" class="bounds">
          {{ t('平台限制', 'Platform limits') }}
          <span v-for="(v, k) in s.bounds" :key="k"
            >{{ label(String(k), en) }} {{ v }}</span
          >
        </p>
        <fieldset
          :class="{ capacity: s.id === 'capacity' }"
          :disabled="
            busy ||
            !current.canWrite ||
            !s.writable ||
            !save ||
            (!!editing && editing !== s.id)
          "
          @input="saved = ''"
        >
          <label
            v-for="(v, k) in s.values"
            :key="k"
            :class="{ 'grade-start': String(k).startsWith('cap.') }"
            >{{ fieldLabel(String(k), s.id) }}
            <input
              v-if="typeof v === 'boolean'"
              v-model="drafts[s.id][k]"
              type="checkbox"
              :name="String(k)"
            />
            <input
              v-else
              v-model="drafts[s.id][k]"
              inputmode="decimal"
              :name="String(k)"
              maxlength="37"
              :placeholder="
                optional.includes(String(k))
                  ? t('可选', 'Optional')
                  : t('未配置', 'Not set')
              "
              :required="!optional.includes(String(k))"
            />
          </label>
        </fieldset>
      </form>
    </template>
  </section>
</template>
<style scoped>
.management {
  height: 100%;
  container-type: inline-size;
  overflow: auto;
  padding: 2px 8px 24px;
  box-sizing: border-box;
}
header,
.bar,
.bounds {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
header {
  padding: 12px 0;
  position: sticky;
  top: 0;
  background: var(--mm-color-panel);
  z-index: 1;
}
select,
input,
button,
.management-form {
  color: inherit;
  border: 1px solid var(--mm-color-line);
  border-radius: var(--mm-radius-sm);
  background: var(--mm-color-panel);
  font: inherit;
  padding: 8px;
  max-width: 100%;
  box-sizing: border-box;
}
button {
  cursor: pointer;
  padding: 7px 16px;
}
button[type='submit'] {
  margin-inline-start: auto;
  background: var(--mm-color-primary, #397add);
  color: white;
}
button:disabled {
  opacity: 0.5;
  cursor: default;
}
.management-form {
  margin: 12px 0;
  padding: 18px;
}
.bar {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--mm-color-line);
}
fieldset {
  border: none;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(218px, 100%), 1fr));
  gap: 16px;
  padding: 16px 0 0;
  margin: 0;
}
.grade-start {
  grid-column-start: 1;
}
.capacity {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
@container (min-width: 820px) {
  .capacity {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@container (min-width: 1220px) {
  .capacity {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}
label {
  display: flex;
  gap: 6px;
  flex-direction: column;
  align-items: flex-start;
  font-size: 13px;
  min-width: 0;
}
input:not([type='checkbox']) {
  width: 100%;
}
input[type='checkbox'] {
  width: 20px;
  height: 20px;
  accent-color: var(--mm-color-primary);
}
small,
p {
  font-size: 13px;
  opacity: 0.83;
}
.management-error {
  color: var(--mm-color-danger, #cf4747);
}
.management-success {
  color: var(--mm-color-success, #249769);
}
</style>
