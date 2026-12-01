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

仅嵌入审核列表时使用 `MmCopyApplicationsPreview`，传入同样的 `host`、`data`。宿主提供 `applications` 即可查看记录，实现 `decideApplication` 后可以提交审核。设置保存、资格变更和核查操作也由宿主接收，成功后由宿主刷新对应数据。服务端负责权限和归属校验。完整字段见[数据接口](../src/components/copy-workspace/data.ts)。

币种配置按玩法调用 `settings.symbolsFor(product)` 取得可见交易对，`coinFields(product, symbol)` 提供该币种的取值范围和可选周期。合约编辑使用 `on`、`maxLeverage`、`maxOrder`、`symbolCap`。最后一项允许传空字符串，表示本级未加限额。实际执行仍受原合约和上级限制。预测使用 `on`、`maxOrder`、`symbolCap`，支持周期的玩法还传入对应的 `period…` 开关。

管理端演示数据由各宿主在测试构建中加载。总后台前端演示页通过 `frontendGroups` 接收分组字段，`settings.demo` 只用于该页的演示操作。交易、划转和正式开户走各自业务接口。
