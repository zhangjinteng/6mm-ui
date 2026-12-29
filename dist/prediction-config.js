import { a as e, b as t, i as n, n as r, p as i, t as a } from "./Alert-DuXqfNf-.js";
import { Fragment as o, computed as s, createBlock as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, createSlots as f, createTextVNode as p, createVNode as m, defineComponent as h, inject as g, mergeModels as _, mergeProps as v, nextTick as ee, normalizeClass as te, normalizeStyle as y, onBeforeUnmount as ne, onMounted as re, openBlock as b, provide as ie, ref as x, renderList as ae, renderSlot as S, resolveDynamicComponent as C, shallowRef as oe, toDisplayString as w, toRaw as T, unref as E, useModel as se, watch as ce, withCtx as D, withKeys as O, withModifiers as k } from "vue";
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
import { MmDataState as A } from "@work-gpt/6mm-ui";
import { ElButton as j, ElCard as le, ElConfigProvider as M, ElDialog as N, ElDrawer as P, ElForm as ue, ElFormItem as F, ElIcon as I, ElInput as de, ElMessageBox as fe, ElOption as pe, ElPopover as L, ElSelect as me, ElSwitch as he, ElTag as R, useFormDisabled as z } from "element-plus";
import { QuestionFilled as B } from "@element-plus/icons-vue";
import ge from "element-plus/es/locale/lang/en";
import V from "element-plus/es/locale/lang/zh-cn";
//#region src/prediction-config/locales/prediction-config-grid.ts
var H = {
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
}, _e = {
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
}, ve = {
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
}, ye = {
	"zh-CN": {
		operatorIdentityUnavailable: "无法确认当前操作人身份",
		ownerConfig: _e["zh-CN"],
		siteConfig: ve["zh-CN"],
		gridConfig: H["zh-CN"]
	},
	"en-US": {
		operatorIdentityUnavailable: "Unable to verify the current operator.",
		ownerConfig: _e["en-US"],
		siteConfig: ve["en-US"],
		gridConfig: H["en-US"]
	}
}, U = { predictionPages: {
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
	...ye["zh-CN"]
} };
function be(e) {
	let t = U;
	for (let n of e.split(".")) {
		if (!t || typeof t != "object" || !Object.hasOwn(t, n)) return;
		t = t[n];
	}
	return typeof t == "string" ? t : void 0;
}
function xe(e, t, n) {
	let r = e?.(t, n);
	if (r && r !== t) return r;
	let i = be(t) ?? t;
	return n ? i.replace(/\{(\w+)\}/g, (e, t) => String(n[t] ?? e)) : i;
}
var W = Symbol("MmPredictionGameConfig");
function G() {
	let e = g(W);
	if (!e) throw Error("Prediction configuration runtime is missing");
	return e;
}
function Se() {
	let { adapter: e } = G();
	if (e.role !== "platform") throw Error("Platform configuration adapter required");
	return e;
}
function Ce() {
	let { adapter: e } = G();
	if (e.role !== "agent") throw Error("Agent configuration adapter required");
	return e;
}
function we() {
	let e = G();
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
function Te() {
	return G().symbolComponent;
}
function Ee(e) {
	G().registerBeforeLeave?.(e);
}
function De() {
	let e = G();
	return {
		locale: s(() => e.locale),
		t: (t, n) => xe(e.translate, t, n),
		te: (t) => !!(e.hasTranslation?.(t) || be(t))
	};
}
//#endregion
//#region src/prediction-config/platform/views/prediction/format.ts
var Oe = 9223372036854775807n;
function ke(e, t = Oe, n = !0) {
	return typeof e == "string" && /^(0|[1-9]\d*)$/.test(e) && BigInt(e) <= t && (n || e !== "0");
}
function Ae(e) {
	return e == null ? "未提供" : ke(e, 8640000000000000n) ? new Date(Number(e)).toLocaleString("zh-CN", { hour12: !1 }) : `${String(e)}（无法显示时间）`;
}
function je(e, t = "UP_DOWN") {
	let n = {
		35: "5",
		40: "10",
		45: "15",
		60: "30",
		90: "60"
	};
	return t === "UP_DOWN" ? n[e] ? `${n[e]}秒` : `历史周期${e}秒` : `${e}秒`;
}
function Me(e) {
	return e instanceof Error || e && typeof e == "object" && "message" in e && typeof e.message == "string" ? e.message : "暂时无法获取确定结果，请稍后刷新或核验原操作";
}
//#endregion
//#region src/prediction-config/platform/views/config/prediction/form.ts
var Ne = /^(?:0|[1-9]\d*)(?:\.\d+)?$/, Pe = /^[1-9]\d*$/, Fe = /^\d+$/, Ie = [
	"35",
	"40",
	"45",
	"60",
	"90"
], Le = [
	"5",
	"10",
	"15",
	"30",
	"60"
], Re = (e) => {
	if (e === "GAME_TYPE_UP_DOWN") return "UP_DOWN";
	if (e === "GAME_TYPE_HIGH_LOW") return "HIGH_LOW";
	throw Error(`不支持的预测玩法类型：${e || "空"}`);
}, ze = (e) => ({
	default_value: e.default_value,
	minimum_value: e.minimum_value,
	maximum_value: e.maximum_value,
	agent_editable: e.agent_editable
}), Be = (e) => ({
	default_value: e.default_value,
	minimum_value: e.minimum_value,
	maximum_value: e.maximum_value,
	agent_editable: e.agent_editable
}), Ve = (e) => {
	let t = {
		enabled_by_default: e.enabled_by_default,
		display_order: e.display_order,
		minimum_stake: ze(e.minimum_stake),
		maximum_stake: ze(e.maximum_stake),
		retired: e.retired
	};
	return e.stake_tier_id && (t.stake_tier_id = e.stake_tier_id), t;
}, K = (e, t) => {
	let n = e.stake_tiers ?? [], r = n.find((e) => !e.retired) ?? n[0], i = e[t] ?? r?.[t];
	if (!i) throw Error(`周期 ${e.duration_seconds || "--"} 秒缺少${t === "minimum_stake" ? "最低" : "最高"}下注限制配置，请刷新后重试`);
	return i;
}, He = (e) => {
	let t = {
		duration_seconds: e.duration_seconds,
		enabled_by_default: e.enabled_by_default,
		minimum_stake: ze(K(e, "minimum_stake")),
		maximum_stake: ze(K(e, "maximum_stake")),
		settlement_display_seconds: e.settlement_display_seconds,
		price_rule: {
			max_age_milliseconds: e.price_rule.max_age_milliseconds,
			late_arrival_grace_milliseconds: e.price_rule.late_arrival_grace_milliseconds,
			price_decimals: e.price_rule.price_decimals === void 0 ? 3 : e.price_rule.price_decimals
		}
	};
	e.market_id && (t.market_id = e.market_id), e.bet_open_seconds && (t.bet_open_seconds = Be(e.bet_open_seconds)), e.target_payout_rate && (t.target_payout_rate = ze(e.target_payout_rate)), e.minimum_odds && (t.minimum_odds = {
		default_value: "1",
		minimum_value: "1",
		maximum_value: "1",
		agent_editable: !1
	}), e.maximum_odds && (t.maximum_odds = ze(e.maximum_odds)), e.fixed_odds && (t.fixed_odds = ze(e.fixed_odds));
	let n = e.stake_tiers ?? [];
	return n.length > 0 && (t.stake_tiers = n.map(Ve)), t;
};
function Ue(e) {
	let t = e.rules.map(He);
	if (new Set(t.map((e) => e.duration_seconds)).size !== t.length) throw Error("自选周期重复");
	return Le.map((e) => {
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
function We(e) {
	let t = e.rules[0];
	if (!t) throw Error("当前配置没有可编辑周期");
	return {
		game_type: Re(t.game_type),
		symbol: t.symbol,
		based_on_template_version: e.template_version,
		enabled: it(e),
		rules: (t.game_type === "GAME_TYPE_HIGH_LOW" ? Ue(e) : e.rules.map(He)).map((t) => ({
			...t,
			enabled_by_default: rt(e) || t.enabled_by_default
		}))
	};
}
function Ge(e, t, n) {
	e = Je(e);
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
function Ke(e, t = e.is_new === !0) {
	e = Je(e);
	let n = [];
	e.symbol || n.push("交易对不能为空"), ke(e.based_on_template_version) || n.push("配置版本无效"), e.rules.length === 0 && n.push("至少保留一个周期"), e.game_type === "UP_DOWN" && [...e.rules.map((e) => e.duration_seconds)].sort().join(",") !== Ie.join(",") && n.push("涨跌配置必须包含5、10、15、30、60秒五个固定房间"), e.game_type === "HIGH_LOW" && [...e.rules.map((e) => e.duration_seconds)].sort().join(",") !== [...Le].sort().join(",") && n.push("自选配置必须包含5、10、15、30、60秒五个固定房间"), new Set(e.rules.map((e) => e.price_rule.price_decimals)).size > 1 && n.push("同一币种各周期的价格小数位必须一致");
	let r = /* @__PURE__ */ new Set();
	return e.rules.forEach((i) => {
		let a = `${i.duration_seconds || "--"} 秒周期`;
		Pe.test(i.duration_seconds) || n.push(`${a}的周期必须是正整数`), r.has(i.duration_seconds) && n.push(`周期 ${i.duration_seconds} 秒重复`), r.add(i.duration_seconds);
		let o = i.price_rule.price_decimals;
		o !== void 0 && (typeof o != "number" || !Number.isInteger(o) || o < 0 || o > 8) && n.push("价格小数位必须是0～8的整数"), Ye(i.settlement_display_seconds, `${a}的结算展示时间`, n), Ye(i.price_rule.max_age_milliseconds, `${a}的行情最大年龄`, n), Ye(i.price_rule.late_arrival_grace_milliseconds, `${a}的行情延迟宽限`, n), Ze(i.minimum_stake, a, "最低下注额", n), Ze(i.maximum_stake, a, "最高下注额", n);
		let s = i.minimum_stake?.default_value, c = i.maximum_stake?.default_value, l = /^(0|[1-9]\d{0,17})(\.\d{1,18})?$/;
		typeof s != "string" || typeof c != "string" || !l.test(s) || !l.test(c) || Qe(s, "0") <= 0 || Qe(c, "0") <= 0 ? n.push(`${a}的单笔限额必须为正数，整数及小数最多18位`) : Qe(s, c) > 0 && n.push(`${a}的最小额不能大于最大额`), e.game_type === "UP_DOWN" ? (((e, t) => !!e && e.agent_editable === !1 && [
			e.minimum_value,
			e.default_value,
			e.maximum_value
		].every((e) => typeof e == "string" && Ne.test(e) && Qe(e, t) === 0))(i.bet_open_seconds, "30") || n.push("下注开放固定30秒且不可由代理调整"), (!t && !i.market_id || i.stake_tiers?.filter((e) => !e.retired).length !== 1) && n.push("房间配置不完整，请重新加载"), i.stake_tiers?.filter((e) => !e.retired).forEach((e) => {
			!t && !e.stake_tier_id && n.push("房间标识无效");
		}), [
			i.target_payout_rate,
			i.minimum_odds,
			i.maximum_odds
		].some((e) => e?.agent_editable !== !1) && n.push("返奖率和赔率不能由代理调整"), Xe(i.bet_open_seconds, a, "下注开放时间", n), Ze(i.target_payout_rate, a, "目标返奖率", n), typeof i.target_payout_rate?.default_value == "string" && Ne.test(i.target_payout_rate.default_value) && Qe(i.target_payout_rate.default_value, "1") >= 0 && n.push(`${a}的目标返奖率必须小于 100%`), Ze(i.minimum_odds, a, "最低赔率", n), Ze(i.maximum_odds, a, "最高赔率", n), i.stake_tiers?.length || n.push(`${a}的房间配置不完整`), i.stake_tiers?.forEach((e, t) => {
			let r = `${a}历史设置 ${t + 1}`;
			Ze(e.minimum_stake, r, "最低下注额", n), Ze(e.maximum_stake, r, "最高下注额", n);
		})) : (Ze(i.fixed_odds, a, "固定赔率", n), typeof i.fixed_odds?.default_value == "string" && Ne.test(i.fixed_odds.default_value) && Qe(i.fixed_odds.default_value, "2") >= 0 && n.push(`${a}的固定赔率必须小于 2`));
	}), [...new Set(n)];
}
function qe(e, t, n) {
	if (e.length <= 3) return e.join("；");
	let r = (e) => t === "UP_DOWN" ? String(Number(e) - 30) : e, i = `${n} 秒周期`, a = e.filter((e) => e.startsWith(i)), o = [...new Set(e.flatMap((e) => {
		let t = /^(\d+) 秒周期/.exec(e);
		return t && t[1] !== n ? [t[1]] : [];
	}))], s = [...e.filter((e) => !/^\d+ 秒周期/.test(e)).slice(0, 1), ...a.slice(0, 2)];
	return a.length > 2 && s.push(`${r(n)} 秒周期还有 ${a.length - 2} 项需检查`), o.length && s.push(`请补全 ${o.map(r).join("、")} 秒周期参数`), s.join("；").slice(0, 180);
}
function Je(e) {
	if (!e.is_new) return e;
	let t = structuredClone(e);
	for (let e of t.rules) {
		for (let t of [e.target_payout_rate, e.maximum_odds]) t && (t.minimum_value = t.maximum_value = t.default_value);
		e.fixed_odds && (e.fixed_odds.minimum_value = "1.000000000000000001", e.fixed_odds.maximum_value = e.fixed_odds.default_value);
		for (let t of e.stake_tiers ?? []) t.minimum_stake = structuredClone(e.minimum_stake), t.maximum_stake = structuredClone(e.maximum_stake);
	}
	return t;
}
function Ye(e, t, n) {
	ke(e) || n.push(`${t}必须是非负整数`);
}
function Xe(e, t, n, r) {
	if (!e) {
		r.push(`${t}缺少${n}`);
		return;
	}
	if ([
		e.minimum_value,
		e.default_value,
		e.maximum_value
	].some((e) => typeof e != "string" || !Fe.test(e))) {
		r.push(`${t}的${n}必须是非负整数`);
		return;
	}
	(Qe(e.minimum_value, e.default_value) > 0 || Qe(e.default_value, e.maximum_value) > 0) && r.push(`${t}的${n}默认值必须处于上下限之间`);
}
function Ze(e, t, n, r) {
	if (!e) {
		r.push(`${t}缺少${n}`);
		return;
	}
	if ([
		e.minimum_value,
		e.default_value,
		e.maximum_value
	].some((e) => typeof e != "string" || !Ne.test(e))) {
		r.push(`${t}的${n}必须是非负十进制字符串`);
		return;
	}
	(Qe(e.minimum_value, e.default_value) > 0 || Qe(e.default_value, e.maximum_value) > 0) && r.push(`${t}的${n}默认值必须处于上下限之间`);
}
function Qe(e, t) {
	let [n, r = ""] = e.split("."), [i, a = ""] = t.split("."), o = n.replace(/^0+(?=\d)/, ""), s = i.replace(/^0+(?=\d)/, "");
	if (o.length !== s.length) return o.length > s.length ? 1 : -1;
	if (o !== s) return o > s ? 1 : -1;
	let c = Math.max(r.length, a.length), l = r.padEnd(c, "0"), u = a.padEnd(c, "0");
	return l === u ? 0 : l > u ? 1 : -1;
}
function $e(e, t) {
	if (!Ne.test(e)) return e;
	let [n, r = ""] = e.split("."), i = n + r, a = n.length + t;
	return (a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a)).replace(/^0+(?=\d)/, "");
}
var et = (e) => $e(e, 2), tt = (e) => $e(e, -2);
function nt(e, t, n) {
	e[t].default_value = n;
	for (let t of ["minimum_stake", "maximum_stake"]) e[t].minimum_value = e.minimum_stake.default_value, e[t].maximum_value = e.maximum_stake.default_value;
}
var rt = (e) => e.symbol_enabled === void 0 && !e.rules.some((e) => e.enabled_by_default), it = (e) => e.symbol_enabled ?? e.rules.some((e) => e.enabled), at = (e) => e.rules.filter((t) => rt(e) || t.enabled_by_default).map((e) => e.duration_seconds);
//#endregion
//#region src/prediction-config/platform/views/grid/config/directory.ts
function ot(e, t) {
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
	return st([...n.values()], t);
}
function st(e, t, n = (e) => !!e.enabled) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = e.trim().toUpperCase();
		r.has(t) || r.set(t, r.size);
	}
	return [...e].sort((e, t) => Number(n(t)) - Number(n(e)) || (r.get(e.symbol) ?? 2 ** 53 - 1) - (r.get(t.symbol) ?? 2 ** 53 - 1) || e.symbol.localeCompare(t.symbol));
}
//#endregion
//#region src/prediction-config/platform/views/prediction/query.ts
var ct = (e, t) => e.includes("*") || e.includes(t), lt = {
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
lt.result, lt.sort_direction;
//#endregion
//#region src/prediction-config/submission-outcome.ts
function ut(e, t) {
	if (!e || typeof e != "object") return;
	let n = e, r = [n.control?.submission_outcome, n.detail?.control?.submission_outcome];
	if (r.includes("UNVERIFIED") || n.client_request_id !== void 0 && n.client_request_id !== t) return "unverified";
	if (r.includes("REJECTED")) return n.client_request_id === t ? "rejected" : "unverified";
}
//#endregion
//#region src/prediction-config/platform/views/grid/config/journal.ts
var dt = /^[1-9]\d*$/;
function ft(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function pt(e, t) {
	if (!e) throw Error(t);
}
function mt(e, t) {
	pt(Object.keys(e).length === t.length && t.every((t) => Object.hasOwn(e, t)), "PENDING_CORRUPT");
}
function ht(e, t, n) {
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
		pt(i.length <= 32768, "PENDING_CORRUPT");
		let a;
		try {
			a = JSON.parse(i);
		} catch {
			throw Error("PENDING_CORRUPT");
		}
		return pt(ft(a), "PENDING_CORRUPT"), mt(a, [
			"schema",
			"operator_id",
			"command"
		]), pt(a.schema === 1 && typeof a.operator_id == "string" && dt.test(a.operator_id), "PENDING_CORRUPT"), t(a.command), r(a);
	}
	function o(n, r, o) {
		pt(dt.test(r), "IDENTITY_UNCONFIRMED"), pt(a(n) === null, "PENDING_EXISTS"), t(o);
		let s = {
			schema: 1,
			operator_id: r,
			command: JSON.parse(JSON.stringify(o))
		};
		n.setItem(e, JSON.stringify(s));
		let c = a(n);
		return pt(i(c, s), "PERSISTENCE_UNAVAILABLE"), c;
	}
	function s(e, n) {
		return pt(dt.test(e), "IDENTITY_UNCONFIRMED"), t(n), r({
			operator_id: e,
			command: structuredClone(n)
		});
	}
	function c(e, n, r, i) {
		return t(n.command), t(i), pt(n.operator_id === r && JSON.stringify(n.command) === JSON.stringify(i), "STALE_CONFIRMATION"), o(e, n.operator_id, n.command);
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
		pt(i(a(t), r), "PENDING_CHANGED");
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
			if ((ft(n) ? n.operation_status : void 0) === "FAILED" && (o === "save" || o === "recover" && ft(n) && n.error_code === "VERSION_CONFLICT")) {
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
var gt = [
	"parameters_available",
	"parameter_source",
	"stored_parameters",
	"global_parameters_source",
	"default_parameter_source",
	"default_global_parameters_source",
	"default_min_multiplier",
	"default_max_multiplier"
], _t = [
	"target_rtp",
	"min_multiplier",
	"max_multiplier",
	"min_order_amount",
	"max_order_amount"
], vt = (e) => !!e && typeof e == "object" && !Array.isArray(e), yt = (e) => {
	if (!e) throw Error("INVALID_GRID_CONFIGURATION");
}, bt = (e) => typeof e == "string" && /^[1-9][0-9]*$/.test(e) && (e.length < 19 || e.length === 19 && e <= "9223372036854775807");
function xt(e) {
	if (e === null) return null;
	yt(vt(e) && Object.keys(e).length === 3 && e.kind === "GLOBAL" && bt(e.version) && typeof e.effective_from_ms == "string" && /^[0-9]+$/.test(e.effective_from_ms));
	let t = e;
	return {
		kind: "GLOBAL",
		version: t.version,
		effective_from_ms: t.effective_from_ms
	};
}
function St(e, t) {
	if (!gt.some((t) => t in e)) return;
	if (yt(gt.every((t) => t in e)), e.parameters_available === !1) throw Error("CONFIG_PARAMETERS_UNAVAILABLE");
	yt(e.parameters_available === !0 && [
		"GLOBAL",
		"SITE",
		"MERCHANT"
	].includes(String(e.parameter_source)) && ["GLOBAL", "SITE"].includes(String(e.default_parameter_source))), yt(vt(e.stored_parameters) && Object.keys(e.stored_parameters).length === 5 && _t.every((t) => t in e.stored_parameters));
	let n = e.stored_parameters, r = Object.fromEntries(_t.map((e) => [e, n[e] === null ? null : t(n[e])]));
	yt(Object.values(r).every((t) => e.parameter_source === "GLOBAL" ? t === null : t !== null));
	let i = xt(e.global_parameters_source), a = xt(e.default_global_parameters_source);
	return yt(e.parameter_source === "GLOBAL" == (i !== null) && e.default_parameter_source === "GLOBAL" == (a !== null)), yt(!i || !a || i.version === a.version), {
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
function Ct(e) {
	return e.global_parameters_source?.version ?? e.default_global_parameters_source?.version;
}
//#endregion
//#region src/prediction-config/platform/views/grid/config/model.ts
function wt(e, t = !0) {
	let n = structuredClone(e);
	return t && n.layout?.editable && n.layout.price_decimals == null && (n.layout.price_decimals = 3), n;
}
var Tt = "grid.config.pending.v1", Et = /^(0|[1-9]\d*)(?:\.(\d+))?$/, Dt = /^[1-9]\d*$/, Ot = /^[A-Z0-9]{2,32}$/, kt = [
	"site_id",
	"symbol",
	"based_on_layout_version",
	"based_on_site_version",
	"client_request_id",
	"reason",
	"changes"
], At = [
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
], jt = [
	"based_on_config_id",
	"based_on_default_version",
	"based_on_default_resolution_epoch"
], Mt = [
	"price_band_width",
	"column_duration_seconds",
	"price_decimals"
], Nt = [
	"enabled",
	"target_rtp",
	"min_multiplier",
	"max_multiplier",
	"min_order_amount",
	"max_order_amount"
];
function Pt(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function q(e, t = "INVALID_GRID_CONFIGURATION") {
	if (!e) throw Error(t);
}
function Ft(e, t) {
	q(Object.keys(e).length === t.length && Object.keys(e).every((e) => t.includes(e)), "PENDING_CORRUPT");
}
function It(e, t) {
	q(typeof e == "string" && e.length <= 128 && Et.test(e), "INVALID_DECIMAL");
	let [n, r = ""] = e.split("."), i = n.replace(/^0+(?=\d)/, ""), a = r.replace(/0+$/, "");
	return q(t === void 0 || a.length <= t, "INVALID_DECIMAL"), a ? i + "." + a : i;
}
function Lt(e) {
	let [t, n = ""] = It(e).split(".");
	return {
		whole: t,
		fraction: n
	};
}
function Rt(e, t) {
	let n = Lt(e), r = Lt(t);
	if (n.whole.length !== r.whole.length) return n.whole.length > r.whole.length ? 1 : -1;
	if (n.whole !== r.whole) return n.whole > r.whole ? 1 : -1;
	let i = Math.max(n.fraction.length, r.fraction.length), a = n.fraction.padEnd(i, "0"), o = r.fraction.padEnd(i, "0");
	return a === o ? 0 : a > o ? 1 : -1;
}
function zt(e, t) {
	let { whole: n, fraction: r } = Lt(e), i = n + r, a = n.length + t, o;
	o = a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a);
	let [s, c = ""] = o.split("."), l = s.replace(/^0+(?=\d)/, "") || "0", u = c.replace(/0+$/, "");
	return u ? l + "." + u : l;
}
function Bt(e) {
	let t = It(e);
	return q(Rt(t, "0") > 0 && Rt(t, "1") <= 0, "INVALID_RTP"), zt(t, 2);
}
function Vt(e) {
	let t = It(e);
	return q(Rt(t, "0") > 0 && Rt(t, "100") < 0, "INVALID_RTP"), zt(t, -2);
}
function Ht(e = globalThis.crypto) {
	q(e && typeof e.getRandomValues == "function", "SECURE_RANDOM_UNAVAILABLE");
	let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	q(t instanceof Uint8Array && t.length === 16, "SECURE_RANDOM_UNAVAILABLE"), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function Ut(e) {
	return q(typeof e == "string" && Dt.test(e) && Rt(e, "25") <= 0, "INVALID_LAYOUT_DURATION"), e;
}
function Wt(e) {
	let t = Ut(e);
	return q(Rt(t, "10") <= 0, "INVALID_LAYOUT_DURATION"), t;
}
function Gt(e, t) {
	let n = It(e, t);
	return q(Rt(n, "0") > 0, "INVALID_LAYOUT_WIDTH"), n;
}
function Kt(e) {
	if (typeof e != "string") return !1;
	let t = /^(?:0|[1-9]\d*)\.(\d+)$/.exec(e)?.[1];
	return t !== void 0 && t.length > 8;
}
function qt(e) {
	return q(e === null || typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 18, "INVALID_LAYOUT_PRECISION"), e;
}
function Jt(e) {
	return q(typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 8, "INVALID_LAYOUT_PRECISION"), e;
}
function Yt(e, t) {
	t != null && q((It(e).split(".")[1] ?? "").length <= t, "INVALID_LAYOUT_PRECISION");
}
function Xt(e, t) {
	q(5 + (Number(e) + 1) * Number(t) <= 120, "INVALID_LAYOUT_HORIZON");
}
function Zt(e) {
	return q(Pt(e), "INVALID_GRID_LAYOUT"), Ft(e, [
		"row_count",
		"column_count",
		"column_duration_seconds",
		"price_band_width",
		"effective_from_ms",
		"editable",
		"affected_site_ids",
		..."price_decimals" in e ? ["price_decimals"] : []
	]), q([
		e.row_count,
		e.column_count,
		e.column_duration_seconds
	].every((e) => typeof e == "string" && e.length <= 128 && Dt.test(e)), "INVALID_GRID_LAYOUT"), q(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_LAYOUT"), q(typeof e.editable == "boolean", "INVALID_GRID_LAYOUT"), q(Array.isArray(e.affected_site_ids) && e.affected_site_ids.every((e) => typeof e == "string" && e.length > 0 && e.length <= 64 && e.trim() === e), "INVALID_GRID_LAYOUT"), q(new Set(e.affected_site_ids).size === e.affected_site_ids.length && (!e.editable || e.affected_site_ids.length > 0), "INVALID_GRID_LAYOUT"), {
		row_count: e.row_count,
		column_count: e.column_count,
		column_duration_seconds: e.column_duration_seconds,
		price_band_width: Gt(e.price_band_width),
		..."price_decimals" in e ? { price_decimals: qt(e.price_decimals) } : {},
		effective_from_ms: e.effective_from_ms,
		editable: e.editable,
		affected_site_ids: [...e.affected_site_ids]
	};
}
function Qt(e, t, n = !1) {
	return !!(n && e.layout?.editable && t.layout && Mt.some((n) => e.layout[n] !== t.layout[n]));
}
function $t(e) {
	q(Pt(e), "INVALID_GRID_CONFIGURATION"), Ft(e, [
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
		..."config_id" in e ? At : [],
		...gt.filter((t) => t in e),
		..."availability_version" in e ? ["availability_version"] : []
	]), q(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "INVALID_GRID_CONFIGURATION"), q(typeof e.symbol == "string" && Ot.test(e.symbol), "INVALID_GRID_CONFIGURATION"), q([e.layout_version, e.site_version].every((e) => typeof e == "string" && Dt.test(e)), "INVALID_GRID_CONFIGURATION"), q(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_CONFIGURATION"), q(typeof e.enabled == "boolean", "INVALID_GRID_CONFIGURATION");
	let t = {
		site_id: e.site_id,
		symbol: e.symbol,
		layout_version: e.layout_version,
		site_version: e.site_version,
		effective_from_ms: e.effective_from_ms,
		enabled: e.enabled,
		target_rtp: It(e.target_rtp),
		min_multiplier: It(e.min_multiplier, 2),
		max_multiplier: It(e.max_multiplier, 2),
		min_order_amount: It(e.min_order_amount, 8),
		max_order_amount: It(e.max_order_amount, 8)
	};
	if (q(Rt(t.target_rtp, "0") > 0 && Rt(t.target_rtp, "1") <= 0, "INVALID_GRID_CONFIGURATION"), q(Rt(t.min_multiplier, "1") >= 0 && Rt(t.max_multiplier, t.min_multiplier) >= 0, "INVALID_GRID_CONFIGURATION"), q(Rt(t.min_order_amount, "0") > 0 && Rt(t.max_order_amount, t.min_order_amount) >= 0, "INVALID_GRID_CONFIGURATION"), "config_id" in e) {
		for (let n of [
			"config_id",
			"default_config_id",
			"default_version",
			"default_resolution_epoch"
		]) q(typeof e[n] == "string" && Dt.test(e[n]) && Rt(e[n], "9223372036854775807") <= 0), t[n] = e[n];
		q(typeof e.requested_agent_id == "string" && /^(0|[1-9][0-9]*)$/.test(e.requested_agent_id) && Rt(e.requested_agent_id, "9223372036854775807") <= 0), q(e.agent_id === null || e.agent_id === e.requested_agent_id && e.agent_id !== "0"), t.requested_agent_id = e.requested_agent_id, t.agent_id = e.agent_id;
		for (let n of [
			"inherited",
			"default_enabled",
			"effective_enabled"
		]) q(typeof e[n] == "boolean"), t[n] = e[n];
		for (let n of [
			"default_target_rtp",
			"default_min_order_amount",
			"default_max_order_amount"
		]) t[n] = It(e[n]);
	}
	return "availability_version" in e && (q(typeof e.availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.availability_version) && Rt(e.availability_version, "9223372036854775807") <= 0), t.availability_version = e.availability_version), Object.assign(t, St(e, It)), "layout" in e && (t.layout = Zt(e.layout)), t;
}
function en(e, t, n) {
	let r = $t(e);
	return q(r.site_id === t && r.symbol === n, "INVALID_GRID_TARGET"), r;
}
function tn(e, t, n, r, i, a = !1) {
	if (Pt(e) && e.site_version === "0") return nn(e, t, n, r, i, a);
	let o = Pt(e) && Pt(e.layout) ? e.layout.price_band_width : void 0, s = Pt(t) && Pt(t.layout) ? t.layout.price_band_width : void 0;
	q(o === s || !Kt(s), "INVALID_LAYOUT_PRECISION");
	let c = $t(e), l = $t(t);
	q(c.site_id === l.site_id && c.symbol === l.symbol, "INVALID_GRID_TARGET"), q(typeof n == "string" && n.length <= 500 && n.trim().length > 0 && !n.includes("\0"), "INVALID_REASON"), q(typeof r == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(r), "INVALID_REQUEST_ID"), q(c.config_id && c.default_version && c.default_resolution_epoch, "CONFIG_IDENTITY_REQUIRED"), q(At.every((e) => c[e] === l[e]), "INVALID_GRID_TARGET"), q(JSON.stringify(St(c, It)) === JSON.stringify(St(l, It)), "INVALID_GRID_TARGET");
	let u = {};
	for (let e of Nt) c[e] !== l[e] && (u[e] = l[e]);
	for (let e of Mt) c.layout?.[e] !== l.layout?.[e] && (q(a && c.layout?.editable && l.layout, "FIELD_FORBIDDEN"), u[e] = l.layout[e]);
	if (c.requested_agent_id !== "0" && !(u.enabled === !1 && Object.keys(u).length === 1) && (q(!l.enabled || c.default_enabled, "PLATFORM_LIMIT"), q(Rt(l.target_rtp, c.default_target_rtp) <= 0 && Rt(l.min_order_amount, c.default_min_order_amount) >= 0 && Rt(l.max_order_amount, c.default_max_order_amount) <= 0, "PLATFORM_LIMIT")), Mt.some((e) => e in u)) {
		let e = c.layout;
		"price_decimals" in u && Jt(u.price_decimals), Yt(l.layout.price_band_width, l.layout.price_decimals), Gt(u.price_band_width ?? e.price_band_width, 18), "column_duration_seconds" in u && Wt(u.column_duration_seconds);
		let t = Ut(u.column_duration_seconds ?? e.column_duration_seconds);
		q(Rt(e.row_count, "10000") <= 0 && Rt(e.column_count, "10000") <= 0 && Number(e.row_count) * Number(e.column_count) <= 1e4, "INVALID_GRID_LAYOUT"), Xt(e.column_count, t);
	}
	if (!i && ("min_multiplier" in u || "max_multiplier" in u)) throw Error("FIELD_FORBIDDEN");
	return q(Object.keys(u).length > 0, "EMPTY_CHANGES"), {
		site_id: c.site_id,
		symbol: c.symbol,
		based_on_layout_version: c.layout_version,
		based_on_site_version: c.site_version,
		based_on_config_id: c.config_id,
		...c.requested_agent_id === "0" && u.enabled === !0 && c.availability_version !== void 0 ? { based_on_availability_version: c.availability_version } : {},
		...Ct(c) ? { based_on_global_version: Ct(c) } : {},
		based_on_default_version: c.default_version,
		based_on_default_resolution_epoch: c.default_resolution_epoch,
		client_request_id: r,
		reason: n,
		changes: u
	};
}
function nn(e, t, n, r, i, a) {
	q(i && a && Pt(t) && e.site_id === t.site_id && e.symbol === t.symbol, "INVALID_GRID_TARGET"), q(e.layout_version === t.layout_version && t.site_version === "0", "INVALID_GRID_TARGET"), e.layout_version === "0" && Pt(t.layout) && q(!Kt(t.layout.price_band_width), "INVALID_LAYOUT_PRECISION");
	let o = $t({
		...t,
		enabled: !1,
		site_version: "1",
		layout_version: e.layout_version === "0" ? "1" : e.layout_version
	}), s = { enabled: !1 };
	for (let e of Nt) e !== "enabled" && (s[e] = o[e]);
	let c = [
		"row_count",
		"column_count",
		...Mt
	];
	if (e.layout_version === "0") {
		q(o.layout, "INVALID_GRID_LAYOUT"), Wt(o.layout.column_duration_seconds);
		for (let e of c) e === "price_decimals" && o.layout.price_decimals == null || (s[e] = o.layout[e]);
		Yt(o.layout.price_band_width, o.layout.price_decimals);
	} else {
		let t = e.layout;
		q(Pt(t) && o.layout && c.every((e) => t[e] === o.layout[e]), "FIELD_FORBIDDEN");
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
	return rn(l), l;
}
function rn(e) {
	if (q(Pt(e), "PENDING_CORRUPT"), Ft(e, [
		...kt,
		..."based_on_config_id" in e ? jt : [],
		..."based_on_global_version" in e ? ["based_on_global_version"] : [],
		..."based_on_availability_version" in e ? ["based_on_availability_version"] : []
	]), "based_on_availability_version" in e && q(typeof e.based_on_availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_availability_version) && Rt(e.based_on_availability_version, "9223372036854775807") <= 0 && Pt(e.changes) && e.changes.enabled === !0, "PENDING_CORRUPT"), "based_on_global_version" in e && q(typeof e.based_on_global_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_global_version) && Rt(e.based_on_global_version, "9223372036854775807") <= 0, "PENDING_CORRUPT"), "based_on_config_id" in e) for (let t of jt) q(typeof e[t] == "string" && Dt.test(e[t]) && Rt(e[t], "9223372036854775807") <= 0, "PENDING_CORRUPT");
	q(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "PENDING_CORRUPT"), q(typeof e.symbol == "string" && Ot.test(e.symbol), "PENDING_CORRUPT");
	let t = e.based_on_site_version === "0";
	q(typeof e.based_on_layout_version == "string" && (Dt.test(e.based_on_layout_version) || t && e.based_on_layout_version === "0"), "PENDING_CORRUPT"), q(typeof e.based_on_site_version == "string" && (t || Dt.test(e.based_on_site_version)), "PENDING_CORRUPT"), q(typeof e.client_request_id == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(e.client_request_id), "PENDING_CORRUPT"), q(typeof e.reason == "string" && e.reason.length <= 500 && e.reason.trim().length > 0 && !e.reason.includes("\0"), "PENDING_CORRUPT");
	let n = [
		...Nt,
		...Mt,
		...t ? ["row_count", "column_count"] : []
	];
	q(Pt(e.changes) && Object.keys(e.changes).length > 0 && Object.keys(e.changes).every((e) => n.includes(e)), "PENDING_CORRUPT");
	for (let [t, n] of Object.entries(e.changes)) t === "enabled" ? q(typeof n == "boolean", "PENDING_CORRUPT") : t === "row_count" || t === "column_count" ? q(typeof n == "string" && /^[1-9]\d{0,4}$/.test(n), "INVALID_GRID_LAYOUT") : t === "price_decimals" ? Jt(n) : t === "price_band_width" ? Gt(n, 18) : t === "column_duration_seconds" ? Ut(n) : It(n, t.includes("order_amount") ? 8 : t.includes("multiplier") ? 2 : void 0);
	if (t) {
		q(!("based_on_config_id" in e) && e.changes.enabled === !1, "PENDING_CORRUPT");
		let t = e.based_on_layout_version === "0";
		if (Ft(e.changes, [...Nt, ...t ? [
			"row_count",
			"column_count",
			...Mt.filter((t) => t !== "price_decimals" || Object.prototype.hasOwnProperty.call(e.changes, t))
		] : []]), $t({
			...Object.fromEntries(Nt.map((t) => [t, e.changes[t]])),
			site_id: e.site_id,
			symbol: e.symbol,
			site_version: "1",
			layout_version: "1",
			effective_from_ms: "0"
		}), q(Rt(e.based_on_layout_version, "9223372036854775807") <= 0, "PENDING_CORRUPT"), t) {
			let t = e.changes;
			q(Number(t.row_count) * Number(t.column_count) <= 1e4, "INVALID_GRID_LAYOUT"), Gt(t.price_band_width, 8), Xt(t.column_count, t.column_duration_seconds);
		}
	}
}
function an(e, t) {
	return Pt(e) ? e.operation_status === "SUCCEEDED" && typeof e.operation_id == "string" && Dt.test(e.operation_id) && e.site_id === t.command.site_id && e.symbol === t.command.symbol && typeof e.layout_version == "string" && Dt.test(e.layout_version) && typeof e.site_version == "string" && Dt.test(e.site_version) && typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms) && typeof e.changed == "boolean" && [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state)) : !1;
}
function on(e) {
	return Pt(e) && e.error_code === "RECEIPT_UNCONFIRMED" && e.operation_status === "UNKNOWN";
}
var { readPending: sn, persistPending: cn, captureSaveReview: ln, persistReviewedCommand: un, pendingForActor: dn, attemptPending: fn } = ht(Tt, rn, an), pn = class {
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
}, mn = [
	"game_type",
	"symbol",
	"based_on_template_version"
], hn = {
	"config.save": [...mn, "platform_template"],
	"config.availability": [
		...mn,
		"action",
		"enabled"
	]
};
function gn(e, t) {
	let n = t;
	return e === "routing.prepare" || e === "routing.cancel" ? n?.change?.receipt : e === "routing.commit" ? n?.binding?.receipt : n?.receipt;
}
var _n = class {
	busy = !1;
	key;
	storage;
	action;
	constructor(e, t, n, r) {
		if (!t || !hn[n] || !r) throw Error("无法确认当前操作上下文");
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
			...hn[this.action],
			"reason",
			"client_request_id",
			...this.action === "config.save" && e.action === "save_parameters" ? ["action"] : []
		];
		if (Object.keys(e).some((e) => !t.includes(e)) || typeof e.reason != "string" || !e.reason.trim() || e.reason.length > 500 || typeof e.client_request_id != "string" || !e.client_request_id || e.client_request_id.length > 128) throw Error("操作记录字段无效");
		if (hn[this.action].some((t) => !Object.hasOwn(e, t))) throw Error("操作记录缺少必要字段");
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
			if (Ke(r, t.enabled !== !0 && r.rules.every((e) => e.market_id === void 0 && (e.stake_tiers ?? []).every((e) => e.stake_tier_id === void 0))).length) throw Error("配置操作记录无效");
		}
	}
	begin(e, t = Ht()) {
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
			let n = await e(structuredClone(t.body)), i = gn(this.action, n);
			if (typeof i?.operation_id != "string" || !i.operation_id || i.client_request_id !== t.body.client_request_id || i.result !== "OPERATION_RESULT_SUCCEEDED") throw Error("未收到可核验的成功回执");
			return this.ownsStoredIntent(t) && this.storage.removeItem(this.key), n;
		} catch (e) {
			let r = e, i = this.read();
			if (!i || JSON.stringify(i.body) !== JSON.stringify(t.body)) throw e;
			let a = ut(e, t.body.client_request_id), o = i.attemptGeneration === t.attemptGeneration, s = !n && a !== "unverified", c = this.action === "config.save" && r?.error_code === "ERROR_CODE_MARK_PRICE_UNAVAILABLE", l = s && (c || [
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
}, vn = ["data-action"], yn = { key: 0 }, bn = /*#__PURE__*/ n(/* @__PURE__ */ h({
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
		let r = e, i = n, o = we(), d = s(() => ct(o.perms, r.permission)), f = x(""), h = x(""), g = x(""), _ = x(!1), v = x(null), ee = x(""), te = s(() => !!((v.value || r.newAllowed) && (h.value && !r.hideError || v.value && !r.hidePendingDetails || !v.value && !r.automaticReason || d.value && !r.hideButton || g.value && !r.hideSuccess))), y, re = 0;
		ce(_, (e) => i("busy", e), { flush: "sync" });
		function ie() {
			try {
				v.value = y?.read() ?? null, i("pending", !!v.value);
			} catch (e) {
				ee.value = Me(e), h.value = ee.value;
			}
		}
		ce(() => [
			r.action,
			r.target,
			String(o.userInfo.id || "")
		], () => {
			if (re++, _.value = !1, f.value = "", h.value = "", g.value = "", ee.value = "", v.value = null, i("pending", !1), y = void 0, r.target) try {
				y = new _n(sessionStorage, String(o.userInfo.id || ""), r.action, r.target), ie();
			} catch (e) {
				ee.value = Me(e), h.value = ee.value;
			}
		}, {
			immediate: !0,
			flush: "sync"
		});
		async function ae() {
			if (_.value || r.blocked || !d.value || !y || ee.value) return;
			let e = y, t = re, n = String(o.userInfo.id || ""), a = r.action, s = r.target, c = r.send, l = () => t === re && y === e && n === String(o.userInfo.id || "") && a === r.action && s === r.target;
			h.value = "", g.value = "";
			try {
				if (!v.value) {
					if (r.disabled || !r.newAllowed) return;
					let t = r.automaticReason?.trim() || f.value.trim();
					if (!t) throw Error("请填写操作原因");
					e.begin({
						...r.payload(),
						reason: t
					}), ie();
				}
				_.value = !0;
				let t = await e.attempt(c);
				if (!l()) return;
				g.value = "操作已确认成功", f.value = "", i("success", t);
			} catch (e) {
				l() && (h.value = Me(e));
			} finally {
				l() && (_.value = !1, ie());
			}
		}
		ne(() => {
			re++, i("busy", !1);
		});
		function S() {
			_.value || v.value || (g.value = "", ee.value || (h.value = ""));
		}
		return t({
			submit: ae,
			success: g,
			error: h,
			clearFeedback: S
		}), (t, n) => te.value ? (b(), u("section", {
			key: 0,
			class: "prediction-write",
			"data-action": e.action
		}, [
			h.value && !e.hideError ? (b(), c(E(a), {
				key: 0,
				title: h.value,
				type: "error"
			}, null, 8, ["title"])) : l("", !0),
			v.value && !e.hidePendingDetails ? (b(), c(E(a), {
				key: 1,
				title: "上次操作结果尚未确定。核验将使用原操作内容，不会重复创建新的操作。",
				type: "warning"
			}, {
				default: D(() => [p(" 操作号：" + w(v.value.body.client_request_id), 1), e.automaticReason ? l("", !0) : (b(), u("span", yn, " · 原因：" + w(v.value.body.reason), 1))]),
				_: 1
			})) : !v.value && !e.automaticReason ? (b(), c(E(F), {
				key: 2,
				label: "操作原因",
				required: ""
			}, {
				default: D(() => [m(E(de), {
					modelValue: f.value,
					"onUpdate:modelValue": n[0] ||= (e) => f.value = e,
					type: "textarea",
					rows: 2,
					maxlength: "500",
					"show-word-limit": "",
					placeholder: "请说明本次调整原因",
					disabled: _.value || e.disabled
				}, null, 8, ["modelValue", "disabled"])]),
				_: 1
			})) : l("", !0),
			d.value && !e.hideButton ? (b(), c(E(j), {
				key: 3,
				type: "primary",
				loading: _.value,
				disabled: _.value || e.blocked || !v.value && e.disabled || !!ee.value,
				onClick: ae
			}, {
				default: D(() => [p(w(v.value ? "核验原操作" : e.label), 1)]),
				_: 1
			}, 8, ["loading", "disabled"])) : l("", !0),
			g.value && !e.hideSuccess ? (b(), c(E(a), {
				key: 4,
				type: "success",
				title: g.value,
				closable: "",
				onClose: n[1] ||= (e) => g.value = ""
			}, null, 8, ["title"])) : l("", !0)
		], 8, vn)) : l("", !0);
	}
}), [["__scopeId", "data-v-ef391abf"]]), xn = (e = !1) => ({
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
		rules: (e === "UP_DOWN" ? Ie : Le).map((t) => ({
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
var wn = ["inert", "aria-hidden"], Tn = /*#__PURE__*/ n(/* @__PURE__ */ h({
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
		let t = e, n = x(!1), r;
		function a() {
			r !== void 0 && clearTimeout(r), r = void 0;
		}
		return ce(() => t.loading, (e) => {
			a(), n.value = !1, e && (r = setTimeout(() => {
				r = void 0, n.value = t.loading;
			}, 150));
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(a), (t, r) => (b(), c(C(e.as), {
			class: te(["prediction-loading-region", { "is-loading": e.loading }]),
			style: y({ "--prediction-loading-min-height": e.minHeight }),
			"aria-busy": e.loading
		}, {
			default: D(() => [d("div", {
				class: te(["prediction-loading-region__content", { "is-hidden": e.hideContent }]),
				inert: e.loading || void 0,
				"aria-hidden": e.hideContent || void 0
			}, [S(t.$slots, "default", {}, void 0, !0)], 10, wn), m(E(i), { visible: n.value }, null, 8, ["visible"])]),
			_: 3
		}, 8, [
			"class",
			"style",
			"aria-busy"
		]));
	}
}), [["__scopeId", "data-v-158e2d67"]]), En = { class: "prediction-help-copy" }, Dn = ["aria-label", "aria-expanded"], On = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "ParameterHelp",
	props: {
		label: {},
		content: {},
		helpLabel: {}
	},
	setup(e) {
		let t = e, n = x(!1), r = {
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
		}, i = s(() => t.content ?? r[t.label] ?? "");
		return (t, r) => i.value ? (b(), c(E(L), {
			key: 0,
			visible: n.value,
			"onUpdate:visible": r[2] ||= (e) => n.value = e,
			trigger: "click",
			placement: "top",
			width: 300,
			title: e.label
		}, {
			reference: D(() => [d("button", {
				type: "button",
				class: "prediction-help-button",
				"aria-label": e.helpLabel ?? `${e.label}说明`,
				"aria-expanded": n.value,
				onClick: r[0] ||= k(() => {}, ["stop"]),
				onKeydown: r[1] ||= O(k((e) => n.value = !1, ["prevent"]), ["esc"])
			}, [m(E(I), null, {
				default: D(() => [m(E(B))]),
				_: 1
			})], 40, Dn)]),
			default: D(() => [d("p", En, w(i.value), 1)]),
			_: 1
		}, 8, ["visible", "title"])) : l("", !0);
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
var Mn = { class: "decimal-step-controls" }, Nn = ["aria-label", "disabled"], Pn = ["aria-label", "disabled"], Fn = /*#__PURE__*/ n(/* @__PURE__ */ h({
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
	setup(e, { emit: n }) {
		let r = e, { messages: i } = t(), a = de, o = n, l = z(), u = x(r.percentage ? jn(r.modelValue, 2) : r.modelValue);
		ce(() => [r.modelValue, r.percentage], () => {
			r.percentage && jn(u.value, -2) === r.modelValue || (u.value = r.percentage ? jn(r.modelValue, 2) : r.modelValue);
		});
		let m = (e) => An(u.value, r.step, e, r.min, r.max), h = s(() => m(1)), g = s(() => m(-1));
		function _(e) {
			if (l.value) return;
			u.value = e;
			let t = r.percentage ? jn(e, -2) : e;
			o("update:modelValue", t), o("input", t);
		}
		function ee(e) {
			if (l.value) return;
			let t = m(e);
			t !== null && t !== u.value && _(t);
		}
		return (t, n) => (b(), c(C(e.inputComponent || E(a)), v({ class: "prediction-decimal-input" }, t.$attrs, {
			modelValue: u.value,
			disabled: E(l),
			inputmode: t.$attrs.inputmode || "decimal",
			"onUpdate:modelValue": _,
			onKeydown: [n[4] ||= O(k((e) => ee(1), ["prevent"]), ["up"]), n[5] ||= O(k((e) => ee(-1), ["prevent"]), ["down"])]
		}), f({
			suffix: D(() => [d("span", Mn, [d("button", {
				type: "button",
				tabindex: "-1",
				"aria-label": E(i).input.increase,
				disabled: E(l) || h.value === null || h.value === u.value,
				onMousedown: n[0] ||= k(() => {}, ["prevent"]),
				onClick: n[1] ||= (e) => ee(1)
			}, [...n[6] ||= [d("svg", {
				viewBox: "0 0 12 12",
				"aria-hidden": "true"
			}, [d("path", { d: "m3 7 3-3 3 3" })], -1)]], 40, Nn), d("button", {
				type: "button",
				tabindex: "-1",
				"aria-label": E(i).input.decrease,
				disabled: E(l) || g.value === null || g.value === u.value,
				onMousedown: n[2] ||= k(() => {}, ["prevent"]),
				onClick: n[3] ||= (e) => ee(-1)
			}, [...n[7] ||= [d("svg", {
				viewBox: "0 0 12 12",
				"aria-hidden": "true"
			}, [d("path", { d: "m3 5 3 3 3-3" })], -1)]], 40, Pn)])]),
			_: 2
		}, [e.unit || t.$slots.append ? {
			name: "append",
			fn: D(() => [S(t.$slots, "append", {}, () => [p(w(e.unit), 1)], !0)]),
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
}, zn = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "constraint-editor",
	props: /*@__PURE__*/ _({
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
	setup(t) {
		let n = t, r = se(t, "modelValue"), i = s({
			get: () => n.percentage ? et(r.value[n.field]) : r.value[n.field],
			set: (e) => {
				let t = r.value[n.field], i = n.percentage ? tt(e) : e;
				n.field === "default_value" && r.value.maximum_value === t && (n.agentLocked && r.value.minimum_value === t && (r.value.minimum_value = i), r.value.maximum_value = i), r.value[n.field] = i;
			}
		});
		return (n, r) => (b(), u("div", {
			class: te(["prediction-constraint", { "is-compact": t.compact }]),
			role: "group",
			"aria-label": t.title
		}, [
			d("div", Ln, [p(w(t.title), 1), m(On, { label: t.title }, null, 8, ["label"])]),
			m(Fn, {
				"input-component": E(e),
				step: t.percentage ? "1" : "0.01",
				modelValue: i.value,
				"onUpdate:modelValue": r[0] ||= (e) => i.value = e,
				"aria-label": t.title,
				disabled: t.disabled
			}, f({ _: 2 }, [t.percentage || t.unit ? {
				name: "append",
				fn: D(() => [p(w(t.percentage ? "%" : t.unit), 1)]),
				key: "0"
			} : void 0]), 1032, [
				"input-component",
				"step",
				"modelValue",
				"aria-label",
				"disabled"
			]),
			t.description ? (b(), u("p", Rn, w(t.description), 1)) : l("", !0)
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
}, Gn = { class: "dialog-context" }, Kn = { class: "dialog-description" }, qn = { class: "dialog-note" }, Jn = { class: "dialog-label" }, Yn = /*#__PURE__*/ n(/* @__PURE__ */ h({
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
		let n = e, r = (e, t) => xe(n.translate, e, t), i = t, a = s(() => n.rooms.filter((e) => e.present)), f = s(() => n.rooms.filter((e) => !e.present && e.allowed)), h = x(""), g = x(), _ = x(""), v = x("");
		function ee() {
			h.value = "", g.value = void 0, _.value = "";
		}
		function y(e) {
			n.disabled || !e.present || (v.value = n.context, g.value = e, h.value = "remove");
		}
		function ne() {
			n.disabled || !f.value.length || (v.value = n.context, _.value = f.value[0].key, h.value = "add");
		}
		function re() {
			return !n.disabled && v.value === n.context;
		}
		function ie() {
			let e = g.value?.key;
			h.value === "remove" && re() && n.rooms.some((t) => t.key === e && t.present) && i("change", e, !1), ee();
		}
		function S() {
			h.value === "add" && re() && f.value.some((e) => e.key === _.value) && i("change", _.value, !0), ee();
		}
		return ce(() => n.context, ee, { flush: "sync" }), (t, n) => (b(), u("div", Bn, [
			d("div", {
				class: "room-tabs",
				role: "group",
				"aria-label": r("predictionPages.siteConfig.roomChoose")
			}, [(b(!0), u(o, null, ae(a.value, (t) => (b(), u("span", {
				key: t.key,
				class: te(["room-tag", { active: e.selected === t.key }])
			}, [d("button", {
				type: "button",
				"data-room-choice": t.key,
				"aria-pressed": e.selected === t.key,
				onClick: (e) => i("select", t.key)
			}, w(t.label), 9, Hn), d("button", {
				type: "button",
				class: "room-remove",
				"data-room-remove": t.key,
				"aria-label": r("predictionPages.siteConfig.removeRoomLabel", { room: t.label }),
				disabled: e.disabled,
				onClick: (e) => y(t)
			}, "×", 8, Un)], 2))), 128)), m(E(j), {
				class: "room-add",
				"data-room-add": !0,
				disabled: e.disabled || !f.value.length,
				onClick: ne
			}, {
				default: D(() => [p("＋ " + w(r("predictionPages.siteConfig.roomAdd")), 1)]),
				_: 1
			}, 8, ["disabled"])], 8, Vn),
			a.value.length ? l("", !0) : (b(), u("p", Wn, w(r("predictionPages.siteConfig.roomEmpty")), 1)),
			h.value ? (b(), c(E(N), {
				key: 1,
				"model-value": !0,
				title: h.value === "remove" ? r("predictionPages.siteConfig.roomRemoveTitle") : r("predictionPages.siteConfig.roomAdd"),
				width: "460px",
				"append-to-body": "",
				class: "prediction-room-dialog mm-ui",
				"close-on-click-modal": !1,
				"onUpdate:modelValue": ee
			}, {
				footer: D(() => [m(E(j), {
					"data-room-cancel": !0,
					onClick: ee
				}, {
					default: D(() => [p(w(r("predictionPages.cancel")), 1)]),
					_: 1
				}), h.value === "remove" ? (b(), c(E(j), {
					key: 0,
					type: "danger",
					"data-room-confirm": !0,
					disabled: e.disabled,
					onClick: ie
				}, {
					default: D(() => [p(w(r("predictionPages.siteConfig.roomRemove")), 1)]),
					_: 1
				}, 8, ["disabled"])) : (b(), c(E(j), {
					key: 1,
					type: "primary",
					"data-room-add-confirm": !0,
					disabled: e.disabled || !_.value,
					onClick: S
				}, {
					default: D(() => [p(w(r("predictionPages.siteConfig.roomConfirmAdd")), 1)]),
					_: 1
				}, 8, ["disabled"]))]),
				default: D(() => [h.value === "remove" ? (b(), u(o, { key: 0 }, [
					d("p", Gn, w(e.description) + " · " + w(a.value.find((e) => e.key === g.value?.key)?.label), 1),
					d("p", Kn, w(r("predictionPages.siteConfig.roomRemoveDescription")), 1),
					d("p", qn, w(r("predictionPages.siteConfig.roomRemoveNote")), 1)
				], 64)) : (b(), u(o, { key: 1 }, [d("label", Jn, w(r("predictionPages.siteConfig.roomPeriod")), 1), m(E(me), {
					modelValue: _.value,
					"onUpdate:modelValue": n[0] ||= (e) => _.value = e,
					placeholder: r("predictionPages.siteConfig.roomPlaceholder"),
					style: { width: "100%" },
					disabled: e.disabled
				}, {
					default: D(() => [(b(!0), u(o, null, ae(f.value, (e) => (b(), c(E(pe), {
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
			}, 8, ["title"])) : l("", !0)
		]));
	}
}), [["__scopeId", "data-v-3996dd4d"]]), Xn = { class: "group-heading" }, Zn = { class: "field-caption" }, Qn = { class: "odds-fields" }, $n = ["data-room"], er = {
	key: 0,
	class: "rule-heading"
}, tr = { class: "group-heading" }, nr = { class: "group-heading" }, rr = { class: "group-heading" }, ir = { class: "two-fields" }, ar = {
	key: 2,
	class: "editor-footer"
}, or = /*#__PURE__*/ n(/* @__PURE__ */ h({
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
	setup(t, { expose: n, emit: i }) {
		let { predictionConfigurationDetail: f, predictionConfigurationList: h, predictionConfigurationSave: g } = Se().api, _ = t, v = x(), ee = x(), y = x(!1), re = x();
		function ie() {
			ee.value?.submit();
		}
		function S() {
			re.value?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
		let oe = i, se = we(), O = x(!1), k = x(!1), A = x(""), M = x(), N = x(!1), I = s(() => ct(se.perms, "prediction_config:edit")), de = x(""), fe = x("UP_DOWN"), pe = x(""), L = s({
			get: () => M.value?.rules[0]?.price_rule.price_decimals ?? void 0,
			set: (e) => {
				if (!(!M.value || !I.value || !Te.value.ready || N.value || y.value)) for (let t of M.value.rules) t.price_rule.price_decimals = e ?? null;
			}
		}), me = x("");
		ce(L, (e) => {
			Number.isNaN(e) || (me.value = e == null ? "" : String(e));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let z = s({
			get: () => me.value,
			set: (e) => {
				!M.value || !I.value || !Te.value.ready || N.value || y.value || (me.value = e, L.value = e === "" ? void 0 : /^[0-8]$/.test(e) ? Number(e) : NaN);
			}
		}), B = x(!1), ge = s(() => M.value?.game_type === "UP_DOWN" ? [...M.value.rules].sort((e, t) => Ie.indexOf(e.duration_seconds) - Ie.indexOf(t.duration_seconds)) : M.value?.rules ?? []), V = s(() => ge.value.filter((e) => e.enabled_by_default)), H = s(() => ge.value.map((e) => ({
			key: e.duration_seconds,
			label: je(e.duration_seconds, M.value?.game_type),
			present: e.enabled_by_default,
			allowed: !0
		}))), _e = s(() => _.inline ? v.value?.enabled_by_default ? [v.value] : [] : V.value);
		function ve(e) {
			v.value = V.value.find((t) => t.duration_seconds === e);
		}
		function ye(e, t) {
			if (!I.value || !Te.value.ready || N.value || y.value) return;
			let n = ge.value.find((t) => t.duration_seconds === e);
			!n || n.enabled_by_default === t || (n.enabled_by_default = t, v.value = t ? n : V.value[0]);
		}
		let U = x(0), be = x(0), xe = x(""), W = x(""), G, Ce = s(() => String(se.userInfo.id || "")), Te = s(() => ({
			target: de.value,
			generation: U.value,
			actor: xe.value,
			enabled: M.value?.enabled,
			roomDurations: V.value.map((e) => e.duration_seconds),
			loading: k.value,
			pending: N.value,
			saving: y.value,
			saveError: ee.value?.error || "",
			isNew: !!M.value?.is_new,
			dirty: !!(M.value && W.value && JSON.stringify(M.value) !== W.value),
			ready: !!(M.value && !k.value && !A.value && be.value === U.value && xe.value === Ce.value && `${M.value.game_type}:${M.value.symbol}` === de.value)
		}));
		ce(M, () => {
			_.externalSave && !k.value && ee.value?.clearFeedback();
		}, {
			deep: !0,
			flush: "sync"
		});
		function Ee(e, t) {
			let n = M.value;
			if (!n || !W.value || n.based_on_template_version !== e || !Te.value.ready) return;
			let r = JSON.parse(W.value);
			n.based_on_template_version = r.based_on_template_version = t.template_version, t.rules[0]?.game_type === "GAME_TYPE_" + n.game_type && t.rules[0].symbol === n.symbol && (n.enabled = r.enabled = t.symbol_enabled), W.value = JSON.stringify(r);
		}
		ce(() => [
			Ce.value,
			ct(se.perms, "prediction_config:lists"),
			I.value
		], () => {
			U.value++, G?.abort(), k.value = !1;
		}, { flush: "sync" });
		function De(e, t) {
			if (!e.rules.length || e.rules.some((e) => e.game_type !== `GAME_TYPE_${fe.value}` || e.symbol !== pe.value)) throw Error("返回配置与当前币种或玩法不匹配，请重新加载");
			let n = v.value?.duration_seconds;
			M.value = We(e), B.value = !1, W.value = JSON.stringify(M.value), be.value = t, xe.value = Ce.value, v.value = V.value.find((e) => e.duration_seconds === n) || V.value[0];
		}
		async function Oe() {
			if (!ct(se.perms, "prediction_config:lists")) return;
			G?.abort(), G = new AbortController();
			let e = ++U.value, t = fe.value, n = pe.value;
			k.value = !0, A.value = "";
			try {
				if (B.value) {
					if (!I.value) throw Error("没有配置新增权限");
					let r = await h({}, G.signal);
					if (e !== U.value) return;
					let i = Cn(r, t, n);
					return i.existing ? De(i.existing, e) : (M.value = Sn(t, n, i.version), W.value = JSON.stringify(M.value), be.value = e, xe.value = Ce.value, v.value = V.value[0]), e;
				}
				let r = await f({
					game_type: t,
					symbol: n
				}, G.signal);
				if (e === U.value) return De(r.configuration, e), e;
			} catch (t) {
				e === U.value && (A.value = Me(t));
			} finally {
				e === U.value && (k.value = !1);
			}
		}
		async function ke(e, t, n, r = !1) {
			if (fe.value = e, pe.value = t, de.value = `${e}:${t}`, B.value = r, M.value = void 0, W.value = "", v.value = void 0, N.value = !1, O.value = !0, n && ct(se.perms, "prediction_config:lists")) {
				G?.abort();
				let e = ++U.value;
				k.value = !1, A.value = "";
				try {
					return De(n, e), e;
				} catch (e) {
					A.value = Me(e);
					return;
				}
			}
			return await Oe();
		}
		function Ae() {
			if (!M.value) throw Error("请先加载配置");
			let e = Ke(T(M.value));
			if (e.length) throw Error(qe(e, M.value.game_type, v.value?.duration_seconds || M.value.rules[0]?.duration_seconds || ""));
			let { client_request_id: t, reason: n, ...r } = Ge(T(M.value), "", "");
			return _.inline ? {
				...r,
				action: "save_parameters",
				platform_template: { rules: r.platform_template.rules }
			} : r;
		}
		async function Ne(e) {
			let t = await g(e), n = t.configuration;
			if (!n?.rules?.length || n.rules.some((t) => t.symbol !== e.symbol || t.game_type !== "GAME_TYPE_" + e.game_type) || !/^[1-9]\d*$/.test(n.template_version)) throw Error("保存回执与当前币种或玩法不符，请核验原操作");
			return {
				...t,
				priorVersion: e.based_on_template_version
			};
		}
		function Pe(e) {
			r.success("保存成功");
			let { configuration: t, priorVersion: n } = e;
			if (M.value && BigInt(M.value.based_on_template_version) > BigInt(t.template_version)) {
				Oe();
				return;
			}
			De(t, U.value), oe("success", t, n);
		}
		async function Fe() {
			k.value || N.value || y.value || await Oe();
		}
		return ne(() => {
			U.value++, G?.abort();
		}), n({
			open: ke,
			focusSave: S,
			saveConfig: ie,
			editingState: Te,
			appliedSwitch: Ee
		}), (n, r) => !t.inline || O.value ? (b(), c(C(t.inline ? "section" : E(P)), {
			key: 0,
			class: te(["mm-ui", { "prediction-edit-inline": t.inline }]),
			modelValue: O.value,
			"onUpdate:modelValue": r[5] ||= (e) => O.value = e,
			"close-on-click-modal": !1,
			"destroy-on-close": "",
			size: "min(1080px,96vw)",
			title: "玩法配置",
			onClosed: r[6] ||= (e) => oe("close")
		}, {
			default: D(() => [
				A.value ? (b(), c(E(a), {
					key: 0,
					title: A.value,
					type: "error"
				}, null, 8, ["title"])) : l("", !0),
				t.externalSave && Te.value.saveError ? (b(), c(E(a), {
					key: 1,
					title: Te.value.saveError,
					type: N.value ? "warning" : "error"
				}, null, 8, ["title", "type"])) : l("", !0),
				m(Tn, {
					loading: k.value,
					"hide-content": k.value && !M.value,
					"min-height": t.inline ? "0px" : "280px",
					class: "prediction-edit"
				}, {
					default: D(() => [d("div", {
						ref_key: "saveArea",
						ref: re,
						"data-config-save-area": "",
						class: te(["config-save-area", { "config-save-area--external": t.externalSave }])
					}, [O.value && I.value ? (b(), c(bn, {
						key: 0,
						ref_key: "writeRef",
						ref: ee,
						"hide-button": t.externalSave,
						"hide-success": "",
						"hide-pending-details": t.externalSave,
						"hide-error": t.externalSave,
						action: "config.save",
						target: de.value,
						permission: "prediction_config:edit",
						label: "保存配置",
						"automatic-reason": "通过总后台玩法配置页面保存配置",
						disabled: k.value || !Te.value.ready,
						payload: Ae,
						send: Ne,
						onPending: r[0] ||= (e) => N.value = e,
						onBusy: r[1] ||= (e) => y.value = e,
						onSuccess: Pe
					}, null, 8, [
						"hide-button",
						"hide-pending-details",
						"hide-error",
						"target",
						"disabled"
					])) : l("", !0)], 2), M.value ? (b(), u(o, { key: 0 }, [
						M.value.is_new ? (b(), c(E(a), {
							key: 0,
							title: "首次配置需填写全部五个周期的必填参数；保存后币种保持关闭。",
							type: "info"
						})) : l("", !0),
						m(E(le), {
							shadow: "never",
							class: "room-config"
						}, {
							header: D(() => [d("div", Xn, [d("div", null, [d("h3", null, w(M.value.game_type === "UP_DOWN" ? "房间配置" : "周期配置"), 1), d("p", null, w(M.value.symbol) + " · " + w(M.value.game_type === "UP_DOWN" ? "涨跌预测" : "自选预测"), 1)]), t.inline ? l("", !0) : (b(), c(E(he), {
								key: 0,
								modelValue: M.value.enabled,
								"onUpdate:modelValue": r[2] ||= (e) => M.value.enabled = e,
								disabled: !I.value || N.value || M.value.is_new,
								"active-text": "开放",
								"inactive-text": "停用"
							}, null, 8, ["modelValue", "disabled"]))])]),
							default: D(() => [d("div", Zn, w(M.value.game_type === "UP_DOWN" ? "支持房间" : "支持周期"), 1), m(Yn, {
								description: `${M.value.symbol} · ${M.value.game_type === "UP_DOWN" ? "涨跌预测" : "自选预测"}`,
								rooms: H.value,
								selected: v.value?.duration_seconds || "",
								disabled: !I.value || !Te.value.ready || N.value || y.value,
								context: `${Ce.value}:${de.value}:${U.value}`,
								onSelect: ve,
								onChange: ye
							}, null, 8, [
								"description",
								"rooms",
								"selected",
								"disabled",
								"context"
							])]),
							_: 1
						}),
						m(E(le), {
							shadow: "never",
							class: "config-group"
						}, {
							header: D(() => [...r[7] ||= [d("div", { class: "group-heading" }, [d("div", null, [d("h3", null, "价格精度"), d("p", null, "同一币种全部周期共用，变更只影响后续新场次或订单。")])], -1)]]),
							default: D(() => [m(E(ue), { "label-position": "top" }, {
								default: D(() => [d("div", Qn, [m(E(F), { label: "价格小数位" }, {
									default: D(() => [m(Fn, {
										"input-component": E(e),
										modelValue: z.value,
										"onUpdate:modelValue": r[3] ||= (e) => z.value = e,
										min: "0",
										max: "8",
										step: "1",
										unit: "位",
										inputmode: "numeric",
										placeholder: "请输入 0～8 的整数",
										"aria-label": "价格小数位",
										disabled: !I.value || !Te.value.ready || N.value || y.value
									}, null, 8, [
										"input-component",
										"modelValue",
										"disabled"
									])]),
									_: 1
								})])]),
								_: 1
							}), r[8] ||= d("p", { class: "group-note" }, "可设置 0～8 位，未配置时默认填入 3 位，保存后生效。按所选位数截断，不四舍五入；0 表示整数，旧订单保留原规则。", -1)]),
							_: 1
						}),
						m(E(ue), {
							"label-position": "top",
							disabled: !I.value || N.value
						}, {
							default: D(() => [(b(!0), u(o, null, ae(_e.value, (n, i) => (b(), u("section", {
								key: n.market_id || i,
								class: "rule",
								"data-room": n.duration_seconds
							}, [
								t.inline ? l("", !0) : (b(), u("div", er, [d("strong", null, w(E(je)(n.duration_seconds, M.value.game_type)) + w(M.value.game_type === "UP_DOWN" ? "房间" : ""), 1)])),
								M.value.game_type === "UP_DOWN" ? (b(), c(E(le), {
									key: 1,
									shadow: "never",
									class: "config-group round-time-summary"
								}, {
									header: D(() => [d("div", tr, [d("div", null, [d("h3", null, " 场次时间 · " + w(E(je)(n.duration_seconds, M.value.game_type)) + "房间 ", 1), r[9] ||= d("p", null, "每个场次的下注开放时间固定为 30 秒", -1)]), m(E(R), { size: "small" }, {
										default: D(() => [p(w(E(je)(n.duration_seconds, M.value.game_type)), 1)]),
										_: 2
									}, 1024)])]),
									_: 2
								}, 1024)) : l("", !0),
								m(E(le), {
									shadow: "never",
									class: "config-group"
								}, {
									header: D(() => [d("div", nr, [d("div", null, [d("h3", null, " 赔率配置 · " + w(E(je)(n.duration_seconds, M.value.game_type)), 1), d("p", null, w(M.value.game_type === "UP_DOWN" ? "上涨赔率 = 1 + 目标返奖率 × 下跌池 ÷（上涨池＋本次下注）；下跌赔率反向计算。下注期间为预计倍率，封盘后锁定最终倍率。" : "用户下单时按当前周期固定赔率锁定，订单存储赔率快照"), 1)]), m(E(R), {
										size: "small",
										effect: "plain"
									}, {
										default: D(() => [p(w(M.value.game_type === "UP_DOWN" ? "动态赔率" : "固定赔率"), 1)]),
										_: 1
									})])]),
									default: D(() => [d("div", { class: te(["odds-fields", { "one-field": M.value.game_type === "HIGH_LOW" }]) }, [M.value.game_type === "HIGH_LOW" && n.fixed_odds ? (b(), c(zn, {
										key: 0,
										modelValue: n.fixed_odds,
										"onUpdate:modelValue": (e) => n.fixed_odds = e,
										compact: "",
										unit: "x",
										title: "固定赔率",
										description: "上涨和下跌使用相同赔率，且必须小于 2"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : l("", !0), M.value.game_type === "UP_DOWN" ? (b(), u(o, { key: 1 }, [n.target_payout_rate ? (b(), c(zn, {
										key: 0,
										modelValue: n.target_payout_rate,
										"onUpdate:modelValue": (e) => n.target_payout_rate = e,
										compact: "",
										"agent-locked": "",
										percentage: "",
										title: "目标返奖率",
										description: "例如 90%：按对方资金池的 90% 计算可分配收益，且必须小于 100%"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : l("", !0), n.maximum_odds ? (b(), c(zn, {
										key: 1,
										modelValue: n.maximum_odds,
										"onUpdate:modelValue": (e) => n.maximum_odds = e,
										compact: "",
										"agent-locked": "",
										unit: "x",
										title: "最高赔率",
										description: "最终结算倍率不高于此值"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : l("", !0)], 64)) : l("", !0)], 2)]),
									_: 2
								}, 1024),
								m(E(le), {
									shadow: "never",
									class: "config-group"
								}, {
									header: D(() => [d("div", rr, [d("div", null, [d("h3", null, " 下注限制 · " + w(E(je)(n.duration_seconds, M.value.game_type)), 1), d("p", null, w(M.value.symbol) + " 当前" + w(M.value.game_type === "UP_DOWN" ? "房间" : "周期") + "的单笔下注范围 ", 1)]), m(E(R), { size: "small" }, {
										default: D(() => [p(w(E(je)(n.duration_seconds, M.value.game_type)), 1)]),
										_: 2
									}, 1024)])]),
									default: D(() => [d("div", ir, [m(E(F), { label: "单笔最小额（USDT）" }, {
										label: D(() => [r[10] ||= p("单笔最小额（USDT）", -1), m(On, {
											label: "单笔最小额",
											content: "此房间允许的最低单笔下注额。商户可在总后台单笔范围内调整自己的最小额和最大额。"
										})]),
										default: D(() => [m(Fn, {
											"input-component": E(e),
											"aria-label": "单笔最小额",
											unit: "USDT",
											"model-value": n.minimum_stake.default_value,
											"onUpdate:modelValue": (e) => E(nt)(n, "minimum_stake", e)
										}, null, 8, [
											"input-component",
											"model-value",
											"onUpdate:modelValue"
										])]),
										_: 2
									}, 1024), m(E(F), { label: "单笔最大额（USDT）" }, {
										label: D(() => [r[11] ||= p("单笔最大额（USDT）", -1), m(On, {
											label: "单笔最大额",
											content: "此房间允许的最高单笔下注额。修改生效后，对应房间的商户限额重置为总后台范围。"
										})]),
										default: D(() => [m(Fn, {
											"input-component": E(e),
											"aria-label": "单笔最大额",
											unit: "USDT",
											"model-value": n.maximum_stake.default_value,
											"onUpdate:modelValue": (e) => E(nt)(n, "maximum_stake", e)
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
					], 64)) : l("", !0)]),
					_: 1
				}, 8, [
					"loading",
					"hide-content",
					"min-height"
				]),
				A.value || !t.inline || Te.value.dirty ? (b(), u("div", ar, [
					Te.value.dirty ? (b(), c(E(j), {
						key: 0,
						"data-config-discard": !0,
						disabled: k.value || N.value || y.value,
						onClick: Fe
					}, {
						default: D(() => [...r[12] ||= [p("放弃修改并重新加载", -1)]]),
						_: 1
					}, 8, ["disabled"])) : l("", !0),
					A.value ? (b(), c(E(j), {
						key: 1,
						disabled: k.value,
						onClick: Oe
					}, {
						default: D(() => [...r[13] ||= [p("重试", -1)]]),
						_: 1
					}, 8, ["disabled"])) : l("", !0),
					t.inline ? l("", !0) : (b(), c(E(j), {
						key: 2,
						onClick: r[4] ||= (e) => O.value = !1
					}, {
						default: D(() => [...r[14] ||= [p("关闭", -1)]]),
						_: 1
					}))
				])) : l("", !0)
			]),
			_: 1
		}, 40, ["class", "modelValue"])) : l("", !0);
	}
}), [["__scopeId", "data-v-4f93053b"]]), sr = { class: "guide-title" }, cr = { class: "guide-subtitle" }, lr = { class: "guide-body" }, ur = { class: "guide-metrics" }, dr = { class: "guide-note" }, fr = { class: "guide-columns" }, pr = { class: "guide-example" }, mr = { class: "guide-formulas" }, hr = { class: "guide-example" }, gr = { class: "guide-note" }, _r = { class: "guide-equation" }, vr = { class: "guide-example" }, yr = { class: "guide-footer" }, br = /*#__PURE__*/ n(/* @__PURE__ */ h({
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
		let { t } = De(), n = (e) => t(`predictionPages.gridConfig.guide.${e}`), r = se(e, "modelValue"), i = s(() => [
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
		return (e, t) => (b(), c(E(N), {
			modelValue: r.value,
			"onUpdate:modelValue": t[1] ||= (e) => r.value = e,
			title: n("title"),
			width: "860px",
			class: "prediction-grid-guide mm-ui",
			"append-to-body": "",
			"destroy-on-close": ""
		}, {
			header: D(() => [d("h2", sr, w(n("title")), 1), d("p", cr, w(n("subtitle")), 1)]),
			footer: D(() => [d("div", yr, [d("span", null, w(n("summary")), 1), m(E(j), {
				type: "primary",
				onClick: t[0] ||= (e) => r.value = !1
			}, {
				default: D(() => [p(w(n("close")), 1)]),
				_: 1
			})])]),
			default: D(() => [d("div", lr, [
				d("div", ur, [
					d("article", null, [
						d("span", null, w(n("size")), 1),
						t[2] ||= d("strong", null, "10 × 10", -1),
						d("small", null, w(n("dimensions")), 1)
					]),
					d("article", null, [
						d("span", null, w(n("columnTime")), 1),
						d("strong", null, w(n("twoSeconds")), 1),
						d("small", null, w(n("cellWindow")), 1)
					]),
					d("article", null, [
						d("span", null, w(n("horizon")), 1),
						d("strong", null, w(n("twentySeconds")), 1),
						d("small", null, w(n("horizonHint")), 1)
					]),
					d("article", null, [
						d("span", null, w(n("placeOrder")), 1),
						d("strong", null, w(n("tapCell")), 1),
						d("small", null, w(n("oneOrder")), 1)
					])
				]),
				d("p", dr, w(n("exampleNotice")), 1),
				d("section", null, [d("header", null, [t[3] ||= d("b", null, "01", -1), d("div", null, [d("h3", null, w(n("axesTitle")), 1), d("p", null, w(n("axesIntro")), 1)])]), d("div", fr, [d("article", null, [d("h4", null, w(n("xAxis")), 1), d("p", null, w(n("xAxisDetail")), 1)]), d("article", null, [d("h4", null, w(n("yAxis")), 1), d("p", null, w(n("yAxisDetail")), 1)])])]),
				d("section", null, [
					d("header", null, [t[4] ||= d("b", null, "02", -1), d("div", null, [d("h3", null, w(n("hitTitle")), 1), d("p", null, w(n("hitIntro")), 1)])]),
					d("article", pr, [
						d("h4", null, w(n("example")), 1),
						d("p", null, w(n("sampleOrder")), 1),
						d("p", null, [m(E(R), { type: "success" }, {
							default: D(() => [p(w(n("hit")), 1)]),
							_: 1
						}), p(" " + w(n("priceInside")), 1)]),
						d("p", null, [m(E(R), { type: "success" }, {
							default: D(() => [p(w(n("hit")), 1)]),
							_: 1
						}), p(" " + w(n("priceCrosses")), 1)]),
						d("p", null, [m(E(R), { type: "danger" }, {
							default: D(() => [p(w(n("miss")), 1)]),
							_: 1
						}), p(" " + w(n("priceOutside")), 1)])
					]),
					d("p", null, w(n("hitWindow")), 1)
				]),
				d("section", null, [
					d("header", null, [t[5] ||= d("b", null, "03", -1), d("div", null, [d("h3", null, w(n("probabilityTitle")), 1), d("p", null, w(n("probabilityIntro")), 1)])]),
					d("ol", null, [
						d("li", null, [d("strong", null, w(n("spotStep")), 1), p(w(n("spotDetail")), 1)]),
						d("li", null, [d("strong", null, w(n("volatilityStep")), 1), p(w(n("volatilityDetail")), 1)]),
						d("li", null, [d("strong", null, w(n("simulateStep")), 1), p(w(n("simulateDetail")), 1)]),
						d("li", null, [d("strong", null, w(n("countStep")), 1), p(w(n("countDetail")), 1)])
					]),
					d("article", mr, [d("h4", null, [p(w(n("formulaTitle")) + " ", 1), d("small", null, w(n("timeUnit")), 1)]), (b(!0), u(o, null, ae(i.value, (e) => (b(), u("div", { key: e.title }, [
						d("h4", null, w(e.title), 1),
						d("pre", null, w(e.expression), 1),
						d("p", null, w(e.explanation), 1)
					]))), 128))]),
					d("article", hr, [
						d("h4", null, w(n("workedExample")), 1),
						d("p", null, w(n("stepExample")), 1),
						d("strong", null, w(n("sumExample")), 1),
						d("p", null, w(n("complementExample")), 1),
						d("p", null, w(n("futureCell")), 1)
					]),
					d("p", gr, w(n("probabilityNote")), 1)
				]),
				d("section", null, [
					d("header", null, [t[6] ||= d("b", null, "04", -1), d("div", null, [d("h3", null, w(n("oddsTitle")), 1), d("p", null, w(n("oddsIntro")), 1)])]),
					d("div", _r, w(n("oddsFormula")), 1),
					d("article", vr, [d("p", null, w(n("payoutExample")), 1), d("p", null, w(n("roundingExample")), 1)]),
					d("p", null, w(n("oddsBounds")), 1)
				]),
				d("section", null, [d("header", null, [t[7] ||= d("b", null, "05", -1), d("div", null, [d("h3", null, w(n("consistencyTitle")), 1), d("p", null, w(n("consistencyIntro")), 1)])]), d("ul", null, [
					d("li", null, [d("strong", null, w(n("markPrice")), 1), p(" " + w(n("markPriceDetail")), 1)]),
					d("li", null, [d("strong", null, w(n("lockOrder")), 1), p(" " + w(n("lockOrderDetail")), 1)]),
					d("li", null, [d("strong", null, w(n("dataGaps")), 1), p(" " + w(n("dataGapsDetail")), 1)])
				])])
			])]),
			_: 1
		}, 8, ["modelValue", "title"]));
	}
}), [["__scopeId", "data-v-a69fa48a"]]);
//#endregion
//#region src/prediction-config/platform/views/grid/config/creation.ts
function xr(e, t) {
	let n = e, r = (e) => typeof e == "string" && /^(0|[1-9]\d{0,18})$/.test(e) && Rt(e, "9223372036854775807") <= 0;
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
	} : Zt({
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
}, Cr = { class: "pending-actions" }, wr = { class: "grid-layout" }, Tr = { class: "symbol-panel" }, Er = { class: "panel-heading" }, Dr = { class: "symbol-list" }, Or = ["disabled", "onClick"], kr = {
	key: 0,
	class: "symbol-unconfigured"
}, Ar = { key: 2 }, jr = { class: "config-panel" }, Mr = {
	key: 0,
	class: "config-heading"
}, Nr = { "data-config-updated-at": "" }, Pr = { key: 0 }, Fr = { class: "config-heading__actions" }, Ir = { class: "grid-config__parameters" }, Lr = { class: "parameter-card" }, Rr = {
	key: 0,
	class: "field-error",
	role: "alert"
}, zr = {
	key: 0,
	class: "parameter-card",
	"data-price-precision": ""
}, Br = { class: "parameter-card" }, Vr = { class: "parameter-card" }, Hr = { class: "parameter-heading" }, Ur = { class: "parameter-description" }, Wr = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "index",
	setup(t, { expose: n }) {
		let { gridConfigSymbols: i, gridConfigCatalog: f, gridConfigCreation: h, gridConfigReceipt: g, gridConfigSite: _, saveGridConfig: v } = Se().grid, ee = Te(), y = we(), re = (e) => y.perms.includes("*") || y.perms.includes(e), ie = s(() => re("grid_config:read")), S = s(() => re("grid_config:save")), C = s(() => {
			let e = String(y.userInfo.id || "");
			return /^[1-9]\d*$/.test(e) ? e : "";
		}), oe = x([]), se = x(""), O = x(""), le = x(""), M = x(null), N = x(null), P = x(""), I = x("通过预测网格配置页面保存配置"), de = x(!1), L = x(!1), R = x(!1), z = x(!1), B = x(!1), ge = x(""), V = x(""), H = x("info"), _e = x(null), ve = x(!1), ye = x(""), U = x(!1), be = new pn(), xe = new pn(), W = new pn(), G, Ce = 0, De = s(() => ie.value ? C.value ? "" : "无法确认当前操作人身份" : "当前账号没有预测网格配置查询权限"), Oe = s(() => oe.value.find((e) => e.site_id === se.value)), ke = x([]), je = x(""), Me = s(() => ot(Oe.value?.products ?? [], ke.value)), Ne = s(() => {
			let e = le.value.trim().toUpperCase();
			return Me.value.filter((t) => !e || t.symbol.includes(e));
		}), Pe = s(() => M.value?.site_version === "0"), Fe = s(() => ie.value && S.value && !!C.value && L.value && !je.value && !R.value && !_e.value && !ve.value && !B.value);
		function Ie(e) {
			if (!e || !N.value) return !1;
			if (Pe.value) return JSON.stringify(e) !== JSON.stringify(N.value) || P.value !== "";
			try {
				return Qt(e, N.value, !0) || Bt(e.target_rtp) !== P.value || [
					"enabled",
					"min_multiplier",
					"max_multiplier",
					"min_order_amount",
					"max_order_amount"
				].some((t) => e[t] !== N.value[t]);
			} catch {
				return !0;
			}
		}
		let Le = s(() => Ie(M.value)), Re = s(() => Ie(M.value ? wt(T(M.value), S.value) : null)), ze = s(() => _e.value ? _e.value.operator_id === C.value ? "bound" : "foreign" : "none"), Be = s(() => ze.value === "bound" ? _e.value : null), Ve = s(() => ze.value === "foreign"), K = s(() => Re.value || !!_e.value || B.value), He = s(() => ie.value && S.value && (Pe.value || !!Oe.value?.can_edit) && !!C.value && !!M.value && !_e.value && !ve.value && !z.value && !B.value), Ue = s(() => He.value && !!M.value?.layout?.editable), We = s({
			get: () => {
				let e = N.value?.layout?.price_decimals;
				return e != null && (e <= 8 || Number.isNaN(e)) ? e : void 0;
			},
			set: (e) => {
				!Ue.value || !N.value?.layout || (N.value.layout.price_decimals = e ?? null, pt());
			}
		}), Ge = x("");
		ce(We, (e) => {
			Number.isNaN(e) || (Ge.value = e == null ? "" : String(e));
		}, {
			immediate: !0,
			flush: "sync"
		});
		let Ke = s({
			get: () => Ge.value,
			set: (e) => {
				Ue.value && (Ge.value = e, We.value = e === "" ? void 0 : /^[0-8]$/.test(e) ? Number(e) : NaN);
			}
		}), qe = s(() => !!Ue.value && !!N.value?.layout && M.value?.layout?.price_band_width !== N.value.layout.price_band_width && Kt(N.value.layout.price_band_width)), Je = s(() => He.value && (Pe.value || !!Oe.value?.can_edit_limits)), Ye = s(() => !!Be.value && ie.value && S.value && (Be.value.command.based_on_site_version === "0" || oe.value.some((e) => e.site_id === Be.value.command.site_id && e.can_edit && e.products.some((e) => e.symbol === Be.value.command.symbol)))), Xe = s(() => Ye.value && L.value && !R.value && !z.value && !B.value && !ve.value && !U.value && ye.value === JSON.stringify(Be.value));
		function Ze(e) {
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
		let Qe = s(() => {
			let e = [M.value?.effective_from_ms, M.value?.layout?.effective_from_ms].filter((e) => typeof e == "string" && /^[1-9][0-9]*$/.test(e)).reduce((e, t) => BigInt(e) > BigInt(t) ? e : t, "0");
			return e === "0" ? "未提供" : Ae(e);
		});
		function $e(e) {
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
		function et() {
			try {
				let e = dn(sessionStorage, C.value);
				_e.value = e.pending ?? null, ve.value = !1;
			} catch {
				ve.value = !0, _e.value = null;
			}
		}
		function tt() {
			return `${C.value}:${se.value}:${O.value}`;
		}
		function nt() {
			xe.close(), M.value = null, N.value = null, P.value = "", I.value = "通过预测网格配置页面保存配置", z.value = !1;
		}
		async function rt(e) {
			if (be.close(), W.close(), ye.value = "", L.value = !1, nt(), oe.value = [], ke.value = [], je.value = "", se.value = "", O.value = "", le.value = "", ge.value = "", V.value = "", et(), De.value || ve.value) return;
			let t = be.next(C.value);
			R.value = !0;
			try {
				let [n, r] = await Promise.allSettled([f(t.signal), i(t.signal)]);
				if (!t.current(C.value)) return;
				if (r.status === "fulfilled" && Array.isArray(r.value) && r.value.every((e) => typeof e == "string") ? ke.value = r.value : je.value = "通用币种目录暂不可用，当前仅显示已授权的网格配置。", n.status === "rejected") throw n.reason;
				oe.value = $e(n.value), L.value = !0;
				let a = Be.value ?? (e ? { command: e } : null), o = a && (a.command.based_on_site_version === "0" || oe.value.some((e) => e.site_id === a.command.site_id)) ? a.command.site_id : oe.value[0]?.site_id || "";
				se.value = o;
				let s = oe.value.find((e) => e.site_id === o), c = a && a.command.site_id === o && (a.command.based_on_site_version === "0" || s?.products.some((e) => e.symbol === a.command.symbol)) ? a.command.symbol : Me.value.find((e) => e.configured)?.symbol || "";
				O.value = c, c && s?.products.some((e) => e.symbol === c) && (G = lt());
			} catch (e) {
				t.current(C.value) && (ge.value = Ze(e));
			} finally {
				t.current(C.value) && (R.value = !1);
			}
		}
		function it(e) {
			K.value || (nt(), se.value = e, O.value = Me.value.find((e) => e.configured)?.symbol || "", O.value && (G = lt()));
		}
		function at(e) {
			if (e === O.value && (M.value || z.value) || K.value) return;
			let t = Me.value.find((t) => t.symbol === e);
			!t || !t.configured && !Fe.value || (nt(), ge.value = "", O.value = e, G = t.configured ? lt() : st());
		}
		async function st() {
			if (nt(), !Fe.value || !O.value) return;
			let e = O.value, t = xe.next(tt());
			z.value = !0;
			try {
				let n = await h(e, t.signal);
				if (!t.current(tt()) || !S.value) return;
				let r = xr(n, e);
				M.value = r, N.value = wt(r, S.value), z.value = !1, se.value = r.site_id;
			} catch (e) {
				t.current(tt()) && (ge.value = Ze(e));
			} finally {
				t.current(tt()) && (z.value = !1);
			}
		}
		function ct() {
			!Pe.value || _e.value || B.value || (nt(), O.value = "", V.value = "");
		}
		async function lt() {
			if (nt(), !ie.value || !se.value || !O.value) return;
			let e = se.value, t = O.value, n = tt(), r = xe.next(n);
			z.value = !0;
			try {
				let n = await _(e, t, r.signal);
				if (!r.current(tt())) return;
				let i = en(n, e, t);
				M.value = i, N.value = wt(i, S.value), P.value = Bt(i.target_rtp);
			} catch (e) {
				r.current(tt()) && (ge.value = Ze(e));
			} finally {
				r.current(tt()) && (z.value = !1);
			}
		}
		function ut(e) {
			return e.symbol === O.value && N.value ? N.value.enabled : e.enabled;
		}
		function dt(e) {
			return !Oe.value?.products.some((t) => t.symbol === e.symbol) || !S.value || !Oe.value?.can_edit || z.value || B.value || !!_e.value || ve.value || Re.value && e.symbol !== O.value;
		}
		async function ft(e, t) {
			typeof t != "boolean" || dt(e) || (e.symbol !== O.value && (at(e.symbol), await G), N.value && N.value.symbol === e.symbol && !dt(e) && (N.value.enabled = t, pt()));
		}
		function pt() {
			V.value = "";
		}
		async function mt() {
			if (!He.value || !M.value || !N.value || !C.value) return;
			let e;
			try {
				e = tn(M.value, {
					...N.value,
					target_rtp: Vt(P.value)
				}, I.value, Ht(), Pe.value || !!Oe.value?.can_edit_limits, !0);
			} catch (e) {
				if (e instanceof Error && e.message === "EMPTY_CHANGES") {
					V.value = "", r.success("保存成功");
					return;
				}
				H.value = "warning", V.value = Ze(e);
				return;
			}
			let t = ln(C.value, e), n = yt(), i = "price_band_width" in e.changes || "column_duration_seconds" in e.changes || "price_decimals" in e.changes, a = Pe.value ? " 首次创建后保持关闭。" : i ? ` 公共网格区间修改将影响站点：${M.value.layout.affected_site_ids.join("、")}。` : "";
			try {
				await fe.confirm(`确认保存 ${e.site_id} / ${e.symbol} 的 ${Object.keys(e.changes).length} 项修改？${a}`, "确认预测网格配置", {
					type: "warning",
					confirmButtonText: "确认保存",
					cancelButtonText: "取消"
				});
			} catch {
				return;
			}
			if (et(), !He.value || !M.value || !N.value || n !== yt()) {
				H.value = "warning", V.value = "确认期间账号、目标或编辑状态已变化，本次保存已取消";
				return;
			}
			let o;
			try {
				o = tn(M.value, {
					...N.value,
					target_rtp: Vt(P.value)
				}, I.value, t.command.client_request_id, Pe.value || !!Oe.value?.can_edit_limits, !0);
			} catch {
				H.value = "warning", V.value = "确认期间账号、目标或编辑状态已变化，本次保存已取消";
				return;
			}
			let s;
			try {
				s = un(sessionStorage, t, C.value, o), et();
			} catch (e) {
				if (e?.message === "STALE_CONFIRMATION") {
					H.value = "warning", V.value = "确认期间账号、目标或编辑状态已变化，本次保存已取消";
					return;
				}
				ve.value = !0;
				return;
			}
			_t(s, "save");
		}
		async function ht() {
			et(), !(!Be.value || !Ye.value || B.value || U.value) && _t(Be.value, "receipt");
		}
		async function gt() {
			if (et(), !Xe.value || !Be.value) return;
			let e = Be.value;
			U.value = !0;
			try {
				await fe.confirm(`确认恢复 ${e.command.site_id} / ${e.command.symbol} 的原请求 ${e.command.client_request_id}？将沿用原编号和原参数；已提交则返回原回执，尚未提交则保存原配置，不使用当前页面的新修改。`, "恢复原配置请求", {
					type: "warning",
					confirmButtonText: "确认恢复",
					cancelButtonText: "取消"
				});
			} catch {
				return;
			} finally {
				U.value = !1;
			}
			if (et(), !Xe.value || JSON.stringify(e) !== JSON.stringify(Be.value)) {
				H.value = "warning", V.value = "确认期间账号、权限或原请求已变化，本次恢复已取消，请重新查询原操作回执";
				return;
			}
			await _t(e, "recover");
		}
		async function _t(e, t) {
			let n = ++Ce, i = tt(), a = W.next(i);
			B.value = !0, ye.value = "", V.value = "";
			try {
				let n = await fn(sessionStorage, e, t, (e, t) => e === "save" ? v(t) : g(t));
				if (!a.current(tt())) return;
				if (et(), n.status === "success") {
					let e = C.value;
					I.value = "通过预测网格配置页面保存配置", B.value = !1, await rt(), e === C.value && (H.value = "warning", V.value = ge.value ? "配置已保存；最新配置刷新失败，请手动刷新" : "", ge.value || r.success("保存成功"));
				} else if (t === "recover" && n.status === "rejected" && n.error?.error_code === "VERSION_CONFLICT") if (!n.journalCleared || _e.value || ve.value) H.value = "warning", V.value = "旧请求已明确拒绝，但本机待确认记录已变化，请重新核对当前记录";
				else {
					let t = C.value;
					if (await rt(e.command), se.value && O.value && G && await G, t === C.value) {
						H.value = "warning";
						let t = se.value === e.command.site_id && O.value === e.command.symbol && oe.value.some((t) => t.site_id === e.command.site_id && t.products.some((t) => t.symbol === e.command.symbol));
						V.value = "旧请求未生效，配置版本已变化；已清除旧待确认记录。" + (t ? ge.value || !M.value ? "最新配置刷新失败，请手动刷新" : "请以当前配置为准" : `原目标当前不可见（${e.command.site_id} / ${e.command.symbol}），请核对权限和配置`);
					}
				}
				else H.value = n.status === "unknown" ? "warning" : "error", t === "receipt" && on(n.error) && JSON.stringify(Be.value) === JSON.stringify(e) ? (ye.value = JSON.stringify(e), V.value = "未找到原操作回执，可使用原编号和原参数恢复请求") : t === "recover" ? V.value = "恢复尚未确认，原请求已保留，请重新查询原操作回执 · " + Ze(n.error) : V.value = n.status === "unknown" ? "原操作结果仍待确认，请使用原请求查询回执" : "保存已明确拒绝，可修正后重新提交 · " + Ze(n.error);
			} catch (e) {
				a.current(tt()) && (et(), H.value = "warning", V.value = "原操作结果仍待确认 · " + Ze(e));
			} finally {
				n === Ce && (B.value = !1, et());
			}
		}
		async function vt() {
			if (!K.value) return !0;
			try {
				return await fe.confirm("当前有未保存修改或待确认操作，离开不会删除原记录。仍要离开吗？", "离开预测网格配置", { type: "warning" }), !0;
			} catch {
				return !1;
			}
		}
		function yt() {
			return JSON.stringify({
				operator: C.value,
				site: se.value,
				symbol: O.value,
				snapshot: M.value,
				draft: N.value,
				rtp: P.value,
				reason: I.value
			});
		}
		async function bt() {
			if (!B.value) {
				if (Re.value) {
					let e = yt();
					try {
						await fe.confirm("刷新会丢弃当前未保存修改，仍要刷新吗？", "刷新预测网格配置", { type: "warning" });
					} catch {
						return;
					}
					if (B.value || e !== yt()) {
						H.value = "warning", V.value = "确认期间编辑状态已变化，本次刷新已取消";
						return;
					}
				}
				await rt();
			}
		}
		function xt(e) {
			K.value && (e.preventDefault(), e.returnValue = "");
		}
		return ce(() => [
			C.value,
			ie.value,
			S.value
		], () => rt(), { immediate: !0 }), Ee(vt), window.addEventListener("beforeunload", xt), ne(() => {
			ye.value = "", L.value = !1, be.close(), xe.close(), W.close(), window.removeEventListener("beforeunload", xt);
		}), n({
			hasBlockingWork: K,
			confirmLeave: vt,
			refresh: bt,
			loading: R
		}), (t, n) => (b(), u("section", Sr, [
			De.value ? (b(), c(E(a), {
				key: 0,
				title: De.value,
				type: "warning"
			}, null, 8, ["title"])) : ve.value ? (b(), c(E(a), {
				key: 1,
				title: "本机保存的待确认操作记录已损坏或不可用，请停止操作并联系管理员核验",
				type: "error"
			})) : Ve.value ? (b(), c(E(a), {
				key: 2,
				title: "检测到其他账号尚未确认的预测网格配置操作，当前账号不可覆盖，请切回原账号查询回执",
				type: "error"
			})) : l("", !0),
			ge.value ? (b(), c(E(A), {
				key: 3,
				kind: "failed",
				title: ge.value
			}, {
				action: D(() => [m(E(j), {
					loading: R.value || z.value,
					disabled: B.value || !!_e.value,
					onClick: bt
				}, {
					default: D(() => [...n[16] ||= [p("重试", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				_: 1
			}, 8, ["title"])) : l("", !0),
			V.value ? (b(), c(E(a), {
				key: 4,
				title: V.value,
				type: H.value
			}, null, 8, ["title", "type"])) : l("", !0),
			Be.value ? (b(), c(E(a), {
				key: 5,
				type: "warning",
				title: "原配置操作结果待确认"
			}, {
				action: D(() => [d("div", Cr, [m(E(j), {
					type: "warning",
					loading: B.value,
					disabled: !Ye.value || U.value,
					onClick: ht
				}, {
					default: D(() => [...n[17] ||= [p("查询原操作回执", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"]), Xe.value || U.value ? (b(), c(E(j), {
					key: 0,
					type: "warning",
					disabled: !Xe.value,
					onClick: gt
				}, {
					default: D(() => [...n[18] ||= [p("恢复原请求", -1)]]),
					_: 1
				}, 8, ["disabled"])) : l("", !0)])]),
				default: D(() => [p(w(Be.value.command.site_id) + " · " + w(Be.value.command.symbol) + " · " + w(Be.value.command.client_request_id) + " ", 1)]),
				_: 1
			})) : l("", !0),
			m(Tn, {
				loading: R.value,
				"hide-content": R.value,
				"min-height": "0px",
				class: "grid-loading-workspace"
			}, {
				default: D(() => [d("div", wr, [d("aside", Tr, [
					d("div", Er, [n[19] ||= d("strong", null, "币种配置", -1), d("span", null, w(Ne.value.length) + " 条", 1)]),
					oe.value.length > 1 ? (b(), c(E(me), {
						key: 0,
						modelValue: se.value,
						"onUpdate:modelValue": n[0] ||= (e) => se.value = e,
						"aria-label": "选择站点",
						disabled: K.value,
						onChange: it
					}, {
						default: D(() => [(b(!0), u(o, null, ae(oe.value, (e) => (b(), c(E(pe), {
							key: e.site_id,
							label: e.site_id,
							value: e.site_id
						}, null, 8, ["label", "value"]))), 128))]),
						_: 1
					}, 8, ["modelValue", "disabled"])) : l("", !0),
					je.value ? (b(), c(E(a), {
						key: 1,
						type: "error",
						title: je.value
					}, {
						action: D(() => [m(E(j), {
							link: "",
							type: "primary",
							disabled: K.value,
							onClick: bt
						}, {
							default: D(() => [...n[20] ||= [p("重试", -1)]]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					}, 8, ["title"])) : l("", !0),
					m(E(e), {
						modelValue: le.value,
						"onUpdate:modelValue": n[1] ||= (e) => le.value = e,
						clearable: "",
						placeholder: "搜索交易对",
						"aria-label": "搜索交易对"
					}, null, 8, ["modelValue"]),
					d("div", Dr, [(b(!0), u(o, null, ae(Ne.value, (e) => (b(), u("div", {
						key: e.symbol,
						class: te(["symbol-row", { active: e.symbol === O.value }])
					}, [
						d("button", {
							type: "button",
							class: "symbol-button",
							disabled: !e.configured && !Fe.value || K.value && e.symbol !== O.value,
							onClick: (t) => at(e.symbol)
						}, [m(E(ee), { symbol: e.symbol }, null, 8, ["symbol"])], 8, Or),
						e.configured ? (b(), c(E(he), {
							key: 1,
							"model-value": ut(e),
							disabled: dt(e),
							"aria-label": `${e.symbol} 开放配置`,
							onChange: (t) => ft(e, t)
						}, null, 8, [
							"model-value",
							"disabled",
							"aria-label",
							"onChange"
						])) : (b(), u("span", kr, "未配置")),
						e.symbol === O.value && Le.value ? (b(), u("small", Ar, "未保存")) : l("", !0)
					], 2))), 128)), !R.value && Oe.value && !Ne.value.length ? (b(), c(E(A), {
						key: 0,
						kind: "empty",
						title: "当前站点没有已授权的预测网格产品"
					})) : l("", !0)])
				]), d("main", jr, [M.value && N.value ? (b(), u("header", Mr, [d("div", null, [
					d("h2", null, w(M.value.symbol) + " · 预测网格", 1),
					d("p", Nr, "更新时间 " + w(Qe.value), 1),
					Pe.value || oe.value.length > 1 ? (b(), u("p", Pr, "当前站点：" + w(M.value.site_id), 1)) : l("", !0)
				]), d("div", Fr, [
					Pe.value ? (b(), c(E(j), {
						key: 0,
						disabled: !!_e.value || B.value,
						onClick: ct
					}, {
						default: D(() => [...n[21] ||= [p("取消新增", -1)]]),
						_: 1
					}, 8, ["disabled"])) : l("", !0),
					m(E(j), { onClick: n[2] ||= (e) => de.value = !0 }, {
						default: D(() => [...n[22] ||= [p("玩法说明", -1)]]),
						_: 1
					}),
					S.value ? (b(), c(E(j), {
						key: 1,
						type: "primary",
						loading: B.value,
						disabled: !He.value || !Le.value || qe.value,
						onClick: mt
					}, {
						default: D(() => [...n[23] ||= [p("保存配置", -1)]]),
						_: 1
					}, 8, ["loading", "disabled"])) : l("", !0)
				])])) : l("", !0), m(Tn, {
					loading: z.value && !R.value,
					"hide-content": z.value && !M.value,
					"min-height": "0px",
					class: "grid-config__detail"
				}, {
					default: D(() => [!R.value && !z.value && !M.value && !O.value && !ge.value ? (b(), c(E(A), {
						key: 0,
						kind: "empty",
						title: Fe.value ? "请选择币种填写配置，首次保存后保持关闭" : "当前账号暂无已配置的产品"
					}, null, 8, ["title"])) : !R.value && !z.value && !ge.value && Oe.value && !O.value ? (b(), c(E(A), {
						key: 1,
						kind: "empty",
						title: "请选择交易对查看配置"
					})) : M.value && N.value ? (b(), u(o, { key: 2 }, [Pe.value ? (b(), c(E(a), {
						key: 0,
						title: "请填写参数后保存，首次保存后保持关闭；确认配置后再单独开启。",
						type: "info"
					})) : l("", !0), d("div", Ir, [
						d("article", Lr, [n[28] ||= d("header", { class: "parameter-heading" }, [d("h3", null, "网格区间配置"), d("p", { class: "parameter-description" }, "网格区间由平台按币种统一设置，修改后自动用于该币种下的商户交易。")], -1), N.value.layout ? (b(), u(o, { key: 0 }, [m(E(ue), {
							"label-position": "top",
							class: "fields limit-fields",
							onSubmit: n[5] ||= k(() => {}, ["prevent"])
						}, {
							default: D(() => [m(E(F), { label: "纵向格子区间（USDT）" }, {
								label: D(() => [n[24] ||= p("纵向格子区间（USDT）", -1), m(On, {
									label: "纵向格子区间",
									content: "每个格子覆盖的价格区间宽度，最多保留 8 位小数。数值越大，每格覆盖的价格范围越宽；保存时会根据最新标记价检查安全范围。"
								})]),
								default: D(() => [m(Fn, {
									"input-component": E(e),
									modelValue: N.value.layout.price_band_width,
									"onUpdate:modelValue": n[3] ||= (e) => N.value.layout.price_band_width = e,
									disabled: !Ue.value,
									inputmode: "decimal",
									"aria-label": "纵向格子区间",
									onInput: pt
								}, {
									append: D(() => [...n[25] ||= [p("USDT", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								]), qe.value ? (b(), u("small", Rr, "精度不规范，最多保留 8 位小数")) : l("", !0)]),
								_: 1
							}), m(E(F), { label: "横向格子区间（秒）" }, {
								label: D(() => [n[26] ||= p("横向格子区间（秒）", -1), m(On, {
									label: "横向格子区间",
									content: "每列格子覆盖的时间长度，可填 1 至 10 秒整数；全部列连同起始等待时间不能超过 120 秒。"
								})]),
								default: D(() => [m(Fn, {
									"input-component": E(e),
									modelValue: N.value.layout.column_duration_seconds,
									"onUpdate:modelValue": n[4] ||= (e) => N.value.layout.column_duration_seconds = e,
									disabled: !Ue.value,
									inputmode: "numeric",
									min: "1",
									max: "10",
									step: "1",
									"aria-label": "横向格子区间",
									onInput: pt
								}, {
									append: D(() => [...n[27] ||= [p("秒", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								])]),
								_: 1
							})]),
							_: 1
						}), M.value.layout?.editable ? l("", !0) : (b(), c(E(a), {
							key: 0,
							type: "info",
							title: Pe.value ? "该币种已有公共网格区间，首次创建将直接沿用。" : "当前账号无法修改该币种全部受影响站点的公共网格区间，仅可查看。"
						}, null, 8, ["title"]))], 64)) : (b(), c(E(a), {
							key: 1,
							title: "当前接口未返回网格区间，请刷新后重试；暂不支持编辑网格区间。",
							type: "info"
						}))]),
						N.value.layout ? (b(), u("article", zr, [
							n[29] ||= d("header", { class: "parameter-heading" }, [d("h3", null, "价格精度"), d("p", { class: "parameter-description" }, "由平台按币种统一设置，保存后用于后续新订单。")], -1),
							m(E(ue), {
								"label-position": "top",
								class: "fields odds-fields",
								onSubmit: n[7] ||= k(() => {}, ["prevent"])
							}, {
								default: D(() => [m(E(F), { label: "价格小数位" }, {
									default: D(() => [m(Fn, {
										"input-component": E(e),
										modelValue: Ke.value,
										"onUpdate:modelValue": n[6] ||= (e) => Ke.value = e,
										min: "0",
										max: "8",
										step: "1",
										unit: "位",
										inputmode: "numeric",
										"aria-label": "价格小数位",
										disabled: !Ue.value,
										placeholder: (M.value.layout?.price_decimals ?? 0) > 8 ? `当前 ${M.value.layout.price_decimals} 位` : "请输入 0～8 的整数"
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
							n[30] ||= d("p", { class: "precision-note" }, "可设置 0～8 位，未配置时默认填入 3 位，保存后生效。按所选位数截断，不四舍五入；0 表示整数，旧订单保留原规则。", -1)
						])) : l("", !0),
						d("article", Br, [n[40] ||= d("header", { class: "parameter-heading" }, [d("h3", null, "赔率配置"), d("p", { class: "parameter-description" }, "命中概率由标记价、实时波动率及格子的价格和时间边界计算；格子赔率 = 目标返奖率 ÷ 命中概率")], -1), m(E(ue), {
							"label-position": "top",
							class: "fields odds-fields",
							onSubmit: n[11] ||= k(() => {}, ["prevent"])
						}, {
							default: D(() => [
								m(E(F), { label: "目标返奖率" }, {
									label: D(() => [n[31] ||= p("目标返奖率", -1), m(On, {
										label: "目标返奖率",
										content: "例如 97%：命中概率为 20% 时，计算赔率为 4.85x。"
									})]),
									default: D(() => [m(Fn, {
										"input-component": E(e),
										modelValue: P.value,
										"onUpdate:modelValue": n[8] ||= (e) => P.value = e,
										disabled: !He.value,
										inputmode: "decimal",
										"aria-label": "目标返奖率",
										onInput: pt
									}, {
										append: D(() => [...n[32] ||= [p("%", -1)]]),
										_: 1
									}, 8, [
										"input-component",
										"modelValue",
										"disabled"
									]), n[33] ||= d("small", null, "例如 97%：命中概率为 20% 时，计算赔率为 4.85x", -1)]),
									_: 1
								}),
								m(E(F), { label: "最低赔率" }, {
									label: D(() => [n[34] ||= p("最低赔率", -1), m(On, {
										label: "最低赔率",
										content: "当前币种报价允许的最低倍率。"
									})]),
									default: D(() => [m(Fn, {
										"input-component": E(e),
										modelValue: N.value.min_multiplier,
										"onUpdate:modelValue": n[9] ||= (e) => N.value.min_multiplier = e,
										step: "0.01",
										disabled: !Je.value,
										inputmode: "decimal",
										"aria-label": "最低赔率",
										onInput: pt
									}, {
										append: D(() => [...n[35] ||= [p("x", -1)]]),
										_: 1
									}, 8, [
										"input-component",
										"modelValue",
										"disabled"
									]), n[36] ||= d("small", null, "计算赔率不会低于此值", -1)]),
									_: 1
								}),
								m(E(F), { label: "最高赔率" }, {
									label: D(() => [n[37] ||= p("最高赔率", -1), m(On, {
										label: "最高赔率",
										content: "当前币种报价允许的最高倍率。原型中超过此值的格子不可下注，不强制压低赔率；实际是否可下注以当前格子报价为准。"
									})]),
									default: D(() => [m(Fn, {
										"input-component": E(e),
										modelValue: N.value.max_multiplier,
										"onUpdate:modelValue": n[10] ||= (e) => N.value.max_multiplier = e,
										step: "0.01",
										disabled: !Je.value,
										inputmode: "decimal",
										"aria-label": "最高赔率",
										onInput: pt
									}, {
										append: D(() => [...n[38] ||= [p("x", -1)]]),
										_: 1
									}, 8, [
										"input-component",
										"modelValue",
										"disabled"
									]), n[39] ||= d("small", null, "超过此值的格子不可下注，不强制压低赔率；以当前格子报价为准", -1)]),
									_: 1
								})
							]),
							_: 1
						})]),
						d("article", Vr, [d("header", Hr, [n[41] ||= d("h3", null, "下注限制", -1), d("p", Ur, w(M.value.symbol) + " 每个格子生成一笔独立订单，限制作用于该币种全部网格订单", 1)]), m(E(ue), {
							"label-position": "top",
							class: "fields limit-fields",
							onSubmit: n[14] ||= k(() => {}, ["prevent"])
						}, {
							default: D(() => [m(E(F), { label: "单笔最小额（USDT）" }, {
								label: D(() => [n[42] ||= p("单笔最小额（USDT）", -1), m(On, { label: "单笔最小额" })]),
								default: D(() => [m(Fn, {
									"input-component": E(e),
									modelValue: N.value.min_order_amount,
									"onUpdate:modelValue": n[12] ||= (e) => N.value.min_order_amount = e,
									disabled: !He.value,
									inputmode: "decimal",
									"aria-label": "单笔最小额",
									onInput: pt
								}, {
									append: D(() => [...n[43] ||= [p("USDT", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								])]),
								_: 1
							}), m(E(F), { label: "单笔最大额（USDT）" }, {
								label: D(() => [n[44] ||= p("单笔最大额（USDT）", -1), m(On, { label: "单笔最大额" })]),
								default: D(() => [m(Fn, {
									"input-component": E(e),
									modelValue: N.value.max_order_amount,
									"onUpdate:modelValue": n[13] ||= (e) => N.value.max_order_amount = e,
									disabled: !He.value,
									inputmode: "decimal",
									"aria-label": "单笔最大额",
									onInput: pt
								}, {
									append: D(() => [...n[45] ||= [p("USDT", -1)]]),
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
						S.value ? l("", !0) : (b(), c(E(a), {
							key: 1,
							title: "当前账号只有预测网格配置查看权限",
							type: "info"
						}))
					])], 64)) : l("", !0)]),
					_: 1
				}, 8, ["loading", "hide-content"])])])]),
				_: 1
			}, 8, ["loading", "hide-content"]),
			m(br, {
				modelValue: de.value,
				"onUpdate:modelValue": n[15] ||= (e) => de.value = e
			}, null, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-e75ca148"]]), Gr = [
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
], Kr = /^[A-Z0-9]{2,32}$/, qr = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Jr(e) {
	if (!e) throw Error("模板参数或版本无效");
}
function Yr(e, t) {
	Jr(qr(e) && Object.keys(e).length === t.length && t.every((t) => Object.hasOwn(e, t)));
}
function Xr(e) {
	return typeof e == "string" && /^(0|[1-9]\d*)$/.test(e) && e.length <= 19 && BigInt(e) <= 9223372036854775807n;
}
function Zr(e) {
	Yr(e, Gr.map(([e]) => e));
	let t = {};
	for (let [n] of Gr) t[n] = It(e[n], n.includes("multiplier") ? 2 : n.includes("amount") ? 8 : void 0);
	Jr(Rt(t.target_rtp, "0") > 0 && Rt(t.target_rtp, "1") < 0), Jr(Rt(t.min_multiplier, "1") >= 0 && Rt(t.max_multiplier, t.min_multiplier) >= 0), Jr(Rt(t.min_order_amount, "0") > 0 && Rt(t.max_order_amount, t.min_order_amount) >= 0);
	let n = (e, t) => {
		let [n, r = ""] = e.split(".");
		return BigInt(n + r.padEnd(t, "0"));
	};
	return Jr(n(t.max_order_amount, 8) * n(t.max_multiplier, 2) <= 9223372036854775807n * 100n), t;
}
function Qr(e, t) {
	Jr(qr(e));
	let n = "availability_version" in e || "enabled" in e;
	Yr(e, [
		"scope",
		"symbol",
		"global_version",
		"effective_from_ms",
		"parameters",
		"layout",
		...n ? ["availability_version", "enabled"] : []
	]), n && Jr(typeof e.enabled == "boolean" && Xr(e.availability_version));
	let r = n ? {
		enabled: e.enabled,
		availability_version: e.availability_version
	} : {};
	Jr(e.scope === "GLOBAL" && e.symbol === t && Kr.test(t) && Xr(e.global_version));
	let i = null;
	if (e.layout !== null) {
		let t = e.layout;
		Yr(t, [
			"version",
			"row_count",
			"column_count",
			"column_duration_seconds",
			"price_band_width",
			"price_decimals"
		]), Jr(Xr(t.version) && t.version !== "0" && typeof t.row_count == "string" && typeof t.column_count == "string" && typeof t.column_duration_seconds == "string"), Jr(t.price_decimals === null || typeof t.price_decimals == "number" && Number.isInteger(t.price_decimals) && t.price_decimals >= 0 && t.price_decimals <= 18), i = {
			version: t.version,
			row_count: t.row_count,
			column_count: t.column_count,
			column_duration_seconds: t.column_duration_seconds,
			price_band_width: It(t.price_band_width),
			price_decimals: t.price_decimals
		};
	}
	return e.global_version === "0" ? (Jr(e.parameters === null && e.effective_from_ms === null), {
		...r,
		scope: "GLOBAL",
		symbol: t,
		global_version: "0",
		effective_from_ms: null,
		parameters: null,
		layout: i
	}) : (Jr(Xr(e.effective_from_ms) && e.effective_from_ms !== "0" && i !== null), {
		...r,
		scope: "GLOBAL",
		symbol: t,
		global_version: e.global_version,
		effective_from_ms: e.effective_from_ms,
		parameters: Zr(e.parameters),
		layout: i
	});
}
function $r(e) {
	if (Jr(qr(e) && typeof e.symbol == "string" && Kr.test(e.symbol)), Jr(typeof e.client_request_id == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(e.client_request_id)), Jr(typeof e.reason == "string" && e.reason.trim() && !e.reason.includes("\0") && new TextEncoder().encode(e.reason).length <= 500), e.action === "set_enabled") {
		Yr(e, [
			"action",
			"symbol",
			"based_on_availability_version",
			"client_request_id",
			"reason",
			"enabled"
		]), Jr(typeof e.enabled == "boolean" && Xr(e.based_on_availability_version));
		return;
	}
	Jr(e.action === void 0 || e.action === "save_parameters");
	let t = [
		"symbol",
		"based_on_global_version",
		"client_request_id",
		"reason",
		"changes",
		..."action" in e ? ["action"] : []
	];
	if (qr(e) && "layout" in e) {
		t.push("layout", "based_on_layout_version"), Jr(Xr(e.based_on_layout_version) && qr(e.layout));
		let n = Object.keys(e.layout);
		Jr(n.length > 0 && n.every((e) => [
			"price_band_width",
			"column_duration_seconds",
			"price_decimals"
		].includes(e))), e.based_on_layout_version === "0" && Jr(n.length === 3), "price_decimals" in e.layout && Jr(typeof e.layout.price_decimals == "number" && Number.isInteger(e.layout.price_decimals) && e.layout.price_decimals >= 0 && e.layout.price_decimals <= 8), "column_duration_seconds" in e.layout && Jr(typeof e.layout.column_duration_seconds == "string" && /^(?:[1-9]|10)$/.test(e.layout.column_duration_seconds)), "price_band_width" in e.layout && Jr(Rt(It(e.layout.price_band_width, 8), "0") > 0);
	}
	Yr(e, t), Jr(Xr(e.based_on_global_version)), Zr(e.changes);
}
function ei(e, t, n, r) {
	let i = Qr(e, e.symbol), a = Zr(t), o = {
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
	return $r(o), o;
}
function ti(e, t) {
	if (!qr(e) || e.scope !== "GLOBAL" || e.symbol !== t.command.symbol || e.operation_status !== "SUCCEEDED" || !Xr(e.operation_id) || e.operation_id === "0" || typeof e.changed != "boolean" || !Xr(e.global_version)) return !1;
	if (t.command.action === "set_enabled") return e.enabled !== t.command.enabled || !Xr(e.availability_version) || !(Xr(e.effective_from_ms) || !e.changed && e.effective_from_ms === null) ? !1 : BigInt(e.availability_version) - BigInt(t.command.based_on_availability_version) === (e.changed ? 1n : 0n) && [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state));
	if (!Xr(e.effective_from_ms)) return !1;
	let n = BigInt(e.global_version) - BigInt(t.command.based_on_global_version);
	if (n < 0n || n > 1n) return !1;
	let r = 0n;
	return t.command.layout && (!Xr(e.layout_version) || (r = BigInt(e.layout_version) - BigInt(t.command.based_on_layout_version), r < 0n || r > 1n)) ? !1 : e.changed === n + r > 0n && (e.changed ? [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state)) : e.cache_state === "NOT_REQUIRED");
}
var ni = ht("grid.config.global.pending.v1", $r, ti), ri = {
	class: "grid-config mm-ui",
	"data-grid-config": "platform"
}, ii = { class: "pending-actions" }, ai = { class: "grid-layout" }, oi = { class: "symbol-panel" }, si = { class: "panel-heading" }, ci = { class: "symbol-list" }, li = ["disabled", "onClick"], ui = { class: "symbol-unconfigured" }, di = { class: "config-panel" }, fi = {
	key: 0,
	class: "config-heading"
}, pi = { class: "config-heading__actions" }, mi = {
	key: 1,
	class: "grid-config__parameters"
}, hi = { class: "parameter-card" }, gi = { class: "parameter-card" }, _i = { class: "parameter-heading" }, vi = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "GlobalGridConfig",
	setup(t, { expose: n }) {
		let i = Se().grid, h = i.globalTemplate, g = G(), _ = Te(), v = [{
			title: "赔率配置",
			fields: Gr.slice(0, 3)
		}, {
			title: "下注限制",
			fields: Gr.slice(3)
		}], ee = (e) => g.context.permissions.includes("*") || g.context.permissions.includes(e), y = s(() => g.context.operatorId), re = s(() => !!g.context.identityKey && /^[1-9]\d*$/.test(y.value) && ee("grid_config:read")), ie = s(() => re.value && ee("grid_config:save")), S = x([]), C = x(""), T = x(""), se = s(() => S.value.filter((e) => e.symbol.includes(T.value.trim().toUpperCase()))), O = oe(null), le = {
			target_rtp: "0.97",
			min_multiplier: "1.02",
			max_multiplier: "20",
			min_order_amount: "1",
			max_order_amount: "3000"
		}, M = x({ ...le }), N = x({
			price_band_width: "",
			column_duration_seconds: "",
			price_decimals: "3"
		}), P = x(!1), I = x(!1), de = x(!1), pe = x(""), L = x(!1), me = x(!1), R = oe(null), z = (e) => ({
			price_band_width: e.layout?.price_band_width ?? "",
			column_duration_seconds: e.layout?.column_duration_seconds ?? "",
			price_decimals: String(e.layout?.price_decimals ?? 3)
		}), B = s(() => !!O.value && (JSON.stringify(N.value) !== JSON.stringify(z(O.value)) || Gr.some(([e]) => M.value[e] !== (O.value?.parameters ?? le)[e]))), ge = s(() => !ie.value || I.value || !!R.value || me.value), V = 0, H;
		function _e() {
			try {
				let e = ni.pendingForActor(sessionStorage, y.value);
				R.value = e.pending ?? null, me.value = e.status === "foreign", me.value && (pe.value = "请切回原账号核对尚未确认的模板操作。");
			} catch {
				R.value = null, me.value = !0, pe.value = "无法读取待确认操作，请先核对原请求。";
			}
		}
		function ve() {
			return V++, H?.abort(), H = new AbortController(), V;
		}
		async function ye(e) {
			let t = ve();
			I.value = !0, de.value = !1, pe.value = "", C.value = e, O.value = null;
			try {
				let n = Qr(await h.detail(e, H.signal), e);
				if (t !== V) return;
				O.value = n, M.value = { ...n.parameters ?? le }, N.value = z(n);
				let r = S.value.find((t) => t.symbol === e);
				r && Object.assign(r, {
					configured: n.parameters !== null,
					enabled: n.enabled,
					availability_version: n.availability_version
				});
			} catch {
				t === V && (de.value = !0, pe.value = "读取平台模板失败，请重试。");
			} finally {
				t === V && (I.value = !1);
			}
		}
		async function U() {
			if (!re.value || B.value || I.value || (_e(), R.value || me.value)) return;
			let e = ve();
			I.value = !0, pe.value = "", de.value = !1;
			try {
				let [t, n] = await Promise.all([h.catalog(H.signal), i.gridConfigSymbols(H.signal)]);
				if (e !== V) return;
				let r = new Map(t.products.map((e) => [e.symbol, e]));
				S.value = [.../* @__PURE__ */ new Set([...n, ...r.keys()])].filter((e) => /^[A-Z0-9]{2,32}$/.test(e)).map((e) => r.get(e) ?? {
					symbol: e,
					configured: !1
				});
				let a = S.value.find((e) => e.symbol === C.value) ?? S.value[0];
				a && await ye(a.symbol);
			} catch {
				e === V && (de.value = !0, pe.value = "读取平台币种目录失败，请重试。");
			} finally {
				e === V && (I.value = !1);
			}
		}
		async function be() {
			if (I.value || R.value) return !1;
			if (!B.value) return !0;
			try {
				return await fe.confirm("放弃未保存的配置？", "离开配置"), !0;
			} catch {
				return !1;
			}
		}
		async function xe(e) {
			e !== C.value && await be() && await ye(e);
		}
		function W() {
			let e = O.value, t = z(e), n = {};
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
		async function Ce() {
			if (!(ge.value || !O.value)) {
				try {
					for (let [e, t] of Gr) if (!M.value[e].trim()) throw Error("请填写" + t);
					we(ei(O.value, M.value, Ht(), W()));
				} catch (e) {
					pe.value = e instanceof Error ? e.message : "请核对模板参数";
					return;
				}
				await Oe("save");
			}
		}
		function we(e) {
			let t = ni.captureSaveReview(y.value, e);
			R.value = ni.persistReviewedCommand(sessionStorage, t, y.value, e);
		}
		async function De(e, t) {
			if (!(ge.value || typeof t != "boolean" || !e.availability_version || !e.configured && t)) {
				try {
					we({
						action: "set_enabled",
						symbol: e.symbol,
						based_on_availability_version: e.availability_version,
						client_request_id: Ht(),
						reason: "通过总后台设置网格币种开关",
						enabled: t
					});
				} catch (e) {
					pe.value = e instanceof Error ? e.message : "无法保全开关操作";
					return;
				}
				await Oe("save");
			}
		}
		async function Oe(e) {
			if (_e(), I.value || !R.value || me.value || !ie.value) return;
			let t = R.value, n = V;
			I.value = !0, L.value = !1;
			try {
				let i = await ni.attemptPending(sessionStorage, t, e, (e, t) => e === "save" ? h.save(t) : h.receipt(t));
				if (n !== V) return;
				if (_e(), t.command.action === "set_enabled" && i.status === "success" && S.value.length) {
					let e = S.value.find((e) => e.symbol === t.command.symbol), n = {
						enabled: i.value.enabled,
						availability_version: i.value.availability_version
					};
					e && Object.assign(e, n), O.value?.symbol === t.command.symbol && (O.value = {
						...O.value,
						...n
					}), pe.value = "";
				} else i.status === "rejected" && i.journalCleared && S.value.length && t.command.action === "set_enabled" ? pe.value = i.error instanceof Error ? i.error.message : "开关未生效，请重新读取币种配置。" : i.status === "success" || i.status === "rejected" && i.journalCleared ? (i.status === "success" && r.success("保存成功"), I.value = !1, O.value = null, C.value = t.command.symbol, await U(), i.status === "rejected" && (pe.value = "保存未生效，请核对最新配置后再提交。")) : (L.value = e === "receipt" && on(i.error), pe.value = i.error instanceof Error ? "保存结果待确认：" + i.error.message + "。请先查询原操作回执。" : "保存结果待确认，请先查询原操作回执。");
			} catch {
				n === V && (pe.value = "保存结果待确认，请先查询原操作回执。");
			} finally {
				n === V && (I.value = !1);
			}
		}
		return ce(() => [
			y.value,
			g.context.identityKey,
			re.value,
			ie.value
		], () => {
			ve(), I.value = !1, O.value = null, S.value = [], C.value = "", pe.value = "", R.value = null, me.value = !1, re.value && U();
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(ve), Ee(be), n({
			confirmLeave: be,
			refresh: U
		}), (t, n) => (b(), u("section", ri, [
			pe.value ? (b(), c(E(a), {
				key: 0,
				title: pe.value,
				type: de.value ? "error" : "warning"
			}, f({ _: 2 }, [de.value ? {
				name: "action",
				fn: D(() => [m(E(j), {
					disabled: I.value,
					onClick: U
				}, {
					default: D(() => [...n[11] ||= [p("重新加载", -1)]]),
					_: 1
				}, 8, ["disabled"])]),
				key: "0"
			} : void 0]), 1032, ["title", "type"])) : l("", !0),
			re.value ? l("", !0) : (b(), c(E(a), {
				key: 1,
				title: "当前账号没有预测网格配置查询权限",
				type: "warning"
			})),
			R.value ? (b(), c(E(a), {
				key: 2,
				type: "warning",
				title: R.value.command.symbol + " 配置结果待确认"
			}, {
				action: D(() => [d("div", ii, [m(E(j), {
					disabled: I.value || !ie.value,
					onClick: n[0] ||= (e) => Oe("receipt")
				}, {
					default: D(() => [...n[12] ||= [p("查询原操作回执", -1)]]),
					_: 1
				}, 8, ["disabled"]), L.value ? (b(), c(E(j), {
					key: 0,
					disabled: I.value || !ie.value,
					onClick: n[1] ||= (e) => Oe("recover")
				}, {
					default: D(() => [...n[13] ||= [p("恢复原请求", -1)]]),
					_: 1
				}, 8, ["disabled"])) : l("", !0)])]),
				_: 1
			}, 8, ["title"])) : l("", !0),
			d("div", ai, [d("aside", oi, [
				d("div", si, [n[14] ||= d("strong", null, "币种配置", -1), d("span", null, w(se.value.length) + " 条", 1)]),
				m(E(e), {
					modelValue: T.value,
					"onUpdate:modelValue": n[2] ||= (e) => T.value = e,
					clearable: "",
					placeholder: "搜索交易对",
					"aria-label": "搜索交易对"
				}, null, 8, ["modelValue"]),
				d("div", ci, [(b(!0), u(o, null, ae(se.value, (e) => (b(), u("div", {
					key: e.symbol,
					class: te(["symbol-row", { active: e.symbol === C.value }])
				}, [d("button", {
					type: "button",
					class: "symbol-button",
					disabled: I.value || !!R.value,
					onClick: (t) => xe(e.symbol)
				}, [m(E(_), { symbol: e.symbol }, null, 8, ["symbol"]), d("span", ui, w(e.configured ? "已配置" : "待配置"), 1)], 8, li), m(E(he), {
					"model-value": e.enabled,
					disabled: ge.value || e.availability_version === void 0 || !e.enabled && !e.configured,
					"data-config-enabled": e.symbol,
					"aria-label": e.symbol + " 网格币种开关",
					title: !e.configured && !e.enabled ? "请先保存模板参数" : "立即设置币种开放状态",
					onChange: (t) => De(e, t)
				}, null, 8, [
					"model-value",
					"disabled",
					"data-config-enabled",
					"aria-label",
					"title",
					"onChange"
				])], 2))), 128))])
			]), d("main", di, [C.value ? (b(), u("header", fi, [d("div", null, [d("h2", null, w(C.value) + " · 预测网格", 1), n[15] ||= d("p", null, "平台模板", -1)]), d("div", pi, [m(E(j), { onClick: n[3] ||= (e) => P.value = !0 }, {
				default: D(() => [...n[16] ||= [p("玩法说明", -1)]]),
				_: 1
			}), ie.value ? (b(), c(E(j), {
				key: 0,
				type: "primary",
				disabled: ge.value || !O.value,
				loading: I.value,
				onClick: Ce
			}, {
				default: D(() => [...n[17] ||= [p("保存配置", -1)]]),
				_: 1
			}, 8, ["disabled", "loading"])) : l("", !0)])])) : l("", !0), m(Tn, {
				loading: I.value && !O.value,
				"hide-content": I.value && !O.value,
				"min-height": "0px",
				class: "grid-config__detail"
			}, {
				default: D(() => [!de.value && !O.value && !I.value ? (b(), c(E(A), {
					key: 0,
					kind: "empty",
					title: "请选择交易对查看配置"
				})) : l("", !0), O.value ? (b(), u("div", mi, [
					d("article", hi, [n[18] ||= d("header", { class: "parameter-heading" }, [d("h3", null, "网格区间配置"), d("p", { class: "parameter-description" }, "该币种的网格区间由平台统一设置。")], -1), m(E(ue), {
						class: "fields limit-fields",
						"label-position": "top",
						onSubmit: n[6] ||= k(() => {}, ["prevent"])
					}, {
						default: D(() => [m(E(F), { label: "纵向格子区间" }, {
							default: D(() => [m(Fn, {
								modelValue: N.value.price_band_width,
								"onUpdate:modelValue": n[4] ||= (e) => N.value.price_band_width = e,
								"input-component": E(e),
								unit: "USDT",
								disabled: ge.value
							}, null, 8, [
								"modelValue",
								"input-component",
								"disabled"
							])]),
							_: 1
						}), m(E(F), { label: "横向格子区间" }, {
							default: D(() => [m(Fn, {
								modelValue: N.value.column_duration_seconds,
								"onUpdate:modelValue": n[5] ||= (e) => N.value.column_duration_seconds = e,
								"input-component": E(e),
								unit: "秒",
								min: "1",
								max: "10",
								disabled: ge.value
							}, null, 8, [
								"modelValue",
								"input-component",
								"disabled"
							])]),
							_: 1
						})]),
						_: 1
					})]),
					d("article", gi, [n[19] ||= d("header", { class: "parameter-heading" }, [d("h3", null, "价格精度")], -1), m(E(ue), {
						class: "fields limit-fields",
						"label-position": "top",
						onSubmit: n[8] ||= k(() => {}, ["prevent"])
					}, {
						default: D(() => [m(E(F), { label: "价格小数位" }, {
							default: D(() => [m(Fn, {
								modelValue: N.value.price_decimals,
								"onUpdate:modelValue": n[7] ||= (e) => N.value.price_decimals = e,
								"input-component": E(e),
								unit: "位",
								min: "0",
								max: "8",
								disabled: ge.value
							}, null, 8, [
								"modelValue",
								"input-component",
								"disabled"
							])]),
							_: 1
						})]),
						_: 1
					})]),
					(b(), u(o, null, ae(v, (t, r) => d("article", {
						key: t.title,
						class: "parameter-card"
					}, [d("header", _i, [d("h3", null, w(t.title), 1)]), m(E(ue), {
						class: te(["fields", r === 0 ? "odds-fields" : "limit-fields"]),
						"label-position": "top",
						onSubmit: n[9] ||= k(() => {}, ["prevent"])
					}, {
						default: D(() => [(b(!0), u(o, null, ae(t.fields, ([t, n, r]) => (b(), c(E(F), {
							key: t,
							label: n
						}, {
							default: D(() => [m(Fn, {
								modelValue: M.value[t],
								"onUpdate:modelValue": (e) => M.value[t] = e,
								"input-component": E(e),
								unit: r,
								percentage: t === "target_rtp",
								step: r === "x" ? "0.01" : "1",
								disabled: ge.value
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
				])) : l("", !0)]),
				_: 1
			}, 8, ["loading", "hide-content"])])]),
			m(br, {
				modelValue: P.value,
				"onUpdate:modelValue": n[10] ||= (e) => P.value = e
			}, null, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-169c4c14"]]), yi = { class: "prediction-page prediction-table-page mm-ui" }, bi = { class: "prediction-page__header" }, xi = {
	class: "game-tabs",
	role: "group",
	"aria-label": "选择预测玩法"
}, Si = {
	class: "game-choice-icon",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, Ci = { class: "game-choice-content" }, wi = { class: "prediction-page__workspace" }, Ti = { class: "symbol-panel__heading" }, Ei = { class: "symbol-panel__list" }, Di = [
	"aria-pressed",
	"data-config-symbol",
	"disabled",
	"onClick"
], Oi = { class: "symbol-choice__top" }, ki = ["title"], Ai = {
	key: 1,
	class: "symbol-row__draft"
}, ji = { class: "config-content" }, Mi = {
	key: 0,
	class: "config-content__heading"
}, Ni = { class: "config-game-label" }, Pi = { "data-config-updated-at": "" }, Fi = {
	key: 0,
	class: "config-heading-actions"
}, Ii = ["title", "aria-label"], Li = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "index",
	setup(t) {
		let { predictionConfigurationList: n, predictionConfigurationSave: i } = Se().api, { symbols: f } = Se().api, h = Te(), g = we(), _ = x(""), v = x(!1), y = x([]), ie = x("UP_DOWN"), S = x("UP_DOWN"), T = Se().grid.globalTemplate ? vi : Wr, se = oe(), O = [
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
		], k = x(""), le = s(() => ct(g.perms, "prediction_config:lists")), M = x(""), N = oe(), P = s(() => N.value?.editingState), ue = s(() => {
			let e = P.value;
			return !e || e.target !== k.value || e.actor !== String(g.userInfo.id || "") || !le.value || !ct(g.perms, "prediction_config:edit") || e.saving ? null : de.value ? {
				text: "开关待核验",
				tone: "warning",
				detail: I.value?.error || "请使用原请求核验开关结果"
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
		}), F = 0, I = oe(), de = x(!1), fe = x(!1), pe;
		function L() {
			if (!pe) throw Error("请选择要调整的币种");
			return pe;
		}
		function me(e) {
			return !le.value || !ct(g.perms, "prediction_config:edit") || !e.configured || v.value || de.value || fe.value || !!(P.value?.saving || P.value?.pending);
		}
		function z(e) {
			return de.value ? "请先核验原操作" : me(e) ? "当前不可操作" : "立即设置该币种所有周期的开放状态";
		}
		function B(e, t) {
			typeof t != "boolean" || !e.game_type || me(e) || (pe = {
				action: "set_enabled",
				game_type: e.game_type,
				symbol: e.symbol,
				based_on_template_version: e.template_version,
				enabled: t
			}, I.value?.submit());
		}
		async function ge(e) {
			let t = await i(e), n = t.configuration;
			if (!n?.rules?.length || n.rules.some((t) => t.game_type !== "GAME_TYPE_" + e.game_type || t.symbol !== e.symbol) || n.symbol_enabled !== e.enabled || !/^[1-9]\d*$/.test(n.template_version)) throw Error("开关回执与当前操作不符，请核验原操作");
			return {
				...t,
				priorVersion: e.based_on_template_version
			};
		}
		function V(e) {
			let { configuration: t, priorVersion: n } = e;
			H(t, n), N.value?.appliedSwitch(n, t);
		}
		function H(e, t) {
			let n = e.rules[0], r = !1, i = y.value.map((i) => i.rules[0]?.symbol === n.symbol && i.rules[0].game_type === n.game_type ? (r = !0, BigInt(i.template_version) > BigInt(e.template_version) ? i : e) : i.template_version === t ? {
				...i,
				template_version: e.template_version
			} : i);
			!r && n.game_type === "GAME_TYPE_" + ie.value && i.push(e), y.value = i;
		}
		let _e = (e) => e === "GAME_TYPE_UP_DOWN" ? "UP_DOWN" : e === "GAME_TYPE_HIGH_LOW" ? "HIGH_LOW" : null, ve = (e) => e === "UP_DOWN" ? "涨跌预测" : e === "HIGH_LOW" ? "自选预测" : "--", ye = Ae, U = s(() => y.value.map((e, t) => {
			let n = e.rules[0], r = _e(n?.game_type) || ie.value || null, i = n?.symbol || "";
			return {
				row_key: r && i ? `${r}:${i}` : `empty:${t}`,
				configuration: e,
				game_type: r,
				symbol: i,
				enabled: it(e),
				configured: e.rules.length > 0,
				editable: !!(r && i && e.rules.length > 0),
				rule_count: e.rules.length,
				template_version: e.template_version,
				effective_version: e.effective_version,
				updated_at: ye(e.updated_at_ms)
			};
		}).sort((e, t) => e.game_type === t.game_type ? e.symbol.localeCompare(t.symbol) : (e.game_type || "").localeCompare(t.game_type || "")));
		function be(e) {
			let t = e.row_key === P.value?.target && P.value?.ready ? P.value.roomDurations : e.configuration ? at(e.configuration) : void 0;
			return t ? t.map((t) => je(t, e.game_type || void 0)).join(" · ") || "暂无房间" : e.directory_label;
		}
		let xe = x([]), W = x(!1), G = x(""), Ce = (e) => e.trim().toUpperCase(), Ee = 0, De;
		async function Oe() {
			if (!le.value) return;
			De?.abort(), De = new AbortController();
			let e = ++Ee;
			W.value = !0, G.value = "";
			try {
				let t = await f(De.signal);
				if (e !== Ee) return;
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
					let r = Ce(t.symbol);
					n.has(r) || n.set(r, {
						symbol: r,
						base_asset: typeof t.base_asset == "string" ? t.base_asset : "",
						quote_asset: typeof t.quote_asset == "string" ? t.quote_asset : ""
					});
				}
				xe.value = [...n.values()];
			} catch (t) {
				e === Ee && (G.value = Me(t));
			} finally {
				e === Ee && (W.value = !1);
			}
		}
		let ke = s(() => {
			let e = [...U.value], t = new Set(e.filter((e) => e.game_type === ie.value).map((e) => Ce(e.symbol)));
			for (let n of xe.value) t.has(n.symbol) || e.push({
				row_key: `${ie.value}:${n.symbol}`,
				configuration: null,
				game_type: ie.value,
				symbol: n.symbol,
				enabled: !1,
				configured: !1,
				editable: ct(g.perms, "prediction_config:edit") && !G.value,
				rule_count: 0,
				template_version: "未配置",
				effective_version: "未配置",
				updated_at: "未提供",
				directory_label: [n.base_asset, n.quote_asset].filter(Boolean).join(" / ") || "点击填写配置"
			});
			return st(e, xe.value.map((e) => e.symbol));
		}), Ne = s(() => {
			let e = M.value.trim().toUpperCase();
			return ke.value.filter((t) => (!ie.value || t.game_type === ie.value) && (!e || t.symbol.includes(e)));
		}), Pe = s(() => ke.value.find((e) => e.row_key === k.value)), Fe = s(() => (v.value || W.value) && !Pe.value), Ie = 0, Le, Re = async () => {
			if (!ct(g.perms, "prediction_config:lists")) {
				_.value = "没有玩法配置查询权限";
				return;
			}
			_.value = "", Le?.abort(), Le = new AbortController();
			let e = ++Ie, t = String(g.userInfo.id || "");
			v.value = !0;
			try {
				let r = await n({ game_type: ie.value || void 0 }, Le.signal);
				if (e !== Ie || t !== String(g.userInfo.id || "") || !le.value) return;
				if (!Array.isArray(r.configurations)) throw Error("配置列表格式异常，请重新加载");
				if (y.value = r.configurations, !ke.value.some((e) => e.row_key === k.value && e.editable)) {
					let e = ke.value.find((e) => e.configured && e.editable && e.game_type === ie.value);
					e ? await Be(e, !0) : k.value = "";
				}
			} catch (t) {
				e === Ie && (_.value = Me(t), y.value = []);
			} finally {
				e === Ie && (v.value = !1);
			}
		}, ze = async (e) => {
			if (!(S.value === e || fe.value || de.value) && !(S.value === "GRID" && se.value && !await se.value.confirmLeave())) {
				if (S.value !== "GRID" && (P.value?.dirty || P.value?.pending)) {
					r.warning("请先处理当前未保存修改或待确认操作");
					return;
				}
				if (F++, S.value = e, e === "GRID") {
					k.value = "";
					return;
				}
				ie.value = e, k.value = "", M.value = "", y.value = [], Re(), xe.value.length || Oe();
			}
		}, Be = async (e, t = !1) => {
			if (!t && (P.value?.saving || P.value?.pending || P.value?.dirty || fe.value || de.value)) {
				r.warning("请先处理当前未保存修改或待确认操作");
				return;
			}
			let n = String(g.userInfo.id || ""), i = ++F;
			if (!(!le.value || !e.editable || v.value && !t || _.value || !e.game_type || !e.symbol || k.value === e.row_key) && (k.value = e.row_key, await ee(), !(i !== F || k.value !== e.row_key || n !== String(g.userInfo.id || "") || !le.value))) return {
				selection: i,
				detail: await N.value?.open(e.game_type, e.symbol, t ? e.configuration ?? void 0 : void 0, !e.configured)
			};
		}, Ve = () => {
			if (S.value === "GRID") {
				se.value?.refresh();
				return;
			}
			F++, Re(), Oe();
		};
		return ce(() => [
			g.userInfo.id,
			le.value,
			ct(g.perms, "prediction_config:edit")
		], () => {
			F++, Ie++, Le?.abort(), v.value = !1;
		}, { flush: "sync" }), re(Ve), ne(() => {
			F++, Ie++, Le?.abort(), Ee++, De?.abort();
		}), (t, n) => (b(), u("section", yi, [
			d("header", bi, [d("div", xi, [(b(), u(o, null, ae(O, (e) => m(E(j), {
				key: e.value,
				type: S.value === e.value ? "primary" : void 0,
				"aria-pressed": S.value === e.value,
				"aria-label": e.label,
				onClick: (t) => ze(e.value)
			}, {
				default: D(() => [(b(), u("svg", Si, [e.value === "UP_DOWN" ? (b(), u(o, { key: 0 }, [n[4] ||= d("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1), n[5] ||= d("path", { d: "m16 12-4-4-4 4M12 16V8" }, null, -1)], 64)) : e.value === "HIGH_LOW" ? (b(), u(o, { key: 1 }, [n[6] ||= d("path", { d: "m9 9 5 12 1.8-5.2L21 14Z" }, null, -1), n[7] ||= d("path", { d: "M7.2 2.2 8 5.1M5.1 8l-2.9-.8M14 4.1 12 6M6 12l-1.9 2" }, null, -1)], 64)) : (b(), u(o, { key: 2 }, [n[8] ||= d("rect", {
					x: "3",
					y: "3",
					width: "18",
					height: "18",
					rx: "2"
				}, null, -1), n[9] ||= d("path", { d: "M9 3v18M15 3v18M3 9h18M3 15h18" }, null, -1)], 64))])), d("span", Ci, [d("strong", null, w(e.label), 1), d("small", null, w(e.description), 1)])]),
				_: 2
			}, 1032, [
				"type",
				"aria-pressed",
				"aria-label",
				"onClick"
			])), 64))])]),
			le.value ? (b(), c(bn, {
				key: 0,
				ref_key: "switchPanel",
				ref: I,
				action: "config.availability",
				target: "platform",
				permission: "prediction_config:edit",
				"automatic-reason": "通过总后台设置币种全周期开关",
				payload: L,
				send: ge,
				"hide-button": !!Pe.value || !de.value,
				"hide-success": "",
				"hide-pending-details": "",
				onPending: n[0] ||= (e) => de.value = e,
				onBusy: n[1] ||= (e) => fe.value = e,
				onSuccess: V
			}, null, 8, ["hide-button"])) : l("", !0),
			S.value !== "GRID" && _.value ? (b(), c(E(a), {
				key: 1,
				class: "config-alert",
				title: _.value,
				type: le.value ? "error" : "warning"
			}, {
				action: D(() => [m(E(j), {
					loading: v.value,
					onClick: Ve
				}, {
					default: D(() => [...n[10] ||= [p("重试", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			}, 8, ["title", "type"])) : l("", !0),
			S.value !== "GRID" && G.value ? (b(), c(E(a), {
				key: 2,
				class: "config-alert",
				title: `币种目录加载失败：${G.value}`,
				type: "error"
			}, {
				action: D(() => [m(E(j), {
					"aria-label": "重试币种目录",
					loading: W.value,
					onClick: Oe
				}, {
					default: D(() => [...n[11] ||= [p("重试币种目录", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			}, 8, ["title"])) : l("", !0),
			S.value !== "GRID" && le.value ? (b(), c(Tn, {
				key: 3,
				class: "prediction-page__loading-workspace",
				loading: Fe.value,
				"hide-content": Fe.value,
				"min-height": "0px"
			}, {
				default: D(() => [d("div", wi, [m(Tn, {
					as: "aside",
					loading: (v.value || W.value) && !Fe.value,
					"min-height": "0px",
					class: "symbol-panel",
					"aria-label": "交易对配置列表"
				}, {
					default: D(() => [
						d("div", Ti, [n[12] ||= d("strong", null, "币种配置", -1), d("span", null, w(Ne.value.length) + " 条", 1)]),
						m(E(e), {
							modelValue: M.value,
							"onUpdate:modelValue": n[2] ||= (e) => M.value = e,
							clearable: "",
							placeholder: "搜索交易对",
							"aria-label": "搜索交易对"
						}, null, 8, ["modelValue"]),
						d("div", Ei, [(b(!0), u(o, null, ae(Ne.value, (e) => (b(), u("div", {
							key: e.row_key,
							class: te(["symbol-row", { "is-active": k.value === e.row_key }])
						}, [
							d("button", {
								type: "button",
								class: "symbol-choice",
								"aria-pressed": k.value === e.row_key,
								"data-config-symbol": e.symbol,
								disabled: !e.editable || v.value || !!_.value,
								onClick: (t) => Be(e)
							}, [d("span", Oi, [m(E(h), { symbol: e.symbol }, null, 8, ["symbol"]), e.configured ? l("", !0) : (b(), c(E(R), {
								key: 0,
								size: "small",
								type: "info"
							}, {
								default: D(() => [...n[13] ||= [p("待首次配置", -1)]]),
								_: 1
							}))]), d("span", {
								class: "symbol-choice__periods",
								title: be(e)
							}, w(be(e)), 9, ki)], 8, Di),
							e.configured ? (b(), c(E(he), {
								key: 0,
								"data-config-enabled": e.symbol,
								"aria-label": `${e.symbol} 开放配置`,
								"model-value": e.enabled,
								disabled: me(e),
								title: z(e),
								onChange: (t) => B(e, t)
							}, null, 8, [
								"data-config-enabled",
								"aria-label",
								"model-value",
								"disabled",
								"title",
								"onChange"
							])) : l("", !0),
							k.value === e.row_key && P.value?.dirty ? (b(), u("span", Ai, "未保存")) : l("", !0)
						], 2))), 128)), !v.value && !W.value && !_.value && !G.value && !Ne.value.length ? (b(), c(E(A), {
							key: 0,
							kind: "empty",
							title: "暂无符合条件的交易对"
						})) : l("", !0)])
					]),
					_: 1
				}, 8, ["loading"]), d("main", ji, [Pe.value ? (b(), u("div", Mi, [d("div", null, [d("h2", null, [p(w(Pe.value.symbol) + " ", 1), d("span", Ni, " · " + w(ve(Pe.value.game_type)), 1)]), d("p", Pi, "更新时间 " + w(Pe.value.updated_at), 1)]), E(ct)(E(g).perms, "prediction_config:edit") ? (b(), u("div", Fi, [ue.value ? (b(), u("span", {
					key: 0,
					"data-config-save-feedback": "",
					class: te(["config-save-feedback", `config-save-feedback--${ue.value.tone}`]),
					role: "status",
					title: ue.value.detail || void 0,
					"aria-label": ue.value.detail ? `${ue.value.text}：${ue.value.detail}` : void 0
				}, w(ue.value.text), 11, Ii)) : l("", !0), m(E(j), {
					type: "primary",
					loading: P.value?.saving || fe.value,
					disabled: fe.value || !de.value && (!P.value || P.value.saving || !P.value.pending && !P.value.ready),
					onClick: n[3] ||= (e) => de.value ? I.value?.submit() : N.value?.saveConfig()
				}, {
					default: D(() => [p(w(de.value || P.value?.pending ? "核验原操作" : "保存配置"), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])])) : l("", !0)])) : l("", !0), k.value ? (b(), c(or, {
					key: 1,
					ref_key: "editRef",
					ref: N,
					inline: "",
					"external-save": "",
					onSuccess: H
				}, null, 512)) : !v.value && !W.value && !_.value ? (b(), c(E(A), {
					key: 2,
					kind: "empty",
					title: "请选择交易对查看配置"
				})) : l("", !0)])])]),
				_: 1
			}, 8, ["loading", "hide-content"])) : S.value === "GRID" ? (b(), c(C(E(T)), {
				key: 4,
				ref_key: "gridRef",
				ref: se,
				class: "grid-mode"
			}, null, 512)) : l("", !0)
		]));
	}
}), [["__scopeId", "data-v-473d5799"]]), Ri = 9223372036854775807n;
function zi(e) {
	return e == null ? "—" : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function J(e, t = !1) {
	return typeof e == "string" && /^(0|[1-9][0-9]*)$/.test(e) && e.length <= 19 && BigInt(e) <= Ri && (!t || e !== "0");
}
function Bi(e) {
	return typeof e == "number" ? Number.isSafeInteger(e) && e > 0 ? String(e) : null : J(e, !0) ? e : null;
}
function Vi(e) {
	return typeof e == "string" && e.length <= 256 && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(e);
}
function Y(e, t) {
	if (!Vi(e) || !Vi(t)) throw Error("INVALID_DECIMAL");
	let [n, r = ""] = e.split("."), [i, a = ""] = t.split("."), o = Math.max(r.length, a.length), s = BigInt(n + r.padEnd(o, "0")), c = BigInt(i + a.padEnd(o, "0"));
	return s === c ? 0 : s > c ? 1 : -1;
}
function Hi(e, t) {
	if (!J(e) || BigInt(e) > 8640000000000000n) return e == null ? "—" : zi(e);
	let n = new Date(Number(e));
	return Number.isNaN(n.getTime()) ? zi(e) : n.toLocaleString(t);
}
function X(e, t = 64, n = !1) {
	return typeof e == "string" && e.length > 0 && [...e].length <= t && e.trim() === e && !/[\u0000-\u001f\u007f]/.test(e) && (!n || /^[A-Z0-9][A-Z0-9._-]*$/.test(e));
}
//#endregion
//#region src/prediction-config/agent/utils/decimal.ts
var Ui = /^([+-]?)(\d*)(?:\.(\d*))?$/, Wi = /^([+-]?)(\d*\.?\d+)[eE]([+-]?\d+)$/, Gi = 1e3;
function Ki(e) {
	if (!/[eE]/.test(e)) return e;
	let t = e.match(Wi);
	if (!t) return null;
	let [, n, r, i] = t, a = Number(i);
	if (!Number.isSafeInteger(a) || Math.abs(a) > Gi) return null;
	let [o = "", s = ""] = r.split("."), c = `${o}${s}`, l = o.length + a;
	return l <= 0 ? `${n}0.${"0".repeat(Math.abs(l))}${c}` : l >= c.length ? `${n}${c}${"0".repeat(l - c.length)}` : `${n}${c.slice(0, l)}.${c.slice(l)}`;
}
function qi(e) {
	if (e == null || e === "") return null;
	let t = Ki(String(e).trim().replace(/,/g, ""));
	if (t == null) return null;
	let n = t.match(Ui);
	if (!n || !n[2] && !n[3]) return null;
	let [, r, i = "", a = ""] = n, o = i.replace(/^0+(?=\d)/, "") || "0", s = a.replace(/0+$/, ""), c = s ? `${o}.${s}` : o;
	return /^0(?:\.0*)?$/.test(c) ? "0" : r === "-" ? `-${c}` : c;
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/site-model.ts
var Ji = (e) => e.stored.game_type === "GAME_TYPE_HIGH_LOW" ? "HIGH_LOW" : "UP_DOWN", Yi = [
	"35",
	"40",
	"45",
	"60",
	"90"
], Z = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Q(e, t = "INVALID_SITE_CONFIGURATION") {
	if (!e) throw Error(t);
}
function Xi(e) {
	if (e && typeof e == "object") {
		Object.freeze(e);
		for (let t of Object.values(e)) Xi(t);
	}
	return e;
}
function Zi(e = globalThis.crypto) {
	Q(e && typeof e.getRandomValues == "function", "SECURE_RANDOM_UNAVAILABLE");
	let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	Q(t instanceof Uint8Array && t.length === 16, "SECURE_RANDOM_UNAVAILABLE"), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function Qi(e) {
	Q(Z(e) && Bi(e.operator_id) === e.operator_id && Bi(e.agent_id) === e.agent_id, "IDENTITY_UNCONFIRMED");
}
function $i(e) {
	Q(Z(e)), Qi(e.actor), Q(Array.isArray(e.sites) && e.sites.length <= 100);
	let t = /* @__PURE__ */ new Set();
	for (let n of e.sites) {
		Q(Z(n) && X(n.site_id, 128) && !t.has(n.site_id) && Array.isArray(n.games)), t.add(n.site_id), Q(n.games.length > 0 && n.games.length <= 2);
		let e = /* @__PURE__ */ new Set();
		for (let t of n.games) Q(Z(t) && ["UP_DOWN", "HIGH_LOW"].includes(String(t.game_type)) && !e.has(t.game_type) && Array.isArray(t.symbols) && t.symbols.length <= 100 && t.symbols.every((e) => X(e, 64, !0)) && new Set(t.symbols).size === t.symbols.length), e.add(t.game_type);
	}
}
function ea(e, t) {
	Q(Object.keys(e).every((e) => t.includes(e)));
}
function ta(e) {
	Q(Z(e) && X(e.site_id, 128) && ["GAME_TYPE_UP_DOWN", "GAME_TYPE_HIGH_LOW"].includes(String(e.game_type)) && X(e.symbol, 64, !0)), Q(J(e.version, !0) && J(e.based_on_public_version, !0) && typeof e.enabled == "boolean" && Array.isArray(e.overrides));
	let t = e.game_type === "GAME_TYPE_UP_DOWN";
	Q(e.overrides.length <= (t ? 5 : 100) && new Set(e.overrides.map((e) => e.duration_seconds)).size === e.overrides.length);
	for (let n of e.overrides) {
		Q(Z(n)), ea(n, [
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
		]), Q(n.game_type === e.game_type && n.symbol === e.symbol && (t ? Yi.includes(String(n.duration_seconds)) : J(n.duration_seconds, !0))), Q(!Object.hasOwn(n, "enabled") || typeof n.enabled == "boolean"), Q(Array.isArray(n.stake_tiers) && n.stake_tiers.length <= +!!t), t || ra(n);
		for (let e of n.stake_tiers) Q(Z(e)), ea(e, [
			"stake_tier_id",
			"enabled",
			"maximum_stake"
		]), Q(X(e.stake_tier_id) && (!Object.hasOwn(e, "enabled") || typeof e.enabled == "boolean") && (!Object.hasOwn(e, "maximum_stake") || Vi(e.maximum_stake)));
	}
}
function na(e, t, n, r) {
	Q(Z(e)), ta(e.stored);
	let i = e.stored, a = e.effective;
	Q(i.site_id === t && i.symbol === n && Z(a) && (!r || i.game_type === "GAME_TYPE_" + r));
	let o = i.game_type === "GAME_TYPE_UP_DOWN";
	Q(a.site_id === t && a.symbol === n && a.game_type === i.game_type), Q(J(a.public_version, !0) && a.site_version === i.version && a.based_on_public_version === i.based_on_public_version && typeof a.enabled == "boolean"), Q(Array.isArray(a.rules) && (o ? a.rules.length === 5 : a.rules.length > 0 && a.rules.length <= 100) && new Set(a.rules.map((e) => e.duration_seconds)).size === a.rules.length);
	let s = a.rules;
	for (let e of s) {
		if (Q(Z(e) && e.game_type === i.game_type && e.symbol === n && (o ? Yi.includes(String(e.duration_seconds)) : J(e.duration_seconds, !0)) && typeof e.enabled == "boolean"), Q(Array.isArray(e.stake_tiers)), !o) {
			Q(e.stake_tiers.length === 0), ra(e, !0);
			continue;
		}
		Q(e.bet_open_seconds === "30"), Q(e.stake_tiers.every((e) => Z(e) && X(e.stake_tier_id) && typeof e.enabled == "boolean" && typeof e.retired == "boolean"));
		let t = e.stake_tiers.filter((e) => !e.retired);
		Q(t.length === 1 && t[0].minimum_stake === "1" && Vi(t[0].maximum_stake));
		let r = i.overrides.find((t) => t.duration_seconds === e.duration_seconds);
		Q(!r?.stake_tiers.length || r.stake_tiers[0].stake_tier_id === t[0].stake_tier_id);
	}
	a.public_version === i.based_on_public_version && Q(i.overrides.every((e) => s.some((t) => t.duration_seconds === e.duration_seconds))), Q(Array.isArray(e.adjustments));
}
function ra(e, t = !1) {
	for (let n of [
		"fixed_odds",
		"minimum_stake",
		"maximum_stake"
	]) (t || Object.hasOwn(e, n)) && Q(Vi(e[n]) && Y(e[n], n === "fixed_odds" ? "1" : "0") > 0);
	e.minimum_stake !== void 0 && e.maximum_stake !== void 0 && Q(Y(e.minimum_stake, e.maximum_stake) <= 0);
}
function ia(e) {
	return na(e, e.stored.site_id, e.stored.symbol), Ji(e) === "HIGH_LOW" ? [...e.effective.rules].sort((e, t) => BigInt(e.duration_seconds) < BigInt(t.duration_seconds) ? -1 : 1).map((t) => {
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
	}) : Yi.map((t) => {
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
function aa(e, t, n, r, i) {
	let a = ia(e);
	Q(typeof n == "boolean" && X(r, 500) && X(i, 128), "INVALID_REASON"), Q(t.length === a.length && new Set(t.map((e) => e.duration_seconds)).size === a.length);
	let o = Ji(e), s = a.map((n) => {
		let r = t.find((e) => e.duration_seconds === n.duration_seconds);
		Q(r && r.stake_tier_id === n.stake_tier_id && typeof r.enabled == "boolean");
		let i = e.stored.overrides.find((e) => e.duration_seconds === n.duration_seconds);
		if (o === "HIGH_LOW") {
			ra(r, !0), Q(Y(r.fixed_odds, "2") < 0, "INVALID_ODDS");
			let e = { duration_seconds: n.duration_seconds };
			i ? i.enabled !== void 0 && (e.enabled = i.enabled) : e.enabled = r.enabled, r.enabled !== n.enabled && (e.enabled = r.enabled);
			for (let t of [
				"fixed_odds",
				"minimum_stake",
				"maximum_stake"
			]) i?.[t] !== void 0 && (e[t] = i[t]), r[t] !== n[t] && (e[t] = r[t]);
			return e;
		}
		Q(Vi(r.maximum_stake) && Y(r.maximum_stake, "1") >= 0, "INVALID_MAXIMUM");
		let a = { ...i?.stake_tiers[0] ?? { stake_tier_id: n.stake_tier_id } }, s = {
			duration_seconds: n.duration_seconds,
			...i?.enabled === void 0 ? {} : { enabled: i.enabled },
			stake_tiers: [a]
		};
		return r.enabled !== n.enabled && (s.enabled = r.enabled, a.enabled = r.enabled), r.maximum_stake !== n.maximum_stake && (a.maximum_stake = r.maximum_stake), s;
	});
	return Xi({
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
var oa = class {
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
function sa(e) {
	return e.stake_tiers.find((e) => !e.retired);
}
function ca(e) {
	return e?.kind !== void 0 || e?.config_site_id !== void 0;
}
function la(e) {
	return J(e?.operator_id, !0) ? ca(e) ? J(e.config_site_id) ? e.kind === "SITE" ? e.agent_id === "0" && J(e.config_site_id, !0) : e.kind === "MERCHANT" && J(e.agent_id, !0) && e.operator_id === e.agent_id : !1 : e.operator_id === e.agent_id : !1;
}
var ua = (e) => typeof e == "string" && /^(0|[1-9][0-9]{0,17})(\.[0-9]{1,18})?$/.test(e) && Y(e, "0") > 0;
function da(e, t, n, r) {
	return [
		e,
		t,
		n,
		r
	].every(ua) && Y(e, n) <= 0 && Y(n, r) <= 0 && Y(r, t) <= 0;
}
function fa(e, t) {
	Q(la(t), "IDENTITY_UNCONFIRMED"), Q(Z(e) && e.owner_agent_id === t.agent_id && ["GAME_TYPE_UP_DOWN", "GAME_TYPE_HIGH_LOW"].includes(String(e.game_type)) && X(e.symbol, 64, !0), "INVALID_OWNER_CONFIGURATION"), Q(J(e.public_version, !0) && J(e.owner_revision) && Array.isArray(e.rules) && e.rules.length > 0 && e.rules.length <= 100);
	let n = ca(t);
	Q(e.config_model === "SCOPED_OWNER_V1" === n, "CONFIGURATION_MODEL_MISMATCH"), n && (Q(e.config_site_id === t.config_site_id && J(e.revision, !0) && J(e.site_revision), "IDENTITY_UNCONFIRMED"), Q(e.revision === (t.kind === "SITE" ? e.site_revision : e.owner_revision)), Q(t.kind !== "SITE" || e.owner_revision === "0"), Q(t.config_site_id !== "0" || e.site_revision === "0"), Q(typeof e.effective_enabled == "boolean" && typeof e.can_enable == "boolean" && ["", "PARENT_CONSTRAINT_CHANGED"].includes(String(e.blocked_reason))), Q(e.symbol_available === void 0 || typeof e.symbol_available == "boolean"), Q(!e.can_enable || e.blocked_reason === "" && e.symbol_available !== !1));
	let r = n && e.blocked_reason === "PARENT_CONSTRAINT_CHANGED";
	Q(typeof e.enabled == "boolean" && typeof e.platform_enabled == "boolean");
	let i = e.game_type === "GAME_TYPE_UP_DOWN", a = /* @__PURE__ */ new Set();
	i && Q(e.rules.length === 5);
	for (let t of e.rules) {
		Q(Z(t) && Z(t.rule) && J(t.rule_epoch, !0) && typeof t.custom == "boolean");
		let n = t.rule;
		Q(typeof t.platform_enabled == "boolean" && typeof t.owner_enabled == "boolean" && n.enabled === (!r && e.enabled && t.platform_enabled && t.owner_enabled)), Q(i ? ua(t.platform_target_payout_rate) && ua(t.platform_maximum_odds) && t.platform_fixed_odds === "" && ua(n.target_payout_rate) && ua(n.maximum_odds) && (r || Y(n.target_payout_rate, t.platform_target_payout_rate) <= 0) && Y(n.target_payout_rate, "1") <= 0 && (r || Y(n.maximum_odds, t.platform_maximum_odds) <= 0) && Y(n.maximum_odds, "1") >= 0 : ua(t.platform_fixed_odds) && t.platform_target_payout_rate === "" && t.platform_maximum_odds === "" && ua(n.fixed_odds) && Y(n.fixed_odds, "1") > 0 && (r || Y(n.fixed_odds, t.platform_fixed_odds) <= 0)), Q(n.game_type === e.game_type && n.symbol === e.symbol && J(n.duration_seconds, !0) && !a.has(n.duration_seconds) && typeof n.enabled == "boolean" && Array.isArray(n.stake_tiers)), a.add(n.duration_seconds);
		let o = n;
		if (i) {
			Q(Yi.includes(n.duration_seconds) && n.bet_open_seconds === "30");
			let e = /* @__PURE__ */ new Set(), t = n.stake_tiers.filter((t) => (Q(Z(t) && X(t.stake_tier_id) && !e.has(t.stake_tier_id) && typeof t.retired == "boolean" && typeof t.enabled == "boolean"), e.add(t.stake_tier_id), !t.retired));
			Q(t.length === 1), o = t[0], Q(Z(o) && X(o.stake_tier_id) && typeof o.enabled == "boolean" && o.retired === !1), Q(Vi(n.target_payout_rate) && Vi(n.minimum_odds) && Vi(n.maximum_odds));
		} else Q(n.stake_tiers.length === 0 && Vi(n.fixed_odds));
		Q(ua(t.platform_minimum_stake) && ua(t.platform_maximum_stake) && ua(o.minimum_stake) && ua(o.maximum_stake) && Y(o.minimum_stake, o.maximum_stake) <= 0), Q(r || da(t.platform_minimum_stake, t.platform_maximum_stake, o.minimum_stake, o.maximum_stake));
	}
	n && Q(e.effective_enabled === e.rules.some((e) => e.rule.enabled));
}
function pa(e, t) {
	fa(e, t);
	let n = e.game_type === "GAME_TYPE_UP_DOWN";
	return e.rules.map((e) => {
		let t = e.rule, r = n ? sa(t) : t;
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
			stake_tier_id: n ? sa(t).stake_tier_id : "",
			based_rule_epoch: e.rule_epoch,
			minimum_stake: r.minimum_stake,
			maximum_stake: r.maximum_stake,
			platform_minimum: e.platform_minimum_stake,
			platform_maximum: e.platform_maximum_stake,
			enabled: t.enabled && (!n || sa(t).enabled),
			odds: n ? `${t.minimum_odds} ~ ${t.maximum_odds}` : t.fixed_odds,
			custom: e.custom
		};
	});
}
function ma(e, t, n, r, i, a = e.enabled) {
	let o = pa(e, t);
	Q(n.length === o.length && new Set(n.map((e) => e.duration_seconds)).size === o.length);
	let s = ca(t) && e.enabled && a === !1 && o.every((e) => {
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
	Q(X(r, 500) && X(i, 128), "INVALID_REASON");
	let c = [];
	for (let t of o) {
		let r = n.find((e) => e.duration_seconds === t.duration_seconds);
		Q(r && r.stake_tier_id === t.stake_tier_id && r.based_rule_epoch === t.based_rule_epoch && (s || da(t.platform_minimum, t.platform_maximum, r.minimum_stake, r.maximum_stake)), "INVALID_LIMITS"), Q(typeof r.owner_enabled == "boolean" && (r.owner_enabled === t.owner_enabled || !r.owner_enabled || t.platform_enabled), "PLATFORM_DISABLED");
		let i = e.game_type === "GAME_TYPE_UP_DOWN", a = i ? ["target_payout_rate", "maximum_odds"] : ["fixed_odds"];
		for (let e of a) Q(ua(r[e]) && (s || Y(r[e], t[`platform_${e}`]) <= 0), "INVALID_ODDS");
		Q(i ? Y(r.target_payout_rate, "1") < 0 && Y(r.maximum_odds, "1") >= 0 : Y(r.fixed_odds, "1") > 0 && Y(r.fixed_odds, "2") < 0, "INVALID_ODDS");
		let o = Y(r.minimum_stake, t.minimum_stake) !== 0 || Y(r.maximum_stake, t.maximum_stake) !== 0, l = a.some((e) => Y(r[e], t[e]) !== 0), u = r.owner_enabled !== t.owner_enabled;
		if (o || l || u) {
			let e = {
				duration_seconds: t.duration_seconds,
				stake_tier_id: t.stake_tier_id,
				based_rule_epoch: t.based_rule_epoch,
				minimum_stake: qi(r.minimum_stake),
				maximum_stake: qi(r.maximum_stake)
			};
			if (u && (e.enabled = r.owner_enabled), l) for (let t of a) e[t] = qi(r[t]);
			c.push(e);
		}
	}
	return Q(typeof a == "boolean" && (a === e.enabled || !a || (ca(t) ? e.can_enable : e.platform_enabled)), "PLATFORM_DISABLED"), Q(c.length > 0 || a !== e.enabled, "NO_CHANGES"), t.kind === "SITE" && a && !e.enabled && Q(c.length === 0, "SEPARATE_ENABLE"), {
		...t.kind === "SITE" && a && !e.enabled ? { based_on_public_version: e.public_version } : {},
		...a === e.enabled ? {} : { enabled: a },
		game_type: e.game_type === "GAME_TYPE_UP_DOWN" ? "UP_DOWN" : "HIGH_LOW",
		symbol: e.symbol,
		based_owner_revision: ca(t) ? e.revision : e.owner_revision,
		changes: c,
		client_request_id: i,
		reason: r
	};
}
var ha = class {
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
}, ga = [
	"35",
	"40",
	"45",
	"60",
	"90"
], _a = "prediction.agent.pending.v1", va = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function ya(e, t = "INVALID_CONFIGURATION") {
	if (!e) throw Error(t);
}
function ba(e) {
	ya(va(e)), ya(e.scope === "CONFIG_SCOPE_AGENT" && Bi(e.agent_id) === e.agent_id), ya(J(e.template_version) && J(e.agent_version) && X(e.effective_version, 256) && J(e.updated_at_ms)), ya(Array.isArray(e.rules) && e.rules.length === 5);
	let t = e.rules, n = t[0]?.symbol;
	ya(X(n, 64, !0)), ya(new Set(t.map((e) => e.duration_seconds)).size === 5);
	for (let e of t) ya(va(e) && e.game_type === "GAME_TYPE_UP_DOWN" && e.symbol === n && ga.includes(e.duration_seconds) && typeof e.enabled == "boolean"), ya(Array.isArray(e.stake_tiers) && e.stake_tiers.every((e) => va(e) && X(e.stake_tier_id) && typeof e.enabled == "boolean" && typeof e.retired == "boolean"));
}
function xa(e) {
	return ba(e), e.rules[0].symbol;
}
function Sa(e, t) {
	ya(Object.keys(e).length === t.length && Object.keys(e).every((e) => t.includes(e)), "PENDING_CORRUPT");
}
function Ca(e) {
	ya(va(e), "PENDING_CORRUPT"), Sa(e, [
		"client_request_id",
		"reason",
		"based_on_template_version",
		"based_on_agent_version",
		"game_type",
		"symbol",
		"agent_override"
	]), ya(X(e.client_request_id, 128) && X(e.reason, 500) && J(e.based_on_template_version) && J(e.based_on_agent_version) && e.game_type === "UP_DOWN" && X(e.symbol, 64, !0), "PENDING_CORRUPT");
	let t = e.agent_override;
	ya(va(t), "PENDING_CORRUPT"), Sa(t, ["enabled", "overrides"]), ya(typeof t.enabled == "boolean" && Array.isArray(t.overrides) && t.overrides.length === 5, "PENDING_CORRUPT");
	let n = t.overrides;
	ya(new Set(n.map((e) => e.duration_seconds)).size === 5, "PENDING_CORRUPT");
	for (let e of n) {
		ya(va(e), "PENDING_CORRUPT"), Sa(e, [
			"duration_seconds",
			"enabled",
			"stake_tiers"
		]), ya(ga.includes(e.duration_seconds) && typeof e.enabled == "boolean" && Array.isArray(e.stake_tiers) && e.stake_tiers.length === 1, "PENDING_CORRUPT");
		let t = e.stake_tiers[0];
		ya(va(t), "PENDING_CORRUPT"), Sa(t, [
			"stake_tier_id",
			"enabled",
			"maximum_stake"
		]), ya(X(t.stake_tier_id) && t.enabled === e.enabled && Vi(t.maximum_stake) && Y(t.maximum_stake, "1") >= 0, "PENDING_CORRUPT");
	}
	ya(t.enabled === n.some((e) => e.enabled), "PENDING_CORRUPT");
}
function wa(e) {
	if (e && typeof e == "object") {
		Object.freeze(e);
		for (let t of Object.values(e)) wa(t);
	}
	return e;
}
function Ta(e) {
	let t = e.getItem(_a);
	if (t === null) return null;
	ya(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return ya(va(n), "PENDING_CORRUPT"), Sa(n, [
		"schema",
		"operator_id",
		"agent_id",
		"body",
		"attempted",
		"attempt"
	]), ya(n.schema === 1 && Bi(n.operator_id) === n.operator_id && Bi(n.agent_id) === n.agent_id && typeof n.attempted == "boolean" && Number.isSafeInteger(n.attempt) && Number(n.attempt) >= 0 && n.attempted === Number(n.attempt) > 0, "PENDING_CORRUPT"), Ca(n.body), wa(n);
}
var Ea = (e, t) => !!e && e.operator_id === t.operator_id && e.agent_id === t.agent_id && JSON.stringify(e.body) === JSON.stringify(t.body);
function Da(e, t) {
	Ea(Ta(e), t) && e.removeItem(_a);
}
function Oa(e, t, n, r) {
	try {
		ya(va(e) && va(e.receipt)), ba(e.configuration), ya(e.configuration.agent_id === r && e.configuration.rules[0].symbol === t.symbol);
		let i = e.receipt;
		return ya([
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
		].every((e) => typeof i[e] == "string")), ya(X(i.operation_id, 256) && X(i.trace_id, 256) && J(i.created_at_ms) && J(i.completed_at_ms)), ya(i.client_request_id === t.client_request_id && i.operator_id === n && i.source_service === "agent_admin" && i.result === "OPERATION_RESULT_SUCCEEDED" && i.reason === t.reason), !0;
	} catch {
		return !1;
	}
}
function ka(e) {
	return va(e) ? [
		"INVALID_ARGUMENT",
		"UNAUTHENTICATED",
		"PERMISSION_DENIED",
		"NOT_FOUND",
		"CONFLICT"
	].includes(String(e.error_code)) ? !0 : va(e.response) && [
		401,
		403,
		422
	].includes(Number(e.response.status)) : !1;
}
var Aa = /* @__PURE__ */ new WeakMap();
function ja(e, t, n) {
	let r = Aa.get(e);
	if (r) return ya(Ea(r.pending, t), "PENDING_EXISTS"), r.promise;
	let i = Ta(e);
	ya(Ea(i, t), "PENDING_CHANGED");
	let a = i.attempted, o = i.attempt + 1;
	ya(Number.isSafeInteger(o), "ATTEMPT_LIMIT"), e.setItem(_a, JSON.stringify({
		...i,
		attempted: !0,
		attempt: o
	}));
	let s = Ta(e);
	ya(s?.attempt === o && Ea(s, t), "PERSISTENCE_UNAVAILABLE");
	let c = Promise.resolve().then(async () => {
		try {
			let r = await n(t.body);
			return Ea(Ta(e), t) ? Oa(r, t.body, t.operator_id, t.agent_id) ? (Da(e, t), {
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
			let r = Ta(e);
			if (!Ea(r, t)) return {
				status: "superseded",
				error: n
			};
			let i = va(n) && n.client_request_id !== void 0 && n.client_request_id !== t.body.client_request_id;
			return !a && r.attempt === o && !i && ka(n) ? (Da(e, t), {
				status: "rejected",
				error: n
			}) : {
				status: "unknown",
				error: n
			};
		}
	}).finally(() => {
		Aa.get(e)?.promise === c && Aa.delete(e);
	});
	return Aa.set(e, {
		pending: t,
		promise: c
	}), c;
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/owner-mutation.ts
function Ma(e) {
	Q(la(e), "IDENTITY_UNCONFIRMED");
}
var Na = "prediction.owner.pending.v1";
function Pa(e, t, n = []) {
	Q(t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => t.includes(e) || n.includes(e)), "PENDING_CORRUPT");
}
function Fa(e) {
	Q(Z(e), "PENDING_CORRUPT"), Pa(e, [
		"game_type",
		"symbol",
		"based_owner_revision",
		"changes",
		"client_request_id",
		"reason"
	], ["enabled", "based_on_public_version"]), Q(e.based_on_public_version === void 0 || e.enabled === !0 && J(e.based_on_public_version, !0), "PENDING_CORRUPT"), Q(e.enabled === void 0 || typeof e.enabled == "boolean", "PENDING_CORRUPT"), Q(["UP_DOWN", "HIGH_LOW"].includes(String(e.game_type)) && X(e.symbol, 64, !0) && X(e.client_request_id, 128) && X(e.reason, 500) && J(e.based_owner_revision), "PENDING_CORRUPT"), Q(Array.isArray(e.changes) && (e.changes.length > 0 || e.enabled !== void 0) && e.changes.length <= 100 && new Set(e.changes.map((e) => e.duration_seconds)).size === e.changes.length, "PENDING_CORRUPT");
	for (let t of e.changes) Q(Z(t)), Pa(t, [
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
	]), Q(t.enabled === void 0 || typeof t.enabled == "boolean", "PENDING_CORRUPT"), e.game_type === "UP_DOWN" ? (Q(t.fixed_odds === void 0, "PENDING_CORRUPT"), (t.target_payout_rate !== void 0 || t.maximum_odds !== void 0) && Q(ua(t.target_payout_rate) && Y(t.target_payout_rate, "1") <= 0 && ua(t.maximum_odds) && Y(t.maximum_odds, "1") >= 0, "PENDING_CORRUPT")) : (Q(t.target_payout_rate === void 0 && t.maximum_odds === void 0, "PENDING_CORRUPT"), t.fixed_odds !== void 0 && Q(ua(t.fixed_odds) && Y(t.fixed_odds, "1") > 0, "PENDING_CORRUPT")), Q(J(t.duration_seconds, !0) && J(t.based_rule_epoch, !0) && (e.game_type === "UP_DOWN" ? Yi.includes(t.duration_seconds) && X(t.stake_tier_id) : t.stake_tier_id === ""), "PENDING_CORRUPT"), Q(ua(t.minimum_stake) && ua(t.maximum_stake) && Y(t.minimum_stake, t.maximum_stake) <= 0, "PENDING_CORRUPT");
}
function Ia(e) {
	let t = e.getItem(Na);
	if (t === null) return null;
	Q(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return Q(Z(n)), Pa(n, [
		"schema",
		"operator_id",
		"agent_id",
		"body",
		"attempted",
		"attempt"
	], ["config_site_id", "kind"]), Ma(n), Q(n.schema === (ca(n) ? "scoped-owner-v1" : "owner-v1") && typeof n.attempted == "boolean" && Number.isSafeInteger(n.attempt) && Number(n.attempt) >= 0 && n.attempted === Number(n.attempt) > 0, "PENDING_CORRUPT"), Fa(n.body), Xi(n);
}
var La = (e, t) => !!e && e.operator_id === t.operator_id && e.agent_id === t.agent_id && e.config_site_id === t.config_site_id && e.kind === t.kind && e.schema === t.schema && JSON.stringify(e.body) === JSON.stringify(t.body);
function Ra(e, t, n) {
	Ma(t), Fa(n), Q(Ia(e) === null, "PENDING_EXISTS");
	let r = {
		schema: ca(t) ? "scoped-owner-v1" : "owner-v1",
		operator_id: t.operator_id,
		agent_id: t.agent_id,
		...ca(t) ? {
			config_site_id: t.config_site_id,
			kind: t.kind
		} : {},
		body: JSON.parse(JSON.stringify(n)),
		attempted: !1,
		attempt: 0
	};
	return e.setItem(Na, JSON.stringify(r)), Q(La(Ia(e), r), "PERSISTENCE_UNAVAILABLE"), Xi(r);
}
function za(e, t) {
	La(Ia(e), t) && e.removeItem(Na);
}
function Ba(e, t) {
	try {
		if (ca(t)) return Va(e, t);
		Q(Z(e) && Z(e.receipt)), fa(e.configuration, t);
		let n = t.body, r = e.configuration, i = e.receipt;
		Q(r.symbol === n.symbol && r.game_type === "GAME_TYPE_" + n.game_type && BigInt(r.owner_revision) === BigInt(n.based_owner_revision) + 1n), n.enabled !== void 0 && Q(r.enabled === n.enabled);
		for (let e of n.changes) {
			let t = r.rules.find((t) => t.rule.duration_seconds === e.duration_seconds);
			Q(t && t.rule_epoch === e.based_rule_epoch), e.enabled !== void 0 && Q(t.owner_enabled === e.enabled);
			for (let n of [
				"target_payout_rate",
				"maximum_odds",
				"fixed_odds"
			]) e[n] !== void 0 && Q(Y(t.rule[n], e[n]) === 0);
			let i = n.game_type === "UP_DOWN" ? sa(t.rule) : t.rule;
			Q(("stake_tier_id" in i ? i.stake_tier_id : "") === e.stake_tier_id && Y(i.minimum_stake, e.minimum_stake) === 0 && Y(i.maximum_stake, e.maximum_stake) === 0);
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
		].every((e) => typeof i[e] == "string")), Q(X(i.operation_id, 256) && X(i.trace_id, 256) && X(i.target_id, 256) && J(i.created_at_ms) && J(i.completed_at_ms)), Q(i.operator_id === t.operator_id && i.client_request_id === n.client_request_id && i.reason === n.reason && i.source_service === "agent_admin"), Q(i.result === "OPERATION_RESULT_SUCCEEDED" && i.error_code === "" && i.action === "ADMIN_ACTION_OWNER_CONFIG_PUBLISH" && i.capability === "prediction.owner.config.publish" && i.target_type === "owner_config"), !0;
	} catch {
		return !1;
	}
}
function Va(e, t) {
	Q(Z(e) && Z(e.stored) && Z(e.receipt));
	let n = e.stored, r = e.receipt, i = t.body;
	Q(Z(n.key) && n.key.configSiteId === t.config_site_id && n.key.ownerAgentId === t.agent_id && n.key.gameType === i.game_type && n.key.symbol === i.symbol), Q(J(n.revision, !0) && BigInt(n.revision) === BigInt(i.based_owner_revision) + 1n && J(n.basedPublicVersion, !0) && J(n.basedSiteRevision)), i.based_on_public_version !== void 0 && Q(n.basedPublicVersion === i.based_on_public_version), Q(n.basedSiteRevision === "0" == (t.kind === "SITE" || t.config_site_id === "0")), Q(typeof n.disabled == "boolean" && (i.enabled === void 0 || n.disabled === !i.enabled)), Q(Array.isArray(n.overrides) && n.overrides.length > 0 && n.overrides.length <= 100);
	let a = /* @__PURE__ */ new Map();
	for (let e of n.overrides) {
		Q(Z(e) && Z(e.key) && e.key.gameType === i.game_type && e.key.symbol === i.symbol && Number.isSafeInteger(e.key.durationSeconds) && Number(e.key.durationSeconds) > 0);
		let t = String(e.key.durationSeconds);
		Q(!a.has(t) && typeof e.enabled == "boolean" && J(e.basedRuleEpoch, !0) && Z(e.bounds) && Z(e.odds)), Q(ua(e.bounds.minimum) && ua(e.bounds.maximum) && Y(e.bounds.minimum, e.bounds.maximum) <= 0), i.game_type === "UP_DOWN" ? Q(Yi.includes(t) && X(e.stakeTierId) && ua(e.odds.targetPayoutRate) && Y(e.odds.targetPayoutRate, "1") <= 0 && ua(e.odds.maximumOdds) && Y(e.odds.maximumOdds, "1") >= 0 && e.odds.fixedOdds === void 0) : Q(e.stakeTierId === "" && ua(e.odds.fixedOdds) && Y(e.odds.fixedOdds, "1") > 0 && e.odds.targetPayoutRate === void 0 && e.odds.maximumOdds === void 0), a.set(t, e);
	}
	for (let e of i.changes) {
		let t = a.get(e.duration_seconds);
		Q(t && Z(t.bounds) && Z(t.odds) && t.stakeTierId === e.stake_tier_id && t.basedRuleEpoch === e.based_rule_epoch && (e.enabled === void 0 || t.enabled === e.enabled)), Q(Y(String(t.bounds.minimum), e.minimum_stake) === 0 && Y(String(t.bounds.maximum), e.maximum_stake) === 0);
		for (let [n, r] of [
			["target_payout_rate", "targetPayoutRate"],
			["maximum_odds", "maximumOdds"],
			["fixed_odds", "fixedOdds"]
		]) e[n] !== void 0 && Q(Y(String(t.odds[r]), e[n]) === 0);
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
	].every((e) => typeof r[e] == "string")), Q(X(r.operation_id, 256) && X(r.trace_id, 256) && typeof r.target_id == "string" && /^[a-f0-9]{64}$/.test(r.target_id) && J(r.created_at_ms) && J(r.completed_at_ms)), Q(r.operator_id === t.operator_id && r.client_request_id === i.client_request_id && r.reason === i.reason && r.source_service === "agent_admin"), Q(r.result === "OPERATION_RESULT_SUCCEEDED" && r.error_code === "" && r.action === "ADMIN_ACTION_SCOPED_CONFIG_PUBLISH" && r.target_type === "scoped_owner_config" && r.capability === "prediction." + (t.kind === "SITE" ? "site" : "owner") + ".config.publish");
	let o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(r.after_json), (e) => e.charCodeAt(0)))), s = (e) => Array.isArray(e) ? e.map(s) : Z(e) ? Object.fromEntries(Object.keys(e).sort().map((t) => [t, s(e[t])])) : e;
	return Q(JSON.stringify(s(o)) === JSON.stringify(s(n))), !0;
}
var Ha = /* @__PURE__ */ new WeakMap();
function Ua(e, t, n) {
	let r = Ha.get(e);
	if (r) return Q(La(r.pending, t), "PENDING_EXISTS"), r.promise;
	let i = Ia(e);
	Q(La(i, t), "PENDING_CHANGED");
	let a = i.attempted, o = i.attempt + 1;
	Q(Number.isSafeInteger(o), "ATTEMPT_LIMIT"), e.setItem(Na, JSON.stringify({
		...i,
		attempted: !0,
		attempt: o
	}));
	let s = Ia(e);
	Q(s?.attempt === o && La(s, t), "PERSISTENCE_UNAVAILABLE");
	let c = Promise.resolve().then(async () => {
		try {
			let r = await n(t.body);
			return La(Ia(e), t) ? Ba(r, t) ? (za(e, t), {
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
			let r = Ia(e);
			if (!La(r, t)) return {
				status: "superseded",
				error: n
			};
			let i = ut(n, t.body.client_request_id), s = !a && i !== "unverified" && ka(n);
			return r.attempt === o && (i === "rejected" || s) ? (za(e, t), {
				status: "rejected",
				error: n
			}) : {
				status: "unknown",
				error: n
			};
		}
	}).finally(() => {
		Ha.get(e)?.promise === c && Ha.delete(e);
	});
	return Ha.set(e, {
		pending: t,
		promise: c
	}), c;
}
async function Wa(e, t, n, r) {
	let i = await Ua(e, t, n);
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
var Ga = "grid.config.pending.v1", Ka = /^(0|[1-9]\d*)(?:\.(\d+))?$/, qa = /^[1-9]\d*$/, Ja = /^[A-Z0-9]{2,32}$/, Ya = [
	"site_id",
	"symbol",
	"based_on_layout_version",
	"based_on_site_version",
	"client_request_id",
	"reason",
	"changes"
], Xa = [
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
], Za = [
	"based_on_config_id",
	"based_on_default_version",
	"based_on_default_resolution_epoch"
], Qa = [
	"price_band_width",
	"column_duration_seconds",
	"price_decimals"
], $a = [
	"enabled",
	"target_rtp",
	"min_multiplier",
	"max_multiplier",
	"min_order_amount",
	"max_order_amount"
];
function eo(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function $(e, t = "INVALID_GRID_CONFIGURATION") {
	if (!e) throw Error(t);
}
function to(e, t) {
	$(Object.keys(e).length === t.length && Object.keys(e).every((e) => t.includes(e)), "PENDING_CORRUPT");
}
function no(e, t) {
	$(typeof e == "string" && e.length <= 128 && Ka.test(e), "INVALID_DECIMAL");
	let [n, r = ""] = e.split("."), i = n.replace(/^0+(?=\d)/, ""), a = r.replace(/0+$/, "");
	return $(t === void 0 || a.length <= t, "INVALID_DECIMAL"), a ? i + "." + a : i;
}
function ro(e) {
	let [t, n = ""] = no(e).split(".");
	return {
		whole: t,
		fraction: n
	};
}
function io(e, t) {
	let n = ro(e), r = ro(t);
	if (n.whole.length !== r.whole.length) return n.whole.length > r.whole.length ? 1 : -1;
	if (n.whole !== r.whole) return n.whole > r.whole ? 1 : -1;
	let i = Math.max(n.fraction.length, r.fraction.length), a = n.fraction.padEnd(i, "0"), o = r.fraction.padEnd(i, "0");
	return a === o ? 0 : a > o ? 1 : -1;
}
function ao(e, t) {
	let { whole: n, fraction: r } = ro(e), i = n + r, a = n.length + t, o;
	o = a <= 0 ? "0." + "0".repeat(-a) + i : a >= i.length ? i + "0".repeat(a - i.length) : i.slice(0, a) + "." + i.slice(a);
	let [s, c = ""] = o.split("."), l = s.replace(/^0+(?=\d)/, "") || "0", u = c.replace(/0+$/, "");
	return u ? l + "." + u : l;
}
function oo(e) {
	let t = no(e);
	return $(io(t, "0") > 0 && io(t, "1") <= 0, "INVALID_RTP"), ao(t, 2);
}
function so(e) {
	let t = no(e);
	return $(io(t, "0") > 0 && io(t, "100") < 0, "INVALID_RTP"), ao(t, -2);
}
function co(e = globalThis.crypto) {
	$(e && typeof e.getRandomValues == "function", "SECURE_RANDOM_UNAVAILABLE");
	let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	$(t instanceof Uint8Array && t.length === 16, "SECURE_RANDOM_UNAVAILABLE"), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function lo(e) {
	return $(typeof e == "string" && qa.test(e) && io(e, "25") <= 0, "INVALID_LAYOUT_DURATION"), e;
}
function uo(e, t) {
	let n = no(e, t);
	return $(io(n, "0") > 0, "INVALID_LAYOUT_WIDTH"), n;
}
function fo(e) {
	return $(e === null || typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 18, "INVALID_LAYOUT_PRECISION"), e;
}
function po(e) {
	return $(typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 8, "INVALID_LAYOUT_PRECISION"), e;
}
function mo(e, t) {
	t != null && $((no(e).split(".")[1] ?? "").length <= t, "INVALID_LAYOUT_PRECISION");
}
function ho(e, t) {
	$(5 + (Number(e) + 1) * Number(t) <= 30, "INVALID_LAYOUT_HORIZON");
}
function go(e) {
	return $(eo(e), "INVALID_GRID_LAYOUT"), to(e, [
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
	].every((e) => typeof e == "string" && e.length <= 128 && qa.test(e)), "INVALID_GRID_LAYOUT"), $(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_LAYOUT"), $(typeof e.editable == "boolean", "INVALID_GRID_LAYOUT"), $(Array.isArray(e.affected_site_ids) && e.affected_site_ids.every((e) => typeof e == "string" && e.length > 0 && e.length <= 64 && e.trim() === e), "INVALID_GRID_LAYOUT"), $(new Set(e.affected_site_ids).size === e.affected_site_ids.length && (!e.editable || e.affected_site_ids.length > 0), "INVALID_GRID_LAYOUT"), {
		row_count: e.row_count,
		column_count: e.column_count,
		column_duration_seconds: e.column_duration_seconds,
		price_band_width: uo(e.price_band_width),
		..."price_decimals" in e ? { price_decimals: fo(e.price_decimals) } : {},
		effective_from_ms: e.effective_from_ms,
		editable: e.editable,
		affected_site_ids: [...e.affected_site_ids]
	};
}
function _o(e) {
	$(eo(e), "INVALID_GRID_CONFIGURATION"), to(e, [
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
		..."config_id" in e ? Xa : [],
		...gt.filter((t) => t in e),
		..."availability_version" in e ? ["availability_version"] : []
	]), $(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "INVALID_GRID_CONFIGURATION"), $(typeof e.symbol == "string" && Ja.test(e.symbol), "INVALID_GRID_CONFIGURATION"), $([e.layout_version, e.site_version].every((e) => typeof e == "string" && qa.test(e)), "INVALID_GRID_CONFIGURATION"), $(typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms), "INVALID_GRID_CONFIGURATION"), $(typeof e.enabled == "boolean", "INVALID_GRID_CONFIGURATION");
	let t = {
		site_id: e.site_id,
		symbol: e.symbol,
		layout_version: e.layout_version,
		site_version: e.site_version,
		effective_from_ms: e.effective_from_ms,
		enabled: e.enabled,
		target_rtp: no(e.target_rtp),
		min_multiplier: no(e.min_multiplier, 2),
		max_multiplier: no(e.max_multiplier, 2),
		min_order_amount: no(e.min_order_amount, 8),
		max_order_amount: no(e.max_order_amount, 8)
	};
	if ($(io(t.target_rtp, "0") > 0 && io(t.target_rtp, "1") <= 0, "INVALID_GRID_CONFIGURATION"), $(io(t.min_multiplier, "1") >= 0 && io(t.max_multiplier, t.min_multiplier) >= 0, "INVALID_GRID_CONFIGURATION"), $(io(t.min_order_amount, "0") > 0 && io(t.max_order_amount, t.min_order_amount) >= 0, "INVALID_GRID_CONFIGURATION"), "config_id" in e) {
		for (let n of [
			"config_id",
			"default_config_id",
			"default_version",
			"default_resolution_epoch"
		]) $(typeof e[n] == "string" && qa.test(e[n]) && io(e[n], "9223372036854775807") <= 0), t[n] = e[n];
		$(typeof e.requested_agent_id == "string" && /^(0|[1-9][0-9]*)$/.test(e.requested_agent_id) && io(e.requested_agent_id, "9223372036854775807") <= 0), $(e.agent_id === null || e.agent_id === e.requested_agent_id && e.agent_id !== "0"), t.requested_agent_id = e.requested_agent_id, t.agent_id = e.agent_id;
		for (let n of [
			"inherited",
			"default_enabled",
			"effective_enabled"
		]) $(typeof e[n] == "boolean"), t[n] = e[n];
		for (let n of [
			"default_target_rtp",
			"default_min_order_amount",
			"default_max_order_amount"
		]) t[n] = no(e[n]);
	}
	return "availability_version" in e && ($(typeof e.availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.availability_version) && io(e.availability_version, "9223372036854775807") <= 0), t.availability_version = e.availability_version), Object.assign(t, St(e, no)), "layout" in e && (t.layout = go(e.layout)), t;
}
function vo(e, t, n) {
	let r = _o(e);
	return $(r.site_id === t && r.symbol === n, "INVALID_GRID_TARGET"), r;
}
function yo(e, t, n, r, i, a = !1) {
	let o = _o(e), s = _o(t);
	$(o.site_id === s.site_id && o.symbol === s.symbol, "INVALID_GRID_TARGET"), $(typeof n == "string" && n.length <= 500 && n.trim().length > 0 && !n.includes("\0"), "INVALID_REASON"), $(typeof r == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(r), "INVALID_REQUEST_ID"), $(o.config_id && o.default_version && o.default_resolution_epoch, "CONFIG_IDENTITY_REQUIRED"), $(Xa.every((e) => o[e] === s[e]), "INVALID_GRID_TARGET"), $(JSON.stringify(St(o, no)) === JSON.stringify(St(s, no)), "INVALID_GRID_TARGET");
	let c = {};
	for (let e of $a) o[e] !== s[e] && (c[e] = s[e]);
	for (let e of Qa) o.layout?.[e] !== s.layout?.[e] && ($(a && o.layout?.editable && s.layout, "FIELD_FORBIDDEN"), c[e] = s.layout[e]);
	if (o.requested_agent_id !== "0" && !(c.enabled === !1 && Object.keys(c).length === 1) && ($(!s.enabled || o.default_enabled, "PLATFORM_LIMIT"), $(io(s.target_rtp, o.default_target_rtp) <= 0 && io(s.min_order_amount, o.default_min_order_amount) >= 0 && io(s.max_order_amount, o.default_max_order_amount) <= 0, "PLATFORM_LIMIT")), Qa.some((e) => e in c)) {
		let e = o.layout;
		"price_decimals" in c && po(c.price_decimals), mo(s.layout.price_band_width, s.layout.price_decimals), uo(c.price_band_width ?? e.price_band_width, 18);
		let t = lo(c.column_duration_seconds ?? e.column_duration_seconds);
		$(io(e.row_count, "10000") <= 0 && io(e.column_count, "10000") <= 0 && Number(e.row_count) * Number(e.column_count) <= 1e4, "INVALID_GRID_LAYOUT"), ho(e.column_count, t);
	}
	if (!i && ("min_multiplier" in c || "max_multiplier" in c)) throw Error("FIELD_FORBIDDEN");
	return $(Object.keys(c).length > 0, "EMPTY_CHANGES"), {
		site_id: o.site_id,
		symbol: o.symbol,
		based_on_layout_version: o.layout_version,
		based_on_site_version: o.site_version,
		based_on_config_id: o.config_id,
		...o.requested_agent_id === "0" && c.enabled === !0 && o.availability_version !== void 0 ? { based_on_availability_version: o.availability_version } : {},
		...Ct(o) ? { based_on_global_version: Ct(o) } : {},
		based_on_default_version: o.default_version,
		based_on_default_resolution_epoch: o.default_resolution_epoch,
		client_request_id: r,
		reason: n,
		changes: c
	};
}
function bo(e) {
	if ($(eo(e), "PENDING_CORRUPT"), to(e, [
		...Ya,
		..."based_on_config_id" in e ? Za : [],
		..."based_on_global_version" in e ? ["based_on_global_version"] : [],
		..."based_on_availability_version" in e ? ["based_on_availability_version"] : []
	]), "based_on_availability_version" in e && $(typeof e.based_on_availability_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_availability_version) && io(e.based_on_availability_version, "9223372036854775807") <= 0 && eo(e.changes) && e.changes.enabled === !0, "PENDING_CORRUPT"), "based_on_global_version" in e && $(typeof e.based_on_global_version == "string" && /^(0|[1-9][0-9]*)$/.test(e.based_on_global_version) && io(e.based_on_global_version, "9223372036854775807") <= 0, "PENDING_CORRUPT"), "based_on_config_id" in e) for (let t of Za) $(typeof e[t] == "string" && qa.test(e[t]) && io(e[t], "9223372036854775807") <= 0, "PENDING_CORRUPT");
	$(typeof e.site_id == "string" && e.site_id.length > 0 && e.site_id.length <= 64 && e.site_id.trim() === e.site_id, "PENDING_CORRUPT"), $(typeof e.symbol == "string" && Ja.test(e.symbol), "PENDING_CORRUPT"), $(typeof e.based_on_layout_version == "string" && qa.test(e.based_on_layout_version), "PENDING_CORRUPT"), $(typeof e.based_on_site_version == "string" && qa.test(e.based_on_site_version), "PENDING_CORRUPT"), $(typeof e.client_request_id == "string" && /^[A-Za-z0-9_-]{8,64}$/.test(e.client_request_id), "PENDING_CORRUPT"), $(typeof e.reason == "string" && e.reason.length <= 500 && e.reason.trim().length > 0 && !e.reason.includes("\0"), "PENDING_CORRUPT"), $(eo(e.changes) && Object.keys(e.changes).length > 0 && Object.keys(e.changes).every((e) => [...$a, ...Qa].includes(e)), "PENDING_CORRUPT");
	for (let [t, n] of Object.entries(e.changes)) t === "enabled" ? $(typeof n == "boolean", "PENDING_CORRUPT") : t === "price_decimals" ? po(n) : t === "price_band_width" ? uo(n, 18) : t === "column_duration_seconds" ? lo(n) : no(n, t.includes("order_amount") ? 8 : t.includes("multiplier") ? 2 : void 0);
}
function xo(e) {
	if (e && typeof e == "object") {
		Object.freeze(e);
		for (let t of Object.values(e)) xo(t);
	}
	return e;
}
function So(e, t) {
	return !!e && JSON.stringify(e) === JSON.stringify(t);
}
function Co(e) {
	let t = e.getItem(Ga);
	if (t === null) return null;
	$(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return $(eo(n), "PENDING_CORRUPT"), to(n, [
		"schema",
		"operator_id",
		"command"
	]), $(n.schema === 1 && typeof n.operator_id == "string" && qa.test(n.operator_id), "PENDING_CORRUPT"), bo(n.command), xo(n);
}
function wo(e, t, n) {
	$(qa.test(t), "IDENTITY_UNCONFIRMED"), $(Co(e) === null, "PENDING_EXISTS"), bo(n);
	let r = {
		schema: 1,
		operator_id: t,
		command: JSON.parse(JSON.stringify(n))
	};
	e.setItem(Ga, JSON.stringify(r));
	let i = Co(e);
	return $(So(i, r), "PERSISTENCE_UNAVAILABLE"), i;
}
function To(e, t) {
	return $(qa.test(e), "IDENTITY_UNCONFIRMED"), bo(t), xo({
		operator_id: e,
		command: structuredClone(t)
	});
}
function Eo(e, t, n, r) {
	return bo(t.command), bo(r), $(t.operator_id === n && JSON.stringify(t.command) === JSON.stringify(r), "STALE_CONFIRMATION"), wo(e, t.operator_id, t.command);
}
function Do(e, t) {
	let n = Co(e);
	return n ? n.operator_id === t ? {
		status: "bound",
		pending: n
	} : {
		status: "foreign",
		pending: n
	} : { status: "none" };
}
function Oo(e, t) {
	return eo(e) ? e.operation_status === "SUCCEEDED" && typeof e.operation_id == "string" && qa.test(e.operation_id) && e.site_id === t.command.site_id && e.symbol === t.command.symbol && typeof e.layout_version == "string" && qa.test(e.layout_version) && typeof e.site_version == "string" && qa.test(e.site_version) && typeof e.effective_from_ms == "string" && /^\d+$/.test(e.effective_from_ms) && typeof e.changed == "boolean" && [
		"PENDING",
		"DONE",
		"NOT_REQUIRED"
	].includes(String(e.cache_state)) : !1;
}
function ko(e) {
	return eo(e) && e.error_code === "RECEIPT_UNCONFIRMED" && e.operation_status === "UNKNOWN";
}
async function Ao(e, t, n, r) {
	$(So(Co(e), t), "PENDING_CHANGED");
	try {
		let i = await r(n === "recover" ? "save" : n, structuredClone(t.command));
		return Oo(i, t) ? (So(Co(e), t) && e.removeItem(Ga), {
			status: "success",
			value: i
		}) : {
			status: "unknown",
			error: /* @__PURE__ */ Error("INVALID_RECEIPT")
		};
	} catch (r) {
		if ((eo(r) ? r.operation_status : void 0) === "FAILED" && (n === "save" || n === "recover" && eo(r) && r.error_code === "VERSION_CONFLICT")) {
			let n = So(Co(e), t);
			return n && e.removeItem(Ga), {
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
var jo = class {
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
function Mo(e, t) {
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
function No(e, t, n = !1) {
	return Po(e.filter((e) => n || e.default_enabled).map((e) => ({
		...e,
		configured: !0
	})), t);
}
function Po(e, t, n = (e) => !!e.enabled) {
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = e.trim().toUpperCase();
		r.has(t) || r.set(t, r.size);
	}
	return [...e].sort((e, t) => Number(n(t)) - Number(n(e)) || (r.get(e.symbol) ?? 2 ** 53 - 1) - (r.get(t.symbol) ?? 2 ** 53 - 1) || e.symbol.localeCompare(t.symbol));
}
//#endregion
//#region src/prediction-config/agent/views/grid/config/index.vue?vue&type=script&setup=true&lang.ts
var Fo = {
	class: "grid-config",
	"data-grid-config": "agent"
}, Io = { class: "pending-actions" }, Lo = { class: "grid-layout" }, Ro = { class: "symbol-panel" }, zo = { class: "panel-heading" }, Bo = { class: "symbol-list" }, Vo = ["disabled", "onClick"], Ho = {
	key: 0,
	class: "symbol-unconfigured"
}, Uo = { key: 2 }, Wo = { class: "config-panel" }, Go = { class: "config-heading" }, Ko = { "data-config-updated-at": "" }, qo = { key: 0 }, Jo = { class: "config-heading__actions" }, Yo = {
	key: 0,
	class: "parameter-description"
}, Xo = {
	key: 0,
	class: "parameter-card",
	"data-price-precision": ""
}, Zo = { class: "parameter-heading" }, Qo = { class: "parameter-description" }, $o = { class: "fields" }, es = { class: "parameter-card" }, ts = { class: "parameter-heading" }, ns = { class: "parameter-description" }, rs = { class: "fields odds-fields" }, is = { key: 0 }, as = { key: 1 }, os = { class: "parameter-card" }, ss = { class: "parameter-heading" }, cs = { class: "parameter-description" }, ls = { class: "fields limit-fields" }, us = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "index",
	props: { actor: {} },
	setup(t, { expose: n }) {
		let { t: i, te: f, locale: h } = De(), g = (e, t) => i(`predictionPages.gridConfig.${e}`, t), { initializeGridSite: _, initializeGridMerchant: v, gridConfigSymbols: ee, gridConfigCatalog: y, gridConfigReceipt: re, gridConfigSite: ie, saveGridConfig: S } = Ce().grid, C = Te(), oe = t, T = s(() => oe.actor?.kind === "SITE"), se = () => Mo(sessionStorage, oe.actor), O = we(), k = (e) => O.perms.includes("*") || O.perms.includes(e), le = s(() => k("prediction_config:lists") && (!T.value || O.userInfo.can_manage_prediction_config === !0 && oe.actor?.operator_id === String(O.userInfo.id))), M = le, N = s(() => {
			let e = String(O.userInfo.id || "");
			return /^[1-9]\d*$/.test(e) ? e : "";
		}), P = s(() => `${N.value}:${O.token ?? ""}:${oe.actor?.kind ?? ""}:${oe.actor?.tenant_id ?? ""}:${oe.actor?.config_site_id ?? ""}`), ue = x([]), F = x(""), I = x(""), de = x(""), L = x(null), R = x(null), z = x(""), B = x("通过预测网格配置页面保存配置"), ge = x(!1), V = x(!1), H = x(!1), _e = x(!1), ve = x(!1), ye = x(), U = s(() => ye.value?.() ?? ""), be = x(), xe = s(() => be.value?.() ?? ""), W = x("info"), G = x(null), Se = x(!1), Oe = x(""), ke = x(!1), Ae = new jo(), je = new jo(), Me = new jo(), Ne, Pe = 0, Fe = s(() => le.value ? N.value ? "" : g("operatorUnknown") : g("readDenied")), Ie = s(() => ue.value.find((e) => e.site_id === F.value)), Le = s(() => T.value && Ie.value?.can_edit_limits === !0), Re = x([]), ze = x(!1), Be = s(() => No(Ie.value?.products ?? [], Re.value, T.value)), Ve = s(() => {
			let e = de.value.trim().toUpperCase();
			return Be.value.filter((t) => !e || t.symbol.includes(e));
		}), K = s(() => {
			if (!L.value || !R.value) return !1;
			try {
				return oo(L.value.target_rtp) !== z.value || [
					"enabled",
					"min_multiplier",
					"max_multiplier",
					"min_order_amount",
					"max_order_amount"
				].some((e) => L.value[e] !== R.value[e]);
			} catch {
				return !0;
			}
		}), He = s(() => G.value ? G.value.operator_id === N.value ? "bound" : "foreign" : "none"), Ue = s(() => He.value === "bound" ? G.value : null), We = s(() => He.value === "foreign"), Ge = s(() => K.value || !!G.value || ve.value), Ke = s(() => le.value && M.value && !!Ie.value?.can_edit && !!N.value && !!L.value && !G.value && !Se.value && !_e.value && !ve.value), qe = s(() => !!Ue.value && le.value && M.value && ue.value.some((e) => e.site_id === Ue.value.command.site_id && e.can_edit)), Je = s(() => qe.value && V.value && !H.value && !_e.value && !ve.value && !Se.value && !ke.value && Oe.value === JSON.stringify(Ue.value));
		function Ye(e) {
			let t = e, n = t?.error_code || t?.message, r = `predictionPages.gridConfig.errors.${n}`;
			if (n && /^[A-Z0-9_]+$/.test(n) && f(r)) return i(r);
			let a = t?.message;
			return [a && !(h.value === "en-US" && /\p{Script=Han}/u.test(a)) ? a : g("requestFailed"), t?.error_code].filter(Boolean).join(" · ");
		}
		let Xe = s(() => {
			let e = [L.value?.effective_from_ms, L.value?.layout?.effective_from_ms].filter((e) => typeof e == "string" && /^[1-9][0-9]*$/.test(e)).reduce((e, t) => BigInt(e) > BigInt(t) ? e : t, "0");
			return e === "0" ? g("notProvided") : Hi(e, h.value);
		});
		function Ze(e) {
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
			return e.sites.filter((e) => !T.value || e.site_id === oe.actor?.config_site_id).map((e) => ({
				...e,
				products: e.products.filter((e) => T.value || e.default_enabled)
			}));
		}
		function Qe() {
			try {
				let e = Do(se(), N.value);
				G.value = e.pending ?? null, Se.value = !1;
			} catch {
				Se.value = !0, G.value = null;
			}
		}
		function $e() {
			return `${P.value}:${F.value}:${I.value}`;
		}
		function et() {
			je.close(), L.value = null, R.value = null, z.value = "", B.value = "通过预测网格配置页面保存配置", _e.value = !1;
		}
		async function tt(e) {
			if (V.value = !1, Ae.close(), Me.close(), Oe.value = "", et(), ue.value = [], Re.value = [], ze.value = !1, F.value = "", I.value = "", de.value = "", ye.value = void 0, be.value = void 0, Qe(), Fe.value || Se.value) return;
			let t = Ae.next(P.value);
			H.value = !0;
			try {
				if (T.value) {
					if (!_ || !oe.actor?.config_site_id) throw Error("SITE_UNAVAILABLE");
					Ue.value || await _(oe.actor.config_site_id, t.signal);
				} else await v(t.signal);
				if (!t.current(P.value)) return;
				let [n, r] = await Promise.allSettled([y(t.signal), ee(t.signal)]);
				if (!t.current(P.value)) return;
				if (r.status === "fulfilled" && Array.isArray(r.value) && r.value.every((e) => typeof e == "string") ? Re.value = r.value : ze.value = !0, n.status === "rejected") throw n.reason;
				ue.value = Ze(n.value), V.value = !0;
				let i = Ue.value ?? (e ? { command: e } : null), a = i && ue.value.some((e) => e.site_id === i.command.site_id) ? i.command.site_id : ue.value[0]?.site_id || "";
				F.value = a;
				let o = ue.value.find((e) => e.site_id === a), s = i && i.command.site_id === a && o?.products.some((e) => e.symbol === i.command.symbol) ? i.command.symbol : Be.value.find((e) => e.configured)?.symbol || "";
				I.value = s, s && (Ne = it());
			} catch (e) {
				t.current(P.value) && (ye.value = () => Ye(e));
			} finally {
				t.current(P.value) && (H.value = !1);
			}
		}
		function nt(e) {
			Ge.value || (et(), F.value = e, I.value = Be.value.find((e) => e.configured)?.symbol || "", I.value && (Ne = it()));
		}
		function rt(e) {
			e === I.value || Ge.value || !Ie.value?.products.some((t) => t.symbol === e) || (et(), I.value = e, Ne = it());
		}
		async function it() {
			if (et(), !le.value || !F.value || !I.value) return;
			let e = F.value, t = I.value, n = $e(), r = je.next(n);
			_e.value = !0;
			try {
				let n = await ie(e, t, r.signal);
				if (!r.current($e())) return;
				let i = vo(n, e, t);
				if (T.value && i.requested_agent_id !== "0") throw Error("CONFIG_IDENTITY_REQUIRED");
				L.value = i, R.value = structuredClone(i), z.value = oo(i.target_rtp);
			} catch (e) {
				r.current($e()) && (ye.value = () => Ye(e));
			} finally {
				r.current($e()) && (_e.value = !1);
			}
		}
		function at(e) {
			return e.symbol === I.value && R.value ? R.value.enabled && (T.value || R.value.default_enabled !== !1) : e.enabled;
		}
		function ot(e) {
			return !T.value && e.symbol === I.value && L.value?.default_enabled === !1 || !Ie.value?.products.some((t) => t.symbol === e.symbol) || !M.value || !Ie.value?.can_edit || _e.value || ve.value || !!G.value || Se.value || K.value && e.symbol !== I.value;
		}
		async function st(e, t) {
			typeof t != "boolean" || ot(e) || (e.symbol !== I.value && (rt(e.symbol), await Ne), R.value && R.value.symbol === e.symbol && !ot(e) && (R.value.enabled = t, ct()));
		}
		function ct() {
			be.value = void 0;
		}
		async function lt() {
			if (!Ke.value || !L.value || !R.value || !N.value) return;
			let e;
			try {
				e = yo(L.value, {
					...R.value,
					target_rtp: so(z.value)
				}, B.value, co(), Le.value, !1);
			} catch (e) {
				if (e instanceof Error && e.message === "EMPTY_CHANGES") {
					be.value = void 0, r.success(g("saved"));
					return;
				}
				W.value = "warning", be.value = () => Ye(e);
				return;
			}
			let t = To(N.value, e);
			try {
				await fe.confirm(g("confirmChanges", {
					site: e.site_id,
					symbol: e.symbol,
					count: Object.keys(e.changes).length
				}), g("confirmTitle"), {
					type: "warning",
					confirmButtonText: g("confirmSave"),
					cancelButtonText: i("predictionPages.cancel")
				});
			} catch {
				return;
			}
			if (Qe(), !Ke.value || !L.value || !R.value) {
				W.value = "warning", be.value = () => g("saveCancelled");
				return;
			}
			let n;
			try {
				n = yo(L.value, {
					...R.value,
					target_rtp: so(z.value)
				}, B.value, t.command.client_request_id, Le.value, !1);
			} catch {
				W.value = "warning", be.value = () => g("saveCancelled");
				return;
			}
			let a;
			try {
				a = Eo(se(), t, N.value, n), Qe();
			} catch (e) {
				if (e?.message === "STALE_CONFIRMATION") {
					W.value = "warning", be.value = () => g("saveCancelled");
					return;
				}
				Se.value = !0;
				return;
			}
			ft(a, "save");
		}
		async function ut() {
			Qe(), !(!Ue.value || !qe.value || ve.value || ke.value) && ft(Ue.value, "receipt");
		}
		async function dt() {
			if (Qe(), !Je.value || !Ue.value) return;
			let e = Ue.value;
			ke.value = !0;
			try {
				await fe.confirm(g("recoverPrompt", {
					site: e.command.site_id,
					symbol: e.command.symbol,
					id: e.command.client_request_id
				}), g("recoveryTitle"), {
					type: "warning",
					confirmButtonText: g("confirmRecovery"),
					cancelButtonText: i("predictionPages.cancel")
				});
			} catch {
				return;
			} finally {
				ke.value = !1;
			}
			if (Qe(), !Je.value || JSON.stringify(e) !== JSON.stringify(Ue.value)) {
				W.value = "warning", be.value = () => g("recoveryCancelled");
				return;
			}
			await ft(e, "recover");
		}
		async function ft(e, t) {
			let n = ++Pe, i = $e(), a = Me.next(i);
			ve.value = !0, Oe.value = "", be.value = void 0;
			try {
				let n = await Ao(se(), e, t, (e, t) => e === "save" ? S(t) : re(t));
				if (!a.current($e())) return;
				if (Qe(), n.status === "success") {
					let e = N.value;
					B.value = "通过预测网格配置页面保存配置", ve.value = !1, await tt(), e === N.value && (W.value = "warning", be.value = U.value ? () => g("savedRefreshFailed") : void 0, U.value || r.success(g("saved")));
				} else if (t === "recover" && n.status === "rejected" && n.error?.error_code === "VERSION_CONFLICT") if (!n.journalCleared || G.value || Se.value) W.value = "warning", be.value = () => g("localRecordChanged");
				else {
					let t = N.value;
					if (await tt(e.command), F.value && I.value && Ne && await Ne, t === N.value) {
						W.value = "warning";
						let t = F.value === e.command.site_id && I.value === e.command.symbol && ue.value.some((t) => t.site_id === e.command.site_id && t.products.some((t) => t.symbol === e.command.symbol)), n = !!U.value || !L.value;
						be.value = () => g("superseded", { details: t ? g(n ? "refreshFailed" : "useLatest") : g("targetHidden", {
							site: e.command.site_id,
							symbol: e.command.symbol
						}) });
					}
				}
				else W.value = n.status === "unknown" ? "warning" : "error", t === "receipt" && ko(n.error) && JSON.stringify(Ue.value) === JSON.stringify(e) ? (Oe.value = JSON.stringify(e), be.value = () => g("receiptMissing")) : t === "recover" ? be.value = () => g("recoveryPending", { error: Ye(n.error) }) : be.value = () => n.status === "unknown" ? g("requestUnconfirmed") : g("saveRejected", { error: Ye(n.error) });
			} catch (e) {
				a.current($e()) && (Qe(), W.value = "warning", be.value = () => g("pendingError", { error: Ye(e) }));
			} finally {
				n === Pe && (ve.value = !1, Qe());
			}
		}
		async function pt() {
			if (!Ge.value) return !0;
			try {
				return await fe.confirm(g("leavePrompt"), g("leaveTitle"), { type: "warning" }), !0;
			} catch {
				return !1;
			}
		}
		function mt() {
			return JSON.stringify({
				operator: N.value,
				site: F.value,
				symbol: I.value,
				snapshot: L.value,
				draft: R.value,
				rtp: z.value,
				reason: B.value
			});
		}
		async function ht() {
			if (!ve.value) {
				if (K.value) {
					let e = mt();
					try {
						await fe.confirm(g("refreshPrompt"), g("refreshTitle"), { type: "warning" });
					} catch {
						return;
					}
					if (ve.value || e !== mt()) {
						W.value = "warning", be.value = () => g("refreshCancelled");
						return;
					}
				}
				await tt();
			}
		}
		function gt(e) {
			Ge.value && (e.preventDefault(), e.returnValue = "");
		}
		return ce(() => [
			P.value,
			le.value,
			M.value
		], () => tt(), { immediate: !0 }), Ee(pt), window.addEventListener("beforeunload", gt), ne(() => {
			Oe.value = "", V.value = !1, Ae.close(), je.close(), Me.close(), window.removeEventListener("beforeunload", gt);
		}), n({
			hasBlockingWork: Ge,
			confirmLeave: pt,
			refresh: ht,
			loading: H
		}), (t, n) => (b(), u("section", Fo, [
			Fe.value ? (b(), c(E(a), {
				key: 0,
				title: Fe.value,
				type: "warning"
			}, null, 8, ["title"])) : Se.value ? (b(), c(E(a), {
				key: 1,
				title: g("storageCorrupt"),
				type: "error"
			}, null, 8, ["title"])) : We.value ? (b(), c(E(a), {
				key: 2,
				title: g("foreignPending"),
				type: "error"
			}, null, 8, ["title"])) : l("", !0),
			U.value ? (b(), c(E(A), {
				key: 3,
				kind: "failed",
				title: U.value
			}, {
				action: D(() => [m(E(j), {
					loading: H.value || _e.value,
					disabled: ve.value || !!G.value,
					onClick: ht
				}, {
					default: D(() => [p(w(E(i)("predictionPages.retry")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				_: 1
			}, 8, ["title"])) : l("", !0),
			xe.value ? (b(), c(E(a), {
				key: 4,
				title: xe.value,
				type: W.value
			}, null, 8, ["title", "type"])) : l("", !0),
			Ue.value ? (b(), c(E(a), {
				key: 5,
				type: "warning",
				title: g("pendingTitle")
			}, {
				action: D(() => [d("div", Io, [m(E(j), {
					type: "warning",
					loading: ve.value,
					disabled: !qe.value || ke.value,
					onClick: ut
				}, {
					default: D(() => [p(w(g("queryReceipt")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"]), Je.value || ke.value ? (b(), c(E(j), {
					key: 0,
					type: "warning",
					disabled: !Je.value,
					onClick: dt
				}, {
					default: D(() => [p(w(g("recoverOriginal")), 1)]),
					_: 1
				}, 8, ["disabled"])) : l("", !0)])]),
				default: D(() => [p(w(Ue.value.command.site_id) + " · " + w(Ue.value.command.symbol) + " · " + w(Ue.value.command.client_request_id) + " ", 1)]),
				_: 1
			}, 8, ["title"])) : l("", !0),
			m(Tn, {
				loading: H.value,
				"hide-content": H.value,
				"min-height": "0px",
				class: "grid-loading-region"
			}, {
				default: D(() => [d("div", Lo, [d("aside", Ro, [
					d("div", zo, [d("strong", null, w(g("tradingPairs")), 1), d("span", null, w(g("pairCount", { count: Ve.value.length })), 1)]),
					ue.value.length > 1 ? (b(), c(E(me), {
						key: 0,
						modelValue: F.value,
						"onUpdate:modelValue": n[0] ||= (e) => F.value = e,
						"aria-label": g("selectSite"),
						disabled: Ge.value,
						onChange: nt
					}, {
						default: D(() => [(b(!0), u(o, null, ae(ue.value, (e) => (b(), c(E(pe), {
							key: e.site_id,
							label: e.site_id,
							value: e.site_id
						}, null, 8, ["label", "value"]))), 128))]),
						_: 1
					}, 8, [
						"modelValue",
						"aria-label",
						"disabled"
					])) : l("", !0),
					ze.value ? (b(), c(E(a), {
						key: 1,
						type: "error",
						title: g("directoryUnavailable")
					}, {
						action: D(() => [m(E(j), {
							link: "",
							type: "primary",
							disabled: Ge.value,
							onClick: ht
						}, {
							default: D(() => [p(w(E(i)("predictionPages.retry")), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					}, 8, ["title"])) : l("", !0),
					m(E(e), {
						modelValue: de.value,
						"onUpdate:modelValue": n[1] ||= (e) => de.value = e,
						clearable: "",
						placeholder: g("searchPairs"),
						"aria-label": g("searchPairs")
					}, null, 8, [
						"modelValue",
						"placeholder",
						"aria-label"
					]),
					d("div", Bo, [(b(!0), u(o, null, ae(Ve.value, (e) => (b(), u("div", {
						key: e.symbol,
						class: te(["symbol-row", { active: e.symbol === I.value }])
					}, [
						d("button", {
							type: "button",
							class: "symbol-button",
							disabled: !e.configured || Ge.value && e.symbol !== I.value,
							onClick: (t) => rt(e.symbol)
						}, [m(E(C), { symbol: e.symbol }, null, 8, ["symbol"])], 8, Vo),
						e.configured ? (b(), c(E(he), {
							key: 1,
							"model-value": at(e),
							disabled: ot(e),
							"aria-label": g("enablePair", { symbol: e.symbol }),
							onChange: (t) => st(e, t)
						}, null, 8, [
							"model-value",
							"disabled",
							"aria-label",
							"onChange"
						])) : (b(), u("span", Ho, w(g("unconfigured")), 1)),
						e.symbol === I.value && K.value ? (b(), u("small", Uo, w(g("unsaved")), 1)) : l("", !0)
					], 2))), 128)), !H.value && Ie.value && !Ve.value.length ? (b(), c(E(A), {
						key: 0,
						kind: "empty",
						title: g("noProducts")
					}, null, 8, ["title"])) : l("", !0)])
				]), d("main", Wo, [!H.value && !ue.value.length && !U.value ? (b(), c(E(A), {
					key: 0,
					kind: "empty",
					title: g("noSites")
				}, null, 8, ["title"])) : Ie.value && !I.value ? (b(), c(E(A), {
					key: 1,
					kind: "empty",
					title: g("selectPair")
				}, null, 8, ["title"])) : L.value && R.value ? (b(), u(o, { key: 2 }, [
					d("header", Go, [d("div", null, [
						d("h2", null, w(g("heading", { symbol: L.value.symbol })), 1),
						d("p", Ko, w(g("updated", { time: Xe.value })), 1),
						ue.value.length > 1 ? (b(), u("p", qo, w(g("currentSite", { site: L.value.site_id })), 1)) : l("", !0)
					]), d("div", Jo, [m(E(j), { onClick: n[2] ||= (e) => ge.value = !0 }, {
						default: D(() => [p(w(g("guideButton")), 1)]),
						_: 1
					}), E(M) ? (b(), c(E(j), {
						key: 0,
						type: "primary",
						loading: ve.value,
						disabled: !Ke.value,
						onClick: lt
					}, {
						default: D(() => [p(w(g("saveButton")), 1)]),
						_: 1
					}, 8, ["loading", "disabled"])) : l("", !0)])]),
					L.value.requested_agent_id === "0" ? l("", !0) : (b(), u("p", Yo, w(g("sourceLimits", {
						source: L.value.inherited ? g("inherited") : g("merchant"),
						rate: L.value.default_target_rtp ? `${E(oo)(L.value.default_target_rtp)}%` : "—",
						minimum: L.value.default_min_order_amount ?? "—",
						maximum: L.value.default_max_order_amount ?? "—"
					})), 1)),
					!T.value && L.value.default_enabled === !1 ? (b(), c(E(a), {
						key: 1,
						title: g("platformDisabled"),
						type: "info"
					}, null, 8, ["title"])) : l("", !0)
				], 64)) : l("", !0), m(Tn, {
					class: "grid-config__detail",
					loading: _e.value && !H.value,
					"hide-content": _e.value && !L.value
				}, {
					default: D(() => [L.value && R.value ? (b(), u(o, { key: 0 }, [
						L.value.layout ? (b(), u("article", Xo, [d("header", Zo, [d("h3", null, w(g("pricePrecision")), 1), d("p", Qo, w(g("platformReadOnly")), 1)]), d("div", $o, [d("label", null, [d("span", null, w(g("decimals", { value: L.value.layout.price_decimals == null ? g("decimalsUnset") : g("decimalPlaces", { count: L.value.layout.price_decimals }) })), 1)])])])) : l("", !0),
						d("article", es, [d("header", ts, [d("h3", null, w(g("odds")), 1), d("p", ns, w(g("oddsHint")), 1)]), d("div", rs, [
							d("label", null, [
								d("span", null, [p(w(g("targetRtp")), 1), m(On, {
									label: g("targetRtp"),
									"help-label": g("helpLabel", { label: g("targetRtp") }),
									content: g("rtpExample")
								}, null, 8, [
									"label",
									"help-label",
									"content"
								])]),
								m(Fn, {
									"input-component": E(e),
									modelValue: z.value,
									"onUpdate:modelValue": n[3] ||= (e) => z.value = e,
									disabled: !Ke.value,
									inputmode: "decimal",
									onInput: ct
								}, {
									append: D(() => [...n[9] ||= [p("%", -1)]]),
									_: 1
								}, 8, [
									"input-component",
									"modelValue",
									"disabled"
								]),
								d("small", null, w(g("rtpExample")), 1)
							]),
							Le.value ? (b(), u("label", is, [d("span", null, w(g("minOdds")), 1), m(Fn, {
								"input-component": E(e),
								modelValue: R.value.min_multiplier,
								"onUpdate:modelValue": n[4] ||= (e) => R.value.min_multiplier = e,
								disabled: !Ke.value,
								inputmode: "decimal",
								onInput: ct
							}, {
								append: D(() => [...n[10] ||= [p("x", -1)]]),
								_: 1
							}, 8, [
								"input-component",
								"modelValue",
								"disabled"
							])])) : l("", !0),
							Le.value ? (b(), u("label", as, [d("span", null, w(g("maxOdds")), 1), m(Fn, {
								"input-component": E(e),
								modelValue: R.value.max_multiplier,
								"onUpdate:modelValue": n[5] ||= (e) => R.value.max_multiplier = e,
								disabled: !Ke.value,
								inputmode: "decimal",
								onInput: ct
							}, {
								append: D(() => [...n[11] ||= [p("x", -1)]]),
								_: 1
							}, 8, [
								"input-component",
								"modelValue",
								"disabled"
							])])) : l("", !0)
						])]),
						d("article", os, [d("header", ss, [d("h3", null, w(g("limits")), 1), d("p", cs, w(g("ordersPerCell", { symbol: L.value.symbol })), 1)]), d("div", ls, [d("label", null, [d("span", null, [p(w(g("minStake")), 1), m(On, {
							label: g("minStake"),
							"help-label": g("helpLabel", { label: g("minStake") }),
							content: g("minStakeHelp")
						}, null, 8, [
							"label",
							"help-label",
							"content"
						])]), m(Fn, {
							"input-component": E(e),
							modelValue: R.value.min_order_amount,
							"onUpdate:modelValue": n[6] ||= (e) => R.value.min_order_amount = e,
							disabled: !Ke.value,
							inputmode: "decimal",
							onInput: ct
						}, {
							append: D(() => [...n[12] ||= [p("USDT", -1)]]),
							_: 1
						}, 8, [
							"input-component",
							"modelValue",
							"disabled"
						])]), d("label", null, [d("span", null, [p(w(g("maxStake")), 1), m(On, {
							label: g("maxStake"),
							"help-label": g("helpLabel", { label: g("maxStake") }),
							content: g("maxStakeHelp")
						}, null, 8, [
							"label",
							"help-label",
							"content"
						])]), m(Fn, {
							"input-component": E(e),
							modelValue: R.value.max_order_amount,
							"onUpdate:modelValue": n[7] ||= (e) => R.value.max_order_amount = e,
							disabled: !Ke.value,
							inputmode: "decimal",
							onInput: ct
						}, {
							append: D(() => [...n[13] ||= [p("USDT", -1)]]),
							_: 1
						}, 8, [
							"input-component",
							"modelValue",
							"disabled"
						])])])]),
						E(M) ? l("", !0) : (b(), c(E(a), {
							key: 1,
							title: g("readOnly"),
							type: "info"
						}, null, 8, ["title"]))
					], 64)) : l("", !0)]),
					_: 1
				}, 8, ["loading", "hide-content"])])])]),
				_: 1
			}, 8, ["loading", "hide-content"]),
			m(br, {
				modelValue: ge.value,
				"onUpdate:modelValue": n[8] ||= (e) => ge.value = e
			}, null, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-cd469639"]]), ds = {
	class: "prediction-config prediction-table-page",
	"data-prediction-page": "OWNER_CONFIG"
}, fs = ["aria-label"], ps = {
	class: "game-choice-icon",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ms = { class: "game-choice-content" }, hs = {
	key: 4,
	class: "config-layout"
}, gs = ["aria-label"], _s = { class: "symbol-list" }, vs = [
	"aria-pressed",
	"disabled",
	"onClick"
], ys = ["title"], bs = { class: "symbol-all-control" }, xs = { key: 1 }, Ss = { class: "config-content" }, Cs = { class: "config-title" }, ws = { class: "config-title-actions" }, Ts = {
	key: 0,
	class: "draft-label"
}, Es = {
	key: 0,
	class: "config-note"
}, Ds = {
	key: 3,
	class: "config-note"
}, Os = { class: "parameter-card room-config" }, ks = { class: "parameter-heading" }, As = { class: "field-description" }, js = { class: "room-config-body" }, Ms = { class: "field-label" }, Ns = { class: "config-note" }, Ps = { class: "parameter-cards" }, Fs = {
	class: "parameter-card",
	"data-price-precision": !0
}, Is = { class: "parameter-heading" }, Ls = { class: "field-description" }, Rs = { class: "room-config-body" }, zs = { class: "field-label" }, Bs = { class: "config-note" }, Vs = { class: "parameter-card" }, Hs = { class: "parameter-heading" }, Us = { class: "field-description" }, Ws = {
	key: 0,
	class: "limit-fields odds-fields"
}, Gs = {
	key: 1,
	class: "limit-fields"
}, Ks = { class: "parameter-card" }, qs = { class: "parameter-heading" }, Js = { class: "field-description" }, Ys = { class: "limit-fields" }, Xs = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "OwnerConfig",
	props: { actor: {} },
	setup(t, { expose: n }) {
		let i = Ce().api, { t: f } = De(), { siteDirectorySymbols: h } = i, g = Te(), _ = t, v = we(), ee = s(() => ca(_.actor)), y = s(() => !N.value || N.value.operator_id === _.actor.operator_id && N.value.agent_id === _.actor.agent_id && N.value.config_site_id === _.actor.config_site_id && N.value.kind === _.actor.kind);
		function re(e) {
			return e.symbol_available ?? (e.platform_enabled || _.actor.kind !== "SITE" && ee.value && (e.enabled || !!e.blocked_reason));
		}
		let ie = [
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
		], S = x("UP_DOWN"), C = oe([]), T = x(""), se = x(""), O = x([]), k = x(!1), A = x(!1), le = x(""), M = x(""), N = oe(null), P = x(!1), ue = x(!1), I = s(() => M.value === "predictionPages.ownerConfig.saveRejected" || M.value === "predictionPages.ownerConfig.cannotSave" ? "error" : "warning"), de = s(() => f(S.value === "UP_DOWN" ? "predictionPages.games.UP_DOWN" : "predictionPages.games.HIGH_LOW")), fe = s(() => f(_.actor.kind === "SITE" ? "predictionPages.ownerConfig.siteScope" : "predictionPages.ownerConfig.merchantScope")), pe = new ha(), L = !0, me = () => L && la(_.actor) && Bi(v.userInfo.id) === _.actor.operator_id && v.userInfo.can_manage_prediction_config === !0 && (v.perms.includes("*") || v.perms.includes("prediction_config:lists")), R = s(() => me() && !P.value && !ue.value), z = s(() => C.value.find((e) => e.symbol === T.value && re(e))), B = x("35"), ge = x(0), V = s(() => O.value.filter((e) => e.owner_enabled && (ee.value || e.platform_enabled))), H = s(() => V.value.find((e) => e.duration_seconds === B.value)), _e = s(() => O.value.map((e) => ({
			key: e.duration_seconds,
			label: f("predictionPages.ownerConfig.secondsShort", { seconds: e.observation_seconds }),
			present: e.owner_enabled && (ee.value || e.platform_enabled),
			allowed: e.platform_enabled
		})));
		function ve(e, t) {
			if (!R.value || A.value || N.value || k.value) return;
			let n = O.value.find((t) => t.duration_seconds === e);
			!n || n.owner_enabled === t || t && !n.platform_enabled || (n.owner_enabled = t, B.value = t ? e : V.value[0]?.duration_seconds ?? "");
		}
		function ye(e) {
			let t = e.symbol === T.value ? V.value.map((e) => e.observation_seconds) : e.rules.filter((e) => e.owner_enabled && (ee.value || e.platform_enabled)).map((e) => S.value === "UP_DOWN" ? String(BigInt(e.rule.duration_seconds) - 30n) : e.rule.duration_seconds);
			return t.length ? t.map((e) => f("predictionPages.ownerConfig.secondsShort", { seconds: e })).join(" · ") : f("predictionPages.ownerConfig.noRooms");
		}
		let U = x(!0), be = () => JSON.stringify([U.value, O.value.map((e) => [
			e.minimum_stake,
			e.maximum_stake,
			e.owner_enabled,
			e.target_payout_rate,
			e.maximum_odds,
			e.fixed_odds
		])]), xe = x(""), W = s(() => be() !== xe.value), G = oe(), Se = s(() => A.value || W.value || !!N.value || S.value === "GRID" && !!G.value?.hasBlockingWork);
		n({ hasBlockingWork: Se });
		let Ee = x([]), Oe = s(() => Po(C.value.filter(re), Ee.value, (e) => e.platform_enabled && e.enabled).filter((e) => e.symbol.includes(se.value.trim().toUpperCase())));
		function ke() {
			try {
				N.value = Ia(localStorage), P.value = ["prediction.agent.pending.v1", "prediction.site.pending.v1"].some((e) => localStorage.getItem(e) !== null), ue.value = !1;
			} catch {
				ue.value = !0;
			}
		}
		function Ae() {
			ge.value++, O.value = z.value ? pa(z.value, _.actor) : [], U.value = z.value?.enabled ?? !0, V.value.some((e) => e.duration_seconds === B.value) || (B.value = V.value[0]?.duration_seconds ?? ""), xe.value = be();
		}
		function je(e) {
			Se.value || (T.value = e, M.value = "", Ae());
		}
		function Me(e) {
			Se.value || (S.value = e, Ie());
		}
		function Ne(e) {
			if (_.actor.kind !== "SITE") return i.ownerConfigurations(e);
			if (!i.scopedSiteConfigurations) throw Error("SITE_UNAVAILABLE");
			return i.scopedSiteConfigurations(_.actor.config_site_id, e);
		}
		function Pe(e, t) {
			if (_.actor.kind !== "SITE") return i.ownerConfiguration(e, t);
			if (!i.scopedSiteConfiguration) throw Error("SITE_UNAVAILABLE");
			return i.scopedSiteConfiguration(_.actor.config_site_id, e, t);
		}
		function Fe(e) {
			if (_.actor.kind !== "SITE") return i.saveOwnerConfiguration(e);
			if (!i.saveScopedSiteConfiguration) throw Error("SITE_UNAVAILABLE");
			return i.saveScopedSiteConfiguration(_.actor.config_site_id, e);
		}
		async function Ie() {
			let e = S.value, t = pe.begin(_.actor, e, "");
			if (C.value = [], T.value = "", Ae(), le.value = "", k.value = !1, !(!me() || e === "GRID")) {
				k.value = !0;
				try {
					let [n, r] = await Promise.all([Ne(e), h()]);
					if (!pe.current(t, _.actor, S.value, "") || !me()) return;
					if (!Array.isArray(n.items) || new Set(n.items.map((e) => e.symbol)).size !== n.items.length) throw Error("INVALID_CATALOG");
					for (let t of n.items) if (fa(t, _.actor), t.game_type !== "GAME_TYPE_" + e) throw Error("WRONG_GAME");
					if (!Array.isArray(r) || !r.every((e) => typeof e == "string")) throw Error("INVALID_SYMBOL_DIRECTORY");
					Ee.value = r, C.value = n.items, T.value = Oe.value[0]?.symbol ?? "", Ae();
				} catch {
					pe.current(t, _.actor, S.value, "") && me() && (le.value = "predictionPages.ownerConfig.loadFailed");
				} finally {
					pe.current(t, _.actor, S.value, "") && (k.value = !1);
				}
			}
		}
		async function Le() {
			if (ke(), !R.value || A.value) return;
			let e = S.value, t = T.value;
			try {
				if (!N.value) {
					if (!z.value) return;
					N.value = Ra(localStorage, _.actor, ma(z.value, _.actor, O.value, "通过玩法配置页面保存配置", Zi(), U.value));
				}
				let n = N.value;
				if (!y.value) return;
				A.value = !0, M.value = "";
				let i = await Wa(localStorage, n, (e) => {
					if (!me() || !y.value) throw Error("IDENTITY_CHANGED");
					return Fe(e);
				}, async (e) => {
					if (!me()) throw Error("IDENTITY_CHANGED");
					let t = await Pe(e.game_type, e.symbol);
					if (fa(t.configuration, _.actor), t.configuration.symbol !== e.symbol || t.configuration.game_type !== "GAME_TYPE_" + e.game_type) throw Error("WRONG_CONFIGURATION");
					return t.configuration;
				});
				if (!me() || S.value !== e || T.value !== t) return;
				ke(), i.status === "success" ? (M.value = i.refreshFailed ? "predictionPages.ownerConfig.savedRefreshFailed" : "", i.refreshFailed || r.success(f("predictionPages.ownerConfig.saved")), i.latest && i.latest.symbol === T.value && i.latest.game_type === "GAME_TYPE_" + S.value ? (C.value = C.value.map((e) => e.symbol === T.value ? i.latest : e), Ae()) : (C.value = [], T.value = "", Ae(), le.value = "predictionPages.ownerConfig.reloadAfterSave")) : (M.value = i.status === "rejected" ? "predictionPages.ownerConfig.saveRejected" : "predictionPages.ownerConfig.saveUnknown", i.status === "rejected" && (le.value = "predictionPages.ownerConfig.reloadAfterRejection"));
			} catch (e) {
				e instanceof Error && e.message === "NO_CHANGES" ? (M.value = "", r.success(f("predictionPages.ownerConfig.saved"))) : M.value = e instanceof Error && e.message === "SEPARATE_ENABLE" ? "predictionPages.ownerConfig.separateEnable" : "predictionPages.ownerConfig.cannotSave";
			} finally {
				A.value = !1;
			}
		}
		ke();
		try {
			_.actor.kind === "SITE" && Co(Mo(sessionStorage, _.actor)) && (S.value = "GRID");
		} catch {
			ue.value = !0;
		}
		return Ie(), ce(() => [
			v.userInfo.id,
			v.token,
			v.userInfo.can_manage_prediction_config,
			v.perms.join("|"),
			_.actor.operator_id,
			_.actor.agent_id,
			_.actor.config_site_id,
			_.actor.kind
		], () => {
			pe.close(), C.value = [], O.value = [], xe.value = "[]", T.value = "", M.value = "", ke();
		}, { flush: "sync" }), ne(() => {
			L = !1, pe.close();
		}), (n, r) => (b(), u("section", ds, [
			d("nav", {
				class: "game-tabs",
				"aria-label": E(f)("predictionPages.ownerConfig.chooseGame")
			}, [(b(), u(o, null, ae(ie, (e) => m(E(j), {
				key: e.key,
				type: S.value === e.key ? "primary" : void 0,
				"aria-pressed": S.value === e.key,
				disabled: Se.value,
				onClick: (t) => Me(e.key)
			}, {
				default: D(() => [(b(), u("svg", ps, [e.key === "UP_DOWN" ? (b(), u(o, { key: 0 }, [r[8] ||= d("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1), r[9] ||= d("path", { d: "m16 12-4-4-4 4M12 16V8" }, null, -1)], 64)) : e.key === "HIGH_LOW" ? (b(), u(o, { key: 1 }, [r[10] ||= d("path", { d: "m9 9 5 12 1.8-5.2L21 14Z" }, null, -1), r[11] ||= d("path", { d: "M7.2 2.2 8 5.1M5.1 8l-2.9-.8M14 4.1 12 6M6 12l-1.9 2" }, null, -1)], 64)) : (b(), u(o, { key: 2 }, [r[12] ||= d("rect", {
					x: "3",
					y: "3",
					width: "18",
					height: "18",
					rx: "2"
				}, null, -1), r[13] ||= d("path", { d: "M9 3v18M15 3v18M3 9h18M3 15h18" }, null, -1)], 64))])), d("span", ms, [d("strong", null, w(E(f)(e.label)), 1), d("small", null, w(E(f)(e.description)), 1)])]),
				_: 2
			}, 1032, [
				"type",
				"aria-pressed",
				"disabled",
				"onClick"
			])), 64))], 8, fs),
			P.value ? (b(), c(E(a), {
				key: 0,
				type: "warning",
				title: E(f)("predictionPages.ownerConfig.legacyBlocked")
			}, null, 8, ["title"])) : l("", !0),
			ue.value ? (b(), c(E(a), {
				key: 1,
				type: "error",
				title: E(f)("predictionPages.storageError")
			}, null, 8, ["title"])) : l("", !0),
			S.value === "GRID" ? (b(), c(us, {
				key: 2,
				ref_key: "gridRef",
				ref: G,
				actor: t.actor,
				class: "grid-mode"
			}, null, 8, ["actor"])) : k.value ? (b(), c(Tn, {
				key: 3,
				class: "config-loading",
				loading: k.value
			}, null, 8, ["loading"])) : (b(), u("div", hs, [d("aside", {
				class: "symbol-directory",
				"aria-label": E(f)("predictionPages.ownerConfig.pairs")
			}, [
				d("h3", null, [p(w(E(f)("predictionPages.ownerConfig.pairs")) + " ", 1), d("small", null, w(E(f)("predictionPages.ownerConfig.pairCount", { count: C.value.filter(re).length })), 1)]),
				m(E(e), {
					modelValue: se.value,
					"onUpdate:modelValue": r[0] ||= (e) => se.value = e,
					placeholder: E(f)("predictionPages.searchSymbol"),
					"aria-label": E(f)("predictionPages.searchSymbol"),
					clearable: ""
				}, null, 8, [
					"modelValue",
					"placeholder",
					"aria-label"
				]),
				le.value ? (b(), c(E(a), {
					key: 0,
					type: "error",
					title: E(f)(le.value)
				}, {
					action: D(() => [m(E(j), {
						size: "small",
						disabled: A.value || !!N.value || k.value,
						onClick: Ie
					}, {
						default: D(() => [p(w(E(f)("predictionPages.ownerConfig.reload")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					_: 1
				}, 8, ["title"])) : l("", !0),
				d("div", _s, [(b(!0), u(o, null, ae(Oe.value, (e) => (b(), u("div", {
					key: e.symbol,
					class: te(["symbol-entry", { selected: e.symbol === T.value }])
				}, [d("button", {
					class: "symbol-option",
					"aria-pressed": e.symbol === T.value,
					disabled: Se.value,
					onClick: (t) => je(e.symbol)
				}, [m(E(g), { symbol: e.symbol }, null, 8, ["symbol"]), d("span", {
					class: "symbol-status",
					title: ye(e)
				}, w(ye(e)), 9, ys)], 8, vs), d("div", bs, [m(E(he), {
					"aria-label": e.symbol === T.value ? E(f)("predictionPages.ownerConfig.switchLabel") : E(f)("predictionPages.ownerConfig.namedSwitch", { symbol: e.symbol }),
					modelValue: e.symbol === T.value ? U.value : e.enabled,
					disabled: e.symbol !== T.value || !R.value || A.value || !!N.value || (ee.value ? !U.value && !e.can_enable : !e.platform_enabled),
					"onUpdate:modelValue": r[1] ||= (e) => U.value = !!e
				}, null, 8, [
					"aria-label",
					"modelValue",
					"disabled"
				])])], 2))), 128))]),
				!k.value && !le.value && !Oe.value.length ? (b(), u("p", xs, w(E(f)("predictionPages.ownerConfig.empty")), 1)) : l("", !0)
			], 8, gs), d("main", Ss, [
				d("header", Cs, [d("div", null, [d("h3", null, w(T.value || E(f)("predictionPages.selectSymbol")) + " · " + w(de.value), 1), d("p", null, w(fe.value), 1)]), d("div", ws, [W.value ? (b(), u("span", Ts, w(E(f)("predictionPages.unsaved")), 1)) : l("", !0), z.value || N.value ? (b(), c(E(j), {
					key: 1,
					type: "primary",
					loading: A.value,
					disabled: !R.value || A.value || k.value || !!N.value && !y.value,
					onClick: Le
				}, {
					default: D(() => [p(w(N.value ? E(f)("predictionPages.confirmOriginal") : E(f)("predictionPages.ownerConfig.save")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : l("", !0)])]),
				N.value ? (b(), c(E(a), {
					key: 0,
					type: "warning",
					title: E(f)("predictionPages.ownerConfig.pending", { symbol: N.value.body.symbol }),
					description: y.value ? void 0 : E(f)("predictionPages.ownerConfig.otherActor")
				}, null, 8, ["title", "description"])) : l("", !0),
				M.value ? (b(), c(E(a), {
					key: 1,
					type: I.value,
					title: E(f)(M.value)
				}, null, 8, ["type", "title"])) : l("", !0),
				z.value ? (b(), u(o, { key: 2 }, [
					ee.value ? (b(), u("p", Es, w(E(f)("predictionPages.ownerConfig.inheritance")), 1)) : l("", !0),
					z.value.blocked_reason ? (b(), c(E(a), {
						key: 1,
						type: "warning",
						title: E(f)("predictionPages.ownerConfig.restrictionsChanged")
					}, null, 8, ["title"])) : l("", !0),
					ee.value && !z.value.platform_enabled ? (b(), c(E(a), {
						key: 2,
						type: "info",
						title: E(f)("predictionPages.ownerConfig.parentDisabled")
					}, null, 8, ["title"])) : l("", !0),
					ee.value ? l("", !0) : (b(), u("p", Ds, w(E(f)(S.value === "UP_DOWN" ? "predictionPages.ownerConfig.platformPayoutLimits" : "predictionPages.ownerConfig.platformOddsLimits")), 1)),
					U.value ? l("", !0) : (b(), c(E(a), {
						key: 4,
						type: "info",
						title: E(f)("predictionPages.ownerConfig.symbolDisabled")
					}, null, 8, ["title"])),
					d("article", Os, [d("header", ks, [d("h4", null, w(E(f)("predictionPages.ownerConfig.roomSettings")), 1), d("p", As, w(T.value) + " · " + w(fe.value), 1)]), d("div", js, [
						d("span", Ms, w(E(f)("predictionPages.ownerConfig.supportedPeriods")), 1),
						m(Yn, {
							translate: E(f),
							description: `${T.value} · ${de.value}`,
							rooms: _e.value,
							selected: B.value,
							disabled: !R.value || A.value || !!N.value || k.value,
							context: `${t.actor.operator_id}:${t.actor.agent_id}:${t.actor.config_site_id}:${S.value}:${T.value}:${ge.value}`,
							onSelect: r[2] ||= (e) => B.value = e,
							onChange: ve
						}, null, 8, [
							"translate",
							"description",
							"rooms",
							"selected",
							"disabled",
							"context"
						]),
						d("p", Ns, w(E(f)("predictionPages.ownerConfig.newOrdersOnly")), 1)
					])]),
					d("div", Ps, [d("article", Fs, [d("header", Is, [d("h4", null, w(E(f)("predictionPages.ownerConfig.pricePrecision")), 1), d("p", Ls, w(E(f)("predictionPages.ownerConfig.precisionReadOnly")), 1)]), d("div", Rs, [d("p", zs, w(z.value.rules[0]?.rule.price_rule?.price_decimals === void 0 ? E(f)("predictionPages.ownerConfig.precisionUnset") : E(f)("predictionPages.ownerConfig.precisionValue", { digits: z.value.rules[0].rule.price_rule.price_decimals })), 1), d("p", Bs, w(E(f)("predictionPages.ownerConfig.precisionRule")), 1)])]), H.value ? (b(), u(o, { key: 0 }, [
						H.value.platform_enabled ? l("", !0) : (b(), c(E(a), {
							key: 0,
							type: "info",
							title: E(f)("predictionPages.ownerConfig.roomDisabled")
						}, null, 8, ["title"])),
						d("article", Vs, [d("header", Hs, [d("h4", null, w(E(f)("predictionPages.ownerConfig.oddsHeading", { seconds: H.value.observation_seconds })), 1), d("p", Us, w(E(f)(S.value === "UP_DOWN" ? "predictionPages.ownerConfig.poolOdds" : "predictionPages.ownerConfig.lockedOdds")), 1)]), S.value === "UP_DOWN" ? (b(), u("div", Ws, [m(E(F), { label: E(f)("predictionPages.ownerConfig.payoutLabel", { max: E(jn)(H.value.platform_target_payout_rate, 2) }) }, {
							default: D(() => [m(Fn, {
								"input-component": E(e),
								modelValue: H.value.target_payout_rate,
								"onUpdate:modelValue": r[3] ||= (e) => H.value.target_payout_rate = e,
								percentage: "",
								unit: "%",
								max: E(jn)(H.value.platform_target_payout_rate, 2),
								disabled: !R.value || A.value || !!N.value,
								"aria-label": E(f)("predictionPages.ownerConfig.payoutAria", { seconds: H.value.observation_seconds })
							}, null, 8, [
								"input-component",
								"modelValue",
								"max",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"]), l("", !0)])) : (b(), u("div", Gs, [m(E(F), { label: E(f)("predictionPages.ownerConfig.fixedOddsLabel", { max: H.value.platform_fixed_odds }) }, {
							default: D(() => [m(Fn, {
								"input-component": E(e),
								modelValue: H.value.fixed_odds,
								"onUpdate:modelValue": r[5] ||= (e) => H.value.fixed_odds = e,
								step: "0.01",
								min: "1.01",
								max: H.value.platform_fixed_odds,
								unit: "x",
								disabled: !R.value || A.value || !!N.value,
								"aria-label": E(f)("predictionPages.ownerConfig.fixedOddsAria", { seconds: H.value.observation_seconds })
							}, null, 8, [
								"input-component",
								"modelValue",
								"max",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"])]))]),
						d("article", Ks, [d("header", qs, [d("h4", null, w(E(f)("predictionPages.ownerConfig.stakeHeading", { seconds: H.value.observation_seconds })), 1), d("p", Js, w(E(f)("predictionPages.ownerConfig.stakeRange", {
							min: H.value.platform_minimum,
							max: H.value.platform_maximum
						})), 1)]), d("div", Ys, [m(E(F), { label: E(f)("predictionPages.ownerConfig.minStake") }, {
							default: D(() => [m(Fn, {
								"input-component": E(e),
								modelValue: H.value.minimum_stake,
								"onUpdate:modelValue": r[6] ||= (e) => H.value.minimum_stake = e,
								min: H.value.platform_minimum,
								max: H.value.maximum_stake,
								disabled: !R.value || A.value || !!N.value,
								"aria-label": E(f)("predictionPages.ownerConfig.minStakeAria", { seconds: H.value.observation_seconds })
							}, {
								append: D(() => [...r[14] ||= [p("USDT", -1)]]),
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
						}, 8, ["label"]), m(E(F), { label: E(f)("predictionPages.ownerConfig.maxStake") }, {
							default: D(() => [m(Fn, {
								"input-component": E(e),
								modelValue: H.value.maximum_stake,
								"onUpdate:modelValue": r[7] ||= (e) => H.value.maximum_stake = e,
								min: H.value.minimum_stake,
								max: H.value.platform_maximum,
								disabled: !R.value || A.value || !!N.value,
								"aria-label": E(f)("predictionPages.ownerConfig.maxStakeAria", { seconds: H.value.observation_seconds })
							}, {
								append: D(() => [...r[15] ||= [p("USDT", -1)]]),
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
					], 64)) : l("", !0)])
				], 64)) : l("", !0)
			])]))
		]));
	}
}), [["__scopeId", "data-v-db9578a4"]]), Zs = class {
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
function Qs(e) {
	if (typeof e != "string" || !/^[A-Z0-9][A-Z0-9._-]{0,63}$/.test(e)) throw Error("INVALID_SYMBOL_DIRECTORY");
	return e;
}
function $s(e, t) {
	let n = e?.configurations;
	if (!Array.isArray(n)) throw Error("INVALID_SYMBOL_DIRECTORY");
	return [...new Set(n.flatMap((e) => {
		if (!Array.isArray(e?.rules) || !e.rules.length) throw Error("INVALID_SYMBOL_DIRECTORY");
		return e.rules.flatMap((e) => {
			if (e.game_type !== `GAME_TYPE_${t}` || typeof e.enabled_by_default != "boolean") throw Error("INVALID_SYMBOL_DIRECTORY");
			let n = Qs(e.symbol);
			return e.enabled_by_default ? [n] : [];
		});
	}))];
}
function ec(e, t, n, r = []) {
	let i = new Set(e.map(Qs)), a = new Set(t.map(Qs));
	n.forEach(Qs);
	let o = [...i].filter((e) => a.has(e)), s = new Set(r.map(Qs));
	return Po([...o].map((e) => ({
		symbol: e,
		allowed: i.has(e),
		publicConfigured: a.has(e)
	})), n, (e) => s.has(e.symbol));
}
//#endregion
//#region src/prediction-config/agent/views/prediction/game-config/site-mutation.ts
var tc = "prediction.site.pending.v1";
function nc(e, t, n = []) {
	Q(t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => t.includes(e) || n.includes(e)), "PENDING_CORRUPT");
}
function rc(e) {
	Q(Z(e), "PENDING_CORRUPT"), nc(e, [
		"site_id",
		"game_type",
		"symbol",
		"client_request_id",
		"reason",
		"based_on_public_version",
		"based_on_site_version",
		"enabled",
		"overrides"
	]), Q(X(e.site_id, 128) && ["UP_DOWN", "HIGH_LOW"].includes(String(e.game_type)) && X(e.symbol, 64, !0) && X(e.client_request_id, 128) && X(e.reason, 500), "PENDING_CORRUPT"), Q(J(e.based_on_public_version, !0) && J(e.based_on_site_version, !0) && typeof e.enabled == "boolean" && Array.isArray(e.overrides), "PENDING_CORRUPT");
	let t = e.game_type === "UP_DOWN";
	Q((t ? e.overrides.length === 5 : e.overrides.length > 0 && e.overrides.length <= 100) && new Set(e.overrides.map((e) => e.duration_seconds)).size === e.overrides.length, "PENDING_CORRUPT");
	for (let n of e.overrides) {
		if (Q(Z(n)), !t) {
			nc(n, ["duration_seconds"], [
				"enabled",
				"fixed_odds",
				"minimum_stake",
				"maximum_stake"
			]), Q(J(n.duration_seconds, !0) && (!Object.hasOwn(n, "enabled") || typeof n.enabled == "boolean"), "PENDING_CORRUPT"), ra(n);
			continue;
		}
		nc(n, ["duration_seconds", "stake_tiers"], ["enabled"]), Q(Yi.includes(String(n.duration_seconds)) && (!Object.hasOwn(n, "enabled") || typeof n.enabled == "boolean") && Array.isArray(n.stake_tiers) && n.stake_tiers.length === 1, "PENDING_CORRUPT");
		let e = n.stake_tiers[0];
		Q(Z(e)), nc(e, ["stake_tier_id"], ["enabled", "maximum_stake"]), Q(X(e.stake_tier_id) && (!Object.hasOwn(e, "enabled") || typeof e.enabled == "boolean"), "PENDING_CORRUPT"), Q(!Object.hasOwn(e, "maximum_stake") || Vi(e.maximum_stake) && Y(e.maximum_stake, "1") >= 0, "PENDING_CORRUPT");
	}
}
function ic(e) {
	let t = e.getItem(tc);
	if (t === null) return null;
	Q(t.length <= 32768, "PENDING_CORRUPT");
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw Error("PENDING_CORRUPT");
	}
	return Q(Z(n)), nc(n, [
		"schema",
		"operator_id",
		"agent_id",
		"body",
		"attempted",
		"attempt"
	]), Qi(n), Q(n.schema === "site-v1" && typeof n.attempted == "boolean" && Number.isSafeInteger(n.attempt) && Number(n.attempt) >= 0 && n.attempted === Number(n.attempt) > 0, "PENDING_CORRUPT"), rc(n.body), Xi(n);
}
var ac = (e, t) => !!e && e.operator_id === t.operator_id && e.agent_id === t.agent_id && JSON.stringify(e.body) === JSON.stringify(t.body);
function oc(e, t, n) {
	Qi(t), rc(n), Q(ic(e) === null, "PENDING_EXISTS");
	let r = {
		schema: "site-v1",
		...t,
		body: JSON.parse(JSON.stringify(n)),
		attempted: !1,
		attempt: 0
	};
	return e.setItem(tc, JSON.stringify(r)), Q(ac(ic(e), r), "PERSISTENCE_UNAVAILABLE"), Xi(r);
}
function sc(e, t) {
	ac(ic(e), t) && e.removeItem(tc);
}
function cc(e, t) {
	try {
		Q(Z(e) && Z(e.receipt)), ta(e.stored);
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
		].every((e) => typeof i[e] == "string")), Q(X(i.operation_id, 256) && X(i.trace_id, 256) && X(i.target_id, 256) && J(i.created_at_ms) && J(i.completed_at_ms)), Q(i.operator_id === t.operator_id && i.client_request_id === n.client_request_id && i.reason === n.reason && i.source_service === "agent_admin"), Q(i.result === "OPERATION_RESULT_SUCCEEDED" && i.error_code === "" && i.action === "ADMIN_ACTION_SITE_CONFIG_PUBLISH" && i.capability === "prediction.site.config.publish" && i.target_type === "site_config"), !0;
	} catch {
		return !1;
	}
}
var lc = /* @__PURE__ */ new WeakMap();
function uc(e, t, n) {
	let r = lc.get(e);
	if (r) return Q(ac(r.pending, t), "PENDING_EXISTS"), r.promise;
	let i = ic(e);
	Q(ac(i, t), "PENDING_CHANGED");
	let a = i.attempted, o = i.attempt + 1;
	Q(Number.isSafeInteger(o), "ATTEMPT_LIMIT"), e.setItem(tc, JSON.stringify({
		...i,
		attempted: !0,
		attempt: o
	}));
	let s = ic(e);
	Q(s?.attempt === o && ac(s, t), "PERSISTENCE_UNAVAILABLE");
	let c = Promise.resolve().then(async () => {
		try {
			let r = await n(t.body);
			return ac(ic(e), t) ? cc(r, t) ? (sc(e, t), {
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
			let r = ic(e);
			if (!ac(r, t)) return {
				status: "superseded",
				error: n
			};
			let i = Z(n) && n.client_request_id !== void 0 && n.client_request_id !== t.body.client_request_id;
			return !a && r.attempt === o && !i && ka(n) ? (sc(e, t), {
				status: "rejected",
				error: n
			}) : {
				status: "unknown",
				error: n
			};
		}
	}).finally(() => {
		lc.get(e)?.promise === c && lc.delete(e);
	});
	return lc.set(e, {
		pending: t,
		promise: c
	}), c;
}
async function dc(e, t, n, r) {
	let i = await uc(e, t, n);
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
var fc = {
	class: "prediction-config prediction-table-page",
	"data-prediction-page": "GAME_CONFIG"
}, pc = ["aria-label"], mc = {
	key: 3,
	class: "config-layout"
}, hc = ["aria-label"], gc = {
	key: 2,
	role: "status"
}, _c = { class: "symbol-list" }, vc = [
	"data-symbol",
	"aria-pressed",
	"disabled",
	"onClick"
], yc = {
	key: 0,
	class: "symbol-status"
}, bc = {
	key: 1,
	class: "symbol-status"
}, xc = {
	key: 2,
	class: "symbol-status"
}, Sc = {
	key: 3,
	class: "symbol-status"
}, Cc = {
	key: 4,
	class: "symbol-status"
}, wc = {
	key: 5,
	class: "draft-label"
}, Tc = {
	key: 0,
	class: "symbol-all-control"
}, Ec = { class: "config-content" }, Dc = { class: "config-title" }, Oc = { class: "config-title-actions" }, kc = {
	key: 0,
	class: "draft-label",
	"data-dirty": "true"
}, Ac = { key: 0 }, jc = { key: 0 }, Mc = { key: 1 }, Nc = { key: 1 }, Pc = ["aria-label"], Fc = [
	"data-room",
	"aria-pressed",
	"onClick"
], Ic = { class: "room-heading" }, Lc = { class: "room-switch" }, Rc = { key: 0 }, zc = { class: "parameter-cards" }, Bc = {
	key: 0,
	class: "parameter-card"
}, Vc = { class: "field-description" }, Hc = { class: "parameter-facts" }, Uc = { class: "read-only-label" }, Wc = {
	key: 1,
	class: "parameter-card"
}, Gc = { class: "field-description" }, Kc = { class: "parameter-facts" }, qc = { "data-field": "fixed_odds" }, Jc = { class: "read-only-label" }, Yc = { class: "parameter-card" }, Xc = { class: "field-description" }, Zc = { class: "limit-fields" }, Qc = { key: 0 }, $c = { key: 1 }, el = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "SiteConfig",
	setup(e) {
		let { siteDirectorySymbols: t, configurations: n, siteConfigurationTargets: i, siteConfiguration: h, saveSiteConfiguration: g, saveConfiguration: _, configuration: v } = Ce().api, ee = Te(), { t: y, te: re, locale: ie } = De(), S = we(), C = new Zs(), T = new Zs(), se = new Zs(), O = new Zs(), k = new oa(), A = x("UP_DOWN"), le = oe(), N = s(() => A.value === "HIGH_LOW" ? "HIGH_LOW" : "UP_DOWN"), P = s(() => ie.value === "en-US" ? ge : V), ue = (e) => S.perms.includes("*") || S.perms.includes(e), F = s(() => ue("prediction_config:lists")), I = F, fe = s(() => Bi(S.userInfo.id)), L = x(null), R = x([]), z = x(""), B = x(""), H = x(""), _e = s(() => R.value.find((e) => e.site_id === z.value)?.games.find((e) => e.game_type === N.value)?.symbols ?? []), ve = x([]), ye = x([]), U = x(""), be = s(() => ec(_e.value, ye.value, ve.value, Object.keys(W.value).filter((e) => mt(e) && (pt(e) ?? 0) > 0))), xe = s(() => be.value.map((e) => e.symbol).filter((e) => e.toLowerCase().includes(H.value.toLowerCase()))), W = x({}), G = x({}), Se = x(null), Ee = x([]), Oe = x(!1), ke = x("35"), Ae = x("通过商户玩法配置页面保存配置"), je = x(""), Me = x(!1), Ne = x(!1), Pe = x(""), Fe = x(!1), Ie = x(!1), Le = x(""), Re = x(!1), ze = x(!1), Be = x(null), Ve = s(() => {
			switch (Be.value?.key) {
				case "predictionPages.siteConfig.legacyConfirmed": return "success";
				case "predictionPages.pending":
				case "predictionPages.siteConfig.refreshFailed": return "warning";
				default: return "error";
			}
		}), K = oe(null), He = oe(null), Ue = oe(null), We, Ge, Ke = 0, qe = s(() => y("predictionPages.siteConfig.enablePair")), Je = s(() => K.value && L.value && K.value.operator_id === L.value.operator_id && K.value.agent_id === L.value.agent_id && K.value.body.site_id === z.value && K.value.body.game_type === N.value && K.value.body.symbol === B.value ? K.value : null), Ye = x(null), Xe = s(() => He.value && Ye.value && He.value.operator_id === fe.value && He.value.operator_id === Ye.value.operator_id && He.value.agent_id === Ye.value.agent_id), Ze = s(() => Me.value || Ne.value && !be.value.length && !B.value && !U.value), Qe = s(() => F.value && I.value && L.value?.operator_id === fe.value && !!Se.value && (N.value === "UP_DOWN" ? Ee.value.length === 5 : Ee.value.length > 0) && !Le.value && !K.value && !He.value && !ze.value && !Ie.value && !Fe.value), $e = s(() => Ee.value.find((e) => e.duration_seconds === ke.value)), et = s(() => Se.value?.effective.rules.find((e) => e.duration_seconds === ke.value)), tt = () => JSON.stringify({
			enabled: Oe.value,
			rows: Ee.value.map((e) => ({
				duration: e.duration_seconds,
				enabled: e.enabled,
				maximum: e.maximum_stake,
				minimum: e.minimum_stake,
				odds: e.fixed_odds
			})),
			reason: Ae.value
		}), nt = s(() => !!Se.value && !!je.value && tt() !== je.value);
		function rt() {
			return L.value ? {
				...L.value,
				site_id: z.value,
				game_type: N.value,
				symbol: B.value,
				public_version: Se.value?.effective.public_version ?? "",
				site_version: Se.value?.stored.version ?? ""
			} : null;
		}
		function it() {
			ze.value = !1;
			try {
				K.value = ic(sessionStorage);
			} catch {
				ze.value = !0;
			}
			try {
				He.value = Ta(sessionStorage);
			} catch {
				ze.value = !0;
			}
		}
		function at() {
			k.close(), Be.value = null, Ue.value = null, We?.abort(), Ie.value = !1;
		}
		function ot() {
			at(), O.close(), Se.value = null, Ee.value = [], je.value = "", Ae.value = "通过商户玩法配置页面保存配置", Le.value = "", Re.value = !1, Fe.value = !1, it();
		}
		function st(e) {
			na(e, z.value, B.value, N.value), Se.value = e, Ee.value = ia(e), Oe.value = e.stored.enabled, W.value[B.value] = e, G.value[B.value] = "configured", Ae.value = "通过商户玩法配置页面保存配置", je.value = tt(), it();
		}
		function ct(e) {
			let t = e?.error_code;
			return t === "NOT_FOUND" ? "predictionPages.siteConfig.pairMissing" : t === "UNAVAILABLE" ? "predictionPages.siteConfig.siteUnavailable" : t === "PERMISSION_DENIED" ? "predictionPages.siteConfig.accessDenied" : "predictionPages.loadFailed";
		}
		async function lt() {
			ot(), se.close(), Ge = void 0, Ne.value = !1;
			let e = T.next(), t = fe.value, n = S.token;
			if (L.value = null, Ye.value = null, C.close(), ut(), R.value = [], ve.value = [], ye.value = [], U.value = "", z.value = "", B.value = "", W.value = {}, G.value = {}, Pe.value = "", Me.value = !1, !(!F.value || !t)) {
				Me.value = !0;
				try {
					let r = await i(e.signal);
					if (!e.current() || fe.value !== t || S.token !== n) return;
					if ($i(r), r.actor.operator_id !== t) throw Error("IDENTITY_UNCONFIRMED");
					L.value = r.actor, R.value = r.sites, K.value?.operator_id === t && K.value.agent_id === r.actor.agent_id && (A.value = K.value.body.game_type);
					let a = K.value?.operator_id === t ? r.sites.find((e) => e.site_id === K.value?.body.site_id)?.site_id : void 0;
					(a || r.sites.length === 1) && (z.value = a ?? r.sites[0].site_id);
				} catch (t) {
					e.current() && (Pe.value = ct(t));
				} finally {
					e.current() && (Me.value = !1);
				}
			}
		}
		async function ut() {
			let e = C.next(), t = He.value, n = fe.value, r = S.token;
			if (!(!t || t.operator_id !== n || !F.value)) try {
				let i = await v(t.body.symbol, e.signal);
				if (!e.current() || fe.value !== n || S.token !== r) return;
				xa(i.configuration) === t.body.symbol && i.configuration.agent_id === t.agent_id && (Ye.value = {
					operator_id: t.operator_id,
					agent_id: t.agent_id
				});
			} catch {}
		}
		async function dt() {
			ot();
			let e = se.next(), r = z.value, i = JSON.stringify(L.value), a = S.token, o = N.value, s = [..._e.value];
			if (Ge = void 0, W.value = {}, G.value = {}, ve.value = [], ye.value = [], U.value = "", Ne.value = !1, A.value === "GRID" || !L.value || !r || !F.value) return;
			let c = () => e.current() && A.value !== "GRID" && F.value && S.token === a && z.value === r && N.value === o && i === JSON.stringify(L.value), l = /* @__PURE__ */ new Map(), u = {
				current: c,
				requests: l,
				read(t) {
					let n = l.get(t);
					return n || (n = h({
						site_id: r,
						game_type: o,
						symbol: t
					}, e.signal).then((e) => (na(e, r, t, o), e)), l.set(t, n)), n;
				}
			};
			Ge = u;
			for (let e of s) G.value[e] = "loading";
			let d = K.value?.body.game_type === o && K.value.body.site_id === r ? K.value.body.symbol : B.value, f = s.includes(d) ? d : s[0] ?? "", p = K.value?.body.game_type === o && K.value.body.site_id === r && s.includes(K.value.body.symbol);
			B.value = p ? f : "", p && ft(!0), Ne.value = !0;
			let m = Promise.allSettled([t(e.signal).then((e) => {
				ec([], [], e), c() && (ve.value = e);
			}), n(e.signal, o).then((e) => {
				let t = $s(e, o);
				if (c() && (ye.value = t, !p)) {
					let e = s.filter((e) => t.includes(e)), n = e.includes(f) ? f : e[0] ?? "";
					B.value === n ? ft(!0) : B.value = n;
				}
			})]).then((e) => {
				c() && e.some((e) => e.status === "rejected") && (U.value = "predictionPages.siteConfig.incompleteCatalog");
			}), g = s.filter((e) => e !== f);
			await Promise.all([m, ...Array.from({ length: Math.min(3, g.length) }, async () => {
				for (; c() && g.length;) {
					let e = g.shift();
					if (G.value[e] !== "loading") continue;
					let t = u.read(e);
					try {
						let n = await t;
						if (!c() || l.get(e) !== t) continue;
						W.value[e] = n, G.value[e] = "configured";
					} catch (n) {
						if (!c() || l.get(e) !== t) continue;
						G.value[e] = n?.error_code === "NOT_FOUND" ? "unconfigured" : "unavailable", l.delete(e);
					}
				}
			})]), c() && (Ne.value = !1);
		}
		async function ft(e = !1) {
			ot();
			let t = O.next(), n = {
				site_id: z.value,
				game_type: N.value,
				symbol: B.value
			}, r = JSON.stringify(L.value), i = Ge;
			if (ke.value = "35", A.value === "GRID" || !F.value || !L.value || !n.site_id || !_e.value.includes(n.symbol)) return;
			Fe.value = !0, e || i?.requests.delete(n.symbol);
			let a = e && i?.current() ? i.read(n.symbol) : h(n, t.signal);
			try {
				let e = await a;
				if (i?.current() && i.requests.get(n.symbol) === a && (W.value[n.symbol] = e, G.value[n.symbol] = "configured"), !t.current() || r !== JSON.stringify(L.value) || n.site_id !== z.value || n.game_type !== N.value || n.symbol !== B.value) return;
				st(e), ke.value = Ee.value[0]?.duration_seconds ?? "";
			} catch (e) {
				if (i?.current() && i.requests.get(n.symbol) === a && (G.value[n.symbol] = e?.error_code === "NOT_FOUND" ? "unconfigured" : "unavailable", i.requests.delete(n.symbol)), !t.current()) return;
				Re.value = e?.error_code === "NOT_FOUND", G.value[n.symbol] = Re.value ? "unconfigured" : "unavailable", Le.value = ct(e);
			} finally {
				t.current() && i?.requests.get(n.symbol) === a && i.requests.delete(n.symbol), t.current() && (Fe.value = !1);
			}
		}
		function pt(e) {
			let t = e === B.value ? Se.value : W.value[e];
			return t ? e === B.value && (N.value === "UP_DOWN" ? Ee.value.length === 5 : Ee.value.length > 0) ? Oe.value ? Ee.value.filter((e) => e.enabled).length : 0 : t.effective.rules.filter((e) => e.enabled && (N.value === "HIGH_LOW" || e.stake_tiers.some((e) => !e.retired && e.enabled))).length : null;
		}
		function mt(e) {
			return e === B.value && Se.value ? Oe.value : W.value[e]?.stored.enabled ?? !1;
		}
		function ht(e) {
			return !Qe.value || G.value[e] !== "configured" || e !== B.value && nt.value;
		}
		function gt(e) {
			if (_e.value.includes(e)) {
				if (e !== B.value && (nt.value || Ie.value || K.value)) {
					r.warning(y("predictionPages.siteConfig.resolvePending"));
					return;
				}
				B.value = e;
			}
		}
		async function _t(e, t) {
			if (typeof t != "boolean" || ht(e)) return;
			let n = JSON.stringify(L.value), r = z.value;
			e !== B.value && (B.value = e);
			let i = Ke;
			if (Fe.value) {
				let t = Ge?.requests.get(e);
				if (t) try {
					await t;
				} catch {
					return;
				}
			}
			i !== Ke || n !== JSON.stringify(L.value) || r !== z.value || B.value !== e || !Qe.value || (at(), Oe.value = t);
		}
		function vt() {
			L.value && z.value && B.value ? ft() : lt();
		}
		async function yt(e) {
			if (A.value !== e && !(A.value === "GRID" && le.value && !await le.value.confirmLeave())) {
				if (A.value !== "GRID" && (nt.value || K.value || He.value)) {
					r.warning(y("predictionPages.siteConfig.resolvePending"));
					return;
				}
				A.value = e, H.value = "", ot(), B.value = "", dt();
			}
		}
		async function bt() {
			let e = rt();
			if (!Qe.value || !Se.value || !L.value || !e) return;
			let t;
			try {
				t = aa(Se.value, Ee.value, Oe.value, Ae.value, Zi());
			} catch {
				Be.value = { key: "predictionPages.invalidSave" };
				return;
			}
			if (!k.next(e).current(rt()) || !F.value || !I.value) return;
			let n;
			try {
				n = oc(sessionStorage, L.value, t), it();
			} catch {
				ze.value = !0;
				return;
			}
			await St(n);
		}
		function xt() {
			it(), Je.value && F.value && I.value && !Ie.value && !ze.value && St(Je.value);
		}
		async function St(e) {
			let t = rt();
			if (!t) return;
			let n = k.next(t), i = new AbortController();
			We = i;
			let a = () => n.current(rt()) && F.value && I.value;
			Ie.value = !0, Be.value = null, Ue.value = null;
			try {
				let t = await dc(sessionStorage, e, (e) => g(e, i.signal), async (e) => {
					let t = await h({
						site_id: e.site_id,
						game_type: e.game_type,
						symbol: e.symbol
					}, i.signal);
					return na(t, e.site_id, e.symbol, e.game_type), t;
				});
				if (!a()) return;
				it(), t.status === "success" ? (Ue.value = t.value.receipt, t.latest ? (st(t.latest), Le.value = "", Be.value = null, r.success(y("predictionPages.ownerConfig.saved"))) : (Se.value = null, Ee.value = [], je.value = "", Le.value = "predictionPages.siteConfig.refreshAfterSave", Be.value = { key: "predictionPages.siteConfig.refreshFailed" })) : t.status !== "superseded" && (Be.value = {
					key: t.status === "unknown" ? "predictionPages.pending" : "predictionPages.rejected",
					code: zi(t.error?.error_code)
				});
			} catch {
				a() && (it(), Be.value = { key: "predictionPages.pending" });
			} finally {
				We === i && (Ie.value = !1);
			}
		}
		async function Ct() {
			if (it(), !He.value || !Xe.value || !F.value || !I.value || Ie.value || ze.value) return;
			let e = He.value, t = S.token, n = Ke, r = new AbortController(), i = () => n === Ke && t === S.token && Xe.value && F.value && I.value;
			We = r, Ie.value = !0;
			try {
				let t = await ja(sessionStorage, e, (e) => _(e, r.signal));
				if (!i()) return;
				it(), Be.value = { key: t.status === "success" ? "predictionPages.siteConfig.legacyConfirmed" : "predictionPages.pending" };
			} catch {
				i() && (it(), Be.value = { key: "predictionPages.pending" });
			} finally {
				We === r && (Ie.value = !1);
			}
		}
		function wt(e) {
			let t = N.value === "UP_DOWN" ? BigInt(e.observation_seconds) : BigInt(e.duration_seconds);
			return N.value === "HIGH_LOW" && t >= 60n && t % 60n == 0n ? y("predictionPages.siteConfig.minutesLabel", { count: String(t / 60n) }) : y("predictionPages.ownerConfig.secondsShort", { seconds: String(t) });
		}
		function Tt(e) {
			let t = e === B.value ? Se.value : W.value[e];
			return t ? ia(t).map(wt).join(" · ") : "";
		}
		function Et(e) {
			return typeof e == "string" || typeof e == "boolean" ? zi(e) : y("predictionPages.notProvided");
		}
		function Dt(e, t) {
			let n = Et(t);
			if (!/^(0|[1-9]\d*)(\.\d+)?$/.test(n)) return n;
			if (e !== "target_payout_rate") return n + "x";
			let [r, i = ""] = n.split("."), a = r + i, o = r.length + 2;
			return (o >= a.length ? a + "0".repeat(o - a.length) : a.slice(0, o) + "." + a.slice(o)).replace(/^0+(?=\d)/, "") + "%";
		}
		let Ot = (e) => re("predictionPages.fields." + e) ? y("predictionPages.fields." + e) : e;
		return ce(z, () => {
			Ke++, B.value = "", dt();
		}, { flush: "sync" }), ce(B, () => {
			Ke++, ft(!0);
		}, { flush: "sync" }), ce(() => [
			S.userInfo.id,
			S.token,
			F.value,
			I.value
		], () => {
			Ke++, at(), T.close(), se.close(), O.close(), C.close(), lt();
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(() => {
			Ke++, at(), T.close(), se.close(), O.close(), C.close();
		}), (e, t) => (b(), c(E(M), { locale: P.value }, {
			default: D(() => [d("section", fc, [d("nav", {
				class: "game-tabs",
				"aria-label": E(y)("predictionPages.ownerConfig.chooseGame")
			}, [
				m(E(j), {
					type: A.value === "UP_DOWN" ? "primary" : void 0,
					"aria-pressed": A.value === "UP_DOWN",
					onClick: t[0] ||= (e) => yt("UP_DOWN")
				}, {
					default: D(() => [p(w(E(y)("predictionPages.games.UP_DOWN")), 1), d("small", null, w(E(y)("predictionPages.ownerConfig.upDescription")), 1)]),
					_: 1
				}, 8, ["type", "aria-pressed"]),
				m(E(j), {
					type: A.value === "HIGH_LOW" ? "primary" : void 0,
					"aria-pressed": A.value === "HIGH_LOW",
					onClick: t[1] ||= (e) => yt("HIGH_LOW")
				}, {
					default: D(() => [p(w(E(y)("predictionPages.games.HIGH_LOW")), 1), d("small", null, w(E(y)("predictionPages.ownerConfig.selfDescription")), 1)]),
					_: 1
				}, 8, ["type", "aria-pressed"]),
				m(E(j), {
					type: A.value === "GRID" ? "primary" : void 0,
					"aria-pressed": A.value === "GRID",
					onClick: t[2] ||= (e) => yt("GRID")
				}, {
					default: D(() => [p(w(E(y)("predictionPages.ownerConfig.grid")), 1), d("small", null, w(E(y)("predictionPages.ownerConfig.gridDescription")), 1)]),
					_: 1
				}, 8, ["type", "aria-pressed"])
			], 8, pc), A.value === "GRID" ? (b(), c(us, {
				key: 1,
				ref_key: "gridRef",
				ref: le
			}, null, 512)) : (b(), u(o, { key: 0 }, [R.value.length > 1 ? (b(), c(E(me), {
				key: 0,
				modelValue: z.value,
				"onUpdate:modelValue": t[3] ||= (e) => z.value = e,
				placeholder: E(y)("predictionPages.siteConfig.chooseSite"),
				"aria-label": E(y)("predictionPages.siteConfig.site"),
				disabled: Ie.value || nt.value || !!K.value || !!He.value
			}, {
				default: D(() => [(b(!0), u(o, null, ae(R.value, (e, t) => (b(), c(E(pe), {
					key: e.site_id,
					label: E(y)("predictionPages.siteConfig.siteNumber", { n: t + 1 }),
					value: e.site_id
				}, null, 8, ["label", "value"]))), 128))]),
				_: 1
			}, 8, [
				"modelValue",
				"placeholder",
				"aria-label",
				"disabled"
			])) : l("", !0), F.value ? Ze.value ? (b(), c(Tn, {
				key: 2,
				loading: Ze.value,
				"min-height": "max(280px, calc(100dvh - 220px))"
			}, null, 8, ["loading"])) : (b(), u("div", mc, [d("aside", {
				class: "symbol-directory",
				"aria-label": E(y)("predictionPages.symbolDirectory")
			}, [
				d("h3", null, [p(w(E(y)("predictionPages.ownerConfig.pairs")) + " ", 1), d("small", null, w(E(y)("predictionPages.ownerConfig.pairCount", { count: be.value.length })), 1)]),
				m(E(de), {
					modelValue: H.value,
					"onUpdate:modelValue": t[4] ||= (e) => H.value = e,
					clearable: "",
					"aria-label": E(y)("predictionPages.searchSymbol"),
					placeholder: E(y)("predictionPages.searchSymbol")
				}, null, 8, [
					"modelValue",
					"aria-label",
					"placeholder"
				]),
				U.value ? (b(), c(E(a), {
					key: 0,
					type: "error",
					title: E(y)(U.value)
				}, {
					action: D(() => [m(E(j), {
						size: "small",
						disabled: nt.value || Ie.value || !!K.value || Ne.value,
						onClick: dt
					}, {
						default: D(() => [p(w(E(y)("predictionPages.siteConfig.retryDirectory")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					_: 1
				}, 8, ["title"])) : l("", !0),
				Pe.value ? (b(), c(E(a), {
					key: 1,
					type: "error",
					title: E(y)(Pe.value)
				}, {
					action: D(() => [m(E(j), {
						"data-action": "retry-catalog",
						size: "small",
						disabled: Me.value,
						onClick: lt
					}, {
						default: D(() => [p(w(E(y)("predictionPages.retry")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					_: 1
				}, 8, ["title"])) : l("", !0),
				!Me.value && !Pe.value && !xe.value.length ? (b(), u("p", gc, w(R.value.length ? z.value ? _e.value.length ? E(y)("predictionPages.siteConfig.noMatch") : E(y)("predictionPages.siteConfig.noPairs") : E(y)("predictionPages.siteConfig.chooseSiteHint") : E(y)("predictionPages.siteConfig.noSites")), 1)) : l("", !0),
				d("div", _c, [(b(!0), u(o, null, ae(xe.value, (e) => (b(), u("div", {
					key: e,
					class: te(["symbol-entry", { selected: e === B.value }])
				}, [d("button", {
					type: "button",
					class: "symbol-option",
					"data-symbol": e,
					"aria-pressed": e === B.value,
					disabled: !_e.value.includes(e),
					onClick: (t) => gt(e)
				}, [
					m(E(ee), { symbol: e }, null, 8, ["symbol"]),
					_e.value.includes(e) ? G.value[e] === "loading" ? (b(), u("span", bc, w(E(y)("predictionPages.loading")), 1)) : G.value[e] === "unconfigured" ? (b(), u("span", xc, w(E(y)("predictionPages.unconfigured")), 1)) : pt(e) === null ? (b(), u("span", Sc, w(E(y)("predictionPages.unavailableConfig")), 1)) : (b(), u("span", Cc, w(Tt(e)), 1)) : (b(), u("span", yc, w(ye.value.includes(e) ? E(y)("predictionPages.siteConfig.notAvailable") : E(y)("predictionPages.unconfigured")), 1)),
					e === B.value && nt.value ? (b(), u("span", wc, w(E(y)("predictionPages.unsaved")), 1)) : l("", !0)
				], 8, vc), G.value[e] === "configured" ? (b(), u("div", Tc, [m(E(he), {
					"inline-prompt": "",
					"active-text": E(y)("predictionPages.siteConfig.open"),
					"inactive-text": E(y)("predictionPages.off"),
					"data-symbol-enabled": e,
					"aria-label": `${e} ${qe.value}`,
					"model-value": mt(e),
					disabled: ht(e),
					onChange: (t) => _t(e, t)
				}, null, 8, [
					"active-text",
					"inactive-text",
					"data-symbol-enabled",
					"aria-label",
					"model-value",
					"disabled",
					"onChange"
				])])) : l("", !0)], 2))), 128))])
			], 8, hc), d("main", Ec, [
				d("header", Dc, [d("div", null, [d("h3", null, w(B.value || E(y)("predictionPages.selectSymbol")) + " · " + w(E(y)("predictionPages.games." + N.value)), 1), d("p", null, w(E(y)("predictionPages.ownerConfig.merchantScope")), 1)]), d("div", Oc, [nt.value ? (b(), u("span", kc, w(E(y)("predictionPages.unsaved")), 1)) : l("", !0), E(I) ? (b(), c(E(j), {
					key: 1,
					"data-action": "save",
					type: "primary",
					loading: Ie.value,
					disabled: !Qe.value,
					onClick: bt
				}, {
					default: D(() => [p(w(E(y)("predictionPages.ownerConfig.save")), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : l("", !0)])]),
				Le.value ? (b(), c(E(a), {
					key: 0,
					type: "error",
					title: E(y)(Le.value)
				}, {
					action: D(() => [F.value ? (b(), c(E(j), {
						key: 0,
						disabled: Fe.value || Me.value || Ie.value || nt.value || !!K.value || !!He.value,
						onClick: vt
					}, {
						default: D(() => [p(w(E(y)("predictionPages.retry")), 1)]),
						_: 1
					}, 8, ["disabled"])) : l("", !0)]),
					_: 1
				}, 8, ["title"])) : l("", !0),
				fe.value ? l("", !0) : (b(), c(E(a), {
					key: 1,
					type: "error",
					title: E(y)("predictionPages.identityError")
				}, null, 8, ["title"])),
				Re.value ? (b(), c(E(a), {
					key: 2,
					type: "info",
					title: E(y)("predictionPages.siteConfig.unconfiguredHint")
				}, null, 8, ["title"])) : l("", !0),
				He.value ? (b(), c(E(a), {
					key: 3,
					type: "warning",
					title: E(y)("predictionPages.siteConfig.legacyTitle")
				}, f({
					default: D(() => [
						d("p", null, w(E(y)("predictionPages.siteConfig.legacyDescription")), 1),
						d("p", null, w(He.value.body.symbol) + " · " + w(He.value.body.client_request_id), 1),
						Xe.value ? l("", !0) : (b(), u("p", Ac, w(E(y)("predictionPages.siteConfig.originalAccount")), 1))
					]),
					_: 2
				}, [Xe.value ? {
					name: "action",
					fn: D(() => [m(E(j), {
						disabled: Ie.value || !E(I) || ze.value,
						onClick: Ct
					}, {
						default: D(() => [p(w(E(y)("predictionPages.siteConfig.confirmLegacy")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					key: "0"
				} : void 0]), 1032, ["title"])) : l("", !0),
				ze.value ? (b(), c(E(a), {
					key: 4,
					type: "error",
					title: E(y)("predictionPages.storageError")
				}, null, 8, ["title"])) : K.value ? (b(), c(E(a), {
					key: 5,
					type: "warning",
					title: E(y)("predictionPages.pending")
				}, f({
					default: D(() => [Je.value ? (b(), u(o, { key: 0 }, [
						d("p", null, [p(w(E(y)("predictionPages.fields.client_request_id")) + ": ", 1), d("code", null, w(Je.value.body.client_request_id), 1)]),
						d("p", null, w(Je.value.body.symbol) + " · " + w(E(y)("predictionPages.siteConfig.pendingVersions", {
							site: Je.value.body.site_id,
							base: Je.value.body.based_on_public_version,
							version: Je.value.body.based_on_site_version
						})), 1),
						d("ul", null, [(b(!0), u(o, null, ae(Je.value.body.overrides, (e) => (b(), u("li", { key: e.duration_seconds }, [
							p(w(e.duration_seconds) + "s · " + w(e.enabled === void 0 ? E(y)("predictionPages.siteConfig.inheritOriginal") : e.enabled ? E(y)("predictionPages.on") : E(y)("predictionPages.off")) + " · " + w(e.maximum_stake ?? e.stake_tiers?.[0]?.maximum_stake ?? E(y)("predictionPages.siteConfig.inheritPlatform")), 1),
							e.fixed_odds === void 0 ? l("", !0) : (b(), u("span", jc, " · " + w(E(y)("predictionPages.table.fixed_odds")) + " " + w(e.fixed_odds) + "x", 1)),
							e.minimum_stake === void 0 ? l("", !0) : (b(), u("span", Mc, " · " + w(E(y)("predictionPages.fields.minimum_stake")) + " " + w(e.minimum_stake) + " USDT", 1))
						]))), 128))])
					], 64)) : (b(), u("p", Nc, w(E(y)("predictionPages.otherPending")), 1))]),
					_: 2
				}, [Je.value && E(I) ? {
					name: "action",
					fn: D(() => [m(E(j), {
						disabled: Ie.value,
						"data-action": "replay",
						onClick: xt
					}, {
						default: D(() => [p(w(E(y)("predictionPages.confirmOriginal")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					key: "0"
				} : void 0]), 1032, ["title"])) : l("", !0),
				Be.value ? (b(), c(E(a), {
					key: 6,
					type: Ve.value,
					closable: Ve.value === "success",
					onClose: t[5] ||= (e) => Be.value = null
				}, {
					default: D(() => [p(w(E(y)(Be.value.key)), 1), Be.value.code ? (b(), u(o, { key: 0 }, [p(" · " + w(Be.value.code), 1)], 64)) : l("", !0)]),
					_: 1
				}, 8, ["type", "closable"])) : l("", !0),
				Fe.value ? (b(), c(Tn, {
					key: 7,
					class: "config-loading",
					loading: Fe.value
				}, null, 8, ["loading"])) : l("", !0),
				Se.value ? (b(), u(o, { key: 8 }, [
					Oe.value ? l("", !0) : (b(), c(E(a), {
						key: 0,
						type: "info",
						title: E(y)("predictionPages.ownerConfig.symbolDisabled")
					}, null, 8, ["title"])),
					Se.value.adjustments.length ? (b(), c(E(a), {
						key: 1,
						type: "info",
						title: E(y)("predictionPages.siteConfig.adjusted")
					}, null, 8, ["title"])) : l("", !0),
					E(I) ? l("", !0) : (b(), c(E(a), {
						key: 2,
						type: "info",
						title: E(y)("predictionPages.readOnlyConfig")
					}, null, 8, ["title"])),
					d("nav", {
						class: "room-tabs",
						"aria-label": N.value === "UP_DOWN" ? E(y)("predictionPages.observationRoom") : E(y)("predictionPages.ownerConfig.supportedPeriods")
					}, [(b(!0), u(o, null, ae(Ee.value, (e) => (b(), u("button", {
						key: e.duration_seconds,
						type: "button",
						"data-room": e.duration_seconds,
						"aria-pressed": ke.value === e.duration_seconds,
						class: te({ active: ke.value === e.duration_seconds }),
						onClick: (t) => ke.value = e.duration_seconds
					}, w(wt(e)), 11, Fc))), 128))], 8, Pc),
					$e.value && et.value ? (b(), u(o, { key: 3 }, [
						d("div", Ic, [d("div", null, [d("h3", null, w(wt($e.value)) + " · " + w(N.value === "UP_DOWN" ? E(y)("predictionPages.observationRoom") : E(y)("predictionPages.ownerConfig.supportedPeriods")), 1)]), d("label", Lc, [p(w(E(y)("predictionPages.roomEnabled")), 1), m(E(he), {
							modelValue: $e.value.enabled,
							"onUpdate:modelValue": t[6] ||= (e) => $e.value.enabled = e,
							"data-field": "enabled",
							"aria-label": E(y)("predictionPages.roomEnabled"),
							disabled: !Qe.value,
							onChange: at
						}, null, 8, [
							"modelValue",
							"aria-label",
							"disabled"
						])])]),
						$e.value.inherited_enabled ? (b(), u("p", Rc, w(E(y)("predictionPages.siteConfig.inheritedRoom")), 1)) : l("", !0),
						d("div", zc, [
							N.value === "UP_DOWN" ? (b(), u("article", Bc, [
								d("h4", null, w(E(y)("predictionPages.oddsSettings")), 1),
								d("p", Vc, w(E(y)("predictionPages.siteConfig.dynamicOdds")), 1),
								d("dl", Hc, [(b(), u(o, null, ae(["target_payout_rate", "maximum_odds"], (e) => d("div", { key: e }, [d("dt", null, [p(w(Ot(e)), 1), m(On, {
									label: Ot(e),
									content: E(y)("predictionPages.siteConfig." + e + "Help"),
									"help-label": E(y)("predictionPages.siteConfig.helpLabel", { label: Ot(e) })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), d("dd", null, w(Dt(e, et.value[e])), 1)])), 64))]),
								d("span", Uc, w(E(y)("predictionPages.readOnly")), 1)
							])) : l("", !0),
							N.value === "HIGH_LOW" ? (b(), u("article", Wc, [
								d("h4", null, w(E(y)("predictionPages.oddsSettings")) + " · " + w(wt($e.value)), 1),
								d("p", Gc, w(E(y)("predictionPages.siteConfig.fixedOddsHint")), 1),
								d("dl", Kc, [d("div", null, [d("dt", null, [p(w(E(y)("predictionPages.siteConfig.effectiveOdds")), 1), m(On, {
									label: E(y)("predictionPages.table.fixed_odds"),
									content: E(y)("predictionPages.siteConfig.fixedOddsHelp"),
									"help-label": E(y)("predictionPages.siteConfig.helpLabel", { label: E(y)("predictionPages.table.fixed_odds") })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), d("dd", qc, w(Dt("fixed_odds", et.value.fixed_odds)), 1)])]),
								d("span", Jc, w(E(y)("predictionPages.readOnly")), 1)
							])) : l("", !0),
							d("article", Yc, [
								d("h4", null, w(E(y)("predictionPages.stakeLimits")) + " · " + w(wt($e.value)), 1),
								d("p", Xc, w(E(y)("predictionPages.siteConfig.stakeHint")), 1),
								d("div", Zc, [N.value === "UP_DOWN" ? (b(), u("dl", Qc, [d("dt", null, [p(w(E(y)("predictionPages.fields.minimum_stake")), 1), m(On, {
									label: E(y)("predictionPages.fields.minimum_stake"),
									content: E(y)("predictionPages.siteConfig.upDownMinimumHelp"),
									"help-label": E(y)("predictionPages.siteConfig.helpLabel", { label: E(y)("predictionPages.fields.minimum_stake") })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), d("dd", null, w(Et(et.value.stake_tiers?.find((e) => e.stake_tier_id === $e.value?.stake_tier_id)?.minimum_stake)), 1)])) : (b(), u("div", $c, [d("label", null, [p(w(E(y)("predictionPages.fields.minimum_stake")), 1), m(On, {
									label: E(y)("predictionPages.fields.minimum_stake"),
									content: E(y)("predictionPages.siteConfig.minimumHelp"),
									"help-label": E(y)("predictionPages.siteConfig.helpLabel", { label: E(y)("predictionPages.fields.minimum_stake") })
								}, null, 8, [
									"label",
									"content",
									"help-label"
								])]), m(E(de), {
									modelValue: $e.value.minimum_stake,
									"onUpdate:modelValue": t[7] ||= (e) => $e.value.minimum_stake = e,
									"data-field": "minimum_stake",
									"aria-label": E(y)("predictionPages.fields.minimum_stake"),
									disabled: !Qe.value,
									onInput: at
								}, {
									append: D(() => [...t[9] ||= [p("USDT", -1)]]),
									_: 1
								}, 8, [
									"modelValue",
									"aria-label",
									"disabled"
								])])), d("div", null, [
									d("label", null, [p(w(E(y)("predictionPages.fields.maximum_stake")), 1), m(On, {
										label: E(y)("predictionPages.fields.maximum_stake"),
										content: E(y)("predictionPages.siteConfig.maximumHelp"),
										"help-label": E(y)("predictionPages.siteConfig.helpLabel", { label: E(y)("predictionPages.fields.maximum_stake") })
									}, null, 8, [
										"label",
										"content",
										"help-label"
									])]),
									m(E(de), {
										modelValue: $e.value.maximum_stake,
										"onUpdate:modelValue": t[8] ||= (e) => $e.value.maximum_stake = e,
										"data-field": "maximum_stake",
										"aria-label": E(y)("predictionPages.fields.maximum_stake"),
										disabled: !Qe.value || !$e.value.editable,
										onInput: at
									}, null, 8, [
										"modelValue",
										"aria-label",
										"disabled"
									]),
									d("small", null, w(E(y)("predictionPages.siteConfig.effectiveLimit", { amount: $e.value.effective_maximum })), 1)
								])])
							])
						])
					], 64)) : l("", !0)
				], 64)) : l("", !0)
			])])) : (b(), c(E(a), {
				key: 1,
				type: "warning",
				title: E(y)("predictionPages.noPermission")
			}, null, 8, ["title"]))], 64))])]),
			_: 1
		}, 8, ["locale"]));
	}
}), [["__scopeId", "data-v-c596374d"]]), tl = /* @__PURE__ */ h({
	__name: "index",
	setup(e) {
		let { t } = De(), n = Ce().api, r = we(), i = oe(null), o = x(!1), l = x(!1), u = s(() => r.userInfo.can_manage_prediction_config === !0 && (r.perms.includes("*") || r.perms.includes("prediction_config:lists")) && Bi(r.userInfo.id) !== null), d = s(() => `${r.userInfo.id}:${r.token}`), f = 0, h;
		async function g() {
			let e = ++f, t = d.value;
			if (h?.abort(), i.value = null, l.value = !1, o.value = !1, !u.value) return;
			h = new AbortController(), o.value = !0;
			let a = () => e === f && t === d.value && u.value;
			try {
				let e = await n.ownerConfigurationModel(h.signal);
				if (!a()) return;
				if (e.actor?.operator_id !== Bi(r.userInfo.id) || ![
					"AGENT_V1",
					"SITE_V1",
					"OWNER_V1",
					"SCOPED_OWNER_V1"
				].includes(e.config_model)) throw Error("INVALID_MODEL");
				if (e.config_model === "SCOPED_OWNER_V1" && e.actor.kind === "SITE") {
					let t = e.actor;
					if (t.agent_id !== "0" || !J(t.tenant_id, !0) || !Array.isArray(t.site_ids) || t.site_ids.length !== 1 || !J(t.site_ids[0], !0)) throw Error("INVALID_SITES");
					let r = Ia(localStorage), o = r?.operator_id === t.operator_id && r.kind === "SITE" ? r.config_site_id : void 0, s = Co(Mo(sessionStorage, t))?.command.site_id, c = t.site_ids[0];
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
				if (!la(e.actor) || e.config_model === "SCOPED_OWNER_V1" !== ca(e.actor)) throw Error("INVALID_MODEL");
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
				e === f && (o.value = !1);
			}
		}
		return ce(() => [d.value, u.value], () => {
			g();
		}, {
			immediate: !0,
			flush: "sync"
		}), ne(() => {
			f++, h?.abort();
		}), (e, n) => u.value ? o.value ? (b(), c(Tn, {
			key: 1,
			loading: o.value,
			"min-height": "max(420px, calc(100dvh - var(--mm-navbar-height, 64px) - 24px))"
		}, null, 8, ["loading"])) : l.value ? (b(), c(E(a), {
			key: 2,
			type: "error",
			title: E(t)("predictionPages.siteConfig.accountLoadFailed")
		}, {
			action: D(() => [m(E(j), { onClick: n[0] ||= (e) => g() }, {
				default: D(() => [p(w(E(t)("predictionPages.retry")), 1)]),
				_: 1
			})]),
			_: 1
		}, 8, ["title"])) : i.value?.config_model === "OWNER_V1" || i.value?.config_model === "SCOPED_OWNER_V1" ? (b(), c(Xs, {
			key: `${d.value}:${i.value.actor.config_site_id ?? ""}`,
			actor: i.value.actor
		}, null, 8, ["actor"])) : i.value?.config_model === "SITE_V1" ? (b(), c(el, { key: d.value })) : (b(), c(E(a), {
			key: 5,
			type: "warning",
			title: E(t)("predictionPages.siteConfig.unsupportedMode")
		}, null, 8, ["title"])) : (b(), c(E(a), {
			key: 0,
			type: "warning",
			title: E(t)("predictionPages.siteConfig.accountPermission")
		}, null, 8, ["title"]));
	}
}), nl = {
	class: "mm-prediction-game-config mm-ui",
	"data-mm-component": "prediction-game-config"
}, rl = /* @__PURE__ */ h({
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
		ie(W, {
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
		let n = s(() => `${t.adapter.role}:${t.context.operatorId}:${t.context.identityKey}`), r = s(() => /^[1-9]\d*$/.test(t.context.operatorId) && !!t.context.identityKey);
		return (t, i) => (b(), u("section", nl, [r.value ? (b(), c(C(e.adapter.role === "platform" ? Li : tl), { key: n.value })) : (b(), c(E(a), {
			key: 0,
			type: "error",
			title: E(xe)(e.translate, "predictionPages.operatorIdentityUnavailable")
		}, null, 8, ["title"]))]));
	}
});
//#endregion
export { rl as MmPredictionGameConfig, ye as predictionConfigMessages };

//# sourceMappingURL=prediction-config.js.map