<template>
    <div class="news-categories">
        <MmProTable
            v-bind="proTableBindings"
            :auto-refreshable="false"
            :columns="columns"
            row-key="id"
            fill-height
            columns-configurable
            show-cell-title
            :aria-label="`${noun}管理`"
            :data="visibleRows"
        >
            <template #cell-cms_source_type="{ row }"><SourceTypeTag :source-type="row.cms_source_type ?? null" /></template>
            <template #toolbar-actions>
                <MmButton v-if="can('add')" variant="primary" size="sm" @click="open()"
                    ><template #icon><MmIcon name="plus" :size="14" /></template>新增{{
                        noun
                    }}</MmButton
                >
                <MmButton size="sm" :disabled="!groups.children.size" @click="toggleAll">
                    <template #icon><MmIcon :name="allExpanded ? 'chevron-up' : 'chevron-down'" :size="14" /></template>
                    {{ allExpanded ? '全部收起' : '全部展开' }}
                </MmButton>
            </template>
            <template #cell-name="{ row }">
                <CategoryTreeName :name="row.name" :child="row.parent_id != null" :branch="groups.children.has(row.id)"
                    :expanded="expanded.has(row.id)" @toggle="toggle(row.id)" />
            </template>
            <template #cell-is_enabled="{ row }"
                ><MmTag size="sm" effect="soft" :type="row.is_enabled ? 'success' : 'danger'">{{
                    row.is_enabled ? '已启用' : '已停用'
                }}</MmTag></template
            >
            <template #cell-actions="{ row }"
                ><MmButton
                    size="sm"
                    icon-only
                    :title="can('edit') ? `编辑${noun}` : `${noun}详情`"
                    :aria-label="`编辑${noun}`"
                    @click="open(row.id)"
                    ><MmIcon
                        :name="can('edit') ? 'square-pen' : 'panel-right-open'"
                        :size="15" /></MmButton
            ></template>
        </MmProTable>
        <MmDialog
            v-model="visible"
            :title="`${form.id ? '编辑' : '新增'}新闻${noun}`"
            width="680px"
            subtitle="新闻分类用于前端导航与内容归档，最多支持两级"
            :close-on-click-modal="false"
            :before-close="beforeClose"
        >
            <div class="taxonomy-editor" :aria-busy="loading">
                <div v-if="loading" class="taxonomy-editor__loading" role="status">
                    <MmIcon name="loader-circle" class="news-spin" :size="24" /><span
                        >正在读取{{ noun }}...</span
                    >
                </div>
                <MmAlert v-if="error" type="error" :closable="false" :description="error" />
                <MmForm
                    v-if="!loading && !loadFailed"
                    :model="form"
                    label-position="top"
                    @submit.prevent="save"
                >
                    <CmsCreateTargetField
                        v-if="!form.id && createScope.enabled"
                        v-model="form.target_space_ids"
                        :options="editorMetadata?.cms_create_targets"
                        :disabled="busy || readonly"
                        :error="createFailure"
                        @update:model-value="createScope.update"
                    />
                    <MmFormItem v-if="form.id" label="分类ID"
                        ><MmInput :model-value="form.code" disabled
                    /></MmFormItem>
                    <MmFormItem :label="`${noun}名称`" required
                        ><MmInput
                            v-model="form.name"
                            :maxlength="120"
                            :disabled="readonly || busy"
                            :aria-label="`${noun}名称`"
                    /></MmFormItem>
                    <MmFormItem label="父分类">
                        <div class="taxonomy-editor__field">
                            <MmSelect
                                v-model="form.parent_id"
                                :options="parentOptions"
                                :disabled="readonly || busy"
                                aria-label="父分类"
                            />
                            <p class="news-hint">
                                选择“无”创建一级分类；一级分类数量包含其子分类新闻。
                            </p>
                        </div>
                    </MmFormItem>
                    <div class="taxonomy-editor__row">
                        <MmFormItem label="前端排序" required
                            ><MmInputNumber
                                v-model="form.sort_order"
                                :min="0"
                                :max="2147483647"
                                :precision="0"
                                :disabled="readonly || busy"
                                aria-label="前端排序"
                        /></MmFormItem>
                        <MmFormItem label="启用状态"
                            ><EnabledToggle
                                v-model="form.is_enabled"
                                :disabled="readonly || busy"
                                label="已启用"
                                aria-label="启用状态"
                        /></MmFormItem>
                    </div>
                </MmForm>
            </div>
            <template #footer
                ><MmButton
                    v-if="form.id && can('delete')"
                    variant="danger"
                    :disabled="loading || loadFailed || busy"
                    @click="confirmDelete"
                    ><template #icon><MmIcon name="trash-2" :size="14" /></template
                    >删除分类</MmButton
                ><MmButton :disabled="busy" @click="close">取消</MmButton
                ><MmButton
                    v-if="!readonly"
                    variant="primary"
                    :loading="saving"
                    :disabled="loading || loadFailed || deleting || createPending || !!createFailure"
                    @click="save"
                    >保存{{ noun }}</MmButton
                ></template
            >
        </MmDialog>
        <MmDialog
            v-model="deleteVisible"
            title="删除新闻分类"
            width="420px"
            :close-on-click-modal="false"
            :before-close="() => !deleting"
        >
            <p>确认删除分类“{{ form.name }}”？有关联新闻或子分类的分类无法删除。</p>
            <MmAlert v-if="deleteError" type="error" :closable="false" :description="deleteError" />
            <template #footer>
                <MmButton :disabled="deleting" @click="deleteVisible = false">取消</MmButton>
                <MmButton variant="danger" :loading="deleting" @click="removeCategory"
                    >确认删除</MmButton
                >
            </template>
        </MmDialog>
        <MmDialog v-model="discard" title="放弃未保存的修改？" width="360px"
            ><template #footer
                ><MmButton @click="discard = false">继续编辑</MmButton
                ><MmButton variant="primary" @click="discardChanges">放弃修改</MmButton></template
            ></MmDialog
        >
    </div>
