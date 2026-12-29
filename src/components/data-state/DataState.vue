<script setup lang="ts">
import { computed } from 'vue'

import { useLocale } from '../../composables/use-locale'
import { MmIcon } from '../icon'

defineOptions({ name: 'MmDataState' })

const props = defineProps<{
  kind: 'empty' | 'filtered' | 'setup' | 'failed' | 'partial' | 'stale'
  title?: string
  description?: string
}>()

const { locale, messages } = useLocale()
const inline = computed(() => props.kind === 'partial' || props.kind === 'stale')
const icon = computed(() => ({
  empty: 'inbox', filtered: 'search-x', setup: 'plug',
  failed: 'triangle-alert', partial: 'triangle-alert', stale: 'triangle-alert'
} as const)[props.kind])
const title = computed(() => props.title || ({
  empty: messages.value.proTable.emptyTitle,
  filtered: messages.value.proTable.filterEmptyTitle,
  setup: locale.value === 'en-US' ? 'Not configured' : '尚未配置',
  failed: messages.value.proTable.errorTitle,
  partial: messages.value.proTable.errorTitle,
  stale: messages.value.proTable.refreshFailed
})[props.kind])
</script>

<template>
  <div
    class="mm-data-state"
    :class="[inline ? 'is-inline' : 'is-centered', 'is-' + kind]"
    :data-mm-data-state="kind"
    :role="kind === 'failed' || inline ? 'alert' : 'status'"
  >
    <span class="mm-data-state__icon" aria-hidden="true"><MmIcon :name="icon" :size="inline ? 16 : 20" /></span>
    <div class="mm-data-state__copy">
      <strong>{{ title }}</strong>
      <p v-if="$slots.default || (description && description !== title)"><slot>{{ description }}</slot></p>
    </div>
    <div v-if="$slots.action" class="mm-data-state__action"><slot name="action" /></div>
  </div>
</template>

<style src="./data-state.css"></style>
