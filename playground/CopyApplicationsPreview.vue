<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import WorkspacePreview from '../src/components/copy-workspace/WorkspacePreview.vue'
import { areas, findPage, pages, previewPath, sections, type Area } from '../src/components/copy-workspace/navigation'
import type { Host } from '../src/components/copy-applications/preview'
import { MmIcon } from '../src/components/icon'
import logo from '../src/components/exchange-logo/assets/6mm-logo.svg'
const segment = location.pathname.split('/').filter(Boolean).pop()
const host:Host = segment === 'platform' || segment === 'merchant' ? segment : 'white-label'
const title = {platform:'总管理后台',merchant:'商户后台','white-label':'白标后台'}[host]
const hash = ref(location.hash)
const collapsed = ref(false)
const dark = ref(true)
const priorTheme = document.documentElement.dataset.mmTheme
const route = computed(() => {
  const [path,query] = hash.value.replace(/^#/,'').split('?')
  const id = path ? path.split('/').pop() || '' : 'copy-applications'
  const page = findPage(host,id)
  return { id, page, area:page ? sections[page.section].area : 'copy', ref:new URLSearchParams(query).get('ref') || '' }
})
const available = pages.filter(page => host === 'platform' || !page.platformOnly)
const groups = computed(() => Object.entries(sections)
  .filter(([,s]) => s.area === route.value.area)
  .map(([key,section])=>({key,name:section.name,items:available.filter(page=>page.section===key)})))
function gotoPage(id:string,reference?:string) {
  const next=findPage(host,id)
  if (next) location.hash=previewPath(next,reference)
}
function firstIn(area:Area) { return available.find(p=>sections[p.section].area===area)! }
function followHash(){ hash.value=location.hash }
onMounted(()=>window.addEventListener('hashchange',followHash))
watch(dark,v=>document.documentElement.dataset.mmTheme=v?'dark':'light',{immediate:true})
watch(route,r=>{ document.title=(r.page?.name || '跟单')+' · 6MM '+title },{immediate:true})
onUnmounted(()=>{
  window.removeEventListener('hashchange',followHash)
  if(priorTheme) document.documentElement.dataset.mmTheme=priorTheme
  else delete document.documentElement.dataset.mmTheme
})
</script>
<template>
  <div class="copy-shell" :class="{compact:collapsed}">
    <header class="copy-head"><div class="copy-brand"><img :src="logo" alt="6MM"/><b>{{title}}</b></div>
      <button class="icon-btn" :aria-label="collapsed?'展开菜单':'收起菜单'" :aria-expanded="!collapsed" @click="collapsed=!collapsed"><MmIcon name="menu" :size="18"/></button>
      <nav aria-label="业务模块"><a v-for="area in areas" :key="area.id" :href="'#'+previewPath(firstIn(area.id))" :aria-current="route.area===area.id?'true':undefined"><MmIcon :name="area.icon" :size="17"/>{{area.name}}</a></nav>
      <button class="icon-btn theme" :aria-label="dark?'切换浅色':'切换深色'" @click="dark=!dark"><MmIcon :name="dark?'sun':'moon'" :size="17"/></button>
    </header>
    <aside v-if="!collapsed" aria-label="模块菜单">
      <section v-for="group in groups" :key="group.key"><h2>{{group.name}}</h2>
        <a v-for="p in group.items" :key="p.id" :href="'#'+previewPath(p)" :aria-current="p.id===route.id?'page':undefined">
          <MmIcon :name="p.screen==='settings'?'settings-2':p.screen==='people'?'users':p.screen==='reports'?'chart-no-axes-combined':p.screen==='assets'?'wallet-cards':'list-checks'" :size="15"/>{{p.name}}
        </a>
      </section>
    </aside>
    <main><WorkspacePreview :host="host" :page="route.id" :reference="route.ref" @navigate="gotoPage"/></main>
  </div>
</template>
<style scoped>
.copy-shell{display:grid;grid-template:54px minmax(0,1fr) / 196px minmax(0,1fr);height:100dvh;color:var(--mm-color-text);background:var(--mm-color-bg);font:14px/1.5 system-ui,sans-serif}
.copy-shell.compact{grid-template-columns:minmax(0,1fr)}
.copy-head{grid-column:1/-1;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--mm-color-border);background:var(--mm-color-panel);padding:0 15px}
.copy-brand{width:166px;display:flex;align-items:center;gap:9px;white-space:nowrap;font-size:17px}.copy-brand img{width:30px;height:30px;object-fit:contain}
.copy-head nav{display:flex;gap:4px}.copy-head a,.copy-shell aside a{display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;padding:7px 12px;border-radius:6px}.copy-shell a:hover{background:var(--mm-color-bg)}
.copy-shell a[aria-current]{color:var(--mm-color-primary);background:var(--mm-color-primary-soft)}
.icon-btn{display:grid;place-items:center;background:transparent;border:1px solid var(--mm-color-border);border-radius:6px;padding:7px;color:inherit;cursor:pointer}.theme{margin-left:auto}
.copy-shell aside{padding:8px 10px 24px;overflow:auto;background:var(--mm-color-panel);border-right:1px solid var(--mm-color-border)}.copy-shell aside h2{font-size:12px;letter-spacing:.03em;color:var(--mm-color-text-secondary);margin:14px 9px 5px}.copy-shell aside a{padding:7px 10px;margin:1px 0}.copy-shell main{min-width:0;padding:16px;overflow:auto}
@media(max-width:720px){.copy-shell{height:auto;min-height:100dvh;grid-template:50px auto minmax(0,1fr)/minmax(0,1fr)}.copy-shell.compact{grid-template-rows:50px 1fr}.copy-head{padding:0 7px;gap:5px}.copy-brand{width:auto;font-size:14px}.copy-brand img{width:21px}.copy-head a{padding:6px 5px}.copy-head nav a :deep(svg){display:none}.copy-shell aside{border:none;display:flex;overflow-x:auto;gap:8px;padding:6px 8px}.copy-shell aside section{display:flex;align-items:center}.copy-shell aside h2{display:none}.copy-shell aside a{white-space:nowrap}.copy-shell main{padding:9px}}
</style>
