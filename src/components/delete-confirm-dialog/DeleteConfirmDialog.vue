<script setup lang="ts">
import { computed, provide } from 'vue'
import { useId } from '../../composables/use-id'
import { createMmLocaleContext, mmLocaleKey, useLocale } from '../../composables/use-locale'
import { MmAlert } from '../alert'
import { MmButton } from '../button'
import { MmDialog } from '../dialog'
import { MmIcon } from '../icon'

defineOptions({ name: 'MmDeleteConfirmDialog' })

const props = defineProps<{
  modelValue: boolean
  title: string
  target: string | number
  message: string
  description: string
  locale?: string
  loading?: boolean
  error?: string
  confirmAction?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  cancel: []
  confirm: []
}>()
const inherited = useLocale()
const context = createMmLocaleContext(computed(() =>
  props.locale ? (props.locale.startsWith('en') ? 'en-US' : 'zh-CN') : inherited.locale.value
))
provide(mmLocaleKey, context)
const { messages } = context
const descriptionId = useId('mm-delete-description')

function cancel() {
  if (props.loading) return
  emit('update:modelValue', false)
  emit('cancel')
}
</script>

<template>
  <MmDialog
    :model-value="modelValue"
    :title="title"
    :subtitle="messages.deleteConfirm.target + target"
    :width="460"
    panel-class="mm-delete-confirm"
    overlay-class="mm-delete-confirm-overlay"
    :aria-describedby="descriptionId"
    :close-on-click-modal="false"
    :close-on-escape="!loading"
    :show-close="!loading"
    @close="cancel"
  >
    <div :id="descriptionId" class="mm-delete-confirm__content">
      <span class="mm-delete-confirm__icon" aria-hidden="true">
        <MmIcon name="trash-2" :size="18" color="var(--mm-color-danger)" />
      </span>
      <div>
        <strong>{{ message }}</strong>
        <p>{{ description }}</p>
      </div>
    </div>
    <MmAlert v-if="error" :description="error" type="error" :closable="false" />
    <template #footer>
      <MmButton :disabled="loading" @click="cancel">{{ messages.deleteConfirm.cancel }}</MmButton>
      <MmButton variant="danger" :data-action="confirmAction" :loading="loading" @click="emit('confirm')">
        {{ messages.deleteConfirm.confirm }}
      </MmButton>
    </template>
  </MmDialog>
</template>

<style src="./delete-confirm-dialog.css"></style>
