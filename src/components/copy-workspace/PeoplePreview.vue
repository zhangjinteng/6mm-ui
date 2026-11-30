<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { MmButton } from '../button'
import { MmDialog } from '../dialog'
import { MmDrawer } from '../drawer'
import { MmProTable } from '../pro-table'
import { MmSegmented } from '../segmented'
import { MmTag } from '../tag'
import type { Host } from '../copy-applications/preview'
import type { QueryBarValue } from '../query-bar'
import type { TableRow } from '../table'
import { actor, availableActions, changeLeader, grades, inScope, qualification, simulationHistory, leaderStatistics, leaderSubscriptions, leaderTerms, usePeople, type Business, type PeopleAction } from './people-model'
import { matchPeople, peopleColumns, peopleFields, peopleTitles, type PeoplePage } from './people-tables'
import { gradeFields, useSettings } from './settings-model'
import { useBook } from './session-book'
import { operationPages, type OperationPage } from './operations-data'
import { peopleLabel } from './people-labels'

const props = defineProps<{ host:Host; page:string; reference?:string }>()
const emit = defineEmits<{ navigate:[page:string, reference?:string] }>()
const {locale} = useLocale()
const t = (item:unknown) => peopleLabel(item,locale.value)
const current = computed(() => props.page as PeoplePage)
const title = computed(() => t(peopleTitles[current.value]))
const platform = computed(() => props.host === 'platform')
const state = usePeople()
const operations = useBook(() => props.host)
const business = ref<Business>('合约')
const days = ref(30)
const periods = [7,30,90,180]
const pageNumber = ref(1)
const pageSize = ref(20)
const draft = ref<QueryBarValue>({})
const applied = ref<QueryBarValue>({})
const tab = ref('数据统计')
const editing = ref<PeopleAction>()
const reason = ref('')
const targetGrade = ref('')
const reapply = ref(true)
const error = ref('')
const success = ref('')
const visibleLeaders = computed(() => state.leaders.filter(row=>inScope(props.host,row.ownerId)))
const relations = computed(() => state.relations.filter(row=>inScope(props.host,row.ownerId)))
const trials = computed(() => state.trials.filter(row=>inScope(props.host,row.ownerId)))
const changes = computed(() => state.changes.filter(row=>inScope(props.host,row.ownerId)))
const leader = computed(() => {
  if (current.value !== 'copy-leaders' || !props.reference) return
  return visibleLeaders.value.find(row=>[row.key,row.account].includes(props.reference!))
    ?? visibleLeaders.value.find(row=>[row.id,row.uid,row.executionUid].includes(props.reference!) && row.business === business.value)
})
const follower = computed(() => current.value === 'copy-follow-accounts'
  ? relations.value.find(row=>[row.id,row.uid,row.executionUid,row.account].includes(props.reference ?? '')) : undefined)
const trial = computed(() => current.value === 'copy-trials'
  ? trials.value.find(row=>[row.id,row.account].includes(props.reference ?? '')) : undefined)
const simTab = ref('项目概览')
const simHistory = computed(() => trial.value ? simulationHistory(trial.value) : undefined)
const change = computed(() => current.value === 'copy-leader-changes'
  ? changes.value.find(row=>row.id === props.reference) : undefined)
