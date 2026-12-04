# Brand Template Selection Implementation Plan

> For implementation: execute the backend, UI, and packaging checks in order.

**Goal:** Let Agent and Platform control which website templates can be selected without changing any already configured site.

**Architecture:** Both Laravel hosts read the same environment key in their config and use the shared 6mm-php policy for parsing, API presentation and transactional save checks. They pass the API's `selectable_template_ids` to the shared 6mm-ui brand editor through the existing detail callback. No schema, published snapshot, or default provisioning changes are needed.

**Tech Stack:** PHP 8.2, Laravel, Vue 3, 6mm-ui, Vitest.

1. In `6mm-php/src/TenantBrand`, add one selection policy. Support unset/`all`, `none`, and valid comma-separated IDs; log malformed settings through the host and disallow switching. Compare effective templates so retaining an existing hidden template, including the default represented by null, is allowed.
2. Wire both backend brand detail and save paths, including initial publication, inside the existing transaction and revision flow. Document the key in both backend `.env.example` files. Exercise default, none, allowed and blocked changes, and saves that preserve a hidden template.
3. In `src/components/tenant-brand-config`, hide the tab for an empty list, show only selectable choices plus a read-only marker for a current hidden template, and submit `template_id` only on a selection change. Leave old API responses compatible. Test both layouts, unchanged saves, and the default theme.
4. Build the shared packages and verify both application integrations against the same versions. Do not modify active environment files or deploy.
