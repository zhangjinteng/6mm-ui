<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MmButton } from '../button'
import { MmCheckbox } from '../checkbox'
import { MmInputNumber } from '../input-number'
import { MmSegmented } from '../segmented'
import { MmSelect } from '../select'
import SettingSwitch from './SettingSwitch.vue'
import { games } from './settings-catalog'
import { validateFields, type Business, type SettingField, type Values } from './settings-model'
import type { CopySettingsData } from './data'

const props = defineProps<{ settings: CopySettingsData; t: (text: string) => string }>()
const business = ref<Business>('合约')
const game = ref(games[0])
const panels = ['leader', 'follower'] as const
type Panel = typeof panels[number]
const title = { leader: '带单员配置', follower: '跟单用户配置' }
const product = computed(() => business.value === '预测' ? game.value : '合约')
const groups = computed(() => props.settings.frontendGroups(business.value, product.value))
const scope = (side: Panel) => ['platform/copy-frontend-settings', product.value, side].join('/')
const state = ref<Record<Panel,Values>>({leader:{},follower:{}})
const fields = (side: Panel) => groups.value.filter(g => (g.panel ?? (g.title===title.leader?'leader':'follower')) === side)
const descriptors = (side: Panel) => fields(side).flatMap(g => g.fields)
const options = (items: readonly string[] = []) => items.map(value => ({ value, label: props.t(value) }))
const feedback = ref(''), busy = ref(false)
const symbols = computed(() => props.settings.symbolsFor?.(product.value) ?? props.settings.symbols)
const selection = computed(() => (state.value.follower.symbols || '').split(',').filter(Boolean))
const current = computed(() => props.settings.demo?.current(business.value,state.value.follower.fund))
const active = computed(() => props.settings.demo?.leaderActive(business.value))
const rules = computed(()=>props.settings.load('platform/copy-rules/共用',props.settings.businessGroups.flatMap(g=>g.fields)))
function reset() {
  for (const side of panels) state.value[side] = props.settings.load(scope(side), descriptors(side))
  feedback.value = ''
}
watch([product,()=>props.settings], reset, {immediate:true})
const savedLeader = computed(()=>props.settings.load(scope('leader'),descriptors('leader')))
function locked(side:Panel, f:SettingField) {
  const source = savedLeader.value
  return side==='follower' && source.force==='开启' && source['rec_'+f.key] != null && source['rec_'+f.key] !== ''
}
function value(side:Panel, f:SettingField) {
  if (side==='follower' && f.key==='budget' && state.value.follower.fund==='模拟跟单') return rules.value.trialBudget
  if (locked(side,f)) return savedLeader.value['rec_'+f.key]
  return state.value[side][f.key] ?? ''
}
function toggleSymbol(symbol:string, checked:boolean) {
  state.value.follower.symbols = (checked ? [...new Set([...selection.value,symbol])] : selection.value.filter(s=>s!==symbol)).join(',')
}
async function submit(side: Panel, start = false) {
  if (!props.settings.save || busy.value) return
  const values = {...state.value[side]}
  const enabled = descriptors(side).filter(f => !f.when || values[f.when[0]]===f.when[1])
  for (const f of enabled) values[f.key]=value(side,f)
  feedback.value = side==='follower' && !values.fund ? '请选择资金方式' : validateFields(enabled, values)
  if (side==='follower' && !feedback.value) {
    if (!values.fund) feedback.value = '请选择资金方式'
    else if (values.fund==='模拟跟单' && rules.value.trialEnabled==='关闭') feedback.value='模拟跟单设置已关闭新建项目'
    else if (values.fund==='真实跟单' && +values.budget < +props.settings.load(scope('leader'),descriptors('leader')).minimum) feedback.value='投入金额不能低于带单员设置的最低跟单金额'
    else if (values.range==='手动选择' && !selection.value.length) feedback.value='请选择跟随交易对'
  }
  if (feedback.value) return
  const selectedBusiness=business.value
  const selectedProduct=product.value
  busy.value=true
  try {
    await props.settings.save({[scope(side)]:values})
    if (start) await props.settings.demo?.start(selectedBusiness,selectedProduct,values)
    if (selectedProduct===product.value) feedback.value='保存成功'
  } catch { feedback.value='保存失败' }
  finally { busy.value=false }
}
</script>
<template>
  <section class="copy-player-config copy-config-form">
    <header class="copy-config-head">
      <div><h2>{{t('前端配置演示')}}<template v-if="business==='预测'"> · {{t(business)}}</template></h2>
        <p>{{t('演示带单员与跟单用户的配置，资金和订单仅用于演示。')}}</p></div>
      <MmSegmented :model-value="business" :options="options(['合约','预测'])" :aria-label="t('业务')" @update:model-value="business=$event==='预测'?'预测':'合约'"/>
    </header>
    <MmSegmented v-if="business==='预测'" :model-value="game" :options="options(games)" :aria-label="t('预测玩法')" @update:model-value="game=String($event)"/>
    <p v-if="feedback" role="status">{{t(feedback)}}</p>
    <div class="copy-player-panels"><section v-for="side in panels" :key="side" class="copy-player-panel">
      <h3>{{t(title[side])}}</h3>
      <div v-if="side==='leader' && settings.demo" class="copy-config-section">
        <h4>{{t('带单状态')}}</h4><span>{{t(active?'带单中':'已暂停')}}</span>
        <MmButton size="sm" :disabled="busy" @click="settings.demo.setLeaderActive(business,!active)">{{t(active?'暂停带单':'恢复带单')}}</MmButton>
      </div>
      <div v-for="g in fields(side)" :key="g.title" class="copy-config-section">
        <h4>{{t(g.title)}}</h4><div class="copy-config-grid">
          <template v-for="f in g.fields" :key="f.key"><div v-if="!f.when || state[side][f.when[0]]===f.when[1]" class="copy-config-field">
            <strong>{{t(f.label)}}</strong>
            <SettingSwitch v-if="f.kind==='switch'" :label="t(f.label)" :value="value(side,f)" :disabled="busy || locked(side,f) || f.locked || !settings.save" :t="t" @change="state[side][f.key]=$event"/>
            <MmSelect v-else-if="f.kind==='choice'" :aria-label="t(f.label)" :placeholder="f.key==='fund'?t('请选择资金方式'):undefined" :options="options(f.options)" :model-value="value(side,f)" :disabled="busy || locked(side,f) || f.locked || !settings.save" @update:model-value="state[side][f.key]=String($event)"/>
            <MmInputNumber v-else :aria-label="t(f.label)" :controls="false" :min="f.min" :max="f.max" :step="f.step" :model-value="value(side,f)===''?null:Number(value(side,f))" :disabled="busy || locked(side,f) || f.locked || !settings.save || (f.key==='budget' && state.follower.fund==='模拟跟单')" @update:model-value="state[side][f.key]=String($event??'')"/>
            <small v-if="f.hint">{{t(f.hint)}}</small>
            <template v-if="f.key==='range' && state.follower.range==='手动选择'"><MmCheckbox v-for="s in symbols" :key="s" :label="s" :model-value="selection.includes(s)" :disabled="busy || !settings.save" @update:model-value="toggleSymbol(s,!!$event)"/></template>
          </div></template>
        </div>
      </div>
      <footer><small>{{t('仅保存本页演示配置')}}</small><MmButton :disabled="busy || !settings.save" @click="submit(side)">{{t(side==='leader'?'保存带单员配置':'保存跟单用户配置')}}</MmButton>
        <MmButton v-if="side==='follower' && settings.demo" variant="primary" :disabled="!active || !!current || busy || rules.enabled==='关闭' || !settings.save" @click="submit(side,true)">{{t('确认开始跟单')}}</MmButton></footer>
    </section></div>
    <section v-if="settings.demo" class="copy-player-summary"><h3>{{t('我的跟单')}}</h3><small>{{t('仅跟随后续新信号')}}</small>
      <p v-if="current">{{t(current.fund)}} · {{current.budget}} U · {{t(current.product)}}</p>
    </section>
  </section>
</template>