const detail = computed(() => leader.value || follower.value)
const drawer = computed(() => change.value || trial.value)
const leaderFollowers = computed(() => relations.value.filter(row=>row.leaderKey === leader.value?.key))
const relatedChanges = computed(() => changes.value.filter(row=>row.leaderKey === leader.value?.key))
const userTrials = computed(() => trials.value.filter(row=>row.uid === follower.value?.uid))
const {loadSettings} = useSettings()
const activeBusiness = computed(()=>leader.value?.business || business.value)
const gradePolicy = computed(()=>loadSettings('platform/grade/'+activeBusiness.value,gradeFields(activeBusiness.value)))
const gradeRates = computed(()=>loadSettings(props.host+'/grade-rates/'+activeBusiness.value,[]))
const profileTitle = computed(() => leader.value?.nickname || follower.value?.follower || '')
const columns = computed(() => peopleColumns(current.value,platform.value,t,days.value))
const fields = computed(() => peopleFields(current.value,platform.value,t))
const allRows = computed<TableRow[]>(() => {
  switch(current.value) {
    case 'copy-leaders': return visibleLeaders.value.filter(row=>row.business===business.value).map(row=>{
      const subscriptions = leaderSubscriptions(relations.value,row)
      const terms=leaderTerms(row,gradePolicy.value,gradeRates.value)
      return { ...row,...leaderStatistics(operations.value,row,days.value),qualification:qualification(row),
        assessment:row.locked ? '已锁定' : '自动评定', shareRate:terms.shareRate,seat:subscriptions.occupied + ' / ' + terms.cap, executing:subscriptions.executing, managed:subscriptions.managed }
    })
    case 'copy-leader-changes': return changes.value.filter(row=>!['暂停带单','开启带单'].includes(row.action))
    case 'copy-follow-accounts': return relations.value
    case 'copy-trials': return trials.value
    default: return []
  }
})
const rows = computed(() => allRows.value.filter(row=>{
  if (props.reference && !detail.value && !drawer.value
    && !['leaderId','leaderKey','uid','id','account'].some(k=>row[k]===props.reference)) return false
  return matchPeople(row,applied.value)
}))
const visible = computed(() => rows.value.slice((pageNumber.value-1)*pageSize.value,pageNumber.value*pageSize.value))
const tabs = computed(() => leader.value
  ? ['数据统计','账户资产','带单配置','带单记录','分润记录','跟单用户','收藏用户','待补亏损','申请与变更记录']
  : ['数据统计','账户资产','跟随记录','跟单订单','分润记录','待补亏损','模拟资金','模拟跟单'])
const detailOperations: Record<string,OperationPage> = {
  带单记录:'copy-lead-orders', 跟单订单:'copy-follow-orders', 分润记录:'copy-settlements', 待补亏损:'copy-exit-losses',
}
const opPage = computed(() => detailOperations[tab.value])
const relatedOps = computed(() => {
  const profile = detail.value
  if (!profile || !opPage.value) return []
  return operations.value[operationPages[opPage.value]].filter(row=>leader.value
    ? row.leaderId === profile.id && row.business === profile.business : row.account === profile.account)
})
type Pair = [string, string | number]
const pairs = computed<Pair[]>(()=>{
  const l = leader.value, f = follower.value
  if (l) {
    const terms=leaderTerms(l,gradePolicy.value,gradeRates.value)
    if (tab.value === '账户资产') return [['带单账户',l.account],['主账号 UID',l.uid],['执行子账号 UID',l.executionUid],['账户权益(U)',l.equity],['带单员盈亏(U)',l.pnl]]
    if (tab.value === '带单配置') {
      const subscriptions=leaderSubscriptions(relations.value,l)
      return [['业务',l.business],['业务等级',l.grade],['当前分润比例',terms.shareRate],['占用名额／上限',subscriptions.occupied+' / '+terms.cap],['执行人数',subscriptions.executing],['带单状态',l.service],['评定方式',l.locked ? '已锁定' : '自动评定']]
    }
    if (tab.value === '数据统计') {
      const stats=leaderStatistics(operations.value,l,days.value)
      return [['近'+days.value+'天收益率',stats.roi],['带单员盈亏(U)',stats.periodPnl],['跟单者收益(U)',stats.followPnl],['胜率',stats.winRate],['最大回撤',stats.drawdown],['盈利／亏损',stats.winsLosses],['账户权益(U)',l.equity],['当前分润比例',terms.shareRate],['申请时间',l.applied],['最近带单时间',l.lastOrder]]
    }
  }
  if (f) {
    if(tab.value === '账户资产') return [['跟单账户',f.account],['主账号 UID',f.uid],['执行子账号 UID',f.executionUid],['初始投入(U)',f.budget],['账户权益(U)',f.equity],['预留分润(U)',f.reserve]]
    if(tab.value === '数据统计') return [['跟单净收益(U)',f.pnl],['初始投入(U)',f.budget],['累计手续费(U)',f.fee],['预留分润(U)',f.reserve],['账户权益(U)',f.equity],['开始时间',f.started]]
    if(tab.value === '跟随记录') return [['订阅编号',f.id],['跟随带单员',f.nickname],['业务',f.business],['跟单状态',f.status],['开始时间',f.started],['退出时间',f.ended || '—']]
  }
  return []
})
const drawerPairs = computed<Pair[]>(() => {
  const r = trial.value, c = change.value
  if (r) return [['模拟编号',r.id],['UID',r.uid],['模拟账户',r.account],['跟随带单员',r.nickname],['业务／玩法',r.product],['模拟状态',r.status],
    ['初始资金(U)',r.budget],['模拟权益(U)',r.equity],['模拟盈亏(U)',r.pnl],['收益率',r.roi],['成功／跳过／失败',r.counts],['真实名额占用',0],['真实分润(U)','0.00'],['开始时间',r.started],['结束时间',r.ended || '—']]
  if (c) return [['变更编号',c.id],['带单员ID',c.leaderId],['带单昵称',c.nickname],['业务',c.business],['变更类型',c.action],['变更前',c.before],['变更后',c.after],
    ['处理方式',c.method],['处理人',c.operator],['变更原因',c.reason],['变更时间',c.time]]
  return []
})
function query(v: QueryBarValue) { applied.value={...v}; pageNumber.value=1 }
function go(page:string,reference?:string) { emit('navigate',page,reference) }
function selectRow(row:TableRow) {
  go(current.value,String(current.value === 'copy-leaders' ? row.key : row.id))
}
function selectBusiness(v:string | number) {
  business.value = v === '预测' ? '预测' : '合约'
  pageNumber.value = 1
  if (leader.value) go('copy-leaders',leader.value.id + ':' + business.value)
}
function start(action: PeopleAction) {
  reason.value=''; reapply.value=true; error.value=''; success.value=''
  targetGrade.value=grades.find(grade=>grade!==leader.value?.grade) ?? ''
  editing.value=action
}
function confirm() {
  if (!editing.value || !leader.value) return
  error.value=changeLeader(state,props.host,leader.value.key,editing.value,reason.value,{grade:targetGrade.value,allowReapply:reapply.value})
  if (!error.value) { success.value=t('已保存') + ' · ' + t(editing.value); editing.value=undefined }
}
watch(()=>[props.host,props.page],()=>{draft.value={}; query({}); business.value='合约'})
watch(()=>[props.host,props.page,props.reference],()=>{tab.value='数据统计';simTab.value='项目概览';editing.value=undefined;success.value=''})
watch(()=>[rows.value.length,pageSize.value],()=>{pageNumber.value=Math.min(pageNumber.value,Math.max(1,Math.ceil(rows.value.length/pageSize.value)))})
</script>

