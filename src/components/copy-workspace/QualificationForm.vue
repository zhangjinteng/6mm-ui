<script setup lang="ts">
import { ref, computed } from 'vue'
import { MmAlert, MmButton, MmCheckbox, MmSelect } from '@work-gpt/6mm-ui'
import { useLocale } from '../../composables/use-locale'
import { commandSender } from './management'
import type { TableRow } from '../table'
import type { CopyWorkspaceData } from './data'
const props = defineProps<{
  row: TableRow
  platform: boolean
  save: NonNullable<CopyWorkspaceData['saveManagement']>
}>()
const emit = defineEmits<{ saved: [] }>()
const { locale } = useLocale()
const t = (zh: string, en: string) => (locale.value === 'en-US' ? en : zh)
const { busy, failed, submit } = commandSender()
const reason = ref(''),
  allow = ref(false)
const options = computed(() => {
  const choices: { id: string; title: string }[] = []
  const { platformCancelId: p, merchantCancelId: m } = props.row
  if (
    typeof p !== 'string' ||
    typeof m !== 'string' ||
    typeof props.row.qualificationVersion !== 'string'
  )
    return choices
  if (!(props.platform ? p : m))
    choices.push({ id: '', title: t('取消带单资格', 'Cancel qualification') })
  if (props.platform && p)
    choices.push({
      id: p,
      title: t('恢复平台取消的资格', 'Restore platform cancellation'),
    })
  if (m)
    choices.push({
      id: m,
      title: t('恢复归属方取消的资格', 'Restore owner cancellation'),
    })
  return choices
})
const selected = ref(options.value[0]?.id)
async function confirm() {
  if (busy.value || !reason.value.trim() || !options.value.some(option => option.id === selected.value)) return
  if (
    await submit(props.save, 'copy-leaders', {
      projectId: props.row.id,
      expectedVersion: props.row.qualificationVersion,
      kind: selected.value ? 'RESTORE' : 'CANCEL',
      cancelId: selected.value,
      reason: reason.value.trim(),
      allowReapply: !selected.value && allow.value,
    })
  )
    emit('saved')
}
</script>
<template>
  <form
    v-if="options.length"
    class="qualification-form"
    @submit.prevent="confirm"
  >
    <div>
      {{ t('资格操作', 'Qualification action') }}
      <MmSelect
        :aria-label="t('资格操作', 'Qualification action')"
        :model-value="selected"
        :options="options.map(({ id, title }) => ({ value: id, label: title }))"
        :placeholder="options.find(option => !option.id)?.title"
        :disabled="busy"
        @update:model-value="value => { if (typeof value === 'string') selected = value }"
      />
    </div>
    <p>
      {{
        selected
          ? t(
              '只恢复所选取消记录。带单与原订阅均需另行开启。',
              'Only this cancellation is lifted. Lead and copy trading remain paused.',
            )
          : t(
              '取消后停止新增跟随，存量订单继续结算。',
              'Cancellation stops new copies. Existing orders still settle.',
            )
      }}
    </p>
    <MmCheckbox v-if="!selected" :model-value="allow" :readonly="busy"
      @update:model-value="allow = $event === true">
      {{ t('允许重新申请', 'Allow reapplication') }}
    </MmCheckbox>
    <label
      >{{ t('操作原因', 'Reason')
      }}<textarea
        name="reason"
        v-model="reason"
        :disabled="busy"
        required
        maxlength="500"
      />
    </label>
    <MmAlert v-if="failed" type="error" :closable="false"
      :title="t('操作未确认。请刷新核对或用原内容重试。', 'Action unconfirmed. Refresh or retry without changes.')" />
    <MmButton
      class="qualification-submit"
      native-type="submit"
      variant="primary"
      :loading="busy"
      :disabled="busy || !reason.trim()"
    >
      {{
        selected
          ? t('确认恢复', 'Confirm restoration')
          : t('确认取消资格', 'Confirm cancellation')
      }}
    </MmButton>
  </form>
</template>
<style scoped>
.qualification-form {
  border-top: 1px solid var(--mm-color-line);
  padding: 16px 0;
  display: grid;
  gap: 12px;
}
textarea {
  font: inherit;
  background: var(--mm-color-panel);
  color: inherit;
  border-radius: var(--mm-radius-sm);
  padding: 8px;
  border: 1px solid var(--mm-color-line);
  display: block;
  width: 100%;
  min-height: 78px;
  box-sizing: border-box;
  margin-top: 6px;
}
p {
  margin: 0;
  font-size: var(--mm-font-size-sm);
}
</style>
