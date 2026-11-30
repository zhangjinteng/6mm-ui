<script setup lang="ts">
import { computed, onDeactivated, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { settingEnglish } from './settings-locale'
import { MmButton } from '../button'
import { MmCard } from '../card'
import { MmDrawer } from '../drawer'
import { MmInput } from '../input'
import { MmSegmented } from '../segmented'
import { MmTable } from '../table'
import { MmTag } from '../tag'
import { usePeople, qualification } from './people-model'
import { useBook } from './session-book'
import { aliases, applicationGroups, businessGroups, fixedRules, gradeCommonFields, gradeError, gradeFields, grades, useSettings, numberField, pageAvailable, pageTitles, validateFields } from './settings-model'
import type { Business, SettingField, SettingGroup, SettingsHost, Values } from './settings-model'
import { authorizedSymbols, coinError, coinScope, demoAmount, demoGroups, effectiveCoin, games, hasPeriods, periods, scopedCoinFields, tagCatalog, tagFields } from './settings-catalog'

const { locale } = useLocale()
const t = (text: string) => locale.value === 'en-US' ? settingEnglish(text) : text
const props = withDefaults(defineProps<{ host: SettingsHost; page: string; authorized?: boolean }>(), { authorized: true })
const emit = defineEmits<{ navigate: [page: string, reference?: string] }>()
const people = usePeople()
const { loadSettings, saveSettings } = useSettings()
const operationBook = useBook(() => props.host)
const page = computed(() => aliases[props.page] ?? props.page)
const accessible = computed(() => props.authorized && pageAvailable(props.host, page.value))
const business = ref<Business>('合约')
const game = ref('全部玩法')
const query = ref('')
const status = ref('全部状态')
const notice = ref('')
const error = ref('')
const listPage = computed(() => ['copy-display', 'copy-products'].includes(page.value))
const showBusiness = computed(() => listPage.value || ['copy-grade-settings', 'copy-frontend-settings'].includes(page.value))
const groups = computed<SettingGroup[]>(() => {
  if (page.value === 'copy-rules') return businessGroups
  if (page.value === 'copy-application-settings') return applicationGroups()
  if (page.value === 'copy-frontend-settings') return demoGroups(business.value)
  return []
})
const formFields = computed(() => groups.value.flatMap(g => g.fields))
const formScope = computed(() => [props.host, page.value, page.value === 'copy-frontend-settings' ? business.value : '共用'].join('/'))
const form = ref<Values>({})
const lastSaved = ref<Values>({})
const dirty = computed(() => Object.keys(form.value).some(k => form.value[k] !== lastSaved.value[k]))
function resetForm() {
  form.value = loadSettings(formScope.value, formFields.value)
  lastSaved.value = { ...form.value }
  error.value = ''
}
function formValue(field: SettingField) {
  if (page.value === 'copy-frontend-settings') {
    if (field.key === 'budget' && form.value.fund === '模拟跟单') return loadSettings('platform/copy-rules/共用', businessGroups.flatMap(g => g.fields)).trialBudget
    if (form.value.force === '开启' && ['mode', 'ratio', 'fixed', 'loss'].includes(field.key)) return form.value['rec_' + field.key]
  }
  return form.value[field.key]
}
function disabledField(field: SettingField) {
  if (field.when && form.value[field.when[0]] !== field.when[1]) return true
  if (page.value !== 'copy-frontend-settings') return false
  if (field.key === 'budget') return form.value.fund === '模拟跟单'
  if (form.value.force === '开启' && ['mode', 'ratio', 'fixed', 'loss'].includes(field.key)) return true
  const mode = form.value[field.key.startsWith('rec_') ? 'rec_mode' : 'mode']
  if (field.key.endsWith('ratio')) return mode !== '按比例跟单'
  return field.key.endsWith('fixed') && mode !== '固定金额'
}
function submitForm() {
  if (!accessible.value) return
  const values = { ...form.value }
  error.value = validateFields(formFields.value.filter(f => !disabledField(f)), values)
  if (!error.value && page.value === 'copy-frontend-settings') {
    if (values.fund === '真实跟单' && +values.budget < +values.minimum) error.value = '投入金额不能低于带单员设置的最低跟单金额'
    if (values.fund === '模拟跟单' && loadSettings('platform/copy-rules/共用', businessGroups.flatMap(g => g.fields)).trialEnabled === '关闭') error.value = '模拟跟单设置已关闭新建项目'
  }
  if (error.value) return
  saveSettings(formScope.value, values)
  lastSaved.value = { ...values }
  notice.value = '已保存当前预览配置'
}

const gradeScope = computed(() => 'platform/grade/' + business.value)
const platformFields = computed(() => gradeFields(business.value))
const gradeValues = computed(() => loadSettings(gradeScope.value, platformFields.value))
const gradeCommon = computed(() => loadSettings('platform/grade/common', gradeCommonFields))
const rateScope = computed(() => props.host + '/grade-rates/' + business.value)
const rateFields = computed(() => grades.map((grade, i) => {
  const cap = Number(gradeValues.value['cap' + i])
  return numberField('rate' + i, grade + '实际分润比例（%）', Math.min(10, cap), 0, cap, .1)
}))
const rates = computed(() => loadSettings(rateScope.value, rateFields.value))
const fundingRows = computed(() => grades.map((_, i) => ({ id: i, start: gradeValues.value['start' + i], seats: gradeValues.value['seats' + i] })))
const gradeRows = computed(() => grades.map((name, i) => {
  const row: Record<string, string | number> = { id: i, name }
  for (const key of ['volume', 'equity', 'count', 'extra', 'cap']) row[key] = gradeValues.value[key + i]
  row.rate = Math.min(+rates.value['rate' + i], +gradeValues.value['cap' + i])
  return row
}))
const cols = (pairs: string[][]) => pairs.map(([key, title]) => ({ key, title:t(title) }))
const fundingCols = computed(() => cols([['start', '资金档位起点（U）'], ['seats', '基础跟单名额'], ...(props.host === 'platform' ? [['action', '操作']] : [])]))
const gradeCols = computed(() => cols([['name','等级'], ['volume',business.value === '合约' ? '7天成交额（U）' : '7天已结算下注额（U）'], ['equity','用户总权益（U）'], ['count','或跟单人数'], ['extra','额外名额'], ['cap','平台分润上限（%）'], ['rate','所属实际比例（%）'], ['action','操作']]))

const tagKey = (i: number) => 'platform/tag/' + business.value + '/' + i
const tags = computed(() => tagCatalog(business.value).map(row => {
  const config = loadSettings(tagKey(row.index), tagFields(row.index))
  const matched = people.leaders.filter(l => l.business === business.value && qualification(l) === '正常').flatMap(l => {
    const closed = operationBook.value.leadOrders.filter(r => r.leaderId === l.id && r.business === business.value && r.pnl !== '')
    const recent = closed.filter(r => r.time.slice(0, 10) >= '2026-11-24')
    const days = Math.floor((Date.UTC(2026,10,30) - Date.parse(l.applied.slice(0,10) + 'T00:00:00Z')) / 86400000)
    const settled = closed.filter(r => r.end >= '2026-11-01')
    const prediction = business.value === '预测'
    const activeDays = (rows: typeof settled) => new Set(rows.map(r => r.end.slice(0, 10))).size
    const netProfit = (rows: typeof settled) => rows.reduce((sum, r) => sum + Number(r.pnl), 0)
    const enoughTrades = settled.length >= (prediction ? 200 : 30) && (!prediction || activeDays(settled) >= 7)
    const profitableWeeks = [9,16,23].every(start => {
      // Monday 30 November follows three complete weeks starting on 9, 16 and 23 November.
      const week = closed.filter(r => Number(r.end.slice(8,10)) >= start && Number(r.end.slice(8,10)) < start + 7 && r.end.startsWith('2026-11'))
      return week.length >= (prediction ? 30 : 5) && netProfit(week) > 0
    })
    const copies = operationBook.value.followOrders.filter(r => r.leaderId === l.id && r.business === business.value && r.end >= '2026-11-01')
    const executing = new Set(people.relations.filter(r => r.leaderKey === l.key && r.status === '跟单中').map(r => r.uid)).size
    const eligible = [
      true, days < 30, days >= 30, closed.length >= 1, recent.length >= 1,
      recent.length >= (prediction ? 100 : 20) && (!prediction || activeDays(recent) >= 3),
      profitableWeeks, enoughTrades && parseFloat(l.roi) >= 20,
      enoughTrades && parseFloat(l.drawdown) <= 10 && parseFloat(l.roi) > 0,
      enoughTrades && netProfit(settled) > 0 && (prediction || parseFloat(l.winRate) >= 60),
      netProfit(copies) >= 1000 && new Set(copies.map(r => r.uid)).size >= 10, executing >= 50,
    ][row.index]
    if (!eligible || config.on !== '开启') return []
    const evidence = row.index === 0 ? '资格正常' : row.index < 3 ? `取得资格 ${days} 天` : row.index < 6 ? `有效订单 ${row.index === 3 ? closed.length : recent.length} 笔` : row.rule
    return [{ id: l.key, uid: l.uid, nickname: l.nickname, owner: l.ownerName, evidence }]
  })
  return { ...row, on: config.on, priority: config.priority, matched }
}).filter(r => (r.name.includes(query.value.trim()) || t(r.name).toLowerCase().includes(query.value.trim().toLowerCase())) && (status.value === '全部状态' || r.on === status.value)).sort((a,b) => +a.priority - +b.priority))
const coins = computed(() => {
  const products = business.value === '合约' ? ['合约'] : game.value === '全部玩法' ? games : [game.value]
  return products.flatMap(product => authorizedSymbols(props.host).map(symbol => {
    const config = effectiveCoin(loadSettings,props.host, product, symbol)
    return { id: product + symbol, product, symbol, ...config, on: config.on, periodText: hasPeriods(product) ? periods.filter(p => config['period'+p] === '开启').join(' / ') : product === '合约' ? '永续合约' : '原玩法时间窗' }
  })).filter(r => r.symbol.toUpperCase().includes(query.value.trim().toUpperCase()) && (status.value === '全部状态' || r.on === status.value))
})
const coinCols = computed(() => cols([['symbol','币种'], ['product','玩法'], ['periodText','开放周期'], ...(business.value === '合约' ? [['maxLeverage','最高跟单杠杆']] : []), ['maxOrder', business.value === '合约' ? '单笔保证金上限（U）' : '单笔下注上限（U）'], ['symbolCap', business.value === '合约' ? '单合约保证金上限（U）' : '单币种未开奖上限（U）'], ['on','跟单状态'], ['action','操作']]))
const tagCols = computed(() => cols([['name','标签名称'],['kind','类型'],['period','统计周期'],['rule','固定判定条件'],['priority','排序'],['on','状态'],['matched','达标人数'],['action','操作']]))

interface Editor {
  kind: 'grade' | 'common' | 'rate' | 'coin' | 'tag' | 'period' | 'matched'
  title: string
  scope: string
  fields: SettingField[]
  hint?: string
  index?: number
  product?: string
  symbol?: string
}
const editor = ref<Editor>()
const draft = ref<Values>({})
const editorError = ref('')
function openEditor(spec: Editor, current?: Values) {
  if (!accessible.value) return
  draft.value = current ? { ...current } : loadSettings(spec.scope, spec.fields)
  editorError.value = ''
  editor.value = spec
  notice.value = ''
}
function editGrade(i: number, funding = false) {
  if (funding && (i === 0 || props.host !== 'platform')) return
  const policy = props.host === 'platform'
  const keys = funding ? ['start','seats'] : ['volume','equity','count','extra','cap']
  const fields = policy ? platformFields.value.filter(f => keys.some(k => f.key === k + i)) : []
  if (!funding) fields.push(rateFields.value[i])
  openEditor({ kind: policy ? 'grade' : 'rate', title: business.value + ' · ' + (funding ? '资金档位 ' + (i + 1) : grades[i]), scope: gradeScope.value, fields, index: i,
    hint: funding ? '最低资金档固定为零，后续档位依次增加。' : '实际比例按业务等级使用，不能超过平台分润上限。' }, { ...gradeValues.value, ...rates.value, ['rate' + i]: String(gradeRows.value[i].rate) })
}
function editCoin(product: string, symbol: string) {
  openEditor({ kind: 'coin', title: symbol + ' · ' + product, scope: coinScope(props.host, product, symbol), fields: scopedCoinFields(loadSettings,props.host, product, symbol), product, symbol,
    hint: '跟单参数只能收紧原产品及上级已开放的范围。已有仓位、开奖与结算继续处理。' }, effectiveCoin(loadSettings,props.host, product, symbol))
}
function editPeriod(period: string) {
  const { product, symbol } = editor.value!
  const base = effectiveCoin(loadSettings,props.host, product!, symbol!)
  let fields = [numberField('minOrder','周期单笔最小额（U）',+base.minOrder,+base.minOrder,+base.maxOrder,.01), numberField('maxOrder','周期单笔最大额（U）',+base.maxOrder,+base.minOrder,+base.maxOrder,.01)]
  if (product === games[0]) fields.push(numberField('odds','最低赔率（含本金）',1.5,1.01,100,.01))
  if (props.host !== 'platform') {
    const upper = loadSettings(coinScope('platform',product!,symbol!)+'/'+period, fields)
    fields = fields.map(f => ({...f, min: f.key === 'minOrder' || f.key === 'odds' ? Math.max(f.min!,+upper[f.key]) : f.min, max: f.key === 'maxOrder' ? Math.min(f.max!,+upper[f.key]) : f.max, initial:String(Math.min(f.max!,Math.max(f.min!,+upper[f.key]))) }))
  }
  openEditor({kind:'period', title: symbol + ' · ' + product + ' · ' + period, scope:coinScope(props.host,product!,symbol!)+'/'+period, fields, product, symbol,
    hint:'周期参数只影响本币种、本玩法的该周期。'})
}
function saveEditor() {
  const e = editor.value
  if (!e || !accessible.value || e.kind === 'matched') return
  const values = { ...draft.value }
  let fields = e.fields
  if (e.kind === 'grade') fields = fields.map(f => f.key === 'rate' + e.index ? {...f,max:+values['cap'+e.index]} : f)
  editorError.value = validateFields(fields, values)
  if (editorError.value) return
  if (e.kind === 'grade') editorError.value = gradeError(values)
  if (e.kind === 'coin') editorError.value = coinError(values,e.product!)
  if (e.kind === 'period' && +values.minOrder > +values.maxOrder) editorError.value = '周期单笔最小额不能超过最大额'
  if (editorError.value) return
  if (e.kind === 'grade' || e.kind === 'rate') {
    if (e.kind === 'grade' && props.host === 'platform') saveSettings(e.scope, Object.fromEntries(platformFields.value.map(f => [f.key, values[f.key]])))
    if (e.fields.some(f => f.key === 'rate' + e.index)) saveSettings(rateScope.value, {...rates.value, ['rate'+e.index]: values['rate'+e.index]})
  } else saveSettings(e.scope, Object.fromEntries(fields.map(f => [f.key, f.locked ? f.initial : values[f.key]])))
  editor.value = undefined
  notice.value = '已保存当前预览配置'
}
function editTag(index: number, matches = false) {
  const tag = tags.value.find(t => t.index === index)
  if (!tag || props.host !== 'platform') return
  openEditor({ kind: matches ? 'matched' : 'tag', title: tag.name + (matches ? ' · 达标带单员' : ' · 标签配置'), scope:tagKey(index), fields:tagFields(index), index, hint: tag.rule })
}
const matched = computed(() => tags.value.find(t => t.index === editor.value?.index)?.matched ?? [])
watch(() => [props.host, page.value], () => { business.value = '合约'; game.value = '全部玩法'; query.value = ''; status.value = '全部状态' })
watch([formScope, business, () => props.authorized], () => { resetForm(); notice.value = ''; editor.value = undefined }, { immediate:true })
onDeactivated(() => { editor.value = undefined })
const optionText = (e: Event) => (e.target as HTMLSelectElement).value
</script>

<template>
  <p v-if="!accessible" role="status">{{t('当前身份没有此配置页的访问权限。')}}</p>
  <section v-else class="settings">
    <header class="settings-heading"><div><h2>{{ t(pageTitles[page]) }}</h2>
      <p v-if="page === 'copy-rules'">{{t('管理全平台跟单开关、真实执行名额及模拟项目。')}}</p>
      <p v-if="page === 'copy-application-settings'">{{t('申请入口和审核方式共用，合约、预测分别检查准入条件。')}}</p>
      <p v-if="page === 'copy-grade-settings'">{{ t(host === 'platform' ? '按业务制定资金档位、等级条件及分润上限。' : '查看平台等级规则，在授权上限内配置本级实际分润比例。') }}</p>
      <p v-if="page === 'copy-products'">{{ t(host === 'platform' ? '设置原产品已开放币种的跟单限制。' : '仅展示当前主体已获授权的币种，参数受平台范围约束。') }}</p>
      <p v-if="page === 'copy-display'">{{t('按业务管理固定标签的启用状态、展示顺序，查看达标带单员。')}}</p>
      <p v-if="page === 'copy-frontend-settings'">{{t('模拟带单员推荐参数与用户跟单设置，使用交易前资产试算单笔金额。')}}</p>
    </div><div v-if="groups.length" class="settings-actions">
      <MmButton :disabled="!dirty" @click="resetForm(); notice = '已取消未保存的修改'">{{t('取消修改')}}</MmButton>
      <MmButton variant="primary" :disabled="!dirty" @click="submitForm">{{t('保存当前配置')}}</MmButton>
    </div></header>
    <p v-if="notice" role="status" class="notice">{{ t(notice) }}</p>
    <p v-if="error" role="alert" class="error">{{ t(error) }}</p>
    <div v-if="showBusiness" class="settings-toolbar">
      <MmSegmented :aria-label="t('业务')" :options="['合约','预测'].map(value => ({value,label:t(value)}))" :model-value="business" @update:model-value="business = $event === '预测' ? '预测' : '合约'"/>
      <template v-if="listPage">
        <select v-if="page === 'copy-products' && business === '预测'" v-model="game" :aria-label="t('预测玩法')"><option v-for="item in ['全部玩法',...games]" :key="item" :value="item">{{ t(item) }}</option></select>
        <MmInput v-model="query" type="search" :aria-label="t(page === 'copy-products' ? '搜索币种' : '搜索标签名称')" :placeholder="t(page === 'copy-products' ? '搜索币种' : '搜索标签名称')" clearable/>
        <select v-model="status" :aria-label="t('筛选状态')"><option v-for="v in ['全部状态','开启','关闭']" :key="v" :value="v">{{ t(v) }}</option></select>
        <MmButton v-if="query || status !== '全部状态' || game !== '全部玩法'" @click="query=''; status='全部状态'; game='全部玩法'">{{t('重置筛选')}}</MmButton>
      </template>
    </div>
    <div v-if="groups.length" class="settings-panels">
      <MmCard v-for="group in groups" :key="group.title" :title="t(group.title)" :subtitle="group.hint && t(group.hint)">
        <div class="settings-fields"><label v-for="field in group.fields" :key="field.key" class="settings-field">
          <span>{{ t(field.label) }}</span>
          <select v-if="field.kind === 'choice'" :value="formValue(field)" :disabled="disabledField(field)" @change="form[field.key]=optionText($event)"><option v-for="v in field.options" :key="v" :value="v">{{ t(v) }}</option></select>
          <span v-else-if="field.kind === 'switch'" class="toggle"><input v-model="form[field.key]" type="checkbox" role="switch" true-value="开启" false-value="关闭" :aria-label="t(field.label)"/>{{ t(form[field.key]) }}</span>
          <MmInput v-else type="number" :model-value="formValue(field)" :disabled="disabledField(field)" :min="field.min" :max="field.max" :step="field.step" :aria-label="t(group.title)+' '+t(field.label)" @update:model-value="form[field.key]=$event"/>
          <small v-if="field.hint">{{ t(field.hint) }}</small>
        </label></div>
      </MmCard>
      <MmCard v-if="page === 'copy-rules'" :title="t('固定规则说明')"><details v-for="[label, note] in fixedRules" :key="label"><summary>{{t(label)}}</summary><p>{{t(note)}}</p></details></MmCard>
      <MmCard v-if="page === 'copy-frontend-settings'" :title="t('本笔跟单试算')"><strong class="amount">{{t(demoAmount(form))}}</strong><p>{{t(fixedRules[2][1])}}</p><small>{{t('整体止损触发后暂停新增，保留本轮订阅与累计盈亏。')}}</small></MmCard>
    </div>
    <template v-else-if="page === 'copy-grade-settings'">
      <MmCard :title="t('降级与资格规则')"><template #extra><MmButton v-if="host === 'platform'" size="sm" @click="openEditor({kind:'common',title:'降级与资格规则',scope:'platform/grade/common',fields:gradeCommonFields})">{{t('编辑规则')}}</MmButton></template>
        <p><template v-if="locale === 'en-US'">Downgrade after {{gradeCommon.downgrade}} consecutive days below criteria. {{+gradeCommon.inactive ? 'Disqualify after '+gradeCommon.inactive+' inactive days.' : 'Automatic disqualification for inactivity is disabled.'}}</template><template v-else>连续 <b>{{gradeCommon.downgrade}}</b> 天不达标时降级。{{+gradeCommon.inactive ? '连续 '+gradeCommon.inactive+' 天未带单时取消资格。' : '未带单不自动取消资格。'}}</template></p>
      </MmCard>
      <MmCard :title="t('资金对应基础名额')" :subtitle="t('总名额等于资金档基础名额加本业务等级额外名额。')"><MmTable :columns="fundingCols" :data="fundingRows"><template #cell-action="{row}"><MmButton v-if="+row.id > 0" size="sm" variant="text" @click="editGrade(+row.id,true)">{{t('编辑档位')}}</MmButton><span v-else>{{t('固定')}}</span></template></MmTable></MmCard>
      <MmCard :title="t('等级条件与额外奖励')" :subtitle="t('近7天交易额须达标，用户总权益与跟单人数满足一项即可。')"><MmTable :columns="gradeCols" :data="gradeRows"><template #cell-name="{value}">{{t(String(value))}}</template><template #cell-action="{row}"><MmButton size="sm" variant="text" @click="editGrade(+row.id)">{{ t(host === 'platform' ? '编辑等级' : '编辑实际比例') }}</MmButton></template></MmTable></MmCard>
    </template>
    <MmTable v-else-if="page === 'copy-products'" :columns="coinCols" :data="coins" :empty-text="t('没有符合筛选条件的币种')"><template v-for="key in ['product','periodText']" #[`cell-${key}`]="{value}">{{t(String(value))}}</template><template #cell-on="{value}"><MmTag :type="value === '开启' ? 'success' : 'default'">{{t(String(value))}}</MmTag></template><template #cell-action="{row}"><MmButton size="sm" variant="text" @click="editCoin(row.product,row.symbol)">{{t('配置')}}</MmButton></template></MmTable>
    <MmTable v-else-if="page === 'copy-display'" :columns="tagCols" :data="tags" row-key="name" :empty-text="t('没有符合筛选条件的标签')"><template v-for="key in ['name','kind','period','rule']" #[`cell-${key}`]="{value}">{{t(String(value))}}</template><template #cell-on="{value}"><MmTag :type="value === '开启' ? 'success' : 'default'">{{t(String(value))}}</MmTag></template><template #cell-matched="{row}"><MmButton size="sm" variant="text" @click="editTag(row.index,true)">{{row.matched.length}}{{locale === 'en-US' ? '' : ' 人'}}</MmButton></template><template #cell-action="{row}"><MmButton size="sm" variant="text" @click="editTag(row.index)">{{t('编辑')}}</MmButton></template></MmTable>
    <MmDrawer :model-value="!!editor" :title="editor && t(editor.title)" size="min(560px, 96vw)" @update:model-value="!$event && (editor = undefined)">
      <div v-if="editor" class="settings-editor">
        <p v-if="editor.hint">{{t(editor.hint)}}</p>
        <p v-if="editorError" role="alert" class="error">{{t(editorError)}}</p>
        <MmTable v-if="editor.kind === 'matched'" :columns="cols([['uid','UID'],['nickname','带单员'],['owner','归属'],['evidence','达标依据'],['action','操作']])" :data="matched" :empty-text="t('当前没有达标带单员')"><template #cell-evidence="{value}">{{t(String(value))}}</template><template #cell-action="{row}"><MmButton variant="text" size="sm" @click="editor=undefined; emit('navigate','copy-leaders',row.id)">{{t('查看')}}</MmButton></template></MmTable>
        <div v-else class="settings-fields"><label v-for="field in editor.fields" :key="field.key" class="settings-field">
          <span>{{t(field.label)}}</span>
          <span v-if="field.kind === 'switch'" class="toggle"><input v-model="draft[field.key]" type="checkbox" role="switch" true-value="开启" false-value="关闭" :disabled="field.locked" :aria-label="t(field.label)"/>{{t(draft[field.key])}}</span>
          <MmInput v-else v-model="draft[field.key]" type="number" :min="field.min" :max="field.max" :step="field.step" :aria-label="t(field.label)"/>
          <small v-if="field.kind === 'number'">{{t('允许范围')}} {{field.min}} – {{field.max}}</small>
        </label></div>
        <section v-if="editor.kind === 'coin' && hasPeriods(editor.product!)" class="periods">
          <h3>{{t('逐周期参数')}}</h3><p>{{t('使用已保存的币种范围配置周期。')}}</p>
          <MmButton v-for="p in periods.filter(p => effectiveCoin(loadSettings,host,editor!.product!,editor!.symbol!)['period'+p] === '开启')" :key="p" size="sm" :disabled="editor.fields.some(f => draft[f.key] !== effectiveCoin(loadSettings,host,editor!.product!,editor!.symbol!)[f.key])" @click="editPeriod(p)">{{t(p)}}</MmButton>
        </section>
      </div>
      <template #footer><MmButton @click="editor=undefined">{{editor?.kind === 'matched' ? (locale === 'en-US' ? 'Close' : '关闭') : t('取消')}}</MmButton><MmButton v-if="editor?.kind !== 'matched'" variant="primary" @click="saveEditor">{{t('保存')}}</MmButton></template>
    </MmDrawer>
  </section>
</template>

<style scoped>
.settings,.settings-editor{display:grid;gap:16px;min-width:0;color:var(--mm-color-text,#263248)}
.settings-heading,.settings-toolbar,.settings-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.settings-heading{justify-content:space-between}.settings-heading h2{margin:0;font-size:20px}.settings p,.settings-editor p{margin:5px 0;line-height:1.6}.settings-heading p,.settings small,.settings-editor p,.settings-editor small{color:var(--mm-color-text-secondary,#657188)}
.settings-toolbar>.mm-input{max-width:210px}.settings-panels{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));align-items:start}
.settings-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:18px 20px}.settings-field{display:flex;flex-direction:column;gap:6px;min-width:0;font-size:14px}.settings-field>span:first-child{font-weight:550}.settings-field small{font-size:12px;line-height:1.5}
.settings select{border:1px solid var(--mm-color-border,#cbd5e1);border-radius:5px;min-height:32px;padding:4px 10px;background:var(--mm-color-bg,#fff);color:inherit}.toggle{display:flex;align-items:center;gap:7px;min-height:32px}.toggle input{accent-color:var(--mm-color-primary,#285acb);width:18px;height:18px}
.settings details+details{margin-top:10px}.settings summary{cursor:pointer;font-weight:550}.amount{font-size:23px;font-variant-numeric:tabular-nums}.error,.notice{padding:8px 12px;border-radius:5px}.error{background:#fff1f0;color:#a31b24}.notice{background:#eff9f2;color:#23613a}.periods .mm-button{margin:3px}.settings-editor{padding:6px 0}
@media(max-width:620px){.settings-toolbar>.mm-input{max-width:100%}.settings-fields{grid-template-columns:1fr}}
</style>
