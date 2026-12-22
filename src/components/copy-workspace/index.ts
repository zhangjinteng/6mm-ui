import { defineAsyncComponent } from 'vue'
export const MmCopyWorkspacePreview = Object.assign(
  defineAsyncComponent(() => import('./WorkspacePreview.vue').then(module => module.default)),
  { name:'MmCopyWorkspacePreview', supportsRecords: true, supportsManagement: true, supportsProducts: true },
)
export type { CopyWorkspaceData, CopySettingsData } from './data'