</template>
<script setup lang="ts">
import { useCmsRuntime } from "../../../../runtime"
import CmsCreateTargetField from '../../components/CmsCreateTargetField.vue'
import { useCmsCreateScope } from '../../components/useCmsCreateScope'
const { newsError, deleteNews, getNewsMetadata, getNewsList, getNewsDetail, saveNews } = useNewsApi()
const { hasPermission, mode } = useCmsRuntime()
const { formatDateTime: formatDateTimeInClientTimezone } = useCmsRuntime()

import CategoryTreeName from '../../components/CategoryTreeName.vue'
import { loadCategoryPage, useCategoryTree } from '../../categoryTree'
import { createCmsSourceColumns, useCmsSourceFields } from "../../cmsSources"
import SourceTypeTag from "../../../../components/source-type-tag/index.vue"
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import {
    MmProTable,
    MmButton,
    MmIcon,
    MmDialog,
    MmForm,
    MmFormItem,
    MmInput,
    MmSelect,
    MmInputNumber,
    MmAlert,
    MmTag,
    message,
    useMmProTable,
    type ProTableColumn,
    type QueryBarField
} from "../../../../../index"
import { useNewsApi, type NewsMetadata, type NewsRow } from "../../../../api/content/news"
import EnabledToggle from '../EnabledToggle.vue'


