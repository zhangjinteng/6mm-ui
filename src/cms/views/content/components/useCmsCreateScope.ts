import { onBeforeUnmount, ref } from 'vue'
import { useCmsRuntime } from '../../../runtime'

export type CmsCreateTarget = { value: string; label: string }
export type CmsMetadataScope = {
    space_id?: string
    cms_source_type?: string
    cms_tenant_id?: string
    for_create?: 1
    target_space_ids?: string[]
}

export function useCmsCreateScope<T>(
    load: (signal?: AbortSignal, scope?: CmsMetadataScope) => Promise<T>,
    apply: (metadata: T) => void
) {
    const enabled = useCmsRuntime().mode === 'platform'
    const pending = ref(false)
    const failure = ref('')
    let current: AbortController | undefined

    function reset() {
        current?.abort()
        pending.value = false
        failure.value = ''
    }

    function scope(creating: boolean, ids?: string[]): CmsMetadataScope {
        return { cms_source_type: 'platform', for_create: enabled && creating ? 1 : undefined, target_space_ids: ids }
    }

    async function update(ids: string[]) {
        reset()
        const request = new AbortController()
        current = request
        pending.value = true
        try {
            const result = await load(request.signal, scope(true, ids))
            if (!request.signal.aborted) apply(result)
        } catch {
            if (!request.signal.aborted) failure.value = '未能加载所选白标的分类，请重新选择'
        } finally {
            if (!request.signal.aborted) pending.value = false
        }
    }

    onBeforeUnmount(reset)
    return { enabled, pending, failure, scope, update, reset }
}
