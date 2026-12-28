import { _ as e, t } from "./_plugin-vue_export-helper-sov_keps.js";
import { Ca as n, Ur as r, Xr as i } from "./src-CJFRTm60.js";
import { r as a } from "./finance-view-DzlB4FNp.js";
import { t as o } from "./management-3rF_NjUk.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createTextVNode as p, createVNode as m, defineComponent as h, openBlock as g, ref as _, renderList as v, resolveDynamicComponent as ee, toDisplayString as y, unref as b, vModelText as x, watch as S, withCtx as C, withDirectives as w, withModifiers as T } from "vue";
import { Crown as E, Gem as D, Medal as O, ShieldCheck as te, Star as ne } from "@lucide/vue";
import { MmAlert as k, MmButton as A, MmCheckbox as j, MmIcon as re, MmLoading as ie, MmPagination as ae, MmSelect as oe } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/QualificationForm.vue?vue&type=script&setup=true&lang.ts
var M = ["disabled"], se = /*#__PURE__*/ t(/* @__PURE__ */ h({
	__name: "QualificationForm",
	props: {
		row: {},
		platform: { type: Boolean },
		save: { type: Function }
	},
	emits: ["saved"],
	setup(t, { emit: n }) {
		let r = t, i = n, { locale: a } = e(), s = (e, t) => a.value === "en-US" ? t : e, { busy: h, failed: v, submit: ee } = o(), S = _(""), E = _(!1), D = c(() => {
			let e = [], { platformCancelId: t, merchantCancelId: n } = r.row;
			return typeof t != "string" || typeof n != "string" || typeof r.row.qualificationVersion != "string" ? e : ((r.platform ? t : n) || e.push({
				id: "",
				title: s("取消带单资格", "Cancel qualification")
			}), r.platform && t && e.push({
				id: t,
				title: s("恢复平台取消的资格", "Restore platform cancellation")
			}), n && e.push({
				id: n,
				title: s("恢复归属方取消的资格", "Restore owner cancellation")
			}), e);
		}), O = _(D.value[0]?.id);
		async function te() {
			h.value || !S.value.trim() || !D.value.some((e) => e.id === O.value) || await ee(r.save, "copy-leaders", {
				projectId: r.row.id,
				expectedVersion: r.row.qualificationVersion,
				kind: O.value ? "RESTORE" : "CANCEL",
				cancelId: O.value,
				reason: S.value.trim(),
				allowReapply: !O.value && E.value
			}) && i("saved");
		}
		return (e, t) => D.value.length ? (g(), d("form", {
			key: 0,
			class: "qualification-form",
			onSubmit: T(te, ["prevent"])
		}, [
			f("div", null, [p(y(s("资格操作", "Qualification action")) + " ", 1), m(b(oe), {
				"aria-label": s("资格操作", "Qualification action"),
				"model-value": O.value,
				options: D.value.map(({ id: e, title: t }) => ({
					value: e,
					label: t
				})),
				placeholder: D.value.find((e) => !e.id)?.title,
				disabled: b(h),
				"onUpdate:modelValue": t[0] ||= (e) => {
					typeof e == "string" && (O.value = e);
				}
			}, null, 8, [
				"aria-label",
				"model-value",
				"options",
				"placeholder",
				"disabled"
			])]),
			f("p", null, y(O.value ? s("只恢复所选取消记录。带单与原订阅均需另行开启。", "Only this cancellation is lifted. Lead and copy trading remain paused.") : s("取消后停止新增跟随，存量订单继续结算。", "Cancellation stops new copies. Existing orders still settle.")), 1),
			O.value ? u("", !0) : (g(), l(b(j), {
				key: 0,
				"model-value": E.value,
				readonly: b(h),
				"onUpdate:modelValue": t[1] ||= (e) => E.value = e === !0
			}, {
				default: C(() => [p(y(s("允许重新申请", "Allow reapplication")), 1)]),
				_: 1
			}, 8, ["model-value", "readonly"])),
			f("label", null, [p(y(s("操作原因", "Reason")), 1), w(f("textarea", {
				name: "reason",
				"onUpdate:modelValue": t[2] ||= (e) => S.value = e,
				disabled: b(h),
				required: "",
				maxlength: "500"
			}, null, 8, M), [[x, S.value]])]),
			b(v) ? (g(), l(b(k), {
				key: 1,
				type: "error",
				closable: !1,
				title: s("操作未确认。请刷新核对或用原内容重试。", "Action unconfirmed. Refresh or retry without changes.")
			}, null, 8, ["title"])) : u("", !0),
			m(b(A), {
				class: "qualification-submit",
				"native-type": "submit",
				variant: "primary",
				loading: b(h),
				disabled: b(h) || !S.value.trim()
			}, {
				default: C(() => [p(y(O.value ? s("确认恢复", "Confirm restoration") : s("确认取消资格", "Confirm cancellation")), 1)]),
				_: 1
			}, 8, ["loading", "disabled"])
		], 32)) : u("", !0);
	}
}), [["__scopeId", "data-v-e35d55c1"]]), N = {
	outcome: ["已入账结果", "Posted result"],
	returned: ["实际返还 (U)", "Returned (U)"],
	net: ["净盈亏 (U)", "Net P&L (U)"],
	bookedAt: ["入账时间", "Booked"],
	projectId: ["项目编号", "Project"],
	uid: ["UID", "UID"],
	leaderUid: ["带单员UID", "Leader UID"],
	executionUid: ["执行账号 ID", "Execution ID"],
	business: ["业务", "Business"],
	status: ["状态", "Status"],
	ownerName: ["归属名称", "Owner"],
	ownerType: ["归属类型", "Owner type"],
	ownerId: ["归属 ID", "Owner ID"],
	grade: ["带单等级", "Grade"],
	locked: ["等级锁定", "Grade locked"],
	occupied: ["合计占位", "Total occupied"],
	reserved: ["入金预占", "Joining"],
	held: ["实际占位", "Held"],
	gridCell: ["网格区间", "Grid range"],
	active: ["跟随中", "Active"],
	subscriptionId: ["订阅编号", "Subscription"],
	allowReapply: ["允许重新申请", "Reapplication allowed"],
	cancelId: ["原取消记录", "Cancellation ID"],
	authority: ["操作方", "Authority"],
	initial: ["首次投入 (U)", "Initial (U)"],
	capitalBase: ["本金基数 (U)", "Capital base (U)"],
	cumulative: ["累计已结算盈亏 (U)", "Settled P&L (U)"],
	confirmedShare: ["已确认分润 (U)", "Confirmed share (U)"],
	remaining: ["本轮待补亏损 (U)", "Subscription loss (U)"],
	play: ["玩法", "Game"],
	seq: ["来源序号", "Sequence"],
	sourceOrder: ["带单订单 ID", "Lead order ID"],
	targetOrder: ["跟单订单 ID", "Copy order ID"],
	round: ["原场次", "Source round"],
	targetRound: ["跟随场次", "Copy round"],
	latency: ["受理间隔 (ms)", "Delay (ms)"],
	openedAt: ["开始跟随时间", "Joined at"],
	closedAt: ["退出完成时间", "Closed at"],
	acceptedAt: ["跟单受理时间", "Copy accepted at"],
	accepted: ["跟单受理", "Accepted"],
	skipped: ["已跳过", "Skipped"],
	pending: ["待确认", "Pending"],
	reason: ["执行原因", "Reason"],
	kind: ["结算类型", "Bill type"],
	rate: ["分润比例", "Share rate"]
}, P = {
	WIN: ["中奖", "Win"],
	LOSE: ["未中奖", "Loss"],
	DRAW: ["平局", "Draw"],
	CANCELED: ["已取消", "Canceled"],
	CONTRACT: ["合约", "Futures"],
	PREDICTION: ["预测", "Prediction"],
	UP_DOWN: ["涨跌", "Up/down"],
	GRID: ["网格", "Grid"],
	DORMANT: ["待恢复", "Awaiting resumption"],
	HIGH_LOW: ["自选", "High/low"],
	白标: ["白标", "White label"],
	商户: ["商户", "Merchant"],
	ENABLED: ["已开启", "Enabled"],
	DISABLED: ["未开启", "Disabled"],
	DISQUALIFIED: ["已取消资格", "Disqualified"],
	CANCEL: ["取消资格", "Cancel"],
	RESTORE: ["恢复资格", "Restore"],
	QUALIFICATION_PAUSED: ["资格变更暂停", "Qualification paused"],
	ACTIVE: ["跟随中", "Active"],
	PAUSED: ["已暂停", "Paused"],
	RISK_PAUSED: ["风控暂停", "Risk pause"],
	SHARE_RESERVE_INSUFFICIENT: ["分润预留不足", "Insufficient reserve"],
	JOINING: ["加入中", "Joining"],
	EXITING: ["退出中", "Exiting"],
	CLOSED: ["已结束", "Closed"],
	JOIN_REJECTED: ["加入失败", "Join failed"],
	ACCEPTED: ["已受理", "Accepted"],
	SKIPPED: ["已跳过", "Skipped"],
	PENDING: ["待处理", "Pending"],
	PLANNING: ["计算中", "Planning"],
	SUBMITTING: ["提交中", "Submitting"],
	UNKNOWN: ["待核实", "Unconfirmed"],
	REJECTED: ["已拒绝", "Rejected"],
	PAID: ["已支付", "Paid"],
	WAITING_FUNDS: ["等待资金", "Awaiting funds"],
	DAILY: ["日结", "Daily"],
	EXIT: ["退出结算", "Exit"],
	platform_admin: ["平台", "Platform"],
	merchant_admin: ["商户", "Merchant"],
	PLATFORM: ["平台", "Platform"],
	MERCHANT: ["商户", "Merchant"],
	BRONZE: ["青铜", "Bronze"],
	SILVER: ["白银", "Silver"],
	GOLD: ["黄金", "Gold"],
	PLATINUM: ["铂金", "Platinum"],
	BLACK_GOLD: ["黑金", "Black gold"],
	LEGEND: ["传奇", "Legend"]
}, F = "id uid leaderUid business status capitalBase cumulative remaining confirmedShare initial executionUid projectId time", I = "id uid leaderUid play status amount outcome net returned targetOrder sourceOrder gridCell round targetRound latency time bookedAt executionUid projectId subscriptionId business", L = {
	fields: F,
	sortable: "time uid capitalBase cumulative",
	states: "ACTIVE DORMANT QUALIFICATION_PAUSED PAUSED RISK_PAUSED SHARE_RESERVE_INSUFFICIENT JOINING EXITING CLOSED JOIN_REJECTED",
	id: ["订阅编号", "Subscription"],
	time: ["最近结算截止", "Last cutoff"]
}, R = {
	fields: I,
	sortable: "time uid amount latency",
	id: ["执行编号", "Execution"],
	time: ["带单受理时间", "Lead accepted"]
}, z = {
	"copy-leaders": {
		fields: "id uid business status grade locked executionUid occupied reserved held active time",
		sortable: "time uid occupied active",
		states: "ENABLED DISABLED DISQUALIFIED",
		id: N.projectId,
		time: ["申请时间", "Applied"]
	},
	"copy-leader-changes": {
		fields: "id uid business status authority projectId reason allowReapply cancelId time",
		sortable: "time uid",
		states: "CANCEL RESTORE",
		id: ["变更编号", "Change"],
		time: ["生效时间", "Effective"]
	},
	"copy-follow-accounts": L,
	"copy-exit-losses": {
		...L,
		fields: "id uid leaderUid business status remaining cumulative time projectId executionUid",
		sortable: "time uid remaining"
	},
	"copy-lead-orders": {
		fields: "id uid play status accepted skipped pending sourceOrder gridCell round seq time executionUid projectId business",
		sortable: "time seq accepted skipped",
		id: ["受理事件 ID", "Event ID"],
		time: R.time
	},
	"copy-executions": {
		...R,
		fields: I.replace("status", "status reason"),
		states: "ACCEPTED SKIPPED PLANNING PENDING SUBMITTING UNKNOWN REJECTED"
	},
	"copy-follow-orders": R,
	"copy-settlements": {
		fields: "id uid leaderUid business kind status amount rate cumulative remaining time subscriptionId projectId",
		sortable: "time uid amount cumulative",
		states: "PAID WAITING_FUNDS PENDING",
		id: ["账单编号", "Bill"],
		time: ["结算截止", "Cutoff"]
	}
}, B = /* @__PURE__ */ new Set([
	"returned",
	"net",
	"initial",
	"capitalBase",
	"cumulative",
	"confirmedShare",
	"remaining",
	"amount",
	"currentRate",
	"rate"
]), V = {
	EXPIRED: "已过跟随截止时间",
	BUSINESS_DISABLED: "该归属已关闭跟单",
	TARGET_EXPIRED: "目标已过期",
	BELOW_UNIT: "低于最小单位",
	INACTIVE_OR_BEFORE_BOUNDARY: "未处于可跟随状态或早于跟随起点",
	OVERALL_STOP_LOSS: "已触发整体止损",
	INSUFFICIENT_BALANCE: "余额不足",
	INSUFFICIENT_AVAILABLE_BALANCE: "可用余额不足",
	INVALID_SOURCE_ROUND: "原场次无效",
	PREDICTION_ROUND_MISMATCH: "场次不匹配"
}, H = /* @__PURE__ */ new Set([
	"outcome",
	"business",
	"status",
	"ownerType",
	"grade",
	"kind",
	"play",
	"authority"
]), U = {
	"copy-leaders": "id uid nickname grade status subscribers active return30 leaderNet followNet winRate drawdown30 winsLosses seats managed assets currentRate time lastLead",
	"copy-leader-changes": "id uid nickname business status before after reason actor time",
	"copy-lead-orders": "sourceOrder uid nickname product symbol tradeStatus orders pending followTurnover followFee leaderNet followNet orderedAt",
	"copy-follow-orders": "targetOrder uid nickname product symbol tradeStatus status pair turnover fee net sourceOrder subscriptionId orderedAt",
	"copy-executions": "id uid nickname product symbol sourceOrder targetOrder amount status reason executedAt",
	"copy-follow-accounts": "uid relationship counts returns periodNet equityDelta deposits paid remaining firstJoin lastJoin",
	"copy-exit-losses": "leaderUid nickname affected added offset terminated remaining exited latest",
	"copy-settlements": "id uid nickname product periodNet offset eligible rate amount paid status time"
}, W = {
	nickname: ["带单昵称", "Lead nickname"],
	userName: ["用户名称", "User name"],
	grade: ["业务等级", "Business grade"],
	subscribers: ["订阅人数", "Subscribers"],
	active: ["执行人数", "Executing"],
	return30: ["近30天收益率", "30d return"],
	leaderNet: ["带单员盈亏(U)", "Lead P&L (U)"],
	followNet: ["跟单者收益(U)", "Follower P&L (U)"],
	winRate: ["胜率", "Win rate"],
	drawdown30: ["近30天最大回撤", "30d drawdown"],
	winsLosses: ["盈利／亏损", "Wins / losses"],
	seats: ["跟随人数／上限", "Followers / limit"],
	managed: ["管理资金规模(U)", "AUM (U)"],
	assets: ["总资产(U)", "Assets (U)"],
	currentRate: ["当前分润比例", "Current share rate"],
	lastLead: ["最近带单时间", "Latest lead"],
	before: ["变更前", "Before"],
	after: ["变更后", "After"],
	reason: ["变更原因", "Reason"],
	actor: ["操作人", "Operator"],
	product: ["交易业务", "Product"],
	symbol: ["交易对", "Pair"],
	tradeStatus: ["交易状态", "Trade status"],
	orders: ["已下单／应执行", "Orders / expected"],
	pending: ["待核查数", "Pending checks"],
	followTurnover: ["跟单成交额(U)", "Copy volume (U)"],
	followFee: ["跟单手续费(U)", "Copy fees (U)"],
	orderedAt: ["下单时间", "Ordered at"],
	targetOrder: ["跟单订单号", "Copy order"],
	sourceOrder: ["来源带单订单号", "Lead order"],
	pair: ["计划／实际(U)", "Planned / actual (U)"],
	turnover: ["成交额(U)", "Volume (U)"],
	fee: ["手续费(U)", "Fee (U)"],
	net: ["跟单盈亏(U)", "Copy P&L (U)"],
	subscriptionId: ["跟随记录", "Subscription"],
	executedAt: ["执行时间", "Executed at"],
	relationship: ["跟单情况", "Follow status"],
	counts: ["当前／累计", "Current / all"],
	returns: ["收益率", "Return"],
	periodNet: ["跟单净盈亏(U)", "Net P&L (U)"],
	equityDelta: ["权益变化(U)", "Equity change (U)"],
	deposits: ["期间投入(U)", "Period invested (U)"],
	paid: ["期间已支付分润(U)", "Period paid (U)"],
	remaining: ["剩余待补(U)", "Outstanding (U)"],
	firstJoin: ["首次跟单时间", "First follow"],
	lastJoin: ["最近跟单时间", "Last follow"],
	affected: ["当前待补用户数", "Users with loss"],
	added: ["期间新增待补(U)", "Added (U)"],
	offset: ["期间盈利抵扣(U)", "Offset (U)"],
	terminated: ["期间终止结转(U)", "Terminated (U)"],
	exited: ["期间亏损退出人数", "Loss exits"],
	latest: ["最近发生时间", "Latest event"],
	eligible: ["可分润盈利(U)", "Eligible (U)"],
	rate: ["分润比例", "Rate"]
}, G = ["带单员", "Leader"], K = ["业务／玩法", "Business / game"], q = {
	"copy-leaders": {
		id: ["带单员ID", "Leader ID"],
		status: ["带单状态", "Leader status"]
	},
	"copy-leader-changes": {
		id: ["记录编号", "Record ID"],
		status: ["变更类型", "Change"],
		time: ["变更时间", "Changed at"]
	},
	"copy-lead-orders": {
		sourceOrder: ["订单号", "Order"],
		uid: N.leaderUid,
		tradeStatus: ["当前状态", "Current status"],
		followNet: ["跟单用户盈亏(U)", "Follower P&L (U)"]
	},
	"copy-follow-orders": { status: ["执行情况", "Execution"] },
	"copy-executions": {
		uid: ["用户UID", "User UID"],
		nickname: G,
		product: K,
		amount: ["计划金额(U)", "Planned (U)"],
		status: ["执行状态", "Execution status"],
		reason: ["原因摘要", "Reason"]
	},
	"copy-exit-losses": {
		nickname: G,
		remaining: ["当前待补亏损(U)", "Current loss (U)"]
	},
	"copy-settlements": {
		id: ["结算编号", "Settlement"],
		nickname: G,
		product: K,
		periodNet: ["结算净盈亏(U)", "Settlement P&L (U)"],
		offset: ["抵扣历史亏损(U)", "Loss offset (U)"],
		amount: ["应分润(U)", "Due (U)"],
		paid: ["实际分润(U)", "Paid (U)"],
		status: ["结算状态", "Settlement status"],
		time: ["时间", "Time"]
	}
}, J = [[
	"ownerType",
	"归属类型",
	"Owner type"
], [
	"ownerName",
	"归属名称",
	"Owner"
]], Y = [
	[
		"executionUid",
		"子账户编号",
		"Subaccount ID"
	],
	[
		"account",
		"账户编号",
		"Account"
	],
	[
		"uid",
		"UID",
		"UID"
	]
], X = [[
	"nickname",
	"带单员",
	"Leader"
], [
	"wallet",
	"账户类型",
	"Wallet"
]], Z = [[
	"period",
	"统计日期",
	"Report date"
]], Q = [
	[
		"volume",
		"合约成交额(U)",
		"Volume (U)"
	],
	[
		"stake",
		"预测下注额(U)",
		"Stakes (U)"
	],
	[
		"net",
		"跟单交易净盈亏(U)",
		"Copy P&L (U)"
	],
	[
		"fee",
		"交易手续费(U)",
		"Fees (U)"
	],
	[
		"funding",
		"资金费净额(U)",
		"Net funding (U)"
	]
], $ = [
	"statStatus",
	"统计状态",
	"Report status"
], ce = {
	"asset-copy-ledger": [
		"id",
		"time",
		"amount",
		"uid"
	],
	"asset-lead-subaccounts": [
		"account",
		"uid",
		"available",
		"balance"
	],
	"asset-follow-subaccounts": [
		"account",
		"uid",
		"available",
		"balance"
	],
	"copy-display": ["name", "matched"],
	"copy-share-report": [
		"period",
		"due",
		"paid",
		"dueBatches",
		"paidBatches",
		"shareUsers",
		"dueUsers"
	],
	"copy-leader-report": [
		"period",
		"net",
		"leaderUid",
		"stake"
	],
	"copy-user-report": [
		"period",
		"net",
		"uid",
		"stake"
	],
	"copy-trade-report": [
		"period",
		"net",
		"stake"
	]
};
function le(e, t) {
	let n = t ? J : [];
	if (e === "copy-display") return [
		[
			"name",
			"标签名称",
			"Tag"
		],
		[
			"period",
			"统计范围",
			"Period"
		],
		[
			"rule",
			"固定判定条件",
			"Rule"
		],
		[
			"matched",
			"达标人数",
			"Qualified"
		],
		[
			"priority",
			"显示排序",
			"Order"
		],
		[
			"on",
			"标签开关",
			"Enabled"
		]
	];
	if (e === "asset-copy-ledger") return [
		[
			"id",
			"流水编号",
			"Entry"
		],
		Y[2],
		...n,
		[
			"role",
			"子账户身份",
			"Role"
		],
		Y[0],
		Y[1],
		...X,
		[
			"purpose",
			"账户用途",
			"Purpose"
		],
		[
			"type",
			"变动类型",
			"Type"
		],
		[
			"amount",
			"变动金额(U)",
			"Amount (U)"
		],
		[
			"before",
			"变动前(U)",
			"Before (U)"
		],
		[
			"after",
			"变动后(U)",
			"After (U)"
		],
		[
			"related",
			"关联单号",
			"Reference"
		],
		[
			"time",
			"时间",
			"Time"
		]
	];
	if (e.startsWith("asset-")) {
		let t = [
			...Y,
			...n,
			...X,
			[
				"balance",
				"账户余额(U)",
				"Balance (U)"
			],
			[
				"equity",
				"账户权益(U)",
				"Equity (U)"
			],
			[
				"available",
				"可用余额(U)",
				"Available (U)"
			],
			[
				"occupied",
				"交易占用(U)",
				"Trading (U)"
			],
			[
				"frozen",
				"人工冻结(U)",
				"Frozen (U)"
			]
		];
		return e === "asset-follow-subaccounts" && t.push([
			"reserve",
			"分润预留(U)",
			"Reserved (U)"
		]), t.push([
			"accountStatus",
			"账户状态",
			"Status"
		]), t;
	}
	let r = [...Z], i = e === "copy-leader-report", a = e === "copy-user-report";
	return i && r.push([
		"leaderId",
		"带单员ID",
		"Leader ID"
	], [
		"leaderUid",
		"UID",
		"UID"
	], [
		"nickname",
		"带单昵称",
		"Lead nickname"
	]), a && r.push([
		"uid",
		"UID",
		"UID"
	], [
		"user",
		"跟单详情",
		"Copy details"
	]), r.push([
		"business",
		"业务",
		"Business"
	]), e === "copy-share-report" ? r.push([
		"dueBatches",
		"应分润批次数",
		"Batches due"
	], [
		"dueUsers",
		"应分润用户数",
		"Users due"
	], [
		"due",
		"本次应分润(U)",
		"Due (U)"
	], [
		"paid",
		"实际入账分润(U)",
		"Paid (U)"
	], [
		"recovery",
		"历史亏损抵扣(U)",
		"Loss recovery (U)"
	], [
		"paidBatches",
		"入账批次数",
		"Paid batches"
	], [
		"shareUsers",
		"入账用户数",
		"Paid users"
	], [
		"exceptionBatches",
		"异常批次数",
		"Exceptions"
	]) : i || a ? (r.push([
		"joined",
		"新增跟随",
		"New subscriptions"
	], [
		"cancelled",
		"取消跟随",
		"Ended subscriptions"
	]), i && r.push([
		"traders",
		"交易用户",
		"Trading users"
	]), r.push([
		"closed",
		"已结束订单数",
		"Closed orders"
	]), a && r.push([
		"invested",
		"转入子账户(U)",
		"Transfers in (U)"
	], [
		"returned",
		"子账户转回(U)",
		"Transfers out (U)"
	]), r.push(...Q), i && r.push([
		"leaderPnl",
		"带单员交易净盈亏(U)",
		"Leader net P&L (U)"
	]), r.push([
		"winRate",
		i ? "跟单胜率" : "交易胜率",
		"Win rate"
	], [
		"paid",
		i ? "收到分润(U)" : "已付分润(U)",
		"Paid share (U)"
	])) : r.push([
		"traders",
		"交易用户",
		"Trading users"
	], [
		"leaders",
		"交易带单员",
		"Trading leaders"
	], [
		"orders",
		"跟单订单数",
		"Copy orders"
	], [
		"traded",
		"有效交易订单数",
		"Filled orders"
	], [
		"closed",
		"已结束订单数",
		"Closed orders"
	], ...Q, [
		"tasks",
		"执行次数",
		"Executions"
	], [
		"skipped",
		"跳过次数",
		"Skipped"
	], [
		"pending",
		"异常次数",
		"Exceptions"
	]), r.push($), r;
}
function ue(e, t, n) {
	let r = z[e], i = +!!n, a = {
		...N,
		id: r?.id,
		time: r?.time,
		amount: e === "copy-settlements" ? ["应付分润 (U)", "Share due (U)"] : ["跟单金额 (U)", "Copy amount (U)"]
	};
	function o(e, t) {
		if (t == null || t === "") return "—";
		let r = String(t);
		return e === "locked" || e === "allowReapply" ? t ? n ? "Yes" : "是" : n ? "No" : "否" : e === "tradeStatus" || H.has(e) ? P[r]?.[i] ?? r : e === "reason" && !n ? V[r] || r : B.has(e) ? (r.includes(".") ? r.replace(/0+$/, "").replace(/\.$/, "") : r) + (["rate", "currentRate"].includes(e) ? "%" : "") : r;
	}
	if (ce[e]) {
		let r = [];
		if (e.startsWith("asset-") || r.push({
			key: "business",
			label: a.business[i],
			type: "segmented",
			width: 172,
			defaultValue: "",
			options: [
				"",
				"CONTRACT",
				"PREDICTION"
			].map((e) => ({
				value: e,
				label: e ? o("business", e) : n ? "All" : "全部"
			}))
		}), (e.endsWith("-report") || e === "asset-copy-ledger") && r.push({
			key: "date",
			type: "date-range",
			label: n ? "Date" : "日期"
		}), !["copy-trade-report", "copy-share-report"].includes(e)) {
			let t = e === "copy-display" ? n ? "Tag" : "标签名称" : e.startsWith("asset-") ? "UID / " + (n ? "Account" : "账户编号") : e === "copy-leader-report" ? "UID / ID" : "UID";
			r.push({
				key: "keyword",
				label: t,
				type: "keyword",
				placeholder: t,
				clearable: !0,
				width: 170
			});
		}
		t && e !== "copy-display" && r.push({
			key: "ownerName",
			label: a.ownerName[i],
			type: "keyword",
			placeholder: a.ownerName[i],
			clearable: !0,
			width: 148
		});
		let s = le(e, t).map(([t, r, i]) => ({
			key: t,
			title: n ? i : r,
			width: t === "time" ? 190 : Math.max(134, r.length * 16 + 38),
			sortable: ce[e].includes(t),
			formatter: (e) => o(t, e)
		}));
		return {
			columns: s,
			details: s,
			fields: r,
			format: o
		};
	}
	let s = r.fields.split(" ");
	["copy-follow-accounts", "copy-exit-losses"].includes(e) && s.push("openedAt", "closedAt"), ["copy-follow-orders", "copy-executions"].includes(e) && s.push("acceptedAt"), t && (s.splice(s.indexOf("uid") + 1, 0, "ownerType", "ownerName"), s.push("ownerId"));
	let c = s.map((e) => ({
		key: e,
		title: a[e][i],
		sortable: r.sortable.split(" ").includes(e),
		align: B.has(e) ? "right" : "left",
		width: e === "id" ? 210 : [
			"round",
			"time",
			"targetRound",
			"sourceOrder",
			"targetOrder",
			"subscriptionId",
			"projectId",
			"reason",
			"bookedAt"
		].includes(e) ? 198 : B.has(e) ? 176 : e === "status" || e === "ownerName" ? 158 : 128,
		formatter: (t) => o(e, t)
	})), l = U[e].split(" ");
	t ? l.splice(e === "copy-exit-losses" ? 2 : l.indexOf("uid") + 1, 0, "ownerType", "ownerName") : e === "copy-follow-accounts" && l.splice(1, 0, "userName");
	let u = {
		...a,
		...W,
		...q[e]
	}, d = l.map((t) => ({
		key: t,
		title: u[t][i],
		width: [
			"id",
			"sourceOrder",
			"targetOrder",
			"subscriptionId",
			"reason"
		].includes(t) ? 218 : t === "time" || t.endsWith("At") || t.endsWith("Join") ? 184 : Math.max(128, u[t][i].length * (n ? 9 : 14) + 44),
		sortable: e === "copy-exit-losses" ? [
			"leaderUid",
			"affected",
			"added",
			"offset",
			"terminated",
			"remaining",
			"exited",
			"latest"
		].includes(t) : e === "copy-follow-accounts" ? [
			"uid",
			"periodNet",
			"paid",
			"remaining"
		].includes(t) : r.sortable.split(" ").includes(t),
		align: B.has(t) || u[t][0].endsWith("(U)") ? "right" : "left",
		formatter: (e) => o(t, e)
	})), f = [], p = (e, t, n) => f.push({
		key: e,
		type: "select",
		label: a[e][i],
		placeholder: a[e][i],
		clearable: !0,
		width: n,
		options: t.split(" ").map((t) => ({
			label: o(e, t),
			value: t
		}))
	}), m = (e, t, n, r) => f.push({
		key: e,
		type: "keyword",
		label: t,
		placeholder: t,
		clearable: !0,
		maxlength: n,
		width: r
	}), h = (e, t) => f.push({
		key: e,
		type: "segmented",
		label: a[e][i],
		defaultValue: "",
		width: n ? 214 : 158,
		options: [{
			value: "",
			label: n ? "All" : "全部"
		}, ...t.map((t) => ({
			value: t,
			label: o(e, t)
		}))]
	});
	return h("business", ["CONTRACT", "PREDICTION"]), m("userId", N.uid[i], 64, 125), r.states && p("status", r.states, 162), m("keyword", n ? "Record / project / user ID" : "记录编号 / 项目 / 用户 ID", 160, 214), t && (h("ownerType", ["商户", "白标"]), m("ownerName", N.ownerName[i], 128, 148)), {
		columns: d,
		details: c,
		fields: f,
		format: o
	};
}
//#endregion
//#region src/components/copy-workspace/RecordsTable.vue?vue&type=script&setup=true&lang.ts
var de = { key: 0 }, fe = ["title", "onClick"], pe = { class: "grade" }, me = ["title", "onClick"], he = /*#__PURE__*/ t(/* @__PURE__ */ h({
	__name: "RecordsTable",
	props: {
		host: {},
		page: {},
		reference: {},
		related: { type: Function },
		save: { type: Function },
		load: { type: Function }
	},
	setup(t) {
		let o = t, { locale: h } = e(), x = c(() => h.value === "en-US"), w = c(() => x.value ? o.page.en : o.page.name), T = c(() => ue(o.page.id, o.host === "platform", x.value)), k = {
			BRONZE: te,
			SILVER: O,
			GOLD: E,
			PLATINUM: D,
			BLACK_GOLD: ne,
			LEGEND: E
		}, j = _(!1), oe = c(() => [...K.value ? T.value.details : T.value.columns.map((e) => j.value && ["uid", "pending"].includes(e.key) ? {
			...e,
			sortable: !0
		} : e), ...(o.page.id.startsWith("asset-") ? o.host !== "merchant" : o.host === "platform" && o.page.id !== "copy-follow-orders" && !o.page.id.endsWith("-report")) ? [{
			key: "action",
			title: x.value ? "Action" : "操作",
			align: "center",
			width: 64,
			fixed: "right",
			hideable: !1
		}] : []]), M = _(o.reference ? { keyword: o.reference } : {}), N = _({ ...M.value }), P = _({
			key: "",
			order: null
		}), F = _(1), I = _(20), L = _([]), R = _(0), z = _(!1), B = _(!1), V = _(0), H = _(!1), U = _(), W = c(() => ["copy-exit-losses", "copy-follow-accounts"].includes(o.page.id)), G = _(), K = c(() => W.value && G.value === !1), q = c(() => K.value ? "id" : T.value.columns[0].key), J = _(1), Y = _(0), X = _(!1), Z = _(!1), Q = _(0), $ = _([]);
		S(U, () => {
			J.value = 1;
		}), S([
			U,
			J,
			Q
		], async ([e, t], n, r) => {
			let i = !0;
			if (r(() => {
				i = !1;
			}), X.value = !1, Z.value = !1, Y.value = 0, $.value = [], e) {
				if (e.recordKind !== "summary") {
					$.value = [e];
					return;
				}
				X.value = !0;
				try {
					let n = await o.load({
						view: o.page.id,
						page: t,
						size: 10,
						sort: {
							key: "",
							order: null
						},
						filters: {
							...he(N.value),
							summary: "1",
							memberOf: String(e.id)
						}
					});
					if (!i) return;
					if (!n.rows.length || n.rows.some((t) => t.recordKind !== "member" || t.memberOf !== e.id)) throw Error("Group changed");
					$.value = n.rows, Y.value = n.total;
				} catch {
					i && (Z.value = !0);
				} finally {
					i && (X.value = !1);
				}
			}
		});
		function ce(e) {
			if (K.value || o.page.id.startsWith("asset-") || o.page.id.endsWith("-report") || o.page.id === "copy-display") return e;
			let t = (t) => T.value.format(t, e[t]), n = [e.business && t("business"), e.play && t("play")].filter(Boolean).join(" / "), r = e.symbol ?? (typeof e.gridCell == "string" ? e.gridCell.split(" ")[0] : void 0), i = t("amount") + " / " + t("actual"), a = t("ordered") + " / " + t("expected"), s = e.relationship === "OPEN" ? x.value ? "Following" : "跟单中" : e.relationship === "CLOSED" ? x.value ? "Ended" : "已结束" : void 0;
			return {
				...e,
				product: n,
				symbol: r,
				pair: i,
				orders: a,
				relationship: s
			};
		}
		function le() {
			let { columns: e, details: t, format: n } = T.value, r = K.value ? t : e;
			a(w.value, r, L.value.map((e) => Object.fromEntries(r.map((t) => [t.key, n(t.key, e[t.key])]))));
		}
		function he(e) {
			let { date: t, ...n } = e, r = Array.isArray(t) && t.length === 2 ? {
				from: String(t[0]),
				until: String(t[1])
			} : {};
			return W.value ? {
				...n,
				...r,
				summary: "1"
			} : {
				...n,
				...r
			};
		}
		let ge = c(() => {
			let e = T.value.fields;
			return !W.value || G.value !== !0 ? e : [...e, {
				key: "date",
				type: "date-range",
				label: x.value ? "Settlement period" : "结算期间"
			}];
		});
		function _e(e) {
			F.value = 1, M.value = { ...e }, N.value = { ...e };
		}
		function ve(e) {
			(e.business !== M.value.business || e.ownerType !== M.value.ownerType) && _e({
				...N.value,
				business: e.business,
				ownerType: e.ownerType
			}), M.value = e;
		}
		function ye() {
			P.value = {
				key: "",
				order: null
			}, _e({});
		}
		S([P, I], () => {
			F.value = 1;
		}), S([
			() => o.load,
			F,
			I,
			N,
			P,
			V
		], async ([e, t, n, r, i], a, s) => {
			let c = !0;
			s(() => {
				c = !1;
			}), z.value = !0, B.value = !1, U.value = void 0, L.value = [];
			try {
				let a = await e({
					view: o.page.id,
					page: t,
					size: n,
					filters: he(r),
					sort: { ...i }
				});
				if (!c) return;
				if (!Array.isArray(a.rows) || !Number.isSafeInteger(a.total) || a.total < 0) throw Error("Invalid records");
				if (W.value && a.rows.length) {
					let e = a.rows[0].recordKind === "summary";
					if (a.rows.some((t) => t.recordKind === "summary" !== e) || G.value === !0 && !e) throw Error("Incompatible summary");
					G.value = e;
				}
				a.rows.length && (j.value = o.page.id === "copy-lead-orders" && a.rows.every((e) => "ordered" in e)), H.value = a.canWrite === !0, R.value = a.total;
				let s = Math.max(1, Math.ceil(a.total / n));
				t > s ? F.value = s : L.value = a.rows.map(ce);
			} catch {
				c && (B.value = !0, R.value = 0);
			} finally {
				c && (z.value = !1);
			}
		}, { immediate: !0 });
		function be(e) {
			return [
				"ACCEPTED",
				"PAID",
				"ENABLED",
				"ACTIVE",
				"RESTORE"
			].includes(String(e)) ? "success" : [
				"DISQUALIFIED",
				"CANCEL",
				"JOIN_REJECTED",
				"REJECTED"
			].includes(String(e)) ? "danger" : [
				"DISABLED",
				"CLOSED",
				"SKIPPED"
			].includes(String(e)) ? "default" : "warning";
		}
		return (e, a) => (g(), d(s, null, [m(b(r), {
			"keep-empty-header": "",
			class: "copy-full-list",
			"fill-height": "",
			"aria-label": w.value,
			columns: oe.value,
			data: L.value,
			total: R.value,
			loading: z.value,
			error: B.value ? x.value ? "Failed to load records" : "记录加载失败" : void 0,
			sort: P.value,
			"onUpdate:sort": a[0] ||= (e) => P.value = e,
			"current-page": F.value,
			"onUpdate:currentPage": a[1] ||= (e) => F.value = e,
			"page-size": I.value,
			"onUpdate:pageSize": a[2] ||= (e) => I.value = e,
			filters: M.value,
			"onUpdate:filters": ve,
			"query-fields": ge.value,
			"inline-query-field-keys": ge.value.filter((e) => e.key !== "date").map((e) => e.key),
			"auto-refreshable": !1,
			"columns-configurable": !1,
			onQuery: _e,
			onReset: ye,
			onRefresh: a[3] ||= (e) => V.value++,
			onRetry: a[4] ||= (e) => V.value++
		}, {
			"toolbar-actions": C(() => [K.value ? (g(), d("span", de, y(x.value ? "Subscription details" : "订阅明细"), 1)) : u("", !0), m(b(A), {
				size: "sm",
				"icon-only": "",
				disabled: z.value || B.value || !L.value.length,
				title: x.value ? "Export page" : "导出当前页",
				"aria-label": x.value ? "Export page" : "导出当前页",
				onClick: le
			}, {
				default: C(() => [m(b(re), {
					name: "download",
					size: 14
				})]),
				_: 1
			}, 8, [
				"disabled",
				"title",
				"aria-label"
			])]),
			[`cell-${q.value}`]: C(({ row: e }) => [f("button", {
				class: "record-link",
				title: x.value ? "View details" : "查看详情",
				onClick: (t) => U.value = e
			}, y(e[q.value] || (x.value ? "Details" : "查看详情")), 9, fe)]),
			"cell-grade": C(({ row: e }) => [f("span", pe, [k[String(e.grade)] ? (g(), l(ee(k[String(e.grade)]), {
				key: 0,
				size: 16,
				"aria-hidden": "true"
			})) : u("", !0), p(" " + y(T.value.format("grade", e.grade)), 1)])]),
			"cell-action": C(({ row: e }) => [m(b(A), {
				size: "sm",
				"icon-only": "",
				title: x.value ? "View details" : "查看详情",
				"aria-label": (x.value ? "View details " : "查看详情 ") + e.id,
				onClick: (t) => U.value = e
			}, {
				icon: C(() => [m(b(re), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]),
			"cell-status": C(({ row: e }) => [m(b(n), {
				size: "sm",
				type: be(e.status)
			}, {
				default: C(() => [p(y(T.value.format("status", e.status)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			_: 2
		}, 1032, [
			"aria-label",
			"columns",
			"data",
			"total",
			"loading",
			"error",
			"sort",
			"current-page",
			"page-size",
			"filters",
			"query-fields",
			"inline-query-field-keys"
		]), m(b(i), {
			"model-value": !!U.value,
			title: w.value,
			size: "min(560px,96vw)",
			"onUpdate:modelValue": a[8] ||= (e) => {
				e || (U.value = void 0);
			}
		}, {
			default: C(() => [
				X.value ? (g(), l(b(ie), { key: 0 })) : Z.value ? (g(), l(b(A), {
					key: 1,
					onClick: a[5] ||= (e) => Q.value++
				}, {
					default: C(() => [p(y(x.value ? "Retry" : "重试"), 1)]),
					_: 1
				})) : u("", !0),
				Y.value > 10 ? (g(), l(b(ae), {
					key: 2,
					"current-page": J.value,
					"onUpdate:currentPage": a[6] ||= (e) => J.value = e,
					"page-size": 10,
					total: Y.value
				}, null, 8, ["current-page", "total"])) : u("", !0),
				(g(!0), d(s, null, v($.value, (e) => (g(), d("dl", {
					key: String(e.id),
					class: "record-details"
				}, [(g(!0), d(s, null, v(T.value.details, (n) => (g(), d(s, { key: n.key }, [f("dt", null, y(n.title), 1), f("dd", null, [t.related && e[n.key] && (n.key === "targetOrder" && e.targetLink || n.key === "sourceOrder" && e.sourceLink) ? (g(), d("button", {
					key: 0,
					class: "record-link",
					title: x.value ? "View original order" : "查看原始交易",
					onClick: (r) => t.related("trade-order", String(e[n.key]), { play: String(e.play) })
				}, y(e[n.key]), 9, me)) : (g(), d(s, { key: 1 }, [p(y(T.value.format(n.key, e[n.key])), 1)], 64))])], 64))), 128))]))), 128)),
				U.value && H.value && t.save && t.page.id === "copy-leaders" ? (g(), l(se, {
					key: String(U.value.id),
					row: U.value,
					platform: t.host === "platform",
					save: t.save,
					onSaved: a[7] ||= (e) => V.value++
				}, null, 8, [
					"row",
					"platform",
					"save"
				])) : u("", !0)
			]),
			_: 1
		}, 8, ["model-value", "title"])], 64));
	}
}), [["__scopeId", "data-v-aa79bb56"]]);
//#endregion
export { he as default };

//# sourceMappingURL=RecordsTable-Cfa-SnNc.js.map