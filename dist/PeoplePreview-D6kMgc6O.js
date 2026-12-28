import { a as e, c as t, i as n, l as r, o as ee, s as te, u as ne } from "./ApplicationsPreview-BdhtY0X7.js";
import { _ as re, t as i } from "./_plugin-vue_export-helper-sov_keps.js";
import { t as ie } from "./data-Czci7yd1.js";
import { c as ae, s as oe } from "./operations-view-BUlyaTBY.js";
import { i as se } from "./settings-model-DaBPAup8.js";
import { Fragment as a, computed as o, createBlock as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createSlots as ce, createTextVNode as d, createVNode as f, defineComponent as p, mergeProps as le, openBlock as m, ref as h, renderList as g, toDisplayString as _, unref as v, vModelCheckbox as ue, vModelSelect as de, vModelText as fe, watch as pe, withCtx as y, withDirectives as me, withModifiers as he } from "vue";
import { MmButton as b, MmDialog as ge, MmDrawer as _e, MmIcon as ve, MmProTable as ye, MmSegmented as be, MmTable as xe, MmTag as x, MmTooltip as Se } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/people-model.ts
var Ce = {
	platform: "总后台",
	merchant: "商户后台",
	"white-label": "白标后台"
};
function we(e) {
	return e.restrictions.length ? "已取消" : "正常";
}
function Te(e, t) {
	let n = e.filter((e) => e.leaderKey === t.key && e.status !== "已退出"), r = n.filter((e) => e.status === "跟单中");
	return {
		occupied: new Set(n.map((e) => e.uid)).size,
		executing: new Set(r.map((e) => e.uid)).size,
		managed: (Number(t.equity) + n.reduce((e, t) => e + Number(t.equity), 0)).toFixed(2)
	};
}
//#endregion
//#region src/components/copy-workspace/people-detail.ts
var Ee = [
	["id", "订单号"],
	["nickname", "带单员"],
	["product", "业务／玩法"],
	["symbol", "交易对"],
	["plannedActual", "计划／实际(U)"],
	["status", "交易状态"],
	["pnl", "交易盈亏(U)"],
	["sourceOrder", "来源带单订单"],
	["time", "下单时间"],
	["end", "结束时间"]
], S = {
	账户资产: [
		["account", "账户编号"],
		["nickname", "带单员"],
		["symbol", "币种"],
		["balance", "账户余额(U)"],
		["equity", "账户权益(U)"],
		["available", "可用余额(U)"],
		["unsettled", "待开奖本金(U)"]
	],
	带单配置: [
		["id", "配置编号"],
		["product", "玩法"],
		["minimum", "最低跟单金额(U)"],
		["shareRate", "分润比例"],
		["status", "接收状态"],
		["seat", "执行人数／上限"],
		["time", "更新时间"]
	],
	带单记录: [
		["id", "订单号"],
		["product", "业务／玩法"],
		["symbol", "交易对"],
		["status", "当前状态"],
		["counts", "已下单／应执行"],
		["unresolved", "待核查数"],
		["copyVolume", "跟单成交额(U)"],
		["copyFee", "跟单手续费(U)"],
		["pnl", "带单员盈亏(U)"],
		["copyPnl", "跟单用户盈亏(U)"],
		["time", "下单时间"],
		["end", "结束时间"]
	],
	跟单订单: Ee,
	模拟跟单: Ee,
	跟随记录: [
		["id", "跟随编号"],
		["nickname", "带单员"],
		["product", "业务／玩法"],
		["status", "跟随状态"],
		["budget", "实际投入(U)"],
		["equity", "当前权益(U)"],
		["pnl", "净盈亏(U)"],
		["openOrders", "未结束订单数"],
		["started", "开始时间"]
	],
	分润记录: [
		["id", "结算编号"],
		["nickname", "带单员"],
		["product", "业务／玩法"],
		["billable", "可分润盈利(U)"],
		["rate", "分润比例"],
		["due", "应分润(U)"],
		["actual", "已支付(U)"],
		["status", "结算状态"],
		["time", "检查时间"],
		["paidAt", "入账时间"]
	],
	待补亏损: [
		["id", "记录编号"],
		["nickname", "带单员"],
		["product", "业务／玩法"],
		["added", "累计新增待补(U)"],
		["recovered", "累计盈利抵扣(U)"],
		["terminated", "终止结转(U)"],
		["remaining", "当前待补(U)"],
		["status", "处理状态"],
		["time", "最近发生时间"]
	],
	跟单用户: [
		["id", "跟随编号"],
		["uid", "用户UID"],
		["product", "业务／玩法"],
		["account", "跟单账户"],
		["budget", "实际投入(U)"],
		["equity", "账户权益(U)"],
		["available", "可用金额(U)"],
		["paid", "已分润(U)"],
		["pnl", "已实现净盈亏(U)"],
		["floating", "浮动盈亏(U)"],
		["orders", "订单数"],
		["openOrders", "未结束订单数"],
		["status", "跟随状态"],
		["started", "开始时间"],
		["ended", "取消时间"]
	],
	收藏用户: [
		["uid", "用户UID"],
		["business", "收藏业务"],
		["status", "跟单状态"],
		["time", "收藏时间"]
	],
	申请与变更记录: [
		["id", "记录编号"],
		["business", "业务"],
		["action", "记录类型"],
		["before", "变更前"],
		["after", "变更后"],
		["reason", "说明"],
		["operator", "操作人"],
		["time", "记录时间"]
	],
	模拟资金: [
		["account", "模拟账户"],
		["nickname", "带单员"],
		["product", "业务／玩法"],
		["status", "模拟状态"],
		["budget", "初始资金(U)"],
		["balance", "账户余额(U)"],
		["equity", "模拟权益(U)"],
		["available", "可用资金(U)"],
		["occupied", "占用资金(U)"],
		["pnl", "模拟盈亏(U)"]
	],
	订单: [
		["id", "订单号"],
		["trialId", "模拟编号"],
		["sourceOrder", "来源带单订单"],
		["status", "状态"]
	],
	执行记录: [
		["signal", "信号"],
		["status", "结果"],
		["reason", "原因"],
		["order", "订单"],
		["time", "时间"]
	],
	资金流水: [
		["entry", "类型"],
		["amount", "金额(U)"],
		["balanceChange", "变动前／后(U)"],
		["order", "关联订单"],
		["time", "时间"]
	],
	处理记录: [
		["time", "时间"],
		["action", "操作"],
		["status", "状态变化"],
		["reason", "原因"]
	],
	结束进度: [
		["id", "阻塞订单"],
		["status", "状态"],
		["time", "预计结束／处理"]
	]
};
function De(e, t, n = !1) {
	let r = S[e] ?? [];
	return n && e === "分润记录" && (r = [
		["id", "结算编号"],
		["uid", "跟单用户"],
		["product", "玩法"],
		["net", "累计净盈亏(U)"],
		["remaining", "待补亏损(U)"],
		...r.slice(3)
	]), n && e === "账户资产" && (r = r.filter(([e]) => e !== "nickname" && e !== "equity")), r.map(([e, n]) => ({
		key: e,
		title: t(n),
		width: /时间|编号|订单号/.test(n) ? 160 : Math.max(98, n.length * 15 + 30),
		formatter: (e) => t(e) || "—"
	}));
}
//#endregion
//#region src/components/copy-workspace/people-labels.ts
var C = {
	"交易盈亏(U)": "Trade P&L (U)",
	交易笔数: "Trade count",
	交易表现: "Trading performance",
	入账时间: "Posted at",
	关联订单: "Related order",
	"净盈亏(U)": "Net P&L (U)",
	"初始／当前权益(U)": "Opening / current equity (U)",
	"剩余待补(U)": "Outstanding loss (U)",
	"占用资金(U)": "Committed funds (U)",
	取消时间: "Cancelled at",
	"变动前／后(U)": "Before / after (U)",
	"可用余额(U)": "Available balance (U)",
	"可用总额(U)": "Total available (U)",
	"可用资金(U)": "Available funds (U)",
	"可用金额(U)": "Available amount (U)",
	合约账户: "Futures account",
	"合约账户权益(U)": "Futures equity (U)",
	处理记录: "Action history",
	"实际投入(U)": "Actual investment (U)",
	已全部结束: "All ended",
	"已分润(U)": "Profit share paid (U)",
	"已实现净盈亏(U)": "Realized net P&L (U)",
	"已支付(U)": "Paid (U)",
	已结束交易收益率: "Return on closed trades",
	已结束订单: "Closed orders",
	"带单员ID / UID / 带单昵称": "Leader ID / UID / nickname",
	近7天最大回撤: "7-day maximum drawdown",
	近30天最大回撤: "30-day maximum drawdown",
	近90天最大回撤: "90-day maximum drawdown",
	近180天最大回撤: "180-day maximum drawdown",
	"当前初始资金(U)": "Current opening funds (U)",
	"当前剩余待补(U)": "Current outstanding loss (U)",
	"当前占用资金(U)": "Current committed funds (U)",
	"当前可用资金(U)": "Current available funds (U)",
	"当前待补(U)": "Current outstanding loss (U)",
	"当前执行人数／上限": "Current executing users / limit",
	"当前权益(U)": "Current equity (U)",
	"当前模拟权益(U)": "Current simulated equity (U)",
	"当前浮动盈亏(U)": "Current unrealized P&L (U)",
	当前状态: "Current status",
	"当前管理资金(U)": "Current managed assets (U)",
	当前账户权益: "Current account equity",
	当前资金: "Current funds",
	"当前跟单权益(U)": "Current copy equity (U)",
	"当前／累计": "Current / all-time",
	"当前／累计跟随": "Current / all-time follows",
	"待开奖本金(U)": "Pending stake (U)",
	待恢复: "Pending resumption",
	"待补亏损(U)": "Outstanding loss (U)",
	"总资产(U)": "Total assets (U)",
	"总资产估值(U)": "Total asset valuation (U)",
	"执行人数／上限": "Executing users / limit",
	接收状态: "Acceptance status",
	操作人: "Operator",
	收藏业务: "Watchlisted product",
	收藏时间: "Added at",
	日结最大回撤: "Maximum daily drawdown",
	更新时间: "Updated at",
	"最低跟单金额(U)": "Minimum copy amount (U)",
	最近发生时间: "Last activity",
	最近跟单时间: "Last followed",
	"期间净盈亏(U)": "Period net P&L (U)",
	期间已付分润: "Profit share paid",
	"期间已支付分润(U)": "Profit share paid in period (U)",
	"期间带单员盈亏(U)": "Period leader P&L (U)",
	期间投入: "Period investment",
	"期间投入(U)": "Period investment (U)",
	期间收益率: "Period return",
	期间最大回撤: "Period maximum drawdown",
	期间胜率: "Period win rate",
	"期间跟单用户盈亏(U)": "Period follower P&L (U)",
	未结束订单数: "Open orders",
	"本轮净盈亏(U)": "Round net P&L (U)",
	本轮处理记录: "Round action history",
	本轮执行: "Round executions",
	本轮模拟: "Simulation round",
	本轮独立模拟账本: "Round simulation ledger",
	本轮订单: "Round orders",
	"权益变化(U)": "Equity change (U)",
	来源带单订单: "Source lead order",
	查看该用户跟单资产: "View this user’s copy assets",
	检查时间: "Checked at",
	"模拟编号 / 带单员": "Simulation ID / leader",
	模拟项目详情: "Simulation project details",
	状态变化: "Status change",
	用户跟单情况: "User follow status",
	申请结束时间: "End requested at",
	"累计净盈亏(U)": "Cumulative net P&L (U)",
	累计已付分润: "Lifetime profit share paid",
	累计投入: "Lifetime investment",
	"累计新增待补(U)": "Cumulative losses added (U)",
	"累计盈利抵扣(U)": "Cumulative profit offsets (U)",
	累计跟随人数: "Lifetime followers",
	"终止结转(U)": "Closed carryforward (U)",
	结束中: "Ending",
	结束进度: "Closing progress",
	订阅人数: "Subscribers",
	记录时间: "Recorded at",
	记录类型: "Record type",
	"记录编号 / UID / 带单员": "Record ID / UID / leader",
	"账户余额(U)": "Account balance (U)",
	账户编号: "Account ID",
	资格已取消: "Qualification revoked",
	资金账户: "Funding account",
	"资金账户余额(U)": "Funding balance (U)",
	"跟单净盈亏(U)": "Copy net P&L (U)",
	跟单情况: "Follow status",
	"跟单用户盈亏(U)": "Follower P&L (U)",
	跟随状态: "Follow status",
	跟随编号: "Follow ID",
	轮次概况: "Round overview",
	返回变更记录: "Back to qualification history",
	退出处理中: "Exit pending",
	配置编号: "Configuration ID",
	阻塞订单: "Blocking order",
	"预计结束／处理": "Expected completion / handling",
	首次跟单: "First follow",
	首次跟单时间: "First followed",
	交易对: "Symbol",
	信号: "Signal",
	币种: "Currency",
	带单员: "Lead trader",
	"已下单／应执行": "Placed / expected",
	名额占用: "Seat status",
	等级: "Grade",
	订单: "Orders",
	历史: "History",
	玩法: "Product",
	结算编号: "Settlement ID",
	结算状态: "Settlement status",
	订单号: "Order ID",
	订单数: "Orders",
	下单时间: "Placed at",
	"已结束交易净盈亏加当前浮动盈亏，计入手续费及资金费。": "Net P&L from closed trades plus unrealized P&L, including fees and funding.",
	"真实跟单用户净盈亏加当前浮动盈亏，尚未扣除分润。": "Live followers’ realized and unrealized P&L before profit sharing.",
	"盈利笔数占已结束订单数的比例，持平订单计入总数。": "Winning trades divided by closed trades, including break-even trades.",
	"所选周期内按每日净值统计的最大回撤。": "Maximum drawdown of daily net asset value over the selected period.",
	"已结束订单的盈利笔数／亏损笔数，持平订单不计入。": "Winning and losing closed orders, excluding break-even trades.",
	"当前执行跟随的去重用户人数／当前业务允许的最大人数。": "Distinct executing followers divided by this product’s follower limit.",
	"带单员账户权益与当前跟单用户账户权益之和。": "Leader account equity plus current followers’ account equity.",
	"当前业务的带单员自身账户权益。": "The leader’s own account equity for this product.",
	"当前和累计跟随人数均按带单员去重，不随统计周期变化。": "Distinct current and all-time leaders, independent of the selected period.",
	"按已结束订单净盈亏和每日资金进出计算合并账户收益率，未计浮动盈亏或分润。": "Combined return from closed trades and daily cash flows, before unrealized P&L and profit sharing.",
	"已结束订单的净盈亏，已扣手续费并计入资金费，未扣分润。": "Net P&L from closed orders after fees and funding and before profit sharing.",
	"实际净转入加已结束交易净盈亏，再减实际支付分润。": "Net deposits plus closed-trade P&L less profit share paid.",
	"统计周期内实际转入跟单账户的金额，包括初始投入和追加投入。": "All deposits in the period, including initial and additional investment.",
	"按实际支付时间计入所选周期内已支付的分润。": "Profit share actually paid in the period, measured by payment time.",
	"当前有效订阅剩余待补亏损的合计，不随统计周期变化。": "Outstanding loss across current subscriptions, independent of the selected period.",
	近7天收益率: "7-day return",
	近90天收益率: "90-day return",
	近180天收益率: "180-day return",
	统计周期: "Statistics period",
	"跟单者收益(U)": "Followers’ P&L (U)",
	"盈利／亏损": "Winning / losing trades",
	"占用名额／上限": "Occupied seats / limit",
	执行人数: "Executing users",
	"管理资金规模(U)": "Assets managed (U)",
	调整带单状态: "Change lead status",
	管理带单资格: "Manage lead qualifications",
	资格记录: "Qualification history",
	资格: " qualification",
	青铜: "Bronze",
	白银: "Silver",
	黄金: "Gold",
	铂金: "Platinum",
	黑金: "Black Gold",
	传奇: "Legend",
	项目概览: "Overview",
	模拟订单: "Simulated orders",
	模拟流水: "Simulated ledger",
	原因: "Reason",
	类型: "Type",
	"变动金额(U)": "Change (U)",
	"变动前余额(U)": "Opening balance (U)",
	"变动后余额(U)": "Closing balance (U)",
	模拟成交: "Simulated fill",
	已跳过: "Skipped",
	初始模拟资金: "Initial simulation funds",
	模拟交易净盈亏: "Simulated trade P&L",
	超出模拟单笔限额: "Simulated order limit exceeded",
	带单员管理: "Lead traders",
	资格变更: "Qualification history",
	跟单用户: "Followers",
	模拟跟单: "Simulated copies",
	带单员ID: "Leader ID",
	业务等级: "Grade",
	资格状态: "Qualification",
	带单状态: "Lead status",
	评定方式: "Assessment",
	近30天收益率: "30-day return",
	"带单员盈亏(U)": "Leader P&L (U)",
	胜率: "Win rate",
	最大回撤: "Max drawdown",
	"跟随人数／上限": "Followers / limit",
	"账户权益(U)": "Account equity (U)",
	当前分润比例: "Profit-sharing rate",
	最近带单时间: "Last lead order",
	变更编号: "Change ID",
	变更类型: "Change type",
	变更前: "Before",
	变更后: "After",
	变更原因: "Reason",
	变更时间: "Changed at",
	用户名称: "Follower name",
	订阅编号: "Subscription ID",
	跟随带单员: "Lead trader",
	跟单状态: "Subscription status",
	跟单账户: "Copy account",
	"初始投入(U)": "Initial allocation (U)",
	"跟单净收益(U)": "Copy net P&L (U)",
	开始时间: "Started at",
	退出时间: "Exited at",
	模拟编号: "Simulation ID",
	"业务／玩法": "Product",
	"初始资金(U)": "Initial funds (U)",
	"模拟权益(U)": "Simulated equity (U)",
	收益率: "Return",
	"模拟盈亏(U)": "Simulated P&L (U)",
	"成功／跳过／失败": "Filled / skipped / failed",
	模拟状态: "Simulation status",
	结束时间: "Ended at",
	"编号 / UID / 昵称": "ID / UID / nickname",
	已取消: "Cancelled",
	带单中: "Leading",
	已暂停: "Paused",
	已退出: "Exited",
	获得资格: "Qualified",
	取消资格: "Revoke qualification",
	恢复资格: "Restore qualification",
	解除申请限制: "Allow reapplication",
	调整等级: "Change grade",
	锁定等级: "Lock grade",
	解除锁定: "Unlock grade",
	处理方式: "Method",
	跟单中: "Following",
	模拟中: "Simulating",
	已结束: "Ended",
	涨跌预测: "Up/down prediction",
	自选预测: "Custom prediction",
	预测网格: "Prediction grid",
	已锁定: "Locked",
	自动评定: "Automatic grading",
	数据统计: "Statistics",
	账户资产: "Account assets",
	带单配置: "Lead settings",
	带单记录: "Lead orders",
	分润记录: "Settlements",
	收藏用户: "Watchlist users",
	待补亏损: "Loss carryforwards",
	申请与变更记录: "Application and change history",
	跟随记录: "Subscription history",
	跟单订单: "Copy orders",
	模拟资金: "Simulated funds",
	带单账户: "Lead account",
	"主账号 UID": "Main UID",
	"执行子账号 UID": "Execution UID",
	跟随人数上限: "Follower limit",
	"预留分润(U)": "Reserved share (U)",
	"累计手续费(U)": "Trading fees (U)",
	模拟账户: "Simulation account",
	真实名额占用: "Live seats occupied",
	"真实分润(U)": "Live share (U)",
	关联编号: "Reference",
	查看全部: "Show all",
	返回: "Back to ",
	详情: "Details",
	查看子账户: "View subaccount",
	资金流水: "Account ledger",
	记录编号: "Record ID",
	状态: "Status",
	时间: "Time",
	暂无记录: "No records",
	暂无收藏用户: "No watchlist users",
	模拟跟单详情: "Simulation details",
	资格变更详情: "Qualification change",
	查看带单员: "View lead trader",
	查看跟单用户: "View follower",
	总后台: "Platform admin",
	白标后台: "White-label admin",
	商户后台: "Merchant admin",
	允许重新申请: "Reapplication allowed",
	禁止重新申请: "Reapplication blocked",
	目标等级: "Target grade",
	操作原因: "Reason",
	确认: "Confirm",
	已保存: "Saved",
	开启带单: "Enable lead trading",
	暂停带单: "Pause lead trading",
	未开通: "Not enabled",
	带单申请审核通过: "Application approved",
	资格复核中: "Qualification under review",
	总后台取消: "Revoked by platform",
	商户后台取消: "Revoked by merchant",
	白标后台取消: "Revoked by white label",
	"模拟资金独立核算，不占用真实名额。": "Simulated funds are tracked separately and use no live seats.",
	"取消后停止新增带单，已有订单继续处理。": "New lead orders stop. Existing orders continue processing.",
	"此操作解除本端取消记录，其他有效限制继续生效。": "This clears the restriction issued by your account. Other active restrictions still apply.",
	"解除后可重新提交申请，带单资格仍为已取消。": "The user may reapply. The qualification remains revoked.",
	"恢复资格后须由带单员重新开启，跟随者需自行确认恢复。": "The trader must re-enable leading. Followers must confirm resumption separately.",
	当前身份或业务状态不允许此操作: "This action is unavailable for this account or state.",
	请填写操作原因: "Enter a reason.",
	当前没有可解除的申请限制: "There is no restriction to release.",
	请选择不同的目标等级: "Select a different grade.",
	已平仓: "Closed",
	持仓中: "Open position",
	已中奖: "Won",
	未中奖: "Lost",
	待开奖: "Pending outcome",
	无需分润: "No share due",
	已预留待发放: "Reserved",
	预留不足: "Insufficient reserve",
	已到账: "Paid",
	已终止结转: "Closed on exit",
	待抵扣: "Carried forward",
	已抵扣: "Recovered"
};
function Oe(e, t) {
	let n = String(e ?? "");
	return t === "en-US" ? C[n] ?? oe(n, t) : n;
}
//#endregion
//#region src/components/copy-workspace/PeoplePreview.vue?vue&type=script&setup=true&lang.ts
var ke = {
	key: 1,
	class: "people-page"
}, Ae = {
	key: 0,
	class: "people-context"
}, je = ["aria-label"], Me = ["onClick"], Ne = { key: 1 }, Pe = ["onClick"], Fe = { key: 1 }, Ie = ["onClick"], Le = ["onClick"], Re = ["onClick"], ze = { key: 1 }, Be = ["onClick"], Ve = ["onClick"], He = ["onClick"], Ue = ["onClick"], We = { class: "people-toolbar" }, Ge = { class: "people-profile" }, Ke = {
	key: 0,
	class: "people-avatar",
	"aria-hidden": "true"
}, qe = { class: "people-heading" }, Je = { key: 0 }, Ye = { key: 1 }, Xe = {
	key: 2,
	class: "people-inline"
}, Ze = { key: 3 }, Qe = {
	key: 0,
	class: "people-note"
}, $e = {
	key: 1,
	role: "status",
	class: "people-note"
}, et = ["aria-label"], tt = ["aria-pressed", "onClick"], nt = { class: "people-panel" }, rt = {
	key: 0,
	class: "people-buttons"
}, it = ["value"], at = { key: 1 }, ot = {
	key: 2,
	class: "people-metrics"
}, st = { class: "people-metrics" }, ct = { class: "people-metrics" }, lt = {
	key: 5,
	class: "people-buttons"
}, ut = {
	key: 6,
	class: "people-buttons"
}, dt = ["onClick"], ft = { key: 1 }, pt = ["onClick", "aria-label"], mt = { key: 1 }, ht = { class: "people-note" }, gt = ["aria-label"], _t = ["aria-pressed", "onClick"], vt = { key: 0 }, yt = { class: "people-facts" }, bt = { key: 0 }, xt = { class: "people-buttons" }, St = { key: 0 }, Ct = { key: 1 }, wt = { key: 2 }, Tt = { key: 3 }, Et = ["value"], Dt = {
	key: 4,
	class: "people-check"
}, Ot = {
	key: 5,
	role: "alert"
}, kt = { class: "people-buttons end" }, w = /*#__PURE__*/ i(/* @__PURE__ */ p({
	__name: "PeoplePreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(i, { emit: oe }) {
		let p = i, Ee = oe, { locale: S } = re(), C = (e) => Oe(e, S.value), w = o(() => p.page), At = o(() => C(r[w.value])), T = o(() => p.host === "platform"), jt = o(() => p.data?.orders ?? ie), E = h("合约"), D = h(30), Mt = [
			7,
			30,
			90,
			180
		], O = h(1), k = h(20), A = h({}), Nt = h({}), j = h("数据统计"), M = h(), N = h(""), P = h(), Pt = h(""), Ft = h(""), It = h(!0), F = h(""), I = h(""), L = o(() => p.data?.people?.leaders ?? []), R = o(() => p.data?.people?.relations ?? []), Lt = o(() => p.data?.people?.trials ?? []), Rt = o(() => p.data?.people?.changes ?? []), z = o(() => {
			if (B.value) return L.value.find((e) => e.key === B.value?.leaderKey);
			if (!(w.value !== "copy-leaders" || !p.reference)) return L.value.find((e) => [e.key, e.account].includes(p.reference)) ?? L.value.find((e) => [
				e.id,
				e.uid,
				e.executionUid
			].includes(p.reference) && e.business === E.value);
		}), B = o(() => w.value === "copy-leader-changes" ? Rt.value.find((e) => e.id === p.reference) : void 0), V = o(() => w.value === "copy-follow-accounts" ? Lt.value.find((e) => e.id === p.reference) : void 0), H = o(() => {
			if (w.value !== "copy-follow-accounts") return;
			let e = V.value;
			return e ? R.value.find((t) => t.ownerId === e.ownerId && t.uid === e.uid && t.leaderKey === e.leaderKey) ?? R.value.find((t) => t.ownerId === e.ownerId && t.uid === e.uid) ?? e : R.value.find((e) => [
				e.id,
				e.uid,
				e.executionUid,
				e.account
			].includes(p.reference ?? ""));
		}), U = o(() => w.value === "copy-trials" ? Lt.value.find((e) => [e.id, e.account].includes(p.reference ?? "")) : void 0), W = h("轮次概况"), zt = o(() => U.value ? p.data?.simulationHistory?.(U.value) : void 0), G = o(() => z.value || H.value), K = o(() => U.value || (z.value ? void 0 : B.value)), Bt = o(() => R.value.filter((e) => e.uid === H.value?.uid && e.ownerId === H.value?.ownerId)), q = o(() => e(Bt.value)[0]), Vt = h(""), Ht = o(() => Bt.value.filter((e) => !Vt.value || e.business === Vt.value)), Ut = o(() => p.data?.followerStats?.(Ht.value, D.value) ?? {}), Wt = o(() => R.value.filter((e) => e.leaderKey === z.value?.key)), J = o(() => Lt.value.filter((e) => e.uid === H.value?.uid && e.ownerId === H.value?.ownerId));
		function Gt(e) {
			return p.data?.leaderTerms?.(e) ?? {
				cap: "—",
				shareRate: "—"
			};
		}
		function Kt(e) {
			return p.data?.leaderStats?.(e, D.value) ?? {
				roi: "—",
				periodPnl: "—",
				followPnl: "—",
				winRate: "—",
				drawdown: "—",
				winsLosses: "—"
			};
		}
		let qt = o(() => z.value?.nickname || (H.value ? "UID " + H.value.uid : "")), Jt = o(() => w.value === "copy-leaders" ? {
			periodPnl: "已结束交易净盈亏加当前浮动盈亏，计入手续费及资金费。",
			followPnl: "真实跟单用户净盈亏加当前浮动盈亏，尚未扣除分润。",
			winRate: "盈利笔数占已结束订单数的比例，持平订单计入总数。",
			drawdown: "所选周期内按每日净值统计的最大回撤。",
			winsLosses: "已结束订单的盈利笔数／亏损笔数，持平订单不计入。",
			seat: "当前执行跟随的去重用户人数／当前业务允许的最大人数。",
			managed: "带单员账户权益与当前跟单用户账户权益之和。",
			equity: "当前业务的带单员自身账户权益。"
		} : w.value === "copy-follow-accounts" ? {
			subscriptions: "当前和累计跟随人数均按带单员去重，不随统计周期变化。",
			roi: "按已结束订单净盈亏和每日资金进出计算合并账户收益率，未计浮动盈亏或分润。",
			net: "已结束订单的净盈亏，已扣手续费并计入资金费，未扣分润。",
			equityChange: "实际净转入加已结束交易净盈亏，再减实际支付分润。",
			invested: "统计周期内实际转入跟单账户的金额，包括初始投入和追加投入。",
			paid: "按实际支付时间计入所选周期内已支付的分润。",
			remaining: "当前有效订阅剩余待补亏损的合计，不随统计周期变化。"
		} : {}), Yt = o(() => te(w.value, T.value, C, D.value)), Xt = o(() => {
			switch (w.value) {
				case "copy-leaders": return L.value.filter((e) => e.business === E.value && !e.restrictions.length).map((e) => {
					let t = Te(R.value, e), n = Gt(e);
					return {
						...e,
						...Kt(e),
						qualification: we(e),
						assessment: e.locked ? "已锁定" : "自动评定",
						shareRate: n.shareRate,
						subscribed: t.occupied,
						seat: t.executing + " / " + n.cap,
						executing: t.executing,
						managed: t.managed
					};
				});
				case "copy-leader-changes": return Rt.value.filter((e) => !["暂停带单", "开启带单"].includes(e.action));
				case "copy-follow-accounts": return e(R.value.filter((e) => !A.value.scope || e.business === A.value.scope)).map((e) => ({
					...e,
					subscriptions: e.active + " / " + e.cumulative,
					...p.data?.followerStats?.(e.records, D.value)
				}));
				case "copy-trials": return Lt.value;
				default: return [];
			}
		}), Zt = o(() => t(w.value, T.value, C, Xt.value)), Qt = o(() => {
			switch (w.value) {
				case "copy-leaders": return T.value ? [
					"scope",
					"period",
					"grade",
					"uid",
					"ownerType",
					"ownerName"
				] : [
					"scope",
					"period",
					"grade",
					"uid",
					"keyword"
				];
				case "copy-leader-changes": return T.value ? [
					"scope",
					"keyword",
					"uid",
					"ownerType",
					"ownerName"
				] : [
					"scope",
					"keyword",
					"uid",
					"action",
					"method"
				];
				case "copy-trials": return T.value ? [
					"scope",
					"range",
					"keyword",
					"uid",
					"ownerType"
				] : [
					"scope",
					"range",
					"keyword",
					"uid",
					"status"
				];
				default: return Zt.value.map((e) => e.key);
			}
		}), $t = h({
			key: "",
			order: null
		}), en = o(() => Xt.value.filter((e) => p.reference && !G.value && !K.value && ![
			"leaderId",
			"leaderKey",
			"uid",
			"id",
			"account"
		].some((t) => e[t] === p.reference) || !["copy-leaders", "copy-follow-accounts"].includes(w.value) && A.value.scope && e.business !== A.value.scope ? !1 : ee(e, Nt.value))), tn = o(() => ne(en.value, $t.value.key, $t.value.order, S.value).slice((O.value - 1) * k.value, O.value * k.value)), nn = o(() => z.value ? [
			"数据统计",
			"账户资产",
			"带单配置",
			"带单记录",
			"分润记录",
			"跟单用户",
			"收藏用户",
			"待补亏损",
			"申请与变更记录"
		] : [
			"数据统计",
			"账户资产",
			"跟随记录",
			"跟单订单",
			"分润记录",
			"待补亏损",
			"模拟资金",
			"模拟跟单"
		]), rn = {
			带单记录: "copy-lead-orders",
			跟单订单: "copy-follow-orders",
			分润记录: "copy-settlements",
			待补亏损: "copy-exit-losses"
		}, an = o(() => rn[j.value]), on = o(() => (p.data?.accounts?.(!!H.value) ?? []).filter((e) => e.ownerId === G.value?.ownerId && e.uid === G.value?.uid)), sn = h("资金账户"), Y = h("模拟账户"), cn = h({}), X = h(1), ln = h(20), un = o(() => L.value.filter((e) => e.id === z.value?.id && e.ownerId === z.value?.ownerId)), dn = o(() => J.value.filter((e) => !V.value || e.id === V.value.id).flatMap((e) => (p.data?.simulationHistory?.(e)?.orders ?? []).map((t) => ({
			...t,
			nickname: e.nickname,
			product: e.product,
			business: e.business,
			trialId: e.id
		}))));
		function fn(e) {
			return (e ?? []).map((e) => ({
				...e,
				balanceChange: (e.before || "—") + " / " + (e.after || "—")
			}));
		}
		let pn = o(() => {
			if (!G.value) return [];
			if (an.value) return jt.value[ae[an.value]].filter((e) => e.ownerId === G.value.ownerId && (z.value ? e.leaderId === z.value.id : e.uid === H.value?.uid));
			switch (j.value) {
				case "账户资产": return on.value.filter((e) => e.type === sn.value);
				case "带单配置": return z.value ? p.data?.leaderConfigs?.(z.value) ?? [] : [];
				case "收藏用户": return z.value ? p.data?.leaderFavorites?.(z.value) ?? [] : [];
				case "跟随记录": return Bt.value;
				case "跟单用户": return R.value.filter((e) => e.leaderId === z.value?.id && e.ownerId === z.value?.ownerId);
				case "申请与变更记录": return Rt.value.filter((e) => e.leaderId === z.value?.id && e.ownerId === z.value?.ownerId);
				case "模拟资金": return Y.value === "模拟账户" ? J.value : J.value.flatMap((e) => fn(p.data?.simulationHistory?.(e)?.flows).map((t) => ({
					...t,
					business: e.business,
					account: e.account
				})));
				case "模拟跟单": return dn.value;
				default: return [];
			}
		}), mn = o(() => j.value === "模拟资金" && Y.value === "资金流水" ? Y.value : j.value), hn = o(() => De(mn.value, C, !!z.value)), gn = o(() => {
			if (j.value === "账户资产") return [];
			let e = pn.value, t = [n("scope", "业务", ["合约", "预测"], C, !0)];
			if (j.value === "申请与变更记录") t.push(n("action", "记录类型", [...new Set(e.map((e) => String(e.action)))], C), n("method", "处理方式", ["自动", "人工"], C, T.value), n("operator", "操作人", [...new Set(e.map((e) => String(e.operator)))], C));
			else if (j.value === "跟随记录") t.push(n("relationRange", "记录范围", ["进行中", "已结束"], C, T.value), n("status", "跟随状态", [...new Set(e.map((e) => String(e.status)))], C));
			else if (j.value === "模拟资金") t.push(n("account", "模拟账户", J.value.map((e) => e.account), C));
			else if ([
				"跟单订单",
				"带单记录",
				"模拟跟单"
			].includes(j.value)) t.push(n("phase", "记录范围", ["进行中", "历史"], C, T.value), n("symbol", "交易对", [...new Set(e.map((e) => String(e.symbol || "")).filter(Boolean))], C));
			else {
				let r = [...new Set(e.map((e) => String(e.status || "")).filter(Boolean))];
				r.length && t.push(n("status", j.value === "跟随记录" ? "跟随状态" : "状态", r, C));
			}
			return t;
		}), _n = o(() => pn.value.filter((e) => Object.entries(cn.value).every(([t, n]) => n ? t === "scope" ? e.business === n : t === "relationRange" ? (e.ended || [
			"已退出",
			"已结束",
			"已取消"
		].includes(String(e.status)) ? "已结束" : "进行中") === n : t === "phase" ? (e.phase || (e.end ? "历史" : "进行中")) === n : e[t] === n : !0))), vn = o(() => _n.value.slice((X.value - 1) * ln.value, X.value * ln.value)), yn = o(() => an.value || (j.value === "跟单用户" ? "copy-follow-accounts" : j.value === "跟随记录" ? "asset-follow-subaccounts" : j.value === "模拟跟单" ? "copy-trials" : ""));
		function bn(e) {
			j.value === "模拟跟单" ? Q("copy-trials", String(e.trialId)) : j.value === "跟随记录" ? Q("asset-follow-subaccounts", String(e.account)) : yn.value && Q(yn.value, String(e.id));
		}
		function Z(e, t) {
			return !e.length || e.some((e) => e[t] == null || e[t] === "" || !Number.isFinite(Number(e[t]))) ? "—" : (e.reduce((e, n) => e + Math.round(Number(n[t]) * 100), 0) / 100).toFixed(2);
		}
		let xn = o(() => {
			let e = z.value, t = H.value;
			if (j.value === "账户资产") {
				let e = on.value;
				return [
					["总资产估值(U)", Z(e, "equity")],
					["资金账户余额(U)", Z(e.filter((e) => e.type === "资金账户"), "balance")],
					["合约账户权益(U)", Z(e.filter((e) => e.type === "合约账户"), "equity")],
					["可用总额(U)", Z(e, "available")]
				];
			}
			if (j.value === "模拟资金") {
				let e = J.value.filter((e) => e.status !== "已结束");
				return [
					["当前初始资金(U)", Z(e, "budget")],
					["当前模拟权益(U)", Z(e, "equity")],
					["当前可用资金(U)", Z(e, "available")],
					["当前占用资金(U)", Z(e, "occupied")]
				];
			}
			if (e && j.value === "数据统计") {
				let t = Gt(e), n = Kt(e), r = Te(R.value, e);
				return [
					["期间带单员盈亏(U)", n.periodPnl],
					["期间收益率", n.roi],
					["期间最大回撤", n.drawdown],
					["期间跟单用户盈亏(U)", n.followPnl],
					["当前执行人数／上限", r.executing + " / " + t.cap],
					["当前管理资金(U)", r.managed],
					["当前账户权益", e.equity],
					["累计跟随人数", new Set(Wt.value.map((e) => e.uid)).size],
					["当前分润比例", t.shareRate]
				];
			}
			if (t && j.value === "数据统计") {
				let e = Ut.value;
				return [
					["已结束交易收益率", e.roi ?? "—"],
					["期间净盈亏(U)", e.net ?? "—"],
					["期间胜率", e.winRate ?? "—"],
					["日结最大回撤", e.drawdown ?? "—"],
					["交易笔数", e.winsLosses ?? "—"],
					["已结束订单", e.completed ?? "—"],
					["期间投入", e.invested ?? "—"],
					["期间已付分润", e.paid ?? "—"]
				];
			}
			return [];
		}), Sn = o(() => {
			let e = U.value, t = B.value;
			return e ? [
				["模拟编号", e.id],
				["用户UID", e.uid],
				["带单员", e.nickname],
				["业务／玩法", e.product],
				["状态", e.status],
				["名额占用", e.seatStatus || "—"],
				["开始时间", e.started],
				["申请结束时间", e.endRequested || "—"],
				["结束时间", e.ended || "—"],
				["成功／跳过／失败", e.counts],
				["初始／当前权益(U)", e.budget + " / " + e.equity],
				["本轮净盈亏(U)", e.pnl]
			] : t ? [
				["记录编号", t.id],
				["带单员ID", t.leaderId],
				["带单昵称", t.nickname],
				["业务", t.business],
				["变更类型", t.action],
				["变更前", t.before],
				["变更后", t.after],
				["处理方式", t.method],
				["操作人", t.operator],
				["变更原因", t.reason],
				["变更时间", t.time]
			] : [];
		}), Cn = o(() => {
			let e = zt.value;
			return W.value === "订单" ? e?.orders.map((e) => ({
				...e,
				trialId: U.value?.id ?? ""
			})) ?? [] : W.value === "资金流水" ? fn(e?.flows) : W.value === "执行记录" ? e?.executions ?? [] : e?.events ?? [];
		}), wn = {
			订单: "本轮订单",
			资金流水: "本轮独立模拟账本",
			执行记录: "本轮执行",
			处理记录: "本轮处理记录"
		}, Tn = h("");
		pe([j, () => p.reference], () => {
			cn.value = Tn.value ? { relationRange: Tn.value } : {}, Tn.value = "", X.value = 1, sn.value = "资金账户", Y.value = "模拟账户";
		});
		function En(e) {
			A.value = e, w.value === "copy-leaders" && (E.value = e.scope === "预测" ? "预测" : "合约"), D.value = Number(e.period ?? 30), O.value = 1;
		}
		function Dn(e) {
			En(e);
			let { scope: t, period: n, ...r } = e;
			Nt.value = r;
		}
		function Q(e, t) {
			Ee("navigate", e, t);
		}
		let On = h("");
		function $(e, t = "", n = "") {
			On.value = t, Tn.value = n, Q(w.value, String(w.value === "copy-leaders" ? e.key : e.id));
		}
		function kn(e) {
			if (T.value) {
				$(e);
				return;
			}
			On.value = "模拟跟单", Q("copy-follow-accounts", String(e.id));
		}
		function An(e) {
			E.value = e === "预测" ? "预测" : "合约", O.value = 1, z.value && Q("copy-leaders", z.value.id + ":" + E.value);
		}
		function jn(e, t) {
			return t === "管理带单资格" ? [
				"取消资格",
				"恢复资格",
				"解除申请限制"
			].includes(e) : ["开启带单", "暂停带单"].includes(e);
		}
		function Mn(e, t = z.value) {
			P.value = t, N.value = "", Pt.value = "", It.value = !0, F.value = "", I.value = "", Ft.value = se.find((e) => e !== t?.grade) ?? "", M.value = e;
		}
		let Nn = h(!1);
		async function Pn() {
			let e = M.value, t = P.value, n = p.data?.changeLeader;
			if (!(!e || !t || !n || Nn.value)) {
				Nn.value = !0;
				try {
					let r = await n(t, e, Pt.value, {
						grade: Ft.value,
						allowReapply: It.value
					});
					if (M.value !== e || P.value !== t) return;
					F.value = r, r || (I.value = C("已保存") + " · " + C(e), M.value = void 0);
				} catch {
					F.value = C("保存失败");
				} finally {
					Nn.value = !1;
				}
			}
		}
		return pe(() => [p.host, p.page], () => {
			A.value = {}, Dn({}), E.value = "合约", $t.value = {
				key: "",
				order: null
			};
		}), pe(() => [
			p.host,
			p.page,
			p.reference
		], () => {
			j.value = On.value || (V.value ? "模拟跟单" : "数据统计"), On.value = "", Vt.value = "", W.value = "轮次概况", N.value = "", M.value = void 0, I.value = "";
		}, { immediate: !0 }), pe(() => [en.value.length, k.value], () => {
			O.value = Math.min(O.value, Math.max(1, Math.ceil(en.value.length / k.value)));
		}), (e, t) => i.page === "copy-trials" && !i.data?.people ? (m(), s(v(xe), {
			key: 0,
			"aria-label": At.value,
			data: [],
			columns: Yt.value.filter((e) => !["action", "actions"].includes(e.key)).map((e) => ({
				...e,
				sortable: !1
			})),
			"empty-text": v(S) === "en-US" ? "Not connected to the copy trading service" : "此功能尚未接入跟单服务"
		}, null, 8, [
			"aria-label",
			"columns",
			"empty-text"
		])) : (m(), l("section", ke, [
			G.value ? (m(), l(a, { key: 1 }, [
				u("div", We, [
					f(v(b), {
						size: "sm",
						onClick: t[6] ||= (e) => Q(V.value ? "copy-trials" : w.value)
					}, {
						default: y(() => [d("← " + _(V.value ? C("返回") + C("模拟跟单") : B.value ? C("返回变更记录") : C("返回") + At.value), 1)]),
						_: 1
					}),
					H.value ? (m(), s(v(b), {
						key: 0,
						size: "sm",
						onClick: t[7] ||= (e) => Q("asset-follow-subaccounts", H.value.uid)
					}, {
						default: y(() => [d(_(C("查看该用户跟单资产")), 1)]),
						_: 1
					})) : c("", !0),
					z.value ? (m(), l(a, { key: 1 }, [(m(), l(a, null, g(["调整带单状态", "管理带单资格"], (e) => f(v(b), {
						key: e,
						size: "sm",
						onClick: (t) => N.value = e
					}, {
						default: y(() => [d(_(C(e)), 1)]),
						_: 2
					}, 1032, ["onClick"])), 64)), (m(!0), l(a, null, g(i.data?.changeLeader ? i.data.actions?.(z.value)?.filter((e) => !jn(e, "管理带单资格") && !jn(e, "调整带单状态")) : [], (e) => (m(), s(v(b), {
						key: e,
						size: "sm",
						onClick: (t) => Mn(e)
					}, {
						default: y(() => [d(_(C(e)), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))], 64)) : c("", !0)
				]),
				u("header", Ge, [z.value ? (m(), l("div", Ke, _(qt.value.slice(0, 1)), 1)) : c("", !0), u("div", null, [
					u("div", qe, [u("h1", null, _(qt.value), 1), z.value ? (m(!0), l(a, { key: 0 }, g(un.value, (e) => (m(), s(v(x), {
						key: e.key,
						type: e.restrictions.length ? "danger" : "success"
					}, {
						default: y(() => [d(_(C(e.business)) + _(C(e.restrictions.length ? "资格已取消" : e.service)), 1)]),
						_: 2
					}, 1032, ["type"]))), 128)) : (m(), l(a, { key: 1 }, [q.value ? (m(), s(v(x), { key: 0 }, {
						default: y(() => [d(_(C(q.value.status)), 1)]),
						_: 1
					})) : c("", !0), J.value.some((e) => e.status === "模拟中") ? (m(), s(v(x), { key: 1 }, {
						default: y(() => [d(_(C("模拟中")), 1)]),
						_: 1
					})) : c("", !0)], 64))]),
					z.value || T.value ? (m(), l("p", Je, [z.value ? (m(), l(a, { key: 0 }, [d(_(z.value.id) + " · UID " + _(z.value.uid), 1)], 64)) : c("", !0), T.value ? (m(), l(a, { key: 1 }, [d(_(z.value ? " · " : "") + _(C(G.value.ownerType)) + " / " + _(G.value.ownerName), 1)], 64)) : c("", !0)])) : c("", !0),
					z.value?.description ? (m(), l("p", Ye, _(z.value.description), 1)) : c("", !0),
					z.value ? (m(), l("div", Xe, [(m(!0), l(a, null, g(un.value, (e) => (m(), l("span", { key: e.key }, _(C(e.business)) + _(C("等级")) + " " + _(C(e.grade)) + " · " + _(C("执行人数")) + " " + _(v(Te)(R.value, e).executing) + " / " + _(Gt(e).cap), 1))), 128))])) : c("", !0),
					q.value ? (m(), l("p", Ze, _(C("当前／累计跟随")) + " " + _(q.value.active) + " / " + _(q.value.cumulative) + " · " + _(C("首次跟单")) + " " + _(q.value.first), 1)) : c("", !0)
				])]),
				z.value ? (m(), l(a, { key: 0 }, [(m(!0), l(a, null, g(z.value.restrictions, (e) => (m(), l("p", {
					key: e.host,
					class: "people-note"
				}, _(C(v(Ce)[e.host])) + " · " + _(C("已取消")) + " · " + _(C(e.allowReapply ? "允许重新申请" : "禁止重新申请")) + " · " + _(C(e.reason)), 1))), 128)), !z.value.restrictions.length && z.value.needsConsent ? (m(), l("p", Qe, _(C("恢复资格后须由带单员重新开启，跟随者需自行确认恢复。")), 1)) : c("", !0)], 64)) : c("", !0),
				I.value ? (m(), l("p", $e, _(I.value), 1)) : c("", !0),
				u("nav", {
					class: "people-tabs",
					"aria-label": C("详情")
				}, [(m(!0), l(a, null, g(nn.value, (e) => (m(), l("button", {
					key: e,
					type: "button",
					"aria-pressed": j.value === e,
					onClick: (t) => j.value = e
				}, _(C(e)), 9, tt))), 128))], 8, et),
				u("section", nt, [
					j.value === "数据统计" ? (m(), l("div", rt, [z.value ? (m(), s(v(be), {
						key: 0,
						"model-value": z.value.business,
						options: un.value.map((e) => ({
							value: e.business,
							label: C(e.business)
						})),
						"onUpdate:modelValue": An
					}, null, 8, ["model-value", "options"])) : (m(), s(v(be), {
						key: 1,
						"model-value": Vt.value,
						options: [
							"",
							"合约",
							"预测"
						].map((e) => ({
							value: e,
							label: C(e || "全部")
						})),
						"onUpdate:modelValue": t[8] ||= (e) => Vt.value = String(e)
					}, null, 8, ["model-value", "options"])), u("label", null, [d(_(C("统计周期")) + " ", 1), me(u("select", {
						"onUpdate:modelValue": t[9] ||= (e) => D.value = e,
						class: "people-select"
					}, [(m(), l(a, null, g(Mt, (e) => u("option", {
						key: e,
						value: e
					}, _(e) + " " + _(C("天")), 9, it)), 64))], 512), [[
						de,
						D.value,
						void 0,
						{ number: !0 }
					]])])])) : c("", !0),
					H.value && j.value === "数据统计" ? (m(), l("h2", at, _(v(S) === "en-US" ? D.value + "-day trading performance" : "近" + D.value + "天交易表现"), 1)) : c("", !0),
					xn.value.length ? (m(), l("dl", ot, [(m(!0), l(a, null, g(xn.value, ([e, t]) => (m(), l("div", { key: e }, [u("dt", null, _(C(e)), 1), u("dd", null, _(C(t)), 1)]))), 128))])) : c("", !0),
					z.value && j.value === "数据统计" ? (m(), l(a, { key: 3 }, [u("h2", null, _(C("交易表现")), 1), u("dl", st, [u("div", null, [u("dt", null, _(C("盈利／亏损")), 1), u("dd", null, _(Kt(z.value).winsLosses), 1)]), u("div", null, [u("dt", null, _(C("期间胜率")), 1), u("dd", null, _(Kt(z.value).winRate), 1)])])], 64)) : c("", !0),
					H.value && j.value === "数据统计" ? (m(), l(a, { key: 4 }, [u("h2", null, _(C("当前资金")), 1), u("dl", ct, [(m(!0), l(a, null, g([
						["当前跟单权益(U)", Z(Ht.value, "equity")],
						["当前浮动盈亏(U)", Ut.value.floating],
						["当前剩余待补(U)", Ut.value.remaining],
						["累计投入", Ut.value.allInvestment],
						["累计已付分润", Ut.value.allPaid]
					], ([e, t]) => (m(), l("div", { key: e }, [u("dt", null, _(C(e)), 1), u("dd", null, _(t ?? "—"), 1)]))), 128))])], 64)) : c("", !0),
					j.value === "账户资产" ? (m(), l("div", lt, [f(v(be), {
						"model-value": sn.value,
						options: ["资金账户", "合约账户"].map((e) => ({
							value: e,
							label: C(e)
						})),
						"onUpdate:modelValue": t[10] ||= (e) => sn.value = String(e)
					}, null, 8, ["model-value", "options"]), f(v(b), {
						size: "sm",
						onClick: t[11] ||= (e) => Q(z.value ? "asset-lead-subaccounts" : "asset-follow-subaccounts", G.value.uid)
					}, {
						default: y(() => [d(_(C("查看子账户")), 1)]),
						_: 1
					})])) : c("", !0),
					j.value === "模拟资金" ? (m(), l("div", ut, [f(v(be), {
						"model-value": Y.value,
						options: ["模拟账户", "资金流水"].map((e) => ({
							value: e,
							label: C(e)
						})),
						"onUpdate:modelValue": t[12] ||= (e) => Y.value = String(e)
					}, null, 8, ["model-value", "options"])])) : c("", !0),
					j.value === "数据统计" ? c("", !0) : (m(), s(v(ye), {
						"keep-empty-header": "",
						key: j.value,
						"aria-label": C(j.value),
						columns: hn.value,
						data: vn.value,
						total: _n.value.length,
						"page-size": ln.value,
						"onUpdate:pageSize": t[13] ||= (e) => ln.value = e,
						"current-page": X.value,
						"onUpdate:currentPage": t[14] ||= (e) => X.value = e,
						"query-fields": gn.value,
						filters: cn.value,
						"onUpdate:filters": t[15] ||= (e) => cn.value = e,
						refreshable: !1,
						"auto-refreshable": !1,
						"columns-configurable": !1,
						onQuery: t[16] ||= (e) => X.value = 1,
						onReset: t[17] ||= (e) => X.value = 1
					}, {
						"cell-id": y(({ row: e }) => [yn.value ? (m(), l("button", {
							key: 0,
							class: "people-link",
							onClick: (t) => bn(e)
						}, _(e.id), 9, dt)) : (m(), l("span", ft, _(e.id), 1))]),
						"cell-account": y(({ row: e }) => [j.value === "模拟资金" ? (m(), l("button", {
							key: 0,
							class: "people-link",
							onClick: (t) => Q("copy-trials", e.id),
							"aria-label": e.id
						}, _(e.account), 9, pt)) : (m(), l("span", mt, _(e.account), 1))]),
						_: 1
					}, 8, [
						"aria-label",
						"columns",
						"data",
						"total",
						"page-size",
						"current-page",
						"query-fields",
						"filters"
					]))
				])
			], 64)) : (m(), l(a, { key: 0 }, [i.reference && !K.value ? (m(), l("div", Ae, [u("span", null, _(C("关联编号")) + " · " + _(i.reference), 1), u("button", {
				class: "people-link",
				onClick: t[0] ||= (e) => Q(w.value)
			}, _(C("查看全部")), 1)])) : c("", !0), (m(), s(v(ye), {
				"keep-empty-header": "",
				key: w.value,
				class: "copy-full-list",
				"fill-height": "",
				"aria-label": At.value,
				columns: Yt.value,
				data: tn.value,
				total: en.value.length,
				sort: $t.value,
				"onUpdate:sort": t[2] ||= (e) => $t.value = e,
				"current-page": O.value,
				"onUpdate:currentPage": t[3] ||= (e) => O.value = e,
				"page-size": k.value,
				"onUpdate:pageSize": t[4] ||= (e) => k.value = e,
				filters: A.value,
				"onUpdate:filters": En,
				"query-fields": Zt.value,
				"inline-query-field-keys": Qt.value,
				"auto-refreshable": !1,
				"columns-configurable": !1,
				onRefresh: t[5] ||= (e) => i.data?.refreshPage?.(w.value),
				onQuery: Dn,
				onReset: Dn
			}, ce({
				"cell-id": y(({ row: e }) => [w.value === "copy-leaders" || (T.value ? w.value === "copy-trials" : w.value === "copy-leader-changes") ? (m(), l("button", {
					key: 0,
					class: "people-link",
					onClick: (t) => $(e)
				}, _(e.id), 9, Me)) : (m(), l("span", Ne, _(e.id), 1))]),
				"cell-uid": y(({ row: e }) => [i.data?.openUserProfile ? (m(), l("button", {
					key: 0,
					class: "people-link",
					onClick: (t) => i.data.openUserProfile(String(e.uid))
				}, _(e.uid), 9, Pe)) : (m(), l("span", Fe, _(e.uid), 1))]),
				"cell-actions": y(({ row: e }) => [f(v(b), {
					size: "sm",
					"icon-only": "",
					title: C("详情"),
					"aria-label": C("详情") + " " + (e.id || e.uid),
					onClick: (t) => $(e)
				}, {
					icon: y(() => [f(v(ve), {
						name: "eye",
						size: 15
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				"cell-subscriptions": y(({ row: e }) => [
					u("button", {
						class: "people-link",
						onClick: (t) => $(e, "跟随记录", "进行中")
					}, _(e.active), 9, Ie),
					t[25] ||= d(" / ", -1),
					u("button", {
						class: "people-link",
						onClick: (t) => $(e, "跟随记录")
					}, _(e.cumulative), 9, Le)
				]),
				"cell-remaining": y(({ row: e }) => [Number(e.remaining) > 0 ? (m(), l("button", {
					key: 0,
					class: "people-link",
					onClick: (t) => $(e, "待补亏损")
				}, _(e.remaining), 9, Re)) : (m(), l("span", ze, _(e.remaining || "—"), 1))]),
				"cell-counts": y(({ row: e }) => [u("button", {
					class: "people-link",
					onClick: (t) => kn(e)
				}, _(e.counts), 9, Be)]),
				"cell-nickname": y(({ row: e }) => [w.value === "copy-leaders" ? (m(), l("button", {
					key: 0,
					class: "people-link",
					onClick: (t) => $(e)
				}, _(e.nickname), 9, Ve)) : (m(), l("button", {
					key: 1,
					class: "people-link",
					onClick: (t) => Q("copy-leaders", String(e.leaderKey))
				}, _(e.nickname), 9, He))]),
				"cell-follower": y(({ row: e }) => [u("button", {
					class: "people-link",
					onClick: (t) => $(e)
				}, _(e.follower), 9, Ue)]),
				"cell-service": y(({ row: e }) => [f(v(x), { type: e.service === "带单中" ? "success" : "warning" }, {
					default: y(() => [d(_(C(e.service)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-status": y(({ row: e }) => [f(v(x), { type: ["模拟中", "跟单中"].includes(String(e.status)) ? "success" : "default" }, {
					default: y(() => [d(_(C(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				_: 2
			}, [g(Jt.value, (e, n) => ({
				name: `header-${n}`,
				fn: y(({ column: n }) => [d(_(n.title) + " ", 1), f(v(Se), { content: C(e) }, {
					default: y(({ triggerAttrs: e }) => [u("span", le({ class: "people-help" }, e, {
						"aria-label": n.title + " " + C("说明"),
						tabindex: "0",
						onClick: t[1] ||= he(() => {}, ["stop"])
					}), "?", 16, je)]),
					_: 2
				}, 1032, ["content"])])
			}))]), 1032, [
				"aria-label",
				"columns",
				"data",
				"total",
				"sort",
				"current-page",
				"page-size",
				"filters",
				"query-fields",
				"inline-query-field-keys"
			]))], 64)),
			f(v(_e), {
				"model-value": !!K.value,
				title: C(U.value ? "模拟项目详情" : "资格变更详情"),
				size: "min(720px,96vw)",
				"onUpdate:modelValue": t[18] ||= (e) => {
					e || Q(w.value);
				}
			}, {
				default: y(() => [K.value ? (m(), l(a, { key: 0 }, [
					u("p", ht, [d(_(K.value.id), 1), U.value ? (m(), l(a, { key: 0 }, [d(" · " + _(C(U.value.product)), 1)], 64)) : c("", !0)]),
					U.value ? (m(), l("nav", {
						key: 0,
						class: "people-tabs",
						"aria-label": C("模拟项目详情")
					}, [(m(), l(a, null, g([
						"轮次概况",
						"订单",
						"执行记录",
						"资金流水",
						"处理记录"
					], (e) => u("button", {
						key: e,
						"aria-pressed": e === W.value,
						onClick: (t) => W.value = e
					}, _(C(e)), 9, _t)), 64))], 8, gt)) : c("", !0),
					!U.value || W.value === "轮次概况" ? (m(), l(a, { key: 1 }, [
						U.value ? (m(), l("h3", vt, _(C("本轮模拟")), 1)) : c("", !0),
						u("dl", yt, [(m(!0), l(a, null, g(Sn.value, ([e, t]) => (m(), l(a, { key: e }, [u("dt", null, _(C(e)), 1), u("dd", null, _(C(t)), 1)], 64))), 128))]),
						U.value ? (m(), l(a, { key: 1 }, [
							u("h3", null, _(C("结束进度")), 1),
							U.value.progress ? (m(), l("p", bt, _(C(U.value.progress)), 1)) : c("", !0),
							f(v(xe), {
								columns: v(De)("结束进度", C),
								data: zt.value?.blockers ?? [],
								"row-key": "id",
								"empty-text": C("暂无记录")
							}, null, 8, [
								"columns",
								"data",
								"empty-text"
							])
						], 64)) : c("", !0)
					], 64)) : (m(), l(a, { key: 2 }, [u("h3", null, _(C(wn[W.value])), 1), (m(), s(v(xe), {
						key: W.value,
						columns: v(De)(W.value, C),
						data: Cn.value,
						"row-key": "id",
						"empty-text": C("暂无记录")
					}, null, 8, [
						"columns",
						"data",
						"empty-text"
					]))], 64))
				], 64)) : c("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			f(v(_e), {
				"model-value": !!N.value,
				title: C(N.value),
				size: "min(620px,96vw)",
				"onUpdate:modelValue": t[19] ||= (e) => {
					e || (N.value = "");
				}
			}, {
				default: y(() => [z.value ? (m(), l(a, { key: 0 }, [
					u("p", null, _(z.value.id) + " · " + _(z.value.nickname), 1),
					(m(!0), l(a, null, g(un.value, (e) => (m(), l("section", {
						key: e.key,
						class: "people-panel"
					}, [
						u("h3", null, _(C(e.business)) + _(C(N.value === "管理带单资格" ? "资格" : "带单")), 1),
						u("p", null, _(C(N.value === "管理带单资格" ? v(we)(e) : e.service)), 1),
						u("div", xt, [(m(!0), l(a, null, g(i.data?.changeLeader ? i.data.actions?.(e)?.filter((e) => jn(e, N.value)) : [], (t) => (m(), s(v(b), {
							key: t,
							size: "sm",
							onClick: (n) => Mn(t, e)
						}, {
							default: y(() => [d(_(C(t)), 1)]),
							_: 2
						}, 1032, ["onClick"]))), 128))])
					]))), 128)),
					N.value === "管理带单资格" ? (m(), l(a, { key: 0 }, [u("h3", null, _(C("资格记录")), 1), f(v(xe), {
						columns: [
							["business", "业务"],
							["time", "时间"],
							["after", "结果"],
							["operator", "操作人"],
							["reason", "原因"]
						].map(([e, t]) => ({
							key: e,
							title: C(t),
							formatter: C
						})),
						data: Rt.value.filter((e) => e.leaderId === z.value?.id && e.ownerId === z.value?.ownerId && !["暂停带单", "开启带单"].includes(e.action)),
						"row-key": "id",
						"empty-text": C("暂无记录")
					}, null, 8, [
						"columns",
						"data",
						"empty-text"
					])], 64)) : c("", !0)
				], 64)) : c("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			f(v(ge), {
				"model-value": !!M.value,
				title: C(M.value),
				subtitle: P.value ? P.value.nickname + " · " + C(P.value.business) : "",
				"onUpdate:modelValue": t[24] ||= (e) => {
					e || (M.value = void 0);
				}
			}, {
				footer: y(() => [u("div", kt, [f(v(b), { onClick: t[23] ||= (e) => M.value = void 0 }, {
					default: y(() => [d(_(C("取消")), 1)]),
					_: 1
				}), f(v(b), {
					variant: M.value === "取消资格" ? "danger" : "primary",
					onClick: Pn
				}, {
					default: y(() => [d(_(C("确认")), 1)]),
					_: 1
				}, 8, ["variant"])])]),
				default: y(() => [M.value && P.value ? (m(), l("form", {
					key: 0,
					class: "people-form",
					onSubmit: he(Pn, ["prevent"])
				}, [
					M.value === "取消资格" ? (m(), l("p", St, _(C("取消后停止新增带单，已有订单继续处理。")), 1)) : c("", !0),
					M.value === "恢复资格" ? (m(), l("p", Ct, _(C("此操作解除本端取消记录，其他有效限制继续生效。")), 1)) : c("", !0),
					M.value === "解除申请限制" ? (m(), l("p", wt, _(C("解除后可重新提交申请，带单资格仍为已取消。")), 1)) : c("", !0),
					M.value === "调整等级" ? (m(), l("label", Tt, [d(_(C("目标等级")), 1), me(u("select", { "onUpdate:modelValue": t[20] ||= (e) => Ft.value = e }, [(m(!0), l(a, null, g(v(se).filter((e) => e !== P.value?.grade), (e) => (m(), l("option", {
						key: e,
						value: e
					}, _(C(e)), 9, Et))), 128))], 512), [[de, Ft.value]])])) : c("", !0),
					M.value === "取消资格" ? (m(), l("label", Dt, [me(u("input", {
						"onUpdate:modelValue": t[21] ||= (e) => It.value = e,
						type: "checkbox"
					}, null, 512), [[ue, It.value]]), d(_(C("允许重新申请")), 1)])) : c("", !0),
					u("label", null, [d(_(C("操作原因")), 1), me(u("textarea", {
						"onUpdate:modelValue": t[22] ||= (e) => Pt.value = e,
						rows: "3",
						maxlength: "300"
					}, null, 512), [[fe, Pt.value]])]),
					F.value ? (m(), l("p", Ot, _(C(F.value)), 1)) : c("", !0)
				], 32)) : c("", !0)]),
				_: 1
			}, 8, [
				"model-value",
				"title",
				"subtitle"
			])
		]));
	}
}), [["__scopeId", "data-v-b35a1e02"]]);
//#endregion
export { w as default };

//# sourceMappingURL=PeoplePreview-D6kMgc6O.js.map