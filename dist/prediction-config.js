import { _ as e, n as t, t as n, u as r } from "./_plugin-vue_export-helper-sov_keps.js";
import { Fragment as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, inject as m, mergeModels as h, mergeProps as g, nextTick as _, normalizeClass as ee, normalizeStyle as te, onBeforeUnmount as ne, onMounted as re, openBlock as v, provide as y, ref as b, renderList as ie, renderSlot as x, resolveDynamicComponent as S, shallowRef as ae, toDisplayString as C, toRaw as w, unref as T, useModel as E, watch as oe, withCtx as D, withKeys as O, withModifiers as k } from "vue";
import "element-plus/es/components/alert/style/css";
import "element-plus/es/components/button/style/css";
import "element-plus/es/components/card/style/css";
import "element-plus/es/components/dialog/style/css";
import "element-plus/es/components/drawer/style/css";
import "element-plus/es/components/empty/style/css";
import "element-plus/es/components/form/style/css";
import "element-plus/es/components/form-item/style/css";
import "element-plus/es/components/icon/style/css";
import "element-plus/es/components/input/style/css";
import "element-plus/es/components/message/style/css";
import "element-plus/es/components/message-box/style/css";
import "element-plus/es/components/option/style/css";
import "element-plus/es/components/popover/style/css";
import "element-plus/es/components/select/style/css";
import "element-plus/es/components/switch/style/css";
import "element-plus/es/components/tag/style/css";
import { ElAlert as A, ElButton as j, ElCard as M, ElConfigProvider as N, ElDialog as P, ElDrawer as F, ElEmpty as se, ElForm as I, ElFormItem as L, ElIcon as R, ElInput as z, ElMessage as ce, ElMessageBox as le, ElOption as ue, ElPopover as B, ElSelect as de, ElSwitch as fe, ElTag as V, useFormDisabled as H } from "element-plus";
import { QuestionFilled as U } from "@element-plus/icons-vue";
import W from "element-plus/es/locale/lang/en";
import pe from "element-plus/es/locale/lang/zh-cn";
//#region src/prediction-config/locales/prediction-config-grid.ts
var me = {
	"zh-CN": {
		storageCorrupt: "本机保存的待确认操作记录已损坏或不可用，请停止操作并联系管理员核验",
		foreignPending: "检测到其他账号尚未确认的预测网格配置操作，当前账号不可覆盖，请切回原账号查询回执",
		pendingTitle: "原配置操作结果待确认",
		queryReceipt: "查询原操作回执",
		recoverOriginal: "恢复原请求",
		tradingPairs: "交易对配置",
		selectSite: "选择站点",
		searchPairs: "搜索交易对",
		unconfigured: "未配置",
		unsaved: "未保存",
		noProducts: "当前站点没有已授权的预测网格产品",
		noSites: "当前账号暂无授权站点",
		selectPair: "请选择交易对查看配置",
		guideButton: "玩法说明",
		saveButton: "保存配置",
		inherited: "当前继承所属站点配置",
		merchant: "当前使用商户配置",
		platformDisabled: "平台已关闭此币种，商户不能开启",
		pricePrecision: "价格精度",
		platformReadOnly: "由总后台统一设置，此处只读",
		decimalsUnset: "未设置（沿用原规则）",
		odds: "赔率配置",
		oddsHint: "格子赔率按目标返奖率与命中概率动态计算",
		targetRtp: "目标返奖率",
		rtpExample: "例如 97%：命中概率为 20% 时，计算赔率为 4.85x",
		minOdds: "最低赔率",
		maxOdds: "最高赔率",
		limits: "下注限制",
		minStake: "最小下注金额",
		maxStake: "最大下注金额",
		readOnly: "当前账号只有预测网格配置查看权限",
		readDenied: "当前账号没有预测网格配置查询权限",
		operatorUnknown: "无法确认当前操作人身份",
		requestFailed: "预测网格配置请求失败",
		notProvided: "未提供",
		directoryUnavailable: "通用币种目录暂不可用，当前仅显示已授权的网格配置。",
		saved: "保存成功",
		confirmTitle: "确认预测网格配置",
		confirmSave: "确认保存",
		saveCancelled: "确认期间账号、目标或编辑状态已变化，本次保存已取消",
		recoveryTitle: "恢复原配置请求",
		confirmRecovery: "确认恢复",
		recoveryCancelled: "确认期间账号、权限或原请求已变化，本次恢复已取消，请重新查询原操作回执",
		savedRefreshFailed: "配置已保存；最新配置刷新失败，请手动刷新",
		localRecordChanged: "旧请求已明确拒绝，但本机待确认记录已变化，请重新核对当前记录",
		refreshFailed: "最新配置刷新失败，请手动刷新",
		useLatest: "请以当前配置为准",
		receiptMissing: "未找到原操作回执，可使用原编号和原参数恢复请求",
		requestUnconfirmed: "原操作结果仍待确认，请使用原请求查询回执",
		leavePrompt: "当前有未保存修改或待确认操作，离开不会删除原记录。仍要离开吗？",
		leaveTitle: "离开预测网格配置",
		refreshPrompt: "刷新会丢弃当前未保存修改，仍要刷新吗？",
		refreshTitle: "刷新预测网格配置",
		refreshCancelled: "确认期间编辑状态已变化，本次刷新已取消",
		minStakeHelp: "用户创建一笔预测订单时允许输入的最低下注金额。",
		maxStakeHelp: "用户创建一笔预测订单时允许输入的最高下注金额。",
		pairCount: "{count} 条",
		heading: "{symbol} · 预测网格",
		updated: "更新时间 {time}",
		currentSite: "当前站点：{site}",
		sourceLimits: "{source}；已有商户配置保持不变。平台返奖率上限 {rate}，单笔范围 {minimum} ~ {maximum} USDT。",
		decimals: "价格小数位：{value}",
		decimalPlaces: "{count} 位",
		ordersPerCell: "{symbol} 每个格子生成一笔独立订单",
		enablePair: "{symbol} 开放配置",
		confirmChanges: "确认保存 {site} / {symbol} 的 {count} 项修改？",
		recoverPrompt: "确认恢复 {site} / {symbol} 的原请求 {id}？将沿用原编号和原参数；已提交则返回原回执，尚未提交则保存原配置，不使用当前页面的新修改。",
		targetHidden: "原目标当前不可见（{site} / {symbol}），请核对权限和配置",
		superseded: "旧请求未生效，配置版本已变化；已清除旧待确认记录。{details}",
		recoveryPending: "恢复尚未确认，原请求已保留，请重新查询原操作回执 · {error}",
		saveRejected: "保存已明确拒绝，可修正后重新提交 · {error}",
		pendingError: "原操作结果仍待确认 · {error}",
		errors: {
			INVALID_LAYOUT: "网格区间超出允许范围，请检查价格区间和每列时长后重试",
			LAYOUT_PRICE_UNAVAILABLE: "当前标记价暂不可用，请稍后刷新重试",
			INVALID_LAYOUT_DURATION: "横向格子区间必须为 1 至 25 的整数秒数",
			INVALID_LAYOUT_HORIZON: "横向格子区间过大，当前列数加起始等待时间后超出允许的报价时长",
			INVALID_LAYOUT_WIDTH: "纵向格子区间必须大于 0",
			INVALID_DECIMAL: "请输入有效的十进制数，纵向格子区间最多支持 18 位有效小数",
			INVALID_RTP: "目标返奖率必须大于 0 且小于 100%",
			INVALID_GRID_LAYOUT: "网格区间返回格式不正确，请刷新后重试",
			FIELD_FORBIDDEN: "当前账号无权修改所选配置，请刷新后重试",
			CONFIG_IDENTITY_REQUIRED: "配置接口版本需要更新，请联系管理员完成本次升级",
			PLATFORM_LIMIT: "商户配置不能超出平台的开关、返奖率和金额范围",
			EMPTY_CHANGES: "配置没有实际变化，无需保存",
			INVALID_SYMBOL_DIRECTORY: "币种目录返回格式不正确",
			CONFIG_PARAMETERS_UNAVAILABLE: "网格配置参数不可用，请核对平台配置",
			INVALID_GRID_CONFIGURATION: "网格配置返回格式不正确",
			INVALID_GRID_TARGET: "返回的网格配置与目标不匹配",
			INVALID_LAYOUT_PRECISION: "价格精度超出允许范围",
			SITE_UNAVAILABLE: "当前站点不可用",
			INVALID_RECEIPT: "操作回执无效",
			VERSION_CONFLICT: "配置版本已变化，请刷新后重试",
			IDENTITY_UNCONFIRMED: "无法确认当前操作人身份",
			INVALID_REASON: "配置修改原因无效",
			INVALID_REQUEST_ID: "请求编号无效",
			SECURE_RANDOM_UNAVAILABLE: "无法安全生成请求编号",
			RECEIPT_UNCONFIRMED: "原操作回执尚未确认",
			OUTCOME_UNKNOWN: "操作结果待确认"
		},
		guide: {
			close: "我知道了",
			summary: "核心规则：有效时间内，连续有效价格进入或穿过对应价格范围一次，即为命中。",
			dataGapsDetail: "有效时间内价格数据中断或无法确认是否碰到时，订单进入异常处理或退款。",
			dataGaps: "异常不判输：",
			lockOrderDetail: "用户下单后，该格子的价格范围、有效时间和赔率不再跟着新网格变化。",
			lockOrder: "下单后锁定：",
			markPriceDetail: "展示、概率计算和结算都使用平台合约标记价。",
			markPrice: "统一价格：",
			consistencyIntro: "规则保持一致，才能避免前端显示命中、后端却判定未命中。",
			consistencyTitle: "前后端需要统一的三件事",
			oddsBounds: "原型示例使用最低赔率 1.02x、最高赔率 20x，超出最高值的格子不可下注，不强制压低赔率。实际可下注状态以当前格子报价为准，本页示例不改变交易服务规则。",
			roundingExample: "页面若简写为 4.9x，仅是显示精度；不能据此把订单锁定的返还改成 490 USDT。",
			payoutExample: "目标返奖率为 97%，命中概率为 20%：97% ÷ 20%＝4.85。若订单锁定为 4.85x，下注 100 USDT，命中总返还为 485 USDT。",
			oddsFormula: "赔率＝目标返奖率 ÷ 命中概率",
			oddsIntro: "概率越高，赔率越低；概率越低，赔率越高。",
			oddsTitle: "概率怎么变成赔率？",
			probabilityNote: "命中概率就是“从当前价格出发，按照最近的波动速度运行，在格子指定的 2 秒内进入或穿过该价格范围”的总概率。上述节点数和步长是示例，不是可在本页修改的交易参数。",
			futureCell: "如果格子在未来第 8～10 秒，先推演价格走到第 8 秒可能在哪里，再只统计第 8～10 秒这 2 秒内是否碰到。",
			complementExample: "也可以理解为：命中概率＝100%－到结束时仍然从未碰到格子的概率。",
			sumExample: "命中概率＝6%＋5%＋4%＋5%＝20%",
			stepExample: "目标格子的 2 秒内共有 4 个 500ms 步骤。每一步“第一次碰到格子”的概率分别为 6%、5%、4%、5%：",
			workedExample: "具体例子",
			timeUnit: "时间单位统一为 500ms",
			formulaTitle: "原型计算公式示例",
			countDetail: "：某一步进入或穿过目标价格范围，就把这部分概率记为命中；已经命中的部分不重复计算。",
			countStep: "收集命中",
			simulateDetail: "：把可能价格切成 100 个位置，当前价格所在位置从 100% 开始。每 500ms 按正态分布把概率扩散到下一批价格位置；2 秒共计算 4 步。",
			simulateStep: "逐步推演",
			volatilityDetail: "：根据最近一段行情，估算价格每 500ms 通常可能向上或向下移动多少；波动越大，概率扩散得越远。",
			volatilityStep: "看最近波动",
			spotDetail: "：从最新标记价出发，确定目标格子离当前价格有多远。",
			spotStep: "看当前价格",
			probabilityIntro: "原型按当前价格、距离、剩余时间和最近的波动大小推演，不按用户下注人数计算。",
			probabilityTitle: "命中概率怎么来的？",
			hitWindow: "只要有效时间内碰到一次就算命中；离开后不用继续停在格子里。到 10:00:06 时这个格子已经结束，之后再碰到不算。行情缺口不能跨缺口连线判定命中。",
			priceOutside: "这 2 秒内价格始终没有进入或穿过 65,010～65,020。",
			miss: "未命中",
			priceCrosses: "连续有效行情从 65,005 到达 65,025，线段中间穿过了这个格子，也算碰到。",
			hit: "命中",
			priceInside: "10:00:05 价格到达 65,015，进入了格子价格范围。",
			sampleOrder: "买入格子：BTC 65,010～65,020 · 10:00:04～10:00:06",
			example: "举例",
			hitIntro: "看的是这 2 秒内价格有没有碰过格子，不是 2 秒结束时价格停在哪里。",
			hitTitle: "什么叫“命中”？",
			yAxisDetail: "共 10 行，以当前价格为中线，上方 5 行、下方 5 行，每行对应一个明确的价格范围。",
			yAxis: "Y 轴＝价格区间",
			xAxisDetail: "共 10 列，每列 2 秒。第 1 列看未来第 0～2 秒，第 2 列看第 2～4 秒，依次覆盖未来 20 秒。",
			xAxis: "X 轴＝未来时间",
			axesIntro: "横向看时间，纵向看价格；一个格子代表“某个价格在某段时间出现”。",
			axesTitle: "这个网格怎么看？",
			exampleNotice: "以下网格与概率推演用于说明原型示例。实际格子的价格范围、有效时间、可下注状态和锁定赔率以交易页面及订单记录为准。",
			oneOrder: "点击一个格子就是一笔订单",
			tapCell: "点 1 格",
			placeOrder: "下单方式",
			horizonHint: "从左到右预测未来 20 秒",
			twentySeconds: "20 秒",
			horizon: "覆盖时间",
			cellWindow: "每个格子只在对应 2 秒内有效",
			twoSeconds: "2 秒",
			columnTime: "每列时间",
			dimensions: "横向 10 列，纵向 10 行",
			size: "示例网格大小",
			subtitle: "用一个例子看懂格子、命中概率和赔率",
			title: "预测网格玩法说明",
			volatilityTitle: "① 计算短期波动率",
			volatilityExplanation: "Pₖ 是每 500ms 的标记价；示例取最近 60 秒，即 M＝120。这里的 σ 是每 500ms 对数价格波动率，不能直接使用年化波动率。",
			levelsTitle: "② 建立 100 个可能价格位置",
			levelsExplanation: "N 是从现在到格子结束的 500ms 步数；在对数价格上下 4 个标准差范围内均匀划分 100 个位置。",
			levelsExpression: "y₀ = ln(P当前)\nymin = y₀ − 4σ√N，ymax = y₀ ＋ 4σ√N\nΔy = (ymax − ymin) ÷ 99，yⱼ = ymin ＋ jΔy",
			transitionTitle: "③ 计算每 500ms 的价格转移概率",
			transitionExplanation: "Tᵢⱼ 表示价格当前位于第 i 个位置，500ms 后移动到第 j 个位置的概率；每一行归一化后合计为 100%。",
			propagationTitle: "④ 逐步传递并移除已命中的概率",
			propagationExplanation: "L、U 是格子价格下限和上限。进入格子的概率被移除，代表已经命中，后续步骤不再重复计算这部分概率；实际穿越判定同时考虑有效行情线段。",
			propagationExpression: "pₙ₊₁,ⱼ = Σᵢ(pₙ,ᵢ × Tᵢⱼ)\n有效期内，若 ln(L) ≤ yⱼ < ln(U)，则令 pₙ₊₁,ⱼ = 0",
			finalProbabilityTitle: "⑤ 得到最终命中概率",
			finalProbabilityExplanation: "Σp结束 是格子有效期结束后仍然从未进入格子的概率；用 100% 减去它，就是该格子的命中概率。",
			finalProbabilityExpression: "pHit = 1 − Σⱼp结束,ⱼ"
		},
		helpLabel: "{label}说明"
	},
	"en-US": {
		storageCorrupt: "The local pending operation record is damaged or unavailable. Stop editing and ask an administrator to verify it.",
		foreignPending: "Another account has a pending Grid Prediction operation. Switch back to that account to check the receipt before editing.",
		pendingTitle: "Original configuration request pending",
		queryReceipt: "Check original receipt",
		recoverOriginal: "Recover original request",
		tradingPairs: "Trading pair settings",
		selectSite: "Select a site",
		searchPairs: "Search trading pairs",
		unconfigured: "Not configured",
		unsaved: "Unsaved",
		noProducts: "This site has no authorized Grid Prediction products.",
		noSites: "This account has no authorized sites.",
		selectPair: "Select a trading pair to view its settings.",
		guideButton: "Game rules",
		saveButton: "Save settings",
		inherited: "Using the parent site settings",
		merchant: "Using the merchant settings",
		platformDisabled: "The platform disabled this symbol. Merchants cannot enable it.",
		pricePrecision: "Price precision",
		platformReadOnly: "Set by the platform. Read-only here.",
		decimalsUnset: "Unset (existing rules apply)",
		odds: "Odds settings",
		oddsHint: "Cell odds are calculated from the target return and hit probability.",
		targetRtp: "Target return rate",
		rtpExample: "At a 97% target return and a 20% hit probability, the calculated odds are 4.85x.",
		minOdds: "Minimum odds",
		maxOdds: "Maximum odds",
		limits: "Bet limits",
		minStake: "Minimum stake",
		maxStake: "Maximum stake",
		readOnly: "This account can only view Grid Prediction settings.",
		readDenied: "This account cannot view Grid Prediction settings.",
		operatorUnknown: "The operator’s identity could not be verified.",
		requestFailed: "The Grid Prediction configuration request failed.",
		notProvided: "Not provided",
		directoryUnavailable: "The symbol directory is unavailable. Only authorized grid settings are shown.",
		saved: "Settings saved",
		confirmTitle: "Confirm Grid Prediction settings",
		confirmSave: "Confirm save",
		saveCancelled: "Save cancelled because the account, target, or edits changed during confirmation.",
		recoveryTitle: "Recover original configuration request",
		confirmRecovery: "Confirm recovery",
		recoveryCancelled: "Recovery cancelled because the account, permissions, or original request changed. Check the original receipt again.",
		savedRefreshFailed: "Settings saved. Refresh manually to load the latest settings.",
		localRecordChanged: "The original request was rejected and the local pending record changed. Check the current record again.",
		refreshFailed: "Refresh manually to load the latest settings.",
		useLatest: "Use the current settings.",
		receiptMissing: "No receipt found. You can recover the request with its original ID and parameters.",
		requestUnconfirmed: "The original operation is still unconfirmed. Check the original request receipt.",
		leavePrompt: "There are unsaved changes or a pending operation. Leaving keeps the original record. Leave this page?",
		leaveTitle: "Leave Grid Prediction settings",
		refreshPrompt: "Refreshing discards your unsaved changes. Refresh?",
		refreshTitle: "Refresh Grid Prediction settings",
		refreshCancelled: "Refresh cancelled because the edits changed during confirmation.",
		minStakeHelp: "The minimum amount allowed for a single prediction order.",
		maxStakeHelp: "The maximum amount allowed for a single prediction order.",
		pairCount: "Pairs: {count}",
		heading: "{symbol} · Grid Prediction",
		updated: "Updated {time}",
		currentSite: "Current site: {site}",
		sourceLimits: "{source}. Existing merchant settings are retained. Platform return cap: {rate}. Stake per order: {minimum}–{maximum} USDT.",
		decimals: "Price decimals: {value}",
		decimalPlaces: "{count}",
		ordersPerCell: "Each {symbol} cell creates a separate order.",
		enablePair: "Enable {symbol}",
		confirmChanges: "Save the changes ({count}) to {site} / {symbol}?",
		recoverPrompt: "Recover original request {id} for {site} / {symbol}? This reuses the original ID and parameters. A submitted request returns its receipt. Otherwise, the original settings are saved without the current edits.",
		targetHidden: "The original target ({site} / {symbol}) is no longer visible. Check permissions and settings.",
		superseded: "The old request did not take effect because the configuration version changed. Its pending record was cleared. {details}",
		recoveryPending: "Recovery is still unconfirmed. The original request was retained. Check its receipt again. · {error}",
		saveRejected: "Save rejected. Correct the settings and submit again. · {error}",
		pendingError: "The original operation is still unconfirmed. · {error}",
		errors: {
			INVALID_LAYOUT: "The grid interval is out of range. Check the price range and duration per column.",
			LAYOUT_PRICE_UNAVAILABLE: "The mark price is unavailable. Refresh and try again later.",
			INVALID_LAYOUT_DURATION: "The horizontal cell duration must be a whole number from 1 to 25 seconds.",
			INVALID_LAYOUT_HORIZON: "The columns and initial wait exceed the allowed quote duration. Reduce the horizontal cell duration.",
			INVALID_LAYOUT_WIDTH: "The vertical price interval must be greater than zero.",
			INVALID_DECIMAL: "Enter a valid decimal. The vertical price interval supports up to 18 decimal places.",
			INVALID_RTP: "The target return must be greater than 0% and less than 100%.",
			INVALID_GRID_LAYOUT: "The grid layout response is invalid. Refresh and try again.",
			FIELD_FORBIDDEN: "You cannot edit the selected settings. Refresh and try again.",
			CONFIG_IDENTITY_REQUIRED: "Ask an administrator to upgrade the configuration API.",
			PLATFORM_LIMIT: "The merchant switch, target return, and stake limits must stay within platform limits.",
			EMPTY_CHANGES: "There are no changes to save.",
			INVALID_SYMBOL_DIRECTORY: "The symbol directory response is invalid.",
			CONFIG_PARAMETERS_UNAVAILABLE: "Grid parameters are unavailable. Check the platform settings.",
			INVALID_GRID_CONFIGURATION: "The grid settings response is invalid.",
			INVALID_GRID_TARGET: "The grid configuration response does not match the selected target.",
			INVALID_LAYOUT_PRECISION: "Price precision is out of range.",
			SITE_UNAVAILABLE: "This site is unavailable.",
			INVALID_RECEIPT: "Invalid operation receipt.",
			VERSION_CONFLICT: "The configuration version changed. Refresh and try again.",
			IDENTITY_UNCONFIRMED: "The operator’s identity could not be verified.",
			INVALID_REASON: "The reason for the configuration change is invalid.",
			INVALID_REQUEST_ID: "The request ID is invalid.",
			SECURE_RANDOM_UNAVAILABLE: "Unable to generate a secure request ID.",
			RECEIPT_UNCONFIRMED: "The original receipt is still unconfirmed.",
			OUTCOME_UNKNOWN: "The outcome is still unconfirmed."
		},
		guide: {
			close: "Got it",
			summary: "A hit occurs when a continuous sequence of valid prices enters or crosses the cell’s price range at least once during its active window.",
			dataGapsDetail: "If prices are interrupted during the active window or a hit cannot be determined, the order goes to exception handling or a refund.",
			dataGaps: "Missing price data:",
			lockOrderDetail: "A cell’s price range, active window, and odds stay fixed for that order as the grid changes.",
			lockOrder: "Locked at order placement:",
			markPriceDetail: "Display, probability calculations, and settlement use the platform’s contract mark price.",
			markPrice: "Price source:",
			consistencyIntro: "Display and settlement must apply the same rules to determine hits consistently.",
			consistencyTitle: "Three rules for display and settlement",
			oddsBounds: "The example uses minimum odds of 1.02x and maximum odds of 20x. Cells above the maximum are unavailable for betting. Their odds are not capped. Refer to the current quote for actual availability.",
			roundingExample: "A rounded display of 4.9x does not change the locked payout to 490 USDT.",
			payoutExample: "With a 97% target return and a 20% hit probability, 97% ÷ 20% = 4.85. If the order locks at 4.85x, a 100 USDT stake returns 485 USDT in total on a hit.",
			oddsFormula: "Odds = target return rate ÷ hit probability",
			oddsIntro: "A higher hit probability means lower odds. A lower probability means higher odds.",
			oddsTitle: "How does probability determine odds?",
			probabilityNote: "Hit probability is the total chance that a price starting at the current level and moving with recent volatility will enter or cross the cell during its 2-second window. The number of levels and the step duration are illustrative and cannot be edited here.",
			futureCell: "For a cell active from second 8 to second 10, first simulate possible prices at second 8, then count hits only within that 2-second window.",
			complementExample: "Equivalently, hit probability is 100% minus the probability of never hitting the cell by expiry.",
			sumExample: "Hit probability = 6% + 5% + 4% + 5% = 20%",
			stepExample: "The target cell covers four 500 ms steps. Suppose the chance of a first hit at each step is 6%, 5%, 4%, and 5%, respectively.",
			workedExample: "Worked example",
			timeUnit: "Each time step is 500 ms",
			formulaTitle: "Example formulas",
			countDetail: ": As a step enters or crosses the target range, add that probability to the hit total. Count each hit only once.",
			countStep: "Count first hits",
			simulateDetail: ": Divide the possible prices into 100 levels. Start with 100% probability at the current level. Every 500 ms, spread the probability over the next levels using a normal distribution. A 2-second window has 4 steps.",
			simulateStep: "Price simulation",
			volatilityDetail: ": Estimate the typical price movement in either direction over 500 ms from recent observations. Greater volatility spreads probability over a wider range.",
			volatilityStep: "Recent volatility",
			spotDetail: ": Measure the distance from the latest mark price to the target cell.",
			spotStep: "Current price",
			probabilityIntro: "The example uses the current price, distance, time remaining, and recent volatility. The number of bettors does not enter the calculation.",
			probabilityTitle: "How is hit probability calculated?",
			hitWindow: "One touch during the active window counts even if the price leaves the cell. In this example the cell expires at 10:00:06. Subsequent touches do not count. Price observations on opposite sides of a data gap cannot be joined to infer a hit.",
			priceOutside: "The price never enters or crosses 65,010–65,020 during the window.",
			miss: "Miss",
			priceCrosses: "Consecutive valid prices move from 65,005 to 65,025. The line between them crosses the cell.",
			hit: "Hit",
			priceInside: "At 10:00:05 the price reaches 65,015, inside the cell.",
			sampleOrder: "Selected cell: BTC 65,010–65,020, from 10:00:04 to 10:00:06",
			example: "Example",
			hitIntro: "A hit depends on whether the price touched the cell during its 2-second window. The closing price alone does not determine the outcome.",
			hitTitle: "What counts as a hit?",
			yAxisDetail: "There are 10 rows, with 5 above and 5 below the current price. Each row covers a specific price range.",
			yAxis: "Y axis: price range",
			xAxisDetail: "There are 10 columns of 2 seconds each. The first covers seconds 0–2, the second covers seconds 2–4, and so on through second 20.",
			xAxis: "X axis: future time",
			axesIntro: "Time runs horizontally and price vertically. Each cell represents a price range during a specific time window.",
			axesTitle: "How do I read the grid?",
			exampleNotice: "This example illustrates the grid and its probability model. Refer to the trading page and order record for the actual price range, time window, availability, and locked odds.",
			oneOrder: "Each selected cell creates one order.",
			tapCell: "Select one cell",
			placeOrder: "Placing an order",
			horizonHint: "The columns cover the next 20 seconds, from left to right.",
			twentySeconds: "20 seconds",
			horizon: "Time covered",
			cellWindow: "Each cell is active for its own 2-second window.",
			twoSeconds: "2 seconds",
			columnTime: "Time per column",
			dimensions: "10 columns and 10 rows",
			size: "Example grid size",
			subtitle: "How cells, hit probability, and odds work",
			title: "Grid Prediction rules",
			volatilityTitle: "① Estimate short-term volatility",
			volatilityExplanation: "Pₖ is the mark price at each 500 ms step. This example takes the last 60 seconds, giving M = 120. Here σ is the volatility of log prices per 500 ms step. Annualized volatility cannot be used directly.",
			levelsTitle: "② Define 100 possible price levels",
			levelsExplanation: "N is the number of 500 ms steps until expiry. Space 100 levels evenly over four standard deviations on either side of the current log price.",
			levelsExpression: "y₀ = ln(Pcurrent)\nymin = y₀ − 4σ√N; ymax = y₀ ＋ 4σ√N\nΔy = (ymax − ymin) ÷ 99; yⱼ = ymin ＋ jΔy",
			transitionTitle: "③ Calculate 500 ms transition probabilities",
			transitionExplanation: "Tᵢⱼ is the probability of moving from level i to level j after 500 ms. Each normalized row sums to 100%.",
			propagationTitle: "④ Propagate probability and remove hits",
			propagationExplanation: "L and U are the lower and upper price boundaries. Remove probability that has hit the cell so it is not counted again in later steps. Actual crossings also consider line segments between valid price observations.",
			propagationExpression: "pₙ₊₁,ⱼ = Σᵢ(pₙ,ᵢ × Tᵢⱼ)\nDuring the active window, if ln(L) ≤ yⱼ < ln(U), set pₙ₊₁,ⱼ = 0",
			finalProbabilityTitle: "⑤ Calculate the final hit probability",
			finalProbabilityExplanation: "ΣpEnd is the probability of never having entered the cell by expiry. Subtract it from 100% to obtain the hit probability.",
			finalProbabilityExpression: "pHit = 1 − ΣⱼpEnd,ⱼ"
		},
		helpLabel: "About {label}"
	}
}, he = {
	"zh-CN": {
		chooseGame: "选择预测玩法",
		legacyBlocked: "发现旧配置模式尚未确认的请求，已保留原请求。请联系管理员核对原操作回执后完成迁移，当前暂停新配置保存。",
		pairs: "交易对配置",
		pairCount: "{count} 条",
		reload: "读取最新配置（放弃未保存修改）",
		switchLabel: "币种开关",
		namedSwitch: "{symbol} 币种开关",
		empty: "当前没有可用的交易对配置。",
		siteScope: "当前白标生效",
		merchantScope: "当前商户生效",
		save: "保存配置",
		pending: "存在待确认操作（{symbol}），请使用原请求确认结果。",
		otherActor: "该操作属于另一个账号或站点，需切回原范围处理。",
		inheritance: "已保存的开关、限额和赔率保持独立；上级默认值只用于新建配置，当前配置仍受上级启停和限额约束。",
		restrictionsChanged: "上级限制已变化，原配置已保留。请调整超出范围的参数后保存；也可以先关闭币种。",
		parentDisabled: "上级已关闭此币种或房间；原配置已保留，当前不能交易。",
		platformPayoutLimits: "可关闭自己的币种或房间，并在平台范围内调整限额和目标返奖率，最高赔率使用平台配置。平台修改对应房间后，限额和赔率恢复平台值，您主动关闭的选择会保留。",
		platformOddsLimits: "可关闭自己的币种或房间，并在平台范围内调整限额和赔率。平台修改对应房间后，限额和赔率恢复平台值，您主动关闭的选择会保留。",
		symbolDisabled: "交易对已关闭；以下房间设置仍会保留。",
		roomSettings: "房间配置",
		supportedPeriods: "支持周期",
		newOrdersOnly: "变更只影响新订单，历史订单保留原配置快照。",
		pricePrecision: "价格精度",
		precisionReadOnly: "由平台统一设置，此处只读",
		precisionUnset: "价格小数位：未设置（沿用原规则）",
		precisionValue: "价格小数位：{digits} 位",
		precisionRule: "按所选位数截断，不四舍五入；旧订单保留原规则。",
		roomDisabled: "平台已关闭此房间，暂不能开启。",
		oddsHeading: "赔率配置 · {seconds} 秒",
		poolOdds: "上涨/下跌赔率按资金池动态计算",
		lockedOdds: "下单时锁定当前周期固定赔率，上涨和下跌使用相同赔率。",
		payoutLabel: "目标返奖率（平台上限 {max}%，且必须小于 100%）",
		maxOddsLabel: "最高赔率（上限 {max}）",
		fixedOddsLabel: "固定赔率（平台上限 {max}，且必须小于 2，含本金）",
		payoutAria: "{seconds}秒目标返奖率",
		maxOddsAria: "{seconds}秒最高赔率",
		fixedOddsAria: "{seconds}秒固定赔率",
		minStakeAria: "{seconds}秒单笔最小额",
		maxStakeAria: "{seconds}秒单笔最大额",
		stakeHeading: "下注限制 · {seconds} 秒",
		stakeRange: "平台单笔范围：{min} ~ {max} USDT。变更不影响已受理订单。",
		minStake: "单笔最小额",
		maxStake: "单笔最大额",
		grid: "预测网格",
		upDescription: "按系统场次预测结算价格相对开盘价格上涨或下跌",
		selfDescription: "用户自主选择方向和预测周期，生成独立预测订单",
		gridDescription: "按时间格与价格区间展示网格预测规则",
		secondsShort: "{seconds}秒",
		noRooms: "暂无房间",
		loadFailed: "配置加载失败，请重试。",
		savedRefreshFailed: "保存已成功，配置刷新失败，请重新打开页面查看；无需再次保存。",
		reloadAfterSave: "保存已确认，请重试读取最新配置。",
		saveRejected: "保存未通过，请重新读取配置后调整。",
		saveUnknown: "暂未确认保存结果，请稍后使用原请求确认。",
		reloadAfterRejection: "保存被拒绝，请读取最新配置后修改。",
		separateEnable: "请先关闭币种开关并保存参数，再单独开启币种。",
		cannotSave: "无法保存，请检查金额、赔率范围及待确认请求。",
		saved: "保存成功"
	},
	"en-US": {
		chooseGame: "Select a prediction game",
		legacyBlocked: "A request from the previous configuration is still pending. Contact an administrator to check the original receipt and complete the migration before saving again.",
		pairs: "Trading pair settings",
		pairCount: "{count}",
		reload: "Reload settings and discard unsaved changes",
		switchLabel: "Enable symbol",
		namedSwitch: "Enable {symbol}",
		empty: "No trading pairs are available.",
		siteScope: "Applies to this white label",
		merchantScope: "Applies to this merchant",
		save: "Save settings",
		pending: "An operation for {symbol} is pending. Use the original request to confirm its outcome.",
		otherActor: "Switch back to the account or site that submitted the request.",
		inheritance: "Saved switches, limits and odds are independent. New settings inherit defaults from the parent. Parent switches and limits still apply.",
		restrictionsChanged: "Parent limits have changed. Your saved settings are retained. Adjust values outside the new limits before saving, or disable the symbol first.",
		parentDisabled: "The parent has disabled this symbol or room. Trading is paused and your settings are retained.",
		platformPayoutLimits: "You can disable symbols or rooms and adjust stake limits and target payout within platform limits. The platform sets the maximum odds. If the platform updates a room, its limits and odds revert to platform values. Symbols or rooms you disabled stay disabled.",
		platformOddsLimits: "You can disable symbols or rooms and adjust stake limits and odds within platform limits. If the platform updates a room, its limits and odds revert to platform values. Symbols or rooms you disabled stay disabled.",
		symbolDisabled: "This trading pair is disabled. Its room settings are retained.",
		roomSettings: "Room settings",
		supportedPeriods: "Supported periods",
		newOrdersOnly: "Changes apply to new orders. Existing orders retain the settings recorded at placement.",
		pricePrecision: "Price precision",
		precisionReadOnly: "Set by the platform",
		precisionUnset: "Price decimal places: unset (previous rule applies)",
		precisionValue: "Price decimal places: {digits}",
		precisionRule: "Prices are truncated to the specified precision. Existing orders retain their original rule.",
		roomDisabled: "This room is disabled by the platform.",
		oddsHeading: "Odds settings · {seconds}s",
		poolOdds: "Up and Down odds are calculated from the pool.",
		lockedOdds: "The fixed odds for this period are locked at placement. Both directions use the same odds.",
		payoutLabel: "Target payout (platform maximum {max}%, must be below 100%)",
		maxOddsLabel: "Maximum odds (limit {max})",
		fixedOddsLabel: "Fixed odds (platform maximum {max}, must be below 2, includes stake)",
		payoutAria: "Target payout for {seconds}s",
		maxOddsAria: "Maximum odds for {seconds}s",
		fixedOddsAria: "Fixed odds for {seconds}s",
		minStakeAria: "Minimum stake for {seconds}s",
		maxStakeAria: "Maximum stake for {seconds}s",
		stakeHeading: "Stake limits · {seconds}s",
		stakeRange: "Platform stake range: {min}–{max} USDT per order. Changes apply to new orders.",
		minStake: "Minimum stake per order",
		maxStake: "Maximum stake per order",
		grid: "Grid Prediction",
		upDescription: "Predict whether a round closes above or below its opening price.",
		selfDescription: "Users choose a direction and period for each prediction order.",
		gridDescription: "View grid prediction rules by time slot and price range.",
		secondsShort: "{seconds}s",
		noRooms: "No rooms",
		loadFailed: "Could not load settings. Please retry.",
		savedRefreshFailed: "Settings were saved, but the page could not refresh. Reopen the page to see your changes.",
		reloadAfterSave: "Save confirmed. Reload to see the latest settings.",
		saveRejected: "The save was rejected. Reload the settings before editing.",
		saveUnknown: "Save outcome pending. Confirm with the original request later.",
		reloadAfterRejection: "Save rejected. Reload the latest settings to make changes.",
		separateEnable: "Disable the symbol and save its settings first. Then enable it separately.",
		cannotSave: "Could not save. Check amounts, odds limits and any pending request.",
		saved: "Saved successfully"
	}
}, G = {
	"zh-CN": {
		chooseSite: "请选择配置站点",
		site: "配置站点",
		siteNumber: "站点配置 {n}",
		retryDirectory: "重试币种目录",
		noSites: "当前账号暂无预测配置站点授权，请联系管理员配置后刷新。",
		chooseSiteHint: "请选择配置站点。",
		noPairs: "当前站点尚未开放此玩法的交易对配置。",
		noMatch: "没有匹配的交易对。",
		notAvailable: "未开放配置",
		open: "开放",
		enablePair: "启用交易对",
		unconfiguredHint: "该交易对尚未配置，请联系管理员完成初始配置后刷新。",
		legacyTitle: "存在旧版代理配置待确认请求",
		legacyDescription: "旧请求按原协议恢复，不会转换为站点保存。",
		confirmLegacy: "确认旧版原请求",
		originalAccount: "请使用原操作账号恢复该请求。",
		pendingVersions: "站点 {site} · 公共版本 {base} / 站点版本 {version}",
		inheritOriginal: "继承原设置",
		inheritPlatform: "继承平台设置",
		adjusted: "部分保存值受当前公共配置调整，编辑框保留原设置；实际生效金额见下方。",
		inheritedRoom: "房间开关包含继承设置；未修改时保留继承状态。",
		dynamicOdds: "上涨赔率 = 1 + 目标返奖率 × 下跌池 ÷（上涨池＋本次下注）；下跌赔率反向计算。下注期间为预计倍率，封盘后锁定最终倍率。",
		fixedOddsHint: "用户下单时按当前周期固定赔率锁定，订单存储赔率快照；上涨和下跌使用相同赔率。",
		effectiveOdds: "当前生效固定赔率",
		stakeHint: "不同周期独立保存下注限制，变更不影响已受理订单。",
		helpLabel: "{label}说明",
		target_payout_rateHelp: "例如 90% 表示平台按 90% 的理论返奖水平计算赔率。",
		maximum_oddsHelp: "动态赔率不会高于此值。",
		fixedOddsHelp: "上涨和下跌使用相同赔率。用户下单时锁定当前周期的赔率，后续配置变更不影响历史订单。",
		upDownMinimumHelp: "用户创建一笔预测订单时允许输入的最低下注金额。本版涨跌预测固定为 1 USDT，由平台统一维护。",
		minimumHelp: "用户创建一笔预测订单时允许输入的最低下注金额。",
		maximumHelp: "用户创建一笔预测订单时允许输入的最高下注金额。",
		effectiveLimit: "当前生效：{amount}；可填写更高限额，最终由平台范围校验。",
		pairMissing: "该交易对尚未配置，请联系管理员完成初始配置。",
		siteUnavailable: "站点配置暂不可用，请稍后刷新。",
		accessDenied: "当前账号无权访问该站点配置。",
		incompleteCatalog: "平台币种目录未完整加载，请重试。",
		refreshAfterSave: "已保存，刷新失败。请刷新查看当前配置。",
		refreshFailed: "已保存，刷新失败",
		legacyConfirmed: "旧版原请求已确认成功。站点设置请单独查看。",
		resolvePending: "请先处理当前未保存修改或待确认操作",
		minutesLabel: "{count}分钟",
		accountPermission: "当前账号无权管理预测配置。商户端仅代理商主账号可管理；白标账号需有所属站点的玩法配置权限。",
		reading: "正在读取配置…",
		unsupportedMode: "当前配置模式尚未接入此页面，请联系管理员确认切换；原有未确认请求保持原样。",
		accountLoadFailed: "无法加载当前账号的配置，请重试。",
		roomChoose: "选择房间或周期",
		roomAdd: "新增周期",
		roomEmpty: "暂无房间，可从固定周期中新增。保存后生效。",
		roomRemoveTitle: "确认删除周期？",
		roomRemoveDescription: "删除后该房间将从当前配置中移除，点击保存配置后停止生效。",
		roomRemoveNote: "该操作不会影响已创建订单，历史订单仍保留原配置快照。后续可从固定周期中重新添加。",
		roomPeriod: "预测周期",
		roomPlaceholder: "请选择周期",
		roomRemove: "确认删除",
		roomConfirmAdd: "确认新增",
		removeRoomLabel: "删除{room}房间"
	},
	"en-US": {
		chooseSite: "Select a site",
		site: "Configuration site",
		siteNumber: "Site configuration {n}",
		retryDirectory: "Reload symbol directory",
		noSites: "Your account has no authorized prediction sites. Contact an administrator, then refresh.",
		chooseSiteHint: "Select a site to configure.",
		noPairs: "This site has no trading pairs available for this game.",
		noMatch: "No matching trading pairs.",
		notAvailable: "Configuration unavailable",
		open: "Open",
		enablePair: "Enable trading pair",
		unconfiguredHint: "This trading pair has not been configured. Ask an administrator to complete the initial setup, then refresh.",
		legacyTitle: "A previous agent configuration request is awaiting confirmation",
		legacyDescription: "Resume this request under its original protocol. Site settings must be saved separately.",
		confirmLegacy: "Confirm original request",
		originalAccount: "Use the account that submitted this request to resume it.",
		pendingVersions: "Site {site} · Platform version {base} / Site version {version}",
		inheritOriginal: "Keep inherited setting",
		inheritPlatform: "Inherit platform settings",
		adjusted: "Platform settings adjust some saved values. The fields show your original settings. Effective amounts are shown below.",
		inheritedRoom: "This room inherits its switch setting until you change it.",
		dynamicOdds: "Up odds = 1 + target payout rate × down pool ÷ (up pool + current stake). Swap the pools for down odds. Odds are estimates until betting closes.",
		fixedOddsHint: "Each order locks in the fixed odds for its period when placed. Up and down use the same odds.",
		effectiveOdds: "Effective fixed odds",
		stakeHint: "Each period has its own stake limits. Changes apply to new orders.",
		helpLabel: "About {label}",
		target_payout_rateHelp: "For example, a target of 90% means that odds are based on a theoretical payout of 90%.",
		maximum_oddsHelp: "Dynamic odds cannot exceed this value.",
		fixedOddsHelp: "Up and down use the same odds. Orders lock in the odds for the selected period when placed. Later changes apply to new orders.",
		upDownMinimumHelp: "The minimum stake per order. The platform sets it to 1 USDT for Up/Down.",
		minimumHelp: "The lowest stake allowed per order.",
		maximumHelp: "The highest stake allowed per order.",
		effectiveLimit: "Effective limit: {amount}. You can enter a higher limit, subject to the platform’s allowed range.",
		pairMissing: "Ask an administrator to complete the initial setup for this trading pair.",
		siteUnavailable: "Site settings are temporarily unavailable. Try refreshing later.",
		accessDenied: "Your account does not have access to these site settings.",
		incompleteCatalog: "The platform symbol directory did not load completely. Try again.",
		refreshAfterSave: "Saved, but reloading failed. Refresh to see the current configuration.",
		refreshFailed: "Saved, but reloading failed.",
		legacyConfirmed: "The original request was confirmed. View site settings separately.",
		resolvePending: "Resolve the unsaved changes or pending request first.",
		minutesLabel: "{count} min",
		accountPermission: "Only the main merchant account can manage merchant settings. White-label accounts need permission to configure games for their site.",
		reading: "Loading configuration…",
		unsupportedMode: "This configuration mode is unavailable on this page. Contact an administrator about switching modes. Pending requests are retained.",
		accountLoadFailed: "Could not load this account’s configuration. Try again.",
		roomChoose: "Choose a room or period",
		roomAdd: "Add period",
		roomEmpty: "No rooms yet. Add a preset period, then save to apply it.",
		roomRemoveTitle: "Remove this period?",
		roomRemoveDescription: "This room will be removed from the configuration when you save.",
		roomRemoveNote: "Existing orders keep their original settings. You can add this period again later.",
		roomPeriod: "Prediction period",
		roomPlaceholder: "Select a period",
		roomRemove: "Confirm removal",
		roomConfirmAdd: "Confirm addition",
		removeRoomLabel: "Remove room {room}"
	}
}, ge = {
	"zh-CN": {
		operatorIdentityUnavailable: "无法确认当前操作人身份",
		ownerConfig: he["zh-CN"],
		siteConfig: G["zh-CN"],
		gridConfig: me["zh-CN"]
	},
	"en-US": {
		operatorIdentityUnavailable: "Unable to verify the current operator.",
		ownerConfig: he["en-US"],
		siteConfig: G["en-US"],
		gridConfig: me["en-US"]
	}
}, _e = { predictionPages: {
	cancel: "取消",
	confirmOriginal: "确认原请求",
	fields: {
		client_request_id: "原请求ID",
		target_payout_rate: "目标返奖率",
		maximum_odds: "最高赔率",
		minimum_stake: "单笔最小额",
		maximum_stake: "单笔最大额"
	},
	games: {
		UP_DOWN: "涨跌预测",
		HIGH_LOW: "自选预测"
	},
	identityError: "当前操作员身份无法精确确认，已禁止写入",
	invalidSave: "请检查五行开关、最大额允许范围和操作原因；不能修改只读最大额",
	loadFailed: "加载失败，请重试",
	loading: "加载中…",
	noPermission: "无此页面读取权限",
	notProvided: "未提供",
	observationRoom: "观察房间",
	oddsSettings: "赔率配置",
	off: "停用",
	on: "启用",
	otherPending: "此标签页有其他身份或交易对的待确认请求。请返回原身份和交易对处理",
	pending: "结果待确认，请保留原请求，不要创建新的提交",
	readOnly: "只读运营数据",
	readOnlyConfig: "当前权限只允许查看配置",
	retry: "重试",
	roomEnabled: "房间启用",
	searchSymbol: "搜索币种",
	selectSymbol: "选择交易对",
	stakeLimits: "下注限制",
	storageError: "无法安全保存或读取待确认请求，已禁止新提交。原记录不会被自动清除",
	symbolDirectory: "币种目录",
	table: { fixed_odds: "固定赔率" },
	unavailableConfig: "配置不可用",
	unconfigured: "未配置",
	unsaved: "未保存",
	...ge["zh-CN"]
} };
function ve(e) {
	let t = _e;
	for (let n of e.split(".")) {
		if (!t || typeof t != "object" || !Object.hasOwn(t, n)) return;
		t = t[n];
	}
	return typeof t == "string" ? t : void 0;
}
function ye(e, t, n) {
	let r = e?.(t, n);
	if (r && r !== t) return r;
	let i = ve(t) ?? t;
	return n ? i.replace(/\{(\w+)\}/g, (e, t) => String(n[t] ?? e)) : i;
}
var K = Symbol("MmPredictionGameConfig");
function q() {
	let e = m(K);
	if (!e) throw Error("Prediction configuration runtime is missing");
	return e;
}
function be() {
	let { adapter: e } = q();
	if (e.role !== "platform") throw Error("Platform configuration adapter required");
	return e;
}
function xe() {
	let { adapter: e } = q();
	if (e.role !== "agent") throw Error("Agent configuration adapter required");
	return e;
}
function Se() {
	let e = q();
	return {
		get userInfo() {
			return {
				id: e.context.operatorId,
				can_manage_prediction_config: e.context.canManagePredictionConfig === !0
			};
		},
		get perms() {
			return e.context.permissions;
		},
		get token() {
			return e.context.identityKey;
		}
	};
}
function Ce() {
	return q().symbolComponent;
}
function we(e) {
	q().registerBeforeLeave?.(e);
}
function Te() {
	let e = q();
	return {
		locale: a(() => e.locale),
		t: (t, n) => ye(e.translate, t, n),
		te: (t) => !!(e.hasTranslation?.(t) || ve(t))
	};
}
//#endregion
//#region src/prediction-config/platform/views/prediction/format.ts
var Ee = 9223372036854775807n;
function De(e, t = Ee, n = !0) {
	return typeof e == "string" && /^(0|[1-9]\d*)$/.test(e) && BigInt(e) <= t && (n || e !== "0");
}
function Oe(e) {
	return e == null ? "未提供" : De(e, 8640000000000000n) ? new Date(Number(e)).toLocaleString("zh-CN", { hour12: !1 }) : `${String(e)}（无法显示时间）`;
}
function ke(e, t = "UP_DOWN") {
	let n = {
		35: "5",
		40: "10",
		45: "15",
		60: "30",
		90: "60"
	};
	return t === "UP_DOWN" ? n[e] ? `${n[e]}秒` : `历史周期${e}秒` : `${e}秒`;
}
function Ae(e) {
	return e instanceof Error || e && typeof e == "object" && "message" in e && typeof e.message == "string" ? e.message : "暂时无法获取确定结果，请稍后刷新或核验原操作";
}
//#endregion
//#region src/prediction-config/platform/views/config/prediction/form.ts
var je = /^(?:0|[1-9]\d*)(?:\.\d+)?$/, Me = /^[1-9]\d*$/, Ne = /^\d+$/, Pe = [
	"35",
	"40",
	"45",
	"60",
	"90"
], Fe = [
	"5",
	"10",
	"15",
	"30",
	"60"
], Ie = (e) => {
	if (e === "GAME_TYPE_UP_DOWN") return "UP_DOWN";
	if (e === "GAME_TYPE_HIGH_LOW") return "HIGH_LOW";
	throw Error(`不支持的预测玩法类型：${e || "空"}`);
}, Le = (e) => ({
	default_value: e.default_value,
	minimum_value: e.minimum_value,
	maximum_value: e.maximum_value,
	agent_editable: e.agent_editable
}), J = (e) => ({
	default_value: e.default_value,
	minimum_value: e.minimum_value,
	maximum_value: e.maximum_value,
	agent_editable: e.agent_editable
}), Re = (e) => {
	let t = {
		enabled_by_default: e.enabled_by_default,
		display_order: e.display_order,
		minimum_stake: Le(e.minimum_stake),
		maximum_stake: Le(e.maximum_stake),
		retired: e.retired
	};
	return e.stake_tier_id && (t.stake_tier_id = e.stake_tier_id), t;
}, ze = (e, t) => {
	let n = e.stake_tiers ?? [], r = n.find((e) => !e.retired) ?? n[0], i = e[t] ?? r?.[t];
	if (!i) throw Error(`周期 ${e.duration_seconds || "--"} 秒缺少${t === "minimum_stake" ? "最低" : "最高"}下注限制配置，请刷新后重试`);
	return i;
}, Be = (e) => {
	let t = {
		duration_seconds: e.duration_seconds,
		enabled_by_default: e.enabled_by_default,
		minimum_stake: Le(ze(e, "minimum_stake")),
		maximum_stake: Le(ze(e, "maximum_stake")),
		settlement_display_seconds: e.settlement_display_seconds,
		price_rule: {
			max_age_milliseconds: e.price_rule.max_age_milliseconds,
			late_arrival_grace_milliseconds: e.price_rule.late_arrival_grace_milliseconds,
			price_decimals: e.price_rule.price_decimals === void 0 ? 3 : e.price_rule.price_decimals
		}
	};
	e.market_id && (t.market_id = e.market_id), e.bet_open_seconds && (t.bet_open_seconds = J(e.bet_open_seconds)), e.target_payout_rate && (t.target_payout_rate = Le(e.target_payout_rate)), e.minimum_odds && (t.minimum_odds = {
		default_value: "1",
		minimum_value: "1",
		maximum_value: "1",
		agent_editable: !1
	}), e.maximum_odds && (t.maximum_odds = Le(e.maximum_odds)), e.fixed_odds && (t.fixed_odds = Le(e.fixed_odds));
	let n = e.stake_tiers ?? [];
	return n.length > 0 && (t.stake_tiers = n.map(Re)), t;
};
function Ve(e) {
	let t = e.rules.map(Be);
	if (new Set(t.map((e) => e.duration_seconds)).size !== t.length) throw Error("自选周期重复");
	return Fe.map((e) => {
		let n = t.find((t) => t.duration_seconds === e);
		if (n) return n;
		let r = e === "60" ? "5000" : "3000";
		return {
			duration_seconds: e,
			enabled_by_default: !0,
			fixed_odds: {
				default_value: "1.85",
				minimum_value: "1.01",
				maximum_value: "1.85",
				agent_editable: !0
			},
			minimum_stake: {
				default_value: "1",
				minimum_value: "1",
				maximum_value: r,
				agent_editable: !0
			},
			maximum_stake: {
				default_value: r,
				minimum_value: "1",
				maximum_value: r,
				agent_editable: !0
			},
			settlement_display_seconds: t[0].settlement_display_seconds,
			price_rule: structuredClone(t[0].price_rule)
		};
	});
}
function He(e) {
	let t = e.rules[0];
	if (!t) throw Error("当前配置没有可编辑周期");
	return {
		game_type: Ie(t.game_type),
		symbol: t.symbol,
		based_on_template_version: e.template_version,
		enabled: nt(e),
		rules: (t.game_type === "GAME_TYPE_HIGH_LOW" ? Ve(e) : e.rules.map(Be)).map((t) => ({
			...t,
			enabled_by_default: tt(e) || t.enabled_by_default
		}))
	};
}
function Ue(e, t, n) {
	e = Ke(e);
	let r = structuredClone(e.rules);
	if (e.game_type === "UP_DOWN") for (let [t, n] of r.entries()) {
		let r = e.rules[t], i = n.stake_tiers?.find((e) => !e.retired);
		i && (i.minimum_stake = structuredClone(r.minimum_stake), i.maximum_stake = structuredClone(r.maximum_stake), i.enabled_by_default = n.enabled_by_default), delete n.minimum_stake, delete n.maximum_stake;
	}
	return {
		client_request_id: n,
		reason: t.trim(),
		based_on_template_version: e.based_on_template_version,
		game_type: e.game_type,
		symbol: e.symbol,
		platform_template: {
			enabled: !e.is_new && e.enabled,
			rules: r
		}
	};
}
function We(e, t = e.is_new === !0) {
	e = Ke(e);
	let n = [];
	e.symbol || n.push("交易对不能为空"), De(e.based_on_template_version) || n.push("配置版本无效"), e.rules.length === 0 && n.push("至少保留一个周期"), e.game_type === "UP_DOWN" && [...e.rules.map((e) => e.duration_seconds)].sort().join(",") !== Pe.join(",") && n.push("涨跌配置必须包含5、10、15、30、60秒五个固定房间"), e.game_type === "HIGH_LOW" && [...e.rules.map((e) => e.duration_seconds)].sort().join(",") !== [...Fe].sort().join(",") && n.push("自选配置必须包含5、10、15、30、60秒五个固定房间"), new Set(e.rules.map((e) => e.price_rule.price_decimals)).size > 1 && n.push("同一币种各周期的价格小数位必须一致");
	let r = /* @__PURE__ */ new Set();
	return e.rules.forEach((i) => {
		let a = `${i.duration_seconds || "--"} 秒周期`;
		Me.test(i.duration_seconds) || n.push(`${a}的周期必须是正整数`), r.has(i.duration_seconds) && n.push(`周期 ${i.duration_seconds} 秒重复`), r.add(i.duration_seconds);
		let o = i.price_rule.price_decimals;
		o !== void 0 && (typeof o != "number" || !Number.isInteger(o) || o < 0 || o > 8) && n.push("价格小数位必须是0～8的整数"), qe(i.settlement_display_seconds, `${a}的结算展示时间`, n), qe(i.price_rule.max_age_milliseconds, `${a}的行情最大年龄`, n), qe(i.price_rule.late_arrival_grace_milliseconds, `${a}的行情延迟宽限`, n), Ye(i.minimum_stake, a, "最低下注额", n), Ye(i.maximum_stake, a, "最高下注额", n);
		let s = i.minimum_stake?.default_value, c = i.maximum_stake?.default_value, l = /^(0|[1-9]\d{0,17})(\.\d{1,18})?$/;
		typeof s != "string" || typeof c != "string" || !l.test(s) || !l.test(c) || Xe(s, "0") <= 0 || Xe(c, "0") <= 0 ? n.push(`${a}的单笔限额必须为正数，整数及小数最多18位`) : Xe(s, c) > 0 && n.push(`${a}的最小额不能大于最大额`), e.game_type === "UP_DOWN" ? (((e, t) => !!e && e.agent_editable === !1 && [
			e.minimum_value,
			e.default_value,
			e.maximum_value
		].every((e) => typeof e == "string" && je.test(e) && Xe(e, t) === 0))(i.bet_open_seconds, "30") || n.push("下注开放固定30秒且不可由代理调整"), (!t && !i.market_id || i.stake_tiers?.filter((e) => !e.retired).length !== 1) && n.push("房间配置不完整，请重新加载"), i.stake_tiers?.filter((e) => !e.retired).forEach((e) => {
			!t && !e.stake_tier_id && n.push("房间标识无效");
		}), [
			i.target_payout_rate,
			i.minimum_odds,
			i.maximum_odds
		].some((e) => e?.agent_editable !== !1) && n.push("返奖率和赔率不能由代理调整"), Je(i.bet_open_seconds, a, "下注开放时间", n), Ye(i.target_payout_rate, a, "目标返奖率", n), typeof i.target_payout_rate?.default_value == "string" && je.test(i.target_payout_rate.default_value) && Xe(i.target_payout_rate.default_value, "1") >= 0 && n.push(`${a}的目标返奖率必须小于 100%`), Ye(i.minimum_odds, a, "最低赔率", n), Ye(i.maximum_odds, a, "最高赔率", n), i.stake_tiers?.length || n.push(`${a}的房间配置不完整`), i.stake_tiers?.forEach((e, t) => {
			let r = `${a}历史设置 ${t + 1}`;
			Ye(e.minimum_stake, r, "最低下注额", n), Ye(e.maximum_stake, r, "最高下注额", n);
		})) : (Ye(i.fixed_odds, a, "固定赔率", n), typeof i.fixed_odds?.default_value == "string" && je.test(i.fixed_odds.default_value) && Xe(i.fixed_odds.default_value, "2") >= 0 && n.push(`${a}的固定赔率必须小于 2`));
	}), [...new Set(n)];
}
function Ge(e, t, n) {
	if (e.length <= 3) return e.join("；");
	let r = (e) => t === "UP_DOWN" ? String(Number(e) - 30) : e, i = `${n} 秒周期`, a = e.filter((e) => e.startsWith(i)), o = [...new Set(e.flatMap((e) => {
		let t = /^(\d+) 秒周期/.exec(e);
		return t && t[1] !== n ? [t[1]] : [];
	}))], s = [...e.filter((e) => !/^\d+ 秒周期/.test(e)).slice(0, 1), ...a.slice(0, 2)];
	return a.length > 2 && s.push(`${r(n)} 秒周期还有 ${a.length - 2} 项需检查`), o.length && s.push(`请补全 ${o.map(r).join("、")} 秒周期参数`), s.join("；").slice(0, 180);
}
function Ke(e) {
	if (!e.is_new) return e;
	let t = structuredClone(e);
	for (let e of t.rules) {
		for (let t of [e.target_payout_rate, e.maximum_odds]) t && (t.minimum_value = t.maximum_value = t.default_value);
		e.fixed_odds && (e.fixed_odds.minimum_value = "1.000000000000000001", e.fixed_odds.maximum_value = e.fixed_odds.default_value);
		for (let t of e.stake_tiers ?? []) t.minimum_stake = structuredClone(e.minimum_stake), t.maximum_stake = structuredClone(e.maximum_stake);
	}
	return t;
}
function qe(e, t, n) {
	De(e) || n.push(`${t}必须是非负整数`);
}
function Je(e, t, n, r) {
	if (!e) {
		r.push(`${t}缺少${n}`);
		return;
	}
	if ([
		e.minimum_value,
		e.default_value,
		e.maximum_value
	].some((e) => typeof e != "string" || !Ne.test(e))) {
		r.push(`${t}的${n}必须是非负整数`);
		return;
	}
	(Xe(e.minimum_value, e.default_value) > 0 || Xe(e.default_value, e.maximum_value) > 0) && r.push(`${t}的${n}默认值必须处于上下限之间`);
}
function Ye(e, t, n, r) {
	if (!e) {
		r.push(`${t}缺少${n}`);
		return;
	}
	if ([
		e.minimum_value,
		e.default_value,
		e.maximum_value
	].some((e) => typeof e != "string" || !je.test(e))) {
		r.push(`${t}的${n}必须是非负十进制字符串`);
		return;
	}
	(Xe(e.minimum_value, e.default_value) > 0 || Xe(e.default_value, e.maximum_value) > 0) && r.push(`${t}的${n}默认值必须处于上下限之间`);
}
function Xe(e, t) {
	let [n, r = ""] = e.split("."), [i, a = ""] = t.split("."), o = n.replace(/^0+(?=\d)/, ""), s = i.replace(/^0+(?=\d)/, "");
	if (o.length !== s.length) return o.length > s.length ? 1 : -1;
	if (o !== s) return o > s ? 1 : -1;
	let c = Math.max(r.length, a.length), l = r.padEnd(c, "0"), u = a.padEnd(c, "0");
	return l === u ? 0 : l > u ? 1 : -1;
}
function Ze(e, t) {
	if (!je.test(e)) return e;
	let [n, r = ""] = e.split("."), i = n + r, a = n.length + t;
	return (a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a)).replace(/^0+(?=\d)/, "");
}
var Qe = (e) => Ze(e, 2), $e = (e) => Ze(e, -2);
function et(e, t, n) {
	e[t].default_value = n;
	for (let t of ["minimum_stake", "maximum_stake"]) e[t].minimum_value = e.minimum_stake.default_value, e[t].maximum_value = e.maximum_stake.default_value;
}
var tt = (e) => e.symbol_enabled === void 0 && !e.rules.some((e) => e.enabled_by_default), nt = (e) => e.symbol_enabled ?? e.rules.some((e) => e.enabled), rt = (e) => e.rules.filter((t) => tt(e) || t.enabled_by_default).map((e) => e.duration_seconds);
//#endregion
//#region src/prediction-config/platform/views/grid/config/directory.ts
function it(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.symbol, {
		...t,
		configured: !0
	});
	for (let e of t) {
		let t = e.trim().toUpperCase();
		/^[A-Z0-9]{2,32}$/.test(t) && !n.has(t) && n.set(t, {
			symbol: t,
			enabled: !1,
			configured: !1
		});
	}
	return at([...n.values()], t);
}
function at(e, t, n = (e) => !!e.enabled) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = e.trim().toUpperCase();
		r.has(t) || r.set(t, r.size);
	}
	return [...e].sort((e, t) => Number(n(t)) - Number(n(e)) || (r.get(e.symbol) ?? 2 ** 53 - 1) - (r.get(t.symbol) ?? 2 ** 53 - 1) || e.symbol.localeCompare(t.symbol));
}
//#endregion
//#region src/prediction-config/platform/views/prediction/query.ts
var ot = (e, t) => e.includes("*") || e.includes(t), st = {
	direction: ["UP", "DOWN"],
	order_source: ["PLAYER", "MARKET_MAKER"],
	business_status: [
		"PENDING",
		"ACTIVE",
		"RESULT_READY",
		"SETTLED",
		"CANCELED"
	],
	fund_status: [
		"PENDING",
		"DEBITED",
		"SETTLE_PENDING",
		"SETTLED",
		"REFUND_PENDING",
		"REFUNDED",
		"UNKNOWN",
		"REJECTED",
		"MANUAL_REQUIRED"
	],
	result: [
		"PENDING",
		"WIN",
		"LOSE",
		"DRAW",
		"CANCELED"
	],
	sort_field: [
		"CREATED_AT",
		"SETTLED_AT",
		"STAKE",
		"FINAL_RETURN"
	],
	sort_direction: ["ASC", "DESC"]
};
st.result, st.sort_direction;
//#endregion
//#region src/prediction-config/submission-outcome.ts
function ct(e, t) {
	if (!e || typeof e != "object") return;
	let n = e, r = [n.control?.submission_outcome, n.detail?.control?.submission_outcome];
	if (r.includes("UNVERIFIED") || n.client_request_id !== void 0 && n.client_request_id !== t) return "unverified";
	if (r.includes("REJECTED")) return n.client_request_id === t ? "rejected" : "unverified";
}
//#endregion
//#region src/prediction-config/platform/views/grid/config/journal.ts
var lt = /^[1-9]\d*$/;
function ut(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function dt(e, t) {
	if (!e) throw Error(t);
}
function ft(e, t) {
	dt(Object.keys(e).length === t.length && t.every((t) => Object.hasOwn(e, t)), "PENDING_CORRUPT");
}
function pt(e, t, n) {
	function r(e) {
		if (e && typeof e == "object") {
			Object.freeze(e);
			for (let t of Object.values(e)) r(t);
		}
		return e;
	}
	function i(e, t) {
		return !!e && JSON.stringify(e) === JSON.stringify(t);
	}
	function a(n) {
		let i = n.getItem(e);
		if (i === null) return null;
		dt(i.length <= 32768, "PENDING_CORRUPT");
		let a;
		try {
			a = JSON.parse(i);
		} catch {
			throw Error("PENDING_CORRUPT");
		}
		return dt(ut(a), "PENDING_CORRUPT"), ft(a, [
			"schema",
			"operator_id",
			"command"
		]), dt(a.schema === 1 && typeof a.operator_id == "string" && lt.test(a.operator_id), "PENDING_CORRUPT"), t(a.command), r(a);
	}
	function o(n, r, o) {
		dt(lt.test(r), "IDENTITY_UNCONFIRMED"), dt(a(n) === null, "PENDING_EXISTS"), t(o);
		let s = {
			schema: 1,
			operator_id: r,
			command: JSON.parse(JSON.stringify(o))
		};
		n.setItem(e, JSON.stringify(s));
		let c = a(n);
		return dt(i(c, s), "PERSISTENCE_UNAVAILABLE"), c;
	}
	function s(e, n) {
		return dt(lt.test(e), "IDENTITY_UNCONFIRMED"), t(n), r({
			operator_id: e,
			command: structuredClone(n)
		});
	}
	function c(e, n, r, i) {
		return t(n.command), t(i), dt(n.operator_id === r && JSON.stringify(n.command) === JSON.stringify(i), "STALE_CONFIRMATION"), o(e, n.operator_id, n.command);
	}
	function l(e, t) {
		let n = a(e);
		return n ? n.operator_id === t ? {
			status: "bound",
			pending: n
		} : {
			status: "foreign",
			pending: n
		} : { status: "none" };
	}
	async function u(t, r, o, s) {
		dt(i(a(t), r), "PENDING_CHANGED");
		try {
			let c = await s(o === "recover" ? "save" : o, structuredClone(r.command));
			return n(c, r) ? (i(a(t), r) && t.removeItem(e), {
				status: "success",
				value: c
			}) : {
				status: "unknown",
				error: /* @__PURE__ */ Error("INVALID_RECEIPT")
			};
		} catch (n) {
			if ((ut(n) ? n.operation_status : void 0) === "FAILED" && (o === "save" || o === "recover" && ut(n) && n.error_code === "VERSION_CONFLICT")) {
				let o = i(a(t), r);
				return o && t.removeItem(e), {
					status: "rejected",
					error: n,
					journalCleared: o
				};
			}
			return {
				status: "unknown",
				error: n
			};
		}
	}
	return {
		readPending: a,
		persistPending: o,
		captureSaveReview: s,
		persistReviewedCommand: c,
		pendingForActor: l,
		attemptPending: u
	};
}
//#endregion
//#region src/prediction-config/grid-parameters.ts
var mt = [
	"parameters_available",
	"parameter_source",
	"stored_parameters",
	"global_parameters_source",
	"default_parameter_source",
	"default_global_parameters_source",
	"default_min_multiplier",
	"default_max_multiplier"
], ht = [
	"target_rtp",
	"min_multiplier",
	"max_multiplier",
	"min_order_amount",
	"max_order_amount"
], gt = (e) => !!e && typeof e == "object" && !Array.isArray(e), _t = (e) => {
	if (!e) throw Error("INVALID_GRID_CONFIGURATION");
}, vt = (e) => typeof e == "string" && /^[1-9][0-9]*$/.test(e) && (e.length < 19 || e.length === 19 && e <= "9223372036854775807");
function yt(e) {
	if (e === null) return null;
	_t(gt(e) && Object.keys(e).length === 3 && e.kind === "GLOBAL" && vt(e.version) && typeof e.effective_from_ms == "string" && /^[0-9]+$/.test(e.effective_from_ms));
	let t = e;
	return {
		kind: "GLOBAL",
		version: t.version,
		effective_from_ms: t.effective_from_ms
	};
}
function bt(e, t) {
	if (!mt.some((t) => t in e)) return;
	if (_t(mt.every((t) => t in e)), e.parameters_available === !1) throw Error("CONFIG_PARAMETERS_UNAVAILABLE");
	_t(e.parameters_available === !0 && [
		"GLOBAL",
		"SITE",
		"MERCHANT"
	].includes(String(e.parameter_source)) && ["GLOBAL", "SITE"].includes(String(e.default_parameter_source))), _t(gt(e.stored_parameters) && Object.keys(e.stored_parameters).length === 5 && ht.every((t) => t in e.stored_parameters));
	let n = e.stored_parameters, r = Object.fromEntries(ht.map((e) => [e, n[e] === null ? null : t(n[e])]));
	_t(Object.values(r).every((t) => e.parameter_source === "GLOBAL" ? t === null : t !== null));
	let i = yt(e.global_parameters_source), a = yt(e.default_global_parameters_source);
	return _t(e.parameter_source === "GLOBAL" == (i !== null) && e.default_parameter_source === "GLOBAL" == (a !== null)), _t(!i || !a || i.version === a.version), {
		parameters_available: !0,
		parameter_source: e.parameter_source,
		stored_parameters: r,
		global_parameters_source: i,
		default_parameter_source: e.default_parameter_source,
		default_global_parameters_source: a,
		default_min_multiplier: t(e.default_min_multiplier),
		default_max_multiplier: t(e.default_max_multiplier)
	};
}
function xt(e) {
	return e.global_parameters_source?.version ?? e.default_global_parameters_source?.version;
}
//#endregion
//#region src/prediction-config/platform/views/grid/config/model.ts
function St(e, t = !0) {
	let n = structuredClone(e);
	return t && n.layout?.editable && n.layout.price_decimals == null && (n.layout.price_decimals = 3), n;
}
var Ct = "grid.config.pending.v1", wt = /^(0|[1-9]\d*)(?:\.(\d+))?$/, Tt = /^[1-9]\d*$/, Et = /^[A-Z0-9]{2,32}$/, Dt = [
	"site_id",
	"symbol",
	"based_on_layout_version",
	"based_on_site_version",
	"client_request_id",
	"reason",
	"changes"
], Ot = [
	"config_id",
	"requested_agent_id",
	"agent_id",
	"inherited",
	"default_config_id",
	"default_version",
	"default_resolution_epoch",
	"default_enabled",
	"effective_enabled",
	"default_target_rtp",
	"default_min_order_amount",
	"default_max_order_amount"
], kt = [
	"based_on_config_id",
	"based_on_default_version",
	"based_on_default_resolution_epoch"
], At = [
	"price_band_width",
	"column_duration_seconds",
	"price_decimals"
], jt = [
	"enabled",
	"target_rtp",
	"min_multiplier",
	"max_multiplier",
	"min_order_amount",
	"max_order_amount"
];
function Mt(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function Y(e, t = "INVALID_GRID_CONFIGURATION") {
	if (!e) throw Error(t);
}
function Nt(e, t) {
	Y(Object.keys(e).length === t.length && Object.keys(e).every((e) => t.includes(e)), "PENDING_CORRUPT");
}
function Pt(e, t) {
	Y(typeof e == "string" && e.length <= 128 && wt.test(e), "INVALID_DECIMAL");
	let [n, r = ""] = e.split("."), i = n.replace(/^0+(?=\d)/, ""), a = r.replace(/0+$/, "");
	return Y(t === void 0 || a.length <= t, "INVALID_DECIMAL"), a ? i + "." + a : i;
}
function Ft(e) {
	let [t, n = ""] = Pt(e).split(".");
	return {
		whole: t,
		fraction: n
	};
}
function It(e, t) {
	let n = Ft(e), r = Ft(t);
	if (n.whole.length !== r.whole.length) return n.whole.length > r.whole.length ? 1 : -1;
	if (n.whole !== r.whole) return n.whole > r.whole ? 1 : -1;
	let i = Math.max(n.fraction.length, r.fraction.length), a = n.fraction.padEnd(i, "0"), o = r.fraction.padEnd(i, "0");
	return a === o ? 0 : a > o ? 1 : -1;
}
function Lt(e, t) {
	let { whole: n, fraction: r } = Ft(e), i = n + r, a = n.length + t, o;
	o = a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a);
	let [s, c = ""] = o.split("."), l = s.replace(/^0+(?=\d)/, "") || "0", u = c.replace(/0+$/, "");
	return u ? l + "." + u : l;
}
function Rt(e) {
	let t = Pt(e);
	return Y(It(t, "0") > 0 && It(t, "1") <= 0, "INVALID_RTP"), Lt(t, 2);
}
function zt(e) {
	let t = Pt(e);
	return Y(It(t, "0") > 0 && It(t, "100") < 0, "INVALID_RTP"), Lt(t, -2);
}
function Bt(e = globalThis.crypto) {
	Y(e && typeof e.getRandomValues == "function", "SECURE_RANDOM_UNAVAILABLE");
	let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	Y(t instanceof Uint8Array && t.length === 16, "SECURE_RANDOM_UNAVAILABLE"), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function Vt(e) {
	return Y(typeof e == "string" && Tt.test(e) && It(e, "25") <= 0, "INVALID_LAYOUT_DURATION"), e;
}
function Ht(e) {
	let t = Vt(e);
	return Y(It(t, "10") <= 0, "INVALID_LAYOUT_DURATION"), t;
}
function Ut(e, t) {
	let n = Pt(e, t);
	return Y(It(n, "0") > 0, "INVALID_LAYOUT_WIDTH"), n;
}
function Wt(e) {
	if (typeof e != "string") return !1;
	let t = /^(?:0|[1-9]\d*)\.(\d+)$/.exec(e)?.[1];
	return t !== void 0 && t.length > 8;
}
function Gt(e) {
	return Y(e === null || typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 18, "INVALID_LAYOUT_PRECISION"), e;
}
function Kt(e) {
	return Y(typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 8, "INVALID_LAYOUT_PRECISION"), e;
}
function qt(e, t) {
	t != null && Y((Pt(e).split(".")[1] ?? "").length <= t, "INVALID_LAYOUT_PRECISION");
}
function Jt(e, t) {
	Y(5 + (Number(e) + 1) * Number(t) <= 120, "INVALID_LAYOUT_HORIZON");
}
function Yt(e) {
	return Y(Mt(e), "INVALID_GRID_LAYOUT"), Nt(e, [
		"row_count",
		"column_count",
		"column_duration_seconds",
		"price_band_width",
		"effective_from_ms",
		"editable",
		"affected_site_ids",
		..."price_decimals" in e ? ["price_decimals"] : []
	]), Y([
		e.row_count,
		e.column_count,
		e.column_duration_seconds
	].every((e) => typeof e == "string" && e.length <= 128 && Tt.test(e)), "INVALID_GRID_LAYOUT"), Y(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_LAYOUT"), Y(typeof e.editable == "boolean", "INVALID_GRID_LAYOUT"), Y(Array.isArray(e.affected_site_ids) && e.affected_site_ids.every((e) => typeof e == "string" && e.length > 0 && e.length <= 64 && e.trim() === e), "INVALID_GRID_LAYOUT"), Y(new Set(e.affected_site_ids).size === e.affected_site_ids.length && (!e.editable || e.affected_site_ids.length > 0), "INVALID_GRID_LAYOUT"), {
		row_count: e.row_count,
		column_count: e.column_count,
		column_duration_seconds: e.column_duration_seconds,
		price_band_width: Ut(e.price_band_width),
		..."price_decimals" in e ? { price_decimals: Gt(e.price_decimals) } : {},
		effective_from_ms: e.effective_from_ms,
		editable: e.editable,
		affected_site_ids: [...e.affected_site_ids]
	};
}
function Xt(e, t, n = !1) {
	return !!(n && e.layout?.editable && t.layout && At.some((n) => e.layout[n] !== t.layout[n]));
}
function Zt(e) {
	Y(Mt(e), "INVALID_GRID_CONFIGURATION"), Nt(e, [
		"site_id",
		"symbol",
		"layout_version",
		"site_version",
		"effective_from_ms",
		"enabled",
		"target_rtp",
		"min_multiplier",
		"max_multiplier",
		"min_order_amount",
		"max_order_amount",
		..."layout" in e ? ["layout"] : [],
		..."config_id" in e ? Ot : [],
		...mt.filter((t) => t in e),
		..."availability_version" in e ? ["availability_version"] : []
	]), Y(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "INVALID_GRID_CONFIGURATION"), Y(typeof e.symbol == "string" && Et.test(e.symbol), "INVALID_GRID_CONFIGURATION"), Y([e.layout_version, e.site_version].every((e) => typeof e == "string" && Tt.test(e)), "INVALID_GRID_CONFIGURATION"), Y(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_CONFIGURATION"), Y(typeof e.enabled == "boolean", "INVALID_GRID_CONFIGURATION");
	let t = {
		site_id: e.site_id,
		symbol: e.symbol,
		layout_version: e.layout_version,
		site_version: e.site_version,
		effective_from_ms: e.effective_from_ms,
		enabled: e.enabled,
		target_rtp: Pt(e.target_rtp),
		min_multiplier: Pt(e.min_multiplier, 2),
		max_multiplier: Pt(e.max_multiplier, 2),
		min_order_amount: Pt(e.min_order_amount, 8),
		max_order_amount: Pt(e.max_order_amount, 8)
	};
	if (Y(It(t.target_rtp, "0") > 0 && It(t.target_rtp, "1") <= 0, "INVALID_GRID_CONFIGURATION"), Y(It(t.min_multiplier, "1") >= 0 && It(t.max_multiplier, t.min_multiplier) >= 0, "INVALID_GRID_CONFIGURATION"), Y(It(t.min_order_amount, "0") > 0 && It(t.max_order_amount, t.min_order_amount) >= 0, "INVALID_GRID_CONFIGURATION"), "config_id" in e) {
		for (let n of [
			"config_id",
			"default_config_id",
			"default_version",
			"default_resolution_epoch"
		]) Y(typeof e[n] == "string" && Tt.test(e[n]) && It(e[n], "9223372036854775807") <= 0), t[n] = e[n];
		Y(typeof e.requested_agent_id == "string" && /^(0|[1-9][0-9]*)$/.test(e.requested_agent_id) && It(e.requested_agent_id, "9223372036854775807") <= 0), Y(e.agent_id === null || e.agent_id === e.requested_agent_id && e.agent_id !== "0"), t.requested_agent_id = e.requested_agent_id, t.agent_id = e.agent_id;
		for (let n of [
			"inherited",
			"default_enabled",
			"effective_enabled"
		]) Y(typeof e[n] == "boolean"), t[n] = e[n];
		for (let n of [
			"default_target_rtp",
			"default_min_order_amount",
			"default_max_order_amount"
		]) t[n] = Pt(e[n]);
	}
	return "availability_version" in e && (Y(typeof e.availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.availability_version) && It(e.availability_version, "9223372036854775807") <= 0), t.availability_version = e.availability_version), Object.assign(t, bt(e, Pt)), "layout" in e && (t.layout = Yt(e.layout)), t;
}
function Qt(e, t, n) {
	let r = Zt(e);
	return Y(r.site_id === t && r.symbol === n, "INVALID_GRID_TARGET"), r;
}
function $t(e, t, n, r, i, a = !1) {
	if (Mt(e) && e.site_version === "0") return en(e, t, n, r, i, a);
	let o = Mt(e) && Mt(e.layout) ? e.layout.price_band_width : void 0, s = Mt(t) && Mt(t.layout) ? t.layout.price_band_width : void 0;
	Y(o === s || !Wt(s), "INVALID_LAYOUT_PRECISION");
	let c = Zt(e), l = Zt(t);
	Y(c.site_id === l.site_id && c.symbol === l.symbol, "INVALID_GRID_TARGET"), Y(typeof n == "string" && n.length <= 500 && n.trim().length > 0 && !n.includes("\0"), "INVALID_REASON"), Y(typeof r == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(r), "INVALID_REQUEST_ID"), Y(c.config_id && c.default_version && c.default_resolution_epoch, "CONFIG_IDENTITY_REQUIRED"), Y(Ot.every((e) => c[e] === l[e]), "INVALID_GRID_TARGET"), Y(JSON.stringify(bt(c, Pt)) === JSON.stringify(bt(l, Pt)), "INVALID_GRID_TARGET");
	let u = {};
	for (let e of jt) c[e] !== l[e] && (u[e] = l[e]);
	for (let e of At) c.layout?.[e] !== l.layout?.[e] && (Y(a && c.layout?.editable && l.layout, "FIELD_FORBIDDEN"), u[e] = l.layout[e]);
	if (c.requested_agent_id !== "0" && !(u.enabled === !1 && Object.keys(u).length === 1) && (Y(!l.enabled || c.default_enabled, "PLATFORM_LIMIT"), Y(It(l.target_rtp, c.default_target_rtp) <= 0 && It(l.min_order_amount, c.default_min_order_amount) >= 0 && It(l.max_order_amount, c.default_max_order_amount) <= 0, "PLATFORM_LIMIT")), At.some((e) => e in u)) {
		let e = c.layout;
		"price_decimals" in u && Kt(u.price_decimals), qt(l.layout.price_band_width, l.layout.price_decimals), Ut(u.price_band_width ?? e.price_band_width, 18), "column_duration_seconds" in u && Ht(u.column_duration_seconds);
		let t = Vt(u.column_duration_seconds ?? e.column_duration_seconds);
		Y(It(e.row_count, "10000") <= 0 && It(e.column_count, "10000") <= 0 && Number(e.row_count) * Number(e.column_count) <= 1e4, "INVALID_GRID_LAYOUT"), Jt(e.column_count, t);
	}
	if (!i && ("min_multiplier" in u || "max_multiplier" in u)) throw Error("FIELD_FORBIDDEN");
	return Y(Object.keys(u).length > 0, "EMPTY_CHANGES"), {
		site_id: c.site_id,
		symbol: c.symbol,
		based_on_layout_version: c.layout_version,
		based_on_site_version: c.site_version,
		based_on_config_id: c.config_id,
		...c.requested_agent_id === "0" && u.enabled === !0 && c.availability_version !== void 0 ? { based_on_availability_version: c.availability_version } : {},
		...xt(c) ? { based_on_global_version: xt(c) } : {},
		based_on_default_version: c.default_version,
		based_on_default_resolution_epoch: c.default_resolution_epoch,
		client_request_id: r,
		reason: n,
		changes: u
	};
}
function en(e, t, n, r, i, a) {
	Y(i && a && Mt(t) && e.site_id === t.site_id && e.symbol === t.symbol, "INVALID_GRID_TARGET"), Y(e.layout_version === t.layout_version && t.site_version === "0", "INVALID_GRID_TARGET"), e.layout_version === "0" && Mt(t.layout) && Y(!Wt(t.layout.price_band_width), "INVALID_LAYOUT_PRECISION");
	let o = Zt({
		...t,
		enabled: !1,
		site_version: "1",
		layout_version: e.layout_version === "0" ? "1" : e.layout_version
	}), s = { enabled: !1 };
	for (let e of jt) e !== "enabled" && (s[e] = o[e]);
	let c = [
		"row_count",
		"column_count",
		...At
	];
	if (e.layout_version === "0") {
		Y(o.layout, "INVALID_GRID_LAYOUT"), Ht(o.layout.column_duration_seconds);
		for (let e of c) e === "price_decimals" && o.layout.price_decimals == null || (s[e] = o.layout[e]);
		qt(o.layout.price_band_width, o.layout.price_decimals);
	} else {
		let t = e.layout;
		Y(Mt(t) && o.layout && c.every((e) => t[e] === o.layout[e]), "FIELD_FORBIDDEN");
	}
	let l = {
		site_id: o.site_id,
		symbol: o.symbol,
		based_on_layout_version: e.layout_version,
		based_on_site_version: "0",
		client_request_id: r,
		reason: n,
		changes: s
	};
	return tn(l), l;
}
function tn(e) {
	if (Y(Mt(e), "PENDING_CORRUPT"), Nt(e, [
		...Dt,
		..."based_on_config_id" in e ? kt : [],
		..."based_on_global_version" in e ? ["based_on_global_version"] : [],
		..."based_on_availability_version" in e ? ["based_on_availability_version"] : []
	]), "based_on_availability_version" in e && Y(typeof e.based_on_availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_availability_version) && It(e.based_on_availability_version, "9223372036854775807") <= 0 && Mt(e.changes) && e.changes.enabled === !0, "PENDING_CORRUPT"), "based_on_global_version" in e && Y(typeof e.based_on_global_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_global_version) && It(e.based_on_global_version, "9223372036854775807") <= 0, "PENDING_CORRUPT"), "based_on_config_id" in e) for (let t of kt) Y(typeof e[t] == "string" && Tt.test(e[t]) && It(e[t], "9223372036854775807") <= 0, "PENDING_CORRUPT");
	Y(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "PENDING_CORRUPT"), Y(typeof e.symbol == "string" && Et.test(e.symbol), "PENDING_CORRUPT");
	let t = e.based_on_site_version === "0";
	Y(typeof e.based_on_layout_version == "string" && (Tt.test(e.based_on_layout_version) || t && e.based_on_layout_version === "0"), "PENDING_CORRUPT"), Y(typeof e.based_on_site_version == "string" && (t || Tt.test(e.based_on_site_version)), "PENDING_CORRUPT"), Y(typeof e.client_request_id == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(e.client_request_id), "PENDING_CORRUPT"), Y(typeof e.reason == "string" && e.reason.length <= 500 && e.reason.trim().length > 0 && !e.reason.includes("\0"), "PENDING_CORRUPT");
	let n = [
		...jt,
		...At,
		...t ? ["row_count", "column_count"] : []
	];
	Y(Mt(e.changes) && Object.keys(e.changes).length > 0 && Object.keys(e.changes).every((e) => n.includes(e)), "PENDING_CORRUPT");
	for (let [t, n] of Object.entries(e.changes)) t === "enabled" ? Y(typeof n == "boolean", "PENDING_CORRUPT") : t === "row_count" || t === "column_count" ? Y(typeof n == "string" && /^[1-9]\d{0,4}$/.test(n), "INVALID_GRID_LAYOUT") : t === "price_decimals" ? Kt(n) : t === "price_band_width" ? Ut(n, 18) : t === "column_duration_seconds" ? Vt(n) : Pt(n, t.includes("order_amount") ? 8 : t.includes("multiplier") ? 2 : void 0);
	if (t) {
		Y(!("based_on_config_id" in e) && e.changes.enabled === !1, "PENDING_CORRUPT");
		let t = e.based_on_layout_version === "0";
		if (Nt(e.changes, [...jt, ...t ? [
			"row_count",
			"column_count",
			...At.filter((t) => t !== "price_decimals" || Object.prototype.hasOwnProperty.call(e.changes, t))
		] : []]), Zt({
			...Object.fromEntries(jt.map((t) => [t, e.changes[t]])),
			site_id: e.site_id,
			symbol: e.symbol,
			site_version: "1",
			layout_version: "1",
			effective_from_ms: "0"
		}), Y(It(e.based_on_layout_version, "9223372036854775807") <= 0, "PENDING_CORRUPT"), t) {
			let t = e.changes;
			Y(Number(t.row_count) * Number(t.column_count) <= 1e4, "INVALID_GRID_LAYOUT"), Ut(t.price_band_width, 8), Jt(t.column_count, t.column_duration_seconds);
		}
	}
}
function nn(e, t) {
	return Mt(e) ? e.operation_status === "SUCCEEDED" && typeof e.operation_id == "string" && Tt.test(e.operation_id) && e.site_id === t.command.site_id && e.symbol === t.command.symbol && typeof e.layout_version == "string" && Tt.test(e.layout_version) && typeof e.site_version == "string" && Tt.test(e.site_version) && typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms) && typeof e.changed == "boolean" && [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state)) : !1;
}
function rn(e) {
	return Mt(e) && e.error_code === "RECEIPT_UNCONFIRMED" && e.operation_status === "UNKNOWN";
}
var { readPending: an, persistPending: on, captureSaveReview: sn, persistReviewedCommand: cn, pendingForActor: ln, attemptPending: un } = pt(Ct, tn, nn), dn = class {
	generation = 0;
	controller;
	next(e) {
		this.controller?.abort();
		let t = ++this.generation, n = new AbortController();
		return this.controller = n, {
			signal: n.signal,
			current: (r) => t === this.generation && !n.signal.aborted && r === e
		};
	}
	close() {
		this.generation++, this.controller?.abort();
	}
}, fn = [
	"game_type",
	"symbol",
	"based_on_template_version"
], pn = {
	"config.save": [...fn, "platform_template"],
	"config.availability": [
		...fn,
		"action",
		"enabled"
	]
};
function mn(e, t) {
	let n = t;
	return e === "routing.prepare" || e === "routing.cancel" ? n?.change?.receipt : e === "routing.commit" ? n?.binding?.receipt : n?.receipt;
}
var hn = class {
	busy = !1;
	key;
	storage;
	action;
	constructor(e, t, n, r) {
		if (!t || !pn[n] || !r) throw Error("无法确认当前操作上下文");
		this.storage = e, this.action = n, this.key = `prediction:pending:${encodeURIComponent(t)}:${n}:${encodeURIComponent(r)}`;
	}
	read() {
		let e = this.storage.getItem(this.key);
		if (!e) return null;
		let t = JSON.parse(e);
		if (t.action !== this.action || !t.body || typeof t.body != "object" || !["submitting", "unverified"].includes(t.state) || t.attempted !== void 0 && typeof t.attempted != "boolean" || t.state === "submitting" && t.attempted === !1 || t.attemptGeneration !== void 0 && (!Number.isSafeInteger(t.attemptGeneration) || t.attemptGeneration < 0 || t.attempted === !1 && t.attemptGeneration !== 0 || t.attempted === !0 && t.attemptGeneration === 0 || t.state === "submitting" && t.attemptGeneration === 0)) throw Error("上次操作记录无法读取，请先核验处理结果");
		return this.validate(t.body), t;
	}
	validate(e) {
		let t = [
			...pn[this.action],
			"reason",
			"client_request_id",
			...this.action === "config.save" && e.action === "save_parameters" ? ["action"] : []
		];
		if (Object.keys(e).some((e) => !t.includes(e)) || typeof e.reason != "string" || !e.reason.trim() || e.reason.length > 500 || typeof e.client_request_id != "string" || !e.client_request_id || e.client_request_id.length > 128) throw Error("操作记录字段无效");
		if (pn[this.action].some((t) => !Object.hasOwn(e, t))) throw Error("操作记录缺少必要字段");
		let n = (t) => typeof e[t] == "string" && !!e[t].trim() && e[t].length <= 128;
		if (!["UP_DOWN", "HIGH_LOW"].includes(String(e.game_type)) || !n("symbol") || typeof e.based_on_template_version != "string" || !/^(0|[1-9]\d*)$/.test(e.based_on_template_version)) throw Error("配置操作记录无效");
		if (this.action === "config.availability") {
			if (e.action !== "set_enabled" || typeof e.enabled != "boolean") throw Error("开关操作记录无效");
		} else if (this.action === "config.save") {
			let t = e.platform_template;
			if (!["UP_DOWN", "HIGH_LOW"].includes(String(e.game_type)) || !n("symbol") || !t || (e.action === "save_parameters" ? Object.hasOwn(t, "enabled") : typeof t.enabled != "boolean") || !Array.isArray(t.rules)) throw Error("配置操作记录无效");
			let r = {
				game_type: e.game_type,
				symbol: e.symbol,
				based_on_template_version: e.based_on_template_version,
				enabled: t.enabled ?? !1,
				rules: structuredClone(t.rules)
			};
			if (r.game_type === "UP_DOWN") for (let e of r.rules) {
				let t = e.stake_tiers?.find((e) => !e.retired);
				t && (e.minimum_stake ??= t.minimum_stake, e.maximum_stake ??= t.maximum_stake);
			}
			if (We(r, t.enabled !== !0 && r.rules.every((e) => e.market_id === void 0 && (e.stake_tiers ?? []).every((e) => e.stake_tier_id === void 0))).length) throw Error("配置操作记录无效");
		}
	}
	begin(e, t = Bt()) {
		if (this.read()) throw Error("上次操作结果尚未确定，请先核验原操作");
		let n = JSON.parse(JSON.stringify({
			...e,
			client_request_id: t
		}));
		this.validate(n), this.storage.setItem(this.key, JSON.stringify({
			action: this.action,
			body: n,
			state: "unverified",
			attempted: !1,
			attemptGeneration: 0
		}));
	}
	ownsStoredIntent(e) {
		let t = this.read();
		return t !== null && JSON.stringify(t.body) === JSON.stringify(e.body);
	}
	async attempt(e) {
		if (this.busy) throw Error("操作正在提交");
		let t = this.read();
		if (!t) throw Error("没有待核验操作");
		let n = t.attempted !== !1, r = (t.attemptGeneration ?? 0) + 1;
		if (!Number.isSafeInteger(r)) throw Error("操作尝试记录无法继续核验");
		this.busy = !0;
		try {
			t.state = "submitting", t.attempted = !0, t.attemptGeneration = r, this.storage.setItem(this.key, JSON.stringify(t));
			let n = await e(structuredClone(t.body)), i = mn(this.action, n);
			if (typeof i?.operation_id != "string" || !i.operation_id || i.client_request_id !== t.body.client_request_id || i.result !== "OPERATION_RESULT_SUCCEEDED") throw Error("未收到可核验的成功回执");
			return this.ownsStoredIntent(t) && this.storage.removeItem(this.key), n;
		} catch (e) {
			let r = e, i = this.read();
			if (!i || JSON.stringify(i.body) !== JSON.stringify(t.body)) throw e;
			let a = ct(e, t.body.client_request_id), o = i.attemptGeneration === t.attemptGeneration, s = !n && a !== "unverified", c = this.action === "config.save" && r?.error_code === "ERROR_CODE_MARK_PRICE_UNAVAILABLE", l = s && (c || [
				"ERROR_CODE_INVALID_ARGUMENT",
				"ERROR_CODE_NOT_FOUND",
				"ERROR_CODE_CONFLICT",
				"ERROR_CODE_PERMISSION_DENIED",
				"ERROR_CODE_UNAUTHENTICATED"
			].includes(r?.error_code || ""));
			throw o && (a === "rejected" || l) ? this.storage.removeItem(this.key) : (i.state = "unverified", this.storage.setItem(this.key, JSON.stringify(i))), e;
		} finally {
			this.busy = !1;
		}
	}
}, gn = ["data-action"], _n = {
	key: 2,
	class: "pending-summary"
}, vn = { key: 0 }, yn = {
	key: 5,
	role: "status"
}, bn = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "WritePanel",
	props: {
		action: {},
		target: {},
		permission: {},
		hideButton: { type: Boolean },
		hideSuccess: { type: Boolean },
		hidePendingDetails: { type: Boolean },
		hideError: { type: Boolean },
		label: { default: "保存" },
		automaticReason: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		blocked: {
			type: Boolean,
			default: !1
		},
		newAllowed: {
			type: Boolean,
			default: !0
		},
		payload: {},
		send: {}
	},
	emits: [
		"success",
		"pending",
		"busy"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, l = Se(), u = a(() => ot(l.perms, r.permission)), p = b(""), m = b(""), h = b(""), g = b(!1), _ = b(null), ee = b(""), te = a(() => !!((_.value || r.newAllowed) && (m.value && !r.hideError || _.value && !r.hidePendingDetails || !_.value && !r.automaticReason || u.value && !r.hideButton || h.value && !r.hideSuccess))), re, y = 0;
		oe(g, (e) => i("busy", e), { flush: "sync" });
		function ie() {
			try {
				_.value = re?.read() ?? null, i("pending", !!_.value);
			} catch (e) {
				ee.value = Ae(e), m.value = ee.value;
			}
		}
		oe(() => [
			r.action,
			r.target,
			String(l.userInfo.id || "")
		], () => {
			if (y++, g.value = !1, p.value = "", m.value = "", h.value = "", ee.value = "", _.value = null, i("pending", !1), re = void 0, r.target) try {
				re = new hn(sessionStorage, String(l.userInfo.id || ""), r.action, r.target), ie();
			} catch (e) {
				ee.value = Ae(e), m.value = ee.value;
			}
		}, {
			immediate: !0,
			flush: "sync"
		});
		async function x() {
			if (g.value || r.blocked || !u.value || !re || ee.value) return;
			let e = re, t = y, n = String(l.userInfo.id || ""), a = r.action, o = r.target, s = r.send, c = () => t === y && re === e && n === String(l.userInfo.id || "") && a === r.action && o === r.target;
			m.value = "", h.value = "";
			try {
				if (!_.value) {
					if (r.disabled || !r.newAllowed) return;
					let t = r.automaticReason?.trim() || p.value.trim();
					if (!t) throw Error("请填写操作原因");
					e.begin({
						...r.payload(),
						reason: t
					}), ie();
				}
				g.value = !0;
				let t = await e.attempt(s);
				if (!c()) return;
				h.value = "操作已确认成功", p.value = "", i("success", t);
			} catch (e) {
				c() && (m.value = Ae(e));
			} finally {
				c() && (g.value = !1, ie());
			}
		}
		ne(() => {
			y++, i("busy", !1);
		});
		function S() {
			g.value || _.value || (h.value = "", ee.value || (m.value = ""));
		}
		return t({
			submit: x,
			success: h,
			error: m,
			clearFeedback: S
		}), (t, n) => te.value ? (v(), c("section", {
			key: 0,
			class: "prediction-write",
			"data-action": e.action
		}, [
			m.value && !e.hideError ? (v(), o(T(A), {
				key: 0,
				title: m.value,
				type: "error",
				closable: !1,
				"show-icon": ""
			}, null, 8, ["title"])) : s("", !0),
			_.value && !e.hidePendingDetails ? (v(), o(T(A), {
				key: 1,
				title: "上次操作结果尚未确定。核验将使用原操作内容，不会重复创建新的操作。",
				type: "warning",
				closable: !1
			})) : s("", !0),
			_.value && !e.hidePendingDetails ? (v(), c("div", _n, [d(" 操作号：" + C(_.value.body.client_request_id), 1), e.automaticReason ? s("", !0) : (v(), c("span", vn, " · 原因：" + C(_.value.body.reason), 1))])) : !_.value && !e.automaticReason ? (v(), o(T(L), {
				key: 3,
				label: "操作原因",
				required: ""
			}, {
				default: D(() => [f(T(z), {
					modelValue: p.value,
					"onUpdate:modelValue": n[0] ||= (e) => p.value = e,
					type: "textarea",
					rows: 2,
					maxlength: "500",
					"show-word-limit": "",
					placeholder: "请说明本次调整原因",
					disabled: g.value || e.disabled
				}, null, 8, ["modelValue", "disabled"])]),
				_: 1
			})) : s("", !0),
			u.value && !e.hideButton ? (v(), o(T(j), {
				key: 4,
				type: "primary",
				loading: g.value,
				disabled: g.value || e.blocked || !_.value && e.disabled || !!ee.value,
				onClick: x
			}, {
				default: D(() => [d(C(_.value ? "核验原操作" : e.label), 1)]),
				_: 1
			}, 8, ["loading", "disabled"])) : s("", !0),
			h.value && !e.hideSuccess ? (v(), c("p", yn, C(h.value), 1)) : s("", !0)
		], 8, gn)) : s("", !0);
	}
}), [["__scopeId", "data-v-e2bd32a3"]]), xn = (e = !1) => ({
	default_value: "",
	minimum_value: "",
	maximum_value: "",
	agent_editable: e
});
function Sn(e, t, n) {
	return {
		is_new: !0,
		game_type: e,
		symbol: t,
		based_on_template_version: n,
		enabled: !1,
		rules: (e === "UP_DOWN" ? Pe : Fe).map((t) => ({
			duration_seconds: t,
			enabled_by_default: !0,
			minimum_stake: xn(!0),
			maximum_stake: xn(!0),
			settlement_display_seconds: "10",
			price_rule: {
				max_age_milliseconds: "5000",
				late_arrival_grace_milliseconds: "500",
				price_decimals: 3
			},
			...e === "UP_DOWN" ? {
				bet_open_seconds: {
					default_value: "30",
					minimum_value: "30",
					maximum_value: "30",
					agent_editable: !1
				},
				target_payout_rate: xn(),
				minimum_odds: {
					default_value: "1",
					minimum_value: "1",
					maximum_value: "1",
					agent_editable: !1
				},
				maximum_odds: xn(),
				stake_tiers: [{
					enabled_by_default: !0,
					display_order: 1,
					minimum_stake: xn(!0),
					maximum_stake: xn(!0),
					retired: !1
				}]
			} : { fixed_odds: xn(!0) }
		}))
	};
}
function Cn(e, t, n) {
	let r = e?.configurations;
	if (!Array.isArray(r)) throw Error("配置列表格式异常，请重新加载");
	let i = "0", a, o = /* @__PURE__ */ new Set();
	for (let e of r) {
		if (!e || e.scope !== "CONFIG_SCOPE_PLATFORM" || typeof e.template_version != "string" || !/^[1-9]\d*$/.test(e.template_version) || BigInt(e.template_version) > 9223372036854775807n || !Array.isArray(e.rules) || !e.rules.length) throw Error("配置列表格式异常，请重新加载");
		if (i !== "0" && i !== e.template_version) throw Error("配置版本不一致，请重新加载");
		i = e.template_version;
		let r = e.rules[0];
		if (!r || !["GAME_TYPE_UP_DOWN", "GAME_TYPE_HIGH_LOW"].includes(r.game_type) || !/^[A-Z0-9]{2,32}$/.test(r.symbol) || e.rules.some((e) => !e || e.symbol !== r.symbol || e.game_type !== r.game_type)) throw Error("配置列表格式异常，请重新加载");
		let s = `${r.game_type}:${r.symbol}`;
		if (o.has(s)) throw Error("配置列表重复，请重新加载");
		o.add(s), r.game_type === `GAME_TYPE_${t}` && r.symbol === n && (a = e);
	}
	return {
		version: i,
		existing: a
	};
}
//#endregion
//#region src/prediction-config/platform/views/prediction/components/PredictionLoadingRegion.vue?vue&type=script&setup=true&lang.ts
var wn = ["inert", "aria-hidden"], Tn = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "PredictionLoadingRegion",
	props: {
		as: { default: "div" },
		hideContent: {
			type: Boolean,
			default: !1
		},
		loading: { type: Boolean },
		minHeight: { default: "280px" }
	},
	setup(e) {
		let t = e, n = b(!1), i;
		function a() {
			i !== void 0 && clearTimeout(i), i = void 0;
		}
		return oe(() => t.loading, (e) => {
			a(), n.value = !1, e && (i = setTimeout(() => {
				i = void 0, n.value = t.loading;
			}, 150));
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(a), (t, i) => (v(), o(S(e.as), {
			class: ee(["prediction-loading-region", { "is-loading": e.loading }]),
			style: te({ "--prediction-loading-min-height": e.minHeight }),
			"aria-busy": e.loading
		}, {
			default: D(() => [l("div", {
				class: ee(["prediction-loading-region__content", { "is-hidden": e.hideContent }]),
				inert: e.loading || void 0,
				"aria-hidden": e.hideContent || void 0
			}, [x(t.$slots, "default", {}, void 0, !0)], 10, wn), f(T(r), { visible: n.value }, null, 8, ["visible"])]),
			_: 3
		}, 8, [
			"class",
			"style",
			"aria-busy"
		]));
	}
}), [["__scopeId", "data-v-158e2d67"]]), En = { class: "prediction-help-copy" }, Dn = ["aria-label", "aria-expanded"], On = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "ParameterHelp",
	props: {
		label: {},
		content: {},
		helpLabel: {}
	},
	setup(e) {
		let t = e, n = b(!1), r = {
			下注开放时长: "场次开放后保持可下注的时间；倒计时结束立即封盘，不再接受新订单。本版固定为 30 秒。",
			目标返奖率: "例如 90% 表示平台按 90% 的理论返奖水平计算赔率。",
			最低赔率: "当前最低赔率用于接单校验，低于下限时无法受理；最终倍率以封盘为准。",
			最高赔率: "动态赔率不会高于此值。",
			固定赔率: "上涨和下跌使用相同赔率。用户下单时锁定当前周期的赔率，后续配置变更不影响历史订单。",
			单笔最小额: "用户创建一笔预测订单时允许输入的最低下注金额。",
			单笔最大额: "用户创建一笔预测订单时允许输入的最高下注金额。",
			最小下注金额: "用户创建一笔预测订单时允许输入的最低下注金额。",
			最大下注金额: "用户创建一笔预测订单时允许输入的最高下注金额。",
			周期: "用户选择的预测时长。不同周期独立配置；变更只影响新订单，历史订单保留原周期快照。",
			房间启用: "保存后控制当前房间是否接受本站新订单，已受理订单仍按原规则结算。"
		}, i = a(() => t.content ?? r[t.label] ?? "");
		return (t, r) => i.value ? (v(), o(T(B), {
			key: 0,
			visible: n.value,
			"onUpdate:visible": r[2] ||= (e) => n.value = e,
			trigger: "click",
			placement: "top",
			width: 300,
			title: e.label
		}, {
			reference: D(() => [l("button", {
				type: "button",
				class: "prediction-help-button",
				"aria-label": e.helpLabel ?? `${e.label}说明`,
				"aria-expanded": n.value,
				onClick: r[0] ||= k(() => {}, ["stop"]),
				onKeydown: r[1] ||= O(k((e) => n.value = !1, ["prevent"]), ["esc"])
			}, [f(T(R), null, {
				default: D(() => [f(T(U))]),
				_: 1
			})], 40, Dn)]),
			default: D(() => [l("p", En, C(i.value), 1)]),
			_: 1
		}, 8, ["visible", "title"])) : s("", !0);
	}
}), [["__scopeId", "data-v-c237af71"]]), kn = /^(0|[1-9][0-9]{0,35})(?:\.[0-9]{1,18})?$/;
function An(e, t, n, r = "0", i) {
	let a = [
		e,
		t,
		r,
		...i === void 0 ? [] : [i]
	];
	if (!a.every((e) => kn.test(e))) return null;
	let o = Math.max(...a.map((e) => e.split(".")[1]?.length ?? 0)), s = (e) => {
		let [t, n = ""] = e.split(".");
		return BigInt(t + n.padEnd(o, "0"));
	}, c = s(t), l = s(r), u = i === void 0 ? void 0 : s(i);
	if (c <= 0n || u !== void 0 && l > u) return null;
	let d = s(e) + BigInt(n) * c;
	d < l && (d = l), u !== void 0 && d > u && (d = u);
	let f = d.toString().padStart(o + 1, "0");
	if (!o) return f;
	let p = f.slice(-o).replace(/0+$/, "");
	return f.slice(0, -o) + (p ? "." + p : "");
}
function jn(e, t) {
	if (!/^(0|[1-9][0-9]*)(?:\.[0-9]*)?$/.test(e)) return e;
	let [n, r = ""] = e.split("."), i = n + r, a = n.length + t, [o, s = ""] = (a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a)).split("."), c = s.replace(/0+$/, "");
	return (o.replace(/^0+(?=\d)/, "") || "0") + (c ? "." + c : "");
}
//#endregion
//#region src/prediction-config/platform/views/prediction/components/DecimalInput.vue?vue&type=script&setup=true&lang.ts
var Mn = { class: "decimal-step-controls" }, Nn = ["aria-label", "disabled"], Pn = ["aria-label", "disabled"], Fn = /*#__PURE__*/ n(/* @__PURE__ */ p({
	inheritAttrs: !1,
	__name: "DecimalInput",
	props: {
		modelValue: {},
		step: { default: "1" },
		min: { default: "0" },
		max: {},
		unit: {},
		disabled: {
			type: Boolean,
			default: void 0
		},
		percentage: {
			type: Boolean,
			default: !1
		},
		inputComponent: {}
	},
	emits: ["update:modelValue", "input"],
	setup(t, { emit: n }) {
		let r = t, { messages: i } = e(), s = z, c = n, f = H(), p = b(r.percentage ? jn(r.modelValue, 2) : r.modelValue);
		oe(() => [r.modelValue, r.percentage], () => {
			r.percentage && jn(p.value, -2) === r.modelValue || (p.value = r.percentage ? jn(r.modelValue, 2) : r.modelValue);
		});
		let m = (e) => An(p.value, r.step, e, r.min, r.max), h = a(() => m(1)), _ = a(() => m(-1));
		function ee(e) {
			if (f.value) return;
			p.value = e;
			let t = r.percentage ? jn(e, -2) : e;
			c("update:modelValue", t), c("input", t);
		}
		function te(e) {
			if (f.value) return;
			let t = m(e);
			t !== null && t !== p.value && ee(t);
		}
		return (e, n) => (v(), o(S(t.inputComponent || T(s)), g({ class: "prediction-decimal-input" }, e.$attrs, {
			modelValue: p.value,
			disabled: T(f),
			inputmode: e.$attrs.inputmode || "decimal",
			"onUpdate:modelValue": ee,
			onKeydown: [n[4] ||= O(k((e) => te(1), ["prevent"]), ["up"]), n[5] ||= O(k((e) => te(-1), ["prevent"]), ["down"])]
		}), u({
			suffix: D(() => [l("span", Mn, [l("button", {
				type: "button",
				tabindex: "-1",
				"aria-label": T(i).input.increase,
				disabled: T(f) || h.value === null || h.value === p.value,
				onMousedown: n[0] ||= k(() => {}, ["prevent"]),
				onClick: n[1] ||= (e) => te(1)
			}, [...n[6] ||= [l("svg", {
				viewBox: "0 0 12 12",
				"aria-hidden": "true"
			}, [l("path", { d: "m3 7 3-3 3 3" })], -1)]], 40, Nn), l("button", {
				type: "button",
				tabindex: "-1",
				"aria-label": T(i).input.decrease,
				disabled: T(f) || _.value === null || _.value === p.value,
				onMousedown: n[2] ||= k(() => {}, ["prevent"]),
				onClick: n[3] ||= (e) => te(-1)
			}, [...n[7] ||= [l("svg", {
				viewBox: "0 0 12 12",
				"aria-hidden": "true"
			}, [l("path", { d: "m3 5 3 3 3-3" })], -1)]], 40, Pn)])]),
			_: 2
		}, [t.unit || e.$slots.append ? {
			name: "append",
			fn: D(() => [x(e.$slots, "append", {}, () => [d(C(t.unit), 1)], !0)]),
			key: "0"
		} : void 0]), 1040, [
			"modelValue",
			"disabled",
			"inputmode"
		]));
	}
}), [["__scopeId", "data-v-0c2a1894"]]), In = ["aria-label"], Ln = { class: "prediction-constraint__title" }, Rn = {
	key: 0,
	class: "constraint-description"
}, zn = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "constraint-editor",
	props: /*@__PURE__*/ h({
		title: {},
		description: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		agentLocked: {
			type: Boolean,
			default: !1
		},
		compact: {
			type: Boolean,
			default: !1
		},
		field: { default: "default_value" },
		percentage: {
			type: Boolean,
			default: !1
		},
		unit: { default: "" }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let n = e, r = E(e, "modelValue"), i = a({
			get: () => n.percentage ? Qe(r.value[n.field]) : r.value[n.field],
			set: (e) => {
				let t = r.value[n.field], i = n.percentage ? $e(e) : e;
				n.field === "default_value" && r.value.maximum_value === t && (n.agentLocked && r.value.minimum_value === t && (r.value.minimum_value = i), r.value.maximum_value = i), r.value[n.field] = i;
			}
		});
		return (n, r) => (v(), c("div", {
			class: ee(["prediction-constraint", { "is-compact": e.compact }]),
			role: "group",
			"aria-label": e.title
		}, [
			l("div", Ln, [d(C(e.title), 1), f(On, { label: e.title }, null, 8, ["label"])]),
			f(Fn, {
				"input-component": T(t),
				step: e.percentage ? "1" : "0.01",
				modelValue: i.value,
				"onUpdate:modelValue": r[0] ||= (e) => i.value = e,
				"aria-label": e.title,
				disabled: e.disabled
			}, u({ _: 2 }, [e.percentage || e.unit ? {
				name: "append",
				fn: D(() => [d(C(e.percentage ? "%" : e.unit), 1)]),
				key: "0"
			} : void 0]), 1032, [
				"input-component",
				"step",
				"modelValue",
				"aria-label",
				"disabled"
			]),
			e.description ? (v(), c("p", Rn, C(e.description), 1)) : s("", !0)
		], 10, In));
	}
}), [["__scopeId", "data-v-a22ded5a"]]), Bn = { class: "fixed-room-controls" }, Vn = ["aria-label"], Hn = [
	"data-room-choice",
	"aria-pressed",
	"onClick"
], Un = [
	"data-room-remove",
	"aria-label",
	"disabled",
	"onClick"
], Wn = {
	key: 0,
	class: "room-empty"
}, Gn = { class: "dialog-context" }, Kn = { class: "dialog-description" }, qn = { class: "dialog-note" }, Jn = { class: "dialog-label" }, Yn = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "FixedRoomControls",
	props: {
		rooms: {},
		selected: {},
		disabled: { type: Boolean },
		context: {},
		description: {},
		translate: { type: Function }
	},
	emits: ["select", "change"],
	setup(e, { emit: t }) {
		let n = e, r = (e, t) => ye(n.translate, e, t), u = t, p = a(() => n.rooms.filter((e) => e.present)), m = a(() => n.rooms.filter((e) => !e.present && e.allowed)), h = b(""), g = b(), _ = b(""), te = b("");
		function ne() {
			h.value = "", g.value = void 0, _.value = "";
		}
		function re(e) {
			n.disabled || !e.present || (te.value = n.context, g.value = e, h.value = "remove");
		}
		function y() {
			n.disabled || !m.value.length || (te.value = n.context, _.value = m.value[0].key, h.value = "add");
		}
		function x() {
			return !n.disabled && te.value === n.context;
		}
		function S() {
			let e = g.value?.key;
			h.value === "remove" && x() && n.rooms.some((t) => t.key === e && t.present) && u("change", e, !1), ne();
		}
		function ae() {
			h.value === "add" && x() && m.value.some((e) => e.key === _.value) && u("change", _.value, !0), ne();
		}
		return oe(() => n.context, ne, { flush: "sync" }), (t, n) => (v(), c("div", Bn, [
			l("div", {
				class: "room-tabs",
				role: "group",
				"aria-label": r("predictionPages.siteConfig.roomChoose")
			}, [(v(!0), c(i, null, ie(p.value, (t) => (v(), c("span", {
				key: t.key,
				class: ee(["room-tag", { active: e.selected === t.key }])
			}, [l("button", {
				type: "button",
				"data-room-choice": t.key,
				"aria-pressed": e.selected === t.key,
				onClick: (e) => u("select", t.key)
			}, C(t.label), 9, Hn), l("button", {
				type: "button",
				class: "room-remove",
				"data-room-remove": t.key,
				"aria-label": r("predictionPages.siteConfig.removeRoomLabel", { room: t.label }),
				disabled: e.disabled,
				onClick: (e) => re(t)
			}, "×", 8, Un)], 2))), 128)), f(T(j), {
				class: "room-add",
				"data-room-add": !0,
				disabled: e.disabled || !m.value.length,
				onClick: y
			}, {
				default: D(() => [d("＋ " + C(r("predictionPages.siteConfig.roomAdd")), 1)]),
				_: 1
			}, 8, ["disabled"])], 8, Vn),
			p.value.length ? s("", !0) : (v(), c("p", Wn, C(r("predictionPages.siteConfig.roomEmpty")), 1)),
			h.value ? (v(), o(T(P), {
				key: 1,
				"model-value": !0,
				title: h.value === "remove" ? r("predictionPages.siteConfig.roomRemoveTitle") : r("predictionPages.siteConfig.roomAdd"),
				width: "460px",
				"append-to-body": "",
				class: "prediction-room-dialog mm-ui",
				"close-on-click-modal": !1,
				"onUpdate:modelValue": ne
			}, {
				footer: D(() => [f(T(j), {
					"data-room-cancel": !0,
					onClick: ne
				}, {
					default: D(() => [d(C(r("predictionPages.cancel")), 1)]),
					_: 1
				}), h.value === "remove" ? (v(), o(T(j), {
					key: 0,
					type: "danger",
					"data-room-confirm": !0,
					disabled: e.disabled,
					onClick: S
				}, {
					default: D(() => [d(C(r("predictionPages.siteConfig.roomRemove")), 1)]),
					_: 1
				}, 8, ["disabled"])) : (v(), o(T(j), {
					key: 1,
					type: "primary",
					"data-room-add-confirm": !0,
					disabled: e.disabled || !_.value,
					onClick: ae
				}, {
					default: D(() => [d(C(r("predictionPages.siteConfig.roomConfirmAdd")), 1)]),
					_: 1
				}, 8, ["disabled"]))]),
				default: D(() => [h.value === "remove" ? (v(), c(i, { key: 0 }, [
					l("p", Gn, C(e.description) + " · " + C(p.value.find((e) => e.key === g.value?.key)?.label), 1),
					l("p", Kn, C(r("predictionPages.siteConfig.roomRemoveDescription")), 1),
					l("p", qn, C(r("predictionPages.siteConfig.roomRemoveNote")), 1)
				], 64)) : (v(), c(i, { key: 1 }, [l("label", Jn, C(r("predictionPages.siteConfig.roomPeriod")), 1), f(T(de), {
					modelValue: _.value,
					"onUpdate:modelValue": n[0] ||= (e) => _.value = e,
					placeholder: r("predictionPages.siteConfig.roomPlaceholder"),
					style: { width: "100%" },
					disabled: e.disabled
				}, {
					default: D(() => [(v(!0), c(i, null, ie(m.value, (e) => (v(), o(T(ue), {
						key: e.key,
						value: e.key,
						label: e.label
					}, null, 8, ["value", "label"]))), 128))]),
					_: 1
				}, 8, [
					"modelValue",
					"placeholder",
					"disabled"
				])], 64))]),
				_: 1
			}, 8, ["title"])) : s("", !0)
		]));
	}
}), [["__scopeId", "data-v-3996dd4d"]]), Xn = { class: "group-heading" }, Zn = { class: "field-caption" }, Qn = { class: "odds-fields" }, $n = ["data-room"], er = {
	key: 0,
	class: "rule-heading"
}, tr = { class: "group-heading" }, nr = { class: "group-heading" }, rr = { class: "group-heading" }, ir = { class: "two-fields" }, ar = {
	key: 2,
	class: "editor-footer"
}, or = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "edit",
	props: {
		inline: {
			type: Boolean,
			default: !1
		},
		externalSave: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["success", "close"],
	setup(e, { expose: n, emit: r }) {
		let { predictionConfigurationDetail: u, predictionConfigurationList: p, predictionConfigurationSave: m } = be().api, h = e, g = b(), _ = b(), te = b(!1), re = b();
		function y() {
			_.value?.submit();
		}
		function x() {
			re.value?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
		let ae = r, E = Se(), O = b(!1), k = b(!1), N = b(""), P = b(), se = b(!1), R = a(() => ot(E.perms, "prediction_config:edit")), z = b(""), le = b("UP_DOWN"), ue = b(""), B = a({
			get: () => P.value?.rules[0]?.price_rule.price_decimals ?? void 0,
			set: (e) => {
				if (!(!P.value || !R.value || !Ce.value.ready || se.value || te.value)) for (let t of P.value.rules) t.price_rule.price_decimals = e ?? null;
			}
		}), de = b("");
		oe(B, (e) => {
			Number.isNaN(e) || (de.value = e == null ? "" : String(e));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let H = a({
			get: () => de.value,
			set: (e) => {
				!P.value || !R.value || !Ce.value.ready || se.value || te.value || (de.value = e, B.value = e === "" ? void 0 : /^[0-8]$/.test(e) ? Number(e) : NaN);
			}
		}), U = b(!1), W = a(() => P.value?.game_type === "UP_DOWN" ? [...P.value.rules].sort((e, t) => Pe.indexOf(e.duration_seconds) - Pe.indexOf(t.duration_seconds)) : P.value?.rules ?? []), pe = a(() => W.value.filter((e) => e.enabled_by_default)), me = a(() => W.value.map((e) => ({
			key: e.duration_seconds,
			label: ke(e.duration_seconds, P.value?.game_type),
			present: e.enabled_by_default,
			allowed: !0
		}))), he = a(() => h.inline ? g.value?.enabled_by_default ? [g.value] : [] : pe.value);
		function G(e) {
			g.value = pe.value.find((t) => t.duration_seconds === e);
		}
		function ge(e, t) {
			if (!R.value || !Ce.value.ready || se.value || te.value) return;
			let n = W.value.find((t) => t.duration_seconds === e);
			!n || n.enabled_by_default === t || (n.enabled_by_default = t, g.value = t ? n : pe.value[0]);
		}
		let _e = b(0), ve = b(0), ye = b(""), K = b(""), q, xe = a(() => String(E.userInfo.id || "")), Ce = a(() => ({
			target: z.value,
			generation: _e.value,
			actor: ye.value,
			enabled: P.value?.enabled,
			roomDurations: pe.value.map((e) => e.duration_seconds),
			loading: k.value,
			pending: se.value,
			saving: te.value,
			saveError: _.value?.error || "",
			isNew: !!P.value?.is_new,
			dirty: !!(P.value && K.value && JSON.stringify(P.value) !== K.value),
			ready: !!(P.value && !k.value && !N.value && ve.value === _e.value && ye.value === xe.value && `${P.value.game_type}:${P.value.symbol}` === z.value)
		}));
		oe(P, () => {
			h.externalSave && !k.value && _.value?.clearFeedback();
		}, {
			deep: !0,
			flush: "sync"
		});
		function we(e, t) {
			let n = P.value;
			if (!n || !K.value || n.based_on_template_version !== e || !Ce.value.ready) return;
			let r = JSON.parse(K.value);
			n.based_on_template_version = r.based_on_template_version = t.template_version, t.rules[0]?.game_type === "GAME_TYPE_" + n.game_type && t.rules[0].symbol === n.symbol && (n.enabled = r.enabled = t.symbol_enabled), K.value = JSON.stringify(r);
		}
		oe(() => [
			xe.value,
			ot(E.perms, "prediction_config:lists"),
			R.value
		], () => {
			_e.value++, q?.abort(), k.value = !1;
		}, { flush: "sync" });
		function Te(e, t) {
			if (!e.rules.length || e.rules.some((e) => e.game_type !== `GAME_TYPE_${le.value}` || e.symbol !== ue.value)) throw Error("返回配置与当前币种或玩法不匹配，请重新加载");
			let n = g.value?.duration_seconds;
			P.value = He(e), U.value = !1, K.value = JSON.stringify(P.value), ve.value = t, ye.value = xe.value, g.value = pe.value.find((e) => e.duration_seconds === n) || pe.value[0];
		}
		async function Ee() {
			if (!ot(E.perms, "prediction_config:lists")) return;
			q?.abort(), q = new AbortController();
			let e = ++_e.value, t = le.value, n = ue.value;
			k.value = !0, N.value = "";
			try {
				if (U.value) {
					if (!R.value) throw Error("没有配置新增权限");
					let r = await p({}, q.signal);
					if (e !== _e.value) return;
					let i = Cn(r, t, n);
					return i.existing ? Te(i.existing, e) : (P.value = Sn(t, n, i.version), K.value = JSON.stringify(P.value), ve.value = e, ye.value = xe.value, g.value = pe.value[0]), e;
				}
				let r = await u({
					game_type: t,
					symbol: n
				}, q.signal);
				if (e === _e.value) return Te(r.configuration, e), e;
			} catch (t) {
				e === _e.value && (N.value = Ae(t));
			} finally {
				e === _e.value && (k.value = !1);
			}
		}
		async function De(e, t, n, r = !1) {
			if (le.value = e, ue.value = t, z.value = `${e}:${t}`, U.value = r, P.value = void 0, K.value = "", g.value = void 0, se.value = !1, O.value = !0, n && ot(E.perms, "prediction_config:lists")) {
				q?.abort();
				let e = ++_e.value;
				k.value = !1, N.value = "";
				try {
					return Te(n, e), e;
				} catch (e) {
					N.value = Ae(e);
					return;
				}
			}
			return await Ee();
		}
		function Oe() {
			if (!P.value) throw Error("请先加载配置");
			let e = We(w(P.value));
			if (e.length) throw Error(Ge(e, P.value.game_type, g.value?.duration_seconds || P.value.rules[0]?.duration_seconds || ""));
			let { client_request_id: t, reason: n, ...r } = Ue(w(P.value), "", "");
			return h.inline ? {
				...r,
				action: "save_parameters",
				platform_template: { rules: r.platform_template.rules }
			} : r;
		}
		async function je(e) {
			let t = await m(e), n = t.configuration;
			if (!n?.rules?.length || n.rules.some((t) => t.symbol !== e.symbol || t.game_type !== "GAME_TYPE_" + e.game_type) || !/^[1-9]\d*$/.test(n.template_version)) throw Error("保存回执与当前币种或玩法不符，请核验原操作");
			return {
				...t,
				priorVersion: e.based_on_template_version
			};
		}
		function Me(e) {
			ce.success("保存成功");
			let { configuration: t, priorVersion: n } = e;
			if (P.value && BigInt(P.value.based_on_template_version) > BigInt(t.template_version)) {
				Ee();
				return;
			}
			Te(t, _e.value), ae("success", t, n);
		}
		async function Ne() {
			k.value || se.value || te.value || await Ee();
		}
		return ne(() => {
			_e.value++, q?.abort();
		}), n({
			open: De,
			focusSave: x,
			saveConfig: y,
			editingState: Ce,
			appliedSwitch: we
		}), (n, r) => !e.inline || O.value ? (v(), o(S(e.inline ? "section" : T(F)), {
			key: 0,
			class: ee(["mm-ui", { "prediction-edit-inline": e.inline }]),
			modelValue: O.value,
			"onUpdate:modelValue": r[5] ||= (e) => O.value = e,
			"close-on-click-modal": !1,
			"destroy-on-close": "",
			size: "min(1080px,96vw)",
			title: "玩法配置",
			onClosed: r[6] ||= (e) => ae("close")
		}, {
			default: D(() => [
				N.value ? (v(), o(T(A), {
					key: 0,
					title: N.value,
					type: "error",
					closable: !1
				}, null, 8, ["title"])) : s("", !0),
				e.externalSave && Ce.value.saveError ? (v(), o(T(A), {
					key: 1,
					title: Ce.value.saveError,
					type: se.value ? "warning" : "error",
					closable: !1,
					"show-icon": ""
				}, null, 8, ["title", "type"])) : s("", !0),
				f(Tn, {
					loading: k.value,
					"hide-content": k.value && !P.value,
					"min-height": e.inline ? "0px" : "280px",
					class: "prediction-edit"
				}, {
					default: D(() => [l("div", {
						ref_key: "saveArea",
						ref: re,
						"data-config-save-area": "",
						class: ee(["config-save-area", { "config-save-area--external": e.externalSave }])
					}, [O.value && R.value ? (v(), o(bn, {
						key: 0,
						ref_key: "writeRef",
						ref: _,
						"hide-button": e.externalSave,
						"hide-success": "",
						"hide-pending-details": e.externalSave,
						"hide-error": e.externalSave,
						action: "config.save",
						target: z.value,
						permission: "prediction_config:edit",
						label: "保存配置",
						"automatic-reason": "通过总后台玩法配置页面保存配置",
						disabled: k.value || !Ce.value.ready,
						payload: Oe,
						send: je,
						onPending: r[0] ||= (e) => se.value = e,
						onBusy: r[1] ||= (e) => te.value = e,
						onSuccess: Me
					}, null, 8, [
						"hide-button",
						"hide-pending-details",
						"hide-error",
						"target",
						"disabled"
					])) : s("", !0)], 2), P.value ? (v(), c(i, { key: 0 }, [
						P.value.is_new ? (v(), o(T(A), {
							key: 0,
							title: "首次配置需填写全部五个周期的必填参数；保存后币种保持关闭。",
							type: "info",
							closable: !1
						})) : s("", !0),
						f(T(M), {
							shadow: "never",
							class: "room-config"
						}, {
							header: D(() => [l("div", Xn, [l("div", null, [l("h3", null, C(P.value.game_type === "UP_DOWN" ? "房间配置" : "周期配置"), 1), l("p", null, C(P.value.symbol) + " · " + C(P.value.game_type === "UP_DOWN" ? "涨跌预测" : "自选预测"), 1)]), e.inline ? s("", !0) : (v(), o(T(fe), {
								key: 0,
								modelValue: P.value.enabled,
								"onUpdate:modelValue": r[2] ||= (e) => P.value.enabled = e,
								disabled: !R.value || se.value || P.value.is_new,
								"active-text": "开放",
								"inactive-text": "停用"
							}, null, 8, ["modelValue", "disabled"]))])]),
							default: D(() => [l("div", Zn, C(P.value.game_type === "UP_DOWN" ? "支持房间" : "支持周期"), 1), f(Yn, {
								description: `${P.value.symbol} · ${P.value.game_type === "UP_DOWN" ? "涨跌预测" : "自选预测"}`,
								rooms: me.value,
								selected: g.value?.duration_seconds || "",
								disabled: !R.value || !Ce.value.ready || se.value || te.value,
								context: `${xe.value}:${z.value}:${_e.value}`,
								onSelect: G,
								onChange: ge
							}, null, 8, [
								"description",
								"rooms",
								"selected",
								"disabled",
								"context"
							])]),
							_: 1
						}),
						f(T(M), {
							shadow: "never",
							class: "config-group"
						}, {
							header: D(() => [...r[7] ||= [l("div", { class: "group-heading" }, [l("div", null, [l("h3", null, "价格精度"), l("p", null, "同一币种全部周期共用，变更只影响后续新场次或订单。")])], -1)]]),
							default: D(() => [f(T(I), { "label-position": "top" }, {
								default: D(() => [l("div", Qn, [f(T(L), { label: "价格小数位" }, {
									default: D(() => [f(Fn, {
										"input-component": T(t),
										modelValue: H.value,
										"onUpdate:modelValue": r[3] ||= (e) => H.value = e,
										min: "0",
										max: "8",
										step: "1",
										unit: "位",
										inputmode: "numeric",
										placeholder: "请输入 0～8 的整数",
										"aria-label": "价格小数位",
										disabled: !R.value || !Ce.value.ready || se.value || te.value
									}, null, 8, [
										"input-component",
										"modelValue",
										"disabled"
									])]),
									_: 1
								})])]),
								_: 1
							}), r[8] ||= l("p", { class: "group-note" }, "可设置 0～8 位，未配置时默认填入 3 位，保存后生效。按所选位数截断，不四舍五入；0 表示整数，旧订单保留原规则。", -1)]),
							_: 1
						}),
						f(T(I), {
							"label-position": "top",
							disabled: !R.value || se.value
						}, {
							default: D(() => [(v(!0), c(i, null, ie(he.value, (n, a) => (v(), c("section", {
								key: n.market_id || a,
								class: "rule",
								"data-room": n.duration_seconds
							}, [
								e.inline ? s("", !0) : (v(), c("div", er, [l("strong", null, C(T(ke)(n.duration_seconds, P.value.game_type)) + C(P.value.game_type === "UP_DOWN" ? "房间" : ""), 1)])),
								P.value.game_type === "UP_DOWN" ? (v(), o(T(M), {
									key: 1,
									shadow: "never",
									class: "config-group round-time-summary"
								}, {
									header: D(() => [l("div", tr, [l("div", null, [l("h3", null, " 场次时间 · " + C(T(ke)(n.duration_seconds, P.value.game_type)) + "房间 ", 1), r[9] ||= l("p", null, "每个场次的下注开放时间固定为 30 秒", -1)]), f(T(V), { size: "small" }, {
										default: D(() => [d(C(T(ke)(n.duration_seconds, P.value.game_type)), 1)]),
										_: 2
									}, 1024)])]),
									_: 2
								}, 1024)) : s("", !0),
								f(T(M), {
									shadow: "never",
									class: "config-group"
								}, {
									header: D(() => [l("div", nr, [l("div", null, [l("h3", null, " 赔率配置 · " + C(T(ke)(n.duration_seconds, P.value.game_type)), 1), l("p", null, C(P.value.game_type === "UP_DOWN" ? "上涨赔率 = 1 + 目标返奖率 × 下跌池 ÷（上涨池＋本次下注）；下跌赔率反向计算。下注期间为预计倍率，封盘后锁定最终倍率。" : "用户下单时按当前周期固定赔率锁定，订单存储赔率快照"), 1)]), f(T(V), {
										size: "small",
										effect: "plain"
									}, {
										default: D(() => [d(C(P.value.game_type === "UP_DOWN" ? "动态赔率" : "固定赔率"), 1)]),
										_: 1
									})])]),
									default: D(() => [l("div", { class: ee(["odds-fields", { "one-field": P.value.game_type === "HIGH_LOW" }]) }, [P.value.game_type === "HIGH_LOW" && n.fixed_odds ? (v(), o(zn, {
										key: 0,
										modelValue: n.fixed_odds,
										"onUpdate:modelValue": (e) => n.fixed_odds = e,
										compact: "",
										unit: "x",
										title: "固定赔率",
										description: "上涨和下跌使用相同赔率，且必须小于 2"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : s("", !0), P.value.game_type === "UP_DOWN" ? (v(), c(i, { key: 1 }, [n.target_payout_rate ? (v(), o(zn, {
										key: 0,
										modelValue: n.target_payout_rate,
										"onUpdate:modelValue": (e) => n.target_payout_rate = e,
										compact: "",
										"agent-locked": "",
										percentage: "",
										title: "目标返奖率",
										description: "例如 90%：按对方资金池的 90% 计算可分配收益，且必须小于 100%"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : s("", !0), n.maximum_odds ? (v(), o(zn, {
										key: 1,
										modelValue: n.maximum_odds,
										"onUpdate:modelValue": (e) => n.maximum_odds = e,
										compact: "",
										"agent-locked": "",
										unit: "x",
										title: "最高赔率",
										description: "最终结算倍率不高于此值"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : s("", !0)], 64)) : s("", !0)], 2)]),
									_: 2
								}, 1024),
								f(T(M), {
									shadow: "never",
									class: "config-group"
								}, {
									header: D(() => [l("div", rr, [l("div", null, [l("h3", null, " 下注限制 · " + C(T(ke)(n.duration_seconds, P.value.game_type)), 1), l("p", null, C(P.value.symbol) + " 当前" + C(P.value.game_type === "UP_DOWN" ? "房间" : "周期") + "的单笔下注范围 ", 1)]), f(T(V), { size: "small" }, {
										default: D(() => [d(C(T(ke)(n.duration_seconds, P.value.game_type)), 1)]),
										_: 2
									}, 1024)])]),
									default: D(() => [l("div", ir, [f(T(L), { label: "单笔最小额（USDT）" }, {
										label: D(() => [r[10] ||= d("单笔最小额（USDT）", -1), f(On, {
											label: "单笔最小额",
											content: "此房间允许的最低单笔下注额。商户可在总后台单笔范围内调整自己的最小额和最大额。"
										})]),
										default: D(() => [f(Fn, {
											"input-component": T(t),
											"aria-label": "单笔最小额",
											unit: "USDT",
											"model-value": n.minimum_stake.default_value,
											"onUpdate:modelValue": (e) => T(et)(n, "minimum_stake", e)
										}, null, 8, [
											"input-component",
											"model-value",
											"onUpdate:modelValue"
										])]),
										_: 2
									}, 1024), f(T(L), { label: "单笔最大额（USDT）" }, {
										label: D(() => [r[11] ||= d("单笔最大额（USDT）", -1), f(On, {
											label: "单笔最大额",
											content: "此房间允许的最高单笔下注额。修改生效后，对应房间的商户限额重置为总后台范围。"
										})]),
										default: D(() => [f(Fn, {
											"input-component": T(t),
											"aria-label": "单笔最大额",
											unit: "USDT",
											"model-value": n.maximum_stake.default_value,
											"onUpdate:modelValue": (e) => T(et)(n, "maximum_stake", e)
										}, null, 8, [
											"input-component",
											"model-value",
											"onUpdate:modelValue"
										])]),
										_: 2
									}, 1024)])]),
									_: 2
								}, 1024)
							], 8, $n))), 128))]),
							_: 1
						}, 8, ["disabled"])
					], 64)) : s("", !0)]),
					_: 1
				}, 8, [
					"loading",
					"hide-content",
					"min-height"
				]),
				N.value || !e.inline || Ce.value.dirty ? (v(), c("div", ar, [
					Ce.value.dirty ? (v(), o(T(j), {
						key: 0,
						"data-config-discard": !0,
						disabled: k.value || se.value || te.value,
						onClick: Ne
					}, {
						default: D(() => [...r[12] ||= [d("放弃修改并重新加载", -1)]]),
						_: 1
					}, 8, ["disabled"])) : s("", !0),
					N.value ? (v(), o(T(j), {
						key: 1,
						disabled: k.value,
						onClick: Ee
					}, {
						default: D(() => [...r[13] ||= [d("重试", -1)]]),
						_: 1
					}, 8, ["disabled"])) : s("", !0),
					e.inline ? s("", !0) : (v(), o(T(j), {
						key: 2,
						onClick: r[4] ||= (e) => O.value = !1
					}, {
						default: D(() => [...r[14] ||= [d("关闭", -1)]]),
						_: 1
					}))
				])) : s("", !0)
			]),
			_: 1
		}, 40, ["class", "modelValue"])) : s("", !0);
	}
}), [["__scopeId", "data-v-09646975"]]), sr = { class: "guide-title" }, cr = { class: "guide-subtitle" }, lr = { class: "guide-body" }, ur = { class: "guide-metrics" }, dr = { class: "guide-note" }, fr = { class: "guide-columns" }, pr = { class: "guide-example" }, mr = { class: "guide-formulas" }, hr = { class: "guide-example" }, gr = { class: "guide-note" }, _r = { class: "guide-equation" }, vr = { class: "guide-example" }, yr = { class: "guide-footer" }, br = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "GridGuide",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let { t } = Te(), n = (e) => t(`predictionPages.gridConfig.guide.${e}`), r = E(e, "modelValue"), s = a(() => [
			{
				title: n("volatilityTitle"),
				expression: "rₖ = ln(Pₖ ÷ Pₖ₋₁)\nσ = √[ Σ(rₖ − r̄)² ÷ (M − 1) ]",
				explanation: n("volatilityExplanation")
			},
			{
				title: n("levelsTitle"),
				expression: n("levelsExpression"),
				explanation: n("levelsExplanation")
			},
			{
				title: n("transitionTitle"),
				expression: "φ(z) = e^(−z²/2) ÷ √(2π)\nwᵢⱼ = φ[(yⱼ − yᵢ) ÷ σ] × Δy ÷ σ\nTᵢⱼ = wᵢⱼ ÷ Σⱼwᵢⱼ",
				explanation: n("transitionExplanation")
			},
			{
				title: n("propagationTitle"),
				expression: n("propagationExpression"),
				explanation: n("propagationExplanation")
			},
			{
				title: n("finalProbabilityTitle"),
				expression: n("finalProbabilityExpression"),
				explanation: n("finalProbabilityExplanation")
			}
		]);
		return (e, t) => (v(), o(T(P), {
			modelValue: r.value,
			"onUpdate:modelValue": t[1] ||= (e) => r.value = e,
			title: n("title"),
			width: "860px",
			class: "prediction-grid-guide mm-ui",
			"append-to-body": "",
			"destroy-on-close": ""
		}, {
			header: D(() => [l("h2", sr, C(n("title")), 1), l("p", cr, C(n("subtitle")), 1)]),
			footer: D(() => [l("div", yr, [l("span", null, C(n("summary")), 1), f(T(j), {
				type: "primary",
				onClick: t[0] ||= (e) => r.value = !1
			}, {
				default: D(() => [d(C(n("close")), 1)]),
				_: 1
			})])]),
			default: D(() => [l("div", lr, [
				l("div", ur, [
					l("article", null, [
						l("span", null, C(n("size")), 1),
						t[2] ||= l("strong", null, "10 × 10", -1),
						l("small", null, C(n("dimensions")), 1)
					]),
					l("article", null, [
						l("span", null, C(n("columnTime")), 1),
						l("strong", null, C(n("twoSeconds")), 1),
						l("small", null, C(n("cellWindow")), 1)
					]),
					l("article", null, [
						l("span", null, C(n("horizon")), 1),
						l("strong", null, C(n("twentySeconds")), 1),
						l("small", null, C(n("horizonHint")), 1)
					]),
					l("article", null, [
						l("span", null, C(n("placeOrder")), 1),
						l("strong", null, C(n("tapCell")), 1),
						l("small", null, C(n("oneOrder")), 1)
					])
				]),
				l("p", dr, C(n("exampleNotice")), 1),
				l("section", null, [l("header", null, [t[3] ||= l("b", null, "01", -1), l("div", null, [l("h3", null, C(n("axesTitle")), 1), l("p", null, C(n("axesIntro")), 1)])]), l("div", fr, [l("article", null, [l("h4", null, C(n("xAxis")), 1), l("p", null, C(n("xAxisDetail")), 1)]), l("article", null, [l("h4", null, C(n("yAxis")), 1), l("p", null, C(n("yAxisDetail")), 1)])])]),
				l("section", null, [
					l("header", null, [t[4] ||= l("b", null, "02", -1), l("div", null, [l("h3", null, C(n("hitTitle")), 1), l("p", null, C(n("hitIntro")), 1)])]),
					l("article", pr, [
						l("h4", null, C(n("example")), 1),
						l("p", null, C(n("sampleOrder")), 1),
						l("p", null, [f(T(V), { type: "success" }, {
							default: D(() => [d(C(n("hit")), 1)]),
							_: 1
						}), d(" " + C(n("priceInside")), 1)]),
						l("p", null, [f(T(V), { type: "success" }, {
							default: D(() => [d(C(n("hit")), 1)]),
							_: 1
						}), d(" " + C(n("priceCrosses")), 1)]),
						l("p", null, [f(T(V), { type: "danger" }, {
							default: D(() => [d(C(n("miss")), 1)]),
							_: 1
						}), d(" " + C(n("priceOutside")), 1)])
					]),
					l("p", null, C(n("hitWindow")), 1)
				]),
				l("section", null, [
					l("header", null, [t[5] ||= l("b", null, "03", -1), l("div", null, [l("h3", null, C(n("probabilityTitle")), 1), l("p", null, C(n("probabilityIntro")), 1)])]),
					l("ol", null, [
						l("li", null, [l("strong", null, C(n("spotStep")), 1), d(C(n("spotDetail")), 1)]),
						l("li", null, [l("strong", null, C(n("volatilityStep")), 1), d(C(n("volatilityDetail")), 1)]),
						l("li", null, [l("strong", null, C(n("simulateStep")), 1), d(C(n("simulateDetail")), 1)]),
						l("li", null, [l("strong", null, C(n("countStep")), 1), d(C(n("countDetail")), 1)])
					]),
					l("article", mr, [l("h4", null, [d(C(n("formulaTitle")) + " ", 1), l("small", null, C(n("timeUnit")), 1)]), (v(!0), c(i, null, ie(s.value, (e) => (v(), c("div", { key: e.title }, [
						l("h4", null, C(e.title), 1),
						l("pre", null, C(e.expression), 1),
						l("p", null, C(e.explanation), 1)
					]))), 128))]),
					l("article", hr, [
						l("h4", null, C(n("workedExample")), 1),
						l("p", null, C(n("stepExample")), 1),
						l("strong", null, C(n("sumExample")), 1),
						l("p", null, C(n("complementExample")), 1),
						l("p", null, C(n("futureCell")), 1)
					]),
					l("p", gr, C(n("probabilityNote")), 1)
				]),
				l("section", null, [
					l("header", null, [t[6] ||= l("b", null, "04", -1), l("div", null, [l("h3", null, C(n("oddsTitle")), 1), l("p", null, C(n("oddsIntro")), 1)])]),
					l("div", _r, C(n("oddsFormula")), 1),
					l("article", vr, [l("p", null, C(n("payoutExample")), 1), l("p", null, C(n("roundingExample")), 1)]),
					l("p", null, C(n("oddsBounds")), 1)
				]),
				l("section", null, [l("header", null, [t[7] ||= l("b", null, "05", -1), l("div", null, [l("h3", null, C(n("consistencyTitle")), 1), l("p", null, C(n("consistencyIntro")), 1)])]), l("ul", null, [
					l("li", null, [l("strong", null, C(n("markPrice")), 1), d(" " + C(n("markPriceDetail")), 1)]),
					l("li", null, [l("strong", null, C(n("lockOrder")), 1), d(" " + C(n("lockOrderDetail")), 1)]),
					l("li", null, [l("strong", null, C(n("dataGaps")), 1), d(" " + C(n("dataGapsDetail")), 1)])
				])])
			])]),
			_: 1
		}, 8, ["modelValue", "title"]));
	}
}), [["__scopeId", "data-v-a69fa48a"]]);
//#endregion
//#region src/prediction-config/platform/views/grid/config/creation.ts
function xr(e, t) {
	let n = e, r = (e) => typeof e == "string" && /^(0|[1-9]\d{0,18})$/.test(e) && It(e, "9223372036854775807") <= 0;
	if (!n || n.symbol !== t || !/^[A-Z0-9]{2,32}$/.test(t) || !r(n.site_id) || n.site_id === "0" || !r(n.layout_version)) throw Error("INVALID_GRID_TARGET");
	let i = n.layout_version === "0";
	if (i !== (n.layout === null)) throw Error("INVALID_GRID_LAYOUT");
	let a = i ? {
		row_count: "10",
		column_count: "10",
		column_duration_seconds: "",
		price_band_width: "",
		effective_from_ms: "0",
		editable: !0,
		affected_site_ids: [n.site_id]
	} : Yt({
		...n.layout,
		effective_from_ms: "0",
		editable: !1,
		affected_site_ids: [n.site_id]
	});
	return {
		site_id: n.site_id,
		symbol: t,
		layout_version: n.layout_version,
		site_version: "0",
		effective_from_ms: "0",
		enabled: !1,
		target_rtp: "",
		min_multiplier: "",
		max_multiplier: "",
		min_order_amount: "",
		max_order_amount: "",
		layout: a
	};
}
//#endregion
//#region src/prediction-config/platform/views/grid/config/index.vue?vue&type=script&setup=true&lang.ts
var Sr = {
	class: "grid-config mm-ui",
	"data-grid-config": "platform"
}, Cr = { key: 3 }, wr = {
	key: 5,
	class: "pending-bar"
}, Tr = { class: "pending-actions" }, Er = { class: "grid-layout" }, Dr = { class: "symbol-panel" }, Or = { class: "panel-heading" }, kr = {
	key: 1,
	class: "directory-error",
	role: "alert"
}, Ar = { class: "symbol-list" }, jr = ["disabled", "onClick"], Mr = {
	key: 0,
	class: "symbol-unconfigured"
}, Nr = { key: 2 }, Pr = { class: "config-panel" }, Fr = {
	key: 0,
	class: "config-heading"
}, Ir = { "data-config-updated-at": "" }, Lr = { key: 0 }, Rr = { class: "config-heading__actions" }, zr = { class: "grid-config__parameters" }, Br = { class: "parameter-card" }, Vr = {
	key: 0,
	class: "field-error",
	role: "alert"
}, Hr = {
	key: 0,
	class: "layout-notice"
}, Ur = {
	key: 0,
	class: "parameter-card",
	"data-price-precision": ""
}, Wr = { class: "parameter-card" }, Gr = { class: "parameter-card" }, Kr = { class: "parameter-heading" }, qr = { class: "parameter-description" }, Jr = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "index",
	setup(e, { expose: n }) {
		let { gridConfigSymbols: r, gridConfigCatalog: u, gridConfigCreation: p, gridConfigReceipt: m, gridConfigSite: h, saveGridConfig: g } = be().grid, _ = Ce(), te = Se(), re = (e) => te.perms.includes("*") || te.perms.includes(e), y = a(() => re("grid_config:read")), x = a(() => re("grid_config:save")), S = a(() => {
			let e = String(te.userInfo.id || "");
			return /^[1-9]\d*$/.test(e) ? e : "";
		}), ae = b([]), E = b(""), O = b(""), M = b(""), N = b(null), P = b(null), F = b(""), R = b("通过预测网格配置页面保存配置"), z = b(!1), B = b(!1), V = b(!1), H = b(!1), U = b(!1), W = b(""), pe = b(""), me = b("info"), he = b(null), G = b(!1), ge = b(""), _e = b(!1), ve = new dn(), ye = new dn(), K = new dn(), q, xe = 0, Te = a(() => y.value ? S.value ? "" : "无法确认当前操作人身份" : "当前账号没有预测网格配置查询权限"), Ee = a(() => ae.value.find((e) => e.site_id === E.value)), De = b([]), ke = b(""), Ae = a(() => it(Ee.value?.products ?? [], De.value)), je = a(() => {
			let e = M.value.trim().toUpperCase();
			return Ae.value.filter((t) => !e || t.symbol.includes(e));
		}), Me = a(() => N.value?.site_version === "0"), Ne = a(() => y.value && x.value && !!S.value && B.value && !ke.value && !V.value && !he.value && !G.value && !U.value);
		function Pe(e) {
			if (!e || !P.value) return !1;
			if (Me.value) return JSON.stringify(e) !== JSON.stringify(P.value) || F.value !== "";
			try {
				return Xt(e, P.value, !0) || Rt(e.target_rtp) !== F.value || [
					"enabled",
					"min_multiplier",
					"max_multiplier",
					"min_order_amount",
					"max_order_amount"
				].some((t) => e[t] !== P.value[t]);
			} catch {
				return !0;
			}
		}
		let Fe = a(() => Pe(N.value)), Ie = a(() => Pe(N.value ? St(w(N.value), x.value) : null)), Le = a(() => he.value ? he.value.operator_id === S.value ? "bound" : "foreign" : "none"), J = a(() => Le.value === "bound" ? he.value : null), Re = a(() => Le.value === "foreign"), ze = a(() => Ie.value || !!he.value || U.value), Be = a(() => y.value && x.value && (Me.value || !!Ee.value?.can_edit) && !!S.value && !!N.value && !he.value && !G.value && !H.value && !U.value), Ve = a(() => Be.value && !!N.value?.layout?.editable), He = a({
			get: () => {
				let e = P.value?.layout?.price_decimals;
				return e != null && (e <= 8 || Number.isNaN(e)) ? e : void 0;
			},
			set: (e) => {
				!Ve.value || !P.value?.layout || (P.value.layout.price_decimals = e ?? null, dt());
			}
		}), Ue = b("");
		oe(He, (e) => {
			Number.isNaN(e) || (Ue.value = e == null ? "" : String(e));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let We = a({
			get: () => Ue.value,
			set: (e) => {
				Ve.value && (Ue.value = e, He.value = e === "" ? void 0 : /^[0-8]$/.test(e) ? Number(e) : NaN);
			}
		}), Ge = a(() => !!Ve.value && !!P.value?.layout && N.value?.layout?.price_band_width !== P.value.layout.price_band_width && Wt(P.value.layout.price_band_width)), Ke = a(() => Be.value && (Me.value || !!Ee.value?.can_edit_limits)), qe = a(() => !!J.value && y.value && x.value && (J.value.command.based_on_site_version === "0" || ae.value.some((e) => e.site_id === J.value.command.site_id && e.can_edit && e.products.some((e) => e.symbol === J.value.command.symbol)))), Je = a(() => qe.value && B.value && !V.value && !H.value && !U.value && !G.value && !_e.value && ge.value === JSON.stringify(J.value));
		function Ye(e) {
			let t = e;
			return {
				INVALID_LAYOUT: "网格区间超出允许范围，请检查价格区间和每列时长后重试",
				LAYOUT_PRICE_UNAVAILABLE: "当前标记价暂不可用，请稍后刷新重试",
				LAYOUT_PRICE_READ_FAILED: "行情读取暂时失败，请稍后重试",
				INVALID_LAYOUT_DURATION: "横向格子区间必须为 1 至 10 的整数秒数",
				INVALID_LAYOUT_HORIZON: "横向格子区间过大，当前列数加起始等待时间后超出允许的报价时长",
				INVALID_LAYOUT_WIDTH: "纵向格子区间必须大于 0",
				INVALID_DECIMAL: "请输入有效的十进制数",
				INVALID_RTP: "目标返奖率必须大于 0 且小于 100%",
				INVALID_LAYOUT_PRECISION: "价格精度须为 0～8 位，格子区间须能以该精度精确表示",
				INVALID_GRID_LAYOUT: "网格区间返回格式不正确，请刷新后重试",
				FIELD_FORBIDDEN: "当前账号无权修改所选配置，请刷新后重试",
				CONFIG_IDENTITY_REQUIRED: "配置接口版本需要更新，请联系管理员完成本次升级",
				PLATFORM_LIMIT: "商户配置不能超出平台的开关、返奖率和金额范围",
				EMPTY_CHANGES: "配置没有实际变化，无需保存"
			}[t?.error_code || t?.message || ""] || [t?.message || "预测网格配置请求失败", t?.error_code].filter(Boolean).join(" · ");
		}
		let Xe = a(() => {
			let e = [N.value?.effective_from_ms, N.value?.layout?.effective_from_ms].filter((e) => typeof e == "string" && /^[1-9][0-9]*$/.test(e)).reduce((e, t) => BigInt(e) > BigInt(t) ? e : t, "0");
			return e === "0" ? "未提供" : Oe(e);
		});
		function Ze(e) {
			if (!e || !Array.isArray(e.sites)) throw Error("币种目录返回格式不正确");
			let t = /* @__PURE__ */ new Set();
			for (let n of e.sites) {
				if (!n || typeof n.site_id != "string" || !n.site_id || n.site_id.trim() !== n.site_id || typeof n.can_edit != "boolean" || typeof n.can_edit_limits != "boolean" || !Array.isArray(n.products) || t.has(n.site_id)) throw Error("币种目录返回格式不正确");
				t.add(n.site_id);
				let e = /* @__PURE__ */ new Set();
				for (let t of n.products) {
					if (!t || typeof t.symbol != "string" || !/^[A-Z0-9]{2,32}$/.test(t.symbol) || typeof t.enabled != "boolean" || e.has(t.symbol)) throw Error("币种目录返回格式不正确");
					e.add(t.symbol);
				}
			}
			return e.sites;
		}
		function Qe() {
			try {
				let e = ln(sessionStorage, S.value);
				he.value = e.pending ?? null, G.value = !1;
			} catch {
				G.value = !0, he.value = null;
			}
		}
		function $e() {
			return `${S.value}:${E.value}:${O.value}`;
		}
		function et() {
			ye.close(), N.value = null, P.value = null, F.value = "", R.value = "通过预测网格配置页面保存配置", H.value = !1;
		}
		async function tt(e) {
			if (ve.close(), K.close(), ge.value = "", B.value = !1, et(), ae.value = [], De.value = [], ke.value = "", E.value = "", O.value = "", M.value = "", W.value = "", pe.value = "", Qe(), Te.value || G.value) return;
			let t = ve.next(S.value);
			V.value = !0;
			try {
				let [n, i] = await Promise.allSettled([u(t.signal), r(t.signal)]);
				if (!t.current(S.value)) return;
				if (i.status === "fulfilled" && Array.isArray(i.value) && i.value.every((e) => typeof e == "string") ? De.value = i.value : ke.value = "通用币种目录暂不可用，当前仅显示已授权的网格配置。", n.status === "rejected") throw n.reason;
				ae.value = Ze(n.value), B.value = !0;
				let a = J.value ?? (e ? { command: e } : null), o = a && (a.command.based_on_site_version === "0" || ae.value.some((e) => e.site_id === a.command.site_id)) ? a.command.site_id : ae.value[0]?.site_id || "";
				E.value = o;
				let s = ae.value.find((e) => e.site_id === o), c = a && a.command.site_id === o && (a.command.based_on_site_version === "0" || s?.products.some((e) => e.symbol === a.command.symbol)) ? a.command.symbol : Ae.value.find((e) => e.configured)?.symbol || "";
				O.value = c, c && s?.products.some((e) => e.symbol === c) && (q = st());
			} catch (e) {
				t.current(S.value) && (W.value = Ye(e));
			} finally {
				t.current(S.value) && (V.value = !1);
			}
		}
		function nt(e) {
			ze.value || (et(), E.value = e, O.value = Ae.value.find((e) => e.configured)?.symbol || "", O.value && (q = st()));
		}
		function rt(e) {
			if (e === O.value && (N.value || H.value) || ze.value) return;
			let t = Ae.value.find((t) => t.symbol === e);
			!t || !t.configured && !Ne.value || (et(), W.value = "", O.value = e, q = t.configured ? st() : at());
		}
		async function at() {
			if (et(), !Ne.value || !O.value) return;
			let e = O.value, t = ye.next($e());
			H.value = !0;
			try {
				let n = await p(e, t.signal);
				if (!t.current($e()) || !x.value) return;
				let r = xr(n, e);
				N.value = r, P.value = St(r, x.value), H.value = !1, E.value = r.site_id;
			} catch (e) {
				t.current($e()) && (W.value = Ye(e));
			} finally {
				t.current($e()) && (H.value = !1);
			}
		}
		function ot() {
			!Me.value || he.value || U.value || (et(), O.value = "", pe.value = "");
		}
		async function st() {
			if (et(), !y.value || !E.value || !O.value) return;
			let e = E.value, t = O.value, n = $e(), r = ye.next(n);
			H.value = !0;
			try {
				let n = await h(e, t, r.signal);
				if (!r.current($e())) return;
				let i = Qt(n, e, t);
				N.value = i, P.value = St(i, x.value), F.value = Rt(i.target_rtp);
			} catch (e) {
				r.current($e()) && (W.value = Ye(e));
			} finally {
				r.current($e()) && (H.value = !1);
			}
		}
		function ct(e) {
			return e.symbol === O.value && P.value ? P.value.enabled : e.enabled;
		}
		function lt(e) {
			return !Ee.value?.products.some((t) => t.symbol === e.symbol) || !x.value || !Ee.value?.can_edit || H.value || U.value || !!he.value || G.value || Ie.value && e.symbol !== O.value;
		}
		async function ut(e, t) {
			typeof t != "boolean" || lt(e) || (e.symbol !== O.value && (rt(e.symbol), await q), P.value && P.value.symbol === e.symbol && !lt(e) && (P.value.enabled = t, dt()));
		}
		function dt() {
			pe.value = "";
		}
		async function ft() {
			if (!Be.value || !N.value || !P.value || !S.value) return;
			let e;
			try {
				e = $t(N.value, {
					...P.value,
					target_rtp: zt(F.value)
				}, R.value, Bt(), Me.value || !!Ee.value?.can_edit_limits, !0);
			} catch (e) {
				if (e instanceof Error && e.message === "EMPTY_CHANGES") {
					pe.value = "", ce.success("保存成功");
					return;
				}
				me.value = "warning", pe.value = Ye(e);
				return;
			}
			let t = sn(S.value, e), n = _t(), r = "price_band_width" in e.changes || "column_duration_seconds" in e.changes || "price_decimals" in e.changes, i = Me.value ? " 首次创建后保持关闭。" : r ? ` 公共网格区间修改将影响站点：${N.value.layout.affected_site_ids.join("、")}。` : "";
			try {
				await le.confirm(`确认保存 ${e.site_id} / ${e.symbol} 的 ${Object.keys(e.changes).length} 项修改？${i}`, "确认预测网格配置", {
					type: "warning",
					confirmButtonText: "确认保存",
					cancelButtonText: "取消"
				});
			} catch {
				return;
			}
			if (Qe(), !Be.value || !N.value || !P.value || n !== _t()) {
				me.value = "warning", pe.value = "确认期间账号、目标或编辑状态已变化，本次保存已取消";
				return;
			}
			let a;
			try {
				a = $t(N.value, {
					...P.value,
					target_rtp: zt(F.value)
				}, R.value, t.command.client_request_id, Me.value || !!Ee.value?.can_edit_limits, !0);
			} catch {
				me.value = "warning", pe.value = "确认期间账号、目标或编辑状态已变化，本次保存已取消";
				return;
			}
			let o;
			try {
				o = cn(sessionStorage, t, S.value, a), Qe();
			} catch (e) {
				if (e?.message === "STALE_CONFIRMATION") {
					me.value = "warning", pe.value = "确认期间账号、目标或编辑状态已变化，本次保存已取消";
					return;
				}
				G.value = !0;
				return;
			}
			ht(o, "save");
		}
		async function pt() {
			Qe(), !(!J.value || !qe.value || U.value || _e.value) && ht(J.value, "receipt");
		}
		async function mt() {
			if (Qe(), !Je.value || !J.value) return;
			let e = J.value;
			_e.value = !0;
			try {
				await le.confirm(`确认恢复 ${e.command.site_id} / ${e.command.symbol} 的原请求 ${e.command.client_request_id}？将沿用原编号和原参数；已提交则返回原回执，尚未提交则保存原配置，不使用当前页面的新修改。`, "恢复原配置请求", {
					type: "warning",
					confirmButtonText: "确认恢复",
					cancelButtonText: "取消"
				});
			} catch {
				return;
			} finally {
				_e.value = !1;
			}
			if (Qe(), !Je.value || JSON.stringify(e) !== JSON.stringify(J.value)) {
				me.value = "warning", pe.value = "确认期间账号、权限或原请求已变化，本次恢复已取消，请重新查询原操作回执";
				return;
			}
			await ht(e, "recover");
		}
		async function ht(e, t) {
			let n = ++xe, r = $e(), i = K.next(r);
			U.value = !0, ge.value = "", pe.value = "";
			try {
				let n = await un(sessionStorage, e, t, (e, t) => e === "save" ? g(t) : m(t));
				if (!i.current($e())) return;
				if (Qe(), n.status === "success") {
					let e = S.value;
					R.value = "通过预测网格配置页面保存配置", U.value = !1, await tt(), e === S.value && (me.value = "warning", pe.value = W.value ? "配置已保存；最新配置刷新失败，请手动刷新" : "", W.value || ce.success("保存成功"));
				} else if (t === "recover" && n.status === "rejected" && n.error?.error_code === "VERSION_CONFLICT") if (!n.journalCleared || he.value || G.value) me.value = "warning", pe.value = "旧请求已明确拒绝，但本机待确认记录已变化，请重新核对当前记录";
				else {
					let t = S.value;
					if (await tt(e.command), E.value && O.value && q && await q, t === S.value) {
						me.value = "warning";
						let t = E.value === e.command.site_id && O.value === e.command.symbol && ae.value.some((t) => t.site_id === e.command.site_id && t.products.some((t) => t.symbol === e.command.symbol));
						pe.value = "旧请求未生效，配置版本已变化；已清除旧待确认记录。" + (t ? W.value || !N.value ? "最新配置刷新失败，请手动刷新" : "请以当前配置为准" : `原目标当前不可见（${e.command.site_id} / ${e.command.symbol}），请核对权限和配置`);
					}
				}
				else me.value = n.status === "unknown" ? "warning" : "info", t === "receipt" && rn(n.error) && JSON.stringify(J.value) === JSON.stringify(e) ? (ge.value = JSON.stringify(e), pe.value = "未找到原操作回执，可使用原编号和原参数恢复请求") : t === "recover" ? pe.value = "恢复尚未确认，原请求已保留，请重新查询原操作回执 · " + Ye(n.error) : pe.value = n.status === "unknown" ? "原操作结果仍待确认，请使用原请求查询回执" : "保存已明确拒绝，可修正后重新提交 · " + Ye(n.error);
			} catch (e) {
				i.current($e()) && (Qe(), me.value = "warning", pe.value = "原操作结果仍待确认 · " + Ye(e));
			} finally {
				n === xe && (U.value = !1, Qe());
			}
		}
		async function gt() {
			if (!ze.value) return !0;
			try {
				return await le.confirm("当前有未保存修改或待确认操作，离开不会删除原记录。仍要离开吗？", "离开预测网格配置", { type: "warning" }), !0;
			} catch {
				return !1;
			}
		}
		function _t() {
			return JSON.stringify({
				operator: S.value,
				site: E.value,
				symbol: O.value,
				snapshot: N.value,
				draft: P.value,
				rtp: F.value,
				reason: R.value
			});
		}
		async function vt() {
			if (!U.value) {
				if (Ie.value) {
					let e = _t();
					try {
						await le.confirm("刷新会丢弃当前未保存修改，仍要刷新吗？", "刷新预测网格配置", { type: "warning" });
					} catch {
						return;
					}
					if (U.value || e !== _t()) {
						me.value = "warning", pe.value = "确认期间编辑状态已变化，本次刷新已取消";
						return;
					}
				}
				await tt();
			}
		}
		function yt(e) {
			ze.value && (e.preventDefault(), e.returnValue = "");
		}
		return oe(() => [
			S.value,
			y.value,
			x.value
		], () => tt(), { immediate: !0 }), we(gt), window.addEventListener("beforeunload", yt), ne(() => {
			ge.value = "", B.value = !1, ve.close(), ye.close(), K.close(), window.removeEventListener("beforeunload", yt);
		}), n({
			hasBlockingWork: ze,
			confirmLeave: gt,
			refresh: vt,
			loading: V
		}), (e, n) => (v(), c("section", Sr, [
			Te.value ? (v(), o(T(A), {
				key: 0,
				title: Te.value,
				type: "warning",
				closable: !1
			}, null, 8, ["title"])) : G.value ? (v(), o(T(A), {
				key: 1,
				title: "本机保存的待确认操作记录已损坏或不可用，请停止操作并联系管理员核验",
				type: "error",
				closable: !1
			})) : Re.value ? (v(), o(T(A), {
				key: 2,
				title: "检测到其他账号尚未确认的预测网格配置操作，当前账号不可覆盖，请切回原账号查询回执",
				type: "error",
				closable: !1
			})) : s("", !0),
			W.value ? (v(), c("div", Cr, [f(T(A), {
				title: W.value,
				type: "error",
				closable: !1
			}, null, 8, ["title"]), f(T(j), {
				loading: V.value || H.value,
				disabled: U.value || !!he.value,
				onClick: vt
			}, {
				default: D(() => [...n[16] ||= [d("重试", -1)]]),
				_: 1
			}, 8, ["loading", "disabled"])])) : s("", !0),
			pe.value ? (v(), o(T(A), {
				key: 4,
				title: pe.value,
				type: me.value,
				closable: !1
			}, null, 8, ["title", "type"])) : s("", !0),
			J.value ? (v(), c("div", wr, [l("div", null, [n[17] ||= l("strong", null, "原配置操作结果待确认", -1), l("small", null, C(J.value.command.site_id) + " · " + C(J.value.command.symbol) + " · " + C(J.value.command.client_request_id), 1)]), l("div", Tr, [f(T(j), {
				type: "warning",
				loading: U.value,
				disabled: !qe.value || _e.value,
				onClick: pt
			}, {
				default: D(() => [...n[18] ||= [d("查询原操作回执", -1)]]),
				_: 1
			}, 8, ["loading", "disabled"]), Je.value || _e.value ? (v(), o(T(j), {
				key: 0,
				type: "warning",
				disabled: !Je.value,
				onClick: mt
			}, {
				default: D(() => [...n[19] ||= [d("恢复原请求", -1)]]),
				_: 1
			}, 8, ["disabled"])) : s("", !0)])])) : s("", !0),
			f(Tn, {
				loading: V.value,
				"hide-content": V.value,
				"min-height": "0px",
				class: "grid-loading-workspace"
			}, {
				default: D(() => [l("div", Er, [l("aside", Dr, [
					l("div", Or, [n[20] ||= l("strong", null, "币种配置", -1), l("span", null, C(je.value.length) + " 条", 1)]),
					ae.value.length > 1 ? (v(), o(T(de), {
						key: 0,
						modelValue: E.value,
						"onUpdate:modelValue": n[0] ||= (e) => E.value = e,
						"aria-label": "选择站点",
						disabled: ze.value,
						onChange: nt
					}, {
						default: D(() => [(v(!0), c(i, null, ie(ae.value, (e) => (v(), o(T(ue), {
							key: e.site_id,
							label: e.site_id,
							value: e.site_id
						}, null, 8, ["label", "value"]))), 128))]),
						_: 1
					}, 8, ["modelValue", "disabled"])) : s("", !0),
					ke.value ? (v(), c("p", kr, [d(C(ke.value), 1), f(T(j), {
						link: "",
						type: "primary",
						disabled: ze.value,
						onClick: vt
					}, {
						default: D(() => [...n[21] ||= [d("重试", -1)]]),
						_: 1
					}, 8, ["disabled"])])) : s("", !0),
					f(T(t), {
						modelValue: M.value,
						"onUpdate:modelValue": n[1] ||= (e) => M.value = e,
						clearable: "",
						placeholder: "搜索交易对",
						"aria-label": "搜索交易对"
					}, null, 8, ["modelValue"]),
					l("div", Ar, [(v(!0), c(i, null, ie(je.value, (e) => (v(), c("div", {
						key: e.symbol,
						class: ee(["symbol-row", { active: e.symbol === O.value }])
					}, [
						l("button", {
							type: "button",
							class: "symbol-button",
							disabled: !e.configured && !Ne.value || ze.value && e.symbol !== O.value,
							onClick: (t) => rt(e.symbol)
						}, [f(T(_), { symbol: e.symbol }, null, 8, ["symbol"])], 8, jr),
						e.configured ? (v(), o(T(fe), {
							key: 1,
							"model-value": ct(e),
							disabled: lt(e),
							"aria-label": `${e.symbol} 开放配置`,
							onChange: (t) => ut(e, t)
						}, null, 8, [
							"model-value",
							"disabled",
							"aria-label",
							"onChange"
						])) : (v(), c("span", Mr, "未配置")),
						e.symbol === O.value && Fe.value ? (v(), c("small", Nr, "未保存")) : s("", !0)
					], 2))), 128)), !V.value && Ee.value && !je.value.length ? (v(), o(T(se), {
						key: 0,
						description: "当前站点没有已授权的预测网格产品",
						"image-size": 56
					})) : s("", !0)])
				]), l("main", Pr, [N.value && P.value ? (v(), c("header", Fr, [l("div", null, [
					l("h2", null, C(N.value.symbol) + " · 预测网格", 1),
					l("p", Ir, "更新时间 " + C(Xe.value), 1),
					Me.value || ae.value.length > 1 ? (v(), c("p", Lr, "当前站点：" + C(N.value.site_id), 1)) : s("", !0)
				]), l("div", Rr, [
					Me.value ? (v(), o(T(j), {
						key: 0,
						disabled: !!he.value || U.value,
						onClick: ot
					}, {
						default: D(() => [...n[22] ||= [d("取消新增", -1)]]),
						_: 1
					}, 8, ["disabled"])) : s("", !0),
					f(T(j), { onClick: n[2] ||= (e) => z.value = !0 }, {
						default: D(() => [...n[23] ||= [d("玩法说明", -1)]]),
						_: 1
					}),
					x.value ? (v(), o(T(j), {
						key: 1,
						type: "primary",
						loading: U.value,
						disabled: !Be.value || !Fe.value || Ge.value,
						onClick: ft
					}, {
						default: D(() => [...n[24] ||= [d("保存配置", -1)]]),
						_: 1
					}, 8, ["loading", "disabled"])) : s("", !0)
				])])) : s("", !0), f(Tn, {
					loading: H.value && !V.value,
					"hide-content": H.value && !N.value,
					"min-height": "0px",
					class: "grid-config__detail"
				}, {
					default: D(() => [!V.value && !H.value && !N.value && !O.value && !W.value ? (v(), o(T(se), {
						key: 0,
						description: Ne.value ? "请选择币种填写配置，首次保存后保持关闭" : "当前账号暂无已配置的产品"
					}, null, 8, ["description"])) : !V.value && !H.value && !W.value && Ee.value && !O.value ? (v(), o(T(se), {
						key: 1,
						description: "请选择交易对查看配置"
					})) : N.value && P.value ? (v(), c(i, { key: 2 }, [Me.value ? (v(), o(T(A), {
						key: 0,
						title: "请填写参数后保存，首次保存后保持关闭；确认配置后再单独开启。",
						type: "info",
						closable: !1
					})) : s("", !0), l("div", zr, [
						l("article", Br, [n[29] ||= l("header", { class: "parameter-heading" }, [l("h3", null, "网格区间配置"), l("p", { class: "parameter-description" }, "网格区间由平台按币种统一设置，修改后自动用于该币种下的商户交易。")], -1), P.value.layout ? (v(), c(i, { key: 0 }, [f(T(I), {
							"label-position": "top",
							class: "fields limit-fields",
							onSubmit: n[5] ||= k(() => {}, ["prevent"])
						}, {
							default: D(() => [f(T(L), { label: "纵向格子区间（USDT）" }, {
								label: D(() => [n[25] ||= d("纵向格子区间（USDT）", -1), f(On, {
									label: "纵向格子区间",
									content: "每个格子覆盖的价格区间宽度，最多保留 8 位小数。数值越大，每格覆盖的价格范围越宽；保存时会根据最新标记价检查安全范围。"
								})]),
								default: D(() => [f(Fn, {
									"input-component": T(t),
									modelValue: P.value.layout.price_band_width,
									"onUpdate:modelValue": n[3] ||= (e) => P.value.layout.price_band_width = e,
									disabled: !Ve.value,
									inputmode: "decimal",
									"aria-label": "纵向格子区间",
									onInput: dt
								}, {
									append: D(() => [...n[26] ||= [d("USDT", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								]), Ge.value ? (v(), c("small", Vr, "精度不规范，最多保留 8 位小数")) : s("", !0)]),
								_: 1
							}), f(T(L), { label: "横向格子区间（秒）" }, {
								label: D(() => [n[27] ||= d("横向格子区间（秒）", -1), f(On, {
									label: "横向格子区间",
									content: "每列格子覆盖的时间长度，可填 1 至 10 秒整数；全部列连同起始等待时间不能超过 120 秒。"
								})]),
								default: D(() => [f(Fn, {
									"input-component": T(t),
									modelValue: P.value.layout.column_duration_seconds,
									"onUpdate:modelValue": n[4] ||= (e) => P.value.layout.column_duration_seconds = e,
									disabled: !Ve.value,
									inputmode: "numeric",
									min: "1",
									max: "10",
									step: "1",
									"aria-label": "横向格子区间",
									onInput: dt
								}, {
									append: D(() => [...n[28] ||= [d("秒", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								])]),
								_: 1
							})]),
							_: 1
						}), N.value.layout?.editable ? s("", !0) : (v(), c("p", Hr, C(Me.value ? "该币种已有公共网格区间，首次创建将直接沿用。" : "当前账号无法修改该币种全部受影响站点的公共网格区间，仅可查看。"), 1))], 64)) : (v(), o(T(A), {
							key: 1,
							title: "当前接口未返回网格区间，请刷新后重试；暂不支持编辑网格区间。",
							type: "info",
							closable: !1
						}))]),
						P.value.layout ? (v(), c("article", Ur, [
							n[30] ||= l("header", { class: "parameter-heading" }, [l("h3", null, "价格精度"), l("p", { class: "parameter-description" }, "由平台按币种统一设置，保存后用于后续新订单。")], -1),
							f(T(I), {
								"label-position": "top",
								class: "fields odds-fields",
								onSubmit: n[7] ||= k(() => {}, ["prevent"])
							}, {
								default: D(() => [f(T(L), { label: "价格小数位" }, {
									default: D(() => [f(Fn, {
										"input-component": T(t),
										modelValue: We.value,
										"onUpdate:modelValue": n[6] ||= (e) => We.value = e,
										min: "0",
										max: "8",
										step: "1",
										unit: "位",
										inputmode: "numeric",
										"aria-label": "价格小数位",
										disabled: !Ve.value,
										placeholder: (N.value.layout?.price_decimals ?? 0) > 8 ? `当前 ${N.value.layout.price_decimals} 位` : "请输入 0～8 的整数"
									}, null, 8, [
										"input-component",
										"modelValue",
										"disabled",
										"placeholder"
									])]),
									_: 1
								})]),
								_: 1
							}),
							n[31] ||= l("p", { class: "precision-note" }, "可设置 0～8 位，未配置时默认填入 3 位，保存后生效。按所选位数截断，不四舍五入；0 表示整数，旧订单保留原规则。", -1)
						])) : s("", !0),
						l("article", Wr, [n[41] ||= l("header", { class: "parameter-heading" }, [l("h3", null, "赔率配置"), l("p", { class: "parameter-description" }, "命中概率由标记价、实时波动率及格子的价格和时间边界计算；格子赔率 = 目标返奖率 ÷ 命中概率")], -1), f(T(I), {
							"label-position": "top",
							class: "fields odds-fields",
							onSubmit: n[11] ||= k(() => {}, ["prevent"])
						}, {
							default: D(() => [
								f(T(L), { label: "目标返奖率" }, {
									label: D(() => [n[32] ||= d("目标返奖率", -1), f(On, {
										label: "目标返奖率",
										content: "例如 97%：命中概率为 20% 时，计算赔率为 4.85x。"
									})]),
									default: D(() => [f(Fn, {
										"input-component": T(t),
										modelValue: F.value,
										"onUpdate:modelValue": n[8] ||= (e) => F.value = e,
										disabled: !Be.value,
										inputmode: "decimal",
										"aria-label": "目标返奖率",
										onInput: dt
									}, {
										append: D(() => [...n[33] ||= [d("%", -1)]]),
										_: 1
									}, 8, [
										"input-component",
										"modelValue",
										"disabled"
									]), n[34] ||= l("small", null, "例如 97%：命中概率为 20% 时，计算赔率为 4.85x", -1)]),
									_: 1
								}),
								f(T(L), { label: "最低赔率" }, {
									label: D(() => [n[35] ||= d("最低赔率", -1), f(On, {
										label: "最低赔率",
										content: "当前币种报价允许的最低倍率。"
									})]),
									default: D(() => [f(Fn, {
										"input-component": T(t),
										modelValue: P.value.min_multiplier,
										"onUpdate:modelValue": n[9] ||= (e) => P.value.min_multiplier = e,
										step: "0.01",
										disabled: !Ke.value,
										inputmode: "decimal",
										"aria-label": "最低赔率",
										onInput: dt
									}, {
										append: D(() => [...n[36] ||= [d("x", -1)]]),
										_: 1
									}, 8, [
										"input-component",
										"modelValue",
										"disabled"
									]), n[37] ||= l("small", null, "计算赔率不会低于此值", -1)]),
									_: 1
								}),
								f(T(L), { label: "最高赔率" }, {
									label: D(() => [n[38] ||= d("最高赔率", -1), f(On, {
										label: "最高赔率",
										content: "当前币种报价允许的最高倍率。原型中超过此值的格子不可下注，不强制压低赔率；实际是否可下注以当前格子报价为准。"
									})]),
									default: D(() => [f(Fn, {
										"input-component": T(t),
										modelValue: P.value.max_multiplier,
										"onUpdate:modelValue": n[10] ||= (e) => P.value.max_multiplier = e,
										step: "0.01",
										disabled: !Ke.value,
										inputmode: "decimal",
										"aria-label": "最高赔率",
										onInput: dt
									}, {
										append: D(() => [...n[39] ||= [d("x", -1)]]),
										_: 1
									}, 8, [
										"input-component",
										"modelValue",
										"disabled"
									]), n[40] ||= l("small", null, "超过此值的格子不可下注，不强制压低赔率；以当前格子报价为准", -1)]),
									_: 1
								})
							]),
							_: 1
						})]),
						l("article", Gr, [l("header", Kr, [n[42] ||= l("h3", null, "下注限制", -1), l("p", qr, C(N.value.symbol) + " 每个格子生成一笔独立订单，限制作用于该币种全部网格订单", 1)]), f(T(I), {
							"label-position": "top",
							class: "fields limit-fields",
							onSubmit: n[14] ||= k(() => {}, ["prevent"])
						}, {
							default: D(() => [f(T(L), { label: "单笔最小额（USDT）" }, {
								label: D(() => [n[43] ||= d("单笔最小额（USDT）", -1), f(On, { label: "单笔最小额" })]),
								default: D(() => [f(Fn, {
									"input-component": T(t),
									modelValue: P.value.min_order_amount,
									"onUpdate:modelValue": n[12] ||= (e) => P.value.min_order_amount = e,
									disabled: !Be.value,
									inputmode: "decimal",
									"aria-label": "单笔最小额",
									onInput: dt
								}, {
									append: D(() => [...n[44] ||= [d("USDT", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								])]),
								_: 1
							}), f(T(L), { label: "单笔最大额（USDT）" }, {
								label: D(() => [n[45] ||= d("单笔最大额（USDT）", -1), f(On, { label: "单笔最大额" })]),
								default: D(() => [f(Fn, {
									"input-component": T(t),
									modelValue: P.value.max_order_amount,
									"onUpdate:modelValue": n[13] ||= (e) => P.value.max_order_amount = e,
									disabled: !Be.value,
									inputmode: "decimal",
									"aria-label": "单笔最大额",
									onInput: dt
								}, {
									append: D(() => [...n[46] ||= [d("USDT", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								])]),
								_: 1
							})]),
							_: 1
						})]),
						x.value ? s("", !0) : (v(), o(T(A), {
							key: 1,
							title: "当前账号只有预测网格配置查看权限",
							type: "info",
							closable: !1
						}))
					])], 64)) : s("", !0)]),
					_: 1
				}, 8, ["loading", "hide-content"])])])]),
				_: 1
			}, 8, ["loading", "hide-content"]),
			f(br, {
				modelValue: z.value,
				"onUpdate:modelValue": n[15] ||= (e) => z.value = e
			}, null, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-1acabdfd"]]), Yr = [
	[
		"target_rtp",
		"目标返奖率",
		"%"
	],
	[
		"min_multiplier",
		"最低赔率",
		"x"
	],
	[
		"max_multiplier",
		"最高赔率",
		"x"
	],
	[
		"min_order_amount",
		"单笔最小额",
		"USDT"
	],
	[
		"max_order_amount",
		"单笔最大额",
		"USDT"
	]
], Xr = /^[A-Z0-9]{2,32}$/, Zr = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Qr(e) {
	if (!e) throw Error("模板参数或版本无效");
}
function $r(e, t) {
	Qr(Zr(e) && Object.keys(e).length === t.length && t.every((t) => Object.hasOwn(e, t)));
}
function ei(e) {
	return typeof e == "string" && /^(0|[1-9]\d*)$/.test(e) && e.length <= 19 && BigInt(e) <= 9223372036854775807n;
}
function ti(e) {
	$r(e, Yr.map(([e]) => e));
	let t = {};
	for (let [n] of Yr) t[n] = Pt(e[n], n.includes("multiplier") ? 2 : n.includes("amount") ? 8 : void 0);
	Qr(It(t.target_rtp, "0") > 0 && It(t.target_rtp, "1") < 0), Qr(It(t.min_multiplier, "1") >= 0 && It(t.max_multiplier, t.min_multiplier) >= 0), Qr(It(t.min_order_amount, "0") > 0 && It(t.max_order_amount, t.min_order_amount) >= 0);
	let n = (e, t) => {
		let [n, r = ""] = e.split(".");
		return BigInt(n + r.padEnd(t, "0"));
	};
	return Qr(n(t.max_order_amount, 8) * n(t.max_multiplier, 2) <= 9223372036854775807n * 100n), t;
}
function ni(e, t) {
	Qr(Zr(e));
	let n = "availability_version" in e || "enabled" in e;
	$r(e, [
		"scope",
		"symbol",
		"global_version",
		"effective_from_ms",
		"parameters",
		"layout",
		...n ? ["availability_version", "enabled"] : []
	]), n && Qr(typeof e.enabled == "boolean" && ei(e.availability_version));
	let r = n ? {
		enabled: e.enabled,
		availability_version: e.availability_version
	} : {};
	Qr(e.scope === "GLOBAL" && e.symbol === t && Xr.test(t) && ei(e.global_version));
	let i = null;
	if (e.layout !== null) {
		let t = e.layout;
		$r(t, [
			"version",
			"row_count",
			"column_count",
			"column_duration_seconds",
			"price_band_width",
			"price_decimals"
		]), Qr(ei(t.version) && t.version !== "0" && typeof t.row_count == "string" && typeof t.column_count == "string" && typeof t.column_duration_seconds == "string"), Qr(t.price_decimals === null || typeof t.price_decimals == "number" && Number.isInteger(t.price_decimals) && t.price_decimals >= 0 && t.price_decimals <= 18), i = {
			version: t.version,
			row_count: t.row_count,
			column_count: t.column_count,
			column_duration_seconds: t.column_duration_seconds,
			price_band_width: Pt(t.price_band_width),
			price_decimals: t.price_decimals
		};
	}
	return e.global_version === "0" ? (Qr(e.parameters === null && e.effective_from_ms === null), {
		...r,
		scope: "GLOBAL",
		symbol: t,
		global_version: "0",
		effective_from_ms: null,
		parameters: null,
		layout: i
	}) : (Qr(ei(e.effective_from_ms) && e.effective_from_ms !== "0" && i !== null), {
		...r,
		scope: "GLOBAL",
		symbol: t,
		global_version: e.global_version,
		effective_from_ms: e.effective_from_ms,
		parameters: ti(e.parameters),
		layout: i
	});
}
function ri(e) {
	if (Qr(Zr(e) && typeof e.symbol == "string" && Xr.test(e.symbol)), Qr(typeof e.client_request_id == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(e.client_request_id)), Qr(typeof e.reason == "string" && e.reason.trim() && !e.reason.includes("\0") && new TextEncoder().encode(e.reason).length <= 500), e.action === "set_enabled") {
		$r(e, [
			"action",
			"symbol",
			"based_on_availability_version",
			"client_request_id",
			"reason",
			"enabled"
		]), Qr(typeof e.enabled == "boolean" && ei(e.based_on_availability_version));
		return;
	}
	Qr(e.action === void 0 || e.action === "save_parameters");
	let t = [
		"symbol",
		"based_on_global_version",
		"client_request_id",
		"reason",
		"changes",
		..."action" in e ? ["action"] : []
	];
	if (Zr(e) && "layout" in e) {
		t.push("layout", "based_on_layout_version"), Qr(ei(e.based_on_layout_version) && Zr(e.layout));
		let n = Object.keys(e.layout);
		Qr(n.length > 0 && n.every((e) => [
			"price_band_width",
			"column_duration_seconds",
			"price_decimals"
		].includes(e))), e.based_on_layout_version === "0" && Qr(n.length === 3), "price_decimals" in e.layout && Qr(typeof e.layout.price_decimals == "number" && Number.isInteger(e.layout.price_decimals) && e.layout.price_decimals >= 0 && e.layout.price_decimals <= 8), "column_duration_seconds" in e.layout && Qr(typeof e.layout.column_duration_seconds == "string" && /^(?:[1-9]|10)$/.test(e.layout.column_duration_seconds)), "price_band_width" in e.layout && Qr(It(Pt(e.layout.price_band_width, 8), "0") > 0);
	}
	$r(e, t), Qr(ei(e.based_on_global_version)), ti(e.changes);
}
function ii(e, t, n, r) {
	let i = ni(e, e.symbol), a = ti(t), o = {
		action: "save_parameters",
		...r ? {
			based_on_layout_version: i.layout?.version ?? "0",
			layout: r
		} : {},
		symbol: i.symbol,
		based_on_global_version: i.global_version,
		client_request_id: n,
		reason: "更新新建站点的默认网格参数",
		changes: a
	};
	return ri(o), o;
}
function ai(e, t) {
	if (!Zr(e) || e.scope !== "GLOBAL" || e.symbol !== t.command.symbol || e.operation_status !== "SUCCEEDED" || !ei(e.operation_id) || e.operation_id === "0" || typeof e.changed != "boolean" || !ei(e.global_version)) return !1;
	if (t.command.action === "set_enabled") return e.enabled !== t.command.enabled || !ei(e.availability_version) || !(ei(e.effective_from_ms) || !e.changed && e.effective_from_ms === null) ? !1 : BigInt(e.availability_version) - BigInt(t.command.based_on_availability_version) === (e.changed ? 1n : 0n) && [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state));
	if (!ei(e.effective_from_ms)) return !1;
	let n = BigInt(e.global_version) - BigInt(t.command.based_on_global_version);
	if (n < 0n || n > 1n) return !1;
	let r = 0n;
	return t.command.layout && (!ei(e.layout_version) || (r = BigInt(e.layout_version) - BigInt(t.command.based_on_layout_version), r < 0n || r > 1n)) ? !1 : e.changed === n + r > 0n && (e.changed ? [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state)) : e.cache_state === "NOT_REQUIRED");
}
var oi = pt("grid.config.global.pending.v1", ri, ai), si = {
	class: "grid-config mm-ui",
	"data-grid-config": "platform"
}, ci = {
	key: 2,
	class: "pending-bar"
}, li = { class: "grid-layout" }, ui = { class: "symbol-panel" }, di = { class: "panel-heading" }, fi = { class: "symbol-list" }, pi = ["disabled", "onClick"], mi = { class: "symbol-unconfigured" }, hi = { class: "config-panel" }, gi = {
	key: 0,
	class: "config-heading"
}, _i = { class: "config-heading__actions" }, vi = {
	key: 2,
	class: "grid-config__parameters"
}, yi = { class: "parameter-card" }, bi = { class: "parameter-card" }, xi = { class: "parameter-heading" }, Si = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "GlobalGridConfig",
	setup(e, { expose: n }) {
		let r = be().grid, u = r.globalTemplate, p = q(), m = Ce(), h = [{
			title: "赔率配置",
			fields: Yr.slice(0, 3)
		}, {
			title: "下注限制",
			fields: Yr.slice(3)
		}], g = (e) => p.context.permissions.includes("*") || p.context.permissions.includes(e), _ = a(() => p.context.operatorId), te = a(() => !!p.context.identityKey && /^[1-9]\d*$/.test(_.value) && g("grid_config:read")), re = a(() => te.value && g("grid_config:save")), y = b([]), x = b(""), S = b(""), w = a(() => y.value.filter((e) => e.symbol.includes(S.value.trim().toUpperCase()))), E = ae(null), O = {
			target_rtp: "0.97",
			min_multiplier: "1.02",
			max_multiplier: "20",
			min_order_amount: "1",
			max_order_amount: "3000"
		}, M = b({ ...O }), N = b({
			price_band_width: "",
			column_duration_seconds: "",
			price_decimals: "3"
		}), P = b(!1), F = b(!1), R = b(!1), z = b(""), ue = b(!1), B = b(!1), de = ae(null), V = (e) => ({
			price_band_width: e.layout?.price_band_width ?? "",
			column_duration_seconds: e.layout?.column_duration_seconds ?? "",
			price_decimals: String(e.layout?.price_decimals ?? 3)
		}), H = a(() => !!E.value && (JSON.stringify(N.value) !== JSON.stringify(V(E.value)) || Yr.some(([e]) => M.value[e] !== (E.value?.parameters ?? O)[e]))), U = a(() => !re.value || F.value || !!de.value || B.value), W = 0, pe;
		function me() {
			try {
				let e = oi.pendingForActor(sessionStorage, _.value);
				de.value = e.pending ?? null, B.value = e.status === "foreign", B.value && (z.value = "请切回原账号核对尚未确认的模板操作。");
			} catch {
				de.value = null, B.value = !0, z.value = "无法读取待确认操作，请先核对原请求。";
			}
		}
		function he() {
			return W++, pe?.abort(), pe = new AbortController(), W;
		}
		async function G(e) {
			let t = he();
			F.value = !0, R.value = !1, z.value = "", x.value = e, E.value = null;
			try {
				let n = ni(await u.detail(e, pe.signal), e);
				if (t !== W) return;
				E.value = n, M.value = { ...n.parameters ?? O }, N.value = V(n);
				let r = y.value.find((t) => t.symbol === e);
				r && Object.assign(r, {
					configured: n.parameters !== null,
					enabled: n.enabled,
					availability_version: n.availability_version
				});
			} catch {
				t === W && (R.value = !0, z.value = "读取平台模板失败，请重试。");
			} finally {
				t === W && (F.value = !1);
			}
		}
		async function ge() {
			if (!te.value || H.value || F.value || (me(), de.value || B.value)) return;
			let e = he();
			F.value = !0, z.value = "", R.value = !1;
			try {
				let [t, n] = await Promise.all([u.catalog(pe.signal), r.gridConfigSymbols(pe.signal)]);
				if (e !== W) return;
				let i = new Map(t.products.map((e) => [e.symbol, e]));
				y.value = [.../* @__PURE__ */ new Set([...n, ...i.keys()])].filter((e) => /^[A-Z0-9]{2,32}$/.test(e)).map((e) => i.get(e) ?? {
					symbol: e,
					configured: !1
				});
				let a = y.value.find((e) => e.symbol === x.value) ?? y.value[0];
				a && await G(a.symbol);
			} catch {
				e === W && (R.value = !0, z.value = "读取平台币种目录失败，请重试。");
			} finally {
				e === W && (F.value = !1);
			}
		}
		async function _e() {
			if (F.value || de.value) return !1;
			if (!H.value) return !0;
			try {
				return await le.confirm("放弃未保存的配置？", "离开配置"), !0;
			} catch {
				return !1;
			}
		}
		async function ve(e) {
			e !== x.value && await _e() && await G(e);
		}
		function ye() {
			let e = E.value, t = V(e), n = {};
			for (let r of ["price_band_width", "column_duration_seconds"]) {
				if (!N.value[r].trim()) throw Error(r === "price_band_width" ? "请填写纵向格子区间" : "请填写横向格子区间");
				(!e.layout || t[r] !== N.value[r]) && (n[r] = N.value[r]);
			}
			if (!e.layout || t.price_decimals !== N.value.price_decimals) {
				if (!/^[0-8]$/.test(N.value.price_decimals)) throw Error("价格小数位须为 0～8 的整数");
				n.price_decimals = Number(N.value.price_decimals);
			}
			return Object.keys(n).length ? n : void 0;
		}
		async function K() {
			if (!(U.value || !E.value)) {
				try {
					for (let [e, t] of Yr) if (!M.value[e].trim()) throw Error("请填写" + t);
					xe(ii(E.value, M.value, Bt(), ye()));
				} catch (e) {
					z.value = e instanceof Error ? e.message : "请核对模板参数";
					return;
				}
				await Te("save");
			}
		}
		function xe(e) {
			let t = oi.captureSaveReview(_.value, e);
			de.value = oi.persistReviewedCommand(sessionStorage, t, _.value, e);
		}
		async function Se(e, t) {
			if (!(U.value || typeof t != "boolean" || !e.availability_version || !e.configured && t)) {
				try {
					xe({
						action: "set_enabled",
						symbol: e.symbol,
						based_on_availability_version: e.availability_version,
						client_request_id: Bt(),
						reason: "通过总后台设置网格币种开关",
						enabled: t
					});
				} catch (e) {
					z.value = e instanceof Error ? e.message : "无法保全开关操作";
					return;
				}
				await Te("save");
			}
		}
		async function Te(e) {
			if (me(), F.value || !de.value || B.value || !re.value) return;
			let t = de.value, n = W;
			F.value = !0, ue.value = !1;
			try {
				let r = await oi.attemptPending(sessionStorage, t, e, (e, t) => e === "save" ? u.save(t) : u.receipt(t));
				if (n !== W) return;
				if (me(), t.command.action === "set_enabled" && r.status === "success" && y.value.length) {
					let e = y.value.find((e) => e.symbol === t.command.symbol), n = {
						enabled: r.value.enabled,
						availability_version: r.value.availability_version
					};
					e && Object.assign(e, n), E.value?.symbol === t.command.symbol && (E.value = {
						...E.value,
						...n
					}), z.value = "";
				} else r.status === "rejected" && r.journalCleared && y.value.length && t.command.action === "set_enabled" ? z.value = r.error instanceof Error ? r.error.message : "开关未生效，请重新读取币种配置。" : r.status === "success" || r.status === "rejected" && r.journalCleared ? (r.status === "success" && ce.success("保存成功"), F.value = !1, E.value = null, x.value = t.command.symbol, await ge(), r.status === "rejected" && (z.value = "保存未生效，请核对最新配置后再提交。")) : (ue.value = e === "receipt" && rn(r.error), z.value = r.error instanceof Error ? "保存结果待确认：" + r.error.message + "。请先查询原操作回执。" : "保存结果待确认，请先查询原操作回执。");
			} catch {
				n === W && (z.value = "保存结果待确认，请先查询原操作回执。");
			} finally {
				n === W && (F.value = !1);
			}
		}
		return oe(() => [
			_.value,
			p.context.identityKey,
			te.value,
			re.value
		], () => {
			he(), F.value = !1, E.value = null, y.value = [], x.value = "", z.value = "", de.value = null, B.value = !1, te.value && ge();
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(he), we(_e), n({
			confirmLeave: _e,
			refresh: ge
		}), (e, n) => (v(), c("section", si, [
			z.value ? (v(), o(T(A), {
				key: 0,
				title: z.value,
				type: "warning",
				closable: !1
			}, null, 8, ["title"])) : s("", !0),
			te.value ? s("", !0) : (v(), o(T(A), {
				key: 1,
				title: "当前账号没有预测网格配置查询权限",
				type: "warning",
				closable: !1
			})),
			de.value ? (v(), c("div", ci, [
				l("strong", null, C(de.value.command.symbol) + " 配置结果待确认", 1),
				f(T(j), {
					disabled: F.value || !re.value,
					onClick: n[0] ||= (e) => Te("receipt")
				}, {
					default: D(() => [...n[11] ||= [d("查询原操作回执", -1)]]),
					_: 1
				}, 8, ["disabled"]),
				ue.value ? (v(), o(T(j), {
					key: 0,
					disabled: F.value || !re.value,
					onClick: n[1] ||= (e) => Te("recover")
				}, {
					default: D(() => [...n[12] ||= [d("恢复原请求", -1)]]),
					_: 1
				}, 8, ["disabled"])) : s("", !0)
			])) : s("", !0),
			l("div", li, [l("aside", ui, [
				l("div", di, [n[13] ||= l("strong", null, "币种配置", -1), l("span", null, C(w.value.length) + " 条", 1)]),
				f(T(t), {
					modelValue: S.value,
					"onUpdate:modelValue": n[2] ||= (e) => S.value = e,
					clearable: "",
					placeholder: "搜索交易对",
					"aria-label": "搜索交易对"
				}, null, 8, ["modelValue"]),
				l("div", fi, [(v(!0), c(i, null, ie(w.value, (e) => (v(), c("div", {
					key: e.symbol,
					class: ee(["symbol-row", { active: e.symbol === x.value }])
				}, [l("button", {
					type: "button",
					class: "symbol-button",
					disabled: F.value || !!de.value,
					onClick: (t) => ve(e.symbol)
				}, [f(T(m), { symbol: e.symbol }, null, 8, ["symbol"]), l("span", mi, C(e.configured ? "已配置" : "待配置"), 1)], 8, pi), f(T(fe), {
					"model-value": e.enabled,
					disabled: U.value || e.availability_version === void 0 || !e.enabled && !e.configured,
					"data-config-enabled": e.symbol,
					"aria-label": e.symbol + " 网格币种开关",
					title: !e.configured && !e.enabled ? "请先保存模板参数" : "立即设置币种开放状态",
					onChange: (t) => Se(e, t)
				}, null, 8, [
					"model-value",
					"disabled",
					"data-config-enabled",
					"aria-label",
					"title",
					"onChange"
				])], 2))), 128))])
			]), l("main", hi, [x.value ? (v(), c("header", gi, [l("div", null, [l("h2", null, C(x.value) + " · 预测网格", 1), n[14] ||= l("p", null, "平台模板", -1)]), l("div", _i, [f(T(j), { onClick: n[3] ||= (e) => P.value = !0 }, {
				default: D(() => [...n[15] ||= [d("玩法说明", -1)]]),
				_: 1
			}), re.value ? (v(), o(T(j), {
				key: 0,
				type: "primary",
				disabled: U.value || !E.value,
				loading: F.value,
				onClick: K
			}, {
				default: D(() => [...n[16] ||= [d("保存配置", -1)]]),
				_: 1
			}, 8, ["disabled", "loading"])) : s("", !0)])])) : s("", !0), f(Tn, {
				loading: F.value && !E.value,
				"hide-content": F.value && !E.value,
				"min-height": "0px",
				class: "grid-config__detail"
			}, {
				default: D(() => [R.value ? (v(), o(T(j), {
					key: 0,
					disabled: F.value,
					onClick: ge
				}, {
					default: D(() => [...n[17] ||= [d("重新加载", -1)]]),
					_: 1
				}, 8, ["disabled"])) : !E.value && !F.value ? (v(), o(T(se), {
					key: 1,
					description: "请选择交易对查看配置"
				})) : s("", !0), E.value ? (v(), c("div", vi, [
					l("article", yi, [n[18] ||= l("header", { class: "parameter-heading" }, [l("h3", null, "网格区间配置"), l("p", { class: "parameter-description" }, "该币种的网格区间由平台统一设置。")], -1), f(T(I), {
						class: "fields limit-fields",
						"label-position": "top",
						onSubmit: n[6] ||= k(() => {}, ["prevent"])
					}, {
						default: D(() => [f(T(L), { label: "纵向格子区间" }, {
							default: D(() => [f(Fn, {
								modelValue: N.value.price_band_width,
								"onUpdate:modelValue": n[4] ||= (e) => N.value.price_band_width = e,
								"input-component": T(t),
								unit: "USDT",
								disabled: U.value
							}, null, 8, [
								"modelValue",
								"input-component",
								"disabled"
							])]),
							_: 1
						}), f(T(L), { label: "横向格子区间" }, {
							default: D(() => [f(Fn, {
								modelValue: N.value.column_duration_seconds,
								"onUpdate:modelValue": n[5] ||= (e) => N.value.column_duration_seconds = e,
								"input-component": T(t),
								unit: "秒",
								min: "1",
								max: "10",
								disabled: U.value
							}, null, 8, [
								"modelValue",
								"input-component",
								"disabled"
							])]),
							_: 1
						})]),
						_: 1
					})]),
					l("article", bi, [n[19] ||= l("header", { class: "parameter-heading" }, [l("h3", null, "价格精度")], -1), f(T(I), {
						class: "fields limit-fields",
						"label-position": "top",
						onSubmit: n[8] ||= k(() => {}, ["prevent"])
					}, {
						default: D(() => [f(T(L), { label: "价格小数位" }, {
							default: D(() => [f(Fn, {
								modelValue: N.value.price_decimals,
								"onUpdate:modelValue": n[7] ||= (e) => N.value.price_decimals = e,
								"input-component": T(t),
								unit: "位",
								min: "0",
								max: "8",
								disabled: U.value
							}, null, 8, [
								"modelValue",
								"input-component",
								"disabled"
							])]),
							_: 1
						})]),
						_: 1
					})]),
					(v(), c(i, null, ie(h, (e, r) => l("article", {
						key: e.title,
						class: "parameter-card"
					}, [l("header", xi, [l("h3", null, C(e.title), 1)]), f(T(I), {
						class: ee(["fields", r === 0 ? "odds-fields" : "limit-fields"]),
						"label-position": "top",
						onSubmit: n[9] ||= k(() => {}, ["prevent"])
					}, {
						default: D(() => [(v(!0), c(i, null, ie(e.fields, ([e, n, r]) => (v(), o(T(L), {
							key: e,
							label: n
						}, {
							default: D(() => [f(Fn, {
								modelValue: M.value[e],
								"onUpdate:modelValue": (t) => M.value[e] = t,
								"input-component": T(t),
								unit: r,
								percentage: e === "target_rtp",
								step: r === "x" ? "0.01" : "1",
								disabled: U.value
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"input-component",
								"unit",
								"percentage",
								"step",
								"disabled"
							])]),
							_: 2
						}, 1032, ["label"]))), 128))]),
						_: 2
					}, 1032, ["class"])])), 64))
				])) : s("", !0)]),
				_: 1
			}, 8, ["loading", "hide-content"])])]),
			f(br, {
				modelValue: P.value,
				"onUpdate:modelValue": n[10] ||= (e) => P.value = e
			}, null, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-af22efac"]]), Ci = { class: "prediction-page prediction-table-page mm-ui" }, wi = { class: "prediction-page__header" }, Ti = {
	class: "game-tabs",
	role: "group",
	"aria-label": "选择预测玩法"
}, Ei = {
	class: "game-choice-icon",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, Di = { class: "game-choice-content" }, Oi = { key: 1 }, ki = {
	key: 2,
	class: "catalog-error"
}, Ai = { class: "prediction-page__workspace" }, ji = { class: "symbol-panel__heading" }, Mi = { class: "symbol-panel__list" }, Ni = [
	"aria-pressed",
	"data-config-symbol",
	"disabled",
	"onClick"
], Pi = { class: "symbol-choice__top" }, Fi = ["title"], Ii = {
	key: 1,
	class: "symbol-row__draft"
}, Li = { class: "config-content" }, Ri = {
	key: 0,
	class: "config-content__heading"
}, zi = { class: "config-game-label" }, Bi = { "data-config-updated-at": "" }, Vi = {
	key: 0,
	class: "config-heading-actions"
}, Hi = ["title", "aria-label"], Ui = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "index",
	setup(e) {
		let { predictionConfigurationList: n, predictionConfigurationSave: r } = be().api, { symbols: u } = be().api, p = Ce(), m = Se(), h = b(""), g = b(!1), te = b([]), y = b("UP_DOWN"), x = b("UP_DOWN"), w = be().grid.globalTemplate ? Si : Jr, E = ae(), O = [
			{
				value: "UP_DOWN",
				label: "涨跌预测",
				description: "按系统场次预测结算价格相对开盘价格上涨或下跌"
			},
			{
				value: "HIGH_LOW",
				label: "自选预测",
				description: "用户随时发起独立订单，自选方向及预测周期"
			},
			{
				value: "GRID",
				label: "预测网格",
				description: "纵轴为价格区间、横轴为时间区间，一格生成一笔订单"
			}
		], k = b(""), M = a(() => ot(m.perms, "prediction_config:lists")), N = b(""), P = ae(), F = a(() => P.value?.editingState), I = a(() => {
			let e = F.value;
			return !e || e.target !== k.value || e.actor !== String(m.userInfo.id || "") || !M.value || !ot(m.perms, "prediction_config:edit") || e.saving ? null : z.value ? {
				text: "开关待核验",
				tone: "warning",
				detail: R.value?.error || "请使用原请求核验开关结果"
			} : e.pending ? {
				text: "结果待确认",
				tone: "warning",
				detail: e.saveError || "结果尚未确认，请核验原操作"
			} : e.saveError ? {
				text: "保存失败",
				tone: "danger",
				detail: e.saveError
			} : e.ready && (e.dirty || e.isNew) ? {
				text: "未保存",
				tone: "warning",
				detail: ""
			} : null;
		}), L = 0, R = ae(), z = b(!1), le = b(!1), ue;
		function B() {
			if (!ue) throw Error("请选择要调整的币种");
			return ue;
		}
		function de(e) {
			return !M.value || !ot(m.perms, "prediction_config:edit") || !e.configured || g.value || z.value || le.value || !!(F.value?.saving || F.value?.pending);
		}
		function H(e) {
			return z.value ? "请先核验原操作" : de(e) ? "当前不可操作" : "立即设置该币种所有周期的开放状态";
		}
		function U(e, t) {
			typeof t != "boolean" || !e.game_type || de(e) || (ue = {
				action: "set_enabled",
				game_type: e.game_type,
				symbol: e.symbol,
				based_on_template_version: e.template_version,
				enabled: t
			}, R.value?.submit());
		}
		async function W(e) {
			let t = await r(e), n = t.configuration;
			if (!n?.rules?.length || n.rules.some((t) => t.game_type !== "GAME_TYPE_" + e.game_type || t.symbol !== e.symbol) || n.symbol_enabled !== e.enabled || !/^[1-9]\d*$/.test(n.template_version)) throw Error("开关回执与当前操作不符，请核验原操作");
			return {
				...t,
				priorVersion: e.based_on_template_version
			};
		}
		function pe(e) {
			let { configuration: t, priorVersion: n } = e;
			me(t, n), P.value?.appliedSwitch(n, t);
		}
		function me(e, t) {
			let n = e.rules[0], r = !1, i = te.value.map((i) => i.rules[0]?.symbol === n.symbol && i.rules[0].game_type === n.game_type ? (r = !0, BigInt(i.template_version) > BigInt(e.template_version) ? i : e) : i.template_version === t ? {
				...i,
				template_version: e.template_version
			} : i);
			!r && n.game_type === "GAME_TYPE_" + y.value && i.push(e), te.value = i;
		}
		let he = (e) => e === "GAME_TYPE_UP_DOWN" ? "UP_DOWN" : e === "GAME_TYPE_HIGH_LOW" ? "HIGH_LOW" : null, G = (e) => e === "UP_DOWN" ? "涨跌预测" : e === "HIGH_LOW" ? "自选预测" : "--", ge = Oe, _e = a(() => te.value.map((e, t) => {
			let n = e.rules[0], r = he(n?.game_type) || y.value || null, i = n?.symbol || "";
			return {
				row_key: r && i ? `${r}:${i}` : `empty:${t}`,
				configuration: e,
				game_type: r,
				symbol: i,
				enabled: nt(e),
				configured: e.rules.length > 0,
				editable: !!(r && i && e.rules.length > 0),
				rule_count: e.rules.length,
				template_version: e.template_version,
				effective_version: e.effective_version,
				updated_at: ge(e.updated_at_ms)
			};
		}).sort((e, t) => e.game_type === t.game_type ? e.symbol.localeCompare(t.symbol) : (e.game_type || "").localeCompare(t.game_type || "")));
		function ve(e) {
			let t = e.row_key === F.value?.target && F.value?.ready ? F.value.roomDurations : e.configuration ? rt(e.configuration) : void 0;
			return t ? t.map((t) => ke(t, e.game_type || void 0)).join(" · ") || "暂无房间" : e.directory_label;
		}
		let ye = b([]), K = b(!1), q = b(""), xe = (e) => e.trim().toUpperCase(), we = 0, Te;
		async function Ee() {
			if (!M.value) return;
			Te?.abort(), Te = new AbortController();
			let e = ++we;
			K.value = !0, q.value = "";
			try {
				let t = await u(Te.signal);
				if (e !== we) return;
				if (!Array.isArray(t)) throw Error("币种目录返回格式不正确");
				let n = /* @__PURE__ */ new Map();
				for (let e of t) {
					if (typeof e != "string") throw Error("币种目录返回格式不正确");
					let t = {
						symbol: e,
						base_asset: "",
						quote_asset: ""
					};
					if (typeof t.symbol != "string" || !t.symbol.trim()) continue;
					let r = xe(t.symbol);
					n.has(r) || n.set(r, {
						symbol: r,
						base_asset: typeof t.base_asset == "string" ? t.base_asset : "",
						quote_asset: typeof t.quote_asset == "string" ? t.quote_asset : ""
					});
				}
				ye.value = [...n.values()];
			} catch (t) {
				e === we && (q.value = Ae(t));
			} finally {
				e === we && (K.value = !1);
			}
		}
		let De = a(() => {
			let e = [..._e.value], t = new Set(e.filter((e) => e.game_type === y.value).map((e) => xe(e.symbol)));
			for (let n of ye.value) t.has(n.symbol) || e.push({
				row_key: `${y.value}:${n.symbol}`,
				configuration: null,
				game_type: y.value,
				symbol: n.symbol,
				enabled: !1,
				configured: !1,
				editable: ot(m.perms, "prediction_config:edit") && !q.value,
				rule_count: 0,
				template_version: "未配置",
				effective_version: "未配置",
				updated_at: "未提供",
				directory_label: [n.base_asset, n.quote_asset].filter(Boolean).join(" / ") || "点击填写配置"
			});
			return at(e, ye.value.map((e) => e.symbol));
		}), je = a(() => {
			let e = N.value.trim().toUpperCase();
			return De.value.filter((t) => (!y.value || t.game_type === y.value) && (!e || t.symbol.includes(e)));
		}), Me = a(() => De.value.find((e) => e.row_key === k.value)), Ne = a(() => (g.value || K.value) && !Me.value), Pe = 0, Fe, Ie = async () => {
			if (!ot(m.perms, "prediction_config:lists")) {
				h.value = "没有玩法配置查询权限";
				return;
			}
			h.value = "", Fe?.abort(), Fe = new AbortController();
			let e = ++Pe, t = String(m.userInfo.id || "");
			g.value = !0;
			try {
				let r = await n({ game_type: y.value || void 0 }, Fe.signal);
				if (e !== Pe || t !== String(m.userInfo.id || "") || !M.value) return;
				if (!Array.isArray(r.configurations)) throw Error("配置列表格式异常，请重新加载");
				if (te.value = r.configurations, !De.value.some((e) => e.row_key === k.value && e.editable)) {
					let e = De.value.find((e) => e.configured && e.editable && e.game_type === y.value);
					e ? await J(e, !0) : k.value = "";
				}
			} catch (t) {
				e === Pe && (h.value = Ae(t), te.value = []);
			} finally {
				e === Pe && (g.value = !1);
			}
		}, Le = async (e) => {
			if (!(x.value === e || le.value || z.value) && !(x.value === "GRID" && E.value && !await E.value.confirmLeave())) {
				if (x.value !== "GRID" && (F.value?.dirty || F.value?.pending)) {
					ce.warning("请先处理当前未保存修改或待确认操作");
					return;
				}
				if (L++, x.value = e, e === "GRID") {
					k.value = "";
					return;
				}
				y.value = e, k.value = "", N.value = "", te.value = [], Ie(), ye.value.length || Ee();
			}
		}, J = async (e, t = !1) => {
			if (!t && (F.value?.saving || F.value?.pending || F.value?.dirty || le.value || z.value)) {
				ce.warning("请先处理当前未保存修改或待确认操作");
				return;
			}
			let n = String(m.userInfo.id || ""), r = ++L;
			if (!(!M.value || !e.editable || g.value && !t || h.value || !e.game_type || !e.symbol || k.value === e.row_key) && (k.value = e.row_key, await _(), !(r !== L || k.value !== e.row_key || n !== String(m.userInfo.id || "") || !M.value))) return {
				selection: r,
				detail: await P.value?.open(e.game_type, e.symbol, t ? e.configuration ?? void 0 : void 0, !e.configured)
			};
		}, Re = () => {
			if (x.value === "GRID") {
				E.value?.refresh();
				return;
			}
			L++, Ie(), Ee();
		};
		return oe(() => [
			m.userInfo.id,
			M.value,
			ot(m.perms, "prediction_config:edit")
		], () => {
			L++, Pe++, Fe?.abort(), g.value = !1;
		}, { flush: "sync" }), re(Re), ne(() => {
			L++, Pe++, Fe?.abort(), we++, Te?.abort();
		}), (e, n) => (v(), c("section", Ci, [
			l("header", wi, [l("div", Ti, [(v(), c(i, null, ie(O, (e) => f(T(j), {
				key: e.value,
				type: x.value === e.value ? "primary" : void 0,
				"aria-pressed": x.value === e.value,
				"aria-label": e.label,
				onClick: (t) => Le(e.value)
			}, {
				default: D(() => [(v(), c("svg", Ei, [e.value === "UP_DOWN" ? (v(), c(i, { key: 0 }, [n[4] ||= l("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1), n[5] ||= l("path", { d: "m16 12-4-4-4 4M12 16V8" }, null, -1)], 64)) : e.value === "HIGH_LOW" ? (v(), c(i, { key: 1 }, [n[6] ||= l("path", { d: "m9 9 5 12 1.8-5.2L21 14Z" }, null, -1), n[7] ||= l("path", { d: "M7.2 2.2 8 5.1M5.1 8l-2.9-.8M14 4.1 12 6M6 12l-1.9 2" }, null, -1)], 64)) : (v(), c(i, { key: 2 }, [n[8] ||= l("rect", {
					x: "3",
					y: "3",
					width: "18",
					height: "18",
					rx: "2"
				}, null, -1), n[9] ||= l("path", { d: "M9 3v18M15 3v18M3 9h18M3 15h18" }, null, -1)], 64))])), l("span", Di, [l("strong", null, C(e.label), 1), l("small", null, C(e.description), 1)])]),
				_: 2
			}, 1032, [
				"type",
				"aria-pressed",
				"aria-label",
				"onClick"
			])), 64))])]),
			M.value ? (v(), o(bn, {
				key: 0,
				ref_key: "switchPanel",
				ref: R,
				action: "config.availability",
				target: "platform",
				permission: "prediction_config:edit",
				"automatic-reason": "通过总后台设置币种全周期开关",
				payload: B,
				send: W,
				"hide-button": !!Me.value || !z.value,
				"hide-success": "",
				"hide-pending-details": "",
				onPending: n[0] ||= (e) => z.value = e,
				onBusy: n[1] ||= (e) => le.value = e,
				onSuccess: pe
			}, null, 8, ["hide-button"])) : s("", !0),
			x.value !== "GRID" && h.value ? (v(), c("div", Oi, [f(T(A), {
				title: h.value,
				type: "error",
				closable: !1
			}, null, 8, ["title"]), f(T(j), {
				loading: g.value,
				onClick: Re
			}, {
				default: D(() => [...n[10] ||= [d("重试", -1)]]),
				_: 1
			}, 8, ["loading"])])) : s("", !0),
			x.value !== "GRID" && q.value ? (v(), c("div", ki, [f(T(A), {
				title: `币种目录加载失败：${q.value}`,
				type: "warning",
				closable: !1
			}, null, 8, ["title"]), f(T(j), {
				"aria-label": "重试币种目录",
				loading: K.value,
				onClick: Ee
			}, {
				default: D(() => [...n[11] ||= [d("重试币种目录", -1)]]),
				_: 1
			}, 8, ["loading"])])) : s("", !0),
			x.value !== "GRID" && M.value ? (v(), o(Tn, {
				key: 3,
				class: "prediction-page__loading-workspace",
				loading: Ne.value,
				"hide-content": Ne.value,
				"min-height": "0px"
			}, {
				default: D(() => [l("div", Ai, [f(Tn, {
					as: "aside",
					loading: (g.value || K.value) && !Ne.value,
					"min-height": "0px",
					class: "symbol-panel",
					"aria-label": "交易对配置列表"
				}, {
					default: D(() => [
						l("div", ji, [n[12] ||= l("strong", null, "币种配置", -1), l("span", null, C(je.value.length) + " 条", 1)]),
						f(T(t), {
							modelValue: N.value,
							"onUpdate:modelValue": n[2] ||= (e) => N.value = e,
							clearable: "",
							placeholder: "搜索交易对",
							"aria-label": "搜索交易对"
						}, null, 8, ["modelValue"]),
						l("div", Mi, [(v(!0), c(i, null, ie(je.value, (e) => (v(), c("div", {
							key: e.row_key,
							class: ee(["symbol-row", { "is-active": k.value === e.row_key }])
						}, [
							l("button", {
								type: "button",
								class: "symbol-choice",
								"aria-pressed": k.value === e.row_key,
								"data-config-symbol": e.symbol,
								disabled: !e.editable || g.value || !!h.value,
								onClick: (t) => J(e)
							}, [l("span", Pi, [f(T(p), { symbol: e.symbol }, null, 8, ["symbol"]), e.configured ? s("", !0) : (v(), o(T(V), {
								key: 0,
								size: "small",
								type: "info"
							}, {
								default: D(() => [...n[13] ||= [d("待首次配置", -1)]]),
								_: 1
							}))]), l("span", {
								class: "symbol-choice__periods",
								title: ve(e)
							}, C(ve(e)), 9, Fi)], 8, Ni),
							e.configured ? (v(), o(T(fe), {
								key: 0,
								"data-config-enabled": e.symbol,
								"aria-label": `${e.symbol} 开放配置`,
								"model-value": e.enabled,
								disabled: de(e),
								title: H(e),
								onChange: (t) => U(e, t)
							}, null, 8, [
								"data-config-enabled",
								"aria-label",
								"model-value",
								"disabled",
								"title",
								"onChange"
							])) : s("", !0),
							k.value === e.row_key && F.value?.dirty ? (v(), c("span", Ii, "未保存")) : s("", !0)
						], 2))), 128)), !g.value && !K.value && !h.value && !q.value && !je.value.length ? (v(), o(T(se), {
							key: 0,
							description: "暂无符合条件的交易对",
							"image-size": 56
						})) : s("", !0)])
					]),
					_: 1
				}, 8, ["loading"]), l("main", Li, [Me.value ? (v(), c("div", Ri, [l("div", null, [l("h2", null, [d(C(Me.value.symbol) + " ", 1), l("span", zi, " · " + C(G(Me.value.game_type)), 1)]), l("p", Bi, "更新时间 " + C(Me.value.updated_at), 1)]), T(ot)(T(m).perms, "prediction_config:edit") ? (v(), c("div", Vi, [I.value ? (v(), c("span", {
					key: 0,
					"data-config-save-feedback": "",
					class: ee(["config-save-feedback", `config-save-feedback--${I.value.tone}`]),
					role: "status",
					title: I.value.detail || void 0,
					"aria-label": I.value.detail ? `${I.value.text}：${I.value.detail}` : void 0
				}, C(I.value.text), 11, Hi)) : s("", !0), f(T(j), {
					type: "primary",
					loading: F.value?.saving || le.value,
					disabled: le.value || !z.value && (!F.value || F.value.saving || !F.value.pending && !F.value.ready),
					onClick: n[3] ||= (e) => z.value ? R.value?.submit() : P.value?.saveConfig()
				}, {
					default: D(() => [d(C(z.value || F.value?.pending ? "核验原操作" : "保存配置"), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])])) : s("", !0)])) : s("", !0), k.value ? (v(), o(or, {
					key: 1,
					ref_key: "editRef",
					ref: P,
					inline: "",
					"external-save": "",
					onSuccess: me
				}, null, 512)) : !g.value && !K.value && !h.value ? (v(), o(T(se), {
					key: 2,
					description: "请选择交易对查看配置"
				})) : s("", !0)])])]),
				_: 1
			}, 8, ["loading", "hide-content"])) : x.value === "GRID" ? (v(), o(S(T(w)), {
				key: 4,
				ref_key: "gridRef",
				ref: E,
				class: "grid-mode"
			}, null, 512)) : s("", !0)
		]));
	}
}), [["__scopeId", "data-v-4ace4fe8"]]), Wi = 9223372036854775807n;
function Gi(e) {
	return e == null ? "—" : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function X(e, t = !1) {
	return typeof e == "string" && /^(0|[1-9][0-9]*)$/.test(e) && e.length <= 19 && BigInt(e) <= Wi && (!t || e !== "0");
}
function Ki(e) {
	return typeof e == "number" ? Number.isSafeInteger(e) && e > 0 ? String(e) : null : X(e, !0) ? e : null;
}
function qi(e) {
	return typeof e == "string" && e.length <= 256 && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(e);
}
function Ji(e, t) {
	if (!qi(e) || !qi(t)) throw Error("INVALID_DECIMAL");
	let [n, r = ""] = e.split("."), [i, a = ""] = t.split("."), o = Math.max(r.length, a.length), s = BigInt(n + r.padEnd(o, "0")), c = BigInt(i + a.padEnd(o, "0"));
	return s === c ? 0 : s > c ? 1 : -1;
}
function Yi(e, t) {
	if (!X(e) || BigInt(e) > 8640000000000000n) return e == null ? "—" : Gi(e);
	let n = new Date(Number(e));
	return Number.isNaN(n.getTime()) ? Gi(e) : n.toLocaleString(t);
}
function Z(e, t = 64, n = !1) {
	return typeof e == "string" && e.length > 0 && [...e].length <= t && e.trim() === e && !/[\u0000-\u001f\u007f]/.test(e) && (!n || /^[A-Z0-9][A-Z0-9._-]*$/.test(e));
}
//#endregion
//#region src/prediction-config/agent/utils/decimal.ts
var Xi = /^([+-]?)(\d*)(?:\.(\d*))?$/, Zi = /^([+-]?)(\d*\.?\d+)[eE]([+-]?\d+)$/, Qi = 1e3;
function $i(e) {
	if (!/[eE]/.test(e)) return e;
	let t = e.match(Zi);
	if (!t) return null;
	let [, n, r, i] = t, a = Number(i);
	if (!Number.isSafeInteger(a) || Math.abs(a) > Qi) return null;
	let [o = "", s = ""] = r.split("."), c = `${o}${s}`, l = o.length + a;
	return l <= 0 ? `${n}0.${"0".repeat(Math.abs(l))}${c}` : l >= c.length ? `${n}${c}${"0".repeat(l - c.length)}` : `${n}${c.slice(0, l)}.${c.slice(l)}`;
}
function ea(e) {
	if (e == null || e === "") return null;
	let t = $i(String(e).trim().replace(/,/g, ""));
	if (t == null) return null;
	let n = t.match(Xi);
	if (!n || !n[2] && !n[3]) return null;
	let [, r, i = "", a = ""] = n, o = i.replace(/^0+(?=\d)/, "") || "0", s = a.replace(/0+$/, ""), c = s ? `${o}.${s}` : o;
	return /^0(?:\.0*)?$/.test(c) ? "0" : r === "-" ? `-${c}` : c;
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/site-model.ts
var ta = (e) => e.stored.game_type === "GAME_TYPE_HIGH_LOW" ? "HIGH_LOW" : "UP_DOWN", na = [
	"35",
	"40",
	"45",
	"60",
	"90"
], ra = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Q(e, t = "INVALID_SITE_CONFIGURATION") {
	if (!e) throw Error(t);
}
function ia(e) {
	if (e && typeof e == "object") {
		Object.freeze(e);
		for (let t of Object.values(e)) ia(t);
	}
	return e;
}
function aa(e = globalThis.crypto) {
	Q(e && typeof e.getRandomValues == "function", "SECURE_RANDOM_UNAVAILABLE");
	let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	Q(t instanceof Uint8Array && t.length === 16, "SECURE_RANDOM_UNAVAILABLE"), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function oa(e) {
	Q(ra(e) && Ki(e.operator_id) === e.operator_id && Ki(e.agent_id) === e.agent_id, "IDENTITY_UNCONFIRMED");
}
function sa(e) {
	Q(ra(e)), oa(e.actor), Q(Array.isArray(e.sites) && e.sites.length <= 100);
	let t = /* @__PURE__ */ new Set();
	for (let n of e.sites) {
		Q(ra(n) && Z(n.site_id, 128) && !t.has(n.site_id) && Array.isArray(n.games)), t.add(n.site_id), Q(n.games.length > 0 && n.games.length <= 2);
		let e = /* @__PURE__ */ new Set();
		for (let t of n.games) Q(ra(t) && ["UP_DOWN", "HIGH_LOW"].includes(String(t.game_type)) && !e.has(t.game_type) && Array.isArray(t.symbols) && t.symbols.length <= 100 && t.symbols.every((e) => Z(e, 64, !0)) && new Set(t.symbols).size === t.symbols.length), e.add(t.game_type);
	}
}
function ca(e, t) {
	Q(Object.keys(e).every((e) => t.includes(e)));
}
function la(e) {
	Q(ra(e) && Z(e.site_id, 128) && ["GAME_TYPE_UP_DOWN", "GAME_TYPE_HIGH_LOW"].includes(String(e.game_type)) && Z(e.symbol, 64, !0)), Q(X(e.version, !0) && X(e.based_on_public_version, !0) && typeof e.enabled == "boolean" && Array.isArray(e.overrides));
	let t = e.game_type === "GAME_TYPE_UP_DOWN";
	Q(e.overrides.length <= (t ? 5 : 100) && new Set(e.overrides.map((e) => e.duration_seconds)).size === e.overrides.length);
	for (let n of e.overrides) {
		Q(ra(n)), ca(n, [
			"game_type",
			"symbol",
			"duration_seconds",
			"enabled",
			"stake_tiers",
			...t ? [] : [
				"fixed_odds",
				"minimum_stake",
				"maximum_stake"
			]
		]), Q(n.game_type === e.game_type && n.symbol === e.symbol && (t ? na.includes(String(n.duration_seconds)) : X(n.duration_seconds, !0))), Q(!Object.hasOwn(n, "enabled") || typeof n.enabled == "boolean"), Q(Array.isArray(n.stake_tiers) && n.stake_tiers.length <= +!!t), t || da(n);
		for (let e of n.stake_tiers) Q(ra(e)), ca(e, [
			"stake_tier_id",
			"enabled",
			"maximum_stake"
		]), Q(Z(e.stake_tier_id) && (!Object.hasOwn(e, "enabled") || typeof e.enabled == "boolean") && (!Object.hasOwn(e, "maximum_stake") || qi(e.maximum_stake)));
	}
}
function ua(e, t, n, r) {
	Q(ra(e)), la(e.stored);
	let i = e.stored, a = e.effective;
	Q(i.site_id === t && i.symbol === n && ra(a) && (!r || i.game_type === "GAME_TYPE_" + r));
	let o = i.game_type === "GAME_TYPE_UP_DOWN";
	Q(a.site_id === t && a.symbol === n && a.game_type === i.game_type), Q(X(a.public_version, !0) && a.site_version === i.version && a.based_on_public_version === i.based_on_public_version && typeof a.enabled == "boolean"), Q(Array.isArray(a.rules) && (o ? a.rules.length === 5 : a.rules.length > 0 && a.rules.length <= 100) && new Set(a.rules.map((e) => e.duration_seconds)).size === a.rules.length);
	let s = a.rules;
	for (let e of s) {
		if (Q(ra(e) && e.game_type === i.game_type && e.symbol === n && (o ? na.includes(String(e.duration_seconds)) : X(e.duration_seconds, !0)) && typeof e.enabled == "boolean"), Q(Array.isArray(e.stake_tiers)), !o) {
			Q(e.stake_tiers.length === 0), da(e, !0);
			continue;
		}
		Q(e.bet_open_seconds === "30"), Q(e.stake_tiers.every((e) => ra(e) && Z(e.stake_tier_id) && typeof e.enabled == "boolean" && typeof e.retired == "boolean"));
		let t = e.stake_tiers.filter((e) => !e.retired);
		Q(t.length === 1 && t[0].minimum_stake === "1" && qi(t[0].maximum_stake));
		let r = i.overrides.find((t) => t.duration_seconds === e.duration_seconds);
		Q(!r?.stake_tiers.length || r.stake_tiers[0].stake_tier_id === t[0].stake_tier_id);
	}
	a.public_version === i.based_on_public_version && Q(i.overrides.every((e) => s.some((t) => t.duration_seconds === e.duration_seconds))), Q(Array.isArray(e.adjustments));
}
function da(e, t = !1) {
	for (let n of [
		"fixed_odds",
		"minimum_stake",
		"maximum_stake"
	]) (t || Object.hasOwn(e, n)) && Q(qi(e[n]) && Ji(e[n], n === "fixed_odds" ? "1" : "0") > 0);
	e.minimum_stake !== void 0 && e.maximum_stake !== void 0 && Q(Ji(e.minimum_stake, e.maximum_stake) <= 0);
}
function fa(e) {
	return ua(e, e.stored.site_id, e.stored.symbol), ta(e) === "HIGH_LOW" ? [...e.effective.rules].sort((e, t) => BigInt(e.duration_seconds) < BigInt(t.duration_seconds) ? -1 : 1).map((t) => {
		let n = e.stored.overrides.find((e) => e.duration_seconds === t.duration_seconds);
		return {
			duration_seconds: t.duration_seconds,
			observation_seconds: t.duration_seconds,
			stake_tier_id: "",
			enabled: n?.enabled ?? t.enabled,
			fixed_odds: n?.fixed_odds ?? t.fixed_odds,
			minimum_stake: n?.minimum_stake ?? t.minimum_stake,
			maximum_stake: n?.maximum_stake ?? t.maximum_stake,
			effective_fixed_odds: t.fixed_odds,
			effective_minimum: t.minimum_stake,
			effective_maximum: t.maximum_stake,
			effective_enabled: t.enabled,
			inherited_enabled: n?.enabled === void 0,
			editable: !0
		};
	}) : na.map((t) => {
		let n = e.effective.rules.find((e) => e.duration_seconds === t), r = n.stake_tiers.find((e) => !e.retired), i = e.stored.overrides.find((e) => e.duration_seconds === t), a = i?.stake_tiers[0];
		return {
			duration_seconds: t,
			observation_seconds: String(Number(t) - 30),
			stake_tier_id: r.stake_tier_id,
			enabled: (i?.enabled ?? n.enabled) && (a?.enabled ?? r.enabled),
			maximum_stake: a?.maximum_stake ?? r.maximum_stake,
			effective_maximum: r.maximum_stake,
			effective_enabled: n.enabled && r.enabled,
			inherited_enabled: i?.enabled === void 0 || a?.enabled === void 0,
			editable: !0
		};
	});
}
function pa(e, t, n, r, i) {
	let a = fa(e);
	Q(typeof n == "boolean" && Z(r, 500) && Z(i, 128), "INVALID_REASON"), Q(t.length === a.length && new Set(t.map((e) => e.duration_seconds)).size === a.length);
	let o = ta(e), s = a.map((n) => {
		let r = t.find((e) => e.duration_seconds === n.duration_seconds);
		Q(r && r.stake_tier_id === n.stake_tier_id && typeof r.enabled == "boolean");
		let i = e.stored.overrides.find((e) => e.duration_seconds === n.duration_seconds);
		if (o === "HIGH_LOW") {
			da(r, !0), Q(Ji(r.fixed_odds, "2") < 0, "INVALID_ODDS");
			let e = { duration_seconds: n.duration_seconds };
			i ? i.enabled !== void 0 && (e.enabled = i.enabled) : e.enabled = r.enabled, r.enabled !== n.enabled && (e.enabled = r.enabled);
			for (let t of [
				"fixed_odds",
				"minimum_stake",
				"maximum_stake"
			]) i?.[t] !== void 0 && (e[t] = i[t]), r[t] !== n[t] && (e[t] = r[t]);
			return e;
		}
		Q(qi(r.maximum_stake) && Ji(r.maximum_stake, "1") >= 0, "INVALID_MAXIMUM");
		let a = { ...i?.stake_tiers[0] ?? { stake_tier_id: n.stake_tier_id } }, s = {
			duration_seconds: n.duration_seconds,
			...i?.enabled === void 0 ? {} : { enabled: i.enabled },
			stake_tiers: [a]
		};
		return r.enabled !== n.enabled && (s.enabled = r.enabled, a.enabled = r.enabled), r.maximum_stake !== n.maximum_stake && (a.maximum_stake = r.maximum_stake), s;
	});
	return ia({
		site_id: e.stored.site_id,
		game_type: o,
		symbol: e.stored.symbol,
		client_request_id: i,
		reason: r,
		based_on_public_version: e.effective.public_version,
		based_on_site_version: e.stored.version,
		enabled: n,
		overrides: s
	});
}
var ma = class {
	generation = 0;
	next(e) {
		let t = ++this.generation, n = JSON.stringify(e);
		return { current: (e) => t === this.generation && !!e && JSON.stringify(e) === n };
	}
	close() {
		this.generation++;
	}
};
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/owner-model.ts
function ha(e) {
	return e.stake_tiers.find((e) => !e.retired);
}
function ga(e) {
	return e?.kind !== void 0 || e?.config_site_id !== void 0;
}
function _a(e) {
	return X(e?.operator_id, !0) ? ga(e) ? X(e.config_site_id) ? e.kind === "SITE" ? e.agent_id === "0" && X(e.config_site_id, !0) : e.kind === "MERCHANT" && X(e.agent_id, !0) && e.operator_id === e.agent_id : !1 : e.operator_id === e.agent_id : !1;
}
var va = (e) => typeof e == "string" && /^(0|[1-9][0-9]{0,17})(\.[0-9]{1,18})?$/.test(e) && Ji(e, "0") > 0;
function ya(e, t, n, r) {
	return [
		e,
		t,
		n,
		r
	].every(va) && Ji(e, n) <= 0 && Ji(n, r) <= 0 && Ji(r, t) <= 0;
}
function ba(e, t) {
	Q(_a(t), "IDENTITY_UNCONFIRMED"), Q(ra(e) && e.owner_agent_id === t.agent_id && ["GAME_TYPE_UP_DOWN", "GAME_TYPE_HIGH_LOW"].includes(String(e.game_type)) && Z(e.symbol, 64, !0), "INVALID_OWNER_CONFIGURATION"), Q(X(e.public_version, !0) && X(e.owner_revision) && Array.isArray(e.rules) && e.rules.length > 0 && e.rules.length <= 100);
	let n = ga(t);
	Q(e.config_model === "SCOPED_OWNER_V1" === n, "CONFIGURATION_MODEL_MISMATCH"), n && (Q(e.config_site_id === t.config_site_id && X(e.revision, !0) && X(e.site_revision), "IDENTITY_UNCONFIRMED"), Q(e.revision === (t.kind === "SITE" ? e.site_revision : e.owner_revision)), Q(t.kind !== "SITE" || e.owner_revision === "0"), Q(t.config_site_id !== "0" || e.site_revision === "0"), Q(typeof e.effective_enabled == "boolean" && typeof e.can_enable == "boolean" && ["", "PARENT_CONSTRAINT_CHANGED"].includes(String(e.blocked_reason))), Q(e.symbol_available === void 0 || typeof e.symbol_available == "boolean"), Q(!e.can_enable || e.blocked_reason === "" && e.symbol_available !== !1));
	let r = n && e.blocked_reason === "PARENT_CONSTRAINT_CHANGED";
	Q(typeof e.enabled == "boolean" && typeof e.platform_enabled == "boolean");
	let i = e.game_type === "GAME_TYPE_UP_DOWN", a = /* @__PURE__ */ new Set();
	i && Q(e.rules.length === 5);
	for (let t of e.rules) {
		Q(ra(t) && ra(t.rule) && X(t.rule_epoch, !0) && typeof t.custom == "boolean");
		let n = t.rule;
		Q(typeof t.platform_enabled == "boolean" && typeof t.owner_enabled == "boolean" && n.enabled === (!r && e.enabled && t.platform_enabled && t.owner_enabled)), Q(i ? va(t.platform_target_payout_rate) && va(t.platform_maximum_odds) && t.platform_fixed_odds === "" && va(n.target_payout_rate) && va(n.maximum_odds) && (r || Ji(n.target_payout_rate, t.platform_target_payout_rate) <= 0) && Ji(n.target_payout_rate, "1") <= 0 && (r || Ji(n.maximum_odds, t.platform_maximum_odds) <= 0) && Ji(n.maximum_odds, "1") >= 0 : va(t.platform_fixed_odds) && t.platform_target_payout_rate === "" && t.platform_maximum_odds === "" && va(n.fixed_odds) && Ji(n.fixed_odds, "1") > 0 && (r || Ji(n.fixed_odds, t.platform_fixed_odds) <= 0)), Q(n.game_type === e.game_type && n.symbol === e.symbol && X(n.duration_seconds, !0) && !a.has(n.duration_seconds) && typeof n.enabled == "boolean" && Array.isArray(n.stake_tiers)), a.add(n.duration_seconds);
		let o = n;
		if (i) {
			Q(na.includes(n.duration_seconds) && n.bet_open_seconds === "30");
			let e = /* @__PURE__ */ new Set(), t = n.stake_tiers.filter((t) => (Q(ra(t) && Z(t.stake_tier_id) && !e.has(t.stake_tier_id) && typeof t.retired == "boolean" && typeof t.enabled == "boolean"), e.add(t.stake_tier_id), !t.retired));
			Q(t.length === 1), o = t[0], Q(ra(o) && Z(o.stake_tier_id) && typeof o.enabled == "boolean" && o.retired === !1), Q(qi(n.target_payout_rate) && qi(n.minimum_odds) && qi(n.maximum_odds));
		} else Q(n.stake_tiers.length === 0 && qi(n.fixed_odds));
		Q(va(t.platform_minimum_stake) && va(t.platform_maximum_stake) && va(o.minimum_stake) && va(o.maximum_stake) && Ji(o.minimum_stake, o.maximum_stake) <= 0), Q(r || ya(t.platform_minimum_stake, t.platform_maximum_stake, o.minimum_stake, o.maximum_stake));
	}
	n && Q(e.effective_enabled === e.rules.some((e) => e.rule.enabled));
}
function xa(e, t) {
	ba(e, t);
	let n = e.game_type === "GAME_TYPE_UP_DOWN";
	return e.rules.map((e) => {
		let t = e.rule, r = n ? ha(t) : t;
		return {
			owner_enabled: e.owner_enabled,
			platform_enabled: e.platform_enabled,
			target_payout_rate: t.target_payout_rate,
			maximum_odds: t.maximum_odds,
			fixed_odds: t.fixed_odds,
			minimum_odds: t.minimum_odds,
			platform_target_payout_rate: e.platform_target_payout_rate,
			platform_maximum_odds: e.platform_maximum_odds,
			platform_fixed_odds: e.platform_fixed_odds,
			duration_seconds: t.duration_seconds,
			observation_seconds: n ? String(BigInt(t.duration_seconds) - 30n) : t.duration_seconds,
			stake_tier_id: n ? ha(t).stake_tier_id : "",
			based_rule_epoch: e.rule_epoch,
			minimum_stake: r.minimum_stake,
			maximum_stake: r.maximum_stake,
			platform_minimum: e.platform_minimum_stake,
			platform_maximum: e.platform_maximum_stake,
			enabled: t.enabled && (!n || ha(t).enabled),
			odds: n ? `${t.minimum_odds} ~ ${t.maximum_odds}` : t.fixed_odds,
			custom: e.custom
		};
	});
}
function Sa(e, t, n, r, i, a = e.enabled) {
	let o = xa(e, t);
	Q(n.length === o.length && new Set(n.map((e) => e.duration_seconds)).size === o.length);
	let s = ga(t) && e.enabled && a === !1 && o.every((e) => {
		let t = n.find((t) => t.duration_seconds === e.duration_seconds);
		return t && [
			"stake_tier_id",
			"based_rule_epoch",
			"minimum_stake",
			"maximum_stake",
			"owner_enabled",
			"target_payout_rate",
			"maximum_odds",
			"fixed_odds"
		].every((n) => t[n] === e[n]);
	});
	Q(Z(r, 500) && Z(i, 128), "INVALID_REASON");
	let c = [];
	for (let t of o) {
		let r = n.find((e) => e.duration_seconds === t.duration_seconds);
		Q(r && r.stake_tier_id === t.stake_tier_id && r.based_rule_epoch === t.based_rule_epoch && (s || ya(t.platform_minimum, t.platform_maximum, r.minimum_stake, r.maximum_stake)), "INVALID_LIMITS"), Q(typeof r.owner_enabled == "boolean" && (r.owner_enabled === t.owner_enabled || !r.owner_enabled || t.platform_enabled), "PLATFORM_DISABLED");
		let i = e.game_type === "GAME_TYPE_UP_DOWN", a = i ? ["target_payout_rate", "maximum_odds"] : ["fixed_odds"];
		for (let e of a) Q(va(r[e]) && (s || Ji(r[e], t[`platform_${e}`]) <= 0), "INVALID_ODDS");
		Q(i ? Ji(r.target_payout_rate, "1") < 0 && Ji(r.maximum_odds, "1") >= 0 : Ji(r.fixed_odds, "1") > 0 && Ji(r.fixed_odds, "2") < 0, "INVALID_ODDS");
		let o = Ji(r.minimum_stake, t.minimum_stake) !== 0 || Ji(r.maximum_stake, t.maximum_stake) !== 0, l = a.some((e) => Ji(r[e], t[e]) !== 0), u = r.owner_enabled !== t.owner_enabled;
		if (o || l || u) {
			let e = {
				duration_seconds: t.duration_seconds,
				stake_tier_id: t.stake_tier_id,
				based_rule_epoch: t.based_rule_epoch,
				minimum_stake: ea(r.minimum_stake),
				maximum_stake: ea(r.maximum_stake)
			};
			if (u && (e.enabled = r.owner_enabled), l) for (let t of a) e[t] = ea(r[t]);
			c.push(e);
		}
	}
	return Q(typeof a == "boolean" && (a === e.enabled || !a || (ga(t) ? e.can_enable : e.platform_enabled)), "PLATFORM_DISABLED"), Q(c.length > 0 || a !== e.enabled, "NO_CHANGES"), t.kind === "SITE" && a && !e.enabled && Q(c.length === 0, "SEPARATE_ENABLE"), {
		...t.kind === "SITE" && a && !e.enabled ? { based_on_public_version: e.public_version } : {},
		...a === e.enabled ? {} : { enabled: a },
		game_type: e.game_type === "GAME_TYPE_UP_DOWN" ? "UP_DOWN" : "HIGH_LOW",
		symbol: e.symbol,
		based_owner_revision: ga(t) ? e.revision : e.owner_revision,
		changes: c,
		client_request_id: i,
		reason: r
	};
}
var Ca = class {
	generation = 0;
	begin(e, t, n) {
		return {
			generation: ++this.generation,
			operator: e.operator_id,
			owner: e.agent_id,
			site: e.config_site_id,
			kind: e.kind,
			game: t,
			symbol: n
		};
	}
	close() {
		this.generation++;
	}
	current(e, t, n, r) {
		return e.generation === this.generation && e.operator === t.operator_id && e.owner === t.agent_id && e.site === t.config_site_id && e.kind === t.kind && e.game === n && e.symbol === r;
	}
}, wa = [
	"35",
	"40",
	"45",
	"60",
	"90"
], Ta = "prediction.agent.pending.v1", Ea = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Da(e, t = "INVALID_CONFIGURATION") {
	if (!e) throw Error(t);
}
function Oa(e) {
	Da(Ea(e)), Da(e.scope === "CONFIG_SCOPE_AGENT" && Ki(e.agent_id) === e.agent_id), Da(X(e.template_version) && X(e.agent_version) && Z(e.effective_version, 256) && X(e.updated_at_ms)), Da(Array.isArray(e.rules) && e.rules.length === 5);
	let t = e.rules, n = t[0]?.symbol;
	Da(Z(n, 64, !0)), Da(new Set(t.map((e) => e.duration_seconds)).size === 5);
	for (let e of t) Da(Ea(e) && e.game_type === "GAME_TYPE_UP_DOWN" && e.symbol === n && wa.includes(e.duration_seconds) && typeof e.enabled == "boolean"), Da(Array.isArray(e.stake_tiers) && e.stake_tiers.every((e) => Ea(e) && Z(e.stake_tier_id) && typeof e.enabled == "boolean" && typeof e.retired == "boolean"));
}
function ka(e) {
	return Oa(e), e.rules[0].symbol;
}
function Aa(e, t) {
	Da(Object.keys(e).length === t.length && Object.keys(e).every((e) => t.includes(e)), "PENDING_CORRUPT");
}
function ja(e) {
	Da(Ea(e), "PENDING_CORRUPT"), Aa(e, [
		"client_request_id",
		"reason",
		"based_on_template_version",
		"based_on_agent_version",
		"game_type",
		"symbol",
		"agent_override"
	]), Da(Z(e.client_request_id, 128) && Z(e.reason, 500) && X(e.based_on_template_version) && X(e.based_on_agent_version) && e.game_type === "UP_DOWN" && Z(e.symbol, 64, !0), "PENDING_CORRUPT");
	let t = e.agent_override;
	Da(Ea(t), "PENDING_CORRUPT"), Aa(t, ["enabled", "overrides"]), Da(typeof t.enabled == "boolean" && Array.isArray(t.overrides) && t.overrides.length === 5, "PENDING_CORRUPT");
	let n = t.overrides;
	Da(new Set(n.map((e) => e.duration_seconds)).size === 5, "PENDING_CORRUPT");
	for (let e of n) {
		Da(Ea(e), "PENDING_CORRUPT"), Aa(e, [
			"duration_seconds",
			"enabled",
			"stake_tiers"
		]), Da(wa.includes(e.duration_seconds) && typeof e.enabled == "boolean" && Array.isArray(e.stake_tiers) && e.stake_tiers.length === 1, "PENDING_CORRUPT");
		let t = e.stake_tiers[0];
		Da(Ea(t), "PENDING_CORRUPT"), Aa(t, [
			"stake_tier_id",
			"enabled",
			"maximum_stake"
		]), Da(Z(t.stake_tier_id) && t.enabled === e.enabled && qi(t.maximum_stake) && Ji(t.maximum_stake, "1") >= 0, "PENDING_CORRUPT");
	}
	Da(t.enabled === n.some((e) => e.enabled), "PENDING_CORRUPT");
}
function Ma(e) {
	if (e && typeof e == "object") {
		Object.freeze(e);
		for (let t of Object.values(e)) Ma(t);
	}
	return e;
}
function Na(e) {
	let t = e.getItem(Ta);
	if (t === null) return null;
	Da(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return Da(Ea(n), "PENDING_CORRUPT"), Aa(n, [
		"schema",
		"operator_id",
		"agent_id",
		"body",
		"attempted",
		"attempt"
	]), Da(n.schema === 1 && Ki(n.operator_id) === n.operator_id && Ki(n.agent_id) === n.agent_id && typeof n.attempted == "boolean" && Number.isSafeInteger(n.attempt) && Number(n.attempt) >= 0 && n.attempted === Number(n.attempt) > 0, "PENDING_CORRUPT"), ja(n.body), Ma(n);
}
var Pa = (e, t) => !!e && e.operator_id === t.operator_id && e.agent_id === t.agent_id && JSON.stringify(e.body) === JSON.stringify(t.body);
function Fa(e, t) {
	Pa(Na(e), t) && e.removeItem(Ta);
}
function Ia(e, t, n, r) {
	try {
		Da(Ea(e) && Ea(e.receipt)), Oa(e.configuration), Da(e.configuration.agent_id === r && e.configuration.rules[0].symbol === t.symbol);
		let i = e.receipt;
		return Da([
			"operation_id",
			"operator_id",
			"client_request_id",
			"capability",
			"action",
			"target_type",
			"target_id",
			"reason",
			"before_json",
			"after_json",
			"result",
			"error_code",
			"created_at_ms",
			"completed_at_ms",
			"source_service",
			"trace_id"
		].every((e) => typeof i[e] == "string")), Da(Z(i.operation_id, 256) && Z(i.trace_id, 256) && X(i.created_at_ms) && X(i.completed_at_ms)), Da(i.client_request_id === t.client_request_id && i.operator_id === n && i.source_service === "agent_admin" && i.result === "OPERATION_RESULT_SUCCEEDED" && i.reason === t.reason), !0;
	} catch {
		return !1;
	}
}
function La(e) {
	return Ea(e) ? [
		"INVALID_ARGUMENT",
		"UNAUTHENTICATED",
		"PERMISSION_DENIED",
		"NOT_FOUND",
		"CONFLICT"
	].includes(String(e.error_code)) ? !0 : Ea(e.response) && [
		401,
		403,
		422
	].includes(Number(e.response.status)) : !1;
}
var Ra = /* @__PURE__ */ new WeakMap();
function za(e, t, n) {
	let r = Ra.get(e);
	if (r) return Da(Pa(r.pending, t), "PENDING_EXISTS"), r.promise;
	let i = Na(e);
	Da(Pa(i, t), "PENDING_CHANGED");
	let a = i.attempted, o = i.attempt + 1;
	Da(Number.isSafeInteger(o), "ATTEMPT_LIMIT"), e.setItem(Ta, JSON.stringify({
		...i,
		attempted: !0,
		attempt: o
	}));
	let s = Na(e);
	Da(s?.attempt === o && Pa(s, t), "PERSISTENCE_UNAVAILABLE");
	let c = Promise.resolve().then(async () => {
		try {
			let r = await n(t.body);
			return Pa(Na(e), t) ? Ia(r, t.body, t.operator_id, t.agent_id) ? (Fa(e, t), {
				status: "success",
				value: r
			}) : {
				status: "unknown",
				error: /* @__PURE__ */ Error("INVALID_RECEIPT")
			} : {
				status: "superseded",
				error: null
			};
		} catch (n) {
			let r = Na(e);
			if (!Pa(r, t)) return {
				status: "superseded",
				error: n
			};
			let i = Ea(n) && n.client_request_id !== void 0 && n.client_request_id !== t.body.client_request_id;
			return !a && r.attempt === o && !i && La(n) ? (Fa(e, t), {
				status: "rejected",
				error: n
			}) : {
				status: "unknown",
				error: n
			};
		}
	}).finally(() => {
		Ra.get(e)?.promise === c && Ra.delete(e);
	});
	return Ra.set(e, {
		pending: t,
		promise: c
	}), c;
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/owner-mutation.ts
function Ba(e) {
	Q(_a(e), "IDENTITY_UNCONFIRMED");
}
var Va = "prediction.owner.pending.v1";
function Ha(e, t, n = []) {
	Q(t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => t.includes(e) || n.includes(e)), "PENDING_CORRUPT");
}
function Ua(e) {
	Q(ra(e), "PENDING_CORRUPT"), Ha(e, [
		"game_type",
		"symbol",
		"based_owner_revision",
		"changes",
		"client_request_id",
		"reason"
	], ["enabled", "based_on_public_version"]), Q(e.based_on_public_version === void 0 || e.enabled === !0 && X(e.based_on_public_version, !0), "PENDING_CORRUPT"), Q(e.enabled === void 0 || typeof e.enabled == "boolean", "PENDING_CORRUPT"), Q(["UP_DOWN", "HIGH_LOW"].includes(String(e.game_type)) && Z(e.symbol, 64, !0) && Z(e.client_request_id, 128) && Z(e.reason, 500) && X(e.based_owner_revision), "PENDING_CORRUPT"), Q(Array.isArray(e.changes) && (e.changes.length > 0 || e.enabled !== void 0) && e.changes.length <= 100 && new Set(e.changes.map((e) => e.duration_seconds)).size === e.changes.length, "PENDING_CORRUPT");
	for (let t of e.changes) Q(ra(t)), Ha(t, [
		"duration_seconds",
		"stake_tier_id",
		"based_rule_epoch",
		"minimum_stake",
		"maximum_stake"
	], [
		"enabled",
		"target_payout_rate",
		"maximum_odds",
		"fixed_odds"
	]), Q(t.enabled === void 0 || typeof t.enabled == "boolean", "PENDING_CORRUPT"), e.game_type === "UP_DOWN" ? (Q(t.fixed_odds === void 0, "PENDING_CORRUPT"), (t.target_payout_rate !== void 0 || t.maximum_odds !== void 0) && Q(va(t.target_payout_rate) && Ji(t.target_payout_rate, "1") <= 0 && va(t.maximum_odds) && Ji(t.maximum_odds, "1") >= 0, "PENDING_CORRUPT")) : (Q(t.target_payout_rate === void 0 && t.maximum_odds === void 0, "PENDING_CORRUPT"), t.fixed_odds !== void 0 && Q(va(t.fixed_odds) && Ji(t.fixed_odds, "1") > 0, "PENDING_CORRUPT")), Q(X(t.duration_seconds, !0) && X(t.based_rule_epoch, !0) && (e.game_type === "UP_DOWN" ? na.includes(t.duration_seconds) && Z(t.stake_tier_id) : t.stake_tier_id === ""), "PENDING_CORRUPT"), Q(va(t.minimum_stake) && va(t.maximum_stake) && Ji(t.minimum_stake, t.maximum_stake) <= 0, "PENDING_CORRUPT");
}
function Wa(e) {
	let t = e.getItem(Va);
	if (t === null) return null;
	Q(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return Q(ra(n)), Ha(n, [
		"schema",
		"operator_id",
		"agent_id",
		"body",
		"attempted",
		"attempt"
	], ["config_site_id", "kind"]), Ba(n), Q(n.schema === (ga(n) ? "scoped-owner-v1" : "owner-v1") && typeof n.attempted == "boolean" && Number.isSafeInteger(n.attempt) && Number(n.attempt) >= 0 && n.attempted === Number(n.attempt) > 0, "PENDING_CORRUPT"), Ua(n.body), ia(n);
}
var Ga = (e, t) => !!e && e.operator_id === t.operator_id && e.agent_id === t.agent_id && e.config_site_id === t.config_site_id && e.kind === t.kind && e.schema === t.schema && JSON.stringify(e.body) === JSON.stringify(t.body);
function Ka(e, t, n) {
	Ba(t), Ua(n), Q(Wa(e) === null, "PENDING_EXISTS");
	let r = {
		schema: ga(t) ? "scoped-owner-v1" : "owner-v1",
		operator_id: t.operator_id,
		agent_id: t.agent_id,
		...ga(t) ? {
			config_site_id: t.config_site_id,
			kind: t.kind
		} : {},
		body: JSON.parse(JSON.stringify(n)),
		attempted: !1,
		attempt: 0
	};
	return e.setItem(Va, JSON.stringify(r)), Q(Ga(Wa(e), r), "PERSISTENCE_UNAVAILABLE"), ia(r);
}
function qa(e, t) {
	Ga(Wa(e), t) && e.removeItem(Va);
}
function Ja(e, t) {
	try {
		if (ga(t)) return Ya(e, t);
		Q(ra(e) && ra(e.receipt)), ba(e.configuration, t);
		let n = t.body, r = e.configuration, i = e.receipt;
		Q(r.symbol === n.symbol && r.game_type === "GAME_TYPE_" + n.game_type && BigInt(r.owner_revision) === BigInt(n.based_owner_revision) + 1n), n.enabled !== void 0 && Q(r.enabled === n.enabled);
		for (let e of n.changes) {
			let t = r.rules.find((t) => t.rule.duration_seconds === e.duration_seconds);
			Q(t && t.rule_epoch === e.based_rule_epoch), e.enabled !== void 0 && Q(t.owner_enabled === e.enabled);
			for (let n of [
				"target_payout_rate",
				"maximum_odds",
				"fixed_odds"
			]) e[n] !== void 0 && Q(Ji(t.rule[n], e[n]) === 0);
			let i = n.game_type === "UP_DOWN" ? ha(t.rule) : t.rule;
			Q(("stake_tier_id" in i ? i.stake_tier_id : "") === e.stake_tier_id && Ji(i.minimum_stake, e.minimum_stake) === 0 && Ji(i.maximum_stake, e.maximum_stake) === 0);
		}
		return Q([
			"operation_id",
			"operator_id",
			"client_request_id",
			"capability",
			"action",
			"target_type",
			"target_id",
			"reason",
			"before_json",
			"after_json",
			"result",
			"error_code",
			"created_at_ms",
			"completed_at_ms",
			"source_service",
			"trace_id"
		].every((e) => typeof i[e] == "string")), Q(Z(i.operation_id, 256) && Z(i.trace_id, 256) && Z(i.target_id, 256) && X(i.created_at_ms) && X(i.completed_at_ms)), Q(i.operator_id === t.operator_id && i.client_request_id === n.client_request_id && i.reason === n.reason && i.source_service === "agent_admin"), Q(i.result === "OPERATION_RESULT_SUCCEEDED" && i.error_code === "" && i.action === "ADMIN_ACTION_OWNER_CONFIG_PUBLISH" && i.capability === "prediction.owner.config.publish" && i.target_type === "owner_config"), !0;
	} catch {
		return !1;
	}
}
function Ya(e, t) {
	Q(ra(e) && ra(e.stored) && ra(e.receipt));
	let n = e.stored, r = e.receipt, i = t.body;
	Q(ra(n.key) && n.key.configSiteId === t.config_site_id && n.key.ownerAgentId === t.agent_id && n.key.gameType === i.game_type && n.key.symbol === i.symbol), Q(X(n.revision, !0) && BigInt(n.revision) === BigInt(i.based_owner_revision) + 1n && X(n.basedPublicVersion, !0) && X(n.basedSiteRevision)), i.based_on_public_version !== void 0 && Q(n.basedPublicVersion === i.based_on_public_version), Q(n.basedSiteRevision === "0" == (t.kind === "SITE" || t.config_site_id === "0")), Q(typeof n.disabled == "boolean" && (i.enabled === void 0 || n.disabled === !i.enabled)), Q(Array.isArray(n.overrides) && n.overrides.length > 0 && n.overrides.length <= 100);
	let a = /* @__PURE__ */ new Map();
	for (let e of n.overrides) {
		Q(ra(e) && ra(e.key) && e.key.gameType === i.game_type && e.key.symbol === i.symbol && Number.isSafeInteger(e.key.durationSeconds) && Number(e.key.durationSeconds) > 0);
		let t = String(e.key.durationSeconds);
		Q(!a.has(t) && typeof e.enabled == "boolean" && X(e.basedRuleEpoch, !0) && ra(e.bounds) && ra(e.odds)), Q(va(e.bounds.minimum) && va(e.bounds.maximum) && Ji(e.bounds.minimum, e.bounds.maximum) <= 0), i.game_type === "UP_DOWN" ? Q(na.includes(t) && Z(e.stakeTierId) && va(e.odds.targetPayoutRate) && Ji(e.odds.targetPayoutRate, "1") <= 0 && va(e.odds.maximumOdds) && Ji(e.odds.maximumOdds, "1") >= 0 && e.odds.fixedOdds === void 0) : Q(e.stakeTierId === "" && va(e.odds.fixedOdds) && Ji(e.odds.fixedOdds, "1") > 0 && e.odds.targetPayoutRate === void 0 && e.odds.maximumOdds === void 0), a.set(t, e);
	}
	for (let e of i.changes) {
		let t = a.get(e.duration_seconds);
		Q(t && ra(t.bounds) && ra(t.odds) && t.stakeTierId === e.stake_tier_id && t.basedRuleEpoch === e.based_rule_epoch && (e.enabled === void 0 || t.enabled === e.enabled)), Q(Ji(String(t.bounds.minimum), e.minimum_stake) === 0 && Ji(String(t.bounds.maximum), e.maximum_stake) === 0);
		for (let [n, r] of [
			["target_payout_rate", "targetPayoutRate"],
			["maximum_odds", "maximumOdds"],
			["fixed_odds", "fixedOdds"]
		]) e[n] !== void 0 && Q(Ji(String(t.odds[r]), e[n]) === 0);
	}
	Q([
		"operation_id",
		"operator_id",
		"client_request_id",
		"capability",
		"action",
		"target_type",
		"target_id",
		"reason",
		"before_json",
		"after_json",
		"result",
		"error_code",
		"created_at_ms",
		"completed_at_ms",
		"source_service",
		"trace_id"
	].every((e) => typeof r[e] == "string")), Q(Z(r.operation_id, 256) && Z(r.trace_id, 256) && typeof r.target_id == "string" && /^[a-f0-9]{64}$/.test(r.target_id) && X(r.created_at_ms) && X(r.completed_at_ms)), Q(r.operator_id === t.operator_id && r.client_request_id === i.client_request_id && r.reason === i.reason && r.source_service === "agent_admin"), Q(r.result === "OPERATION_RESULT_SUCCEEDED" && r.error_code === "" && r.action === "ADMIN_ACTION_SCOPED_CONFIG_PUBLISH" && r.target_type === "scoped_owner_config" && r.capability === "prediction." + (t.kind === "SITE" ? "site" : "owner") + ".config.publish");
	let o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(r.after_json), (e) => e.charCodeAt(0)))), s = (e) => Array.isArray(e) ? e.map(s) : ra(e) ? Object.fromEntries(Object.keys(e).sort().map((t) => [t, s(e[t])])) : e;
	return Q(JSON.stringify(s(o)) === JSON.stringify(s(n))), !0;
}
var Xa = /* @__PURE__ */ new WeakMap();
function Za(e, t, n) {
	let r = Xa.get(e);
	if (r) return Q(Ga(r.pending, t), "PENDING_EXISTS"), r.promise;
	let i = Wa(e);
	Q(Ga(i, t), "PENDING_CHANGED");
	let a = i.attempted, o = i.attempt + 1;
	Q(Number.isSafeInteger(o), "ATTEMPT_LIMIT"), e.setItem(Va, JSON.stringify({
		...i,
		attempted: !0,
		attempt: o
	}));
	let s = Wa(e);
	Q(s?.attempt === o && Ga(s, t), "PERSISTENCE_UNAVAILABLE");
	let c = Promise.resolve().then(async () => {
		try {
			let r = await n(t.body);
			return Ga(Wa(e), t) ? Ja(r, t) ? (qa(e, t), {
				status: "success",
				value: r
			}) : {
				status: "unknown",
				error: Error("INVALID_RECEIPT")
			} : {
				status: "superseded",
				error: null
			};
		} catch (n) {
			let r = Wa(e);
			if (!Ga(r, t)) return {
				status: "superseded",
				error: n
			};
			let i = ct(n, t.body.client_request_id), s = !a && i !== "unverified" && La(n);
			return r.attempt === o && (i === "rejected" || s) ? (qa(e, t), {
				status: "rejected",
				error: n
			}) : {
				status: "unknown",
				error: n
			};
		}
	}).finally(() => {
		Xa.get(e)?.promise === c && Xa.delete(e);
	});
	return Xa.set(e, {
		pending: t,
		promise: c
	}), c;
}
async function Qa(e, t, n, r) {
	let i = await Za(e, t, n);
	if (i.status !== "success") return i;
	try {
		return {
			...i,
			latest: await r(t.body),
			refreshFailed: !1
		};
	} catch {
		return {
			...i,
			latest: null,
			refreshFailed: !0
		};
	}
}
//#endregion
//#region src/prediction-config/agent/views/grid/config/model.ts
var $a = "grid.config.pending.v1", eo = /^(0|[1-9]\d*)(?:\.(\d+))?$/, to = /^[1-9]\d*$/, no = /^[A-Z0-9]{2,32}$/, ro = [
	"site_id",
	"symbol",
	"based_on_layout_version",
	"based_on_site_version",
	"client_request_id",
	"reason",
	"changes"
], io = [
	"config_id",
	"requested_agent_id",
	"agent_id",
	"inherited",
	"default_config_id",
	"default_version",
	"default_resolution_epoch",
	"default_enabled",
	"effective_enabled",
	"default_target_rtp",
	"default_min_order_amount",
	"default_max_order_amount"
], ao = [
	"based_on_config_id",
	"based_on_default_version",
	"based_on_default_resolution_epoch"
], oo = [
	"price_band_width",
	"column_duration_seconds",
	"price_decimals"
], so = [
	"enabled",
	"target_rtp",
	"min_multiplier",
	"max_multiplier",
	"min_order_amount",
	"max_order_amount"
];
function co(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function $(e, t = "INVALID_GRID_CONFIGURATION") {
	if (!e) throw Error(t);
}
function lo(e, t) {
	$(Object.keys(e).length === t.length && Object.keys(e).every((e) => t.includes(e)), "PENDING_CORRUPT");
}
function uo(e, t) {
	$(typeof e == "string" && e.length <= 128 && eo.test(e), "INVALID_DECIMAL");
	let [n, r = ""] = e.split("."), i = n.replace(/^0+(?=\d)/, ""), a = r.replace(/0+$/, "");
	return $(t === void 0 || a.length <= t, "INVALID_DECIMAL"), a ? i + "." + a : i;
}
function fo(e) {
	let [t, n = ""] = uo(e).split(".");
	return {
		whole: t,
		fraction: n
	};
}
function po(e, t) {
	let n = fo(e), r = fo(t);
	if (n.whole.length !== r.whole.length) return n.whole.length > r.whole.length ? 1 : -1;
	if (n.whole !== r.whole) return n.whole > r.whole ? 1 : -1;
	let i = Math.max(n.fraction.length, r.fraction.length), a = n.fraction.padEnd(i, "0"), o = r.fraction.padEnd(i, "0");
	return a === o ? 0 : a > o ? 1 : -1;
}
function mo(e, t) {
	let { whole: n, fraction: r } = fo(e), i = n + r, a = n.length + t, o;
	o = a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a);
	let [s, c = ""] = o.split("."), l = s.replace(/^0+(?=\d)/, "") || "0", u = c.replace(/0+$/, "");
	return u ? l + "." + u : l;
}
function ho(e) {
	let t = uo(e);
	return $(po(t, "0") > 0 && po(t, "1") <= 0, "INVALID_RTP"), mo(t, 2);
}
function go(e) {
	let t = uo(e);
	return $(po(t, "0") > 0 && po(t, "100") < 0, "INVALID_RTP"), mo(t, -2);
}
function _o(e = globalThis.crypto) {
	$(e && typeof e.getRandomValues == "function", "SECURE_RANDOM_UNAVAILABLE");
	let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	$(t instanceof Uint8Array && t.length === 16, "SECURE_RANDOM_UNAVAILABLE"), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function vo(e) {
	return $(typeof e == "string" && to.test(e) && po(e, "25") <= 0, "INVALID_LAYOUT_DURATION"), e;
}
function yo(e, t) {
	let n = uo(e, t);
	return $(po(n, "0") > 0, "INVALID_LAYOUT_WIDTH"), n;
}
function bo(e) {
	return $(e === null || typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 18, "INVALID_LAYOUT_PRECISION"), e;
}
function xo(e) {
	return $(typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 8, "INVALID_LAYOUT_PRECISION"), e;
}
function So(e, t) {
	t != null && $((uo(e).split(".")[1] ?? "").length <= t, "INVALID_LAYOUT_PRECISION");
}
function Co(e, t) {
	$(5 + (Number(e) + 1) * Number(t) <= 30, "INVALID_LAYOUT_HORIZON");
}
function wo(e) {
	return $(co(e), "INVALID_GRID_LAYOUT"), lo(e, [
		"row_count",
		"column_count",
		"column_duration_seconds",
		"price_band_width",
		"effective_from_ms",
		"editable",
		"affected_site_ids",
		..."price_decimals" in e ? ["price_decimals"] : []
	]), $([
		e.row_count,
		e.column_count,
		e.column_duration_seconds
	].every((e) => typeof e == "string" && e.length <= 128 && to.test(e)), "INVALID_GRID_LAYOUT"), $(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_LAYOUT"), $(typeof e.editable == "boolean", "INVALID_GRID_LAYOUT"), $(Array.isArray(e.affected_site_ids) && e.affected_site_ids.every((e) => typeof e == "string" && e.length > 0 && e.length <= 64 && e.trim() === e), "INVALID_GRID_LAYOUT"), $(new Set(e.affected_site_ids).size === e.affected_site_ids.length && (!e.editable || e.affected_site_ids.length > 0), "INVALID_GRID_LAYOUT"), {
		row_count: e.row_count,
		column_count: e.column_count,
		column_duration_seconds: e.column_duration_seconds,
		price_band_width: yo(e.price_band_width),
		..."price_decimals" in e ? { price_decimals: bo(e.price_decimals) } : {},
		effective_from_ms: e.effective_from_ms,
		editable: e.editable,
		affected_site_ids: [...e.affected_site_ids]
	};
}
function To(e) {
	$(co(e), "INVALID_GRID_CONFIGURATION"), lo(e, [
		"site_id",
		"symbol",
		"layout_version",
		"site_version",
		"effective_from_ms",
		"enabled",
		"target_rtp",
		"min_multiplier",
		"max_multiplier",
		"min_order_amount",
		"max_order_amount",
		..."layout" in e ? ["layout"] : [],
		..."config_id" in e ? io : [],
		...mt.filter((t) => t in e),
		..."availability_version" in e ? ["availability_version"] : []
	]), $(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "INVALID_GRID_CONFIGURATION"), $(typeof e.symbol == "string" && no.test(e.symbol), "INVALID_GRID_CONFIGURATION"), $([e.layout_version, e.site_version].every((e) => typeof e == "string" && to.test(e)), "INVALID_GRID_CONFIGURATION"), $(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_CONFIGURATION"), $(typeof e.enabled == "boolean", "INVALID_GRID_CONFIGURATION");
	let t = {
		site_id: e.site_id,
		symbol: e.symbol,
		layout_version: e.layout_version,
		site_version: e.site_version,
		effective_from_ms: e.effective_from_ms,
		enabled: e.enabled,
		target_rtp: uo(e.target_rtp),
		min_multiplier: uo(e.min_multiplier, 2),
		max_multiplier: uo(e.max_multiplier, 2),
		min_order_amount: uo(e.min_order_amount, 8),
		max_order_amount: uo(e.max_order_amount, 8)
	};
	if ($(po(t.target_rtp, "0") > 0 && po(t.target_rtp, "1") <= 0, "INVALID_GRID_CONFIGURATION"), $(po(t.min_multiplier, "1") >= 0 && po(t.max_multiplier, t.min_multiplier) >= 0, "INVALID_GRID_CONFIGURATION"), $(po(t.min_order_amount, "0") > 0 && po(t.max_order_amount, t.min_order_amount) >= 0, "INVALID_GRID_CONFIGURATION"), "config_id" in e) {
		for (let n of [
			"config_id",
			"default_config_id",
			"default_version",
			"default_resolution_epoch"
		]) $(typeof e[n] == "string" && to.test(e[n]) && po(e[n], "9223372036854775807") <= 0), t[n] = e[n];
		$(typeof e.requested_agent_id == "string" && /^(0|[1-9][0-9]*)$/.test(e.requested_agent_id) && po(e.requested_agent_id, "9223372036854775807") <= 0), $(e.agent_id === null || e.agent_id === e.requested_agent_id && e.agent_id !== "0"), t.requested_agent_id = e.requested_agent_id, t.agent_id = e.agent_id;
		for (let n of [
			"inherited",
			"default_enabled",
			"effective_enabled"
		]) $(typeof e[n] == "boolean"), t[n] = e[n];
		for (let n of [
			"default_target_rtp",
			"default_min_order_amount",
			"default_max_order_amount"
		]) t[n] = uo(e[n]);
	}
	return "availability_version" in e && ($(typeof e.availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.availability_version) && po(e.availability_version, "9223372036854775807") <= 0), t.availability_version = e.availability_version), Object.assign(t, bt(e, uo)), "layout" in e && (t.layout = wo(e.layout)), t;
}
function Eo(e, t, n) {
	let r = To(e);
	return $(r.site_id === t && r.symbol === n, "INVALID_GRID_TARGET"), r;
}
function Do(e, t, n, r, i, a = !1) {
	let o = To(e), s = To(t);
	$(o.site_id === s.site_id && o.symbol === s.symbol, "INVALID_GRID_TARGET"), $(typeof n == "string" && n.length <= 500 && n.trim().length > 0 && !n.includes("\0"), "INVALID_REASON"), $(typeof r == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(r), "INVALID_REQUEST_ID"), $(o.config_id && o.default_version && o.default_resolution_epoch, "CONFIG_IDENTITY_REQUIRED"), $(io.every((e) => o[e] === s[e]), "INVALID_GRID_TARGET"), $(JSON.stringify(bt(o, uo)) === JSON.stringify(bt(s, uo)), "INVALID_GRID_TARGET");
	let c = {};
	for (let e of so) o[e] !== s[e] && (c[e] = s[e]);
	for (let e of oo) o.layout?.[e] !== s.layout?.[e] && ($(a && o.layout?.editable && s.layout, "FIELD_FORBIDDEN"), c[e] = s.layout[e]);
	if (o.requested_agent_id !== "0" && !(c.enabled === !1 && Object.keys(c).length === 1) && ($(!s.enabled || o.default_enabled, "PLATFORM_LIMIT"), $(po(s.target_rtp, o.default_target_rtp) <= 0 && po(s.min_order_amount, o.default_min_order_amount) >= 0 && po(s.max_order_amount, o.default_max_order_amount) <= 0, "PLATFORM_LIMIT")), oo.some((e) => e in c)) {
		let e = o.layout;
		"price_decimals" in c && xo(c.price_decimals), So(s.layout.price_band_width, s.layout.price_decimals), yo(c.price_band_width ?? e.price_band_width, 18);
		let t = vo(c.column_duration_seconds ?? e.column_duration_seconds);
		$(po(e.row_count, "10000") <= 0 && po(e.column_count, "10000") <= 0 && Number(e.row_count) * Number(e.column_count) <= 1e4, "INVALID_GRID_LAYOUT"), Co(e.column_count, t);
	}
	if (!i && ("min_multiplier" in c || "max_multiplier" in c)) throw Error("FIELD_FORBIDDEN");
	return $(Object.keys(c).length > 0, "EMPTY_CHANGES"), {
		site_id: o.site_id,
		symbol: o.symbol,
		based_on_layout_version: o.layout_version,
		based_on_site_version: o.site_version,
		based_on_config_id: o.config_id,
		...o.requested_agent_id === "0" && c.enabled === !0 && o.availability_version !== void 0 ? { based_on_availability_version: o.availability_version } : {},
		...xt(o) ? { based_on_global_version: xt(o) } : {},
		based_on_default_version: o.default_version,
		based_on_default_resolution_epoch: o.default_resolution_epoch,
		client_request_id: r,
		reason: n,
		changes: c
	};
}
function Oo(e) {
	if ($(co(e), "PENDING_CORRUPT"), lo(e, [
		...ro,
		..."based_on_config_id" in e ? ao : [],
		..."based_on_global_version" in e ? ["based_on_global_version"] : [],
		..."based_on_availability_version" in e ? ["based_on_availability_version"] : []
	]), "based_on_availability_version" in e && $(typeof e.based_on_availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_availability_version) && po(e.based_on_availability_version, "9223372036854775807") <= 0 && co(e.changes) && e.changes.enabled === !0, "PENDING_CORRUPT"), "based_on_global_version" in e && $(typeof e.based_on_global_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_global_version) && po(e.based_on_global_version, "9223372036854775807") <= 0, "PENDING_CORRUPT"), "based_on_config_id" in e) for (let t of ao) $(typeof e[t] == "string" && to.test(e[t]) && po(e[t], "9223372036854775807") <= 0, "PENDING_CORRUPT");
	$(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "PENDING_CORRUPT"), $(typeof e.symbol == "string" && no.test(e.symbol), "PENDING_CORRUPT"), $(typeof e.based_on_layout_version == "string" && to.test(e.based_on_layout_version), "PENDING_CORRUPT"), $(typeof e.based_on_site_version == "string" && to.test(e.based_on_site_version), "PENDING_CORRUPT"), $(typeof e.client_request_id == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(e.client_request_id), "PENDING_CORRUPT"), $(typeof e.reason == "string" && e.reason.length <= 500 && e.reason.trim().length > 0 && !e.reason.includes("\0"), "PENDING_CORRUPT"), $(co(e.changes) && Object.keys(e.changes).length > 0 && Object.keys(e.changes).every((e) => [...so, ...oo].includes(e)), "PENDING_CORRUPT");
	for (let [t, n] of Object.entries(e.changes)) t === "enabled" ? $(typeof n == "boolean", "PENDING_CORRUPT") : t === "price_decimals" ? xo(n) : t === "price_band_width" ? yo(n, 18) : t === "column_duration_seconds" ? vo(n) : uo(n, t.includes("order_amount") ? 8 : t.includes("multiplier") ? 2 : void 0);
}
function ko(e) {
	if (e && typeof e == "object") {
		Object.freeze(e);
		for (let t of Object.values(e)) ko(t);
	}
	return e;
}
function Ao(e, t) {
	return !!e && JSON.stringify(e) === JSON.stringify(t);
}
function jo(e) {
	let t = e.getItem($a);
	if (t === null) return null;
	$(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return $(co(n), "PENDING_CORRUPT"), lo(n, [
		"schema",
		"operator_id",
		"command"
	]), $(n.schema === 1 && typeof n.operator_id == "string" && to.test(n.operator_id), "PENDING_CORRUPT"), Oo(n.command), ko(n);
}
function Mo(e, t, n) {
	$(to.test(t), "IDENTITY_UNCONFIRMED"), $(jo(e) === null, "PENDING_EXISTS"), Oo(n);
	let r = {
		schema: 1,
		operator_id: t,
		command: JSON.parse(JSON.stringify(n))
	};
	e.setItem($a, JSON.stringify(r));
	let i = jo(e);
	return $(Ao(i, r), "PERSISTENCE_UNAVAILABLE"), i;
}
function No(e, t) {
	return $(to.test(e), "IDENTITY_UNCONFIRMED"), Oo(t), ko({
		operator_id: e,
		command: structuredClone(t)
	});
}
function Po(e, t, n, r) {
	return Oo(t.command), Oo(r), $(t.operator_id === n && JSON.stringify(t.command) === JSON.stringify(r), "STALE_CONFIRMATION"), Mo(e, t.operator_id, t.command);
}
function Fo(e, t) {
	let n = jo(e);
	return n ? n.operator_id === t ? {
		status: "bound",
		pending: n
	} : {
		status: "foreign",
		pending: n
	} : { status: "none" };
}
function Io(e, t) {
	return co(e) ? e.operation_status === "SUCCEEDED" && typeof e.operation_id == "string" && to.test(e.operation_id) && e.site_id === t.command.site_id && e.symbol === t.command.symbol && typeof e.layout_version == "string" && to.test(e.layout_version) && typeof e.site_version == "string" && to.test(e.site_version) && typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms) && typeof e.changed == "boolean" && [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state)) : !1;
}
function Lo(e) {
	return co(e) && e.error_code === "RECEIPT_UNCONFIRMED" && e.operation_status === "UNKNOWN";
}
async function Ro(e, t, n, r) {
	$(Ao(jo(e), t), "PENDING_CHANGED");
	try {
		let i = await r(n === "recover" ? "save" : n, structuredClone(t.command));
		return Io(i, t) ? (Ao(jo(e), t) && e.removeItem($a), {
			status: "success",
			value: i
		}) : {
			status: "unknown",
			error: /* @__PURE__ */ Error("INVALID_RECEIPT")
		};
	} catch (r) {
		if ((co(r) ? r.operation_status : void 0) === "FAILED" && (n === "save" || n === "recover" && co(r) && r.error_code === "VERSION_CONFLICT")) {
			let n = Ao(jo(e), t);
			return n && e.removeItem($a), {
				status: "rejected",
				error: r,
				journalCleared: n
			};
		}
		return {
			status: "unknown",
			error: r
		};
	}
}
var zo = class {
	generation = 0;
	controller;
	next(e) {
		this.controller?.abort();
		let t = ++this.generation, n = new AbortController();
		return this.controller = n, {
			signal: n.signal,
			current: (r) => t === this.generation && !n.signal.aborted && r === e
		};
	}
	close() {
		this.generation++, this.controller?.abort();
	}
};
//#endregion
//#region src/prediction-config/agent/views/grid/config/pending-scope.ts
function Bo(e, t) {
	if (t?.kind !== "SITE") return e;
	if (t.agent_id !== "0" || !/^[1-9][0-9]*$/.test(t.operator_id) || !/^[1-9][0-9]*$/.test(t.tenant_id ?? "")) throw Error("INVALID_GRID_ACTOR");
	let n = `white-label:${t.tenant_id}:${t.operator_id}:`;
	return {
		getItem: (t) => e.getItem(n + t),
		setItem: (t, r) => e.setItem(n + t, r),
		removeItem: (t) => e.removeItem(n + t)
	};
}
//#endregion
//#region src/prediction-config/agent/views/grid/config/directory.ts
function Vo(e, t, n = !1) {
	return Ho(e.filter((e) => n || e.default_enabled).map((e) => ({
		...e,
		configured: !0
	})), t);
}
function Ho(e, t, n = (e) => !!e.enabled) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = e.trim().toUpperCase();
		r.has(t) || r.set(t, r.size);
	}
	return [...e].sort((e, t) => Number(n(t)) - Number(n(e)) || (r.get(e.symbol) ?? 2 ** 53 - 1) - (r.get(t.symbol) ?? 2 ** 53 - 1) || e.symbol.localeCompare(t.symbol));
}
//#endregion
//#region src/prediction-config/agent/views/grid/config/index.vue?vue&type=script&setup=true&lang.ts
var Uo = {
	class: "grid-config",
	"data-grid-config": "agent"
}, Wo = { key: 3 }, Go = {
	key: 5,
	class: "pending-bar"
}, Ko = { class: "pending-actions" }, qo = { class: "grid-layout" }, Jo = { class: "symbol-panel" }, Yo = { class: "panel-heading" }, Xo = {
	key: 1,
	class: "directory-error",
	role: "alert"
}, Zo = { class: "symbol-list" }, Qo = ["disabled", "onClick"], $o = {
	key: 0,
	class: "symbol-unconfigured"
}, es = { key: 2 }, ts = { class: "config-panel" }, ns = { class: "config-heading" }, rs = { "data-config-updated-at": "" }, is = { key: 0 }, as = { class: "config-heading__actions" }, os = {
	key: 0,
	class: "parameter-description"
}, ss = {
	key: 0,
	class: "parameter-card",
	"data-price-precision": ""
}, cs = { class: "parameter-heading" }, ls = { class: "parameter-description" }, us = { class: "fields" }, ds = { class: "parameter-card" }, fs = { class: "parameter-heading" }, ps = { class: "parameter-description" }, ms = { class: "fields odds-fields" }, hs = { key: 0 }, gs = { key: 1 }, _s = { class: "parameter-card" }, vs = { class: "parameter-heading" }, ys = { class: "parameter-description" }, bs = { class: "fields limit-fields" }, xs = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "index",
	props: { actor: {} },
	setup(e, { expose: n }) {
		let { t: r, te: u, locale: p } = Te(), m = (e, t) => r(`predictionPages.gridConfig.${e}`, t), { initializeGridSite: h, initializeGridMerchant: g, gridConfigSymbols: _, gridConfigCatalog: te, gridConfigReceipt: re, gridConfigSite: y, saveGridConfig: x } = xe().grid, S = Ce(), ae = e, w = a(() => ae.actor?.kind === "SITE"), E = () => Bo(sessionStorage, ae.actor), O = Se(), k = (e) => O.perms.includes("*") || O.perms.includes(e), M = a(() => k("prediction_config:lists") && (!w.value || O.userInfo.can_manage_prediction_config === !0 && ae.actor?.operator_id === String(O.userInfo.id))), N = M, P = a(() => {
			let e = String(O.userInfo.id || "");
			return /^[1-9]\d*$/.test(e) ? e : "";
		}), F = a(() => `${P.value}:${O.token ?? ""}:${ae.actor?.kind ?? ""}:${ae.actor?.tenant_id ?? ""}:${ae.actor?.config_site_id ?? ""}`), I = b([]), L = b(""), R = b(""), z = b(""), B = b(null), V = b(null), H = b(""), U = b("通过预测网格配置页面保存配置"), W = b(!1), pe = b(!1), me = b(!1), he = b(!1), G = b(!1), ge = b(), _e = a(() => ge.value?.() ?? ""), ve = b(), ye = a(() => ve.value?.() ?? ""), K = b("info"), q = b(null), be = b(!1), Ee = b(""), De = b(!1), Oe = new zo(), ke = new zo(), Ae = new zo(), je, Me = 0, Ne = a(() => M.value ? P.value ? "" : m("operatorUnknown") : m("readDenied")), Pe = a(() => I.value.find((e) => e.site_id === L.value)), Fe = a(() => w.value && Pe.value?.can_edit_limits === !0), Ie = b([]), Le = b(!1), J = a(() => Vo(Pe.value?.products ?? [], Ie.value, w.value)), Re = a(() => {
			let e = z.value.trim().toUpperCase();
			return J.value.filter((t) => !e || t.symbol.includes(e));
		}), ze = a(() => {
			if (!B.value || !V.value) return !1;
			try {
				return ho(B.value.target_rtp) !== H.value || [
					"enabled",
					"min_multiplier",
					"max_multiplier",
					"min_order_amount",
					"max_order_amount"
				].some((e) => B.value[e] !== V.value[e]);
			} catch {
				return !0;
			}
		}), Be = a(() => q.value ? q.value.operator_id === P.value ? "bound" : "foreign" : "none"), Ve = a(() => Be.value === "bound" ? q.value : null), He = a(() => Be.value === "foreign"), Ue = a(() => ze.value || !!q.value || G.value), We = a(() => M.value && N.value && !!Pe.value?.can_edit && !!P.value && !!B.value && !q.value && !be.value && !he.value && !G.value), Ge = a(() => !!Ve.value && M.value && N.value && I.value.some((e) => e.site_id === Ve.value.command.site_id && e.can_edit)), Ke = a(() => Ge.value && pe.value && !me.value && !he.value && !G.value && !be.value && !De.value && Ee.value === JSON.stringify(Ve.value));
		function qe(e) {
			let t = e, n = t?.error_code || t?.message, i = `predictionPages.gridConfig.errors.${n}`;
			if (n && /^[A-Z0-9_]+$/.test(n) && u(i)) return r(i);
			let a = t?.message;
			return [a && !(p.value === "en-US" && /\p{Script=Han}/u.test(a)) ? a : m("requestFailed"), t?.error_code].filter(Boolean).join(" · ");
		}
		let Je = a(() => {
			let e = [B.value?.effective_from_ms, B.value?.layout?.effective_from_ms].filter((e) => typeof e == "string" && /^[1-9][0-9]*$/.test(e)).reduce((e, t) => BigInt(e) > BigInt(t) ? e : t, "0");
			return e === "0" ? m("notProvided") : Yi(e, p.value);
		});
		function Ye(e) {
			if (!e || !Array.isArray(e.sites)) throw Error("INVALID_SYMBOL_DIRECTORY");
			let t = /* @__PURE__ */ new Set();
			for (let n of e.sites) {
				if (!n || typeof n.site_id != "string" || !n.site_id || n.site_id.trim() !== n.site_id || typeof n.can_edit != "boolean" || typeof n.can_edit_limits != "boolean" || !Array.isArray(n.products) || t.has(n.site_id)) throw Error("INVALID_SYMBOL_DIRECTORY");
				t.add(n.site_id);
				let e = /* @__PURE__ */ new Set();
				for (let t of n.products) {
					if (!t || typeof t.symbol != "string" || !/^[A-Z0-9]{2,32}$/.test(t.symbol) || typeof t.enabled != "boolean" || typeof t.default_enabled != "boolean" || e.has(t.symbol)) throw Error("INVALID_SYMBOL_DIRECTORY");
					e.add(t.symbol);
				}
			}
			return e.sites.filter((e) => !w.value || e.site_id === ae.actor?.config_site_id).map((e) => ({
				...e,
				products: e.products.filter((e) => w.value || e.default_enabled)
			}));
		}
		function Xe() {
			try {
				let e = Fo(E(), P.value);
				q.value = e.pending ?? null, be.value = !1;
			} catch {
				be.value = !0, q.value = null;
			}
		}
		function Ze() {
			return `${F.value}:${L.value}:${R.value}`;
		}
		function Qe() {
			ke.close(), B.value = null, V.value = null, H.value = "", U.value = "通过预测网格配置页面保存配置", he.value = !1;
		}
		async function $e(e) {
			if (pe.value = !1, Oe.close(), Ae.close(), Ee.value = "", Qe(), I.value = [], Ie.value = [], Le.value = !1, L.value = "", R.value = "", z.value = "", ge.value = void 0, ve.value = void 0, Xe(), Ne.value || be.value) return;
			let t = Oe.next(F.value);
			me.value = !0;
			try {
				if (w.value) {
					if (!h || !ae.actor?.config_site_id) throw Error("SITE_UNAVAILABLE");
					Ve.value || await h(ae.actor.config_site_id, t.signal);
				} else await g(t.signal);
				if (!t.current(F.value)) return;
				let [n, r] = await Promise.allSettled([te(t.signal), _(t.signal)]);
				if (!t.current(F.value)) return;
				if (r.status === "fulfilled" && Array.isArray(r.value) && r.value.every((e) => typeof e == "string") ? Ie.value = r.value : Le.value = !0, n.status === "rejected") throw n.reason;
				I.value = Ye(n.value), pe.value = !0;
				let i = Ve.value ?? (e ? { command: e } : null), a = i && I.value.some((e) => e.site_id === i.command.site_id) ? i.command.site_id : I.value[0]?.site_id || "";
				L.value = a;
				let o = I.value.find((e) => e.site_id === a), s = i && i.command.site_id === a && o?.products.some((e) => e.symbol === i.command.symbol) ? i.command.symbol : J.value.find((e) => e.configured)?.symbol || "";
				R.value = s, s && (je = nt());
			} catch (e) {
				t.current(F.value) && (ge.value = () => qe(e));
			} finally {
				t.current(F.value) && (me.value = !1);
			}
		}
		function et(e) {
			Ue.value || (Qe(), L.value = e, R.value = J.value.find((e) => e.configured)?.symbol || "", R.value && (je = nt()));
		}
		function tt(e) {
			e === R.value || Ue.value || !Pe.value?.products.some((t) => t.symbol === e) || (Qe(), R.value = e, je = nt());
		}
		async function nt() {
			if (Qe(), !M.value || !L.value || !R.value) return;
			let e = L.value, t = R.value, n = Ze(), r = ke.next(n);
			he.value = !0;
			try {
				let n = await y(e, t, r.signal);
				if (!r.current(Ze())) return;
				let i = Eo(n, e, t);
				if (w.value && i.requested_agent_id !== "0") throw Error("CONFIG_IDENTITY_REQUIRED");
				B.value = i, V.value = structuredClone(i), H.value = ho(i.target_rtp);
			} catch (e) {
				r.current(Ze()) && (ge.value = () => qe(e));
			} finally {
				r.current(Ze()) && (he.value = !1);
			}
		}
		function rt(e) {
			return e.symbol === R.value && V.value ? V.value.enabled && (w.value || V.value.default_enabled !== !1) : e.enabled;
		}
		function it(e) {
			return !w.value && e.symbol === R.value && B.value?.default_enabled === !1 || !Pe.value?.products.some((t) => t.symbol === e.symbol) || !N.value || !Pe.value?.can_edit || he.value || G.value || !!q.value || be.value || ze.value && e.symbol !== R.value;
		}
		async function at(e, t) {
			typeof t != "boolean" || it(e) || (e.symbol !== R.value && (tt(e.symbol), await je), V.value && V.value.symbol === e.symbol && !it(e) && (V.value.enabled = t, ot()));
		}
		function ot() {
			ve.value = void 0;
		}
		async function st() {
			if (!We.value || !B.value || !V.value || !P.value) return;
			let e;
			try {
				e = Do(B.value, {
					...V.value,
					target_rtp: go(H.value)
				}, U.value, _o(), Fe.value, !1);
			} catch (e) {
				if (e instanceof Error && e.message === "EMPTY_CHANGES") {
					ve.value = void 0, ce.success(m("saved"));
					return;
				}
				K.value = "warning", ve.value = () => qe(e);
				return;
			}
			let t = No(P.value, e);
			try {
				await le.confirm(m("confirmChanges", {
					site: e.site_id,
					symbol: e.symbol,
					count: Object.keys(e.changes).length
				}), m("confirmTitle"), {
					type: "warning",
					confirmButtonText: m("confirmSave"),
					cancelButtonText: r("predictionPages.cancel")
				});
			} catch {
				return;
			}
			if (Xe(), !We.value || !B.value || !V.value) {
				K.value = "warning", ve.value = () => m("saveCancelled");
				return;
			}
			let n;
			try {
				n = Do(B.value, {
					...V.value,
					target_rtp: go(H.value)
				}, U.value, t.command.client_request_id, Fe.value, !1);
			} catch {
				K.value = "warning", ve.value = () => m("saveCancelled");
				return;
			}
			let i;
			try {
				i = Po(E(), t, P.value, n), Xe();
			} catch (e) {
				if (e?.message === "STALE_CONFIRMATION") {
					K.value = "warning", ve.value = () => m("saveCancelled");
					return;
				}
				be.value = !0;
				return;
			}
			ut(i, "save");
		}
		async function ct() {
			Xe(), !(!Ve.value || !Ge.value || G.value || De.value) && ut(Ve.value, "receipt");
		}
		async function lt() {
			if (Xe(), !Ke.value || !Ve.value) return;
			let e = Ve.value;
			De.value = !0;
			try {
				await le.confirm(m("recoverPrompt", {
					site: e.command.site_id,
					symbol: e.command.symbol,
					id: e.command.client_request_id
				}), m("recoveryTitle"), {
					type: "warning",
					confirmButtonText: m("confirmRecovery"),
					cancelButtonText: r("predictionPages.cancel")
				});
			} catch {
				return;
			} finally {
				De.value = !1;
			}
			if (Xe(), !Ke.value || JSON.stringify(e) !== JSON.stringify(Ve.value)) {
				K.value = "warning", ve.value = () => m("recoveryCancelled");
				return;
			}
			await ut(e, "recover");
		}
		async function ut(e, t) {
			let n = ++Me, r = Ze(), i = Ae.next(r);
			G.value = !0, Ee.value = "", ve.value = void 0;
			try {
				let n = await Ro(E(), e, t, (e, t) => e === "save" ? x(t) : re(t));
				if (!i.current(Ze())) return;
				if (Xe(), n.status === "success") {
					let e = P.value;
					U.value = "通过预测网格配置页面保存配置", G.value = !1, await $e(), e === P.value && (K.value = "warning", ve.value = _e.value ? () => m("savedRefreshFailed") : void 0, _e.value || ce.success(m("saved")));
				} else if (t === "recover" && n.status === "rejected" && n.error?.error_code === "VERSION_CONFLICT") if (!n.journalCleared || q.value || be.value) K.value = "warning", ve.value = () => m("localRecordChanged");
				else {
					let t = P.value;
					if (await $e(e.command), L.value && R.value && je && await je, t === P.value) {
						K.value = "warning";
						let t = L.value === e.command.site_id && R.value === e.command.symbol && I.value.some((t) => t.site_id === e.command.site_id && t.products.some((t) => t.symbol === e.command.symbol)), n = !!_e.value || !B.value;
						ve.value = () => m("superseded", { details: t ? m(n ? "refreshFailed" : "useLatest") : m("targetHidden", {
							site: e.command.site_id,
							symbol: e.command.symbol
						}) });
					}
				}
				else K.value = n.status === "unknown" ? "warning" : "info", t === "receipt" && Lo(n.error) && JSON.stringify(Ve.value) === JSON.stringify(e) ? (Ee.value = JSON.stringify(e), ve.value = () => m("receiptMissing")) : t === "recover" ? ve.value = () => m("recoveryPending", { error: qe(n.error) }) : ve.value = () => n.status === "unknown" ? m("requestUnconfirmed") : m("saveRejected", { error: qe(n.error) });
			} catch (e) {
				i.current(Ze()) && (Xe(), K.value = "warning", ve.value = () => m("pendingError", { error: qe(e) }));
			} finally {
				n === Me && (G.value = !1, Xe());
			}
		}
		async function dt() {
			if (!Ue.value) return !0;
			try {
				return await le.confirm(m("leavePrompt"), m("leaveTitle"), { type: "warning" }), !0;
			} catch {
				return !1;
			}
		}
		function ft() {
			return JSON.stringify({
				operator: P.value,
				site: L.value,
				symbol: R.value,
				snapshot: B.value,
				draft: V.value,
				rtp: H.value,
				reason: U.value
			});
		}
		async function pt() {
			if (!G.value) {
				if (ze.value) {
					let e = ft();
					try {
						await le.confirm(m("refreshPrompt"), m("refreshTitle"), { type: "warning" });
					} catch {
						return;
					}
					if (G.value || e !== ft()) {
						K.value = "warning", ve.value = () => m("refreshCancelled");
						return;
					}
				}
				await $e();
			}
		}
		function mt(e) {
			Ue.value && (e.preventDefault(), e.returnValue = "");
		}
		return oe(() => [
			F.value,
			M.value,
			N.value
		], () => $e(), { immediate: !0 }), we(dt), window.addEventListener("beforeunload", mt), ne(() => {
			Ee.value = "", pe.value = !1, Oe.close(), ke.close(), Ae.close(), window.removeEventListener("beforeunload", mt);
		}), n({
			hasBlockingWork: Ue,
			confirmLeave: dt,
			refresh: pt,
			loading: me
		}), (e, n) => (v(), c("section", Uo, [
			Ne.value ? (v(), o(T(A), {
				key: 0,
				title: Ne.value,
				type: "warning",
				closable: !1
			}, null, 8, ["title"])) : be.value ? (v(), o(T(A), {
				key: 1,
				title: m("storageCorrupt"),
				type: "error",
				closable: !1
			}, null, 8, ["title"])) : He.value ? (v(), o(T(A), {
				key: 2,
				title: m("foreignPending"),
				type: "error",
				closable: !1
			}, null, 8, ["title"])) : s("", !0),
			_e.value ? (v(), c("div", Wo, [f(T(A), {
				title: _e.value,
				type: "error",
				closable: !1
			}, null, 8, ["title"]), f(T(j), {
				loading: me.value || he.value,
				disabled: G.value || !!q.value,
				onClick: pt
			}, {
				default: D(() => [d(C(T(r)("predictionPages.retry")), 1)]),
				_: 1
			}, 8, ["loading", "disabled"])])) : s("", !0),
			ye.value ? (v(), o(T(A), {
				key: 4,
				title: ye.value,
				type: K.value,
				closable: !1
			}, null, 8, ["title", "type"])) : s("", !0),
			Ve.value ? (v(), c("div", Go, [l("div", null, [l("strong", null, C(m("pendingTitle")), 1), l("small", null, C(Ve.value.command.site_id) + " · " + C(Ve.value.command.symbol) + " · " + C(Ve.value.command.client_request_id), 1)]), l("div", Ko, [f(T(j), {
				type: "warning",
				loading: G.value,
				disabled: !Ge.value || De.value,
				onClick: ct
			}, {
				default: D(() => [d(C(m("queryReceipt")), 1)]),
				_: 1
			}, 8, ["loading", "disabled"]), Ke.value || De.value ? (v(), o(T(j), {
				key: 0,
				type: "warning",
				disabled: !Ke.value,
				onClick: lt
			}, {
				default: D(() => [d(C(m("recoverOriginal")), 1)]),
				_: 1
			}, 8, ["disabled"])) : s("", !0)])])) : s("", !0),
			f(Tn, {
				loading: me.value,
				"hide-content": me.value,
				"min-height": "0px",
				class: "grid-loading-region"
			}, {
				default: D(() => [l("div", qo, [l("aside", Jo, [
					l("div", Yo, [l("strong", null, C(m("tradingPairs")), 1), l("span", null, C(m("pairCount", { count: Re.value.length })), 1)]),
					I.value.length > 1 ? (v(), o(T(de), {
						key: 0,
						modelValue: L.value,
						"onUpdate:modelValue": n[0] ||= (e) => L.value = e,
						"aria-label": m("selectSite"),
						disabled: Ue.value,
						onChange: et
					}, {
						default: D(() => [(v(!0), c(i, null, ie(I.value, (e) => (v(), o(T(ue), {
							key: e.site_id,
							label: e.site_id,
							value: e.site_id
						}, null, 8, ["label", "value"]))), 128))]),
						_: 1
					}, 8, [
						"modelValue",
						"aria-label",
						"disabled"
					])) : s("", !0),
					Le.value ? (v(), c("p", Xo, [d(C(m("directoryUnavailable")), 1), f(T(j), {
						link: "",
						type: "primary",
						disabled: Ue.value,
						onClick: pt
					}, {
						default: D(() => [d(C(T(r)("predictionPages.retry")), 1)]),
						_: 1
					}, 8, ["disabled"])])) : s("", !0),
					f(T(t), {
						modelValue: z.value,
						"onUpdate:modelValue": n[1] ||= (e) => z.value = e,
						clearable: "",
						placeholder: m("searchPairs"),
						"aria-label": m("searchPairs")
					}, null, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					]),
					l("div", Zo, [(v(!0), c(i, null, ie(Re.value, (e) => (v(), c("div", {
						key: e.symbol,
						class: ee(["symbol-row", { active: e.symbol === R.value }])
					}, [
						l("button", {
							type: "button",
							class: "symbol-button",
							disabled: !e.configured || Ue.value && e.symbol !== R.value,
							onClick: (t) => tt(e.symbol)
						}, [f(T(S), { symbol: e.symbol }, null, 8, ["symbol"])], 8, Qo),
						e.configured ? (v(), o(T(fe), {
							key: 1,
							"model-value": rt(e),
							disabled: it(e),
							"aria-label": m("enablePair", { symbol: e.symbol }),
							onChange: (t) => at(e, t)
						}, null, 8, [
							"model-value",
							"disabled",
							"aria-label",
							"onChange"
						])) : (v(), c("span", $o, C(m("unconfigured")), 1)),
						e.symbol === R.value && ze.value ? (v(), c("small", es, C(m("unsaved")), 1)) : s("", !0)
					], 2))), 128)), !me.value && Pe.value && !Re.value.length ? (v(), o(T(se), {
						key: 0,
						description: m("noProducts"),
						"image-size": 56
					}, null, 8, ["description"])) : s("", !0)])
				]), l("main", ts, [!me.value && !I.value.length && !_e.value ? (v(), o(T(se), {
					key: 0,
					description: m("noSites")
				}, null, 8, ["description"])) : Pe.value && !R.value ? (v(), o(T(se), {
					key: 1,
					description: m("selectPair")
				}, null, 8, ["description"])) : B.value && V.value ? (v(), c(i, { key: 2 }, [
					l("header", ns, [l("div", null, [
						l("h2", null, C(m("heading", { symbol: B.value.symbol })), 1),
						l("p", rs, C(m("updated", { time: Je.value })), 1),
						I.value.length > 1 ? (v(), c("p", is, C(m("currentSite", { site: B.value.site_id })), 1)) : s("", !0)
					]), l("div", as, [f(T(j), { onClick: n[2] ||= (e) => W.value = !0 }, {
						default: D(() => [d(C(m("guideButton")), 1)]),
						_: 1
					}), T(N) ? (v(), o(T(j), {
						key: 0,
						type: "primary",
						loading: G.value,
						disabled: !We.value,
						onClick: st
					}, {
						default: D(() => [d(C(m("saveButton")), 1)]),
						_: 1
					}, 8, ["loading", "disabled"])) : s("", !0)])]),
					B.value.requested_agent_id === "0" ? s("", !0) : (v(), c("p", os, C(m("sourceLimits", {
						source: B.value.inherited ? m("inherited") : m("merchant"),
						rate: B.value.default_target_rtp ? `${T(ho)(B.value.default_target_rtp)}%` : "—",
						minimum: B.value.default_min_order_amount ?? "—",
						maximum: B.value.default_max_order_amount ?? "—"
					})), 1)),
					!w.value && B.value.default_enabled === !1 ? (v(), o(T(A), {
						key: 1,
						title: m("platformDisabled"),
						type: "info",
						closable: !1
					}, null, 8, ["title"])) : s("", !0)
				], 64)) : s("", !0), f(Tn, {
					class: "grid-config__detail",
					loading: he.value && !me.value,
					"hide-content": he.value && !B.value
				}, {
					default: D(() => [B.value && V.value ? (v(), c(i, { key: 0 }, [
						B.value.layout ? (v(), c("article", ss, [l("header", cs, [l("h3", null, C(m("pricePrecision")), 1), l("p", ls, C(m("platformReadOnly")), 1)]), l("div", us, [l("label", null, [l("span", null, C(m("decimals", { value: B.value.layout.price_decimals == null ? m("decimalsUnset") : m("decimalPlaces", { count: B.value.layout.price_decimals }) })), 1)])])])) : s("", !0),
						l("article", ds, [l("header", fs, [l("h3", null, C(m("odds")), 1), l("p", ps, C(m("oddsHint")), 1)]), l("div", ms, [
							l("label", null, [
								l("span", null, [d(C(m("targetRtp")), 1), f(On, {
									label: m("targetRtp"),
									"help-label": m("helpLabel", { label: m("targetRtp") }),
									content: m("rtpExample")
								}, null, 8, [
									"label",
									"help-label",
									"content"
								])]),
								f(Fn, {
									"input-component": T(t),
									modelValue: H.value,
									"onUpdate:modelValue": n[3] ||= (e) => H.value = e,
									disabled: !We.value,
									inputmode: "decimal",
									onInput: ot
								}, {
									append: D(() => [...n[9] ||= [d("%", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								]),
								l("small", null, C(m("rtpExample")), 1)
							]),
							Fe.value ? (v(), c("label", hs, [l("span", null, C(m("minOdds")), 1), f(Fn, {
								"input-component": T(t),
								modelValue: V.value.min_multiplier,
								"onUpdate:modelValue": n[4] ||= (e) => V.value.min_multiplier = e,
								disabled: !We.value,
								inputmode: "decimal",
								onInput: ot
							}, {
								append: D(() => [...n[10] ||= [d("x", -1)]]),
								_: 1
							}, 8, [
								"input-component",
								"modelValue",
								"disabled"
							])])) : s("", !0),
							Fe.value ? (v(), c("label", gs, [l("span", null, C(m("maxOdds")), 1), f(Fn, {
								"input-component": T(t),
								modelValue: V.value.max_multiplier,
								"onUpdate:modelValue": n[5] ||= (e) => V.value.max_multiplier = e,
								disabled: !We.value,
								inputmode: "decimal",
								onInput: ot
							}, {
								append: D(() => [...n[11] ||= [d("x", -1)]]),
								_: 1
							}, 8, [
								"input-component",
								"modelValue",
								"disabled"
							])])) : s("", !0)
						])]),
						l("article", _s, [l("header", vs, [l("h3", null, C(m("limits")), 1), l("p", ys, C(m("ordersPerCell", { symbol: B.value.symbol })), 1)]), l("div", bs, [l("label", null, [l("span", null, [d(C(m("minStake")), 1), f(On, {
							label: m("minStake"),
							"help-label": m("helpLabel", { label: m("minStake") }),
							content: m("minStakeHelp")
						}, null, 8, [
							"label",
							"help-label",
							"content"
						])]), f(Fn, {
							"input-component": T(t),
							modelValue: V.value.min_order_amount,
							"onUpdate:modelValue": n[6] ||= (e) => V.value.min_order_amount = e,
							disabled: !We.value,
							inputmode: "decimal",
							onInput: ot
						}, {
							append: D(() => [...n[12] ||= [d("USDT", -1)]]),
							_: 1
						}, 8, [
							"input-component",
							"modelValue",
							"disabled"
						])]), l("label", null, [l("span", null, [d(C(m("maxStake")), 1), f(On, {
							label: m("maxStake"),
							"help-label": m("helpLabel", { label: m("maxStake") }),
							content: m("maxStakeHelp")
						}, null, 8, [
							"label",
							"help-label",
							"content"
						])]), f(Fn, {
							"input-component": T(t),
							modelValue: V.value.max_order_amount,
							"onUpdate:modelValue": n[7] ||= (e) => V.value.max_order_amount = e,
							disabled: !We.value,
							inputmode: "decimal",
							onInput: ot
						}, {
							append: D(() => [...n[13] ||= [d("USDT", -1)]]),
							_: 1
						}, 8, [
							"input-component",
							"modelValue",
							"disabled"
						])])])]),
						T(N) ? s("", !0) : (v(), o(T(A), {
							key: 1,
							title: m("readOnly"),
							type: "info",
							closable: !1
						}, null, 8, ["title"]))
					], 64)) : s("", !0)]),
					_: 1
				}, 8, ["loading", "hide-content"])])])]),
				_: 1
			}, 8, ["loading", "hide-content"]),
			f(br, {
				modelValue: W.value,
				"onUpdate:modelValue": n[8] ||= (e) => W.value = e
			}, null, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-1d8acb6f"]]), Ss = {
	class: "prediction-config prediction-table-page",
	"data-prediction-page": "OWNER_CONFIG"
}, Cs = ["aria-label"], ws = {
	class: "game-choice-icon",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, Ts = { class: "game-choice-content" }, Es = {
	key: 0,
	role: "alert"
}, Ds = {
	key: 1,
	role: "alert"
}, Os = {
	key: 4,
	class: "config-layout"
}, ks = ["aria-label"], As = {
	key: 0,
	class: "catalog-error",
	role: "alert"
}, js = { class: "symbol-list" }, Ms = [
	"aria-pressed",
	"disabled",
	"onClick"
], Ns = ["title"], Ps = { class: "symbol-all-control" }, Fs = { key: 1 }, Is = { class: "config-content" }, Ls = { class: "config-title" }, Rs = { class: "config-title-actions" }, zs = {
	key: 0,
	class: "draft-label"
}, Bs = {
	key: 0,
	role: "alert"
}, Vs = { key: 0 }, Hs = {
	key: 1,
	role: "status"
}, Us = {
	key: 0,
	class: "config-note"
}, Ws = {
	key: 1,
	class: "config-note",
	role: "alert"
}, Gs = {
	key: 2,
	class: "config-note"
}, Ks = {
	key: 3,
	class: "config-note"
}, qs = {
	key: 4,
	class: "config-note"
}, Js = { class: "parameter-card room-config" }, Ys = { class: "parameter-heading" }, Xs = { class: "field-description" }, Zs = { class: "room-config-body" }, Qs = { class: "field-label" }, $s = { class: "config-note" }, ec = { class: "parameter-cards" }, tc = {
	class: "parameter-card",
	"data-price-precision": !0
}, nc = { class: "parameter-heading" }, rc = { class: "field-description" }, ic = { class: "room-config-body" }, ac = { class: "field-label" }, oc = { class: "config-note" }, sc = {
	key: 0,
	class: "config-note"
}, cc = { class: "parameter-card" }, lc = { class: "parameter-heading" }, uc = { class: "field-description" }, dc = {
	key: 0,
	class: "limit-fields odds-fields"
}, fc = {
	key: 1,
	class: "limit-fields"
}, pc = { class: "parameter-card" }, mc = { class: "parameter-heading" }, hc = { class: "field-description" }, gc = { class: "limit-fields" }, _c = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "OwnerConfig",
	props: { actor: {} },
	setup(e, { expose: n }) {
		let r = xe().api, { t: u } = Te(), { siteDirectorySymbols: p } = r, m = Ce(), h = e, g = Se(), _ = a(() => ga(h.actor)), te = a(() => !P.value || P.value.operator_id === h.actor.operator_id && P.value.agent_id === h.actor.agent_id && P.value.config_site_id === h.actor.config_site_id && P.value.kind === h.actor.kind);
		function re(e) {
			return e.symbol_available ?? (e.platform_enabled || h.actor.kind !== "SITE" && _.value && (e.enabled || !!e.blocked_reason));
		}
		let y = [
			{
				key: "UP_DOWN",
				label: "predictionPages.games.UP_DOWN",
				description: "predictionPages.ownerConfig.upDescription"
			},
			{
				key: "HIGH_LOW",
				label: "predictionPages.games.HIGH_LOW",
				description: "predictionPages.ownerConfig.selfDescription"
			},
			{
				key: "GRID",
				label: "predictionPages.ownerConfig.grid",
				description: "predictionPages.ownerConfig.gridDescription"
			}
		], x = b("UP_DOWN"), S = ae([]), w = b(""), E = b(""), O = b([]), k = b(!1), A = b(!1), M = b(""), N = b(""), P = ae(null), F = b(!1), se = b(!1), I = a(() => u(x.value === "UP_DOWN" ? "predictionPages.games.UP_DOWN" : "predictionPages.games.HIGH_LOW")), R = a(() => u(h.actor.kind === "SITE" ? "predictionPages.ownerConfig.siteScope" : "predictionPages.ownerConfig.merchantScope")), z = new Ca(), le = !0, ue = () => le && _a(h.actor) && Ki(g.userInfo.id) === h.actor.operator_id && g.userInfo.can_manage_prediction_config === !0 && (g.perms.includes("*") || g.perms.includes("prediction_config:lists")), B = a(() => ue() && !F.value && !se.value), de = a(() => S.value.find((e) => e.symbol === w.value && re(e))), V = b("35"), H = b(0), U = a(() => O.value.filter((e) => e.owner_enabled && (_.value || e.platform_enabled))), W = a(() => U.value.find((e) => e.duration_seconds === V.value)), pe = a(() => O.value.map((e) => ({
			key: e.duration_seconds,
			label: u("predictionPages.ownerConfig.secondsShort", { seconds: e.observation_seconds }),
			present: e.owner_enabled && (_.value || e.platform_enabled),
			allowed: e.platform_enabled
		})));
		function me(e, t) {
			if (!B.value || A.value || P.value || k.value) return;
			let n = O.value.find((t) => t.duration_seconds === e);
			!n || n.owner_enabled === t || t && !n.platform_enabled || (n.owner_enabled = t, V.value = t ? e : U.value[0]?.duration_seconds ?? "");
		}
		function he(e) {
			let t = e.symbol === w.value ? U.value.map((e) => e.observation_seconds) : e.rules.filter((e) => e.owner_enabled && (_.value || e.platform_enabled)).map((e) => x.value === "UP_DOWN" ? String(BigInt(e.rule.duration_seconds) - 30n) : e.rule.duration_seconds);
			return t.length ? t.map((e) => u("predictionPages.ownerConfig.secondsShort", { seconds: e })).join(" · ") : u("predictionPages.ownerConfig.noRooms");
		}
		let G = b(!0), ge = () => JSON.stringify([G.value, O.value.map((e) => [
			e.minimum_stake,
			e.maximum_stake,
			e.owner_enabled,
			e.target_payout_rate,
			e.maximum_odds,
			e.fixed_odds
		])]), _e = b(""), ve = a(() => ge() !== _e.value), ye = ae(), K = a(() => A.value || ve.value || !!P.value || x.value === "GRID" && !!ye.value?.hasBlockingWork);
		n({ hasBlockingWork: K });
		let q = b([]), be = a(() => Ho(S.value.filter(re), q.value, (e) => e.platform_enabled && e.enabled).filter((e) => e.symbol.includes(E.value.trim().toUpperCase())));
		function we() {
			try {
				P.value = Wa(localStorage), F.value = ["prediction.agent.pending.v1", "prediction.site.pending.v1"].some((e) => localStorage.getItem(e) !== null), se.value = !1;
			} catch {
				se.value = !0;
			}
		}
		function Ee() {
			H.value++, O.value = de.value ? xa(de.value, h.actor) : [], G.value = de.value?.enabled ?? !0, U.value.some((e) => e.duration_seconds === V.value) || (V.value = U.value[0]?.duration_seconds ?? ""), _e.value = ge();
		}
		function De(e) {
			K.value || (w.value = e, N.value = "", Ee());
		}
		function Oe(e) {
			K.value || (x.value = e, Me());
		}
		function ke(e) {
			if (h.actor.kind !== "SITE") return r.ownerConfigurations(e);
			if (!r.scopedSiteConfigurations) throw Error("SITE_UNAVAILABLE");
			return r.scopedSiteConfigurations(h.actor.config_site_id, e);
		}
		function Ae(e, t) {
			if (h.actor.kind !== "SITE") return r.ownerConfiguration(e, t);
			if (!r.scopedSiteConfiguration) throw Error("SITE_UNAVAILABLE");
			return r.scopedSiteConfiguration(h.actor.config_site_id, e, t);
		}
		function je(e) {
			if (h.actor.kind !== "SITE") return r.saveOwnerConfiguration(e);
			if (!r.saveScopedSiteConfiguration) throw Error("SITE_UNAVAILABLE");
			return r.saveScopedSiteConfiguration(h.actor.config_site_id, e);
		}
		async function Me() {
			let e = x.value, t = z.begin(h.actor, e, "");
			if (S.value = [], w.value = "", Ee(), M.value = "", k.value = !1, !(!ue() || e === "GRID")) {
				k.value = !0;
				try {
					let [n, r] = await Promise.all([ke(e), p()]);
					if (!z.current(t, h.actor, x.value, "") || !ue()) return;
					if (!Array.isArray(n.items) || new Set(n.items.map((e) => e.symbol)).size !== n.items.length) throw Error("INVALID_CATALOG");
					for (let t of n.items) if (ba(t, h.actor), t.game_type !== "GAME_TYPE_" + e) throw Error("WRONG_GAME");
					if (!Array.isArray(r) || !r.every((e) => typeof e == "string")) throw Error("INVALID_SYMBOL_DIRECTORY");
					q.value = r, S.value = n.items, w.value = be.value[0]?.symbol ?? "", Ee();
				} catch {
					z.current(t, h.actor, x.value, "") && ue() && (M.value = "predictionPages.ownerConfig.loadFailed");
				} finally {
					z.current(t, h.actor, x.value, "") && (k.value = !1);
				}
			}
		}
		async function Ne() {
			if (we(), !B.value || A.value) return;
			let e = x.value, t = w.value;
			try {
				if (!P.value) {
					if (!de.value) return;
					P.value = Ka(localStorage, h.actor, Sa(de.value, h.actor, O.value, "通过玩法配置页面保存配置", aa(), G.value));
				}
				let n = P.value;
				if (!te.value) return;
				A.value = !0, N.value = "";
				let r = await Qa(localStorage, n, (e) => {
					if (!ue() || !te.value) throw Error("IDENTITY_CHANGED");
					return je(e);
				}, async (e) => {
					if (!ue()) throw Error("IDENTITY_CHANGED");
					let t = await Ae(e.game_type, e.symbol);
					if (ba(t.configuration, h.actor), t.configuration.symbol !== e.symbol || t.configuration.game_type !== "GAME_TYPE_" + e.game_type) throw Error("WRONG_CONFIGURATION");
					return t.configuration;
				});
				if (!ue() || x.value !== e || w.value !== t) return;
				we(), r.status === "success" ? (N.value = r.refreshFailed ? "predictionPages.ownerConfig.savedRefreshFailed" : "", r.refreshFailed || ce.success(u("predictionPages.ownerConfig.saved")), r.latest && r.latest.symbol === w.value && r.latest.game_type === "GAME_TYPE_" + x.value ? (S.value = S.value.map((e) => e.symbol === w.value ? r.latest : e), Ee()) : (S.value = [], w.value = "", Ee(), M.value = "predictionPages.ownerConfig.reloadAfterSave")) : (N.value = r.status === "rejected" ? "predictionPages.ownerConfig.saveRejected" : "predictionPages.ownerConfig.saveUnknown", r.status === "rejected" && (M.value = "predictionPages.ownerConfig.reloadAfterRejection"));
			} catch (e) {
				e instanceof Error && e.message === "NO_CHANGES" ? (N.value = "", ce.success(u("predictionPages.ownerConfig.saved"))) : N.value = e instanceof Error && e.message === "SEPARATE_ENABLE" ? "predictionPages.ownerConfig.separateEnable" : "predictionPages.ownerConfig.cannotSave";
			} finally {
				A.value = !1;
			}
		}
		we();
		try {
			h.actor.kind === "SITE" && jo(Bo(sessionStorage, h.actor)) && (x.value = "GRID");
		} catch {
			se.value = !0;
		}
		return Me(), oe(() => [
			g.userInfo.id,
			g.token,
			g.userInfo.can_manage_prediction_config,
			g.perms.join("|"),
			h.actor.operator_id,
			h.actor.agent_id,
			h.actor.config_site_id,
			h.actor.kind
		], () => {
			z.close(), S.value = [], O.value = [], _e.value = "[]", w.value = "", N.value = "", we();
		}, { flush: "sync" }), ne(() => {
			le = !1, z.close();
		}), (n, r) => (v(), c("section", Ss, [
			l("nav", {
				class: "game-tabs",
				"aria-label": T(u)("predictionPages.ownerConfig.chooseGame")
			}, [(v(), c(i, null, ie(y, (e) => f(T(j), {
				key: e.key,
				type: x.value === e.key ? "primary" : void 0,
				"aria-pressed": x.value === e.key,
				disabled: K.value,
				onClick: (t) => Oe(e.key)
			}, {
				default: D(() => [(v(), c("svg", ws, [e.key === "UP_DOWN" ? (v(), c(i, { key: 0 }, [r[8] ||= l("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1), r[9] ||= l("path", { d: "m16 12-4-4-4 4M12 16V8" }, null, -1)], 64)) : e.key === "HIGH_LOW" ? (v(), c(i, { key: 1 }, [r[10] ||= l("path", { d: "m9 9 5 12 1.8-5.2L21 14Z" }, null, -1), r[11] ||= l("path", { d: "M7.2 2.2 8 5.1M5.1 8l-2.9-.8M14 4.1 12 6M6 12l-1.9 2" }, null, -1)], 64)) : (v(), c(i, { key: 2 }, [r[12] ||= l("rect", {
					x: "3",
					y: "3",
					width: "18",
					height: "18",
					rx: "2"
				}, null, -1), r[13] ||= l("path", { d: "M9 3v18M15 3v18M3 9h18M3 15h18" }, null, -1)], 64))])), l("span", Ts, [l("strong", null, C(T(u)(e.label)), 1), l("small", null, C(T(u)(e.description)), 1)])]),
				_: 2
			}, 1032, [
				"type",
				"aria-pressed",
				"disabled",
				"onClick"
			])), 64))], 8, Cs),
			F.value ? (v(), c("p", Es, C(T(u)("predictionPages.ownerConfig.legacyBlocked")), 1)) : s("", !0),
			se.value ? (v(), c("p", Ds, C(T(u)("predictionPages.storageError")), 1)) : s("", !0),
			x.value === "GRID" ? (v(), o(xs, {
				key: 2,
				ref_key: "gridRef",
				ref: ye,
				actor: e.actor,
				class: "grid-mode"
			}, null, 8, ["actor"])) : k.value ? (v(), o(Tn, {
				key: 3,
				class: "config-loading",
				loading: k.value
			}, null, 8, ["loading"])) : (v(), c("div", Os, [l("aside", {
				class: "symbol-directory",
				"aria-label": T(u)("predictionPages.ownerConfig.pairs")
			}, [
				l("h3", null, [d(C(T(u)("predictionPages.ownerConfig.pairs")) + " ", 1), l("small", null, C(T(u)("predictionPages.ownerConfig.pairCount", { count: S.value.filter(re).length })), 1)]),
				f(T(t), {
					modelValue: E.value,
					"onUpdate:modelValue": r[0] ||= (e) => E.value = e,
					placeholder: T(u)("predictionPages.searchSymbol"),
					"aria-label": T(u)("predictionPages.searchSymbol"),
					clearable: ""
				}, null, 8, [
					"modelValue",
					"placeholder",
					"aria-label"
				]),
				M.value ? (v(), c("div", As, [d(C(T(u)(M.value)) + " ", 1), f(T(j), {
					size: "small",
					disabled: A.value || !!P.value || k.value,
					onClick: Me
				}, {
					default: D(() => [d(C(T(u)("predictionPages.ownerConfig.reload")), 1)]),
					_: 1
				}, 8, ["disabled"])])) : s("", !0),
				l("div", js, [(v(!0), c(i, null, ie(be.value, (e) => (v(), c("div", {
					key: e.symbol,
					class: ee(["symbol-entry", { selected: e.symbol === w.value }])
				}, [l("button", {
					class: "symbol-option",
					"aria-pressed": e.symbol === w.value,
					disabled: K.value,
					onClick: (t) => De(e.symbol)
				}, [f(T(m), { symbol: e.symbol }, null, 8, ["symbol"]), l("span", {
					class: "symbol-status",
					title: he(e)
				}, C(he(e)), 9, Ns)], 8, Ms), l("div", Ps, [f(T(fe), {
					"aria-label": e.symbol === w.value ? T(u)("predictionPages.ownerConfig.switchLabel") : T(u)("predictionPages.ownerConfig.namedSwitch", { symbol: e.symbol }),
					modelValue: e.symbol === w.value ? G.value : e.enabled,
					disabled: e.symbol !== w.value || !B.value || A.value || !!P.value || (_.value ? !G.value && !e.can_enable : !e.platform_enabled),
					"onUpdate:modelValue": r[1] ||= (e) => G.value = !!e
				}, null, 8, [
					"aria-label",
					"modelValue",
					"disabled"
				])])], 2))), 128))]),
				!k.value && !M.value && !be.value.length ? (v(), c("p", Fs, C(T(u)("predictionPages.ownerConfig.empty")), 1)) : s("", !0)
			], 8, ks), l("main", Is, [
				l("header", Ls, [l("div", null, [l("h3", null, C(w.value || T(u)("predictionPages.selectSymbol")) + " · " + C(I.value), 1), l("p", null, C(R.value), 1)]), l("div", Rs, [ve.value ? (v(), c("span", zs, C(T(u)("predictionPages.unsaved")), 1)) : s("", !0), de.value || P.value ? (v(), o(T(j), {
					key: 1,
					type: "primary",
					loading: A.value,
					disabled: !B.value || A.value || k.value || !!P.value && !te.value,
					onClick: Ne
				}, {
					default: D(() => [d(C(P.value ? T(u)("predictionPages.confirmOriginal") : T(u)("predictionPages.ownerConfig.save")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : s("", !0)])]),
				P.value ? (v(), c("p", Bs, [d(C(T(u)("predictionPages.ownerConfig.pending", { symbol: P.value.body.symbol })), 1), te.value ? s("", !0) : (v(), c("span", Vs, C(T(u)("predictionPages.ownerConfig.otherActor")), 1))])) : s("", !0),
				N.value ? (v(), c("p", Hs, C(T(u)(N.value)), 1)) : s("", !0),
				de.value ? (v(), c(i, { key: 2 }, [
					_.value ? (v(), c("p", Us, C(T(u)("predictionPages.ownerConfig.inheritance")), 1)) : s("", !0),
					de.value.blocked_reason ? (v(), c("p", Ws, C(T(u)("predictionPages.ownerConfig.restrictionsChanged")), 1)) : s("", !0),
					_.value && !de.value.platform_enabled ? (v(), c("p", Gs, C(T(u)("predictionPages.ownerConfig.parentDisabled")), 1)) : s("", !0),
					_.value ? s("", !0) : (v(), c("p", Ks, C(T(u)(x.value === "UP_DOWN" ? "predictionPages.ownerConfig.platformPayoutLimits" : "predictionPages.ownerConfig.platformOddsLimits")), 1)),
					G.value ? s("", !0) : (v(), c("p", qs, C(T(u)("predictionPages.ownerConfig.symbolDisabled")), 1)),
					l("article", Js, [l("header", Ys, [l("h4", null, C(T(u)("predictionPages.ownerConfig.roomSettings")), 1), l("p", Xs, C(w.value) + " · " + C(R.value), 1)]), l("div", Zs, [
						l("span", Qs, C(T(u)("predictionPages.ownerConfig.supportedPeriods")), 1),
						f(Yn, {
							translate: T(u),
							description: `${w.value} · ${I.value}`,
							rooms: pe.value,
							selected: V.value,
							disabled: !B.value || A.value || !!P.value || k.value,
							context: `${e.actor.operator_id}:${e.actor.agent_id}:${e.actor.config_site_id}:${x.value}:${w.value}:${H.value}`,
							onSelect: r[2] ||= (e) => V.value = e,
							onChange: me
						}, null, 8, [
							"translate",
							"description",
							"rooms",
							"selected",
							"disabled",
							"context"
						]),
						l("p", $s, C(T(u)("predictionPages.ownerConfig.newOrdersOnly")), 1)
					])]),
					l("div", ec, [l("article", tc, [l("header", nc, [l("h4", null, C(T(u)("predictionPages.ownerConfig.pricePrecision")), 1), l("p", rc, C(T(u)("predictionPages.ownerConfig.precisionReadOnly")), 1)]), l("div", ic, [l("p", ac, C(de.value.rules[0]?.rule.price_rule?.price_decimals === void 0 ? T(u)("predictionPages.ownerConfig.precisionUnset") : T(u)("predictionPages.ownerConfig.precisionValue", { digits: de.value.rules[0].rule.price_rule.price_decimals })), 1), l("p", oc, C(T(u)("predictionPages.ownerConfig.precisionRule")), 1)])]), W.value ? (v(), c(i, { key: 0 }, [
						W.value.platform_enabled ? s("", !0) : (v(), c("p", sc, C(T(u)("predictionPages.ownerConfig.roomDisabled")), 1)),
						l("article", cc, [l("header", lc, [l("h4", null, C(T(u)("predictionPages.ownerConfig.oddsHeading", { seconds: W.value.observation_seconds })), 1), l("p", uc, C(T(u)(x.value === "UP_DOWN" ? "predictionPages.ownerConfig.poolOdds" : "predictionPages.ownerConfig.lockedOdds")), 1)]), x.value === "UP_DOWN" ? (v(), c("div", dc, [f(T(L), { label: T(u)("predictionPages.ownerConfig.payoutLabel", { max: T(jn)(W.value.platform_target_payout_rate, 2) }) }, {
							default: D(() => [f(Fn, {
								"input-component": T(t),
								modelValue: W.value.target_payout_rate,
								"onUpdate:modelValue": r[3] ||= (e) => W.value.target_payout_rate = e,
								percentage: "",
								unit: "%",
								max: T(jn)(W.value.platform_target_payout_rate, 2),
								disabled: !B.value || A.value || !!P.value,
								"aria-label": T(u)("predictionPages.ownerConfig.payoutAria", { seconds: W.value.observation_seconds })
							}, null, 8, [
								"input-component",
								"modelValue",
								"max",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"]), s("", !0)])) : (v(), c("div", fc, [f(T(L), { label: T(u)("predictionPages.ownerConfig.fixedOddsLabel", { max: W.value.platform_fixed_odds }) }, {
							default: D(() => [f(Fn, {
								"input-component": T(t),
								modelValue: W.value.fixed_odds,
								"onUpdate:modelValue": r[5] ||= (e) => W.value.fixed_odds = e,
								step: "0.01",
								min: "1.01",
								max: W.value.platform_fixed_odds,
								unit: "x",
								disabled: !B.value || A.value || !!P.value,
								"aria-label": T(u)("predictionPages.ownerConfig.fixedOddsAria", { seconds: W.value.observation_seconds })
							}, null, 8, [
								"input-component",
								"modelValue",
								"max",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"])]))]),
						l("article", pc, [l("header", mc, [l("h4", null, C(T(u)("predictionPages.ownerConfig.stakeHeading", { seconds: W.value.observation_seconds })), 1), l("p", hc, C(T(u)("predictionPages.ownerConfig.stakeRange", {
							min: W.value.platform_minimum,
							max: W.value.platform_maximum
						})), 1)]), l("div", gc, [f(T(L), { label: T(u)("predictionPages.ownerConfig.minStake") }, {
							default: D(() => [f(Fn, {
								"input-component": T(t),
								modelValue: W.value.minimum_stake,
								"onUpdate:modelValue": r[6] ||= (e) => W.value.minimum_stake = e,
								min: W.value.platform_minimum,
								max: W.value.maximum_stake,
								disabled: !B.value || A.value || !!P.value,
								"aria-label": T(u)("predictionPages.ownerConfig.minStakeAria", { seconds: W.value.observation_seconds })
							}, {
								append: D(() => [...r[14] ||= [d("USDT", -1)]]),
								_: 1
							}, 8, [
								"input-component",
								"modelValue",
								"min",
								"max",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"]), f(T(L), { label: T(u)("predictionPages.ownerConfig.maxStake") }, {
							default: D(() => [f(Fn, {
								"input-component": T(t),
								modelValue: W.value.maximum_stake,
								"onUpdate:modelValue": r[7] ||= (e) => W.value.maximum_stake = e,
								min: W.value.minimum_stake,
								max: W.value.platform_maximum,
								disabled: !B.value || A.value || !!P.value,
								"aria-label": T(u)("predictionPages.ownerConfig.maxStakeAria", { seconds: W.value.observation_seconds })
							}, {
								append: D(() => [...r[15] ||= [d("USDT", -1)]]),
								_: 1
							}, 8, [
								"input-component",
								"modelValue",
								"min",
								"max",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"])])])
					], 64)) : s("", !0)])
				], 64)) : s("", !0)
			])]))
		]));
	}
}), [["__scopeId", "data-v-2f21f0ef"]]), vc = class {
	generation = 0;
	controller;
	next() {
		this.controller?.abort(), this.controller = new AbortController();
		let e = ++this.generation, t = this.controller;
		return {
			signal: t.signal,
			current: () => e === this.generation && !t.signal.aborted
		};
	}
	close() {
		this.generation++, this.controller?.abort();
	}
};
"order_no order_id debit_ledger_id settlement_ledger_id agent_id user_id home_site_id order_source game_type symbol market_id direction settlement_asset stake estimated_net_profit estimated_return final_net_profit final_return business_status fund_status unknown_from result config_version created_at_ms accepted_at_ms expire_at_ms result_at_ms settled_at_ms round_id duration_seconds open_price result_price funds_transaction_id agent_profit client_request_id order_version".split(" "), "agent_id round_id generation_id market_id symbol duration_seconds room_code status result cancel_reason config_version settlement_asset pool_share up_pool down_pool locked_up_pool locked_down_pool up_odds down_odds start_price end_price bet_open_at_ms bet_close_at_ms observe_end_at_ms display_end_at_ms draw_at_ms result_at_ms settled_at_ms participant_count order_count total_stake total_return platform_revenue truncation_tail agent_profit player_stake market_maker_stake player_order_count market_maker_order_count".split(" ");
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/site-directory.ts
function yc(e) {
	if (typeof e != "string" || !/^[A-Z0-9][A-Z0-9._-]{0,63}$/.test(e)) throw Error("INVALID_SYMBOL_DIRECTORY");
	return e;
}
function bc(e, t) {
	let n = e?.configurations;
	if (!Array.isArray(n)) throw Error("INVALID_SYMBOL_DIRECTORY");
	return [...new Set(n.flatMap((e) => {
		if (!Array.isArray(e?.rules) || !e.rules.length) throw Error("INVALID_SYMBOL_DIRECTORY");
		return e.rules.flatMap((e) => {
			if (e.game_type !== `GAME_TYPE_${t}` || typeof e.enabled_by_default != "boolean") throw Error("INVALID_SYMBOL_DIRECTORY");
			let n = yc(e.symbol);
			return e.enabled_by_default ? [n] : [];
		});
	}))];
}
function xc(e, t, n, r = []) {
	let i = new Set(e.map(yc)), a = new Set(t.map(yc));
	n.forEach(yc);
	let o = [...i].filter((e) => a.has(e)), s = new Set(r.map(yc));
	return Ho([...o].map((e) => ({
		symbol: e,
		allowed: i.has(e),
		publicConfigured: a.has(e)
	})), n, (e) => s.has(e.symbol));
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/site-mutation.ts
var Sc = "prediction.site.pending.v1";
function Cc(e, t, n = []) {
	Q(t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => t.includes(e) || n.includes(e)), "PENDING_CORRUPT");
}
function wc(e) {
	Q(ra(e), "PENDING_CORRUPT"), Cc(e, [
		"site_id",
		"game_type",
		"symbol",
		"client_request_id",
		"reason",
		"based_on_public_version",
		"based_on_site_version",
		"enabled",
		"overrides"
	]), Q(Z(e.site_id, 128) && ["UP_DOWN", "HIGH_LOW"].includes(String(e.game_type)) && Z(e.symbol, 64, !0) && Z(e.client_request_id, 128) && Z(e.reason, 500), "PENDING_CORRUPT"), Q(X(e.based_on_public_version, !0) && X(e.based_on_site_version, !0) && typeof e.enabled == "boolean" && Array.isArray(e.overrides), "PENDING_CORRUPT");
	let t = e.game_type === "UP_DOWN";
	Q((t ? e.overrides.length === 5 : e.overrides.length > 0 && e.overrides.length <= 100) && new Set(e.overrides.map((e) => e.duration_seconds)).size === e.overrides.length, "PENDING_CORRUPT");
	for (let n of e.overrides) {
		if (Q(ra(n)), !t) {
			Cc(n, ["duration_seconds"], [
				"enabled",
				"fixed_odds",
				"minimum_stake",
				"maximum_stake"
			]), Q(X(n.duration_seconds, !0) && (!Object.hasOwn(n, "enabled") || typeof n.enabled == "boolean"), "PENDING_CORRUPT"), da(n);
			continue;
		}
		Cc(n, ["duration_seconds", "stake_tiers"], ["enabled"]), Q(na.includes(String(n.duration_seconds)) && (!Object.hasOwn(n, "enabled") || typeof n.enabled == "boolean") && Array.isArray(n.stake_tiers) && n.stake_tiers.length === 1, "PENDING_CORRUPT");
		let e = n.stake_tiers[0];
		Q(ra(e)), Cc(e, ["stake_tier_id"], ["enabled", "maximum_stake"]), Q(Z(e.stake_tier_id) && (!Object.hasOwn(e, "enabled") || typeof e.enabled == "boolean"), "PENDING_CORRUPT"), Q(!Object.hasOwn(e, "maximum_stake") || qi(e.maximum_stake) && Ji(e.maximum_stake, "1") >= 0, "PENDING_CORRUPT");
	}
}
function Tc(e) {
	let t = e.getItem(Sc);
	if (t === null) return null;
	Q(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return Q(ra(n)), Cc(n, [
		"schema",
		"operator_id",
		"agent_id",
		"body",
		"attempted",
		"attempt"
	]), oa(n), Q(n.schema === "site-v1" && typeof n.attempted == "boolean" && Number.isSafeInteger(n.attempt) && Number(n.attempt) >= 0 && n.attempted === Number(n.attempt) > 0, "PENDING_CORRUPT"), wc(n.body), ia(n);
}
var Ec = (e, t) => !!e && e.operator_id === t.operator_id && e.agent_id === t.agent_id && JSON.stringify(e.body) === JSON.stringify(t.body);
function Dc(e, t, n) {
	oa(t), wc(n), Q(Tc(e) === null, "PENDING_EXISTS");
	let r = {
		schema: "site-v1",
		...t,
		body: JSON.parse(JSON.stringify(n)),
		attempted: !1,
		attempt: 0
	};
	return e.setItem(Sc, JSON.stringify(r)), Q(Ec(Tc(e), r), "PERSISTENCE_UNAVAILABLE"), ia(r);
}
function Oc(e, t) {
	Ec(Tc(e), t) && e.removeItem(Sc);
}
function kc(e, t) {
	try {
		Q(ra(e) && ra(e.receipt)), la(e.stored);
		let n = t.body, r = e.stored, i = e.receipt;
		return Q(r.site_id === n.site_id && r.symbol === n.symbol && r.game_type === "GAME_TYPE_" + n.game_type && r.based_on_public_version === n.based_on_public_version && r.enabled === n.enabled), Q(BigInt(r.version) === BigInt(n.based_on_site_version) + 1n), Q([
			"operation_id",
			"operator_id",
			"client_request_id",
			"capability",
			"action",
			"target_type",
			"target_id",
			"reason",
			"before_json",
			"after_json",
			"result",
			"error_code",
			"created_at_ms",
			"completed_at_ms",
			"source_service",
			"trace_id"
		].every((e) => typeof i[e] == "string")), Q(Z(i.operation_id, 256) && Z(i.trace_id, 256) && Z(i.target_id, 256) && X(i.created_at_ms) && X(i.completed_at_ms)), Q(i.operator_id === t.operator_id && i.client_request_id === n.client_request_id && i.reason === n.reason && i.source_service === "agent_admin"), Q(i.result === "OPERATION_RESULT_SUCCEEDED" && i.error_code === "" && i.action === "ADMIN_ACTION_SITE_CONFIG_PUBLISH" && i.capability === "prediction.site.config.publish" && i.target_type === "site_config"), !0;
	} catch {
		return !1;
	}
}
var Ac = /* @__PURE__ */ new WeakMap();
function jc(e, t, n) {
	let r = Ac.get(e);
	if (r) return Q(Ec(r.pending, t), "PENDING_EXISTS"), r.promise;
	let i = Tc(e);
	Q(Ec(i, t), "PENDING_CHANGED");
	let a = i.attempted, o = i.attempt + 1;
	Q(Number.isSafeInteger(o), "ATTEMPT_LIMIT"), e.setItem(Sc, JSON.stringify({
		...i,
		attempted: !0,
		attempt: o
	}));
	let s = Tc(e);
	Q(s?.attempt === o && Ec(s, t), "PERSISTENCE_UNAVAILABLE");
	let c = Promise.resolve().then(async () => {
		try {
			let r = await n(t.body);
			return Ec(Tc(e), t) ? kc(r, t) ? (Oc(e, t), {
				status: "success",
				value: r
			}) : {
				status: "unknown",
				error: Error("INVALID_RECEIPT")
			} : {
				status: "superseded",
				error: null
			};
		} catch (n) {
			let r = Tc(e);
			if (!Ec(r, t)) return {
				status: "superseded",
				error: n
			};
			let i = ra(n) && n.client_request_id !== void 0 && n.client_request_id !== t.body.client_request_id;
			return !a && r.attempt === o && !i && La(n) ? (Oc(e, t), {
				status: "rejected",
				error: n
			}) : {
				status: "unknown",
				error: n
			};
		}
	}).finally(() => {
		Ac.get(e)?.promise === c && Ac.delete(e);
	});
	return Ac.set(e, {
		pending: t,
		promise: c
	}), c;
}
async function Mc(e, t, n, r) {
	let i = await jc(e, t, n);
	if (i.status !== "success") return i;
	try {
		return {
			...i,
			latest: await r(t.body),
			refreshFailed: !1
		};
	} catch {
		return {
			...i,
			latest: null,
			refreshFailed: !0
		};
	}
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/SiteConfig.vue?vue&type=script&setup=true&lang.ts
var Nc = {
	class: "prediction-config prediction-table-page",
	"data-prediction-page": "GAME_CONFIG"
}, Pc = ["aria-label"], Fc = {
	key: 1,
	role: "alert"
}, Ic = {
	key: 3,
	class: "config-layout"
}, Lc = ["aria-label"], Rc = {
	key: 0,
	class: "catalog-error",
	role: "alert"
}, zc = {
	key: 1,
	class: "catalog-error",
	role: "alert"
}, Bc = {
	key: 2,
	role: "status"
}, Vc = { class: "symbol-list" }, Hc = [
	"data-symbol",
	"aria-pressed",
	"disabled",
	"onClick"
], Uc = {
	key: 0,
	class: "symbol-status"
}, Wc = {
	key: 1,
	class: "symbol-status"
}, Gc = {
	key: 2,
	class: "symbol-status"
}, Kc = {
	key: 3,
	class: "symbol-status"
}, qc = {
	key: 4,
	class: "symbol-status"
}, Jc = {
	key: 5,
	class: "draft-label"
}, Yc = {
	key: 0,
	class: "symbol-all-control"
}, Xc = { class: "config-content" }, Zc = { class: "config-title" }, Qc = { class: "config-title-actions" }, $c = {
	key: 0,
	class: "draft-label",
	"data-dirty": "true"
}, el = {
	key: 0,
	role: "alert"
}, tl = {
	key: 1,
	role: "alert"
}, nl = { key: 2 }, rl = { key: 1 }, il = { key: 0 }, al = { key: 1 }, ol = { key: 1 }, sl = {
	key: 6,
	role: "status"
}, cl = { key: 0 }, ll = { key: 1 }, ul = { key: 2 }, dl = ["aria-label"], fl = [
	"data-room",
	"aria-pressed",
	"onClick"
], pl = { class: "room-heading" }, ml = { class: "room-switch" }, hl = { key: 0 }, gl = { class: "parameter-cards" }, _l = {
	key: 0,
	class: "parameter-card"
}, vl = { class: "field-description" }, yl = { class: "parameter-facts" }, bl = { class: "read-only-label" }, xl = {
	key: 1,
	class: "parameter-card"
}, Sl = { class: "field-description" }, Cl = { class: "parameter-facts" }, wl = { "data-field": "fixed_odds" }, Tl = { class: "read-only-label" }, El = { class: "parameter-card" }, Dl = { class: "field-description" }, Ol = { class: "limit-fields" }, kl = { key: 0 }, Al = { key: 1 }, jl = /*#__PURE__*/ n(/* @__PURE__ */ p({
	__name: "SiteConfig",
	setup(e) {
		let { siteDirectorySymbols: t, configurations: n, siteConfigurationTargets: r, siteConfiguration: u, saveSiteConfiguration: p, saveConfiguration: m, configuration: h } = xe().api, g = Ce(), { t: _, te, locale: re } = Te(), y = Se(), x = new vc(), S = new vc(), w = new vc(), E = new vc(), O = new ma(), k = b("UP_DOWN"), M = ae(), P = a(() => k.value === "HIGH_LOW" ? "HIGH_LOW" : "UP_DOWN"), F = a(() => re.value === "en-US" ? W : pe), se = (e) => y.perms.includes("*") || y.perms.includes(e), I = a(() => se("prediction_config:lists")), L = I, R = a(() => Ki(y.userInfo.id)), le = b(null), B = b([]), V = b(""), H = b(""), U = b(""), me = a(() => B.value.find((e) => e.site_id === V.value)?.games.find((e) => e.game_type === P.value)?.symbols ?? []), he = b([]), G = b([]), ge = b(""), _e = a(() => xc(me.value, G.value, he.value, Object.keys(ye.value).filter((e) => ut(e) && (lt(e) ?? 0) > 0))), ve = a(() => _e.value.map((e) => e.symbol).filter((e) => e.toLowerCase().includes(U.value.toLowerCase()))), ye = b({}), K = b({}), q = b(null), be = b([]), we = b(!1), Ee = b("35"), De = b("通过商户玩法配置页面保存配置"), Oe = b(""), ke = b(!1), Ae = b(!1), je = b(""), Me = b(!1), Ne = b(!1), Pe = b(""), Fe = b(!1), Ie = b(!1), Le = b(null), J = ae(null), Re = ae(null), ze = ae(null), Be, Ve, He = 0, Ue = a(() => _("predictionPages.siteConfig.enablePair")), We = a(() => J.value && le.value && J.value.operator_id === le.value.operator_id && J.value.agent_id === le.value.agent_id && J.value.body.site_id === V.value && J.value.body.game_type === P.value && J.value.body.symbol === H.value ? J.value : null), Ge = b(null), Ke = a(() => Re.value && Ge.value && Re.value.operator_id === R.value && Re.value.operator_id === Ge.value.operator_id && Re.value.agent_id === Ge.value.agent_id), qe = a(() => ke.value || Ae.value && !_e.value.length && !H.value && !ge.value), Je = a(() => I.value && L.value && le.value?.operator_id === R.value && !!q.value && (P.value === "UP_DOWN" ? be.value.length === 5 : be.value.length > 0) && !Pe.value && !J.value && !Re.value && !Ie.value && !Ne.value && !Me.value), Ye = a(() => be.value.find((e) => e.duration_seconds === Ee.value)), Xe = a(() => q.value?.effective.rules.find((e) => e.duration_seconds === Ee.value)), Ze = () => JSON.stringify({
			enabled: we.value,
			rows: be.value.map((e) => ({
				duration: e.duration_seconds,
				enabled: e.enabled,
				maximum: e.maximum_stake,
				minimum: e.minimum_stake,
				odds: e.fixed_odds
			})),
			reason: De.value
		}), Qe = a(() => !!q.value && !!Oe.value && Ze() !== Oe.value);
		function $e() {
			return le.value ? {
				...le.value,
				site_id: V.value,
				game_type: P.value,
				symbol: H.value,
				public_version: q.value?.effective.public_version ?? "",
				site_version: q.value?.stored.version ?? ""
			} : null;
		}
		function et() {
			Ie.value = !1;
			try {
				J.value = Tc(sessionStorage);
			} catch {
				Ie.value = !0;
			}
			try {
				Re.value = Na(sessionStorage);
			} catch {
				Ie.value = !0;
			}
		}
		function tt() {
			O.close(), Le.value = null, ze.value = null, Be?.abort(), Ne.value = !1;
		}
		function nt() {
			tt(), E.close(), q.value = null, be.value = [], Oe.value = "", De.value = "通过商户玩法配置页面保存配置", Pe.value = "", Fe.value = !1, Me.value = !1, et();
		}
		function rt(e) {
			ua(e, V.value, H.value, P.value), q.value = e, be.value = fa(e), we.value = e.stored.enabled, ye.value[H.value] = e, K.value[H.value] = "configured", De.value = "通过商户玩法配置页面保存配置", Oe.value = Ze(), et();
		}
		function it(e) {
			let t = e?.error_code;
			return t === "NOT_FOUND" ? "predictionPages.siteConfig.pairMissing" : t === "UNAVAILABLE" ? "predictionPages.siteConfig.siteUnavailable" : t === "PERMISSION_DENIED" ? "predictionPages.siteConfig.accessDenied" : "predictionPages.loadFailed";
		}
		async function at() {
			nt(), w.close(), Ve = void 0, Ae.value = !1;
			let e = S.next(), t = R.value, n = y.token;
			if (le.value = null, Ge.value = null, x.close(), ot(), B.value = [], he.value = [], G.value = [], ge.value = "", V.value = "", H.value = "", ye.value = {}, K.value = {}, je.value = "", ke.value = !1, !(!I.value || !t)) {
				ke.value = !0;
				try {
					let i = await r(e.signal);
					if (!e.current() || R.value !== t || y.token !== n) return;
					if (sa(i), i.actor.operator_id !== t) throw Error("IDENTITY_UNCONFIRMED");
					le.value = i.actor, B.value = i.sites, J.value?.operator_id === t && J.value.agent_id === i.actor.agent_id && (k.value = J.value.body.game_type);
					let a = J.value?.operator_id === t ? i.sites.find((e) => e.site_id === J.value?.body.site_id)?.site_id : void 0;
					(a || i.sites.length === 1) && (V.value = a ?? i.sites[0].site_id);
				} catch (t) {
					e.current() && (je.value = it(t));
				} finally {
					e.current() && (ke.value = !1);
				}
			}
		}
		async function ot() {
			let e = x.next(), t = Re.value, n = R.value, r = y.token;
			if (!(!t || t.operator_id !== n || !I.value)) try {
				let i = await h(t.body.symbol, e.signal);
				if (!e.current() || R.value !== n || y.token !== r) return;
				ka(i.configuration) === t.body.symbol && i.configuration.agent_id === t.agent_id && (Ge.value = {
					operator_id: t.operator_id,
					agent_id: t.agent_id
				});
			} catch {}
		}
		async function st() {
			nt();
			let e = w.next(), r = V.value, i = JSON.stringify(le.value), a = y.token, o = P.value, s = [...me.value];
			if (Ve = void 0, ye.value = {}, K.value = {}, he.value = [], G.value = [], ge.value = "", Ae.value = !1, k.value === "GRID" || !le.value || !r || !I.value) return;
			let c = () => e.current() && k.value !== "GRID" && I.value && y.token === a && V.value === r && P.value === o && i === JSON.stringify(le.value), l = /* @__PURE__ */ new Map(), d = {
				current: c,
				requests: l,
				read(t) {
					let n = l.get(t);
					return n || (n = u({
						site_id: r,
						game_type: o,
						symbol: t
					}, e.signal).then((e) => (ua(e, r, t, o), e)), l.set(t, n)), n;
				}
			};
			Ve = d;
			for (let e of s) K.value[e] = "loading";
			let f = J.value?.body.game_type === o && J.value.body.site_id === r ? J.value.body.symbol : H.value, p = s.includes(f) ? f : s[0] ?? "", m = J.value?.body.game_type === o && J.value.body.site_id === r && s.includes(J.value.body.symbol);
			H.value = m ? p : "", m && ct(!0), Ae.value = !0;
			let h = Promise.allSettled([t(e.signal).then((e) => {
				xc([], [], e), c() && (he.value = e);
			}), n(e.signal, o).then((e) => {
				let t = bc(e, o);
				if (c() && (G.value = t, !m)) {
					let e = s.filter((e) => t.includes(e)), n = e.includes(p) ? p : e[0] ?? "";
					H.value === n ? ct(!0) : H.value = n;
				}
			})]).then((e) => {
				c() && e.some((e) => e.status === "rejected") && (ge.value = "predictionPages.siteConfig.incompleteCatalog");
			}), g = s.filter((e) => e !== p);
			await Promise.all([h, ...Array.from({ length: Math.min(3, g.length) }, async () => {
				for (; c() && g.length;) {
					let e = g.shift();
					if (K.value[e] !== "loading") continue;
					let t = d.read(e);
					try {
						let n = await t;
						if (!c() || l.get(e) !== t) continue;
						ye.value[e] = n, K.value[e] = "configured";
					} catch (n) {
						if (!c() || l.get(e) !== t) continue;
						K.value[e] = n?.error_code === "NOT_FOUND" ? "unconfigured" : "unavailable", l.delete(e);
					}
				}
			})]), c() && (Ae.value = !1);
		}
		async function ct(e = !1) {
			nt();
			let t = E.next(), n = {
				site_id: V.value,
				game_type: P.value,
				symbol: H.value
			}, r = JSON.stringify(le.value), i = Ve;
			if (Ee.value = "35", k.value === "GRID" || !I.value || !le.value || !n.site_id || !me.value.includes(n.symbol)) return;
			Me.value = !0, e || i?.requests.delete(n.symbol);
			let a = e && i?.current() ? i.read(n.symbol) : u(n, t.signal);
			try {
				let e = await a;
				if (i?.current() && i.requests.get(n.symbol) === a && (ye.value[n.symbol] = e, K.value[n.symbol] = "configured"), !t.current() || r !== JSON.stringify(le.value) || n.site_id !== V.value || n.game_type !== P.value || n.symbol !== H.value) return;
				rt(e), Ee.value = be.value[0]?.duration_seconds ?? "";
			} catch (e) {
				if (i?.current() && i.requests.get(n.symbol) === a && (K.value[n.symbol] = e?.error_code === "NOT_FOUND" ? "unconfigured" : "unavailable", i.requests.delete(n.symbol)), !t.current()) return;
				Fe.value = e?.error_code === "NOT_FOUND", K.value[n.symbol] = Fe.value ? "unconfigured" : "unavailable", Pe.value = it(e);
			} finally {
				t.current() && i?.requests.get(n.symbol) === a && i.requests.delete(n.symbol), t.current() && (Me.value = !1);
			}
		}
		function lt(e) {
			let t = e === H.value ? q.value : ye.value[e];
			return t ? e === H.value && (P.value === "UP_DOWN" ? be.value.length === 5 : be.value.length > 0) ? we.value ? be.value.filter((e) => e.enabled).length : 0 : t.effective.rules.filter((e) => e.enabled && (P.value === "HIGH_LOW" || e.stake_tiers.some((e) => !e.retired && e.enabled))).length : null;
		}
		function ut(e) {
			return e === H.value && q.value ? we.value : ye.value[e]?.stored.enabled ?? !1;
		}
		function dt(e) {
			return !Je.value || K.value[e] !== "configured" || e !== H.value && Qe.value;
		}
		function ft(e) {
			if (me.value.includes(e)) {
				if (e !== H.value && (Qe.value || Ne.value || J.value)) {
					ce.warning(_("predictionPages.siteConfig.resolvePending"));
					return;
				}
				H.value = e;
			}
		}
		async function pt(e, t) {
			if (typeof t != "boolean" || dt(e)) return;
			let n = JSON.stringify(le.value), r = V.value;
			e !== H.value && (H.value = e);
			let i = He;
			if (Me.value) {
				let t = Ve?.requests.get(e);
				if (t) try {
					await t;
				} catch {
					return;
				}
			}
			i !== He || n !== JSON.stringify(le.value) || r !== V.value || H.value !== e || !Je.value || (tt(), we.value = t);
		}
		function mt() {
			le.value && V.value && H.value ? ct() : at();
		}
		async function ht(e) {
			if (k.value !== e && !(k.value === "GRID" && M.value && !await M.value.confirmLeave())) {
				if (k.value !== "GRID" && (Qe.value || J.value || Re.value)) {
					ce.warning(_("predictionPages.siteConfig.resolvePending"));
					return;
				}
				k.value = e, U.value = "", nt(), H.value = "", st();
			}
		}
		async function gt() {
			let e = $e();
			if (!Je.value || !q.value || !le.value || !e) return;
			let t;
			try {
				t = pa(q.value, be.value, we.value, De.value, aa());
			} catch {
				Le.value = { key: "predictionPages.invalidSave" };
				return;
			}
			if (!O.next(e).current($e()) || !I.value || !L.value) return;
			let n;
			try {
				n = Dc(sessionStorage, le.value, t), et();
			} catch {
				Ie.value = !0;
				return;
			}
			await vt(n);
		}
		function _t() {
			et(), We.value && I.value && L.value && !Ne.value && !Ie.value && vt(We.value);
		}
		async function vt(e) {
			let t = $e();
			if (!t) return;
			let n = O.next(t), r = new AbortController();
			Be = r;
			let i = () => n.current($e()) && I.value && L.value;
			Ne.value = !0, Le.value = null, ze.value = null;
			try {
				let t = await Mc(sessionStorage, e, (e) => p(e, r.signal), async (e) => {
					let t = await u({
						site_id: e.site_id,
						game_type: e.game_type,
						symbol: e.symbol
					}, r.signal);
					return ua(t, e.site_id, e.symbol, e.game_type), t;
				});
				if (!i()) return;
				et(), t.status === "success" ? (ze.value = t.value.receipt, t.latest ? (rt(t.latest), Pe.value = "", Le.value = null, ce.success(_("predictionPages.ownerConfig.saved"))) : (q.value = null, be.value = [], Oe.value = "", Pe.value = "predictionPages.siteConfig.refreshAfterSave", Le.value = { key: "predictionPages.siteConfig.refreshFailed" })) : t.status !== "superseded" && (Le.value = {
					key: t.status === "unknown" ? "predictionPages.pending" : "predictionPages.rejected",
					code: Gi(t.error?.error_code)
				});
			} catch {
				i() && (et(), Le.value = { key: "predictionPages.pending" });
			} finally {
				Be === r && (Ne.value = !1);
			}
		}
		async function yt() {
			if (et(), !Re.value || !Ke.value || !I.value || !L.value || Ne.value || Ie.value) return;
			let e = Re.value, t = y.token, n = He, r = new AbortController(), i = () => n === He && t === y.token && Ke.value && I.value && L.value;
			Be = r, Ne.value = !0;
			try {
				let t = await za(sessionStorage, e, (e) => m(e, r.signal));
				if (!i()) return;
				et(), Le.value = { key: t.status === "success" ? "predictionPages.siteConfig.legacyConfirmed" : "predictionPages.pending" };
			} catch {
				i() && (et(), Le.value = { key: "predictionPages.pending" });
			} finally {
				Be === r && (Ne.value = !1);
			}
		}
		function bt(e) {
			let t = P.value === "UP_DOWN" ? BigInt(e.observation_seconds) : BigInt(e.duration_seconds);
			return P.value === "HIGH_LOW" && t >= 60n && t % 60n == 0n ? _("predictionPages.siteConfig.minutesLabel", { count: String(t / 60n) }) : _("predictionPages.ownerConfig.secondsShort", { seconds: String(t) });
		}
		function xt(e) {
			let t = e === H.value ? q.value : ye.value[e];
			return t ? fa(t).map(bt).join(" · ") : "";
		}
		function St(e) {
			return typeof e == "string" || typeof e == "boolean" ? Gi(e) : _("predictionPages.notProvided");
		}
		function Ct(e, t) {
			let n = St(t);
			if (!/^(0|[1-9]\d*)(\.\d+)?$/.test(n)) return n;
			if (e !== "target_payout_rate") return n + "x";
			let [r, i = ""] = n.split("."), a = r + i, o = r.length + 2;
			return (o >= a.length ? a + "0".repeat(o - a.length) : a.slice(0, o) + "." + a.slice(o)).replace(/^0+(?=\d)/, "") + "%";
		}
		let wt = (e) => te("predictionPages.fields." + e) ? _("predictionPages.fields." + e) : e;
		return oe(V, () => {
			He++, H.value = "", st();
		}, { flush: "sync" }), oe(H, () => {
			He++, ct(!0);
		}, { flush: "sync" }), oe(() => [
			y.userInfo.id,
			y.token,
			I.value,
			L.value
		], () => {
			He++, tt(), S.close(), w.close(), E.close(), x.close(), at();
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(() => {
			He++, tt(), S.close(), w.close(), E.close(), x.close();
		}), (e, t) => (v(), o(T(N), { locale: F.value }, {
			default: D(() => [l("section", Nc, [l("nav", {
				class: "game-tabs",
				"aria-label": T(_)("predictionPages.ownerConfig.chooseGame")
			}, [
				f(T(j), {
					type: k.value === "UP_DOWN" ? "primary" : void 0,
					"aria-pressed": k.value === "UP_DOWN",
					onClick: t[0] ||= (e) => ht("UP_DOWN")
				}, {
					default: D(() => [d(C(T(_)("predictionPages.games.UP_DOWN")), 1), l("small", null, C(T(_)("predictionPages.ownerConfig.upDescription")), 1)]),
					_: 1
				}, 8, ["type", "aria-pressed"]),
				f(T(j), {
					type: k.value === "HIGH_LOW" ? "primary" : void 0,
					"aria-pressed": k.value === "HIGH_LOW",
					onClick: t[1] ||= (e) => ht("HIGH_LOW")
				}, {
					default: D(() => [d(C(T(_)("predictionPages.games.HIGH_LOW")), 1), l("small", null, C(T(_)("predictionPages.ownerConfig.selfDescription")), 1)]),
					_: 1
				}, 8, ["type", "aria-pressed"]),
				f(T(j), {
					type: k.value === "GRID" ? "primary" : void 0,
					"aria-pressed": k.value === "GRID",
					onClick: t[2] ||= (e) => ht("GRID")
				}, {
					default: D(() => [d(C(T(_)("predictionPages.ownerConfig.grid")), 1), l("small", null, C(T(_)("predictionPages.ownerConfig.gridDescription")), 1)]),
					_: 1
				}, 8, ["type", "aria-pressed"])
			], 8, Pc), k.value === "GRID" ? (v(), o(xs, {
				key: 1,
				ref_key: "gridRef",
				ref: M
			}, null, 512)) : (v(), c(i, { key: 0 }, [B.value.length > 1 ? (v(), o(T(de), {
				key: 0,
				modelValue: V.value,
				"onUpdate:modelValue": t[3] ||= (e) => V.value = e,
				placeholder: T(_)("predictionPages.siteConfig.chooseSite"),
				"aria-label": T(_)("predictionPages.siteConfig.site"),
				disabled: Ne.value || Qe.value || !!J.value || !!Re.value
			}, {
				default: D(() => [(v(!0), c(i, null, ie(B.value, (e, t) => (v(), o(T(ue), {
					key: e.site_id,
					label: T(_)("predictionPages.siteConfig.siteNumber", { n: t + 1 }),
					value: e.site_id
				}, null, 8, ["label", "value"]))), 128))]),
				_: 1
			}, 8, [
				"modelValue",
				"placeholder",
				"aria-label",
				"disabled"
			])) : s("", !0), I.value ? qe.value ? (v(), o(Tn, {
				key: 2,
				loading: qe.value,
				"min-height": "max(280px, calc(100dvh - 220px))"
			}, null, 8, ["loading"])) : (v(), c("div", Ic, [l("aside", {
				class: "symbol-directory",
				"aria-label": T(_)("predictionPages.symbolDirectory")
			}, [
				l("h3", null, [d(C(T(_)("predictionPages.ownerConfig.pairs")) + " ", 1), l("small", null, C(T(_)("predictionPages.ownerConfig.pairCount", { count: _e.value.length })), 1)]),
				f(T(z), {
					modelValue: U.value,
					"onUpdate:modelValue": t[4] ||= (e) => U.value = e,
					clearable: "",
					"aria-label": T(_)("predictionPages.searchSymbol"),
					placeholder: T(_)("predictionPages.searchSymbol")
				}, null, 8, [
					"modelValue",
					"aria-label",
					"placeholder"
				]),
				ge.value ? (v(), c("p", Rc, [d(C(T(_)(ge.value)), 1), f(T(j), {
					size: "small",
					disabled: Qe.value || Ne.value || !!J.value || Ae.value,
					onClick: st
				}, {
					default: D(() => [d(C(T(_)("predictionPages.siteConfig.retryDirectory")), 1)]),
					_: 1
				}, 8, ["disabled"])])) : s("", !0),
				je.value ? (v(), c("div", zc, [l("p", null, C(T(_)(je.value)), 1), f(T(j), {
					"data-action": "retry-catalog",
					size: "small",
					disabled: ke.value,
					onClick: at
				}, {
					default: D(() => [d(C(T(_)("predictionPages.retry")), 1)]),
					_: 1
				}, 8, ["disabled"])])) : s("", !0),
				!ke.value && !je.value && !ve.value.length ? (v(), c("p", Bc, C(B.value.length ? V.value ? me.value.length ? T(_)("predictionPages.siteConfig.noMatch") : T(_)("predictionPages.siteConfig.noPairs") : T(_)("predictionPages.siteConfig.chooseSiteHint") : T(_)("predictionPages.siteConfig.noSites")), 1)) : s("", !0),
				l("div", Vc, [(v(!0), c(i, null, ie(ve.value, (e) => (v(), c("div", {
					key: e,
					class: ee(["symbol-entry", { selected: e === H.value }])
				}, [l("button", {
					type: "button",
					class: "symbol-option",
					"data-symbol": e,
					"aria-pressed": e === H.value,
					disabled: !me.value.includes(e),
					onClick: (t) => ft(e)
				}, [
					f(T(g), { symbol: e }, null, 8, ["symbol"]),
					me.value.includes(e) ? K.value[e] === "loading" ? (v(), c("span", Wc, C(T(_)("predictionPages.loading")), 1)) : K.value[e] === "unconfigured" ? (v(), c("span", Gc, C(T(_)("predictionPages.unconfigured")), 1)) : lt(e) === null ? (v(), c("span", Kc, C(T(_)("predictionPages.unavailableConfig")), 1)) : (v(), c("span", qc, C(xt(e)), 1)) : (v(), c("span", Uc, C(G.value.includes(e) ? T(_)("predictionPages.siteConfig.notAvailable") : T(_)("predictionPages.unconfigured")), 1)),
					e === H.value && Qe.value ? (v(), c("span", Jc, C(T(_)("predictionPages.unsaved")), 1)) : s("", !0)
				], 8, Hc), K.value[e] === "configured" ? (v(), c("div", Yc, [f(T(fe), {
					"inline-prompt": "",
					"active-text": T(_)("predictionPages.siteConfig.open"),
					"inactive-text": T(_)("predictionPages.off"),
					"data-symbol-enabled": e,
					"aria-label": `${e} ${Ue.value}`,
					"model-value": ut(e),
					disabled: dt(e),
					onChange: (t) => pt(e, t)
				}, null, 8, [
					"active-text",
					"inactive-text",
					"data-symbol-enabled",
					"aria-label",
					"model-value",
					"disabled",
					"onChange"
				])])) : s("", !0)], 2))), 128))])
			], 8, Lc), l("main", Xc, [
				l("header", Zc, [l("div", null, [l("h3", null, C(H.value || T(_)("predictionPages.selectSymbol")) + " · " + C(T(_)("predictionPages.games." + P.value)), 1), l("p", null, C(T(_)("predictionPages.ownerConfig.merchantScope")), 1)]), l("div", Qc, [Qe.value ? (v(), c("span", $c, C(T(_)("predictionPages.unsaved")), 1)) : s("", !0), T(L) ? (v(), o(T(j), {
					key: 1,
					"data-action": "save",
					type: "primary",
					loading: Ne.value,
					disabled: !Je.value,
					onClick: gt
				}, {
					default: D(() => [d(C(T(_)("predictionPages.ownerConfig.save")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : s("", !0)])]),
				Pe.value ? (v(), c("p", el, [d(C(T(_)(Pe.value)), 1), I.value ? (v(), o(T(j), {
					key: 0,
					disabled: Me.value || ke.value || Ne.value || Qe.value || !!J.value || !!Re.value,
					onClick: mt
				}, {
					default: D(() => [d(C(T(_)("predictionPages.retry")), 1)]),
					_: 1
				}, 8, ["disabled"])) : s("", !0)])) : s("", !0),
				R.value ? s("", !0) : (v(), c("p", tl, C(T(_)("predictionPages.identityError")), 1)),
				Fe.value ? (v(), c("p", nl, C(T(_)("predictionPages.siteConfig.unconfiguredHint")), 1)) : s("", !0),
				Re.value ? (v(), o(T(A), {
					key: 3,
					type: "warning",
					closable: !1,
					title: T(_)("predictionPages.siteConfig.legacyTitle")
				}, {
					default: D(() => [
						l("p", null, C(T(_)("predictionPages.siteConfig.legacyDescription")), 1),
						l("p", null, C(Re.value.body.symbol) + " · " + C(Re.value.body.client_request_id), 1),
						Ke.value ? (v(), o(T(j), {
							key: 0,
							disabled: Ne.value || !T(L) || Ie.value,
							onClick: yt
						}, {
							default: D(() => [d(C(T(_)("predictionPages.siteConfig.confirmLegacy")), 1)]),
							_: 1
						}, 8, ["disabled"])) : (v(), c("p", rl, C(T(_)("predictionPages.siteConfig.originalAccount")), 1))
					]),
					_: 1
				}, 8, ["title"])) : s("", !0),
				Ie.value ? (v(), o(T(A), {
					key: 4,
					type: "error",
					closable: !1,
					title: T(_)("predictionPages.storageError")
				}, null, 8, ["title"])) : J.value ? (v(), o(T(A), {
					key: 5,
					type: "warning",
					closable: !1,
					title: T(_)("predictionPages.pending")
				}, {
					default: D(() => [We.value ? (v(), c(i, { key: 0 }, [
						l("p", null, [d(C(T(_)("predictionPages.fields.client_request_id")) + ": ", 1), l("code", null, C(We.value.body.client_request_id), 1)]),
						l("p", null, C(We.value.body.symbol) + " · " + C(T(_)("predictionPages.siteConfig.pendingVersions", {
							site: We.value.body.site_id,
							base: We.value.body.based_on_public_version,
							version: We.value.body.based_on_site_version
						})), 1),
						l("ul", null, [(v(!0), c(i, null, ie(We.value.body.overrides, (e) => (v(), c("li", { key: e.duration_seconds }, [
							d(C(e.duration_seconds) + "s · " + C(e.enabled === void 0 ? T(_)("predictionPages.siteConfig.inheritOriginal") : e.enabled ? T(_)("predictionPages.on") : T(_)("predictionPages.off")) + " · " + C(e.maximum_stake ?? e.stake_tiers?.[0]?.maximum_stake ?? T(_)("predictionPages.siteConfig.inheritPlatform")), 1),
							e.fixed_odds === void 0 ? s("", !0) : (v(), c("span", il, " · " + C(T(_)("predictionPages.table.fixed_odds")) + " " + C(e.fixed_odds) + "x", 1)),
							e.minimum_stake === void 0 ? s("", !0) : (v(), c("span", al, " · " + C(T(_)("predictionPages.fields.minimum_stake")) + " " + C(e.minimum_stake) + " USDT", 1))
						]))), 128))]),
						T(L) ? (v(), o(T(j), {
							key: 0,
							disabled: Ne.value,
							"data-action": "replay",
							onClick: _t
						}, {
							default: D(() => [d(C(T(_)("predictionPages.confirmOriginal")), 1)]),
							_: 1
						}, 8, ["disabled"])) : s("", !0)
					], 64)) : (v(), c("p", ol, C(T(_)("predictionPages.otherPending")), 1))]),
					_: 1
				}, 8, ["title"])) : s("", !0),
				Le.value ? (v(), c("p", sl, [d(C(T(_)(Le.value.key)), 1), Le.value.code ? (v(), c(i, { key: 0 }, [d(" · " + C(Le.value.code), 1)], 64)) : s("", !0)])) : s("", !0),
				Me.value ? (v(), o(Tn, {
					key: 7,
					class: "config-loading",
					loading: Me.value
				}, null, 8, ["loading"])) : s("", !0),
				q.value ? (v(), c(i, { key: 8 }, [
					we.value ? s("", !0) : (v(), c("p", cl, C(T(_)("predictionPages.ownerConfig.symbolDisabled")), 1)),
					q.value.adjustments.length ? (v(), c("p", ll, C(T(_)("predictionPages.siteConfig.adjusted")), 1)) : s("", !0),
					T(L) ? s("", !0) : (v(), c("p", ul, C(T(_)("predictionPages.readOnlyConfig")), 1)),
					l("nav", {
						class: "room-tabs",
						"aria-label": P.value === "UP_DOWN" ? T(_)("predictionPages.observationRoom") : T(_)("predictionPages.ownerConfig.supportedPeriods")
					}, [(v(!0), c(i, null, ie(be.value, (e) => (v(), c("button", {
						key: e.duration_seconds,
						type: "button",
						"data-room": e.duration_seconds,
						"aria-pressed": Ee.value === e.duration_seconds,
						class: ee({ active: Ee.value === e.duration_seconds }),
						onClick: (t) => Ee.value = e.duration_seconds
					}, C(bt(e)), 11, fl))), 128))], 8, dl),
					Ye.value && Xe.value ? (v(), c(i, { key: 3 }, [
						l("div", pl, [l("div", null, [l("h3", null, C(bt(Ye.value)) + " · " + C(P.value === "UP_DOWN" ? T(_)("predictionPages.observationRoom") : T(_)("predictionPages.ownerConfig.supportedPeriods")), 1)]), l("label", ml, [d(C(T(_)("predictionPages.roomEnabled")), 1), f(T(fe), {
							modelValue: Ye.value.enabled,
							"onUpdate:modelValue": t[5] ||= (e) => Ye.value.enabled = e,
							"data-field": "enabled",
							"aria-label": T(_)("predictionPages.roomEnabled"),
							disabled: !Je.value,
							onChange: tt
						}, null, 8, [
							"modelValue",
							"aria-label",
							"disabled"
						])])]),
						Ye.value.inherited_enabled ? (v(), c("p", hl, C(T(_)("predictionPages.siteConfig.inheritedRoom")), 1)) : s("", !0),
						l("div", gl, [
							P.value === "UP_DOWN" ? (v(), c("article", _l, [
								l("h4", null, C(T(_)("predictionPages.oddsSettings")), 1),
								l("p", vl, C(T(_)("predictionPages.siteConfig.dynamicOdds")), 1),
								l("dl", yl, [(v(), c(i, null, ie(["target_payout_rate", "maximum_odds"], (e) => l("div", { key: e }, [l("dt", null, [d(C(wt(e)), 1), f(On, {
									label: wt(e),
									content: T(_)("predictionPages.siteConfig." + e + "Help"),
									"help-label": T(_)("predictionPages.siteConfig.helpLabel", { label: wt(e) })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), l("dd", null, C(Ct(e, Xe.value[e])), 1)])), 64))]),
								l("span", bl, C(T(_)("predictionPages.readOnly")), 1)
							])) : s("", !0),
							P.value === "HIGH_LOW" ? (v(), c("article", xl, [
								l("h4", null, C(T(_)("predictionPages.oddsSettings")) + " · " + C(bt(Ye.value)), 1),
								l("p", Sl, C(T(_)("predictionPages.siteConfig.fixedOddsHint")), 1),
								l("dl", Cl, [l("div", null, [l("dt", null, [d(C(T(_)("predictionPages.siteConfig.effectiveOdds")), 1), f(On, {
									label: T(_)("predictionPages.table.fixed_odds"),
									content: T(_)("predictionPages.siteConfig.fixedOddsHelp"),
									"help-label": T(_)("predictionPages.siteConfig.helpLabel", { label: T(_)("predictionPages.table.fixed_odds") })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), l("dd", wl, C(Ct("fixed_odds", Xe.value.fixed_odds)), 1)])]),
								l("span", Tl, C(T(_)("predictionPages.readOnly")), 1)
							])) : s("", !0),
							l("article", El, [
								l("h4", null, C(T(_)("predictionPages.stakeLimits")) + " · " + C(bt(Ye.value)), 1),
								l("p", Dl, C(T(_)("predictionPages.siteConfig.stakeHint")), 1),
								l("div", Ol, [P.value === "UP_DOWN" ? (v(), c("dl", kl, [l("dt", null, [d(C(T(_)("predictionPages.fields.minimum_stake")), 1), f(On, {
									label: T(_)("predictionPages.fields.minimum_stake"),
									content: T(_)("predictionPages.siteConfig.upDownMinimumHelp"),
									"help-label": T(_)("predictionPages.siteConfig.helpLabel", { label: T(_)("predictionPages.fields.minimum_stake") })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), l("dd", null, C(St(Xe.value.stake_tiers?.find((e) => e.stake_tier_id === Ye.value?.stake_tier_id)?.minimum_stake)), 1)])) : (v(), c("div", Al, [l("label", null, [d(C(T(_)("predictionPages.fields.minimum_stake")), 1), f(On, {
									label: T(_)("predictionPages.fields.minimum_stake"),
									content: T(_)("predictionPages.siteConfig.minimumHelp"),
									"help-label": T(_)("predictionPages.siteConfig.helpLabel", { label: T(_)("predictionPages.fields.minimum_stake") })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), f(T(z), {
									modelValue: Ye.value.minimum_stake,
									"onUpdate:modelValue": t[6] ||= (e) => Ye.value.minimum_stake = e,
									"data-field": "minimum_stake",
									"aria-label": T(_)("predictionPages.fields.minimum_stake"),
									disabled: !Je.value,
									onInput: tt
								}, {
									append: D(() => [...t[8] ||= [d("USDT", -1)]]),
									_: 1
								}, 8, [
									"modelValue",
									"aria-label",
									"disabled"
								])])), l("div", null, [
									l("label", null, [d(C(T(_)("predictionPages.fields.maximum_stake")), 1), f(On, {
										label: T(_)("predictionPages.fields.maximum_stake"),
										content: T(_)("predictionPages.siteConfig.maximumHelp"),
										"help-label": T(_)("predictionPages.siteConfig.helpLabel", { label: T(_)("predictionPages.fields.maximum_stake") })
									}, null, 8, [
										"label",
										"content",
										"help-label"
									])]),
									f(T(z), {
										modelValue: Ye.value.maximum_stake,
										"onUpdate:modelValue": t[7] ||= (e) => Ye.value.maximum_stake = e,
										"data-field": "maximum_stake",
										"aria-label": T(_)("predictionPages.fields.maximum_stake"),
										disabled: !Je.value || !Ye.value.editable,
										onInput: tt
									}, null, 8, [
										"modelValue",
										"aria-label",
										"disabled"
									]),
									l("small", null, C(T(_)("predictionPages.siteConfig.effectiveLimit", { amount: Ye.value.effective_maximum })), 1)
								])])
							])
						])
					], 64)) : s("", !0)
				], 64)) : s("", !0)
			])])) : (v(), c("p", Fc, C(T(_)("predictionPages.noPermission")), 1))], 64))])]),
			_: 1
		}, 8, ["locale"]));
	}
}), [["__scopeId", "data-v-e709c275"]]), Ml = {
	key: 0,
	role: "alert"
}, Nl = {
	key: 2,
	role: "alert"
}, Pl = {
	key: 5,
	role: "alert"
}, Fl = /* @__PURE__ */ p({
	__name: "index",
	setup(e) {
		let { t } = Te(), n = xe().api, r = Se(), i = ae(null), s = b(!1), l = b(!1), u = a(() => r.userInfo.can_manage_prediction_config === !0 && (r.perms.includes("*") || r.perms.includes("prediction_config:lists")) && Ki(r.userInfo.id) !== null), p = a(() => `${r.userInfo.id}:${r.token}`), m = 0, h;
		async function g() {
			let e = ++m, t = p.value;
			if (h?.abort(), i.value = null, l.value = !1, s.value = !1, !u.value) return;
			h = new AbortController(), s.value = !0;
			let a = () => e === m && t === p.value && u.value;
			try {
				let e = await n.ownerConfigurationModel(h.signal);
				if (!a()) return;
				if (e.actor?.operator_id !== Ki(r.userInfo.id) || ![
					"AGENT_V1",
					"SITE_V1",
					"OWNER_V1",
					"SCOPED_OWNER_V1"
				].includes(e.config_model)) throw Error("INVALID_MODEL");
				if (e.config_model === "SCOPED_OWNER_V1" && e.actor.kind === "SITE") {
					let t = e.actor;
					if (t.agent_id !== "0" || !X(t.tenant_id, !0) || !Array.isArray(t.site_ids) || t.site_ids.length !== 1 || !X(t.site_ids[0], !0)) throw Error("INVALID_SITES");
					let r = Wa(localStorage), o = r?.operator_id === t.operator_id && r.kind === "SITE" ? r.config_site_id : void 0, s = jo(Bo(sessionStorage, t))?.command.site_id, c = t.site_ids[0];
					if (o && o !== c || s && s !== c || !n.initializeSiteConfigurations) throw Error("SITE_UNAVAILABLE");
					if (!o && !s) {
						let e = await n.initializeSiteConfigurations(c, h.signal);
						if (!a()) return;
						if (!Number.isSafeInteger(e.created) || e.created < 0) throw Error("INVALID_INITIALIZATION");
					}
					i.value = {
						config_model: e.config_model,
						actor: {
							operator_id: t.operator_id,
							agent_id: "0",
							kind: "SITE",
							config_site_id: c,
							tenant_id: t.tenant_id
						}
					};
					return;
				}
				if (!_a(e.actor) || e.config_model === "SCOPED_OWNER_V1" !== ga(e.actor)) throw Error("INVALID_MODEL");
				if (e.config_model === "SCOPED_OWNER_V1") {
					if (!n.initializeOwnerConfigurations) throw Error("INITIALIZATION_UNAVAILABLE");
					let e = await n.initializeOwnerConfigurations(h.signal);
					if (!a()) return;
					if (!Number.isSafeInteger(e.created) || e.created < 0) throw Error("INVALID_INITIALIZATION");
				}
				i.value = e;
			} catch {
				a() && (l.value = !0);
			} finally {
				e === m && (s.value = !1);
			}
		}
		return oe(() => [p.value, u.value], () => {
			g();
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(() => {
			m++, h?.abort();
		}), (e, n) => u.value ? s.value ? (v(), o(Tn, {
			key: 1,
			loading: s.value,
			"min-height": "max(420px, calc(100dvh - var(--mm-navbar-height, 64px) - 24px))"
		}, null, 8, ["loading"])) : l.value ? (v(), c("div", Nl, [d(C(T(t)("predictionPages.siteConfig.accountLoadFailed")) + " ", 1), f(T(j), { onClick: n[0] ||= (e) => g() }, {
			default: D(() => [d(C(T(t)("predictionPages.retry")), 1)]),
			_: 1
		})])) : i.value?.config_model === "OWNER_V1" || i.value?.config_model === "SCOPED_OWNER_V1" ? (v(), o(_c, {
			key: `${p.value}:${i.value.actor.config_site_id ?? ""}`,
			actor: i.value.actor
		}, null, 8, ["actor"])) : i.value?.config_model === "SITE_V1" ? (v(), o(jl, { key: p.value })) : (v(), c("p", Pl, C(T(t)("predictionPages.siteConfig.unsupportedMode")), 1)) : (v(), c("p", Ml, C(T(t)("predictionPages.siteConfig.accountPermission")), 1));
	}
}), Il = {
	class: "mm-prediction-game-config mm-ui",
	"data-mm-component": "prediction-game-config"
}, Ll = {
	key: 0,
	role: "alert"
}, Rl = /* @__PURE__ */ p({
	name: "MmPredictionGameConfig",
	__name: "MmPredictionGameConfig",
	props: {
		adapter: {},
		context: {},
		symbolComponent: {},
		locale: { default: "zh-CN" },
		translate: {},
		hasTranslation: {},
		registerBeforeLeave: {}
	},
	setup(e) {
		let t = e;
		y(K, {
			get context() {
				return t.context;
			},
			get adapter() {
				return t.adapter;
			},
			get symbolComponent() {
				return t.symbolComponent;
			},
			get locale() {
				return t.locale;
			},
			get translate() {
				return t.translate;
			},
			hasTranslation: (e) => t.hasTranslation?.(e) ?? !1,
			registerBeforeLeave: (e) => t.registerBeforeLeave?.(e)
		});
		let n = a(() => `${t.adapter.role}:${t.context.operatorId}:${t.context.identityKey}`), r = a(() => /^[1-9]\d*$/.test(t.context.operatorId) && !!t.context.identityKey);
		return (t, i) => (v(), c("section", Il, [r.value ? (v(), o(S(e.adapter.role === "platform" ? Ui : Fl), { key: n.value })) : (v(), c("p", Ll, C(T(ye)(e.translate, "predictionPages.operatorIdentityUnavailable")), 1))]));
	}
});
//#endregion
export { Rl as MmPredictionGameConfig, ge as predictionConfigMessages };

//# sourceMappingURL=prediction-config.js.map