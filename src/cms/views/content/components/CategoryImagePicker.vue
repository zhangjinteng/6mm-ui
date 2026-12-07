<template>
    <div class="taxonomy-editor__images" role="radiogroup" aria-label="分类图片">
        <label v-for="image in options" :key="image.media_id">
            <input v-model="selectedId" type="radio" :name="groupName"
                :value="image.media_id" :disabled="disabled" />
            <img :src="image.url" alt="" />
            <span>{{ image.name }}</span>
        </label>
        <span v-if="!options.length" class="empty-hint">暂无可选图片</span>
    </div>
</template>
<script setup lang="ts">
defineProps<{
    options: { media_id: string; url: string; name: string }[]
    groupName: string
    disabled: boolean
}>()
const selectedId = defineModel<string>({ required: true })
</script>
<style scoped>
.taxonomy-editor__images {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 145px), 1fr));
    gap: 12px;
}
.taxonomy-editor__images label {
    display: grid;
    grid-template-columns: auto 48px minmax(0, 1fr);
    align-items: center;
    gap: 6px;
    overflow-wrap: anywhere;
}
.taxonomy-editor__images img {
    width: 48px;
    height: 48px;
    object-fit: contain;
}
.empty-hint {
    margin-top: 8px;
    font-size: 12px;
    color: var(--mm-color-text-muted);
}
</style>
