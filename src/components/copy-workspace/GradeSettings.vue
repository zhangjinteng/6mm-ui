<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MmButton } from '../button'
import { MmInputNumber } from '../input-number'
import { MmSegmented } from '../segmented'
import { MmTable } from '../table'
import type { CopySettingsData } from './data'
import { gradeError, grades, numberField, validateFields, type Business, type SettingsHost, type SettingField, type Values } from './settings-model'

const props = defineProps<{ host: SettingsHost; settings: CopySettingsData; t:(s:string)=>string }>()
const businesses: Business[] = ['合约','预测']
const business = ref<Business>('合约')
const platform = computed(() => props.host === 'platform')
const base = ref<Record<string,Values>>({})
const edits = ref<Record<string,Values>>({})
const common = 'platform/grade/common'
const policyKey = (b:Business) => 'platform/grade/'+b
const ratesKey = (b:Business) => props.host+'/grade-rates/'+b
const busy = ref(false), notice = ref(''), error = ref('')
function rateFields(policy:Values) {
  return grades.map((name,i)=>numberField('rate'+i,name+'实际分润比例（%）','',0,Number(policy['cap'+i]),.1))
}
function reset() {
  const snapshot:Record<string,Values> = {}
  if (platform.value) snapshot[common] = props.settings.load(common, props.settings.gradeCommonFields)
  for (const b of businesses) {
    const policy = props.settings.load(policyKey(b),props.settings.gradeFields(b))
    snapshot[policyKey(b)] = policy
    snapshot[ratesKey(b)] = props.settings.load(ratesKey(b),rateFields(policy))
  }
  base.value = snapshot
  edits.value = Object.fromEntries(Object.entries(snapshot).map(([k,v])=>[k,{...v}]))
  error.value = ''; notice.value = ''
}
watch(()=>[props.settings,props.host],()=>{business.value='合约';reset()},{immediate:true})
const changed = computed(()=>Object.fromEntries(Object.entries(edits.value).filter(([k,v])=>
  Object.keys(v).some(key=>v[key]!==base.value[k][key]))))
const dirty = computed(()=>Object.keys(changed.value).length>0)
const tableFields = computed(()=>Object.fromEntries([...props.settings.gradeFields(business.value),
  ...rateFields(edits.value[policyKey(business.value)])].map(f=>[f.key,f])))
