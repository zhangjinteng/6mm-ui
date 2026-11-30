import { r as e } from "./ApplicationsPreview-BkXoUQex.js";
import { Ur as t } from "./src-DrRnm031.js";
import { i as n, u as r } from "./Loading-CnGgDnDT.js";
import { d as i, f as a, i as ee } from "./Table-CQmTL228.js";
import { a as o, n as te, o as ne } from "./session-book-dragbaeW.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createTextVNode as p, createVNode as m, defineComponent as h, onDeactivated as re, openBlock as g, ref as _, renderList as v, toDisplayString as y, unref as b, vModelText as ie, watch as ae, withCtx as x, withDirectives as oe } from "vue";
//#region src/components/copy-workspace/operations-view.ts
var S = {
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
}, C = {
	...Object.fromEntries(Object.values(S)),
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
function se(t, n) {
	let r = String(t ?? "");
	return n === "en-US" ? C[r] ?? e(r, n) : r;
}
var w = {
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
		"pnl",
		"floating",
		"copyPnl",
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
		"pnl",
		"floating",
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
		"business",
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
		"business",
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
		"account",
		"entry",
		"business",
		"amount",
		"before",
		"after",
		"status",
		"time"
	]
}, ce = {
	"copy-lead-orders": "带单订单",
	"copy-follow-orders": "跟单订单",
	"copy-executions": "执行记录",
	"copy-settlements": "结算记录",
	"copy-exit-losses": "待补亏损",
	"copy-share-ledger": "子账户资金流水"
}, T = {
	"copy-lead-orders": "带单订单号",
	"copy-follow-orders": "跟单订单号",
	"copy-executions": "执行编号",
	"copy-settlements": "结算编号",
	"copy-exit-losses": "亏损记录",
	"copy-share-ledger": "流水号"
};
function E(e, t) {
	return e === "id" ? T[t] : e === "uid" && t === "copy-lead-orders" ? "带单员UID" : e === "phase" && t === "copy-exit-losses" ? "订阅状态" : e === "status" ? t === "copy-executions" ? "执行状态" : t === "copy-settlements" ? "结算状态" : t.includes("orders") ? "交易状态" : "处理状态" : S[e]?.[0] ?? e;
}
function le(e, t, n) {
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
	] : w[e];
	return n ? r : r.filter((e) => e !== "ownerType" && e !== "ownerName");
}
function ue(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.leaderId) ?? [];
		e.push(n), t.set(n.leaderId, e);
	}
	return [...t.values()].map((e) => {
		let t = {
			...e[0],
			id: e[0].leaderId,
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
function de(e, t, n) {
	if (!Array.isArray(n) || !n.some(Boolean)) return e;
	let r = new Map(t.map((e) => [e.id, e]));
	return e.map((e) => {
		let t = 0, i = 0, a = 0;
		for (let ee of e.events.split(",")) {
			let e = r.get(ee);
			if (!e) continue;
			let o = e.time.slice(0, 10);
			n[0] && o < n[0] || n[1] && o > n[1] || (t += Math.max(-Number(e.net), 0), i += Number(e.recovery), e.trigger === "退出最终核算" && (a += Number(e.remaining)));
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
//#region src/components/copy-workspace/OperationsPreview.vue?vue&type=script&setup=true&lang.ts
var fe = { class: "ops" }, pe = ["aria-label"], me = ["onClick"], he = ["onClick"], ge = { key: 1 }, _e = ["onClick"], ve = ["onClick"], ye = ["onClick"], be = ["onClick"], xe = { key: 1 }, Se = ["onClick"], Ce = ["onClick"], we = ["onClick"], Te = ["onClick"], Ee = {
	key: 0,
	class: "ops-detail"
}, De = { key: 0 }, Oe = { key: 1 }, ke = {
	key: 2,
	class: "ops-review"
}, Ae = {
	key: 0,
	role: "status"
}, je = {
	key: 1,
	role: "alert"
}, Me = { key: 3 }, Ne = ["onClick"], D = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "OperationsPreview",
	props: {
		host: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(e, { emit: n }) {
		let h = e, S = n, { locale: C } = r(), w = (e) => se(e, C.value), T = c(() => h.page), D = c(() => w(ce[T.value])), O = c(() => h.host === "platform"), k = te(() => h.host), A = c(() => T.value === "copy-exit-losses"), j = c(() => T.value === "copy-lead-orders" || T.value === "copy-follow-orders"), M = c(() => k.value[o[T.value]] ?? []), N = _("leaders"), P = c(() => A.value && N.value === "leaders"), F = _({}), I = _({}), L = _(1), R = _(20), z = _({
			key: "",
			order: null
		}), B = _(), V = _(!1), H = _(""), U = _(""), W = _(""), G = (e) => w(E(e, T.value)), Pe = c(() => le(T.value, P.value, O.value)), Fe = c(() => Pe.value.map((e) => ({
			key: e,
			title: G(e),
			width: e === "time" ? 170 : e === "reason" ? 235 : e === "uid" || e === "leaderUid" ? 120 : Math.max(108, Math.min(222, G(e).length * (C.value === "en-US" ? 8 : 14) + 36)),
			sortable: !0,
			formatter: (e) => w(e) || "—"
		}))), K = (e, t, n) => ({
			key: e,
			label: w(t),
			type: "select",
			clearable: !0,
			options: (n ?? [...new Set(M.value.map((t) => t[e]).filter(Boolean))]).map((e) => ({
				label: w(e),
				value: e
			}))
		}), Ie = c(() => [
			{
				key: "keyword",
				label: w("搜索"),
				type: "keyword",
				placeholder: w("订单、账户或用户编号"),
				width: 220
			},
			K("business", "业务"),
			...j.value || T.value === "copy-executions" ? [K("product", "业务／玩法"), K("symbol", "交易对")] : [],
			...A.value ? [K("condition", "亏损情况", [
				"当前有待补亏损",
				"期间有新增亏损",
				"期间有亏损退出",
				"当前已无待补亏损"
			])] : [K("status", E("status", T.value))],
			...j.value || A.value ? [K("phase", E("phase", T.value))] : [],
			...T.value === "copy-share-ledger" ? [K("entry", "资金动作")] : [],
			{
				key: "uid",
				label: "UID",
				type: "keyword"
			},
			{
				key: "leader",
				label: w("带单员"),
				type: "keyword"
			},
			{
				key: "account",
				label: w("所属账户"),
				type: "keyword"
			},
			...O.value ? [K("ownerType", "归属类型"), K("ownerName", "归属名称")] : [],
			{
				key: "date",
				label: w("时间范围"),
				type: "date-range"
			}
		]), Le = c(() => {
			if (!A.value) return ne(M.value, I.value);
			let { date: e, condition: t, ...n } = I.value;
			return ne(de(M.value, k.value.settlements, e), n).filter((e) => t === "当前有待补亏损" ? Number(e.remaining) > 0 : t === "期间有新增亏损" ? Number(e.added) > 0 : t === "期间有亏损退出" ? Number(e.terminated) > 0 : t !== "当前已无待补亏损" || Number(e.remaining) === 0);
		}), q = c(() => {
			let e = P.value ? ue(Le.value) : Le.value, { key: t, order: n } = z.value;
			return n ? [...e].sort((e, r) => String(e[t] ?? "").localeCompare(String(r[t] ?? ""), void 0, { numeric: !0 }) * (n === "asc" ? 1 : -1)) : e;
		}), Re = c(() => q.value.slice((L.value - 1) * R.value, L.value * R.value));
		function J(e) {
			I.value = { ...e }, L.value = 1;
		}
		function Y() {
			B.value = void 0, V.value = !1, H.value = "", U.value = "", W.value = "";
		}
		re(Y);
		function X(e, t) {
			Y(), S("navigate", e, t);
		}
		function Z(e) {
			Y(), B.value = e;
		}
		function Q(e) {
			Y(), N.value = e, L.value = 1, z.value = {
				key: "",
				order: null
			};
		}
		ae(() => [
			h.host,
			h.page,
			h.reference
		], () => {
			Y(), F.value = {}, J({}), R.value = 20, N.value = "leaders", z.value = {
				key: "",
				order: null
			};
			let e = h.reference?.trim();
			if (!e) return;
			let t = M.value.find((t) => t.id === e);
			if (t) {
				A.value && (N.value = "users"), Z(t);
				return;
			}
			A.value && (N.value = "users");
			let n = /^(LEAD|COPY)\d+$|^SHARE-LDR\d+$/.test(e) ? "account" : "keyword";
			F.value = { [n]: e }, J(F.value);
		}, { immediate: !0 }), ae(() => [q.value.length, R.value], () => {
			L.value = Math.min(L.value, Math.max(1, Math.ceil(q.value.length / R.value)));
		});
		function ze() {
			let e = (e) => "\"" + e.replace(/^[=+@]/, "'$&").replaceAll("\"", "\"\"") + "\"", t = [Pe.value.map(G), ...q.value.map((e) => Pe.value.map((t) => w(e[t])))], n = URL.createObjectURL(new Blob(["﻿" + t.map((t) => t.map(e).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" })), r = document.createElement("a");
			r.href = n, r.download = `${D.value}.csv`, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
		}
		let Be = c(() => {
			let e = B.value;
			if (!e) return [];
			let t = [
				"id",
				"uid",
				...O.value ? ["ownerType", "ownerName"] : [],
				"nickname",
				"business",
				"account",
				"relation"
			], n = (t, n) => ({
				name: t,
				keys: n.filter((t) => e[t] !== void 0 && e[t] !== "")
			});
			return P.value ? [n("基本信息", [
				"leaderUid",
				"nickname",
				...O.value ? ["ownerType", "ownerName"] : []
			]), n("亏损变动", [
				"currentUsers",
				"added",
				"recovered",
				"terminated",
				"remaining",
				"exitUsers",
				"time"
			])] : j.value ? [n("基本信息", [
				...t,
				"role",
				"contractVersion",
				"time",
				"end"
			]), n("订单与成交", [
				"product",
				"symbol",
				"status",
				"direction",
				"amount",
				"volume",
				"fee",
				"pnl",
				"floating",
				"leverage",
				"quantity",
				"price",
				"position",
				"fill",
				"round",
				"period",
				"grid",
				"estimatedOdds",
				"odds"
			])] : T.value === "copy-executions" ? [n("基本信息", [
				...t,
				"product",
				"symbol",
				"time"
			]), n("执行记录", [
				"signal",
				"request",
				"plan",
				"status",
				"reason",
				"review",
				"evidence"
			])] : T.value === "copy-settlements" ? [n("基本信息", [
				...t,
				"trigger",
				"status",
				"periodStart",
				"time"
			]), n("分润计算", [
				"opening",
				"net",
				"recovery",
				"billable",
				"rate",
				"rateBasis",
				"due",
				"reserved",
				"actual",
				"remaining",
				"reason"
			])] : A.value ? [n("基本信息", [
				...t,
				"phase",
				"status",
				"time"
			]), n("亏损变动", [
				"added",
				"recovered",
				"terminated",
				"remaining"
			])] : [n("基本信息", [...t, "time"]), n("资金明细", [
				"entry",
				"transfer",
				"amount",
				"before",
				"after",
				"status"
			])];
		}), Ve = c(() => {
			let e = B.value;
			if (!e) return [];
			let t = [];
			function n(e, n, r) {
				n && !t.some((t) => t.page === e && t.ref === n) && t.push({
					page: e,
					ref: n,
					text: r,
					key: e + n
				});
			}
			return P.value ? t : (n("copy-leaders", e.leaderId + ":" + e.business, "查看带单员"), e.relation && n("copy-follow-accounts", e.relation, "查看本轮订阅"), /^COPY|^LEAD/.test(e.account) && n(e.account.startsWith("LEAD") ? "asset-lead-subaccounts" : "asset-follow-subaccounts", e.account, "查看子账户"), e.sourceOrder && n("copy-lead-orders", e.sourceOrder, "带单订单号"), e.followOrder && n("copy-follow-orders", e.followOrder, "跟单订单号"), e.order && n(((e) => e.startsWith("LO-") ? "copy-lead-orders" : "copy-follow-orders")(e.order), e.order, "入账依据"), j.value && k.value.executions.filter((t) => t.sourceOrder === e.id || t.followOrder === e.id).forEach((t) => {
				n("copy-executions", t.id, "执行记录"), t.followOrder && t.followOrder !== e.id && n("copy-follow-orders", t.followOrder, "跟单订单");
			}), T.value === "copy-settlements" && (k.value.followOrders.filter((t) => t.settlement === e.id).forEach((e) => n("copy-follow-orders", e.id, "本期订单")), k.value.ledger.filter((t) => t.settlement === e.id).forEach((e) => n("copy-share-ledger", e.id, e.entry)), k.value.losses.filter((t) => t.events.split(",").includes(e.id)).forEach((e) => n("copy-exit-losses", e.id, "查看本笔待补亏损"))), e.settlement && n("copy-settlements", e.settlement, "查看结算单"), A.value && e.events.split(",").forEach((e) => n("copy-settlements", e, "查看结算单")), t);
		}), He = c(() => w(j.value ? "订单详情" : A.value ? "亏损详情" : T.value === "copy-executions" ? "跟单执行详情" : T.value === "copy-settlements" ? "结算详情" : "资金明细"));
		function $(e) {
			Q("users"), F.value = {
				...I.value,
				leader: e.leaderId
			}, J(F.value);
		}
		function Ue() {
			let e = B.value;
			e && (U.value = Number(e.leaderId.slice(3)) % 2 ? "交易方尚未返回最终结果" : "交易方确认未成交");
		}
		function We() {
			let e = B.value;
			if (!(!e || !U.value)) {
				if (!H.value.trim()) {
					W.value = "请填写核查说明";
					return;
				}
				if (e.evidence = U.value, e.review = H.value.trim(), e.status = U.value === "交易方确认未成交" ? "已核查" : "核查中", e.status === "已核查") {
					e.reason = e.evidence;
					let t = k.value.leadOrders.find((t) => t.id === e.sourceOrder);
					t && (t.unresolved = String(k.value.executions.filter((e) => e.sourceOrder === t.id && ["待核查", "核查中"].includes(e.status)).length));
				}
				V.value = !1, H.value = "", U.value = "", W.value = "";
			}
		}
		function Ge(e) {
			return /不足|异常/.test(e) ? "danger" : /待|核查中|持仓|预留/.test(e) ? "warning" : /到账|入账|已生成|中奖|已抵扣/.test(e) ? "success" : "info";
		}
		return (e, n) => (g(), d("section", fe, [
			f("header", null, [f("h1", null, y(D.value), 1), m(b(a), { type: "info" }, {
				default: x(() => [p(y(w("示例预览")), 1)]),
				_: 1
			})]),
			A.value ? (g(), d("div", {
				key: 0,
				class: "ops-tabs",
				role: "group",
				"aria-label": D.value
			}, [m(b(i), {
				variant: P.value ? "primary" : "default",
				"aria-pressed": P.value,
				onClick: n[0] ||= (e) => Q("leaders")
			}, {
				default: x(() => [p(y(w("带单员汇总")), 1)]),
				_: 1
			}, 8, ["variant", "aria-pressed"]), m(b(i), {
				variant: P.value ? "default" : "primary",
				"aria-pressed": !P.value,
				onClick: n[1] ||= (e) => Q("users")
			}, {
				default: x(() => [p(y(w("用户明细")), 1)]),
				_: 1
			}, 8, ["variant", "aria-pressed"])], 8, pe)) : u("", !0),
			(g(), l(b(t), {
				key: T.value + ":" + N.value,
				"aria-label": D.value,
				columns: Fe.value,
				data: Re.value,
				total: q.value.length,
				"row-key": "id",
				"current-page": L.value,
				"onUpdate:currentPage": n[2] ||= (e) => L.value = e,
				"page-size": R.value,
				"onUpdate:pageSize": n[3] ||= (e) => R.value = e,
				filters: F.value,
				"onUpdate:filters": n[4] ||= (e) => F.value = e,
				sort: z.value,
				"onUpdate:sort": n[5] ||= (e) => z.value = e,
				"query-fields": Ie.value,
				"inline-query-field-keys": [
					"keyword",
					"business",
					A.value ? "condition" : "status"
				],
				"auto-refreshable": !1,
				refreshable: !1,
				"max-height": "64vh",
				onQuery: J,
				onReset: J
			}, {
				"toolbar-actions": x(() => [m(b(i), {
					size: "sm",
					onClick: ze
				}, {
					default: x(() => [p(y(w("导出")), 1)]),
					_: 1
				})]),
				"cell-id": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => Z(e)
				}, y(e.id), 9, me)]),
				"cell-uid": x(({ row: e }) => [A.value ? (g(), d("button", {
					key: 0,
					class: "ops-link",
					onClick: (t) => Z(e)
				}, y(e.uid), 9, he)) : (g(), d("span", ge, y(e.uid), 1))]),
				"cell-leaderUid": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => Z(e)
				}, y(e.leaderUid), 9, _e)]),
				"cell-nickname": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => P.value ? Z(e) : X("copy-leaders", e.leaderId + ":" + e.business)
				}, y(e.nickname), 9, ve)]),
				"cell-status": x(({ row: e }) => [m(b(a), { type: Ge(e.status) }, {
					default: x(() => [p(y(w(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-sourceOrder": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => X("copy-lead-orders", e.sourceOrder)
				}, y(e.sourceOrder), 9, ye)]),
				"cell-followOrder": x(({ row: e }) => [e.followOrder ? (g(), d("button", {
					key: 0,
					class: "ops-link",
					onClick: (t) => X("copy-follow-orders", e.followOrder)
				}, y(e.followOrder), 9, be)) : (g(), d("span", xe, y(w(e.status === "已跳过" || e.evidence === "交易方确认未成交" ? "未生成订单" : "待原请求确认")), 1))]),
				"cell-relation": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => X("copy-follow-accounts", e.relation)
				}, y(e.relation), 9, Se)]),
				"cell-counts": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => X("copy-executions", e.id)
				}, y(e.counts), 9, Ce)]),
				"cell-currentUsers": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => $(e)
				}, y(e.currentUsers), 9, we)]),
				"cell-remaining": x(({ row: e }) => [f("button", {
					class: "ops-link",
					onClick: (t) => P.value ? $(e) : Z(e)
				}, y(e.remaining), 9, Te)]),
				_: 1
			}, 8, [
				"aria-label",
				"columns",
				"data",
				"total",
				"current-page",
				"page-size",
				"filters",
				"sort",
				"query-fields",
				"inline-query-field-keys"
			])),
			m(b(ee), {
				"model-value": !!B.value,
				title: He.value,
				size: "min(720px, 96vw)",
				"onUpdate:modelValue": n[9] ||= (e) => {
					e || Y();
				}
			}, {
				default: x(() => [B.value ? (g(), d("article", Ee, [
					(g(!0), d(s, null, v(Be.value, (e) => (g(), d("section", { key: e.name }, [f("h3", null, y(w(e.name)), 1), f("dl", null, [(g(!0), d(s, null, v(e.keys, (e) => (g(), d(s, { key: e }, [f("dt", null, y(G(e)), 1), f("dd", null, y(w(B.value[e])), 1)], 64))), 128))])]))), 128)),
					T.value === "copy-settlements" && Number(B.value.due) > 0 ? (g(), d("p", De, y(w("分润全部归带单员。")), 1)) : u("", !0),
					A.value && B.value.phase === "已退出" ? (g(), d("p", Oe, y(w("正式退出后，本轮剩余亏损终止结转。")), 1)) : u("", !0),
					T.value === "copy-executions" && ["核查中", "待核查"].includes(B.value.status) ? (g(), d("div", ke, [V.value ? (g(), d(s, { key: 1 }, [
						m(b(i), { onClick: Ue }, {
							default: x(() => [p(y(w("核对原请求")), 1)]),
							_: 1
						}),
						U.value ? (g(), d("p", Ae, y(w(U.value)), 1)) : u("", !0),
						f("label", null, [p(y(w("核查说明")), 1), oe(f("textarea", {
							"onUpdate:modelValue": n[7] ||= (e) => H.value = e,
							maxlength: "300",
							rows: "2"
						}, null, 512), [[ie, H.value]])]),
						W.value ? (g(), d("p", je, y(w(W.value)), 1)) : u("", !0),
						m(b(i), {
							variant: "primary",
							disabled: !U.value,
							onClick: We
						}, {
							default: x(() => [p(y(w("保存核查记录")), 1)]),
							_: 1
						}, 8, ["disabled"])
					], 64)) : (g(), l(b(i), {
						key: 0,
						onClick: n[6] ||= (e) => V.value = !0
					}, {
						default: x(() => [p(y(w("核查执行结果")), 1)]),
						_: 1
					}))])) : u("", !0),
					Ve.value.length ? (g(), d("section", Me, [f("h3", null, y(w("关联记录")), 1), f("ul", null, [(g(!0), d(s, null, v(Ve.value, (e) => (g(), d("li", { key: e.key }, [f("button", {
						class: "ops-link",
						onClick: (t) => X(e.page, e.ref)
					}, y(w(e.text)) + " · " + y(e.ref), 9, Ne)]))), 128))])])) : u("", !0),
					P.value ? (g(), l(b(i), {
						key: 4,
						onClick: n[8] ||= (e) => $(B.value)
					}, {
						default: x(() => [p(y(w("查看用户明细")), 1)]),
						_: 1
					})) : u("", !0)
				])) : u("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
}), [["__scopeId", "data-v-40a4ee15"]]);
//#endregion
export { D as default };

//# sourceMappingURL=OperationsPreview-CzPKopKr.js.map