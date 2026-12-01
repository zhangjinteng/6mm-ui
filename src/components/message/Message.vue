<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'

import { useLocale } from '../../composables/use-locale'
import { MmIcon } from '../icon'
import type { MessageProps } from './types'

defineOptions({ name: 'MmMessage' })

const props = withDefaults(defineProps<MessageProps>(), {
  closable: undefined,
  duration: 3000,
  showIcon: true,
  type: 'info',
})
const emit = defineEmits<{ close: [] }>()
const { messages } = useLocale()
let timer: ReturnType<typeof setTimeout> | undefined
let closed = false
const urgent = computed(() => props.type === 'error' || props.type === 'warning')
const showClose = computed(() => props.closable ?? (props.duration === 0))

function stopTimer(): void {
  if (timer) clearTimeout(timer)
  timer = undefined
}

function close(): void {
  if (closed) return
  closed = true
  stopTimer()
  emit('close')
}

function startTimer(): void {
  stopTimer()
  if (!closed && props.duration > 0) timer = setTimeout(close, props.duration)
}

onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<template>
  <div
    class="mm-message"
    :class="`mm-message--${type}`"
    data-mm-component="message"
    :role="urgent ? 'alert' : 'status'"
    :aria-live="urgent ? 'assertive' : 'polite'"
    @mouseenter="stopTimer"
    @mouseleave="startTimer"
  >
    <svg v-if="showIcon" class="mm-message__icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <g fill="none" stroke="var(--mm-message-bg)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path v-if="type === 'success'" d="m4.6 8 2.2 2.2 4.6-4.6" />
        <path v-else-if="type === 'error'" d="m5.7 5.7 4.6 4.6m0-4.6-4.6 4.6" />
        <path v-else-if="type === 'warning'" d="M8 4.8v3.8m0 2.5v.1" />
        <path v-else d="M8 4.8v.1m0 2.5v3.8" />
      </g>
    </svg>
    <div class="mm-message__content"><slot>{{ message }}</slot></div>
    <button v-if="showClose" class="mm-message__close" type="button" :aria-label="messages.message.close" @click="close">
      <MmIcon name="close" :size="16" />
    </button>
  </div>
</template>

<style src="./message.css"></style>
