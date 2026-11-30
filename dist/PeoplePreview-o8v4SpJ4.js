import { r as e } from "./ApplicationsPreview-BkXoUQex.js";
import { Ur as t } from "./src-DrRnm031.js";
import { i as n, u as r } from "./Loading-CnGgDnDT.js";
import { d as i, f as a, i as ee, o as te, s as ne } from "./Table-CQmTL228.js";
import { a as re, n as ie } from "./session-book-dragbaeW.js";
import { E as ae, a as oe, b as se, d as ce, i as o, l as le, n as ue, o as de, r as fe, s as pe, t as me, u as he, y as ge } from "./people-model-CuD5Y85a.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createTextVNode as p, createVNode as m, defineComponent as h, openBlock as g, ref as _, renderList as v, toDisplayString as y, unref as b, vModelCheckbox as _e, vModelSelect as ve, vModelText as ye, watch as be, withCtx as x, withDirectives as S, withModifiers as xe } from "vue";
//#region src/components/copy-workspace/people-tables.ts
var Se = {
	"copy-leaders": "带单员管理",
	"copy-leader-changes": "资格变更",
	"copy-follow-accounts": "跟单用户",
	"copy-trials": "模拟跟单"
}, Ce = {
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
function we(e, t, n, r = 30) {
	let i = [...Ce[e]];
	return t && i.splice(2, 0, ["ownerType", "归属类型"], [
		"ownerName",
		"归属名称",
		140
	]), i.map(([t, i, a]) => ({
		key: t,
		title: n(t === "roi" && e === "copy-leaders" ? "近" + r + "天收益率" : i),
		width: a ?? 108,
		formatter: (e) => n(e) || "—"
	}));
}
function C(e, t, n, r) {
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
function Te(e, t, n) {
	let r = [{
		key: "keyword",
		label: n("搜索"),
		type: "keyword",
		placeholder: n("编号 / UID / 昵称"),
		width: 215
	}];
	switch (e !== "copy-leaders" && r.push(C("business", "业务", ["合约", "预测"], n)), e) {
		case "copy-leaders":
			r.push(C("qualification", "资格状态", ["正常", "已取消"], n), C("service", "带单状态", ["带单中", "已暂停"], n), C("grade", "业务等级", se, n));
			break;
		case "copy-leader-changes":
			r.push(C("action", "变更类型", [
				"获得资格",
				"取消资格",
				"恢复资格",
				"解除申请限制",
				"调整等级",
				"锁定等级",
				"解除锁定"
			], n), C("method", "处理方式", ["人工", "自动"], n));
			break;
		case "copy-follow-accounts":
			r.push(C("status", "跟单状态", [
				"跟单中",
				"已暂停",
				"已退出"
			], n));
			break;
		case "copy-trials":
			r.push(C("status", "模拟状态", ["模拟中", "已结束"], n), C("product", "业务／玩法", [
				"合约",
				"涨跌预测",
				"自选预测",
				"预测网格"
			], n));
			break;
	}
	return r.push({
		key: "date",
		label: n(e === "copy-leaders" ? "最近带单时间" : e === "copy-leader-changes" ? "变更时间" : "开始时间"),
		type: "date-range"
	}), t && r.push(C("ownerType", "归属类型", ["白标", "商户"], n), C("ownerName", "归属名称", [
		"AlphaEx",
		"Alpha Embed",
		"NovaTrade"
	], n)), r;
}
function Ee(e, t) {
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
var w = {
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
function De(t, n) {
	let r = String(t ?? "");
	return n === "en-US" ? w[r] ?? e(r, n) : r;
}
//#endregion
//#region src/components/copy-workspace/PeoplePreview.vue?vue&type=script&setup=true&lang.ts
var Oe = { class: "people-page" }, ke = {
	key: 0,
	class: "people-buttons"
}, Ae = ["value"], je = {
	key: 1,
	class: "people-context"
}, Me = ["onClick"], Ne = ["onClick"], Pe = ["onClick"], Fe = ["onClick"], Ie = { class: "people-profile" }, Le = {
	class: "people-avatar",
	"aria-hidden": "true"
}, Re = { class: "people-heading" }, ze = {
	key: 0,
	class: "people-buttons"
}, Be = {
	key: 0,
	class: "people-note"
}, Ve = {
	key: 2,
	class: "people-context"
}, He = {
	key: 3,
	role: "status",
	class: "people-note"
}, Ue = ["aria-label"], We = ["aria-pressed", "onClick"], Ge = { class: "people-panel" }, Ke = { class: "people-buttons" }, qe = { key: 0 }, Je = ["value"], Ye = {
	key: 0,
	class: "people-metrics"
}, Xe = {
	key: 1,
	class: "people-buttons"
}, Ze = { class: "people-scroll" }, Qe = ["onClick"], $e = { key: 0 }, et = {
	key: 3,
	class: "people-scroll"
}, tt = ["onClick"], nt = {
	key: 4,
	class: "people-scroll"
}, rt = ["onClick"], it = { key: 5 }, at = {
	key: 0,
	class: "people-scroll"
}, ot = ["onClick"], st = { key: 1 }, ct = ["aria-label"], lt = ["aria-pressed", "onClick"], ut = {
	key: 1,
	class: "people-facts"
}, dt = {
	key: 2,
	class: "people-scroll"
}, ft = {
	key: 3,
	class: "people-scroll"
}, pt = { class: "people-buttons" }, mt = { key: 0 }, ht = { key: 1 }, gt = { key: 2 }, _t = { key: 3 }, vt = ["value"], yt = {
	key: 4,
	class: "people-check"
}, bt = {
	key: 5,
	role: "alert"
}, xt = { class: "people-buttons end" }, T = /*#__PURE__*/ n(/* @__PURE__ */ h({
	__name: "PeoplePreview",
	props: {
		host: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(e, { emit: n }) {
		let h = e, Ce = n, { locale: C } = r(), w = (e) => De(e, C.value), T = c(() => h.page), E = c(() => w(Se[T.value])), St = c(() => h.host === "platform"), D = ce(), Ct = ie(() => h.host), O = _("合约"), k = _(30), wt = [
			7,
			30,
			90,
			180
		], A = _(1), j = _(20), M = _({}), Tt = _({}), N = _("数据统计"), P = _(), F = _(""), I = _(""), L = _(!0), R = _(""), z = _(""), B = c(() => D.leaders.filter((e) => o(h.host, e.ownerId))), V = c(() => D.relations.filter((e) => o(h.host, e.ownerId))), H = c(() => D.trials.filter((e) => o(h.host, e.ownerId))), U = c(() => D.changes.filter((e) => o(h.host, e.ownerId))), W = c(() => {
			if (!(T.value !== "copy-leaders" || !h.reference)) return B.value.find((e) => [e.key, e.account].includes(h.reference)) ?? B.value.find((e) => [
				e.id,
				e.uid,
				e.executionUid
			].includes(h.reference) && e.business === O.value);
		}), G = c(() => T.value === "copy-follow-accounts" ? V.value.find((e) => [
			e.id,
			e.uid,
			e.executionUid,
			e.account
		].includes(h.reference ?? "")) : void 0), K = c(() => T.value === "copy-trials" ? H.value.find((e) => [e.id, e.account].includes(h.reference ?? "")) : void 0), q = _("项目概览"), J = c(() => K.value ? he(K.value) : void 0), Et = c(() => T.value === "copy-leader-changes" ? U.value.find((e) => e.id === h.reference) : void 0), Y = c(() => W.value || G.value), X = c(() => Et.value || K.value), Dt = c(() => V.value.filter((e) => e.leaderKey === W.value?.key)), Ot = c(() => U.value.filter((e) => e.leaderKey === W.value?.key)), kt = c(() => H.value.filter((e) => e.uid === G.value?.uid)), { loadSettings: At } = ae(), jt = c(() => W.value?.business || O.value), Mt = c(() => At("platform/grade/" + jt.value, ge(jt.value))), Nt = c(() => At(h.host + "/grade-rates/" + jt.value, [])), Pt = c(() => W.value?.nickname || G.value?.follower || ""), Ft = c(() => we(T.value, St.value, w, k.value)), It = c(() => Te(T.value, St.value, w)), Lt = c(() => {
			switch (T.value) {
				case "copy-leaders": return B.value.filter((e) => e.business === O.value).map((e) => {
					let t = de(V.value, e), n = pe(e, Mt.value, Nt.value);
					return {
						...e,
						...oe(Ct.value, e, k.value),
						qualification: le(e),
						assessment: e.locked ? "已锁定" : "自动评定",
						shareRate: n.shareRate,
						seat: t.occupied + " / " + n.cap,
						executing: t.executing,
						managed: t.managed
					};
				});
				case "copy-leader-changes": return U.value.filter((e) => !["暂停带单", "开启带单"].includes(e.action));
				case "copy-follow-accounts": return V.value;
				case "copy-trials": return H.value;
				default: return [];
			}
		}), Z = c(() => Lt.value.filter((e) => h.reference && !Y.value && !X.value && ![
			"leaderId",
			"leaderKey",
			"uid",
			"id",
			"account"
		].some((t) => e[t] === h.reference) ? !1 : Ee(e, Tt.value))), Rt = c(() => Z.value.slice((A.value - 1) * j.value, A.value * j.value)), zt = c(() => W.value ? [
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
		]), Bt = {
			带单记录: "copy-lead-orders",
			跟单订单: "copy-follow-orders",
			分润记录: "copy-settlements",
			待补亏损: "copy-exit-losses"
		}, Q = c(() => Bt[N.value]), Vt = c(() => {
			let e = Y.value;
			return !e || !Q.value ? [] : Ct.value[re[Q.value]].filter((t) => W.value ? t.leaderId === e.id && t.business === e.business : t.account === e.account);
		}), Ht = c(() => {
			let e = W.value, t = G.value;
			if (e) {
				let t = pe(e, Mt.value, Nt.value);
				if (N.value === "账户资产") return [
					["带单账户", e.account],
					["主账号 UID", e.uid],
					["执行子账号 UID", e.executionUid],
					["账户权益(U)", e.equity],
					["带单员盈亏(U)", e.pnl]
				];
				if (N.value === "带单配置") {
					let n = de(V.value, e);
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
				if (N.value === "数据统计") {
					let n = oe(Ct.value, e, k.value);
					return [
						["近" + k.value + "天收益率", n.roi],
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
				if (N.value === "账户资产") return [
					["跟单账户", t.account],
					["主账号 UID", t.uid],
					["执行子账号 UID", t.executionUid],
					["初始投入(U)", t.budget],
					["账户权益(U)", t.equity],
					["预留分润(U)", t.reserve]
				];
				if (N.value === "数据统计") return [
					["跟单净收益(U)", t.pnl],
					["初始投入(U)", t.budget],
					["累计手续费(U)", t.fee],
					["预留分润(U)", t.reserve],
					["账户权益(U)", t.equity],
					["开始时间", t.started]
				];
				if (N.value === "跟随记录") return [
					["订阅编号", t.id],
					["跟随带单员", t.nickname],
					["业务", t.business],
					["跟单状态", t.status],
					["开始时间", t.started],
					["退出时间", t.ended || "—"]
				];
			}
			return [];
		}), Ut = c(() => {
			let e = K.value, t = Et.value;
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
		function Wt(e) {
			Tt.value = { ...e }, A.value = 1;
		}
		function $(e, t) {
			Ce("navigate", e, t);
		}
		function Gt(e) {
			$(T.value, String(T.value === "copy-leaders" ? e.key : e.id));
		}
		function Kt(e) {
			O.value = e === "预测" ? "预测" : "合约", A.value = 1, W.value && $("copy-leaders", W.value.id + ":" + O.value);
		}
		function qt(e) {
			F.value = "", L.value = !0, R.value = "", z.value = "", I.value = se.find((e) => e !== W.value?.grade) ?? "", P.value = e;
		}
		function Jt() {
			!P.value || !W.value || (R.value = fe(D, h.host, W.value.key, P.value, F.value, {
				grade: I.value,
				allowReapply: L.value
			}), R.value || (z.value = w("已保存") + " · " + w(P.value), P.value = void 0));
		}
		return be(() => [h.host, h.page], () => {
			M.value = {}, Wt({}), O.value = "合约";
		}), be(() => [
			h.host,
			h.page,
			h.reference
		], () => {
			N.value = "数据统计", q.value = "项目概览", P.value = void 0, z.value = "";
		}), be(() => [Z.value.length, j.value], () => {
			A.value = Math.min(A.value, Math.max(1, Math.ceil(Z.value.length / j.value)));
		}), (n, r) => (g(), d("section", Oe, [
			Y.value ? (g(), d(s, { key: 1 }, [
				f("button", {
					class: "people-link",
					onClick: r[5] ||= (e) => $(T.value)
				}, "← " + y(w("返回")) + y(E.value), 1),
				f("header", Ie, [f("div", Le, y(Pt.value.slice(0, 1)), 1), f("div", null, [f("div", Re, [
					f("h1", null, y(Pt.value), 1),
					m(b(a), { type: W.value ? "primary" : "info" }, {
						default: x(() => [p(y(w(Y.value.business)), 1)]),
						_: 1
					}, 8, ["type"]),
					m(b(a), null, {
						default: x(() => [p(y(w(W.value?.service || G.value?.status)), 1)]),
						_: 1
					})
				]), f("p", null, [p(y(Y.value.id) + " · UID " + y(Y.value.uid), 1), St.value ? (g(), d(s, { key: 0 }, [p(" · " + y(w(Y.value.ownerType)) + " / " + y(Y.value.ownerName), 1)], 64)) : u("", !0)])])]),
				W.value ? (g(), d("div", ze, [
					m(b(te), {
						"model-value": W.value.business,
						options: ["合约", "预测"].map((e) => ({
							value: e,
							label: w(e)
						})),
						"onUpdate:modelValue": Kt
					}, null, 8, ["model-value", "options"]),
					m(b(a), { type: W.value.restrictions.length ? "danger" : "success" }, {
						default: x(() => [p(y(w(b(le)(W.value))), 1)]),
						_: 1
					}, 8, ["type"]),
					m(b(a), null, {
						default: x(() => [p(y(w(W.value.grade)) + " · " + y(w(W.value.locked ? "已锁定" : "自动评定")), 1)]),
						_: 1
					}),
					(g(!0), d(s, null, v(b(ue)(W.value, e.host), (e) => (g(), l(b(i), {
						key: e,
						size: "sm",
						onClick: (t) => qt(e)
					}, {
						default: x(() => [p(y(w(e)), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))
				])) : u("", !0),
				W.value ? (g(), d(s, { key: 1 }, [(g(!0), d(s, null, v(W.value.restrictions, (e) => (g(), d("p", {
					key: e.host,
					class: "people-note"
				}, y(w(b(me)[e.host])) + " · " + y(w("已取消")) + " · " + y(w(e.allowReapply ? "允许重新申请" : "禁止重新申请")) + " · " + y(w(e.reason)), 1))), 128)), !W.value.restrictions.length && W.value.needsConsent ? (g(), d("p", Be, y(w("恢复资格后须由带单员重新开启，跟随者需自行确认恢复。")), 1)) : u("", !0)], 64)) : u("", !0),
				G.value ? (g(), d("div", Ve, [p(y(w("跟随带单员")) + " ", 1), f("button", {
					class: "people-link",
					onClick: r[6] ||= (e) => $("copy-leaders", G.value.leaderKey)
				}, y(G.value.nickname), 1)])) : u("", !0),
				z.value ? (g(), d("p", He, y(z.value), 1)) : u("", !0),
				f("nav", {
					class: "people-tabs",
					"aria-label": w("详情")
				}, [(g(!0), d(s, null, v(zt.value, (e) => (g(), d("button", {
					key: e,
					type: "button",
					"aria-pressed": N.value === e,
					onClick: (t) => N.value = e
				}, y(w(e)), 9, We))), 128))], 8, Ue),
				f("section", Ge, [
					f("div", Ke, [f("h2", null, y(w(N.value)), 1), W.value && N.value === "数据统计" ? (g(), d("label", qe, [p(y(w("统计周期")) + " ", 1), S(f("select", {
						"onUpdate:modelValue": r[7] ||= (e) => k.value = e,
						class: "people-select"
					}, [(g(), d(s, null, v(wt, (e) => f("option", {
						key: e,
						value: e
					}, y(e) + " " + y(w("天")), 9, Je)), 64))], 512), [[
						ve,
						k.value,
						void 0,
						{ number: !0 }
					]])])) : u("", !0)]),
					Ht.value.length ? (g(), d("dl", Ye, [(g(!0), d(s, null, v(Ht.value, ([e, t]) => (g(), d("div", { key: e }, [f("dt", null, y(w(e)), 1), f("dd", null, y(w(t)), 1)]))), 128))])) : u("", !0),
					N.value === "账户资产" ? (g(), d("div", Xe, [m(b(i), {
						size: "sm",
						onClick: r[8] ||= (e) => $(W.value ? "asset-lead-subaccounts" : "asset-follow-subaccounts", Y.value.account)
					}, {
						default: x(() => [p(y(w("查看子账户")), 1)]),
						_: 1
					}), m(b(i), {
						size: "sm",
						onClick: r[9] ||= (e) => $("asset-copy-ledger", Y.value.account)
					}, {
						default: x(() => [p(y(w("资金流水")), 1)]),
						_: 1
					})])) : u("", !0),
					Q.value ? (g(), d(s, { key: 2 }, [f("div", Ze, [f("table", null, [f("thead", null, [f("tr", null, [
						f("th", null, y(w("记录编号")), 1),
						f("th", null, y(w("业务／玩法")), 1),
						f("th", null, y(w("状态")), 1),
						f("th", null, y(w("时间")), 1)
					])]), f("tbody", null, [(g(!0), d(s, null, v(Vt.value, (e) => (g(), d("tr", { key: e.id }, [
						f("td", null, [f("button", {
							class: "people-link",
							onClick: (t) => $(Q.value, e.id)
						}, y(e.id), 9, Qe)]),
						f("td", null, y(w(e.product)), 1),
						f("td", null, y(w(e.status)), 1),
						f("td", null, y(e.time), 1)
					]))), 128))])])]), Vt.value.length ? u("", !0) : (g(), d("p", $e, y(w("暂无记录")), 1))], 64)) : u("", !0),
					N.value === "跟单用户" ? (g(), d("div", et, [f("table", null, [f("thead", null, [f("tr", null, [
						f("th", null, y(w("用户名称")), 1),
						r[18] ||= f("th", null, "UID", -1),
						f("th", null, y(w("跟单状态")), 1),
						f("th", null, y(w("跟单账户")), 1)
					])]), f("tbody", null, [(g(!0), d(s, null, v(Dt.value, (e) => (g(), d("tr", { key: e.id }, [
						f("td", null, [f("button", {
							class: "people-link",
							onClick: (t) => $("copy-follow-accounts", e.id)
						}, y(e.follower), 9, tt)]),
						f("td", null, y(e.uid), 1),
						f("td", null, y(w(e.status)), 1),
						f("td", null, y(e.account), 1)
					]))), 128))])])])) : u("", !0),
					N.value === "申请与变更记录" ? (g(), d("div", nt, [f("table", null, [f("thead", null, [f("tr", null, [
						f("th", null, y(w("变更编号")), 1),
						f("th", null, y(w("变更类型")), 1),
						f("th", null, y(w("变更原因")), 1),
						f("th", null, y(w("变更时间")), 1)
					])]), f("tbody", null, [(g(!0), d(s, null, v(Ot.value, (e) => (g(), d("tr", { key: e.id }, [
						f("td", null, [f("button", {
							class: "people-link",
							onClick: (t) => $("copy-leader-changes", e.id)
						}, y(e.id), 9, rt)]),
						f("td", null, y(w(e.action)), 1),
						f("td", null, y(w(e.reason)), 1),
						f("td", null, y(e.time), 1)
					]))), 128))])])])) : u("", !0),
					N.value === "收藏用户" ? (g(), d("p", it, y(w("暂无收藏用户")), 1)) : u("", !0),
					N.value === "模拟跟单" || N.value === "模拟资金" ? (g(), d(s, { key: 6 }, [f("p", null, y(w("模拟资金独立核算，不占用真实名额。")), 1), kt.value.length ? (g(), d("div", at, [f("table", null, [f("thead", null, [f("tr", null, [
						f("th", null, y(w("模拟编号")), 1),
						f("th", null, y(w("模拟账户")), 1),
						f("th", null, y(w("模拟权益(U)")), 1),
						f("th", null, y(w("模拟盈亏(U)")), 1)
					])]), f("tbody", null, [(g(!0), d(s, null, v(kt.value, (e) => (g(), d("tr", { key: e.id }, [
						f("td", null, [f("button", {
							class: "people-link",
							onClick: (t) => $("copy-trials", e.id)
						}, y(e.id), 9, ot)]),
						f("td", null, y(e.account), 1),
						f("td", null, y(e.equity), 1),
						f("td", null, y(e.pnl), 1)
					]))), 128))])])])) : (g(), d("p", st, y(w("暂无记录")), 1))], 64)) : u("", !0)
				])
			], 64)) : (g(), d(s, { key: 0 }, [
				f("header", null, [f("h1", null, y(E.value), 1), m(b(a), { type: "info" }, {
					default: x(() => [p(y(w("示例预览")), 1)]),
					_: 1
				})]),
				T.value === "copy-leaders" ? (g(), d("div", ke, [m(b(te), {
					options: ["合约", "预测"].map((e) => ({
						label: w(e),
						value: e
					})),
					"model-value": O.value,
					"aria-label": w("业务"),
					"onUpdate:modelValue": Kt
				}, null, 8, [
					"options",
					"model-value",
					"aria-label"
				]), f("label", null, [p(y(w("统计周期")) + " ", 1), S(f("select", {
					"onUpdate:modelValue": r[0] ||= (e) => k.value = e,
					class: "people-select"
				}, [(g(), d(s, null, v(wt, (e) => f("option", {
					key: e,
					value: e
				}, y(e) + " " + y(w("天")), 9, Ae)), 64))], 512), [[
					ve,
					k.value,
					void 0,
					{ number: !0 }
				]])])])) : u("", !0),
				e.reference && !X.value ? (g(), d("div", je, [f("span", null, y(w("关联编号")) + " · " + y(e.reference), 1), f("button", {
					class: "people-link",
					onClick: r[1] ||= (e) => $(T.value)
				}, y(w("查看全部")), 1)])) : u("", !0),
				(g(), l(b(t), {
					key: T.value,
					"aria-label": E.value,
					columns: Ft.value,
					data: Rt.value,
					total: Z.value.length,
					"current-page": A.value,
					"onUpdate:currentPage": r[2] ||= (e) => A.value = e,
					"page-size": j.value,
					"onUpdate:pageSize": r[3] ||= (e) => j.value = e,
					filters: M.value,
					"onUpdate:filters": r[4] ||= (e) => M.value = e,
					"query-fields": It.value,
					"inline-query-field-keys": It.value.slice(0, 3).map((e) => e.key),
					refreshable: !1,
					"auto-refreshable": !1,
					"max-height": "64vh",
					onQuery: Wt,
					onReset: Wt
				}, {
					"cell-id": x(({ row: e }) => [f("button", {
						class: "people-link",
						onClick: (t) => Gt(e)
					}, y(e.id), 9, Me)]),
					"cell-nickname": x(({ row: e }) => [T.value === "copy-leaders" ? (g(), d("button", {
						key: 0,
						class: "people-link",
						onClick: (t) => Gt(e)
					}, y(e.nickname), 9, Ne)) : (g(), d("button", {
						key: 1,
						class: "people-link",
						onClick: (t) => $("copy-leaders", String(e.leaderKey))
					}, y(e.nickname), 9, Pe))]),
					"cell-follower": x(({ row: e }) => [f("button", {
						class: "people-link",
						onClick: (t) => Gt(e)
					}, y(e.follower), 9, Fe)]),
					"cell-service": x(({ row: e }) => [m(b(a), { type: e.service === "带单中" ? "success" : "warning" }, {
						default: x(() => [p(y(w(e.service)), 1)]),
						_: 2
					}, 1032, ["type"])]),
					"cell-status": x(({ row: e }) => [m(b(a), { type: ["模拟中", "跟单中"].includes(String(e.status)) ? "success" : "default" }, {
						default: x(() => [p(y(w(e.status)), 1)]),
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
			m(b(ee), {
				"model-value": !!X.value,
				title: w(K.value ? "模拟跟单详情" : "资格变更详情"),
				size: "min(590px,96vw)",
				"onUpdate:modelValue": r[12] ||= (e) => {
					e || $(T.value);
				}
			}, {
				default: x(() => [X.value ? (g(), d(s, { key: 0 }, [
					f("h2", null, y(X.value.id), 1),
					K.value ? (g(), d("nav", {
						key: 0,
						class: "people-tabs",
						"aria-label": w("模拟跟单详情")
					}, [(g(), d(s, null, v([
						"项目概览",
						"模拟订单",
						"模拟流水"
					], (e) => f("button", {
						key: e,
						"aria-pressed": e === q.value,
						onClick: (t) => q.value = e
					}, y(w(e)), 9, lt)), 64))], 8, ct)) : u("", !0),
					!K.value || q.value === "项目概览" ? (g(), d("dl", ut, [(g(!0), d(s, null, v(Ut.value, ([e, t]) => (g(), d(s, { key: e }, [f("dt", null, y(w(e)), 1), f("dd", null, y(w(t)), 1)], 64))), 128))])) : u("", !0),
					J.value && q.value === "模拟订单" ? (g(), d("div", dt, [f("table", null, [f("thead", null, [f("tr", null, [
						f("th", null, y(w("模拟订单")), 1),
						f("th", null, y(w("状态")), 1),
						f("th", null, y(w("模拟盈亏(U)")), 1),
						f("th", null, y(w("原因")), 1),
						f("th", null, y(w("时间")), 1)
					])]), f("tbody", null, [(g(!0), d(s, null, v(J.value.orders, (e) => (g(), d("tr", { key: e.id }, [
						f("td", null, y(e.id), 1),
						f("td", null, y(w(e.status)), 1),
						f("td", null, y(e.pnl), 1),
						f("td", null, y(w(e.reason)), 1),
						f("td", null, y(e.time), 1)
					]))), 128))])])])) : u("", !0),
					J.value && q.value === "模拟流水" ? (g(), d("div", ft, [f("table", null, [f("thead", null, [f("tr", null, [
						f("th", null, y(w("模拟流水")), 1),
						f("th", null, y(w("类型")), 1),
						f("th", null, y(w("变动金额(U)")), 1),
						f("th", null, y(w("变动前余额(U)")), 1),
						f("th", null, y(w("变动后余额(U)")), 1),
						f("th", null, y(w("模拟订单")), 1)
					])]), f("tbody", null, [(g(!0), d(s, null, v(J.value.flows, (e) => (g(), d("tr", { key: e.id }, [
						f("td", null, y(e.id), 1),
						f("td", null, y(w(e.entry)), 1),
						f("td", null, y(e.amount), 1),
						f("td", null, y(e.before), 1),
						f("td", null, y(e.after), 1),
						f("td", null, y(e.order), 1)
					]))), 128))])])])) : u("", !0),
					f("div", pt, [m(b(i), {
						size: "sm",
						onClick: r[10] ||= (e) => $("copy-leaders", X.value.leaderKey)
					}, {
						default: x(() => [p(y(w("查看带单员")), 1)]),
						_: 1
					}), K.value ? (g(), l(b(i), {
						key: 0,
						size: "sm",
						onClick: r[11] ||= (e) => $("copy-follow-accounts", K.value.uid)
					}, {
						default: x(() => [p(y(w("查看跟单用户")), 1)]),
						_: 1
					})) : u("", !0)])
				], 64)) : u("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			m(b(ne), {
				"model-value": !!P.value,
				title: w(P.value),
				subtitle: W.value ? W.value.nickname + " · " + w(W.value.business) : "",
				"onUpdate:modelValue": r[17] ||= (e) => {
					e || (P.value = void 0);
				}
			}, {
				footer: x(() => [f("div", xt, [m(b(i), { onClick: r[16] ||= (e) => P.value = void 0 }, {
					default: x(() => [p(y(w("取消")), 1)]),
					_: 1
				}), m(b(i), {
					variant: P.value === "取消资格" ? "danger" : "primary",
					onClick: Jt
				}, {
					default: x(() => [p(y(w("确认")), 1)]),
					_: 1
				}, 8, ["variant"])])]),
				default: x(() => [P.value && W.value ? (g(), d("form", {
					key: 0,
					class: "people-form",
					onSubmit: xe(Jt, ["prevent"])
				}, [
					P.value === "取消资格" ? (g(), d("p", mt, y(w("取消后停止新增带单，已有订单继续处理。")), 1)) : u("", !0),
					P.value === "恢复资格" ? (g(), d("p", ht, y(w("此操作解除本端取消记录，其他有效限制继续生效。")), 1)) : u("", !0),
					P.value === "解除申请限制" ? (g(), d("p", gt, y(w("解除后可重新提交申请，带单资格仍为已取消。")), 1)) : u("", !0),
					P.value === "调整等级" ? (g(), d("label", _t, [p(y(w("目标等级")), 1), S(f("select", { "onUpdate:modelValue": r[13] ||= (e) => I.value = e }, [(g(!0), d(s, null, v(b(se).filter((e) => e !== W.value?.grade), (e) => (g(), d("option", {
						key: e,
						value: e
					}, y(w(e)), 9, vt))), 128))], 512), [[ve, I.value]])])) : u("", !0),
					P.value === "取消资格" ? (g(), d("label", yt, [S(f("input", {
						"onUpdate:modelValue": r[14] ||= (e) => L.value = e,
						type: "checkbox"
					}, null, 512), [[_e, L.value]]), p(y(w("允许重新申请")), 1)])) : u("", !0),
					f("label", null, [p(y(w("操作原因")), 1), S(f("textarea", {
						"onUpdate:modelValue": r[15] ||= (e) => F.value = e,
						rows: "3",
						maxlength: "300"
					}, null, 512), [[ye, F.value]])]),
					R.value ? (g(), d("p", bt, y(w(R.value)), 1)) : u("", !0)
				], 32)) : u("", !0)]),
				_: 1
			}, 8, [
				"model-value",
				"title",
				"subtitle"
			])
		]));
	}
}), [["__scopeId", "data-v-be166047"]]);
//#endregion
export { T as default };

//# sourceMappingURL=PeoplePreview-o8v4SpJ4.js.map