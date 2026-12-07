import { r as e } from "./ApplicationsPreview-BN5Ee-Wq.js";
//#region src/components/copy-workspace/operations-data.ts
var t = {
	"copy-lead-orders": "leadOrders",
	"copy-follow-orders": "followOrders",
	"copy-executions": "executions",
	"copy-settlements": "settlements",
	"copy-exit-losses": "losses",
	"copy-share-ledger": "ledger"
};
function n(e, t) {
	let n = (e, t) => String(e ?? "").toLowerCase().includes(t);
	return e.filter((e) => Object.entries(t).every(([t, r]) => {
		if (r == null || r === "") return !0;
		let i = String(r).trim().toLowerCase();
		return t === "keyword" ? [
			"id",
			"uid",
			"leaderUid",
			"nickname",
			"leaderId",
			"relation",
			"account",
			"sourceOrder",
			"followOrder",
			"execution",
			"settlement",
			"transfer",
			"symbol",
			"basis",
			"executionUid",
			"relatedId"
		].some((t) => n(e[t], i)) : t === "leader" ? [
			"nickname",
			"leaderId",
			"leaderUid"
		].some((t) => n(e[t], i)) : t === "date" && Array.isArray(r) ? (!r[0] || e.time.slice(0, 10) >= r[0]) && (!r[1] || e.time.slice(0, 10) <= r[1]) : t === "account" ? n(e.account, i) : e[t] === r;
	}));
}
//#endregion
//#region src/components/copy-workspace/operations-view.ts
var r = {
	id: ["记录编号", "Record ID"],
	uid: ["用户UID", "User UID"],
	leaderUid: ["带单员UID", "Leader UID"],
	ownerType: ["归属类型", "Owner type"],
	ownerName: ["归属名称", "Owner name"],
	nickname: ["带单员", "Lead trader"],
	leaderId: ["带单员ID", "Leader ID"],
	business: ["业务", "Business"],
	product: ["业务／玩法", "Product"],
	symbol: ["交易对", "Symbol"],
	status: ["状态", "Status"],
	time: ["时间", "Time"],
	end: ["结束时间", "End time"],
	phase: ["记录范围", "Record scope"],
	counts: ["已下单／应执行", "Orders / expected"],
	unresolved: ["待核查数", "Pending checks"],
	copyVolume: ["跟单成交额(U)", "Copy volume (U)"],
	copyFee: ["跟单手续费(U)", "Copy fees (U)"],
	pnl: ["已入账盈亏(U)", "Booked P&L (U)"],
	floating: ["浮动盈亏(U)", "Unrealized P&L (U)"],
	copyPnl: ["跟单已入账盈亏(U)", "Follower booked P&L (U)"],
	copyFloating: ["跟单浮动盈亏(U)", "Follower unrealized P&L (U)"],
	performance: ["执行情况", "Execution progress"],
	plannedActual: ["计划／实际(U)", "Planned / actual (U)"],
	volume: ["成交额(U)", "Volume (U)"],
	fee: ["手续费(U)", "Fee (U)"],
	sourceOrder: ["来源带单订单号", "Source order"],
	followOrder: ["跟单订单号", "Copy order"],
	relation: ["跟随记录", "Subscription"],
	account: ["所属账户", "Account"],
	direction: ["方向", "Direction"],
	position: ["仓位编号", "Position ID"],
	fill: ["成交编号", "Fill ID"],
	leverage: ["杠杆", "Leverage"],
	quantity: ["成交数量", "Filled quantity"],
	price: ["成交均价", "Fill price"],
	round: ["公共场次", "Market round"],
	period: ["预测周期", "Duration"],
	grid: ["格子区间／时段", "Grid price / window"],
	estimatedOdds: ["下单预估赔率", "Estimated entry odds"],
	odds: ["结算赔率", "Settlement odds"],
	amount: ["金额(U)", "Amount (U)"],
	plan: ["计划金额(U)", "Planned amount (U)"],
	role: ["交易来源", "Order source"],
	contractVersion: ["跟随约定版本", "Subscription version"],
	signal: ["信号编号", "Signal ID"],
	request: ["原请求编号", "Request ID"],
	reason: ["原因说明", "Reason"],
	net: ["结算净盈亏(U)", "Booked net P&L (U)"],
	recovery: ["抵扣历史亏损(U)", "Prior loss offset (U)"],
	billable: ["可分润盈利(U)", "Chargeable profit (U)"],
	rate: ["分润比例", "Share rate"],
	due: ["应分润(U)", "Share due (U)"],
	actual: ["实际分润(U)", "Paid share (U)"],
	reserved: ["已预留(U)", "Reserved (U)"],
	opening: ["期初待抵扣亏损(U)", "Opening loss (U)"],
	remaining: ["当前待补亏损(U)", "Outstanding loss (U)"],
	trigger: ["触发方式", "Trigger"],
	periodStart: ["周期开始", "Period start"],
	rateBasis: ["比例依据", "Rate snapshot"],
	entry: ["资金动作", "Movement"],
	transfer: ["资金事务号", "Transfer ID"],
	before: ["变动前(U)", "Before (U)"],
	after: ["变动后(U)", "After (U)"],
	added: ["期间新增待补(U)", "Loss added (U)"],
	recovered: ["期间盈利抵扣(U)", "Profit offset (U)"],
	terminated: ["期间终止结转(U)", "Terminated loss (U)"],
	currentUsers: ["当前待补用户数", "Users with loss"],
	exitUsers: ["期间亏损退出人数", "Exited with loss"],
	review: ["核查记录", "Review history"],
	evidence: ["原请求回执", "Original request receipt"]
}, i = {
	用户待补亏损详情: "User loss details",
	业务范围: "Business scope",
	全部业务: "All products",
	统计期间: "Reporting period",
	待补情况: "Outstanding losses",
	变动明细: "Movement details",
	用户待补明细: "Losses by user",
	待补亏损明细: "Outstanding loss details",
	结算信息: "Settlement information",
	分润结果: "Profit sharing",
	计算依据: "Calculation basis",
	处理进度: "Processing progress",
	下单结果: "Order result",
	资金变动: "Balance change",
	子账户资金流水详情: "Subaccount ledger details",
	查看对应划转记录: "View transfers",
	预测未开奖: "Awaiting prediction result",
	账户类型: "Account type",
	资金账户: "Funding wallet",
	合约账户: "Futures wallet",
	子账户身份: "Subaccount role",
	子账户编号: "Subaccount ID",
	账户编号: "Account number",
	账户用途: "Account purpose",
	变动类型: "Movement type",
	"变动金额(U)": "Amount (U)",
	关联单号: "Related order",
	操作: "Actions",
	原因摘要: "Reason summary",
	执行时间: "Execution time",
	最近发生时间: "Last activity",
	交易业务: "Trading product",
	带单昵称: "Leader nickname",
	下单时间: "Order time",
	历史: "History",
	当前状态: "Current status",
	待结算: "Awaiting settlement",
	订单号: "Order ID",
	流水编号: "Ledger ID",
	带单子账户: "Lead subaccount",
	跟单子账户: "Copy subaccount",
	分润账户: "Share account",
	"带单员盈亏(U)": "Leader P&L (U)",
	"跟单用户盈亏(U)": "Follower P&L (U)",
	"跟单盈亏(U)": "Copy P&L (U)",
	"订单号 / 交易对": "Order ID / symbol",
	"订单号 / 来源带单订单号": "Order / source order ID",
	"执行编号 / 订单号 / 带单员": "Execution / order / leader",
	"结算编号 / 跟单编号 / 账户": "Settlement / subscription / account",
	"流水编号 / 关联单号 / 子账户": "Ledger / related order / subaccount",
	"带单员UID / 昵称": "Leader UID / nickname",
	"用户UID / 带单员UID / 昵称": "User / leader UID / nickname",
	"带单员ID / 昵称": "Leader ID / nickname",
	视图: "View",
	统计时间: "Reporting period",
	自定义: "Custom",
	...Object.fromEntries(Object.values(r)),
	子账户资金流水: "Subaccount ledger",
	带单订单: "Lead orders",
	跟单订单: "Copy orders",
	执行记录: "Executions",
	结算记录: "Settlements",
	待补亏损: "Outstanding losses",
	带单订单号: "Lead order ID",
	执行编号: "Execution ID",
	结算编号: "Settlement ID",
	亏损记录: "Loss record",
	流水号: "Ledger entry ID",
	交易状态: "Order status",
	执行状态: "Execution status",
	结算状态: "Settlement status",
	处理状态: "Processing status",
	期间: "Period",
	订阅状态: "Subscription status",
	"订单、账户或用户编号": "Order, account or UID",
	时间范围: "Date range",
	导出: "Export",
	带单员汇总: "By leader",
	用户明细: "By follower",
	全部: "All",
	查看详情: "View details",
	查看原始交易: "View original trade",
	基本信息: "Overview",
	订单与成交: "Order and fill",
	关联记录: "Related records",
	分润计算: "Profit share calculation",
	结算周期: "Settlement period",
	亏损变动: "Loss changes",
	本期订单: "Orders in this batch",
	关联资金流水: "Related ledger entries",
	带单员管理: "Lead trader",
	跟单用户: "Follower",
	跟单执行详情: "Copy execution details",
	资金明细: "Ledger details",
	结算详情: "Settlement details",
	订单详情: "Order details",
	亏损详情: "Loss details",
	查看执行记录: "View executions",
	查看跟单订单: "View copy orders",
	查看本轮订阅: "View subscription",
	查看带单员: "View lead trader",
	查看子账户: "View subaccount",
	查看结算单: "View settlement",
	查看用户明细: "View follower details",
	查看本笔待补亏损: "View loss history",
	入账依据: "Posting basis",
	"分润全部归带单员。": "The lead trader receives the full profit share.",
	"正式退出后，本轮剩余亏损终止结转。": "Outstanding losses end with this subscription upon exit.",
	做多: "Long",
	目标格子: "Target grid",
	看涨: "Up",
	持仓中: "Open position",
	待开奖: "Awaiting outcome",
	已平仓: "Closed",
	已中奖: "Won",
	未中奖: "Lost",
	进行中: "Current",
	已结束: "Historical",
	正常执行: "Order created",
	合约: "Futures",
	预测: "Prediction",
	涨跌预测: "Up/down",
	自选预测: "High/low",
	预测网格: "Grid prediction",
	带单: "Lead",
	跟单: "Copy",
	已收到业务订单回执: "Order receipt received",
	可执行资金不足: "Insufficient available funds",
	"请求超时，等待原请求回执": "Request timed out. Awaiting the original receipt.",
	已生成订单: "Order created",
	已跳过: "Skipped",
	待核查: "Pending review",
	核查中: "Under review",
	已核查: "Reviewed",
	未生成订单: "No order generated",
	待原请求确认: "Original request unconfirmed",
	每日核算: "Daily settlement",
	退出最终核算: "Final exit settlement",
	退出核算时锁定: "Locked at exit settlement",
	北京时间零点比例: "Rate effective at midnight Beijing time",
	无需分润: "No share due",
	已预留待发放: "Reserved, awaiting payout",
	预留不足: "Insufficient reserve",
	已到账: "Paid",
	已入账: "Posted",
	"已确认分润并足额预留，等待发放": "Confirmed and fully reserved, awaiting payout.",
	"项目闲置资金不足，暂停新增，旧交易继续收尾": "Free project funds are insufficient. New trades are paused while open trades continue.",
	用户分润扣款: "Follower share debit",
	带单员分润入账: "Leader share credit",
	项目资金转入: "Project funding",
	交易净盈亏入账: "Booked trading P&L",
	退出返款: "Exit refund",
	已终止结转: "Terminated at exit",
	待抵扣: "Awaiting offset",
	已抵扣: "Offset",
	已退出: "Exited",
	跟随中: "Following",
	汇总: "Summary",
	亏损情况: "Loss condition",
	当前有待补亏损: "Outstanding loss",
	期间有新增亏损: "New loss in period",
	期间有亏损退出: "Loss terminated in period",
	当前已无待补亏损: "No outstanding loss",
	核查执行结果: "Review execution",
	核查说明: "Review note",
	核对原请求: "Check original request",
	交易方尚未返回最终结果: "Final trading receipt is pending",
	交易方确认未成交: "Trading service confirmed no fill",
	保存核查记录: "Save review",
	请填写核查说明: "Enter a review note",
	"结果待核查，暂无跟单订单。": "Execution is unconfirmed. There is no copy order yet.",
	待核查记录: "Checks pending"
};
function a(t, n) {
	let r = String(t ?? "");
	return n === "en-US" ? i[r] ?? e(r, n) : r;
}
var o = {
	"copy-lead-orders": [
		"id",
		"uid",
		"ownerType",
		"ownerName",
		"nickname",
		"product",
		"symbol",
		"status",
		"counts",
		"unresolved",
		"copyVolume",
		"copyFee",
		"orderPnl",
		"followersPnl",
		"time"
	],
	"copy-follow-orders": [
		"id",
		"uid",
		"ownerType",
		"ownerName",
		"nickname",
		"product",
		"symbol",
		"status",
		"performance",
		"plannedActual",
		"volume",
		"fee",
		"orderPnl",
		"sourceOrder",
		"relation",
		"time"
	],
	"copy-executions": [
		"id",
		"uid",
		"ownerType",
		"ownerName",
		"nickname",
		"product",
		"symbol",
		"sourceOrder",
		"followOrder",
		"plan",
		"status",
		"reason",
		"time"
	],
	"copy-settlements": [
		"id",
		"uid",
		"ownerType",
		"ownerName",
		"nickname",
		"product",
		"net",
		"recovery",
		"billable",
		"rate",
		"due",
		"actual",
		"status",
		"time"
	],
	"copy-exit-losses": [
		"uid",
		"ownerType",
		"ownerName",
		"nickname",
		"product",
		"phase",
		"added",
		"recovered",
		"terminated",
		"remaining",
		"status",
		"time"
	],
	"copy-share-ledger": [
		"id",
		"uid",
		"ownerType",
		"ownerName",
		"accountRole",
		"executionUid",
		"account",
		"nickname",
		"accountType",
		"purpose",
		"entry",
		"amount",
		"before",
		"after",
		"relatedId",
		"time"
	]
}, s = {
	"copy-lead-orders": "带单订单",
	"copy-follow-orders": "跟单订单",
	"copy-executions": "执行记录",
	"copy-settlements": "结算记录",
	"copy-exit-losses": "待补亏损",
	"copy-share-ledger": "子账户资金流水"
}, c = {
	"copy-lead-orders": "订单号",
	"copy-follow-orders": "跟单订单号",
	"copy-executions": "执行编号",
	"copy-settlements": "结算编号",
	"copy-exit-losses": "亏损记录",
	"copy-share-ledger": "流水编号"
};
function l(e, t, n) {
	if (e === "id") return c[t];
	let i = t.endsWith("orders");
	if (e === "uid") {
		if (t === "copy-lead-orders") return "带单员UID";
		if (!["copy-executions", "copy-exit-losses"].includes(t)) return "UID";
	}
	if (i) {
		if (e === "product") return "交易业务";
		if (e === "nickname") return "带单昵称";
		if (e === "time") return "下单时间";
		if (e === "orderPnl" || e === "followersPnl") return (e === "followersPnl" ? "跟单用户" : t === "copy-lead-orders" ? "带单员" : "跟单") + (n === "进行中" ? "当前" : n === "已结束" ? "已实现" : "") + "盈亏(U)";
	}
	if (t === "copy-executions" && e === "time") return "执行时间";
	if (t === "copy-executions" && e === "reason") return "原因摘要";
	if (t === "copy-exit-losses" && e === "time") return "最近发生时间";
	if (e === "phase" && t === "copy-exit-losses") return "订阅状态";
	if (t === "copy-share-ledger") {
		let t = {
			accountRole: "子账户身份",
			executionUid: "子账户编号",
			account: "账户编号",
			accountType: "账户类型",
			purpose: "账户用途",
			entry: "变动类型",
			amount: "变动金额(U)",
			relatedId: "关联单号"
		};
		if (t[e]) return t[e];
	}
	return e === "action" ? "操作" : e === "status" ? t === "copy-executions" ? "执行状态" : t === "copy-settlements" ? "结算状态" : t === "copy-lead-orders" ? "当前状态" : i ? "交易状态" : "处理状态" : r[e]?.[0] ?? e;
}
function u(e, t, n) {
	let r = t ? [
		"leaderUid",
		"nickname",
		"ownerType",
		"ownerName",
		"currentUsers",
		"added",
		"recovered",
		"terminated",
		"remaining",
		"exitUsers",
		"time"
	] : o[e], i = n ? r : r.filter((e) => e !== "ownerType" && e !== "ownerName");
	return e === "copy-share-ledger" || n && e !== "copy-follow-orders" ? [...i, "action"] : i;
}
function d(e, t, n) {
	let r = e[t ? "copyPnl" : "pnl"], i = e[t ? "copyFloating" : "floating"], a = (n === "已结束" ? [r] : [r, i]).filter((e) => e != null && e !== "");
	return a.length ? a.reduce((e, t) => e + Number(t), 0).toFixed(2) : e.status === "待开奖" && !t ? "待结算" : "—";
}
function f(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = JSON.stringify([n.ownerId, n.leaderId]), r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	return [...t.values()].map((e) => {
		let t = {
			...e[0],
			id: JSON.stringify([e[0].ownerId, e[0].leaderId]),
			status: "汇总"
		};
		for (let n of [
			"added",
			"recovered",
			"terminated",
			"remaining"
		]) t[n] = e.reduce((e, t) => e + Number(t[n]), 0).toFixed(2);
		return t.currentUsers = String(new Set(e.filter((e) => Number(e.remaining) > 0).map((e) => e.uid)).size), t.exitUsers = String(new Set(e.filter((e) => Number(e.terminated) > 0).map((e) => e.uid)).size), t.time = e.map((e) => e.time).sort().at(-1) ?? "", t;
	});
}
function p(e, t, n) {
	if (!Array.isArray(n) || !n.some(Boolean)) return e;
	let r = new Map(t.map((e) => [e.ownerId + ":" + e.id, e]));
	return e.map((e) => {
		let t = 0, i = 0, a = 0;
		for (let o of (e.events || "").split(",")) {
			let s = r.get(e.ownerId + ":" + o);
			if (!s) continue;
			let c = s.time.slice(0, 10);
			n[0] && c < n[0] || n[1] && c > n[1] || (t += Math.max(-Number(s.net), 0), i += Number(s.recovery), s.trigger === "退出最终核算" && (a += Number(s.remaining)));
		}
		return {
			...e,
			added: t.toFixed(2),
			recovered: i.toFixed(2),
			terminated: a.toFixed(2)
		};
	}).filter((e) => [
		e.remaining,
		e.added,
		e.recovered,
		e.terminated
	].some((e) => Number(e) > 0));
}
//#endregion
export { f as a, t as c, d as i, n as l, l as n, s as o, p as r, a as s, u as t };

//# sourceMappingURL=operations-view-BRmu6h4K.js.map