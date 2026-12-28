<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import {
  MmAlert, MmButton, MmTabs, MmTabPane, MmDialog, MmCheckbox, MmCollapse, MmCollapseItem, MmEmpty, MmForm, MmInput, MmLoading, MmSegmented, MmTable, MmTooltip,
} from '@work-gpt/6mm-ui'
import { Settings2, RotateCcw, Save, Power, FlaskConical, UserRoundPlus, UserCheck, ShieldCheck, Medal, Crown, Gem, Star } from '@lucide/vue'
import SettingSwitch from './SettingSwitch.vue'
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
  host: CopyWorkspaceData['host']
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
const products = ['CONTRACT', 'PREDICTION']
const business = computed(() => current.value?.targets.find(x => x.id === current.value?.target)?.business)
const options = computed(() => products.map(value => ({ value, disabled: !current.value?.targets.some(row=>row.business===value), label: label(value, en.value) + (grade.value ? t('配置',' settings') : '') })))

function checkTargets(result: Settings) {
  const rows = result.targets
  if (!Array.isArray(rows) || !Array.isArray(result.sections)) return false
  if (!rows.length) return result.target === null && !result.sections.length && props.host !== 'platform'
  const kind = props.host === 'platform' ? '平台' : props.host === 'white-label' ? '白标' : '商户'
  const owner = rows.find(x => x.id === result.target)
  return !!owner?.ownerId && !!result.version &&
    new Set(rows.map(x => x.id)).size === rows.length &&
    new Set(rows.map(x => x.business)).size === rows.length &&
    rows.every(x => x.id && x.ownerType === kind && x.ownerId === owner.ownerId && products.includes(x.business))
}
async function reload(target?: string) {
  const id = ++revision
  loading.value = true
  error.value = false
  failed.value = false
  validation.value = ''
  drafts.value = {}
  try {
    const result = await props.load(props.page, target)
    if (id !== revision) return
    if (!checkTargets(result) || (target && result.target !== target))
      throw Error('Invalid settings')
    for (const section of result.sections) {
      // Older servers still return the retired owner permission. Never include it in drafts or patches.
      if (section.id === 'business') {
        section.values = { ...section.values }
        delete section.values.MerchantCanConfigure
      }
      drafts.value[section.id] = { ...section.values }
    }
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
      ([k, v]) => String(section.values[k] ?? '') !== String(v ?? '') || (['MinClosedOrders','MinRegistrationDays'].includes(k) && (section.values[k] == null) !== (v == null)),
    ),
  )
}
const editing = computed(
  () =>
    current.value?.sections.find(
      (section) => Object.keys(changes(section)).length,
    )?.id,
)
function locked(section: Section) {
  return busy.value || loading.value || current.value?.canWrite !== true ||
    section.writable !== true || !!section.pending || !props.save || (!!editing.value && editing.value !== section.id)
}
async function publish(section: Section, event: Event) {
  if (locked(section) || !(event.target as HTMLFormElement).reportValidity()) return
  const doc = current.value
  if (!props.save || !doc?.target) return
  if (section.id === 'application' && Number(drafts.value.application.WindowDays) === 0 &&
    ['MinTradingDays','MinClosedOrders','MaxDrawdown'].some(key => present('application',key))) {
    validation.value = t('设置交易条件时，统计天数须大于 0。','Enter a positive period for trade conditions.')
    expanded.value = ['more']
    return
  }
  validation.value = ''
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
const confirm = ref<{prompt:string; action:()=>void}>()
function accept() {
  const next = confirm.value
  confirm.value = undefined
  next?.action()
}
function switchProduct(value: unknown) {
  const next = current.value?.targets.find(x => x.business === value)
  if (!next || busy.value || loading.value || next.id === current.value?.target) return
  const action = () => { saved.value = ''; expanded.value = []; void reload(next.id) }
  if (editing.value) confirm.value = {prompt:t('放弃本次未保存的修改？','Discard unsaved changes?'), action}
  else action()
}
function reset(section: Section) {
  drafts.value[section.id] = { ...section.values }
  saved.value = ''
  failed.value = false
}
const validation = ref('')
const expanded = ref<(string | number)[]>([])
const platform = computed(() => props.host === 'platform')
const rules = computed(() => props.page === 'copy-rules')
const grade = computed(() => props.page === 'copy-grade-settings')
const prediction = computed(() => business.value === 'PREDICTION')
const product = computed(() => label(business.value || '', en.value))
const sections = computed(() => Object.fromEntries((current.value?.sections || []).map(s => [s.id,s])))
const activeSection = computed(() => editing.value ? sections.value[editing.value] : undefined)
const title = computed(() => rules.value ? label('business',en.value)
  : grade.value ? t('带单员等级','Leader levels') : t('申请设置','Application settings'))
const subtitle = computed(() => {
  if (rules.value) return t('管理总开关、真实跟单名额及模拟项目；修改后统一保存。','Manage trading access, follower limits and simulations for this template.')
  if (grade.value) return (sections.value.limits ? t('降级与资格规则按当前业务生效，','Downgrade and eligibility rules, ') : '') +
    t('合约、预测分别配置名额和等级条件。','configure seats and grades separately for each product.')
  return t('合约和预测分别设置申请与审核、申请条件和重新申请间隔。','Configure review, eligibility and reapplication by product.')
})
function has(id: string, key: string) {
  return Object.prototype.hasOwnProperty.call(drafts.value[id] || {}, key)
}
function present(id: string, key: string) {
  const v = drafts.value[id]?.[key]
  return v != null && v !== ''
}
function editable(id: string, key: string) {
  return has(id,key) && !locked(sections.value[id])
}
function setField(id: string,key: string,value: Fields[string]) {
  if (!editable(id,key)) return
  validation.value = saved.value = ''
  drafts.value[id][key] = value
}
function input(id: string, key: string, caption = label(key,en.value)) {
  return {
    name: key, 'aria-label': caption, inputmode: 'decimal' as const, maxlength: 37,
    disabled: !editable(id,key), modelValue: String(drafts.value[id]?.[key] ?? ''),
    placeholder: has(id,key) ? t('未配置','Not set') : '—',
    required: !['InactiveDays','InsufficientDays','MinTradingDays','MaxDrawdown'].includes(key),
    'onUpdate:modelValue': (value: string | number) => setField(id,key,value),
  }
}
function toggle(id:string,key:string,value:string) {
  if (!editable(id,key)) return
  const action = () => setField(id,key,value==='开启')
  if (id==='business' && key==='Enabled') {
    confirm.value = {prompt:t('确认'+value+'平台默认模板的跟单总开关？保存后用于后续初始化，不改动已有配置。','Change the template switch for future initialization?'), action}
  } else action()
}
function resetPage() {
  if (activeSection.value) reset(activeSection.value)
  validation.value = ''
}
function savePage(event:Event) {
  if (activeSection.value) void publish(activeSection.value,event)
}
const switches = computed(() => rules.value ? [
  ['Enabled', t('跟单总开关','Copy trading'), t('控制真实与模拟跟单，修改后保存生效。','Controls real and simulated copying after saving.'), Power],
] as const : [
  ['Enabled', t('接受申请','Accept applications'),t('控制当前业务的新申请。','Control applications for this product.'), UserRoundPlus],
  ['ManualReview', t('人工审核','Manual review'),t('开启转人工，关闭则达标自动通过。','Review manually or automatically approve eligible applicants.'), UserCheck],
] as const)
const conditions = computed(() => [
  ['MinRegistrationDays',t('注册天数','Days since registration'),t('天','days')],
  ['MinClosedOrders',t('累计已结束交易笔数','Closed trades'),t('笔','trades')],
])
const primary = computed(() => rules.value ? 'business':'application')
const hasLevels = computed(() => Object.keys(sections.value).filter(id=>id.startsWith('policy.')).map(id=>({id,key:id.slice(7)})))
const gradeIcons: Record<string, typeof Crown> = {
  BRONZE:ShieldCheck, SILVER:Medal, GOLD:Crown, PLATINUM:Gem, BLACK_GOLD:Star, LEGEND:Crown, DIAMOND:Gem, MASTER:Star,
}
const seats = computed(() => Array.from({length:6},(_,index)=>({i:index+1})))
function range(i:number) {
  const start=drafts.value.capacity?.['Start.'+i],end=drafts.value.capacity?.['Start.'+(i+1)]
  if (start==null || start==='') return '—'
  if (i===6) return t('总权益','Equity')+' ≥ '+start
  return end==null || end==='' ? '—' : start+' ≤ '+t('总权益','Equity')+' < '+end
}
const seatCols = computed(()=>[
  {key:'range',title:t('账户总权益区间(U)','Account equity (U)')},
  {key:'Start',title:t('档位起点(U)','Tier start (U)')},
  {key:'Base',title:t('基础跟单名额','Base seats')},
])
const gradeCols = computed(()=>[
  {key:'name',title:t('等级','Grade'),width:108},
  {key:'SettledStake',title:prediction.value?t('7天已结算下注额至少(U)','7-day settled stake (U)'):t('7天成交额至少(U)','7-day volume (U)')},
  {key:'Equity',title:t('跟单用户总权益至少(U)','Follower equity (U)')},
  {key:'Followers',title:t('或跟单人数至少','Or followers')},
  {key:'Bonus',title:t('等级额外名额','Bonus seats')},
  {key:'cap',title:t('最高分润比例(%)','Share cap (%)')},
])
function gradeInput(id:string,key:string,field:string,title:string) {
  if (field==='cap' && !has('limits','cap.'+key))
    return {disabled:true,modelValue:String(sections.value[id]?.bounds.cap ?? ''),placeholder:'—','aria-label':title}
  return input(field==='Bonus'?'capacity':'limits',field+'.'+key,title)
}
const extra = computed(() => (current.value?.sections || []).map(s=>({
  ...s, keys:Object.keys(s.values).filter(k=>{
    if (s.id==='business') return !['Enabled','MaxLeaders','InsufficientDays'].includes(k)
    if (s.id==='application') return !['Enabled','ManualReview','ReapplyDays','MinRegistrationDays','MinClosedOrders'].includes(k)
    if (s.id==='limits') return k.startsWith('seats.')
    return s.id!=='capacity'
  })
})).filter(s=>s.keys.length))
const fixed = computed(()=>[
  [t('执行与名额规则','Execution and seats'),t('只跟随后续新订单，不复制已有持仓。资金不足或条件不符时跳过本笔，交易超时先核查。暂停后已有交易继续处理。恢复时重新检查余额、权限和名额。合约和预测按业务分别占用带单员的名额，三个预测玩法共用预测名额。用户退出完成后释放原占名额。','Only new orders are copied. Recheck funds, permission and capacity on resumption. Existing trades continue through exit.')],
  [t('分润、补亏与资金说明','Profit sharing, losses and funds'),t('每次订阅单独算账。先补回本次订阅的历史亏损，再对新增盈利分润。已分润的盈利不重复收费。暂停或恢复不清除旧亏损，订单未结算时等待结果入账。退出先处理旧交易、费用和应付分润，再退回可退余额。','Each subscription makes up its prior losses before sharing new profits. Pausing preserves the loss balance.')],
  [t('模拟订单规则','Simulation orders'),t('每轮模拟独立分配虚拟资金，余额不足时不自动重置。重新模拟时保留旧轮次的订单和盈亏，下一轮只跟随后续新订单。模拟资金不能提现，转真实跟单需另行投入真实资金。','Simulations use separate virtual funds. Past results are retained. Virtual funds cannot be withdrawn.')],
  [t('降级、资格取消与重新申请','Downgrades and reapplication'),t('合约、预测资格分别管理，三个预测玩法共用预测资格。降级不结束已有跟单，超过新名额上限时停止接收新用户。取消资格后停止新增，已有交易继续处理。等待期从驳回或取消生效时起算，期满需重新申请。','Downgrades do not terminate existing subscriptions. Reapply after the waiting period following rejection or cancellation.')],
])
const help: Record<string,string> = {
  "业务总控": "此处设置平台默认模板，开户初始化时复制到新配置。开启、关闭均需二次确认，保存当前配置后生效。更改模板不会修改已有白标或商户的开关。",
  "跟单总开关": "关闭后停止该配置范围的新增风险，旧交易、退出和结算继续处理。修改后保存生效。",
  "每位用户最多同时执行的带单员数": "同一商户或白标内，按占用执行名额的带单员去重；同一带单员的合约、预测合计一位。待恢复、已取消的订阅不占名额；保留订阅或历史记录不等于占用名额。不限制仓位或订单数量，调低上限只限制新增，不移除已有跟随。",
  "连续资金不足(天)": "可用资金低于本次订阅的最低跟单金额时开始计时，达到配置天数且无未完成交易或划转时可释放名额。资金补足即清除计时，不必等待新订单；原订阅和历史记录保留。 此项仅保存天数，自动释放尚未启用。",
  "允许新建模拟项目": "关闭只禁止新建，已有模拟项目继续运行；跟单总开关关闭时，已有模拟项目也停止新增风险。修改后保存生效。",
  "每个项目的初始模拟资金(U)": "每新建一个模拟项目，独立分配这笔虚拟资金。同一带单员的合约、涨跌预测、自选预测、预测网格各计一个项目，资金、订单和盈亏分别计算，不共用余额、不互相补亏。不可提现，不进入真实资产或分润；修改只影响新建项目，已有项目不重置。",
  "每位用户同时模拟项目数": "同一商户或白标内，按用户统计未结束的模拟项目，合约及三个预测玩法合计。跟随同一带单员的两种业务占两个名额；暂停或退出处理中仍占用，全部结束后释放。数量调低不结束已有项目，只限制新增。与真实跟单名额分开统计。",
  "申请与审核": "首次入驻填写基本资料，开通另一业务时复用资料。两种申请都需同意本次业务协议，并检查账户、业务授权和重复申请。修改规则不自动重审旧申请。",
  "接受申请": "控制当前业务的新申请。修改规则不自动重审旧申请。",
  "人工审核": "开启转人工，关闭则达标自动通过",
  "合约申请条件": "注册天数从注册日起计算；交易笔数统计本业务统计天数内的真实交易，合约按已结束仓位、预测按已开奖订单计数。挂单、撤单和模拟交易不计入。",
  "预测申请条件": "注册天数从注册日起计算；交易笔数统计本业务统计天数内的真实交易，合约按已结束仓位、预测按已开奖订单计数。挂单、撤单和模拟交易不计入。",
  "被拒后再次申请间隔(天)": "从拒绝时间起计算，0表示可以立即重申。可设置范围受平台限制。",
  "带单员等级": "评级：每天服务器时间00:00检查一次，统计前7个完整自然日；合约和预测分别计算。\n升级：达到上一级条件，每天最多升一级。\n降级：连续不满足当前等级达到本业务配置天数，降到当天实际符合的最高等级，最低青铜；中途达标清零，降级后重新计数。同一天重复检查不累加天数。\n数据缺失不升降级，不计为不达标；恢复后重新核对连续天数。\n已有订单继续处理，不冻结资金、不清空历史亏损。\n降级不取消资格、不移除已有跟随用户、不清空历史亏损、不回写历史分润；人数超过新上限时停止接收新用户。",
  "连续不达标天数": "连续达到此天数才降级；中途达标清零。填写1表示当天不达标就降级。",
  "连续未带单天数": "0 表示关闭自动取消。此项仅保存天数，自动取消资格尚未启用。",
  "账户总权益区间(U)": "按带单员当前对应业务的账户总权益选择档位，不是累计充值额；合约和预测分开计算。开仓占用资金不直接扣除权益，资金转入、转出及交易盈亏会改变权益。资金转出或亏损使名额减少时，只限制新增用户，不影响已有用户继续跟随后续新订单。",
  "档位起点(U)": "本档包含该起点、不包含下一档起点。修改后区间自动衔接；最低档固定从0开始。",
  "基础跟单名额": "账户资金档位对应的基础人数，不是等级奖励。资金转出或亏损后按当前权益重新计算。已跟人数达到或超过新上限时，不再接收新人；已有用户不被移除，仍正常跟随后续新订单。人数低于新上限或补充资金后有空位，才可接收新人。最低档名额为0，任何等级都不能绕过这个新增门槛。",
  "7天成交额至少(U)": "最近7天本合约带单账户有效成交的开仓金额加平仓金额，不是保证金，不包含普通账户交易、挂单未成交、失败及模拟订单。重复成交回调只计一次。该金额由交易服务提供，原型不伪造实盘指标。",
  "跟单用户总权益至少(U)": "当前本业务真实跟单用户在对应跟单账户中的权益合计，不是带单员自己的资产，也不是累计入金。与右侧人数只需满足一个；两项都填0表示该等级不要求跟单规模。",
  "或跟单人数至少": "当前本带单员、本业务未结束的真实跟随用户去重计数；暂停或退出处理中仍占名额，已结束与模拟不计。与用户总权益满足一项即可，交易额仍必须达标。",
  "等级额外名额": "在资金基础名额上额外增加的人数。总额度＝基础名额＋等级额外名额；低于最低准入资金时总额度为0。资金转出或亏损后，已有跟单超出新额度时只限制新增用户；已有关系保留，后续新订单继续正常跟单。人数低于新上限或补充资金后有空位，再接收新人。",
  "最高分润比例(%)": "本等级的分润上限。实际分润比例由所属配置，受平台上限约束。已入账的历史账单不会重新计算。",
  "7天已结算下注额至少(U)": "最近7天本预测带单账户已正常开奖结算的真实下注本金，输赢都计本金；未开奖、退款取消、模拟订单、奖金及跟单用户重复复制不计。这里的初始金额是6MM试运营建议，不是Bitget预测规则。"
}
const statusText = (value:string) => value==='开启' ? t('开启','On') : t('关闭','Off')
const alertTime = (date:string) => new Date(date).toLocaleString(en.value?'en-US':'zh-CN',{timeZone:'Asia/Shanghai'})
</script>
<template>
  <section class="management" :aria-busy="loading || busy">
    <MmLoading v-if="loading" />
    <template v-else-if="error">
      <MmAlert type="error" :closable="false" :title="t('读取配置失败','Unable to load settings')" />
      <MmButton size="sm" @click="reload()">{{ t('重试','Retry') }}</MmButton>
    </template>
    <MmEmpty v-else-if="!current?.target" :description="t('暂无配置','No settings')" />
    <MmForm v-else class="copy-config-form" :class="{'copy-config-platform':platform}"
      :model="drafts" @submit.prevent="savePage">
      <header class="copy-config-head">
        <div class="icon-title">
          <span v-if="platform" class="icon"><Settings2 :size="17"/></span>
          <div>
            <h2>{{ title }} <template v-if="grade"><MmTooltip :content="help['带单员等级']"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="('带单员等级')+'说明'" @click.stop>?</span></template></MmTooltip></template></h2>
            <p>{{ subtitle }}</p>
          </div>
        </div>
        <div class="copy-config-actions">
          <span role="status">{{ editing ? t('有未保存的修改','Unsaved changes') : saved || t('没有未保存的修改','No unsaved changes') }}</span>
          <MmButton :disabled="busy || !editing" @click="resetPage">
            <template v-if="platform" #icon><RotateCcw :size="14"/></template>{{t('重置修改','Reset changes')}}
          </MmButton>
          <MmButton variant="primary" native-type="submit" :loading="busy"
            :disabled="!activeSection || locked(activeSection)">
            <template v-if="platform" #icon><Save :size="14"/></template>{{t('保存当前配置','Save settings')}}
          </MmButton>
        </div>
      </header>
      <div class="copy-config-body">
        <MmAlert v-if="validation" type="error" :closable="false" :title="validation" />
        <MmAlert v-if="failed" type="error" :closable="false" :title="t('未确认保存，请核对权限与版本。原内容重试沿用请求号。','Save unconfirmed. Retry unchanged to reuse the request ID.')">
          <MmButton size="sm" @click="confirm={prompt:t('放弃修改并重新读取？','Discard and reload?'),action:()=>reload(current?.target || undefined)}">{{ t('重新读取','Reload') }}</MmButton>
        </MmAlert>
        <template v-for="s in current.sections" :key="s.id">
          <MmAlert v-if="s.pending" type="info" :closable="false" :title="label(s.id,en)+' · '+t('已有待生效版本','Scheduled')+' '+alertTime(s.pending)+' (UTC+8)'"/>
        </template>
        <section v-if="grade && sections.limits" class="copy-config-section">
          <h3>{{t('降级与资格规则','Downgrade and eligibility')}}</h3>
          <div class="compact">
            <template v-for="k in ['DowngradeDays','InactiveDays']" :key="k">
              <label v-if="has('limits',k)">{{k==='DowngradeDays'?t('连续不达标天数','Consecutive days below grade'):label(k,en)}} <MmTooltip :content="help[k==='DowngradeDays'?'连续不达标天数':label(k,false)]"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(k==='DowngradeDays'?'连续不达标天数':label(k,false))+'说明'" @click.stop>?</span></template></MmTooltip>
                <MmInput size="sm" v-bind="input('limits',k)"/>
              </label>
            </template>
          </div>
        </section>
        <template v-if="grade || current.targets.length > 1">
          <MmSegmented v-if="platform" size="lg" :aria-label="t('业务','Product')" :model-value="business"
            :options="options" :disabled="busy" @update:model-value="switchProduct"/>
          <MmTabs v-else type="line" :model-value="business" @update:model-value="switchProduct">
            <MmTabPane v-for="b in options" :key="b.value" :name="b.value" :label="b.label" :disabled="b.disabled || busy"/>
          </MmTabs>
        </template>
        <template v-if="!grade && sections[primary]">
          <section class="copy-config-section">
            <h3>{{rules?t('业务总控','Trading controls'):t('申请与审核','Applications and review')}} <MmTooltip :content="help[rules?'业务总控':'申请与审核']"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(rules?'业务总控':'申请与审核')+'说明'" @click.stop>?</span></template></MmTooltip></h3>
            <div class="copy-config-grid switches">
              <div v-for="[k,text,hint,icon] in switches" :key="k" class="copy-config-field switch-line">
                <span v-if="platform" class="icon"><component :is="icon" :size="16"/></span>
                <div><strong>{{text}} <MmTooltip :content="help[k==='ManualReview'?'人工审核':rules?'跟单总开关':'接受申请']"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(k==='ManualReview'?'人工审核':rules?'跟单总开关':'接受申请')+'说明'" @click.stop>?</span></template></MmTooltip></strong><small>{{hint}}</small></div>
                <SettingSwitch v-if="typeof drafts[primary][k] === 'boolean'" :label="text" :t="statusText" :disabled="!editable(primary,k)"
                  :value="drafts[primary][k]?'开启':'关闭'" @change="toggle(primary,k,$event)"/>
                <span v-else>—</span>
              </div>
            </div>
            <p v-if="rules">{{ t('已保存：','Saved: ') }}{{ statusText(sections.business.values.Enabled?'开启':'关闭') }}{{ t('；修改后保存生效。',' after saving.') }}</p>
          </section>
          <template v-if="rules">
            <section class="copy-config-section">
              <h3>{{t('真实跟单限制','Live trading limits')}}</h3>
              <div class="copy-config-grid">
                <label v-for="(name,k) in { MaxLeaders:'每位用户最多同时执行的带单员数',InsufficientDays:'连续资金不足(天)' }" :key="k">
                  <strong>{{ en?label(k,true):name }} <MmTooltip :content="help[name]"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(name)+'说明'" @click.stop>?</span></template></MmTooltip></strong>
                  <MmInput v-bind="input('business',k)"/>
                  <small>{{ k==='MaxLeaders'?t('按占用名额的带单员去重，待恢复不计入，不限制仓位或订单。','Count distinct leaders using seats.'):t('释放后保留订阅及累计盈亏，不占执行名额，恢复时仍需检查资金、权限与名额。','Released seats retain subscription history. Recheck limits before resuming.') }}</small>
                </label>
              </div>
            </section>
            <section class="copy-config-section">
              <h3>{{t('模拟跟单设置','Simulation settings')}}</h3>
              <div class="copy-config-grid switches">
                <div class="copy-config-field switch-line">
                  <span class="icon"><FlaskConical :size="16"/></span>
                  <div><strong>{{t('允许新建模拟项目','Allow new simulations')}} <MmTooltip :content="help['允许新建模拟项目']"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="('允许新建模拟项目')+'说明'" @click.stop>?</span></template></MmTooltip></strong>
                    <small>{{t('关闭仅停止新建，总开关关闭时，已有模拟项目也停止新增风险。','Closing prevents new simulations.')}}</small>
                  </div>
                  <SettingSwitch disabled value="—" :t="v=>v" :label="t('允许新建模拟项目，未配置','Simulation unavailable')"/>
                </div>
              </div>
              <div class="copy-config-grid simulation">
                <label v-for="(name,i) in ['每个项目的初始模拟资金(U)','每位用户同时模拟项目数']" :key="name">
                  <strong>{{en?['Virtual funds per project (U)','Simulations per user'][i]:name}} <MmTooltip :content="help[name]"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(name)+'说明'" @click.stop>?</span></template></MmTooltip></strong>
                  <MmInput disabled placeholder="—"/>
                  <small>{{i?t('合约及三个预测玩法合计，结束后释放名额。','Includes futures and prediction games.'):t('每个项目独立分配，合约及三个预测玩法的资金、盈亏分开。','Separate virtual funds for each project.')}}</small>
                </label>
              </div>
            </section>
            <section class="copy-config-section">
              <h3>{{t('固定规则说明','Rules')}}</h3>
              <p>{{t('每日服务器时间00:00检查结算，先补回本次订阅的历史亏损，再对新增盈利分润。','Daily settlement deducts previous losses before sharing new gains.')}}</p>
              <p>{{t('退出先停止新增，待交易、费用及应付分润处理后，余额按对应账户类型转回主账户。','Exiting stops new trades. Remaining funds return after settlement.')}}</p>
              <details v-for="[name,body] in fixed" :key="name">
                <summary>{{ name }}</summary>
                <p>{{ body }}</p>
              </details>
            </section>
          </template>
          <template v-else>
            <section v-for="type in products" :key="type" class="copy-config-section" :data-product="type">
              <h3>{{label(type,en)}}{{t('申请条件',' application criteria')}} <MmTooltip :content="help[type==='PREDICTION'?'预测申请条件':'合约申请条件']"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(type==='PREDICTION'?'预测申请条件':'合约申请条件')+'说明'" @click.stop>?</span></template></MmTooltip></h3>
              <div class="copy-config-grid">
                <div v-for="[key,name,unit] in conditions" :key="key" class="copy-condition">
                  <MmCheckbox :label="name" :disabled="business!==type" :readonly="!editable('application',key)" :model-value="business===type && drafts.application[key]!=null"
                    @update:model-value="setField('application',key,$event?'':null)"/>
                  {{t('至少','At least')}}
                  <MmInput v-if="business!==type" size="sm" disabled placeholder="—" :aria-label="name"/>
                  <MmInput v-else size="sm" v-bind="input('application',key,name)" :disabled="!editable('application',key)||drafts.application[key]==null" />
                  {{unit}}
                </div>
              </div>
              <small>{{t('勾选后检查该条件，未勾选不检查。','Only checked conditions apply.')}}</small>
            </section>
            <section class="copy-config-section">
              <h3>{{t('重新申请','Reapplication')}}</h3>
              <div class="compact">
                <label>{{t('被拒后再次申请间隔(天)','Wait after rejection (days)')}} <MmTooltip :content="help['被拒后再次申请间隔(天)']"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="('被拒后再次申请间隔(天)')+'说明'" @click.stop>?</span></template></MmTooltip>
                  <MmInput size="sm" v-bind="input('application','ReapplyDays')"/>
                </label>
              </div>
              <small>{{t('从拒绝时间起计算，0表示可以立即重申。','Zero allows immediate reapplication after rejection.')}}</small>
            </section>
          </template>
        </template>
        <template v-if="grade">
          <p class="scope">{{prediction?t('仅影响预测，三个预测玩法共用此配置','Applies to all three prediction games'):t('仅影响合约的基础名额、等级条件与奖励','Applies to futures only')}}</p>
          <section class="copy-config-section">
            <h3>{{t('资金对应基础名额','Base seats by equity')}}</h3>
            <MmTable :columns="seatCols" :data="seats" row-key="i">
              <template v-for="col in seatCols" #[`header-${col.key}`]="{column}">{{column.title}} <MmTooltip :content="help[({range:'账户总权益区间(U)',Start:'档位起点(U)',Base:'基础跟单名额'} as Record<string,string>)[col.key]]"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="(({range:'账户总权益区间(U)',Start:'档位起点(U)',Base:'基础跟单名额'} as Record<string,string>)[col.key])+'说明'" @click.stop>?</span></template></MmTooltip></template>
              <template #cell-range="{row}">{{ range(Number(row.i)) }}</template>
              <template v-for="k in ['Start','Base']" #[`cell-${k}`]="{row}">
                <MmInput size="sm" v-bind="input('capacity',k+'.'+row.i)" :readonly="row.i===1 && k==='Start' && sections.capacity?.values['Start.1']!=null" />
              </template>
            </MmTable>
            <small>{{t('总名额＝本业务基础名额＋本业务等级额外名额。基础名额为0时不招新。','Base seats plus grade bonus. Zero base seats prevent new followers.')}}</small>
          </section>
          <section class="copy-config-section">
            <h3>{{t('等级条件与额外奖励','Grade criteria and bonuses')}}</h3>
            <MmTable :columns="gradeCols" :data="hasLevels" row-key="key">
              <template v-for="(col,i) in gradeCols.slice(1)" #[`header-${col.key}`]="{column}">{{column.title}} <MmTooltip :content="help[([prediction?'7天已结算下注额至少(U)':'7天成交额至少(U)','跟单用户总权益至少(U)','或跟单人数至少','等级额外名额','最高分润比例(%)'])[i]]"><template #default="{triggerAttrs}"><span v-bind="triggerAttrs" class="hint" tabindex="0" :aria-label="([prediction?'7天已结算下注额至少(U)':'7天成交额至少(U)','跟单用户总权益至少(U)','或跟单人数至少','等级额外名额','最高分润比例(%)'][i])+'说明'" @click.stop>?</span></template></MmTooltip></template>
              <template #cell-name="{row}"><span class="badge"><component :is="gradeIcons[String(row.key)] || ShieldCheck" :size="17"/>{{ label(String(row.key),en) }}</span></template>
              <template v-for="col in gradeCols.slice(1)" #[`cell-${col.key}`]="{row}">
                <MmInput size="sm" v-bind="gradeInput(String(row.id),String(row.key),col.key,col.title)" />
              </template>
            </MmTable>
            <small>{{t('交易额必须达标，权益与人数满足一项即可，两项都填0表示不要求。模拟数据不计入评定。','Meet the volume threshold and either equity or follower criteria. Simulated trades are excluded.')}}</small>
          </section>
        </template>
        <MmCollapse v-if="extra.length" :model-value="expanded" @update:model-value="expanded=Array.isArray($event)?$event:[$event]">
          <MmCollapseItem name="more" :title="t('其他设置','Additional settings')">
            <div v-for="s in extra" :key="s.id" class="extras">
              <strong>{{label(s.id,en)}}</strong>
              <div class="copy-config-grid">
                <template v-for="k in s.keys" :key="k">
                  <MmCheckbox v-if="typeof s.values[k]==='boolean'" :label="label(k,en)" :readonly="locked(s)" :model-value="drafts[s.id][k]===true"
                    @update:model-value="setField(s.id,k,$event===true)"/>
                  <label v-else>{{label(k,en)}}<MmInput size="sm" v-bind="input(s.id,k)"/></label>
                </template>
              </div>
            </div>
          </MmCollapseItem>
        </MmCollapse>
      </div>
    </MmForm>
    <MmDialog :model-value="!!confirm" :title="t('确认修改','Confirm changes')" :width="420" @update:model-value="!$event && (confirm=undefined)">
      {{confirm?.prompt}}
      <template #footer>
        <MmButton @click="confirm=undefined">{{t('取消','Cancel')}}</MmButton>
        <MmButton variant="primary" @click="accept">{{t('确认','Confirm')}}</MmButton>
      </template>
    </MmDialog>
  </section>
</template>
<style src="./settings-layout.css"></style>
<style scoped>
.copy-config-platform .copy-config-body > .mm-segmented {display:flex;width:100%;box-sizing:border-box}
.copy-config-platform .copy-config-body > .mm-segmented :deep(.mm-segmented__item) {flex:0 0 108px}
.copy-config-section details + details {border-top:1px solid var(--mm-color-line)}
.management {position:relative;min-height:120px;container-type:inline-size}
.copy-config-form {padding-bottom:var(--mm-space-3)}
.copy-config-head {min-height:72px;box-sizing:border-box}
.copy-config-head h2 {font-size:var(--mm-font-size-lg)}
.copy-config-actions,.scope {color:var(--mm-color-text-muted)}
.copy-config-head h2, .copy-config-section h3,.badge {font-weight:var(--mm-font-weight-semibold,600)}
.copy-config-form:not(.copy-config-platform) .copy-config-section .switch-line strong {font-weight:var(--mm-font-weight-normal,400)}
.copy-config-platform .copy-config-section .switch-line small {font-size:var(--mm-font-size-xs)}
.copy-config-head p {margin:2px 0 0}
.copy-config-section .switch-line small {margin-top:2px}
.copy-config-section :deep(.mm-collapse-item__header) {font-size:var(--mm-font-size-sm)}
.copy-config-platform .copy-config-section :deep(.mm-collapse-item__header) {border-inline-start:none}
.copy-config-platform .copy-config-section .mm-collapse {margin-top:8px}
.copy-config-form:not(.copy-config-platform) .copy-config-section :deep(.mm-table td) {padding-block:6px}
.copy-config-platform>.copy-config-body>.copy-config-section {margin-block:12px}
.copy-config-form .copy-config-body {padding:0 16px}
.icon-title,.badge,.compact,.compact label {display:flex;align-items:center;gap:9px}
.icon,.badge :deep(svg) {color:var(--mm-color-primary);flex-shrink:0}
.icon {width:32px;height:32px;display:grid;place-items:center;border-radius:9px;background:color-mix(in srgb,var(--mm-color-primary) 8%,transparent)}
.icon-title .icon {width:36px;height:36px}
.hint {display:inline-grid;place-content:center;vertical-align:middle;box-sizing:border-box;width:15px;height:15px;color:var(--mm-color-text-muted);border:1px solid currentColor;border-radius:50%;font-size:var(--mm-font-size-xs);cursor:help}
.copy-config-section {line-height:1.55}
.copy-config-section small,.extras strong {margin-top:7px}
.compact {flex-wrap:wrap;column-gap:32px}
.compact .mm-input {width:115px}
.copy-condition {padding:8px 12px}
.copy-condition .mm-input {width:80px}
.copy-config-platform .switches {grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),304px))}
.switch-line {padding:10px}
.switch-line div {flex:1}
.simulation {max-width:825px;margin-top:10px}
.copy-config-section .mm-table :deep(.mm-input) {width:100%;min-width:80px;max-width:140px}
/* Tier tables grow with their rows. Pass vertical wheel events to the host page. */
.copy-config-section :deep(.mm-table__scroll) {overscroll-behavior-y:auto}
.copy-config-section :deep(.mm-table th) {white-space:normal}
.extras {display:grid;gap:8px;margin-block:8px}
.scope {margin:14px 0 0}
.copy-config-body>.mm-alert {margin-top:12px}
</style>
