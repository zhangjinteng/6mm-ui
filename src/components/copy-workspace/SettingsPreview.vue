<script setup lang="ts">
import { computed, onDeactivated, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { settingEnglish } from './settings-locale'
import { MmButton, MmCheckbox, MmDialog, MmIcon, MmInputNumber, MmProTable, MmSelect, MmTable, MmTag } from '@work-gpt/6mm-ui'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import PlayerSettings from './PlayerSettings.vue'
import GradeSettings from './GradeSettings.vue'
import SettingSwitch from './SettingSwitch.vue'
import type { TableRow, TableSortState } from '../table'
import type { CopyWorkspaceData } from './data'
import { aliases, fixedRules, tagGuide, pageAvailable, pageTitles, validateFields } from './settings-model'
import type { Business, SettingField, SettingGroup, SettingsHost, Values } from './settings-model'
import { coinEditorFields, coinError, coinScope, games, hasPeriods } from './settings-catalog'

const { locale } = useLocale()
const t = (text: string) => locale.value === 'en-US' ? settingEnglish(text) : text
const props = withDefaults(defineProps<{ host: SettingsHost; data: CopyWorkspaceData; page: string; authorized?: boolean }>(), { authorized: true })
const emit = defineEmits<{ navigate: [page: string, reference?: string] }>()
const settings = computed(() => props.data.settings!)
const loadSettings = (scope:string, fields:SettingField[]) => settings.value.load(scope, fields)
const busy = ref(false)
const page = computed(() => aliases[props.page] ?? props.page)
const accessible = computed(() => props.authorized && pageAvailable(props.host, page.value))
const business = ref<Business>('合约')
const game = ref('全部玩法')
const query = ref('')
const status = ref('全部状态')
const notice = ref('')
const error = ref('')
const listPage = computed(() => ['copy-display', 'copy-products'].includes(page.value))
const frontend = computed(()=>page.value==='copy-frontend-settings')
const savedForm = ref<Values>({})
const dirty = computed(()=>Object.keys(form.value).some(k=>form.value[k]!==savedForm.value[k]))
const tagHelp = ref(false)
const listFilters = ref<QueryBarValue>({})
const currentPage = ref(1), pageSize = ref(20)
const listFields = computed<QueryBarField[]>(()=>[
  {key:'business',type:'segmented',label:t('业务'),width:108,defaultValue:'合约',options:options(['合约','预测'])},
  ...(page.value==='copy-products' && business.value==='预测' ? [{key:'game',type:'select' as const,label:t('预测玩法'),width:128,clearable:false,defaultValue:'全部玩法',options:options(['全部玩法',...games])}]:[]),
  {key:'keyword',type:'keyword',label:t(page.value==='copy-products'?'搜索币种':'搜索标签名称'),width:165},
  {key:'status',type:props.host==='platform' && page.value==='copy-products'?'segmented':'select',label:t(page.value==='copy-products'?'跟单状态':'标签开关'),width:165,clearable:false,defaultValue:'全部状态',options:[{value:'全部状态',label:t(page.value==='copy-display'?'全部标签状态':props.host==='platform'?'全部':'全部跟单状态')},...options(['开启','关闭'])]},
])
function filterList(v:QueryBarValue) {
  listFilters.value=v
  business.value=v.business==='预测'?'预测':'合约'
  game.value=String(v.game||'全部玩法')
  status.value=String(v.status||'全部状态')
  query.value=String(v.keyword||'')
  currentPage.value=1
}
function conditions(group:SettingGroup) {
  return page.value==='copy-application-settings' ? group.fields.filter(f=>f.when && group.fields.some(x=>x.key===f.when![0] && x.kind==='switch')) : []
}
function otherFields(group:SettingGroup) {
  const paired=conditions(group)
  return group.fields.filter(f=>!paired.some(n=>n===f || n.when![0]===f.key))
}
const groups = computed<SettingGroup[]>(() => {
  if (page.value === 'copy-rules') return settings.value.businessGroups
  if (page.value === 'copy-application-settings') return settings.value.applicationGroups
  return []
})
const formFields = computed(() => groups.value.flatMap(g => g.fields))
const formScope = computed(() => [props.host, page.value, '共用'].join('/'))
const form = ref<Values>({})
function resetForm() {
  savedForm.value = {...loadSettings(formScope.value, formFields.value)}
  form.value = {...savedForm.value}
  error.value = ''
}
function disabledField(field: SettingField) {
  return !settings.value.save || !!field.locked || !!(field.when && form.value[field.when[0]] !== field.when[1])
}
async function submitForm() {
  const save = settings.value.save
  if (!accessible.value || !save || busy.value) return
  const values = { ...form.value }
  error.value = validateFields(formFields.value.filter(f => !disabledField(f)), values)
  if (error.value) return
  const target = formScope.value
  busy.value = true
  try {
    await save({[target]:values})
    if (target === formScope.value) {savedForm.value=values; notice.value = '保存成功'}
  } catch { if (target === formScope.value) error.value = '保存失败' }
  finally { busy.value = false }
}

const cols = (pairs: string[][]) => pairs.map(([key, title]) => ({ key, title:t(title) }))
const tagKey = (i: number) => 'platform/tag/' + business.value + '/' + i
const tags = computed(() => settings.value.tags(business.value).map(row => {
  const config = loadSettings(tagKey(row.index), settings.value.tagFields(row.index))
  const matched = settings.value.matches(business.value, row)
  return { ...row, on: config.on, priority: config.priority, matched }
}).filter(r => (r.name.includes(query.value.trim()) || t(r.name).toLowerCase().includes(query.value.trim().toLowerCase())) && (status.value === '全部状态' || r.on === status.value)).sort((a,b) => +a.priority - +b.priority))
const coins = computed(() => {
  const products = business.value === '合约' ? ['合约'] : game.value === '全部玩法' ? games : [game.value]
  return products.flatMap(product => (settings.value.symbolsFor?.(product) ?? settings.value.symbols).map(symbol => {
    const config = settings.value.coinValues(product, symbol)
    return { id: product + symbol, product, symbol, ...config, on: config.on, periodText: hasPeriods(product) ? Object.keys(config).filter(k => k.startsWith('period') && config[k] === '开启').map(k => k.slice(6)).join(' / ') : product === '合约' ? '永续合约' : '原玩法时间窗' }
  })).filter(r => r.symbol.toUpperCase().includes(query.value.trim().toUpperCase()) && (status.value === '全部状态' || r.on === status.value))
})
const coinCols = computed(() => cols([['symbol','币种'], ...(business.value==='预测'?[['product','预测玩法']]:[]), ['periodText','开放周期'], ...(business.value === '合约' ? [['maxLeverage','最高跟单杠杆']] : []), ['maxOrder', business.value === '合约' ? '单笔保证金上限（U）' : '单笔下注上限（U）'], ['symbolCap', business.value === '合约' ? '单合约保证金上限（U）' : '单币种未开奖上限（U）'], ['updatedAt','更新时间'], ['on','跟单状态'], ['action','操作']]).map(c=>({...c,
  sortable:c.key!=='action', width:({symbol:130,periodText:140,maxLeverage:140,maxOrder:175,symbolCap:190,updatedAt:145,on:108,action:56} as Record<string,number>)[c.key]??130, align:c.key==='action'?'center' as const:undefined, fixed:c.key==='action'?'right' as const:undefined})))
const tagCols = computed(() => cols([['name','标签名称'],['period','统计范围'],['rule','固定判定条件'],['matched','达标人数'],['priority','显示排序'],['on','标签开关'],['action','操作']]).map(c=>({...c,width:c.key==='rule'?330:c.key==='action'?56:125, align:c.key==='action'?'center' as const:undefined, fixed:c.key==='action'?'right' as const:undefined})))

const sorting = ref<TableSortState>({key:'',order:null})
const collator = computed(()=>new Intl.Collator(locale.value,{numeric:true}))
const listRows = computed<TableRow[]>(()=>{
  if (page.value!=='copy-products') return tags.value
  const rows:TableRow[] = coins.value
  const {key,order} = sorting.value
  if (!order) return rows
  return [...rows].sort((a,b)=>collator.value.compare(String(a[key]??''),String(b[key]??''))*(order==='asc'?1:-1))
})
function sortCoins(state:TableSortState) {
  sorting.value=state
  currentPage.value=1
}
const visibleRows = computed<TableRow[]>(()=>listRows.value.slice((currentPage.value-1)*pageSize.value,currentPage.value*pageSize.value))
async function toggleCoin(product:string,symbol:string,on:string) {
  const save=settings.value.save
  if (!save || busy.value || settings.value.coinFields(product,symbol).find(f=>f.key==='on')?.locked) return
  const scope=coinScope(props.host,product,symbol)
  const values={...settings.value.coinValues(product,symbol),on}
  error.value=coinError(values,product,coinPeriods(product,symbol))
  if(error.value)return
  busy.value=true
  try { await save({[scope]:{...loadSettings(scope,[]),on}}) }
  catch { error.value='保存失败' }
  finally { busy.value=false }
}
interface Editor {
  kind: 'coin' | 'tag' | 'matched'
  title: string
  scope: string
  fields: SettingField[]
  hint?: string
  periodFields?: SettingField[]
  index?: number
  product?: string
  symbol?: string
}
const editor = ref<Editor>()
const draft = ref<Values>({})
const editorError = ref('')
function openEditor(spec: Editor, current?: Values) {
  if (!accessible.value || (!settings.value.save && spec.kind !== 'matched')) return
  draft.value = current ? { ...current } : loadSettings(spec.scope, spec.fields)
  editorError.value = ''
  editor.value = spec
  notice.value = ''
}
function coinPeriods(product: string, symbol: string) {
  return hasPeriods(product) ? settings.value.coinFields(product, symbol).filter(f => f.key.startsWith('period')) : []
}
function editCoin(product: string, symbol: string) {
  const hint = product === '合约' ? '只设置该合约的新增限制' : product === '预测网格' ? '沿用原格子的价格区间和时间窗' : '只设置当前游戏、当前币种的新增限制'
  openEditor({
    kind: 'coin', title: symbol.replace('/', '') + ' · ' + product + '带单规则',
    scope: coinScope(props.host, product, symbol), fields: coinEditorFields(product, settings.value.coinFields(product, symbol)),
    periodFields: coinPeriods(product, symbol), product, symbol, hint,
  }, settings.value.coinValues(product, symbol))
}
async function saveEditor() {
  const save = settings.value.save
  const e = editor.value
  if (!e || !save || busy.value || !accessible.value || e.kind === 'matched') return
  const values = { ...draft.value }
  const fields = [...e.fields, ...(e.periodFields ?? [])]
  const optionalCap = e.kind === 'coin' && e.product === '合约' && !values.symbolCap?.trim()
  editorError.value = validateFields(fields.filter(f => !(optionalCap && f.key === 'symbolCap')), values)
  if (editorError.value) return
  if (e.kind === 'coin') editorError.value = coinError(values,e.product!,e.periodFields)
  if (editorError.value) return
  const changes = {[e.scope]: { ...loadSettings(e.scope, []), ...Object.fromEntries(fields.map(f => [f.key, f.locked ? f.initial : values[f.key] ?? ''])) }}
  busy.value = true
  try {
    await save(changes)
    if (editor.value === e) { editor.value = undefined; notice.value = '保存成功' }
  } catch { if (editor.value === e) editorError.value = '保存失败' }
  finally { busy.value = false }
}
function editTag(index: number, matches = false) {
  const tag = tags.value.find(t => t.index === index)
  if (!tag || props.host !== 'platform') return
  openEditor({ kind: matches ? 'matched' : 'tag', title: tag.name + (matches ? ' · 达标带单员' : ' · 编辑标签'), scope:tagKey(index), fields:settings.value.tagFields(index).map(f => f.key==='on' ? {...f,label:'标签开关',hint:'关闭后不授予该标签，不影响交易和带单资格。'} : {...f,label:'显示排序',hint:'数值越小越靠前，范围0至999。'}), index, hint: matches ? tag.rule : business.value })
}
const matched = computed(() => tags.value.find(t => t.index === editor.value?.index)?.matched ?? [])
watch(() => [props.host, page.value], () => {tagHelp.value=false;filterList({}); notice.value=''; error.value=''})
watch([formScope, business, settings, () => props.authorized], () => { resetForm(); notice.value = ''; editor.value = undefined }, { immediate:true })
onDeactivated(() => { editor.value = undefined })
function options(values: readonly string[] = []) {
  return values.map(value => ({ value, label: t(value) }))
}
function asNumber(value: string | undefined) {
  return value?.trim() ? Number(value) : null
}
</script>

<template>
  <p v-if="!accessible" role="status">{{t('当前身份没有此配置页的访问权限。')}}</p>
  <PlayerSettings v-else-if="frontend" :settings="settings" :t="t"/>
  <GradeSettings v-else-if="page==='copy-grade-settings'" :settings="settings" :host="host" :t="t"/>
  <section v-else class="mm-copy-settings" :class="{'copy-config-form':!listPage,'copy-config-platform':host==='platform'}">
    <header v-if="!listPage" class="copy-config-head">
      <div><h2>{{t(pageTitles[page])}}</h2>
        <p v-if="page==='copy-application-settings'">{{t('申请与审核、重新申请共用；合约和预测分别设置申请条件。')}}</p>
        <p v-else-if="page==='copy-rules'">{{t('管理总开关、真实跟单名额及模拟项目；修改后统一保存。')}}</p>
      </div>
      <div v-if="settings.save" class="copy-config-actions"><small aria-live="polite">{{t(dirty?'有未保存的修改':'没有未保存的修改')}}</small>
        <MmButton size="sm" :disabled="busy" @click="resetForm();notice=''">{{t('重置修改')}}</MmButton>
        <MmButton size="sm" variant="primary" :disabled="busy" @click="submitForm">{{t('保存当前配置')}}</MmButton>
      </div>
    </header>
    <p v-if="notice" role="status" class="notice">{{t(notice)}}</p>
    <p v-if="error" role="alert" class="error">{{t(error)}}</p>
    <div v-if="!listPage" class="copy-config-body">
      <section v-for="group in groups" :key="group.title" class="copy-config-section">
        <h3>{{t(group.title.replace('（共用）',''))}}</h3>
        <p v-if="group.hint">{{t(group.hint)}}</p>
        <div class="copy-config-grid">
          <div v-for="field in conditions(group)" :key="field.key" class="copy-condition">
            <MmCheckbox :label="t(field.key.endsWith('days')?'注册天数':'累计已结束交易笔数')" :model-value="form[field.when![0]]==='开启'" :disabled="!settings.save || busy" @update:model-value="form[field.when![0]]=$event?'开启':'关闭'"/>
            <span>{{t('至少')}}</span><MmInputNumber size="sm" :controls="false" :model-value="asNumber(form[field.key])" :disabled="busy || disabledField(field)" :min="field.min" :max="field.max" :step="field.step" :aria-label="t(group.title)+' '+t(field.label)" @update:model-value="form[field.key]=String($event??'')"/><span>{{t(field.key.endsWith('days')?'天':'笔')}}</span>
          </div>
          <div v-for="field in otherFields(group)" :key="field.key" class="copy-config-field" :class="{'switch-line':field.kind==='switch','single-number':field.key==='reapply'}">
            <div><strong>{{t(field.label)}}</strong><small v-if="field.hint && field.kind==='switch'">{{t(field.hint)}}</small></div>
            <SettingSwitch v-if="field.kind==='switch'" :label="t(field.label)" :t="t" :value="form[field.key]" :disabled="busy || disabledField(field)" @change="form[field.key]=$event"/>
            <MmSelect v-else-if="field.kind==='choice'" :model-value="form[field.key]" :options="options(field.options)" :disabled="busy || disabledField(field)" :aria-label="t(group.title)+' '+t(field.label)" @update:model-value="form[field.key]=String($event)"/>
            <MmInputNumber v-else size="sm" :controls="false" :model-value="asNumber(form[field.key])" :disabled="busy || disabledField(field)" :min="field.min" :max="field.max" :step="field.step" :aria-label="t(group.title)+' '+t(field.label)" @update:model-value="form[field.key]=String($event??'')"/>
            <small v-if="field.hint && field.kind!=='switch'">{{t(field.hint)}}</small>
          </div>
        </div>
        <small v-if="conditions(group).length">{{t('勾选后检查该条件，未勾选不检查。')}}</small>
      </section>
      <section v-if="page==='copy-rules'" class="copy-config-section"><h3>{{t('固定规则说明')}}</h3><details v-for="[label,note] in fixedRules" :key="label"><summary>{{t(label)}}</summary><p>{{t(note)}}</p></details></section>
    </div>
    <MmProTable keep-empty-header v-else class="copy-full-list" fill-height :key="page" :aria-label="t(pageTitles[page])" :columns="page==='copy-products'?coinCols:tagCols" :data="visibleRows" :sort="sorting" @sort-change="sortCoins" :row-key="page==='copy-products'?'id':'index'" :total="listRows.length"
      :query-fields="listFields" :filters="listFilters" @update:filters="filterList" @query="filterList" @reset="filterList" :columns-configurable="false" :filter-drawer="false" :refreshable="!!data.refreshPage" @refresh="data.refreshPage?.(page)" :auto-refreshable="false"
      v-model:current-page="currentPage" v-model:page-size="pageSize" :empty-text="t(page==='copy-products'?'没有符合筛选条件的币种':'没有符合筛选条件的标签')">
      <template v-for="key in ['product','periodText','period','rule']" #[`cell-${key}`]="{value}">{{t(String(value))}}</template>
      <template v-if="page==='copy-display'" #toolbar-actions><MmButton size="sm" @click="tagHelp=true">{{t('说明')}}</MmButton></template>
      <template #cell-symbol="{row}"><div class="copy-pair"><img v-if="row.iconUrl" :src="row.iconUrl" alt=""/><strong>{{String(row.symbol).split('/')[0]}}</strong><small v-if="String(row.symbol).includes('/')">/{{String(row.symbol).split('/')[1]}}</small></div></template>
      <template #cell-maxLeverage="{value}">{{value ? value+'x' : '—'}}</template>
      <template #cell-maxOrder="{value}">{{Number(value).toLocaleString(locale)}}</template>
      <template #cell-symbolCap="{value}">{{value ? Number(value).toLocaleString(locale) : t('未额外限制')}}</template>
      <template #cell-name="{value}"><MmTag type="info">{{t(String(value))}}</MmTag></template>
      <template #cell-updatedAt="{value}">{{value||'—'}}</template>
      <template #cell-on="{row}"><SettingSwitch v-if="page==='copy-products'" :t="t" :value="row.on" :label="row.symbol+' '+t('跟单状态')" :disabled="busy || !settings.save || settings.coinFields(row.product,row.symbol).find(f=>f.key==='on')?.locked" @change="toggleCoin(row.product,row.symbol,$event)"/><MmTag v-else :type="row.on==='开启'?'success':'default'">{{t(row.on)}}</MmTag></template>
      <template #cell-matched="{row}"><MmButton variant="text" size="sm" @click="editTag(row.index,true)">{{row.matched.length}}{{locale==='en-US'?'':' 人'}}</MmButton></template>
      <template #cell-action="{row}"><MmButton size="sm" icon-only :title="t(page==='copy-products'?'配置':'编辑标签')" :aria-label="t(page==='copy-products'?'配置':'编辑标签')+' '+(row.symbol || row.name)" :disabled="!settings.save" @click="page==='copy-products'?editCoin(row.product,row.symbol):editTag(row.index)"><template #icon><MmIcon name="square-pen" :size="15"/></template></MmButton></template>
    </MmProTable>
    <MmDialog v-if="page==='copy-display'" v-model="tagHelp" :title="t('标签判定说明')" :width="620">
      <dl class="copy-tag-help"><template v-for="[label,help] in tagGuide" :key="label"><dt>{{t(label)}}</dt><dd>{{t(help)}}</dd></template></dl>
    </MmDialog>
    <MmDialog :overlay-class="editor?.kind==='coin'?'copy-coin-overlay':undefined" :panel-class="editor?.kind==='coin'?'copy-coin-dialog':undefined" :subtitle="editor && editor.kind !== 'matched' && editor.hint ? t(editor.hint) : undefined" :model-value="!!editor" :title="editor && t(editor.title)" :width="620" @update:model-value="!$event && (editor = undefined)">
      <div v-if="editor" class="mm-copy-settings-editor">
        <p v-if="editor.hint && editor.kind === 'matched'">{{t(editor.hint)}}</p>
        <p v-if="editorError" role="alert" class="error">{{t(editorError)}}</p>
        <MmTable v-if="editor.kind === 'matched'" :columns="cols([['uid','UID'],['nickname','带单员'],['ownerType','归属类型'],['owner','归属名称'],['evidence','达标依据'],['action','操作']])" :data="matched" :empty-text="t('当前没有达标带单员')"><template #cell-evidence="{value}">{{t(String(value))}}</template><template #cell-action="{row}"><MmButton variant="text" size="sm" @click="editor=undefined; emit('navigate','copy-leaders',row.id)">{{t('查看带单员')}}</MmButton></template></MmTable>
        <div v-else class="mm-copy-settings-fields"><div v-for="field in editor.fields" :key="field.key" class="mm-copy-settings-field">
          <span>{{t(field.label)}}</span>
          <MmSelect v-if="field.key === 'on'" :model-value="draft.on" :options="options(['开启','关闭'])" :disabled="busy || field.locked" :aria-label="t(field.label)" @update:model-value="draft.on=String($event)"/>
          <SettingSwitch v-else-if="field.kind === 'switch'" :value="draft[field.key]" :t="t" :disabled="field.locked" :label="t(field.label)" @change="draft[field.key]=$event"/>
          <MmInputNumber v-else :controls="false" :disabled="busy || field.locked"  :placeholder="editor.product==='合约' && field.key==='symbolCap' ? t('不额外限制') : undefined" :model-value="asNumber(draft[field.key])" @update:model-value="draft[field.key]=String($event ?? '')" :min="field.min" :max="field.max" :step="field.step" :aria-label="t(field.label)"/>
          <small v-if="field.hint">{{t(field.hint)}}</small><small v-else-if="field.kind === 'number'">{{t('允许范围')}} {{field.min}} – {{field.max}}</small>
        </div>
          <fieldset v-if="editor.periodFields?.length" class="copy-coin-periods"><legend>{{t('可跟单周期')}}</legend>
            <MmCheckbox v-for="field in editor.periodFields" :key="field.key" :model-value="draft[field.key]==='开启'" :disabled="busy || field.locked" @update:model-value="draft[field.key]=$event?'开启':'关闭'">{{t(field.key.slice(6))}}</MmCheckbox>
            <small>{{t('只选择原玩法已有的周期，至少保留一个。')}}</small>
          </fieldset>
        </div>
      </div>
      <template #footer>
        <small v-if="editor?.kind==='coin'" class="copy-coin-footer">{{t(editor.product==='合约'?'仅影响新增交易，已有仓位继续处理。':'超限跳过本笔，不缩小金额；已有订单继续开奖。')}}</small>
        <small v-if="editor?.kind==='tag'" class="copy-coin-footer">{{t('仅调整当前业务标签的排序和开关，判定条件固定')}}</small>
        <MmButton :disabled="busy" @click="editor=undefined">{{editor?.kind === 'matched' ? t('关闭') : t('取消')}}</MmButton>
        <MmButton v-if="editor?.kind !== 'matched'" variant="primary" :disabled="busy" @click="saveEditor">{{t(editor?.kind==='coin'?'保存配置':'保存')}}</MmButton>
      </template>
    </MmDialog>
  </section>
</template>

<style src="./settings-layout.css"></style>
