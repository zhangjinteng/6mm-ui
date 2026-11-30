import { r as e } from "./ApplicationsPreview-0zDILjHP.js";
import { Ur as t, aa as n } from "./src-RILchNJr.js";
import { i as r, u as i } from "./Loading-DsPriS-4.js";
import { c as ee, g as a, i as te, s as ne, t as o } from "./Table-DtyEP2hl.js";
import { t as re } from "./data-Czci7yd1.js";
import { t as ie } from "./operations-data-Dy1XS3Ot.js";
import { i as s } from "./settings-model-BavNUWTL.js";
import { Fragment as c, computed as l, createBlock as u, createCommentVNode as d, createElementBlock as f, createElementVNode as p, createTextVNode as m, createVNode as h, defineComponent as g, openBlock as _, ref as v, renderList as y, toDisplayString as b, unref as x, vModelCheckbox as ae, vModelSelect as S, vModelText as oe, watch as C, withCtx as w, withDirectives as T, withModifiers as se } from "vue";
//#region src/components/copy-workspace/people-model.ts
var ce = {
	platform: "总后台",
	merchant: "商户后台",
	"white-label": "白标后台"
};
function le(e) {
	return e.restrictions.length ? "已取消" : "正常";
}
function ue(e, t) {
	let n = e.filter((e) => e.leaderKey === t.key && e.status !== "已退出"), r = n.filter((e) => e.status === "跟单中");
	return {
		occupied: new Set(n.map((e) => e.uid)).size,
		executing: new Set(r.map((e) => e.uid)).size,
		managed: (Number(t.equity) + n.reduce((e, t) => e + Number(t.equity), 0)).toFixed(2)
	};
}
//#endregion
//#region src/components/copy-workspace/people-tables.ts
var de = {
	"copy-leaders": "带单员管理",
	"copy-leader-changes": "资格变更",
	"copy-follow-accounts": "跟单用户",
	"copy-trials": "模拟跟单"
}, fe = {
	"copy-leaders": [
		[
			"id",
			"带单员ID",
			128
		],
		[
			"uid",
			"UID",
			115
		],
		["nickname", "带单昵称"],
		["grade", "业务等级"],
		["qualification", "资格状态"],
		["service", "带单状态"],
		["assessment", "评定方式"],
		[
			"roi",
			"近30天收益率",
			125
		],
		[
			"periodPnl",
			"带单员盈亏(U)",
			140
		],
		[
			"followPnl",
			"跟单者收益(U)",
			140
		],
		["winRate", "胜率"],
		["drawdown", "最大回撤"],
		["winsLosses", "盈利／亏损"],
		[
			"seat",
			"占用名额／上限",
			140
		],
		["executing", "执行人数"],
		[
			"managed",
			"管理资金规模(U)",
			150
		],
		[
			"equity",
			"账户权益(U)",
			132
		],
		[
			"shareRate",
			"当前分润比例",
			126
		],
		[
			"applied",
			"申请时间",
			162
		],
		[
			"lastOrder",
			"最近带单时间",
			165
		]
	],
	"copy-leader-changes": [
		[
			"id",
			"变更编号",
			125
		],
		[
			"uid",
			"UID",
			116
		],
		["nickname", "带单昵称"],
		["business", "业务"],
		[
			"action",
			"变更类型",
			128
		],
		["before", "变更前"],
		["after", "变更后"],
		["operator", "处理人"],
		[
			"reason",
			"变更原因",
			180
		],
		[
			"time",
			"变更时间",
			165
		]
	],
	"copy-follow-accounts": [
		[
			"uid",
			"UID",
			116
		],
		["follower", "用户名称"],
		[
			"id",
			"订阅编号",
			125
		],
		["nickname", "跟随带单员"],
		["business", "业务"],
		["status", "跟单状态"],
		[
			"account",
			"跟单账户",
			126
		],
		[
			"budget",
			"初始投入(U)",
			126
		],
		[
			"equity",
			"账户权益(U)",
			132
		],
		[
			"pnl",
			"跟单净收益(U)",
			136
		],
		[
			"started",
			"开始时间",
			168
		],
		[
			"ended",
			"退出时间",
			168
		]
	],
	"copy-trials": [
		[
			"id",
			"模拟编号",
			125
		],
		[
			"uid",
			"UID",
			116
		],
		["nickname", "跟随带单员"],
		["product", "业务／玩法"],
		[
			"budget",
			"初始资金(U)",
			126
		],
		[
			"equity",
			"模拟权益(U)",
			126
		],
		["roi", "收益率"],
		[
			"pnl",
			"模拟盈亏(U)",
			125
		],
		[
			"counts",
			"成功／跳过／失败",
			153
		],
		["status", "模拟状态"],
		[
			"started",
			"开始时间",
			168
		],
		[
			"ended",
			"结束时间",
			168
		]
	]
};
function pe(e, t, n, r = 30) {
	let i = [...fe[e]];
	return t && i.splice(2, 0, ["ownerType", "归属类型"], [
		"ownerName",
		"归属名称",
		140
	]), i.map(([t, i, ee]) => ({
		key: t,
		title: n(t === "roi" && e === "copy-leaders" ? "近" + r + "天收益率" : i),
		width: ee ?? 108,
		formatter: (e) => n(e) || "—"
	}));
}
function E(e, t, n, r) {
	return {
		key: e,
		label: r(t),
		type: "select",
		clearable: !0,
		options: n.map((e) => ({
			value: e,
			label: r(e)
		}))
	};
}
function me(e, t, n, r) {
	let i = [{
		key: "keyword",
		label: n("搜索"),
		type: "keyword",
		placeholder: n("编号 / UID / 昵称"),
		width: 215
	}];
	switch (e !== "copy-leaders" && i.push(E("business", "业务", ["合约", "预测"], n)), e) {
		case "copy-leaders":
			i.push(E("qualification", "资格状态", ["正常", "已取消"], n), E("service", "带单状态", ["带单中", "已暂停"], n), E("grade", "业务等级", s, n));
			break;
		case "copy-leader-changes":
			i.push(E("action", "变更类型", [
				"获得资格",
				"取消资格",
				"恢复资格",
				"解除申请限制",
				"调整等级",
				"锁定等级",
				"解除锁定"
			], n), E("method", "处理方式", ["人工", "自动"], n));
			break;
		case "copy-follow-accounts":
			i.push(E("status", "跟单状态", [
				"跟单中",
				"已暂停",
				"已退出"
			], n));
			break;
		case "copy-trials":
			i.push(E("status", "模拟状态", ["模拟中", "已结束"], n), E("product", "业务／玩法", [
				"合约",
				"涨跌预测",
				"自选预测",
				"预测网格"
			], n));
			break;
	}
	return i.push({
		key: "date",
		label: n(e === "copy-leaders" ? "最近带单时间" : e === "copy-leader-changes" ? "变更时间" : "开始时间"),
		type: "date-range"
	}), t && i.push(E("ownerType", "归属类型", ["白标", "商户"], n), E("ownerName", "归属名称", r, n)), i;
}
function he(e, t) {
	return Object.entries(t).every(([t, n]) => {
		if (!n) return !0;
		if (t === "keyword") {
			let t = String(n).trim().toLowerCase();
			return [
				"id",
				"uid",
				"executionUid",
				"account",
				"leaderId",
				"nickname",
				"follower"
			].some((n) => String(e[n] ?? "").toLowerCase().includes(t));
		}
		if (t === "date" && Array.isArray(n)) {
			let t = String(e.lastOrder || e.time || e.started || "").slice(0, 10);
			return (!n[0] || t >= n[0]) && (!n[1] || t <= n[1]);
		}
		return e[t] === n;
	});
}
//#endregion
//#region src/components/copy-workspace/people-labels.ts
var D = {
	近7天收益率: "7-day return",
	近90天收益率: "90-day return",
	近180天收益率: "180-day return",
	统计周期: "Statistics period",
	"跟单者收益(U)": "Followers’ P&L (U)",
	"盈利／亏损": "Winning / losing trades",
	"占用名额／上限": "Occupied seats / limit",
	执行人数: "Executing users",
	"管理资金规模(U)": "Assets managed (U)",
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
function ge(t, n) {
	let r = String(t ?? "");
	return n === "en-US" ? D[r] ?? e(r, n) : r;
}
//#endregion
//#region src/components/copy-workspace/PeoplePreview.vue?vue&type=script&setup=true&lang.ts
var _e = { class: "people-page" }, ve = {
	key: 0,
	class: "people-buttons"
}, ye = ["value"], be = {
	key: 1,
	class: "people-context"
}, xe = ["onClick"], Se = ["onClick"], Ce = ["onClick"], we = ["onClick"], Te = { class: "people-profile" }, Ee = {
	class: "people-avatar",
	"aria-hidden": "true"
}, De = { class: "people-heading" }, Oe = {
	key: 0,
	class: "people-buttons"
}, ke = {
	key: 0,
	class: "people-note"
}, Ae = {
	key: 2,
	class: "people-context"
}, je = {
	key: 3,
	role: "status",
	class: "people-note"
}, Me = ["aria-label"], Ne = ["aria-pressed", "onClick"], Pe = { class: "people-panel" }, Fe = { class: "people-buttons" }, Ie = { key: 0 }, Le = ["value"], Re = {
	key: 0,
	class: "people-metrics"
}, ze = {
	key: 1,
	class: "people-buttons"
}, Be = ["onClick"], Ve = ["onClick"], He = ["onClick"], Ue = { key: 5 }, We = ["onClick"], Ge = ["aria-label"], Ke = ["aria-pressed", "onClick"], qe = {
	key: 1,
	class: "people-facts"
}, Je = { class: "people-buttons" }, Ye = { key: 0 }, Xe = { key: 1 }, Ze = { key: 2 }, Qe = { key: 3 }, $e = ["value"], et = {
	key: 4,
	class: "people-check"
}, tt = {
	key: 5,
	role: "alert"
}, nt = { class: "people-buttons end" }, O = /*#__PURE__*/ r(/* @__PURE__ */ g({
	__name: "PeoplePreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(e, { emit: r }) {
		let g = e, fe = r, { locale: E } = i(), D = (e) => ge(e, E.value), O = l(() => g.page), rt = l(() => D(de[O.value])), k = l(() => g.host === "platform"), it = l(() => g.data?.orders ?? re), A = v("合约"), j = v(30), at = [
			7,
			30,
			90,
			180
		], M = v(1), N = v(20), ot = v({}), st = v({}), P = v("数据统计"), F = v(), I = v(""), L = v(""), R = v(!0), z = v(""), B = v(""), ct = l(() => g.data?.people?.leaders ?? []), V = l(() => g.data?.people?.relations ?? []), lt = l(() => g.data?.people?.trials ?? []), H = l(() => g.data?.people?.changes ?? []), U = l(() => {
			if (!(O.value !== "copy-leaders" || !g.reference)) return ct.value.find((e) => [e.key, e.account].includes(g.reference)) ?? ct.value.find((e) => [
				e.id,
				e.uid,
				e.executionUid
			].includes(g.reference) && e.business === A.value);
		}), W = l(() => O.value === "copy-follow-accounts" ? V.value.find((e) => [
			e.id,
			e.uid,
			e.executionUid,
			e.account
		].includes(g.reference ?? "")) : void 0), G = l(() => O.value === "copy-trials" ? lt.value.find((e) => [e.id, e.account].includes(g.reference ?? "")) : void 0), K = v("项目概览"), q = l(() => G.value ? g.data?.simulationHistory?.(G.value) : void 0), ut = l(() => O.value === "copy-leader-changes" ? H.value.find((e) => e.id === g.reference) : void 0), J = l(() => U.value || W.value), Y = l(() => ut.value || G.value), dt = l(() => V.value.filter((e) => e.leaderKey === U.value?.key)), ft = l(() => H.value.filter((e) => e.leaderKey === U.value?.key)), pt = l(() => lt.value.filter((e) => e.uid === W.value?.uid));
		function mt(e) {
			return g.data?.leaderTerms?.(e) ?? {
				cap: "—",
				shareRate: "—"
			};
		}
		function ht(e) {
			return g.data?.leaderStats?.(e, j.value) ?? {
				roi: "—",
				periodPnl: "—",
				followPnl: "—",
				winRate: "—",
				drawdown: "—",
				winsLosses: "—"
			};
		}
		let gt = l(() => U.value?.nickname || W.value?.follower || ""), _t = l(() => pe(O.value, k.value, D, j.value)), vt = l(() => {
			switch (O.value) {
				case "copy-leaders": return ct.value.filter((e) => e.business === A.value).map((e) => {
					let t = ue(V.value, e), n = mt(e);
					return {
						...e,
						...ht(e),
						qualification: le(e),
						assessment: e.locked ? "已锁定" : "自动评定",
						shareRate: n.shareRate,
						seat: t.occupied + " / " + n.cap,
						executing: t.executing,
						managed: t.managed
					};
				});
				case "copy-leader-changes": return H.value.filter((e) => !["暂停带单", "开启带单"].includes(e.action));
				case "copy-follow-accounts": return V.value;
				case "copy-trials": return lt.value;
				default: return [];
			}
		}), yt = l(() => {
			let e = k.value ? [...new Set(vt.value.map((e) => String(e.ownerName)))] : [];
			return me(O.value, k.value, D, e);
		}), X = l(() => vt.value.filter((e) => g.reference && !J.value && !Y.value && ![
			"leaderId",
			"leaderKey",
			"uid",
			"id",
			"account"
		].some((t) => e[t] === g.reference) ? !1 : he(e, st.value))), bt = l(() => X.value.slice((M.value - 1) * N.value, M.value * N.value)), xt = l(() => U.value ? [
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
		]), St = {
			带单记录: "copy-lead-orders",
			跟单订单: "copy-follow-orders",
			分润记录: "copy-settlements",
			待补亏损: "copy-exit-losses"
		}, Z = l(() => {
			let e = (e) => e.map(([e, t]) => ({
				key: e,
				title: D(t),
				formatter: D
			}));
			return {
				orders: e([
					["id", "记录编号"],
					["product", "业务／玩法"],
					["status", "状态"],
					["time", "时间"]
				]),
				followers: e([
					["follower", "用户名称"],
					["uid", "UID"],
					["status", "跟单状态"],
					["account", "跟单账户"]
				]),
				changes: e([
					["id", "变更编号"],
					["action", "变更类型"],
					["reason", "变更原因"],
					["time", "变更时间"]
				]),
				trials: e([
					["id", "模拟编号"],
					["account", "模拟账户"],
					["equity", "模拟权益(U)"],
					["pnl", "模拟盈亏(U)"]
				]),
				simulationOrders: e([
					["id", "模拟订单"],
					["status", "状态"],
					["pnl", "模拟盈亏(U)"],
					["reason", "原因"],
					["time", "时间"]
				]),
				simulationLedger: e([
					["id", "模拟流水"],
					["entry", "类型"],
					["amount", "变动金额(U)"],
					["before", "变动前余额(U)"],
					["after", "变动后余额(U)"],
					["order", "模拟订单"]
				])
			};
		}), Q = l(() => St[P.value]), Ct = l(() => {
			let e = J.value;
			return !e || !Q.value ? [] : it.value[ie[Q.value]].filter((t) => U.value ? t.leaderId === e.id && t.business === e.business : t.account === e.account);
		}), wt = l(() => {
			let e = U.value, t = W.value;
			if (e) {
				let t = mt(e);
				if (P.value === "账户资产") return [
					["带单账户", e.account],
					["主账号 UID", e.uid],
					["执行子账号 UID", e.executionUid],
					["账户权益(U)", e.equity],
					["带单员盈亏(U)", e.pnl]
				];
				if (P.value === "带单配置") {
					let n = ue(V.value, e);
					return [
						["业务", e.business],
						["业务等级", e.grade],
						["当前分润比例", t.shareRate],
						["占用名额／上限", n.occupied + " / " + t.cap],
						["执行人数", n.executing],
						["带单状态", e.service],
						["评定方式", e.locked ? "已锁定" : "自动评定"]
					];
				}
				if (P.value === "数据统计") {
					let n = ht(e);
					return [
						["近" + j.value + "天收益率", n.roi],
						["带单员盈亏(U)", n.periodPnl],
						["跟单者收益(U)", n.followPnl],
						["胜率", n.winRate],
						["最大回撤", n.drawdown],
						["盈利／亏损", n.winsLosses],
						["账户权益(U)", e.equity],
						["当前分润比例", t.shareRate],
						["申请时间", e.applied],
						["最近带单时间", e.lastOrder]
					];
				}
			}
			if (t) {
				if (P.value === "账户资产") return [
					["跟单账户", t.account],
					["主账号 UID", t.uid],
					["执行子账号 UID", t.executionUid],
					["初始投入(U)", t.budget],
					["账户权益(U)", t.equity],
					["预留分润(U)", t.reserve]
				];
				if (P.value === "数据统计") return [
					["跟单净收益(U)", t.pnl],
					["初始投入(U)", t.budget],
					["累计手续费(U)", t.fee],
					["预留分润(U)", t.reserve],
					["账户权益(U)", t.equity],
					["开始时间", t.started]
				];
				if (P.value === "跟随记录") return [
					["订阅编号", t.id],
					["跟随带单员", t.nickname],
					["业务", t.business],
					["跟单状态", t.status],
					["开始时间", t.started],
					["退出时间", t.ended || "—"]
				];
			}
			return [];
		}), Tt = l(() => {
			let e = G.value, t = ut.value;
			return e ? [
				["模拟编号", e.id],
				["UID", e.uid],
				["模拟账户", e.account],
				["跟随带单员", e.nickname],
				["业务／玩法", e.product],
				["模拟状态", e.status],
				["初始资金(U)", e.budget],
				["模拟权益(U)", e.equity],
				["模拟盈亏(U)", e.pnl],
				["收益率", e.roi],
				["成功／跳过／失败", e.counts],
				["真实名额占用", 0],
				["真实分润(U)", "0.00"],
				["开始时间", e.started],
				["结束时间", e.ended || "—"]
			] : t ? [
				["变更编号", t.id],
				["带单员ID", t.leaderId],
				["带单昵称", t.nickname],
				["业务", t.business],
				["变更类型", t.action],
				["变更前", t.before],
				["变更后", t.after],
				["处理方式", t.method],
				["处理人", t.operator],
				["变更原因", t.reason],
				["变更时间", t.time]
			] : [];
		});
		function Et(e) {
			st.value = { ...e }, M.value = 1;
		}
		function $(e, t) {
			fe("navigate", e, t);
		}
		function Dt(e) {
			$(O.value, String(O.value === "copy-leaders" ? e.key : e.id));
		}
		function Ot(e) {
			A.value = e === "预测" ? "预测" : "合约", M.value = 1, U.value && $("copy-leaders", U.value.id + ":" + A.value);
		}
		function kt(e) {
			I.value = "", R.value = !0, z.value = "", B.value = "", L.value = s.find((e) => e !== U.value?.grade) ?? "", F.value = e;
		}
		let At = v(!1);
		async function jt() {
			let e = F.value, t = U.value, n = g.data?.changeLeader;
			if (!(!e || !t || !n || At.value)) {
				At.value = !0;
				try {
					let r = await n(t, e, I.value, {
						grade: L.value,
						allowReapply: R.value
					});
					if (F.value !== e || U.value !== t) return;
					z.value = r, r || (B.value = D("已保存") + " · " + D(e), F.value = void 0);
				} catch {
					z.value = D("保存失败");
				} finally {
					At.value = !1;
				}
			}
		}
		return C(() => [g.host, g.page], () => {
			ot.value = {}, Et({}), A.value = "合约";
		}), C(() => [
			g.host,
			g.page,
			g.reference
		], () => {
			P.value = "数据统计", K.value = "项目概览", F.value = void 0, B.value = "";
		}), C(() => [X.value.length, N.value], () => {
			M.value = Math.min(M.value, Math.max(1, Math.ceil(X.value.length / N.value)));
		}), (r, i) => (_(), f("section", _e, [
			J.value ? (_(), f(c, { key: 1 }, [
				p("button", {
					class: "people-link",
					onClick: i[5] ||= (e) => $(O.value)
				}, "← " + b(D("返回")) + b(rt.value), 1),
				p("header", Te, [p("div", Ee, b(gt.value.slice(0, 1)), 1), p("div", null, [p("div", De, [
					p("h1", null, b(gt.value), 1),
					h(x(n), { type: U.value ? "primary" : "info" }, {
						default: w(() => [m(b(D(J.value.business)), 1)]),
						_: 1
					}, 8, ["type"]),
					h(x(n), null, {
						default: w(() => [m(b(D(U.value?.service || W.value?.status)), 1)]),
						_: 1
					})
				]), p("p", null, [m(b(J.value.id) + " · UID " + b(J.value.uid), 1), k.value ? (_(), f(c, { key: 0 }, [m(" · " + b(D(J.value.ownerType)) + " / " + b(J.value.ownerName), 1)], 64)) : d("", !0)])])]),
				U.value ? (_(), f("div", Oe, [
					h(x(ne), {
						"model-value": U.value.business,
						options: ["合约", "预测"].map((e) => ({
							value: e,
							label: D(e)
						})),
						"onUpdate:modelValue": Ot
					}, null, 8, ["model-value", "options"]),
					h(x(n), { type: U.value.restrictions.length ? "danger" : "success" }, {
						default: w(() => [m(b(D(x(le)(U.value))), 1)]),
						_: 1
					}, 8, ["type"]),
					h(x(n), null, {
						default: w(() => [m(b(D(U.value.grade)) + " · " + b(D(U.value.locked ? "已锁定" : "自动评定")), 1)]),
						_: 1
					}),
					(_(!0), f(c, null, y(e.data?.changeLeader ? e.data.actions?.(U.value) : [], (e) => (_(), u(x(a), {
						key: e,
						size: "sm",
						onClick: (t) => kt(e)
					}, {
						default: w(() => [m(b(D(e)), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))
				])) : d("", !0),
				U.value ? (_(), f(c, { key: 1 }, [(_(!0), f(c, null, y(U.value.restrictions, (e) => (_(), f("p", {
					key: e.host,
					class: "people-note"
				}, b(D(x(ce)[e.host])) + " · " + b(D("已取消")) + " · " + b(D(e.allowReapply ? "允许重新申请" : "禁止重新申请")) + " · " + b(D(e.reason)), 1))), 128)), !U.value.restrictions.length && U.value.needsConsent ? (_(), f("p", ke, b(D("恢复资格后须由带单员重新开启，跟随者需自行确认恢复。")), 1)) : d("", !0)], 64)) : d("", !0),
				W.value ? (_(), f("div", Ae, [m(b(D("跟随带单员")) + " ", 1), p("button", {
					class: "people-link",
					onClick: i[6] ||= (e) => $("copy-leaders", W.value.leaderKey)
				}, b(W.value.nickname), 1)])) : d("", !0),
				B.value ? (_(), f("p", je, b(B.value), 1)) : d("", !0),
				p("nav", {
					class: "people-tabs",
					"aria-label": D("详情")
				}, [(_(!0), f(c, null, y(xt.value, (e) => (_(), f("button", {
					key: e,
					type: "button",
					"aria-pressed": P.value === e,
					onClick: (t) => P.value = e
				}, b(D(e)), 9, Ne))), 128))], 8, Me),
				p("section", Pe, [
					p("div", Fe, [p("h2", null, b(D(P.value)), 1), U.value && P.value === "数据统计" ? (_(), f("label", Ie, [m(b(D("统计周期")) + " ", 1), T(p("select", {
						"onUpdate:modelValue": i[7] ||= (e) => j.value = e,
						class: "people-select"
					}, [(_(), f(c, null, y(at, (e) => p("option", {
						key: e,
						value: e
					}, b(e) + " " + b(D("天")), 9, Le)), 64))], 512), [[
						S,
						j.value,
						void 0,
						{ number: !0 }
					]])])) : d("", !0)]),
					wt.value.length ? (_(), f("dl", Re, [(_(!0), f(c, null, y(wt.value, ([e, t]) => (_(), f("div", { key: e }, [p("dt", null, b(D(e)), 1), p("dd", null, b(D(t)), 1)]))), 128))])) : d("", !0),
					P.value === "账户资产" ? (_(), f("div", ze, [h(x(a), {
						size: "sm",
						onClick: i[8] ||= (e) => $(U.value ? "asset-lead-subaccounts" : "asset-follow-subaccounts", J.value.account)
					}, {
						default: w(() => [m(b(D("查看子账户")), 1)]),
						_: 1
					}), h(x(a), {
						size: "sm",
						onClick: i[9] ||= (e) => $("asset-copy-ledger", J.value.account)
					}, {
						default: w(() => [m(b(D("资金流水")), 1)]),
						_: 1
					})])) : d("", !0),
					Q.value ? (_(), u(x(o), {
						key: 2,
						columns: Z.value.orders,
						data: Ct.value,
						"row-key": "id",
						"empty-text": D("暂无记录")
					}, {
						"cell-id": w(({ row: e }) => [p("button", {
							class: "people-link",
							onClick: (t) => $(Q.value, e.id)
						}, b(e.id), 9, Be)]),
						_: 1
					}, 8, [
						"columns",
						"data",
						"empty-text"
					])) : d("", !0),
					P.value === "跟单用户" ? (_(), u(x(o), {
						key: 3,
						columns: Z.value.followers,
						data: dt.value,
						"row-key": "id"
					}, {
						"cell-follower": w(({ row: e }) => [p("button", {
							class: "people-link",
							onClick: (t) => $("copy-follow-accounts", e.id)
						}, b(e.follower), 9, Ve)]),
						_: 1
					}, 8, ["columns", "data"])) : d("", !0),
					P.value === "申请与变更记录" ? (_(), u(x(o), {
						key: 4,
						columns: Z.value.changes,
						data: ft.value,
						"row-key": "id"
					}, {
						"cell-id": w(({ row: e }) => [p("button", {
							class: "people-link",
							onClick: (t) => $("copy-leader-changes", e.id)
						}, b(e.id), 9, He)]),
						_: 1
					}, 8, ["columns", "data"])) : d("", !0),
					P.value === "收藏用户" ? (_(), f("p", Ue, b(D("暂无收藏用户")), 1)) : d("", !0),
					P.value === "模拟跟单" || P.value === "模拟资金" ? (_(), f(c, { key: 6 }, [p("p", null, b(D("模拟资金独立核算，不占用真实名额。")), 1), h(x(o), {
						columns: Z.value.trials,
						data: pt.value,
						"row-key": "id",
						"empty-text": D("暂无记录")
					}, {
						"cell-id": w(({ row: e }) => [p("button", {
							class: "people-link",
							onClick: (t) => $("copy-trials", e.id)
						}, b(e.id), 9, We)]),
						_: 1
					}, 8, [
						"columns",
						"data",
						"empty-text"
					])], 64)) : d("", !0)
				])
			], 64)) : (_(), f(c, { key: 0 }, [
				O.value === "copy-leaders" ? (_(), f("div", ve, [h(x(ne), {
					options: ["合约", "预测"].map((e) => ({
						label: D(e),
						value: e
					})),
					"model-value": A.value,
					"aria-label": D("业务"),
					"onUpdate:modelValue": Ot
				}, null, 8, [
					"options",
					"model-value",
					"aria-label"
				]), p("label", null, [m(b(D("统计周期")) + " ", 1), T(p("select", {
					"onUpdate:modelValue": i[0] ||= (e) => j.value = e,
					class: "people-select"
				}, [(_(), f(c, null, y(at, (e) => p("option", {
					key: e,
					value: e
				}, b(e) + " " + b(D("天")), 9, ye)), 64))], 512), [[
					S,
					j.value,
					void 0,
					{ number: !0 }
				]])])])) : d("", !0),
				e.reference && !Y.value ? (_(), f("div", be, [p("span", null, b(D("关联编号")) + " · " + b(e.reference), 1), p("button", {
					class: "people-link",
					onClick: i[1] ||= (e) => $(O.value)
				}, b(D("查看全部")), 1)])) : d("", !0),
				(_(), u(x(t), {
					key: O.value,
					"aria-label": rt.value,
					columns: _t.value,
					data: bt.value,
					total: X.value.length,
					"current-page": M.value,
					"onUpdate:currentPage": i[2] ||= (e) => M.value = e,
					"page-size": N.value,
					"onUpdate:pageSize": i[3] ||= (e) => N.value = e,
					filters: ot.value,
					"onUpdate:filters": i[4] ||= (e) => ot.value = e,
					"query-fields": yt.value,
					"inline-query-field-keys": yt.value.slice(0, 3).map((e) => e.key),
					refreshable: !1,
					"auto-refreshable": !1,
					"max-height": "64vh",
					onQuery: Et,
					onReset: Et
				}, {
					"cell-id": w(({ row: e }) => [p("button", {
						class: "people-link",
						onClick: (t) => Dt(e)
					}, b(e.id), 9, xe)]),
					"cell-nickname": w(({ row: e }) => [O.value === "copy-leaders" ? (_(), f("button", {
						key: 0,
						class: "people-link",
						onClick: (t) => Dt(e)
					}, b(e.nickname), 9, Se)) : (_(), f("button", {
						key: 1,
						class: "people-link",
						onClick: (t) => $("copy-leaders", String(e.leaderKey))
					}, b(e.nickname), 9, Ce))]),
					"cell-follower": w(({ row: e }) => [p("button", {
						class: "people-link",
						onClick: (t) => Dt(e)
					}, b(e.follower), 9, we)]),
					"cell-service": w(({ row: e }) => [h(x(n), { type: e.service === "带单中" ? "success" : "warning" }, {
						default: w(() => [m(b(D(e.service)), 1)]),
						_: 2
					}, 1032, ["type"])]),
					"cell-status": w(({ row: e }) => [h(x(n), { type: ["模拟中", "跟单中"].includes(String(e.status)) ? "success" : "default" }, {
						default: w(() => [m(b(D(e.status)), 1)]),
						_: 2
					}, 1032, ["type"])]),
					_: 1
				}, 8, [
					"aria-label",
					"columns",
					"data",
					"total",
					"current-page",
					"page-size",
					"filters",
					"query-fields",
					"inline-query-field-keys"
				]))
			], 64)),
			h(x(te), {
				"model-value": !!Y.value,
				title: D(G.value ? "模拟跟单详情" : "资格变更详情"),
				size: "min(590px,96vw)",
				"onUpdate:modelValue": i[12] ||= (e) => {
					e || $(O.value);
				}
			}, {
				default: w(() => [Y.value ? (_(), f(c, { key: 0 }, [
					p("h2", null, b(Y.value.id), 1),
					G.value ? (_(), f("nav", {
						key: 0,
						class: "people-tabs",
						"aria-label": D("模拟跟单详情")
					}, [(_(), f(c, null, y([
						"项目概览",
						"模拟订单",
						"模拟流水"
					], (e) => p("button", {
						key: e,
						"aria-pressed": e === K.value,
						onClick: (t) => K.value = e
					}, b(D(e)), 9, Ke)), 64))], 8, Ge)) : d("", !0),
					!G.value || K.value === "项目概览" ? (_(), f("dl", qe, [(_(!0), f(c, null, y(Tt.value, ([e, t]) => (_(), f(c, { key: e }, [p("dt", null, b(D(e)), 1), p("dd", null, b(D(t)), 1)], 64))), 128))])) : d("", !0),
					q.value && K.value === "模拟订单" ? (_(), u(x(o), {
						key: 2,
						columns: Z.value.simulationOrders,
						data: q.value.orders,
						"row-key": "id"
					}, null, 8, ["columns", "data"])) : d("", !0),
					q.value && K.value === "模拟流水" ? (_(), u(x(o), {
						key: 3,
						columns: Z.value.simulationLedger,
						data: q.value.flows,
						"row-key": "id"
					}, null, 8, ["columns", "data"])) : d("", !0),
					p("div", Je, [h(x(a), {
						size: "sm",
						onClick: i[10] ||= (e) => $("copy-leaders", Y.value.leaderKey)
					}, {
						default: w(() => [m(b(D("查看带单员")), 1)]),
						_: 1
					}), G.value ? (_(), u(x(a), {
						key: 0,
						size: "sm",
						onClick: i[11] ||= (e) => $("copy-follow-accounts", G.value.uid)
					}, {
						default: w(() => [m(b(D("查看跟单用户")), 1)]),
						_: 1
					})) : d("", !0)])
				], 64)) : d("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			h(x(ee), {
				"model-value": !!F.value,
				title: D(F.value),
				subtitle: U.value ? U.value.nickname + " · " + D(U.value.business) : "",
				"onUpdate:modelValue": i[17] ||= (e) => {
					e || (F.value = void 0);
				}
			}, {
				footer: w(() => [p("div", nt, [h(x(a), { onClick: i[16] ||= (e) => F.value = void 0 }, {
					default: w(() => [m(b(D("取消")), 1)]),
					_: 1
				}), h(x(a), {
					variant: F.value === "取消资格" ? "danger" : "primary",
					onClick: jt
				}, {
					default: w(() => [m(b(D("确认")), 1)]),
					_: 1
				}, 8, ["variant"])])]),
				default: w(() => [F.value && U.value ? (_(), f("form", {
					key: 0,
					class: "people-form",
					onSubmit: se(jt, ["prevent"])
				}, [
					F.value === "取消资格" ? (_(), f("p", Ye, b(D("取消后停止新增带单，已有订单继续处理。")), 1)) : d("", !0),
					F.value === "恢复资格" ? (_(), f("p", Xe, b(D("此操作解除本端取消记录，其他有效限制继续生效。")), 1)) : d("", !0),
					F.value === "解除申请限制" ? (_(), f("p", Ze, b(D("解除后可重新提交申请，带单资格仍为已取消。")), 1)) : d("", !0),
					F.value === "调整等级" ? (_(), f("label", Qe, [m(b(D("目标等级")), 1), T(p("select", { "onUpdate:modelValue": i[13] ||= (e) => L.value = e }, [(_(!0), f(c, null, y(x(s).filter((e) => e !== U.value?.grade), (e) => (_(), f("option", {
						key: e,
						value: e
					}, b(D(e)), 9, $e))), 128))], 512), [[S, L.value]])])) : d("", !0),
					F.value === "取消资格" ? (_(), f("label", et, [T(p("input", {
						"onUpdate:modelValue": i[14] ||= (e) => R.value = e,
						type: "checkbox"
					}, null, 512), [[ae, R.value]]), m(b(D("允许重新申请")), 1)])) : d("", !0),
					p("label", null, [m(b(D("操作原因")), 1), T(p("textarea", {
						"onUpdate:modelValue": i[15] ||= (e) => I.value = e,
						rows: "3",
						maxlength: "300"
					}, null, 512), [[oe, I.value]])]),
					z.value ? (_(), f("p", tt, b(D(z.value)), 1)) : d("", !0)
				], 32)) : d("", !0)]),
				_: 1
			}, 8, [
				"model-value",
				"title",
				"subtitle"
			])
		]));
	}
}), [["__scopeId", "data-v-a04326dc"]]);
//#endregion
export { O as default };

//# sourceMappingURL=PeoplePreview-BVfjyp8B.js.map