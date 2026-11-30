<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import ApplicationsPreview from '../src/components/copy-applications/ApplicationsPreview.vue'
const path = location.pathname
const host = path.includes('/platform/') ? 'platform' : path.includes('/merchant/') ? 'merchant' : 'white-label'
const active = ref(location.hash === '#/copy/copy-applications')
function update() { active.value = location.hash === '#/copy/copy-applications' }
onMounted(() => {
  document.documentElement.dataset.mmTheme = 'dark'
  window.addEventListener('hashchange', update)
})
onUnmounted(() => {
  delete document.documentElement.dataset.mmTheme
  window.removeEventListener('hashchange', update)
})
const title = computed(() => ({ platform:'总管理后台', merchant:'商户后台', 'white-label':'白标后台' })[host])
</script>
<template>
  <div class="preview-shell"><header><b>6MM · {{ title }}</b><a href="#/copy/copy-applications">跟单</a></header>
    <aside><strong>带单管理</strong><a href="#/copy/copy-applications" :aria-current="active ? 'page' : undefined">申请审核</a></aside>
    <main><ApplicationsPreview v-if="active" :host="host"/><a v-else href="#/copy/copy-applications">打开申请审核</a></main>
  </div>
</template>
<style scoped>
.preview-shell { display:grid; grid-template:58px minmax(0,1fr) / 170px minmax(0,1fr); min-height:100vh; background:var(--mm-color-bg); color:var(--mm-color-text); font:14px/1.5 system-ui,sans-serif }
.preview-shell header { grid-column:span 2; display:flex; gap:42px; align-items:center; border-bottom:1px solid var(--mm-color-border); padding:0 20px }
.preview-shell aside { display:flex; flex-direction:column; gap:12px; border-right:1px solid var(--mm-color-border); padding:18px 12px }
.preview-shell a { color:var(--mm-color-primary); text-decoration:none; padding:6px 8px }
.preview-shell aside [aria-current] { background:var(--mm-color-primary-soft); border-radius:6px }
.preview-shell main { min-width:0; padding:16px }
@media(max-width:700px){.preview-shell{grid-template:50px auto 1fr / minmax(0,1fr)}.preview-shell header{grid-column:1}.preview-shell aside{flex-direction:row;align-items:center;padding:6px 12px}.preview-shell main{padding:8px}}
</style>