const noun = '分类'
const can = (action: string) => hasPermission([`cms_news_category:${action}`])
const metadata = ref<NewsMetadata>()
const editorMetadata = ref<NewsMetadata>()
const cmsSources = useCmsSourceFields(getNewsMetadata, value => { metadata.value = value })
const columns: ProTableColumn<NewsRow>[] = [
    { key: 'name', dataIndex: 'name', title: '分类名称', width: 210, hideable: false },
    ...createCmsSourceColumns(),
    { key: 'code', dataIndex: 'code', title: '分类ID', width: 220 },
    {
        key: 'parent_id',
        dataIndex: 'parent_id',
        title: '父分类',
        width: 180,
        formatter: (v) => metadata.value?.categories.find((c) => c.id === v)?.name || '一级分类'
    },
    { key: 'news_count', dataIndex: 'news_count', title: '新闻数量', width: 100 },
    { key: 'sort_order', dataIndex: 'sort_order', title: '排序', width: 80 },
    { key: 'is_enabled', title: '状态', width: 100 },
    { key: 'updated_by_name', dataIndex: 'updated_by_name', title: '最后编辑人', width: 150 },
    {
        key: 'updated_at',
        dataIndex: 'updated_at',
        title: '更新时间',
        width: 180,
        formatter: formatDateTimeInClientTimezone
    },
    { key: 'actions', title: '操作', width: 64, align: 'center', fixed: 'right', hideable: false }
]
const queryFields: QueryBarField[] = [
    ...cmsSources.fields,
    {
        key: 'code',
        label: '分类ID',
        type: 'keyword',
        width: 200,
        placeholder: '分类ID',
        defaultValue: ''
    },
    {
        key: 'keyword',
        label: '分类名称',
        type: 'keyword',
        width: 200,
        placeholder: '分类名称',
        defaultValue: ''
    },
    {
        key: 'is_enabled',
        label: '状态',
        type: 'segmented',
        width: 200,
        defaultValue: '',
        options: [
            { label: '全部', value: '' },
            { label: '已启用', value: '1' },
            { label: '已停用', value: '0' }
        ]
    }
]
let submittedStatus = ''
const { proTableBindings, rows, reload, currentPage, filters, query } = cmsSources.bindTable(useMmProTable<NewsRow>({
    initialAutoRefreshSeconds: 0,
    initialPageSize: 20,
    queryFields,
    request: async ({ filters, page, pageSize, signal, reason }) => {
        submittedStatus = String(filters.is_enabled ?? '')
        const params = Object.fromEntries(
            Object.entries(filters).filter(([, v]) => v !== '' && v != null)
        )
        const result = await loadCategoryPage(() => getNewsList<NewsRow>(
            'categories', { ...params, category_paging: 'roots', page_no: page, page_size: pageSize }, signal
        ), signal)
        const lastPage = Math.max(1, Math.ceil(result.total / pageSize))
        if (page > lastPage) currentPage.value = lastPage
        if (!signal.aborted && ['initial', 'query', 'reset', 'state-change'].includes(reason)) {
            expanded.value = Object.keys(params).length
                ? new Set(result.rows.filter(r => r.parent_id != null).map(r => String(r.parent_id)))
                : new Set()
        }
        return result
    }
}))
if (mode === 'white_label') {
    watch(() => filters.value.is_enabled, status => {
        // Reset and drawer confirmation submit their own request in the same tick.
        if (String(status ?? '') !== submittedStatus) query()
    })
}
const { visibleRows, expanded, groups, allExpanded, toggle, toggleAll } = useCategoryTree(rows)

const initial = () => ({
    target_space_ids: [] as string[],
    id: '',
    row_version: '',
    name: '',
    code: '',
    parent_id: '',
    sort_order: 10 as number | null,
    is_enabled: true
})
const form = reactive(initial())
const createScope = useCmsCreateScope(getNewsMetadata, data => {
    editorMetadata.value = data
    if (!data.categories.some(category => category.id === form.parent_id && !category.parent_id)) form.parent_id = ''
})
const { pending: createPending, failure: createFailure } = createScope
const visible = ref(false),
    loading = ref(false),
    saving = ref(false),
    deleting = ref(false),
    deleteVisible = ref(false),
    deleteError = ref(''),
    loadFailed = ref(false),
    error = ref(''),
    discard = ref(false)
const readonly = computed(() => !can(form.id ? 'edit' : 'add'))
const busy = computed(() => saving.value || deleting.value)
let original = '',
    controller: AbortController | undefined
