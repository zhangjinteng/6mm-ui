import { i as e, u as t } from "./Loading-DsPriS-4.js";
import { Fragment as n, computed as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createTextVNode as s, createVNode as c, defineComponent as l, openBlock as u, ref as d, renderList as ee, toDisplayString as f, unref as p, vModelText as m, watch as h, withCtx as g, withDirectives as _ } from "vue";
import { MmButton as v, MmDrawer as y, MmIcon as te, MmProTable as ne, MmTable as b, MmTag as re } from "@work-gpt/6mm-ui";
//#region \0rolldown/runtime.js
var x = Object.defineProperty, S = (e, t) => {
	let n = {};
	for (var r in e) x(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || x(n, Symbol.toStringTag, { value: "Module" }), n;
}, C = {
	"copy-leaders": "带单员管理",
	"copy-leader-changes": "资格变更",
	"copy-follow-accounts": "跟单用户",
	"copy-trials": "模拟跟单"
}, w = {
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
		["service", "带单状态"],
		["subscribed", "订阅人数"],
		["executing", "执行人数"],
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
		[
			"drawdown",
			"近30天最大回撤",
			140
		],
		["winsLosses", "盈利／亏损"],
		[
			"seat",
			"跟随人数／上限",
			140
		],
		[
			"managed",
			"管理资金规模(U)",
			150
		],
		[
			"equity",
			"总资产(U)",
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
			"记录编号",
			138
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
		[
			"reason",
			"变更原因",
			180
		],
		["operator", "操作人"],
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
			120
		],
		["follower", "用户名称"],
		["status", "跟单情况"],
		["subscriptions", "当前／累计"],
		["roi", "收益率"],
		[
			"net",
			"跟单净盈亏(U)",
			140
		],
		[
			"equityChange",
			"权益变化(U)",
			136
		],
		[
			"invested",
			"期间投入(U)",
			136
		],
		[
			"paid",
			"期间已支付分润(U)",
			166
		],
		[
			"remaining",
			"剩余待补(U)",
			140
		],
		[
			"first",
			"首次跟单时间",
			168
		],
		[
			"last",
			"最近跟单时间",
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
		["nickname", "带单员"],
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
		["status", "状态"],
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
function T(e, t, n, r = 30) {
	let i = w[e].filter(([e]) => !t || e !== "follower");
	return t && (i.splice(e === "copy-follow-accounts" ? 1 : 2, 0, ["ownerType", "归属类型"], [
		"ownerName",
		"归属名称",
		140
	]), i.push([
		"actions",
		"操作",
		68
	])), i.map(([e, t, i]) => ({
		key: e,
		title: n(t.replace("30天", r + "天")),
		width: i ?? 108,
		sortable: e !== "actions",
		fixed: e === "actions" ? "right" : void 0,
		formatter: (e) => n(e) || "—"
	}));
}
function E(e, t, n, r, i = !1) {
	let a = [{
		value: "",
		label: r("全部")
	}, ...n.map((e) => ({
		value: e,
		label: r(e)
	}))];
	return i ? {
		key: e,
		label: r(t),
		type: "segmented",
		defaultValue: "",
		options: a,
		width: 144
	} : {
		key: e,
		label: r(t),
		type: "select",
		placeholder: r("全部") + r(t),
		clearable: !0,
		options: a.slice(1),
		width: 134
	};
}
function D(e, t) {
	return [E("ownerType", "归属类型", ["商户", "白标"], t, !0), {
		key: "ownerName",
		type: "select",
		label: t("归属名称"),
		placeholder: t("搜索或选择归属名称"),
		width: 156,
		filterable: !0,
		options: e.map((e) => ({
			value: e,
			label: e
		}))
	}];
}
function O(e, t, n, r) {
	let i = (e) => [...new Set(r.map((t) => String(t[e] ?? "")).filter(Boolean))], a = {
		key: "uid",
		type: "keyword",
		label: "UID",
		placeholder: "UID",
		width: 106
	}, o = t ? D(i("ownerName"), n) : [], s = E("scope", "业务", ["合约", "预测"], n, !0), c = {
		key: "period",
		type: "select",
		label: n("统计周期"),
		defaultValue: 30,
		clearable: !1,
		width: 82,
		options: [
			7,
			30,
			90,
			180
		].map((e) => ({
			value: e,
			label: e + " " + n("天")
		}))
	}, l = (e) => ({
		key: "keyword",
		type: "keyword",
		label: n(e),
		placeholder: n(e),
		width: 202
	});
	switch (e) {
		case "copy-leaders": return [
			{
				...s,
				type: "segmented",
				defaultValue: "合约",
				width: 101,
				options: ["合约", "预测"].map((e) => ({
					value: e,
					label: n(e)
				}))
			},
			c,
			E("grade", "业务等级", i("grade"), n),
			a,
			...o,
			l("带单员ID / UID / 带单昵称"),
			E("service", "带单状态", ["带单中", "已暂停"], n),
			{
				key: "date",
				label: n("最近带单时间"),
				type: "date-range"
			}
		];
		case "copy-leader-changes": return [
			s,
			l("记录编号 / UID / 带单员"),
			a,
			...o,
			E("action", "变更类型", i("action"), n),
			E("method", "处理方式", ["自动", "人工"], n, t),
			E("operator", "操作人", i("operator"), n),
			{
				key: "date",
				label: n("变更时间"),
				type: "date-range"
			}
		];
		case "copy-follow-accounts": return [
			s,
			c,
			a,
			...o,
			E("status", "用户跟单情况", [
				"跟单中",
				"待恢复",
				"退出处理中",
				"已全部结束"
			], n)
		];
		case "copy-trials": return [
			s,
			E("range", "记录范围", ["进行中", "历史"], n, t),
			l("模拟编号 / 带单员"),
			a,
			...o,
			E("status", "状态", [
				"模拟中",
				"已暂停",
				"结束中",
				"已结束"
			], n, t)
		];
	}
}
function k(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.ownerId + ":" + n.uid, r = t.get(e);
		r ? r.push(n) : t.set(e, [n]);
	}
	return Array.from(t.values(), (e) => {
		let t = e[0], n = e.filter((e) => ![
			"已退出",
			"已取消",
			"已结束"
		].includes(e.status)), r = n.map((e) => e.status), i = r.includes("跟单中") ? "跟单中" : r.some((e) => ["已暂停", "待恢复"].includes(e)) ? "待恢复" : n.length ? "退出处理中" : "已全部结束", a = (e) => new Set(e.map((e) => e.leaderId)).size, o = e.map((e) => e.started).filter(Boolean).sort();
		return {
			...t,
			status: i,
			active: a(n),
			cumulative: a(e),
			first: o[0],
			last: o.at(-1),
			records: e
		};
	});
}
function A(e, t) {
	return Object.entries(t).every(([t, n]) => {
		if (!n) return !0;
		if (t === "scope") return e.business === n;
		if (t === "range") return (e.status === "已结束" ? "历史" : "进行中") === n;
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
function j(e, t, n, r) {
	if (!t || !n) return e;
	let i = new Intl.Collator(r, {
		numeric: !0,
		sensitivity: "base"
	}), a = (e) => /^-?[\d,]+(?:\.\d+)?%?$/.test(e) ? Number(e.replace(/[,%]/g, "")) : NaN;
	return [...e].sort((e, r) => {
		let o = String(e[t] ?? ""), s = String(r[t] ?? "");
		if (!o || !s) return Number(!o) - Number(!s);
		let c = a(o) - a(s);
		return (n === "asc" ? 1 : -1) * (Number.isFinite(c) ? c : i.compare(o, s));
	});
}
//#endregion
//#region src/components/copy-applications/preview.ts
function ie(e, t) {
	let n = String(t.keyword || "").trim().toLowerCase(), r = Array.isArray(t.date) ? t.date : [], i = String(t.uid || "").trim();
	return e.filter((e) => (!n || [
		e.id,
		e.uid,
		e.nickname
	].some((e) => e.toLowerCase().includes(n))) && (!i || e.uid === i) && (!t.business || e.business === t.business) && (!t.status || e.status === t.status) && (!t.method || e.method === t.method) && (!t.check || M(e) === t.check || e.check === t.check) && (!r[0] || e.submitted.slice(0, 10) >= r[0]) && (!r[1] || e.submitted.slice(0, 10) <= r[1]) && (!t.ownerType || e.ownerType === t.ownerType) && (!t.ownerName || e.ownerName === t.ownerName));
}
function M(e) {
	return e.historical ? "历史未留存" : e.check === "通过" ? "全部符合" : e.check === "未通过" ? "不符合" : e.check;
}
//#endregion
//#region src/components/copy-applications/labels.ts
var N = {
	全部: "All",
	全部符合: "All checks passed",
	不符合: "Failed checks",
	检查结果: "Check result",
	提交时间: "Submitted at",
	基本信息: "Basic information",
	历史审核: "Review history",
	申请状态: "Application status",
	来源: "Source",
	用户UID: "User UID",
	申请业务: "Product applied for",
	申请检查: "Application checks",
	检查项: "Check",
	条件: "Condition",
	方式: "Method",
	时间: "Time",
	说明: "Description",
	管理操作: "Management actions",
	暂无记录: "No records",
	审核申请: "Review application",
	查看详情: "View details",
	搜索或选择归属名称: "Search or select an owner",
	审核说明: "Review guidance",
	审核意见: "Review comments",
	"驳回原因向申请人展示，内部备注仅供管理人员查看。": "The applicant can see the rejection reason. Only administrators can see internal notes.",
	"按本申请留存门槛复核；通过开通对应业务资格及持续配置，不划转资金。": "Check the criteria saved with this application. Approval enables the product qualification and its settings without transferring funds.",
	申请审核: "Application review",
	申请编号: "Application ID",
	带单昵称: "Leader nickname",
	归属类型: "Owner type",
	归属名称: "Owner name",
	申请次数: "Attempt",
	申请产品: "Product",
	自动检查结果: "Automatic check",
	审核方式: "Review method",
	审核状态: "Status",
	申请时间: "Submitted",
	处理时间: "Reviewed",
	处理人: "Reviewer",
	操作: "Action",
	带单申请: "Lead applications",
	搜索: "Search",
	"申请编号 / UID / 带单昵称": "Application ID / UID / nickname",
	业务: "Product",
	白标: "White label",
	商户: "Merchant",
	预测: "Prediction",
	合约: "Futures",
	自动: "Automatic",
	人工: "Manual",
	已通过: "Approved",
	待人工审核: "Pending review",
	检查中: "Checking",
	未通过: "Declined",
	通过: "Passed",
	待核查: "Pending check",
	审核: "Review",
	申请审核详情: "Application details",
	申请信息: "Application",
	申请时自动检查: "Checks at submission",
	历史未留存: "Historical checks unavailable",
	"检查中，等待交易记录。": "Waiting for trading history.",
	检查项目: "Check",
	审核要求: "Requirement",
	实际情况: "Actual",
	结果: "Result",
	注册天数: "Account age",
	已结束交易: "Completed trades",
	天: "days",
	笔: "trades",
	处理轨迹: "Review history",
	提交申请: "Submitted",
	"驳回原因（用户可见）": "Reason shown to applicant",
	内部备注: "Internal note",
	驳回申请: "Decline",
	通过申请: "Approve",
	驳回交易员申请: "Decline application",
	通过交易员申请: "Approve application",
	内部审核备注: "Internal review note",
	"内部备注（选填）": "Internal note (optional)",
	请填写具体审核意见: "Enter review comments",
	请填写审核意见并核对申请状态: "Enter review comments and check the application status.",
	审核依据: "Review basis",
	规则版本: "Rule version",
	当前复核: "Current checks",
	申请类型: "Application type",
	重新申请: "Reapplication",
	首次入驻: "First application",
	账户状态: "Account status",
	正常: "Active",
	已停用: "Disabled",
	业务授权: "Product authorization",
	已授权: "Authorized",
	取消: "Cancel",
	确认驳回: "Confirm decline",
	确认通过: "Confirm approval",
	未授权: "Unauthorized",
	保存失败: "Save failed",
	系统: "System",
	审核员: "Reviewer"
};
function P(e, t) {
	let n = String(e ?? "");
	return t === "en-US" ? N[n] ?? n : n;
}
//#endregion
//#region src/components/copy-applications/ApplicationsPreview.vue?vue&type=script&setup=true&lang.ts
var ae = { class: "copy-applications" }, oe = ["onClick"], se = { key: 1 }, ce = [
	"onClick",
	"aria-label",
	"title"
], le = {
	key: 0,
	class: "copy-details"
}, ue = { class: "copy-subtitle" }, de = { key: 0 }, fe = { key: 1 }, F = { class: "copy-actions" }, I = {
	key: 0,
	class: "copy-form"
}, L = { class: "copy-subtitle" }, R = { key: 0 }, z = ["placeholder"], B = {
	key: 1,
	role: "alert"
}, pe = { class: "copy-actions" }, V = /*@__PURE__*/ l({
	__name: "ApplicationsPreview",
	props: {
		host: {},
		data: {}
	},
	setup(e) {
		let { locale: l } = t(), x = (e) => P(e, l.value), S = e, C = r(() => S.data?.host === S.host ? S.data : void 0), w = r(() => S.host === "platform"), T = r(() => C.value?.applications ?? []), O = d(1), k = d(20), A = d({}), N = d({}), V = d(), H = d(), U = d(""), W = d(""), G = d(""), K = r(() => ie(T.value, A.value)), q = d({
			key: "",
			order: null
		}), me = r(() => j(K.value, q.value.key, q.value.order, l.value).slice((O.value - 1) * k.value, O.value * k.value));
		h(() => [S.host, C.value?.scopeKey], () => {
			V.value = void 0, H.value = void 0, N.value = {}, J({});
		}), h(() => [K.value.length, k.value], () => {
			O.value = Math.min(O.value, Math.max(1, Math.ceil(K.value.length / k.value)));
		});
		function J(e) {
			A.value = { ...e }, O.value = 1;
		}
		let Y = (e, t, n) => ({
			key: e,
			title: x(t),
			width: n,
			sortable: e !== "action",
			formatter: (e) => x(e)
		}), he = r(() => [
			Y("id", "申请编号", 132),
			Y("uid", "UID", 108),
			...w.value ? [Y("ownerType", "归属类型", 96), Y("ownerName", "归属名称", 138)] : [],
			Y("nickname", "带单昵称", 104),
			Y("attempt", "申请次数", 86),
			Y("business", "申请产品", 92),
			Y("check", "自动检查结果", 122),
			Y("method", "审核方式", 88),
			Y("status", "审核状态", 116),
			Y("submitted", "申请时间", 156),
			Y("processed", "处理时间", 156),
			Y("operator", "处理人", 96),
			{
				...Y("action", "操作", 82),
				fixed: "right",
				hideable: !1
			}
		]), ge = r(() => [
			E("business", "业务", ["合约", "预测"], x, !0),
			{
				key: "uid",
				label: "UID",
				type: "keyword",
				placeholder: "UID",
				width: 102
			},
			...w.value ? D([...new Set(T.value.map((e) => e.ownerName))], x) : [],
			{
				key: "keyword",
				label: x("申请编号 / UID / 带单昵称"),
				type: "keyword",
				placeholder: x("申请编号 / UID / 带单昵称"),
				width: 194
			},
			E("method", "审核方式", ["人工", "自动"], x, w.value),
			E("check", "检查结果", [.../* @__PURE__ */ new Set([
				"全部符合",
				"不符合",
				...T.value.map(M)
			])], x),
			E("status", "审核状态", [.../* @__PURE__ */ new Set([
				"待人工审核",
				"已通过",
				"未通过",
				...T.value.map((e) => e.status)
			])], x, w.value),
			{
				key: "date",
				label: x("提交时间"),
				type: "date-range"
			}
		]);
		function _e(e) {
			(e.business !== N.value.business || e.ownerType !== N.value.ownerType) && J({
				...A.value,
				business: e.business,
				ownerType: e.ownerType
			}), N.value = e;
		}
		let ve = r(() => {
			let e = V.value;
			return e ? [
				["用户UID", e.uid],
				["申请业务", e.business],
				["申请次数", e.attempt],
				["申请状态", e.status],
				...w.value ? [["来源", e.ownerName]] : [],
				["带单昵称", e.nickname],
				["申请时间", e.submitted]
			] : [];
		}), ye = r(() => [
			["item", "检查项"],
			["requirement", "条件"],
			["actual", "实际情况"],
			["result", "结果"]
		].map(([e, t]) => ({
			key: e,
			title: x(t)
		}))), X = r(() => [
			["time", "时间"],
			["status", "结果"],
			["method", "方式"],
			["note", "说明"]
		].map(([e, t]) => ({
			key: e,
			title: x(t),
			formatter: x
		}))), Z = r(() => {
			let e = V.value;
			return e ? e.history ?? (e.processed ? [{
				time: e.processed,
				status: e.status,
				method: e.method,
				note: e.reason || e.note || "—"
			}] : []) : [];
		}), be = r(() => (V.value?.checks ?? []).map((e) => ({
			...e,
			item: x(e.item),
			result: x(e.result)
		})));
		function Q(e) {
			U.value = "", W.value = "", G.value = "", H.value = e;
		}
		let $ = d(!1);
		async function xe() {
			let e = V.value, t = H.value, n = C.value?.decideApplication;
			if (!(!e || !t || !n || $.value)) {
				if (!U.value.trim()) {
					G.value = "请填写审核意见并核对申请状态";
					return;
				}
				$.value = !0;
				try {
					let r = await n(e, t, U.value.trim(), W.value.trim());
					if (e !== V.value || t !== H.value) return;
					r ? H.value = void 0 : G.value = "请填写审核意见并核对申请状态";
				} catch {
					V.value === e && (G.value = "保存失败");
				} finally {
					$.value = !1;
				}
			}
		}
		return (e, t) => (u(), a("section", ae, [
			c(p(ne), {
				"keep-empty-header": "",
				class: "copy-full-list",
				"fill-height": "",
				sort: q.value,
				"onUpdate:sort": t[0] ||= (e) => q.value = e,
				"aria-label": x("带单申请"),
				columns: he.value,
				data: me.value,
				total: K.value.length,
				"current-page": O.value,
				"onUpdate:currentPage": t[1] ||= (e) => O.value = e,
				"page-size": k.value,
				"onUpdate:pageSize": t[2] ||= (e) => k.value = e,
				filters: N.value,
				"onUpdate:filters": _e,
				"query-fields": ge.value,
				"inline-query-field-keys": w.value ? [
					"business",
					"uid",
					"ownerType",
					"ownerName",
					"keyword"
				] : [
					"business",
					"uid",
					"keyword",
					"method",
					"check"
				],
				"auto-refreshable": !1,
				"columns-configurable": !1,
				onRefresh: t[3] ||= (e) => C.value?.refreshPage?.("copy-applications"),
				onQuery: J,
				onReset: J
			}, {
				"cell-uid": g(({ row: e }) => [C.value?.openUserProfile ? (u(), a("button", {
					key: 0,
					class: "copy-link",
					onClick: (t) => C.value.openUserProfile(String(e.uid))
				}, f(e.uid), 9, oe)) : (u(), a("span", se, f(e.uid), 1))]),
				"cell-check": g(({ row: e }) => [s(f(x(p(M)(e))), 1)]),
				"cell-status": g(({ row: e }) => [c(p(re), { type: e.status === "已通过" ? "success" : e.status === "未通过" ? "danger" : "warning" }, {
					default: g(() => [s(f(x(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-processed": g(({ row: e }) => [s(f(e.processed || "—"), 1)]),
				"cell-operator": g(({ row: e }) => [s(f(x(e.operator) || "—"), 1)]),
				"cell-action": g(({ row: e }) => [o("button", {
					class: "copy-link",
					onClick: (t) => V.value = e,
					"aria-label": x(C.value?.decideApplication && e.status === "待人工审核" ? "审核" : "查看详情"),
					title: x(C.value?.decideApplication && e.status === "待人工审核" ? "审核申请" : "查看详情")
				}, [c(p(te), {
					name: "panel-right-open",
					size: 15
				})], 8, ce)]),
				_: 1
			}, 8, [
				"sort",
				"aria-label",
				"columns",
				"data",
				"total",
				"current-page",
				"page-size",
				"filters",
				"query-fields",
				"inline-query-field-keys"
			]),
			c(p(y), {
				"model-value": !!V.value && !H.value,
				title: x("申请审核详情"),
				size: "min(620px, 96vw)",
				"onUpdate:modelValue": t[6] ||= (e) => {
					e || (V.value = void 0);
				}
			}, {
				default: g(() => [V.value ? (u(), a("article", le, [
					o("p", ue, f(V.value.id), 1),
					o("h3", null, f(x("基本信息")), 1),
					o("dl", null, [(u(!0), a(n, null, ee(ve.value, ([e, t]) => (u(), a("div", { key: e }, [o("dt", null, f(x(e)), 1), o("dd", null, f(x(t) || "—"), 1)]))), 128))]),
					o("h3", null, f(x("申请检查")), 1),
					c(p(b), {
						columns: ye.value,
						data: be.value,
						"row-key": "item",
						"empty-text": x(V.value.historical ? "历史未留存" : V.value.check === "待核查" ? "检查中，等待交易记录。" : "暂无记录")
					}, null, 8, [
						"columns",
						"data",
						"empty-text"
					]),
					o("h3", null, f(x("历史审核")) + f(p(l) === "en-US" ? " (" + Z.value.length + ")" : "（共" + Z.value.length + "次）"), 1),
					c(p(b), {
						columns: X.value,
						data: Z.value,
						"row-key": "time",
						"empty-text": x("暂无记录")
					}, null, 8, [
						"columns",
						"data",
						"empty-text"
					]),
					V.value.reason ? (u(), a("p", de, f(x("驳回原因（用户可见）")) + " · " + f(x(V.value.reason)), 1)) : i("", !0),
					V.value.note ? (u(), a("p", fe, f(x("内部备注")) + " · " + f(V.value.note), 1)) : i("", !0),
					C.value?.decideApplication && V.value.status === "待人工审核" ? (u(), a(n, { key: 2 }, [o("h3", null, f(x("管理操作")), 1), o("div", F, [c(p(v), { onClick: t[4] ||= (e) => Q("未通过") }, {
						default: g(() => [s(f(x("驳回申请")), 1)]),
						_: 1
					}), c(p(v), {
						variant: "primary",
						disabled: !V.value.accountActive || V.value.authorized === !1 || !["通过", "全部符合"].includes(V.value.check),
						onClick: t[5] ||= (e) => Q("已通过")
					}, {
						default: g(() => [s(f(x("通过申请")), 1)]),
						_: 1
					}, 8, ["disabled"])])], 64)) : i("", !0)
				])) : i("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			c(p(y), {
				"model-value": !!H.value,
				size: "min(680px,96vw)",
				title: x(H.value === "未通过" ? "驳回交易员申请" : "通过交易员申请"),
				"onUpdate:modelValue": t[10] ||= (e) => {
					e || (H.value = void 0);
				}
			}, {
				footer: g(() => [o("div", pe, [c(p(v), { onClick: t[9] ||= (e) => H.value = void 0 }, {
					default: g(() => [s(f(x("取消")), 1)]),
					_: 1
				}), c(p(v), {
					variant: H.value === "未通过" ? "danger" : "primary",
					disabled: $.value,
					onClick: xe
				}, {
					default: g(() => [s(f(x(H.value === "未通过" ? "确认驳回" : "确认通过")), 1)]),
					_: 1
				}, 8, ["variant", "disabled"])])]),
				default: g(() => [V.value ? (u(), a("div", I, [
					o("p", L, f(V.value.id) + " · " + f(V.value.nickname) + " · " + f(x(V.value.business)), 1),
					o("h3", null, f(x("审核说明")), 1),
					o("p", null, f(x(H.value === "未通过" ? "驳回原因向申请人展示，内部备注仅供管理人员查看。" : "按本申请留存门槛复核；通过开通对应业务资格及持续配置，不划转资金。")), 1),
					H.value === "未通过" ? (u(), a("label", R, [s(f(x("内部备注（选填）")), 1), _(o("textarea", {
						"onUpdate:modelValue": t[7] ||= (e) => W.value = e,
						rows: "2",
						maxlength: "300"
					}, null, 512), [[m, W.value]])])) : i("", !0),
					o("h3", null, f(x("审核意见")), 1),
					o("label", null, [s(f(x(H.value === "未通过" ? "驳回原因（用户可见）" : "内部审核备注")) + " * ", 1), _(o("textarea", {
						"onUpdate:modelValue": t[8] ||= (e) => U.value = e,
						required: "",
						rows: "3",
						maxlength: "300",
						placeholder: x("请填写具体审核意见")
					}, null, 8, z), [[m, U.value]])]),
					G.value ? (u(), a("p", B, f(x(G.value)), 1)) : i("", !0)
				])) : i("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
}), H = /* @__PURE__ */ S({ default: () => U }), U = /*#__PURE__*/ e(V, [["__scopeId", "data-v-53a170af"]]);
//#endregion
export { k as a, O as c, E as i, C as l, H as n, A as o, P as r, T as s, U as t, j as u };

//# sourceMappingURL=ApplicationsPreview--lcyPP48.js.map