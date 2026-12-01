# 跟单页面接入

总后台和商户后台使用同一个页面组件。宿主从当前登录上下文获取可见范围，从自己的接口加载数据，并处理路由跳转。安装组件库后在宿主入口引入 `@work-gpt/6mm-ui/style.css`。

```vue
<script setup lang="ts">
import { MmCopyWorkspacePreview, type CopyWorkspaceData } from '@work-gpt/6mm-ui'

defineProps<{
  host: CopyWorkspaceData['host']
  page: string
  reference?: string
  data?: CopyWorkspaceData
}>()
const emit = defineEmits<{ navigate: [page: string, reference?: string] }>()
</script>

<template>
  <MmCopyWorkspacePreview :host="host" :page="page" :reference="reference" :data="data"
    @navigate="(page, ref) => emit('navigate', page, ref)" />
</template>
```

| 参数或事件 | 用法 |
| --- | --- |
| `host` | 总后台为 `platform`，白标为 `white-label`，商户为 `merchant`。 |
| `page`、`reference` | 传入[菜单页面编号](../src/components/copy-workspace/navigation.ts)和可选的关联记录编号。 |
| `data` | 只传当前操作者有权查看的记录、配置和操作回调。切换用户或站点时更新 `scopeKey` 并清除旧数据。未接数据时列表为空。 |
| `navigate(page, reference?)` | 宿主在已授权的菜单中解析目标并跳转。 |

仅嵌入审核列表时使用 `MmCopyApplicationsPreview`，传入同样的 `host`、`data`。

- 真实列表接入 `queryApplications({ page, size, filters, sort })`。页码从 1 开始，返回当前页 `rows` 和筛选后的总记录数 `total`。刷新、翻页、筛选和排序会重新查询。平台归属名称支持文本筛选，关键词匹配申请编号或申请记录的用户 ID。
- 详情接入 `getApplication(id)`，返回当前操作者有权查看的申请和审核记录。两个读取回调使用宿主的登录上下文。服务端校验查询范围和详情权限。
- 本地预览继续支持 `applications` 数组，在浏览器内筛选和分页。只有具备审核权限且已接通审核接口的宿主才提供 `decideApplication`。当前真实列表和详情使用只读接入。

设置保存、资格变更和核查操作由宿主接收，成功后由宿主刷新对应数据。完整字段见[数据接口](../src/components/copy-workspace/data.ts)。

币种配置按玩法调用 `settings.symbolsFor(product)` 取得可见交易对，`coinFields(product, symbol)` 提供该币种的取值范围和可选周期。合约编辑使用 `on`、`maxLeverage`、`maxOrder`、`symbolCap`。最后一项允许传空字符串，表示本级未加限额。实际执行仍受原合约和上级限制。预测使用 `on`、`maxOrder`、`symbolCap`，支持周期的玩法还传入对应的 `period…` 开关。

管理端演示数据由各宿主在测试构建中加载。总后台前端演示页通过 `frontendGroups` 接收分组字段，`settings.demo` 只用于该页的演示操作。交易、划转和正式开户走各自业务接口。