async function open(id?: string) {
    createScope.reset()
    controller?.abort()
    controller = new AbortController()
    const current = controller
    Object.assign(form, initial(), { id: id || '' })
    error.value = ''
    deleteVisible.value = false
    deleteError.value = ''
    loadFailed.value = false
    visible.value = true
    loading.value = true
    original = JSON.stringify(form)
    try {
        editorMetadata.value = await getNewsMetadata(current.signal, createScope.scope(!id))
        if (!id || current.signal.aborted) return
        const data = await getNewsDetail('categories', id, current.signal)
        editorMetadata.value = await getNewsMetadata(current.signal, { space_id: String(data.space_id) })
        if (current.signal.aborted) return
        Object.assign(form, {
            id: data.id,
            row_version: data.row_version,
            name: data.name,
            code: data.code,
            parent_id: data.parent_id || '',
            sort_order: data.sort_order,
            is_enabled: data.is_enabled
        })
        original = JSON.stringify(form)
    } catch (e) {
        if (!current.signal.aborted) {
            loadFailed.value = true
            error.value = newsError(e)
        }
    } finally {
        if (!current.signal.aborted) loading.value = false
    }
}
function beforeClose() {
    if (busy.value) return false
    if (!loading.value && !loadFailed.value && JSON.stringify(form) !== original) {
        discard.value = true
        return false
    }
    controller?.abort()
    return true
}
function close() {
    if (busy.value) return
    controller?.abort()
    visible.value = false
}
function discardChanges() {
    discard.value = false
    visible.value = false
}
async function save() {
    if (readonly.value || busy.value || loading.value || loadFailed.value || createPending.value || createFailure.value) return
    if (!form.name.trim() || form.sort_order === null) {
        error.value = '请填写分类名称和排序'
        return
    }
    saving.value = true
    error.value = ''
    try {
        await saveNews('categories', {
            target_space_ids: !form.id && createScope.enabled ? form.target_space_ids : undefined,
            name: form.name,
            parent_id: form.parent_id || null,
            sort_order: form.sort_order,
            is_enabled: form.is_enabled,
            id: form.id || undefined,
            row_version: form.id ? form.row_version : undefined
        })
        visible.value = false
        message.success('保存成功')
        await Promise.all([reload(), loadMetadata()])
    } catch (e) {
        error.value = newsError(e)
    } finally {
        saving.value = false
    }
}
function confirmDelete() {
    if (!form.id || !can('delete') || busy.value || loading.value || loadFailed.value) return
    deleteError.value = ''
    deleteVisible.value = true
}
async function removeCategory() {
    if (
        !deleteVisible.value ||
        !form.id ||
        !can('delete') ||
        busy.value ||
        loading.value ||
        loadFailed.value
    )
        return
    deleting.value = true
    deleteError.value = ''
    try {
        await deleteNews('categories', form.id, form.row_version)
        deleteVisible.value = false
        visible.value = false
        message.success('分类已删除')
        await Promise.all([reload(), loadMetadata()])
    } catch (e) {
        deleteError.value = newsError(e)
    } finally {
        deleting.value = false
    }
}
const parentOptions = computed(() => [
    { label: '无（一级分类）', value: '' },
    ...(editorMetadata.value?.categories || [])
        .filter((c) => !c.parent_id && c.id !== form.id)
        .map((c) => ({
            label: c.name + (c.is_enabled ? '' : '（已停用）'),
            value: c.id
        }))
])
const loadMetadata = cmsSources.loadMetadata
onBeforeUnmount(() => {
    controller?.abort()
})
</script>
<style scoped>
@media (max-width: 640px) {
    :deep(.mm-pro-table__pagination) {
        flex-wrap: wrap;
        justify-content: flex-end;
    }
    :deep(.mm-pro-table__pagination-summary) {
        width: 100%;
    }
}
.news-categories {
    height: calc(100vh - var(--navbar-height, 54px) - 24px);
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
}
.news-hint {
    margin: 8px 0 0;
    font-size: 12px;
    color: var(--mm-color-text-muted);
}
.taxonomy-editor {
    min-height: 300px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}
.taxonomy-editor__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}
.taxonomy-editor__field {
    width: 100%;
    min-width: 0;
}
.taxonomy-editor__loading {
    min-height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: var(--mm-color-text-muted);
}
.news-spin {
    animation: news-spin 1s linear infinite;
}
@keyframes news-spin {
    to {
        transform: rotate(360deg);
    }
}
@media (prefers-reduced-motion: reduce) {
    .news-spin {
        animation: none;
    }
}
</style>
