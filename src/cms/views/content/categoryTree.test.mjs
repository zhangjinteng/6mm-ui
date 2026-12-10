import assert from 'node:assert/strict'
import test from 'node:test'
import { shallowRef } from 'vue'
import { loadCategoryPage, useCategoryTree } from './categoryTree.ts'

test('a root page loads once, children expand without changing the root total', async () => {
    const root = { id: 'root', parent_id: null }
    const other = { id: 'other', parent_id: null }
    const child = { id: 'child', parent_id: 'root' }
    const source = [child, other, ...Array.from({ length: 98 }, (_, i) => ({ id: String(i), parent_id: 'other' })), root]
    let calls = 0
    const { rows, total } = await loadCategoryPage(async () => {
        calls++
        return { lists: source, count: 25 }
    }, new AbortController().signal)
    assert.equal(calls, 1)
    assert.equal(total, 25)
    const data = shallowRef(rows)
    const tree = useCategoryTree(data)
    assert.deepEqual(tree.visibleRows.value, [other, root])
    tree.toggle(root.id)
    assert.deepEqual(tree.visibleRows.value, [other, root, child])
    tree.toggleAll()
    assert.equal(tree.visibleRows.value.length, 101)
    tree.toggleAll()
    assert.deepEqual(tree.visibleRows.value, [other, root])
    data.value = [child]
    assert.deepEqual(tree.visibleRows.value, [child])
})

test('aborted page loads cannot overwrite the current tree', async () => {
    const controller = new AbortController()
    await assert.rejects(loadCategoryPage(async () => {
        controller.abort()
        return { lists: [], count: 0 }
    }, controller.signal), { name: 'AbortError' })
})