const rows = grades.map((name,i)=>({name,i}))
const gradeKeys = ['volume','equity','count','extra','cap','rate']
const gradeCols = computed(()=>['等级',business.value==='合约'?'7天成交额（U）':'7天已结算下注额（U）','用户总权益（U）','或跟单人数','额外名额','平台分润上限（%）','所属实际比例（%）'].map((label,i)=>({key:['name',...gradeKeys][i],title:props.t(label),width:i===0?88:145})))
const fundingCols = computed(()=>['账户总权益区间（U）','资金档位起点（U）','基础跟单名额'].map((label,i)=>({key:['range','start','seats'][i],title:props.t(label)})))
function inputProps(scope:string,field:SettingField,locked=false) {
  const raw=edits.value[scope][field.key]
  return {modelValue:raw?.trim()?Number(raw):null, min:field.min,max:field.max,step:field.step,controls:false,
    disabled:locked || !!field.locked || !props.settings.save || busy.value, 'aria-label':props.t(field.label)}
}
async function save() {
  if (busy.value || !props.settings.save || !dirty.value) return
  error.value = ''; notice.value = ''
  if (changed.value[common]) error.value = validateFields(props.settings.gradeCommonFields,edits.value[common])
  for (const b of businesses) {
    if (error.value || !(changed.value[policyKey(b)] || changed.value[ratesKey(b)])) continue
    const policy=edits.value[policyKey(b)]
    const policyError=changed.value[policyKey(b)] && (validateFields(props.settings.gradeFields(b),policy) || gradeError(policy))
    const message=policyError || validateFields(rateFields(policy),edits.value[ratesKey(b)])
    if (message) {business.value=b;error.value=message}
  }
  if (error.value) return
  busy.value=true
  try {
    const changes=Object.fromEntries(Object.entries(changed.value).map(([key,v])=>[key,{...v}]))
    await props.settings.save(changes)
    Object.assign(base.value,changes)
    notice.value='保存成功'
  } catch { error.value='保存失败' }
  finally {busy.value=false}
}
</script>
<template>
  <section class="copy-config-form">
    <header class="copy-config-head">
      <div><h2>{{t('带单员等级')}}</h2><p>{{t(platform?'降级与资格规则共用；合约、预测分别配置名额和等级条件。':'合约、预测分别配置名额和等级条件。')}}</p></div>
      <div v-if="settings.save" class="copy-config-actions"><small aria-live="polite">{{t(dirty?'有未保存的修改':'没有未保存的修改')}}</small>
        <MmButton size="sm" :disabled="busy" @click="reset">{{t('重置修改')}}</MmButton><MmButton size="sm" variant="primary" :disabled="busy" @click="save">{{t('保存当前配置')}}</MmButton></div>
    </header>
    <p v-if="error" role="alert">{{t(error)}}</p><p v-if="notice" role="status">{{t(notice)}}</p>
    <div class="copy-config-body">
      <section v-if="platform" class="copy-config-section"><h3>{{t('降级与资格规则')}}</h3><div class="copy-config-grid">
        <label v-for="f in settings.gradeCommonFields" :key="f.key">{{t(f.label)}}<MmInputNumber size="sm" v-bind="inputProps(common,f)" @update:model-value="edits[common][f.key]=String($event??'')"/></label>
      </div></section>
      <MmSegmented :aria-label="t('业务')" :model-value="business" :options="businesses.map(value=>({value,label:t(value+'配置')}))" @update:model-value="business=$event==='预测'?'预测':'合约'"/>
      <p class="copy-grade-scope">{{t(business==='合约'?'仅影响合约的基础名额、等级条件与奖励':'仅影响预测的基础名额、等级条件与奖励')}}</p>
      <section class="copy-config-section"><h3>{{t('资金对应基础名额')}}</h3><MmTable :columns="fundingCols" :data="rows" row-key="i">
        <template #cell-range="{row}"><template v-if="row.i===rows.length-1">{{t('总权益')}} ≥ {{edits[policyKey(business)]['start'+row.i]}}</template><template v-else>{{edits[policyKey(business)]['start'+row.i]}} ≤ {{t('总权益')}}<template v-if="row.i+1 < rows.length"> &lt; {{edits[policyKey(business)]['start'+(row.i+1)]}}</template></template></template>
        <template v-for="key in ['start','seats']" #[`cell-${key}`]="{row}"><MmInputNumber v-if="tableFields[key+row.i]" size="sm" v-bind="inputProps(policyKey(business),tableFields[key+row.i],!platform || row.i===0)" @update:model-value="edits[policyKey(business)][key+row.i]=String($event??'')"/></template>
      </MmTable><small>{{t('总名额＝本业务基础名额＋本业务等级额外名额。最低资金档名额为0。')}}</small></section>
      <section class="copy-config-section"><h3>{{t('等级条件与额外奖励')}}</h3><MmTable :columns="gradeCols" :data="rows" row-key="i">
        <template #cell-name="{row}">{{t(row.name)}}</template>
        <template v-for="key in gradeKeys" #[`cell-${key}`]="{row}"><MmInputNumber v-if="tableFields[key+row.i]" size="sm" v-bind="inputProps(key==='rate'?ratesKey(business):policyKey(business),tableFields[key+row.i],!platform && key!=='rate')" @update:model-value="edits[key==='rate'?ratesKey(business):policyKey(business)][key+row.i]=String($event??'')"/></template>
      </MmTable><small>{{t('交易额必须达标；权益与人数满足一项即可，两项都填0表示不要求。模拟数据不计入评定。')}}</small></section>
    </div>
  </section>
</template>
