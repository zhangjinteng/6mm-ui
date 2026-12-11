<template>
    <MmFormItem label="白标站点" :error="error">
        <MmSelect
            :model-value="modelValue"
            :options="options"
            :disabled="disabled"
            :max-tag-count="2"
            :max="200"
            multiple
            filterable
            clearable
            placeholder="不选则新增到平台模板"
            aria-label="白标站点"
            @update:model-value="emit('update:modelValue', Array.isArray($event) ? $event.map(String) : [])"
        />
    </MmFormItem>
</template>

<script setup lang="ts">
import { MmFormItem, MmSelect } from '../../../../index'
import type { CmsCreateTarget } from './useCmsCreateScope'

defineProps<{ modelValue: string[]; options?: CmsCreateTarget[]; disabled?: boolean; error?: string }>()
const emit = defineEmits<{ 'update:modelValue': [string[]] }>()
</script>
