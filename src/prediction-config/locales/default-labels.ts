// Chinese labels for hosts that do not supply a translator.
export const defaultLabels = {
  "cancel": "取消",
  "confirmOriginal": "确认原请求",
  "fields": {
    "client_request_id": "原请求ID",
    "target_payout_rate": "目标返奖率",
    "maximum_odds": "最高赔率",
    "minimum_stake": "单笔最小额",
    "maximum_stake": "单笔最大额"
  },
  "games": {
    "UP_DOWN": "涨跌预测",
    "HIGH_LOW": "自选预测"
  },
  "identityError": "当前操作员身份无法精确确认，已禁止写入",
  "invalidSave": "请检查五行开关、最大额允许范围和操作原因；不能修改只读最大额",
  "loadFailed": "加载失败，请重试",
  "loading": "加载中…",
  "noPermission": "无此页面读取权限",
  "notProvided": "未提供",
  "observationRoom": "观察房间",
  "oddsSettings": "赔率配置",
  "off": "停用",
  "on": "启用",
  "otherPending": "此标签页有其他身份或交易对的待确认请求。请返回原身份和交易对处理",
  "pending": "结果待确认，请保留原请求，不要创建新的提交",
  "readOnly": "只读运营数据",
  "readOnlyConfig": "当前权限只允许查看配置",
  "retry": "重试",
  "roomEnabled": "房间启用",
  "searchSymbol": "搜索币种",
  "selectSymbol": "选择交易对",
  "stakeLimits": "下注限制",
  "storageError": "无法安全保存或读取待确认请求，已禁止新提交。原记录不会被自动清除",
  "symbolDirectory": "币种目录",
  "table": {
    "fixed_odds": "固定赔率"
  },
  "unavailableConfig": "配置不可用",
  "unconfigured": "未配置",
  "unsaved": "未保存"
} as const
