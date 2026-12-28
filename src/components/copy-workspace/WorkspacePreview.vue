<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import type { Host } from '../copy-applications/preview'
import { useLocale } from '../../composables/use-locale'
import ApplicationsPreview from '../copy-applications/ApplicationsPreview.vue'
import { MmTable } from '../table'
import { findPage } from './navigation'

import type { CopyWorkspaceData } from './data'

const ProductSettings = defineAsyncComponent(() => import('./ProductSettings.vue').then(module => module.default))
const ManagementSettings = defineAsyncComponent(() => import('./ManagementSettings.vue').then(module => module.default))
const RecordsTable = defineAsyncComponent(() => import('./RecordsTable.vue').then(module => module.default))
const PeoplePreview = defineAsyncComponent(() => import('./PeoplePreview.vue').then(module => module.default))
const OperationsPreview = defineAsyncComponent(() => import('./OperationsPreview.vue').then(module => module.default))
const SettingsPreview = defineAsyncComponent(() => import('./SettingsPreview.vue').then(module => module.default))
const AccountsPreview = defineAsyncComponent(() => import('./AccountsPreview.vue').then(module => module.default))
const ReportsPreview = defineAsyncComponent(() => import('./ReportsPreview.vue').then(module => module.default))
const {locale} = useLocale()
const props = defineProps<{ host:Host; symbolIcon?:(symbol:string)=>string|undefined; data?:CopyWorkspaceData; page:string; reference?:string }>()
const scoped = computed(() => props.data?.host === props.host ? props.data : undefined)
const emit = defineEmits<{ navigate:[page:string, reference?:string] }>()
const current = computed(() => findPage(props.host,props.page))
const screens = { applications:ApplicationsPreview, people:PeoplePreview, operations:OperationsPreview,
  settings:SettingsPreview, assets:AccountsPreview, reports:ReportsPreview }
function navigate(id:string, reference?:string) {
  const next = findPage(props.host,id)
  if (next) emit('navigate',next.id,reference)
}
</script>
<template>
  <div class="copy-workspace">
    <ProductSettings v-if="current?.id === 'copy-products' && scoped?.readSettings"
      :key="JSON.stringify([host, scoped.scopeKey, page])" :host="host" :symbol-icon="symbolIcon" :load="scoped.readSettings" :save="scoped.saveManagement"/>
    <ManagementSettings :host="host" v-else-if="current?.screen === 'settings' && scoped?.readSettings"
      :key="JSON.stringify([host, scoped.scopeKey, page])" :page="page" :load="scoped.readSettings" :save="scoped.saveManagement"/>
    <RecordsTable v-else-if="current && scoped?.queryRecords" :key="JSON.stringify([host, scoped.scopeKey, page, reference])"
      :related="scoped.openRelated" :save="scoped.saveManagement" :load="scoped.queryRecords" :host="host" :page="current" :reference="reference"/>
    <MmTable v-else-if="current?.id === 'copy-display' && scoped && !scoped.settings"
      :aria-label="locale === 'en-US' ? current.en : current.name"
      :columns="[['name','标签名称','Tag'],['period','统计范围','Period'],['rule','固定判定条件','Rule'],['matched','达标人数','Qualified'],['priority','显示排序','Order'],['on','标签开关','Enabled'],['action','操作','Action']].map(([key,zh,en])=>({key,title:locale==='en-US'?en:zh,width:key==='rule'?330:125}))"
      :data="[]" :empty-text="locale === 'en-US' ? 'Not connected to the copy trading service' : '此功能尚未接入跟单服务'" />
    <KeepAlive v-else :key="[host, scoped?.scopeKey].join(':')">
      <component v-if="current && (current.screen !== 'settings' || scoped?.settings)" :data="scoped" :is="screens[current.screen]" :host="host"
        :page="current.id === 'asset-copy-ledger' ? 'copy-share-ledger' : current.id"
        :reference="reference" :key="host + ':' + current.screen" @navigate="navigate"/>
    </KeepAlive>
    <p v-if="current?.screen === 'settings' && !(current.id === 'copy-display' && scoped) && !scoped?.settings && !scoped?.readSettings" role="status">{{locale === 'en-US' ? 'No configuration data' : '暂无配置数据'}}</p>
    <p v-if="!current" role="status">{{locale === 'en-US' ? 'Page unavailable for this account.' : '当前身份无法访问此页面。'}}</p>
  </div>
</template>
<style scoped>.copy-workspace{min-width:0;color:var(--mm-color-text);container-type:inline-size}
.copy-workspace:has(.copy-full-list),.copy-workspace>:has(>.copy-full-list){height:100%;min-height:340px}
.copy-workspace :deep(.mm-query-bar__field--segmented){display:flex;align-items:center;gap:3px;flex-basis:auto;width:max-content;min-width:max-content;padding-inline-start:6px;background:var(--mm-color-panel);border:1px solid var(--mm-color-line);border-radius:var(--mm-radius-sm)}
.copy-workspace :deep(.mm-query-bar__field--segmented>.mm-query-bar__label){
  position:static;width:auto;height:auto;clip:auto;clip-path:none;margin:0;
  color:var(--mm-color-text-muted);
  font:var(--mm-font-weight-medium) var(--mm-font-size-xs)/1 var(--mm-font-family);
}
.copy-workspace :deep(.mm-query-bar__field--segmented>.mm-segmented){width:auto;border:0}
</style>
