<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import type { Host } from '../copy-applications/preview'
import { useLocale } from '../../composables/use-locale'
import ApplicationsPreview from '../copy-applications/ApplicationsPreview.vue'
import { findPage } from './navigation'

import { provideBook } from './session-book'
import { provideSettings } from './settings-model'
import { providePeople } from './people-model'

const PeoplePreview = defineAsyncComponent(() => import('./PeoplePreview.vue').then(module => module.default))
const OperationsPreview = defineAsyncComponent(() => import('./OperationsPreview.vue').then(module => module.default))
const SettingsPreview = defineAsyncComponent(() => import('./SettingsPreview.vue').then(module => module.default))
const AccountsPreview = defineAsyncComponent(() => import('./AccountsPreview.vue').then(module => module.default))
const ReportsPreview = defineAsyncComponent(() => import('./ReportsPreview.vue').then(module => module.default))
const {locale} = useLocale()
const props = defineProps<{ host:Host; page:string; reference?:string }>()
const book = provideBook(()=>props.host)
providePeople(()=>props.host,()=>book.value)
provideSettings()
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
    <KeepAlive>
      <component v-if="current" :is="screens[current.screen]" :host="host"
        :page="current.id === 'asset-copy-ledger' ? 'copy-share-ledger' : current.id"
        :reference="reference" :key="host + ':' + current.screen" @navigate="navigate"/>
    </KeepAlive>
    <p v-if="!current" role="status">{{locale === 'en-US' ? 'Page unavailable for this account.' : '当前身份无法访问此页面。'}}</p>
  </div>
</template>
<style scoped>.copy-workspace{min-width:0;color:var(--mm-color-text)}</style>
