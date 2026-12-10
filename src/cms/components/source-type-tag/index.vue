<template>
    <mm-tag effect="soft" round size="sm" :type="tagType">{{ label }}</mm-tag>
</template>

<script setup lang="ts">
import { MmTag, type TagType } from "../../../index"
import { computed } from 'vue'

type SourceType = 'merchant' | 'white_label' | 'platform'

const props = withDefaults(defineProps<{ sourceType?: SourceType | null; platformLabel?: string }>(), {
    sourceType: 'merchant',
    platformLabel: '模板'
})

const labels = { merchant: '商户', white_label: '白标' }
const types: Record<SourceType, TagType> = { merchant: 'primary', white_label: 'info', platform: 'success' }
const label = computed(() => {
    if (props.sourceType === 'platform') return props.platformLabel
    return props.sourceType ? labels[props.sourceType] : '-'
})
const tagType = computed<TagType>(() => props.sourceType ? types[props.sourceType] : 'default')
</script>
