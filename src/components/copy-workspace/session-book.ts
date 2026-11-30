import { computed, inject, provide, reactive, type ComputedRef, type InjectionKey } from 'vue'
import type { Host } from '../copy-applications/preview'
import { createOperations, type OperationBook } from './operations-data'

const key:InjectionKey<ComputedRef<OperationBook>> = Symbol('copy-preview-book')

function scopedBook(getHost:()=>Host) {
  return computed(()=>reactive(createOperations(getHost())))
}

export function provideBook(getHost:()=>Host) {
  const book = scopedBook(getHost)
  provide(key,book)
  return book
}

export function useBook(getHost:()=>Host) {
  return inject(key,()=>scopedBook(getHost),true)
}
