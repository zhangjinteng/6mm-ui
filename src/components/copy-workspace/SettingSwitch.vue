<script setup lang="ts">
defineProps<{ value:string; label:string; disabled?:boolean; t:(text:string)=>string }>()
defineEmits<{ change:[value:string] }>()
</script>
<template>
  <button type="button" class="copy-switch" role="switch" :aria-label="label" :aria-checked="value==='开启'" :disabled="disabled" @click="$emit('change',value==='开启'?'关闭':'开启')">
    <i aria-hidden="true"></i>{{t(value)}}
  </button>
</template>
<style scoped>
.copy-switch{display:inline-flex;flex-shrink:0;white-space:nowrap;align-items:center;gap:7px;padding:3px;border:0;background:none;color:var(--mm-color-text-muted);font:inherit;font-size:var(--mm-font-size-sm);cursor:pointer}
.copy-switch i{display:flex;align-items:center;width:32px;height:18px;box-sizing:border-box;padding:2px;border-radius:12px;background:var(--mm-color-line-strong)}
.copy-switch i::before{content:'';width:14px;height:14px;border-radius:50%;background:white}
.copy-switch[aria-checked=true] i{background:var(--mm-color-primary);justify-content:flex-end}
.copy-switch:disabled{opacity:.65;cursor:default}
</style>