<template>
  <section class="people-page">
    <template v-if="!detail">
      <header><h1>{{title}}</h1><MmTag type="info">{{t('示例预览')}}</MmTag></header>
      <div v-if="current==='copy-leaders'" class="people-buttons"><MmSegmented :options="['合约','预测'].map(v=>({label:t(v),value:v}))" :model-value="business" :aria-label="t('业务')" @update:model-value="selectBusiness" />
        <label>{{t('统计周期')}} <select v-model.number="days" class="people-select"><option v-for="d in periods" :key="d" :value="d">{{d}} {{t('天')}}</option></select></label></div>
      <div v-if="reference && !drawer" class="people-context"><span>{{t('关联编号')}} · {{reference}}</span><button class="people-link" @click="go(current)">{{t('查看全部')}}</button></div>
      <MmProTable :key="current" :aria-label="title" :columns="columns" :data="visible" :total="rows.length"
        v-model:current-page="pageNumber" v-model:page-size="pageSize" v-model:filters="draft"
        :query-fields="fields" :inline-query-field-keys="fields.slice(0,3).map(f=>f.key)" :refreshable="false" :auto-refreshable="false"
        max-height="64vh" @query="query" @reset="query">
        <template #cell-id="{row}"><button class="people-link" @click="selectRow(row)">{{row.id}}</button></template>
        <template #cell-nickname="{row}"><button v-if="current==='copy-leaders'" class="people-link" @click="selectRow(row)">{{row.nickname}}</button><button v-else class="people-link" @click="go('copy-leaders',String(row.leaderKey))">{{row.nickname}}</button></template>
        <template #cell-follower="{row}"><button class="people-link" @click="selectRow(row)">{{row.follower}}</button></template>
        <template #cell-service="{row}"><MmTag :type="row.service==='带单中'?'success':'warning'">{{t(row.service)}}</MmTag></template>
        <template #cell-status="{row}"><MmTag :type="['模拟中','跟单中'].includes(String(row.status))?'success':'default'">{{t(row.status)}}</MmTag></template>
      </MmProTable>
    </template>
    <template v-else>
      <button class="people-link" @click="go(current)">← {{t('返回')}}{{title}}</button>
      <header class="people-profile"><div class="people-avatar" aria-hidden="true">{{profileTitle.slice(0,1)}}</div><div>
        <div class="people-heading"><h1>{{profileTitle}}</h1><MmTag :type="leader ? 'primary':'info'">{{t(detail.business)}}</MmTag><MmTag>{{t(leader?.service || follower?.status)}}</MmTag></div>
        <p>{{detail.id}} · UID {{detail.uid}}<template v-if="platform"> · {{t(detail.ownerType)}} / {{detail.ownerName}}</template></p>
      </div></header>
      <div v-if="leader" class="people-buttons">
        <MmSegmented :model-value="leader.business" :options="['合约','预测'].map(v=>({value:v,label:t(v)}))" @update:model-value="selectBusiness" />
        <MmTag :type="leader.restrictions.length?'danger':'success'">{{t(qualification(leader))}}</MmTag><MmTag>{{t(leader.grade)}} · {{t(leader.locked?'已锁定':'自动评定')}}</MmTag>
        <MmButton v-for="a in availableActions(leader,host)" :key="a" size="sm" @click="start(a)">{{t(a)}}</MmButton>
      </div>
      <template v-if="leader">
        <p v-for="r in leader.restrictions" :key="r.host" class="people-note">{{t(actor[r.host])}} · {{t('已取消')}} · {{t(r.allowReapply?'允许重新申请':'禁止重新申请')}} · {{t(r.reason)}}</p>
        <p v-if="!leader.restrictions.length && leader.needsConsent" class="people-note">{{t('恢复资格后须由带单员重新开启，跟随者需自行确认恢复。')}}</p>
      </template>
      <div v-if="follower" class="people-context">{{t('跟随带单员')}} <button class="people-link" @click="go('copy-leaders',follower.leaderKey)">{{follower.nickname}}</button></div>
      <p v-if="success" role="status" class="people-note">{{success}}</p>
      <nav class="people-tabs" :aria-label="t('详情')"><button v-for="item in tabs" :key="item" type="button" :aria-pressed="tab===item" @click="tab=item">{{t(item)}}</button></nav>
      <section class="people-panel"><div class="people-buttons"><h2>{{t(tab)}}</h2>
        <label v-if="leader && tab==='数据统计'">{{t('统计周期')}} <select v-model.number="days" class="people-select"><option v-for="d in periods" :key="d" :value="d">{{d}} {{t('天')}}</option></select></label></div>
        <dl v-if="pairs.length" class="people-metrics"><div v-for="[key,value] in pairs" :key="key"><dt>{{t(key)}}</dt><dd>{{t(value)}}</dd></div></dl>
        <div v-if="tab==='账户资产'" class="people-buttons"><MmButton size="sm" @click="go(leader?'asset-lead-subaccounts':'asset-follow-subaccounts',detail.account)">{{t('查看子账户')}}</MmButton><MmButton size="sm" @click="go('asset-copy-ledger',detail.account)">{{t('资金流水')}}</MmButton></div>
        <template v-if="opPage"><div class="people-scroll"><table><thead><tr><th>{{t('记录编号')}}</th><th>{{t('业务／玩法')}}</th><th>{{t('状态')}}</th><th>{{t('时间')}}</th></tr></thead>
          <tbody><tr v-for="r in relatedOps" :key="r.id"><td><button class="people-link" @click="go(opPage,r.id)">{{r.id}}</button></td><td>{{t(r.product)}}</td><td>{{t(r.status)}}</td><td>{{r.time}}</td></tr></tbody></table></div><p v-if="!relatedOps.length">{{t('暂无记录')}}</p></template>
        <template v-if="tab==='跟单用户'"><div class="people-scroll"><table><thead><tr><th>{{t('用户名称')}}</th><th>UID</th><th>{{t('跟单状态')}}</th><th>{{t('跟单账户')}}</th></tr></thead><tbody><tr v-for="f in leaderFollowers" :key="f.id"><td><button class="people-link" @click="go('copy-follow-accounts',f.id)">{{f.follower}}</button></td><td>{{f.uid}}</td><td>{{t(f.status)}}</td><td>{{f.account}}</td></tr></tbody></table></div></template>
        <template v-if="tab==='申请与变更记录'"><div class="people-scroll"><table><thead><tr><th>{{t('变更编号')}}</th><th>{{t('变更类型')}}</th><th>{{t('变更原因')}}</th><th>{{t('变更时间')}}</th></tr></thead><tbody><tr v-for="c in relatedChanges" :key="c.id"><td><button class="people-link" @click="go('copy-leader-changes',c.id)">{{c.id}}</button></td><td>{{t(c.action)}}</td><td>{{t(c.reason)}}</td><td>{{c.time}}</td></tr></tbody></table></div></template>
        <p v-if="tab==='收藏用户'">{{t('暂无收藏用户')}}</p>
        <template v-if="tab==='模拟跟单'||tab==='模拟资金'"><p>{{t('模拟资金独立核算，不占用真实名额。')}}</p><div v-if="userTrials.length" class="people-scroll"><table><thead><tr><th>{{t('模拟编号')}}</th><th>{{t('模拟账户')}}</th><th>{{t('模拟权益(U)')}}</th><th>{{t('模拟盈亏(U)')}}</th></tr></thead><tbody><tr v-for="r in userTrials" :key="r.id"><td><button class="people-link" @click="go('copy-trials',r.id)">{{r.id}}</button></td><td>{{r.account}}</td><td>{{r.equity}}</td><td>{{r.pnl}}</td></tr></tbody></table></div><p v-else>{{t('暂无记录')}}</p></template>
      </section>
    </template>
    <MmDrawer :model-value="!!drawer" :title="t(trial?'模拟跟单详情':'资格变更详情')" size="min(590px,96vw)" @update:model-value="v=>{if(!v)go(current)}">
      <template v-if="drawer"><h2>{{drawer.id}}</h2>
        <nav v-if="trial" class="people-tabs" :aria-label="t('模拟跟单详情')"><button v-for="v in ['项目概览','模拟订单','模拟流水']" :key="v" :aria-pressed="v===simTab" @click="simTab=v">{{t(v)}}</button></nav>
        <dl v-if="!trial || simTab==='项目概览'" class="people-facts"><template v-for="[key,value] in drawerPairs" :key="key"><dt>{{t(key)}}</dt><dd>{{t(value)}}</dd></template></dl>
        <div v-if="simHistory && simTab==='模拟订单'" class="people-scroll"><table><thead><tr><th>{{t('模拟订单')}}</th><th>{{t('状态')}}</th><th>{{t('模拟盈亏(U)')}}</th><th>{{t('原因')}}</th><th>{{t('时间')}}</th></tr></thead>
          <tbody><tr v-for="r in simHistory.orders" :key="r.id"><td>{{r.id}}</td><td>{{t(r.status)}}</td><td>{{r.pnl}}</td><td>{{t(r.reason)}}</td><td>{{r.time}}</td></tr></tbody></table></div>
        <div v-if="simHistory && simTab==='模拟流水'" class="people-scroll"><table><thead><tr><th>{{t('模拟流水')}}</th><th>{{t('类型')}}</th><th>{{t('变动金额(U)')}}</th><th>{{t('变动前余额(U)')}}</th><th>{{t('变动后余额(U)')}}</th><th>{{t('模拟订单')}}</th></tr></thead>
          <tbody><tr v-for="r in simHistory.flows" :key="r.id"><td>{{r.id}}</td><td>{{t(r.entry)}}</td><td>{{r.amount}}</td><td>{{r.before}}</td><td>{{r.after}}</td><td>{{r.order}}</td></tr></tbody></table></div>
        <div class="people-buttons"><MmButton size="sm" @click="go('copy-leaders',drawer.leaderKey)">{{t('查看带单员')}}</MmButton><MmButton v-if="trial" size="sm" @click="go('copy-follow-accounts',trial.uid)">{{t('查看跟单用户')}}</MmButton></div>
      </template>
    </MmDrawer>
    <MmDialog :model-value="!!editing" :title="t(editing)" :subtitle="leader ? leader.nickname+' · '+t(leader.business):''" @update:model-value="v=>{if(!v) editing=undefined}">
      <form v-if="editing && leader" class="people-form" @submit.prevent="confirm">
        <p v-if="editing==='取消资格'">{{t('取消后停止新增带单，已有订单继续处理。')}}</p>
        <p v-if="editing==='恢复资格'">{{t('此操作解除本端取消记录，其他有效限制继续生效。')}}</p>
        <p v-if="editing==='解除申请限制'">{{t('解除后可重新提交申请，带单资格仍为已取消。')}}</p>
        <label v-if="editing==='调整等级'">{{t('目标等级')}}<select v-model="targetGrade"><option v-for="g in grades.filter(g=>g!==leader?.grade)" :key="g" :value="g">{{t(g)}}</option></select></label>
        <label v-if="editing==='取消资格'" class="people-check"><input v-model="reapply" type="checkbox" />{{t('允许重新申请')}}</label>
        <label>{{t('操作原因')}}<textarea v-model="reason" rows="3" maxlength="300" /></label>
        <p v-if="error" role="alert">{{t(error)}}</p>
      </form>
      <template #footer><div class="people-buttons end"><MmButton @click="editing=undefined">{{t('取消')}}</MmButton><MmButton :variant="editing==='取消资格'?'danger':'primary'" @click="confirm">{{t('确认')}}</MmButton></div></template>
    </MmDialog>
  </section>
