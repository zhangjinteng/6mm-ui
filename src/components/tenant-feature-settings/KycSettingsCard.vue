<script setup lang="ts">
import { computed, ref } from 'vue'
import { MmButton } from '../button'
import { MmDialog } from '../dialog'
import { MmIcon } from '../icon'
import { MmSegmented } from '../segmented'
import { MmTable } from '../table'
import { kycScenes, type KycMode, type KycScene, type TenantKycSettings } from './model'

const props = defineProps<{ modelValue: TenantKycSettings; english: boolean; readonly: boolean; disabled: boolean; invalid: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: TenantKycSettings] }>()
const visible = ref(false)
const editing = ref({ ...props.modelValue.scenes })
const label = (zh: string, en: string) => props.english ? en : zh
const title = computed(() => label('KYC 身份认证', 'Identity verification (KYC)'))
const modes = computed(() => [
  { value: 'OFF', label: label('关闭', 'Off') },
  { value: 'REMIND', label: label('提醒', 'Remind') },
  { value: 'REQUIRED', label: label('强制', 'Required') },
])
const columns = computed(() => [
  { key: 'name', title: label('业务场景', 'Action'), width: 145 },
  { key: 'mode', title: label('认证模式', 'Verification mode'), width: props.english ? 280 : 220 },
  { key: 'hint', title: label('未认证用户的操作权限', 'Unverified users'), width: 310 },
])
const rows = computed(() => {
  const names: Record<KycScene, string> = {
    withdraw: label('提现', 'Withdrawal'), transfer: label('划转', 'Transfer'),
    contract_order: label('合约下单', 'Contract order'), prediction: label('预测', 'Prediction'),
    copy_trade: label('跟单', 'Copy trading'),
  }
  return kycScenes.map(scene => {
    const name = names[scene], mode = editing.value[scene]
    const descriptions: Record<KycMode, string> = {
      OFF: label('无需认证，可直接操作', 'Can proceed without verification'),
      REMIND: label('提醒认证，可跳过并继续操作', 'Can skip the reminder and continue'),
      REQUIRED: label('完成身份认证后方可操作', 'Must complete verification first'),
    }
    return { scene, name, mode, hint: descriptions[mode] }
  })
})
const summary = computed(() => modes.value.map(({ label, value }) =>
  label + ' ' + kycScenes.filter(scene => props.modelValue.scenes[scene] === value).length).join(' · '))
function open() {
  editing.value = { ...props.modelValue.scenes }
  visible.value = true
}
function apply() {
  if (props.readonly || props.disabled) return
  emit('update:modelValue', { ...props.modelValue, scenes: { ...editing.value } })
  visible.value = false
}
</script>

<template>
  <section class="mm-tenant-feature-settings__group" :aria-label="title">
    <header>
      <span class="mm-tenant-feature-settings__group-icon"><MmIcon name="shield-check" :size="18" /></span>
      <div><h3>{{ label('身份认证', 'Verification') }}</h3>
        <p>{{ label('关闭后保留场景配置。重新开启时沿用已保存的规则。', 'Turning KYC off keeps your rules for next time.') }}</p>
      </div>
      <span>{{ modelValue.enabled ? 1 : 0 }} / 1 {{ label('已启用', 'enabled') }}</span>
    </header>
    <article class="mm-tenant-feature-settings__card mm-kyc-card" :class="{ 'is-enabled': modelValue.enabled }" data-feature-code="kyc">
      <span class="mm-tenant-feature-settings__card-icon"><MmIcon name="shield-check" :size="20" /></span>
      <div class="mm-tenant-feature-settings__card-copy">
        <h4>{{ title }}</h4><p>{{ summary }}</p>
        <small v-if="invalid" role="alert">{{ label('请先启用本站 Didit 认证渠道，或取消强制认证后保存。', 'Enable Didit for this site or remove required verification before saving.') }}</small>
      </div>
      <div class="mm-tenant-feature-settings__controls">
        <MmButton size="sm" :disabled="disabled" @click="open">{{ label('配置', 'Configure') }}</MmButton>
        <span>{{ modelValue.enabled ? label('已启用', 'Enabled') : label('已关闭', 'Off') }}</span>
        <button type="button" class="mm-tenant-feature-settings__switch" role="switch" :aria-label="title"
          :aria-checked="modelValue.enabled" :disabled="readonly || disabled"
          @click="emit('update:modelValue', { ...modelValue, enabled: !modelValue.enabled })"><span /></button>
      </div>
    </article>
    <MmDialog v-model="visible" :title="title" width="820px" :close-on-click-modal="false">
      <MmTable :columns="columns" :data="rows" row-key="scene">
        <template #cell-mode="{ index }">
          <MmSegmented v-model="editing[kycScenes[index]]" :options="modes" :aria-label="rows[index].name" :disabled="disabled || readonly" />
        </template>
      </MmTable>
      <p class="mm-kyc-help">{{ label('应用后请点击页面底部的「保存配置」。强制认证需要本站已启用 Didit。', 'Apply, then save on the page. Required verification needs Didit enabled for this site.') }}</p>
      <template #footer>
        <MmButton @click="visible = false">{{ label('取消', 'Cancel') }}</MmButton>
        <MmButton v-if="!readonly" variant="primary" :disabled="disabled" @click="apply">{{ label('应用', 'Apply') }}</MmButton>
      </template>
    </MmDialog>
  </section>
</template>
