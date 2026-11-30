import { createApp } from "vue";

import MmUI from "../src";
import App from "./App.vue";
import CopyApplicationsPreview from "./CopyApplicationsPreview.vue";
import ComponentInfoPage from "./ComponentInfoPage.vue";
import FuturesTradeReportPreviewPage from "./FuturesTradeReportPreviewPage.vue";
import HandlingFeeConfigPreview from "./HandlingFeeConfigPreview.vue";
import ProTablePreviewPage from "./ProTablePreviewPage.vue";
import SidebarNavPreviewPage from "./SidebarNavPreviewPage.vue";
import RichTextEditorPreview from "./RichTextEditorPreview.vue";
import CmsViewportPreview from "./CmsViewportPreview.vue";
import HedgingSubjectEmptyPreview from "./HedgingSubjectEmptyPreview.vue";
import TenantChannelsPreview from "./TenantChannelsPreview.vue";
import TenantBrandPreview from "./TenantBrandPreview.vue";
import TenantFeaturesPreview from "./TenantFeaturesPreview.vue";
import TenantSeoPreview from "./TenantSeoPreview.vue";
import TenantCompliancePreview from "./TenantCompliancePreview.vue";

const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
const RootView =
  ["/copy-preview/platform", "/copy-preview/merchant", "/copy-preview/white-label"].includes(normalizedPath) ? CopyApplicationsPreview :
  normalizedPath === "/tenant-compliance" ? TenantCompliancePreview :
  normalizedPath === "/tenant-seo" ? TenantSeoPreview :
  normalizedPath === "/tenant-features" ? TenantFeaturesPreview :
  normalizedPath === "/tenant-brand" ? TenantBrandPreview :
  normalizedPath === "/tenant-channels" ? TenantChannelsPreview :
  normalizedPath === "/hedging-subject-empty" ? HedgingSubjectEmptyPreview :
  normalizedPath === "/cms-viewport" ? CmsViewportPreview :
  normalizedPath === "/rich-text-editor"
    ? RichTextEditorPreview
    : normalizedPath === "/component-info"
    ? ComponentInfoPage
    : normalizedPath === "/handling-fee-config"
      ? HandlingFeeConfigPreview
      : normalizedPath === "/pro-table"
        ? ProTablePreviewPage
        : normalizedPath === "/futures-trade-report"
          ? FuturesTradeReportPreviewPage
          : normalizedPath === "/sidebar-nav"
            ? SidebarNavPreviewPage
            : App;

createApp(RootView).use(MmUI).mount("#app");