</template>

<style scoped>
.people-page{min-width:0;color:var(--mm-color-text,inherit)}.people-page>header,.people-heading,.people-profile,.people-buttons,.people-context{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.people-page header,.people-page>.mm-segmented{margin-bottom:14px}.people-page h1{font-size:20px;margin:0}.people-page h2{font-size:16px;margin:0 0 15px}.people-page p{line-height:1.55}.people-context,.people-note{margin:10px 0;font-size:13px}.people-link{border:0;padding:0;background:none;color:var(--mm-color-primary,#2877c6);font:inherit;cursor:pointer;text-align:left}.people-link:hover{text-decoration:underline}.people-profile{margin-top:18px}.people-profile p{margin:5px 0 0;color:var(--mm-color-text-secondary,#748096);font-size:13px}.people-avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-size:20px;font-weight:650;background:var(--mm-color-primary-soft,#e8f1ff);color:var(--mm-color-primary,#2877c6)}.people-buttons{margin:12px 0}.people-buttons h2{margin:0}.people-select{font:inherit;background:var(--mm-color-panel);color:inherit;border:1px solid var(--mm-color-border);border-radius:4px;padding:4px 8px}.people-buttons.end{justify-content:flex-end;margin:0}.people-tabs{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--mm-color-border,#bcc6d544);margin-top:18px}.people-tabs button{background:transparent;border:0;color:inherit;padding:8px 12px;cursor:pointer;font:inherit;font-size:13px;border-bottom:2px solid transparent}.people-tabs button[aria-pressed=true]{color:var(--mm-color-primary,#2877c6);border-bottom-color:currentColor}.people-panel{border:1px solid var(--mm-color-border,#bcc6d544);border-radius:6px;padding:18px;margin-top:14px}.people-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:18px;margin:0}.people-metrics dt,.people-facts dt{color:var(--mm-color-text-secondary,#748096);font-size:13px}.people-metrics dd{margin:5px 0 0;font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}.people-facts{display:grid;grid-template-columns:minmax(100px,auto) 1fr;gap:10px 18px}.people-facts dd{margin:0;overflow-wrap:anywhere}.people-scroll{overflow:auto}.people-scroll table{width:100%;border-collapse:collapse;white-space:nowrap;text-align:left;font-size:13px}.people-scroll td,.people-scroll th{padding:9px 12px;border-bottom:1px solid var(--mm-color-border,#bcc6d544)}.people-form label{display:grid;gap:8px;margin:12px 0}.people-form label.people-check{display:flex;align-items:center}.people-form select,.people-form textarea{padding:7px;color:inherit;background:var(--mm-color-bg,transparent);border:1px solid var(--mm-color-border,#8c99ad);border-radius:5px;font:inherit}.people-form [role=alert]{color:var(--mm-color-danger,#b63428)}
</style>
