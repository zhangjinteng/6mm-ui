import { defineAsyncComponent } from 'vue'

// Both admin hosts install the same plugin; load the preview only on its route.
export const MmCopyApplicationsPreview = Object.assign(
  defineAsyncComponent(() => import('./ApplicationsPreview.vue')),
  { name: 'MmCopyApplicationsPreview' },
)
