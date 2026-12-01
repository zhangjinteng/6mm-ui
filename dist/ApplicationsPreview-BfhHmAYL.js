import { i as e, u as t } from "./Loading-DsPriS-4.js";
import { Fragment as n, computed as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createTextVNode as s, createVNode as c, defineComponent as l, openBlock as u, ref as d, renderList as ee, toDisplayString as f, unref as p, vModelText as te, watch as m, withCtx as h, withDirectives as g } from "vue";
import { MmButton as _, MmDrawer as v, MmIcon as ne, MmProTable as re, MmTable as ie, MmTag as ae } from "@work-gpt/6mm-ui";
//#region \0rolldown/runtime.js
var y = Object.defineProperty, b = (e, t) => {
	let n = {};
	for (var r in e) y(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || y(n, Symbol.toStringTag, { value: "Module" }), n;
}, x = {
	"copy-leaders": "带单员管理",
	"copy-leader-changes": "资格变更",
	"copy-follow-accounts": "跟单用户",
	"copy-trials": "模拟跟单"
}, S = {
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
function C(e, t, n, r = 30) {
	let i = S[e].filter(([e]) => !t || e !== "follower");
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
function w(e, t, n, r, i = !1) {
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
function T(e, t) {
	return [w("ownerType", "归属类型", ["商户", "白标"], t, !0), {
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
function E(e, t, n, r) {
	let i = (e) => [...new Set(r.map((t) => String(t[e] ?? "")).filter(Boolean))], a = {
		key: "uid",
		type: "keyword",
		label: "UID",
		placeholder: "UID",
		width: 106
	}, o = t ? T(i("ownerName"), n) : [], s = w("scope", "业务", ["合约", "预测"], n, !0), c = {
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
			w("grade", "业务等级", i("grade"), n),
			a,
			...o,
			l("带单员ID / UID / 带单昵称"),
			w("service", "带单状态", ["带单中", "已暂停"], n),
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
			w("action", "变更类型", i("action"), n),
			w("method", "处理方式", ["自动", "人工"], n, t),
			w("operator", "操作人", i("operator"), n),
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
			w("status", "用户跟单情况", [
				"跟单中",
				"待恢复",
				"退出处理中",
				"已全部结束"
			], n)
		];
		case "copy-trials": return [
			s,
			w("range", "记录范围", ["进行中", "历史"], n, t),
			l("模拟编号 / 带单员"),
			a,
			...o,
			w("status", "状态", [
				"模拟中",
				"已暂停",
				"结束中",
				"已结束"
			], n, t)
		];
	}
}
function D(e) {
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
function O(e, t) {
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
function oe(e, t, n, r) {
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
function se(e, t) {
	let n = String(t.keyword || "").trim().toLowerCase(), r = Array.isArray(t.date) ? t.date : [], i = String(t.uid || "").trim();
	return e.filter((e) => (!n || [
		e.id,
		e.uid,
		e.nickname
	].some((e) => e.toLowerCase().includes(n))) && (!i || e.uid === i) && (!t.business || e.business === t.business) && (!t.status || e.status === t.status) && (!t.method || e.method === t.method) && (!t.check || k(e) === t.check || e.check === t.check) && (!r[0] || e.submitted.slice(0, 10) >= r[0]) && (!r[1] || e.submitted.slice(0, 10) <= r[1]) && (!t.ownerType || e.ownerType === t.ownerType) && (!t.ownerName || e.ownerName === t.ownerName));
}
function k(e) {
	return e.historical ? "历史未留存" : e.check === "通过" ? "全部符合" : e.check === "未通过" ? "不符合" : e.check;
}
//#endregion
//#region src/components/copy-applications/labels.ts
var A = {
	"申请编号 / UID": "Application ID / UID",
	申请列表加载失败: "Could not load applications.",
	正在加载申请详情: "Loading application details…",
	申请详情加载失败: "Could not load application details.",
	重试: "Retry",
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
function j(e, t) {
	let n = String(e ?? "");
	return t === "en-US" ? A[n] ?? n : n;
}
//#endregion
//#region src/components/copy-applications/ApplicationsPreview.vue?vue&type=script&setup=true&lang.ts
var ce = { class: "copy-applications" }, le = ["onClick"], ue = { key: 1 }, de = [
	"onClick",
	"aria-label",
	"title"
], fe = {
	key: 0,
	role: "status"
}, pe = { key: 1 }, me = { role: "alert" }, he = {
	key: 2,
	class: "copy-details"
}, ge = { class: "copy-subtitle" }, _e = { key: 0 }, ve = { key: 1 }, ye = { class: "copy-actions" }, be = {
	key: 0,
	class: "copy-form"
}, xe = { class: "copy-subtitle" }, Se = { key: 0 }, Ce = ["placeholder"], we = {
	key: 1,
	role: "alert"
}, Te = { class: "copy-actions" }, M = /*@__PURE__*/ l({
	__name: "ApplicationsPreview",
	props: {
		host: {},
		data: {}
	},
	setup(e) {
		let { locale: l } = t(), y = (e) => j(e, l.value), b = e, x = r(() => b.data?.host === b.host ? b.data : void 0), S = r(() => b.host === "platform"), C = r(() => x.value?.applications ?? []), E = d(1), D = d(20), O = d({}), A = d({}), M = d(), N = d(), P = d(!1), F = d(!1), I = d(), L = d(""), R = d(""), z = d(""), B = r(() => se(C.value, O.value)), V = d({
			key: "",
			order: null
		}), H = r(() => x.value?.queryApplications), U = d([]), W = d(0), G = d(!1), K = d(!1), q = d(0), J = d(0), Ee = r(() => H.value ? W.value : B.value.length), De = r(() => H.value ? U.value : oe(B.value, V.value.key, V.value.order, l.value).slice((E.value - 1) * D.value, E.value * D.value));
		m([() => b.host, () => x.value?.scopeKey], () => {
			M.value = void 0, I.value = void 0, W.value = 0, A.value = {}, V.value = {
				key: "",
				order: null
			}, Y({});
		}), m([B, D], () => {
			H.value || (E.value = Math.min(E.value, Math.max(1, Math.ceil(B.value.length / D.value))));
		}), m([
			H,
			E,
			D,
			O,
			V,
			q
		], async ([e, t, n, r, i], a, o) => {
			let s = !0;
			if (o(() => {
				s = !1;
			}), U.value = [], G.value = !!e, K.value = !1, e) try {
				let a = await e({
					page: t,
					size: n,
					filters: { ...r },
					sort: { ...i }
				});
				if (!s) return;
				W.value = a.total;
				let o = Math.max(1, Math.ceil(a.total / n));
				t > o ? E.value = o : U.value = a.rows;
			} catch {
				s && (W.value = 0, K.value = !0);
			} finally {
				s && (G.value = !1);
			}
		}, { immediate: !0 }), m([
			M,
			() => x.value?.getApplication,
			J
		], async ([e, t], n, r) => {
			let i = !0;
			if (r(() => {
				i = !1;
			}), N.value = void 0, F.value = !1, P.value = !!e && !!t, e) {
				if (!t) {
					N.value = e;
					return;
				}
				try {
					let n = await t(e.id);
					i && (N.value = n);
				} catch {
					i && (F.value = !0);
				} finally {
					i && (P.value = !1);
				}
			}
		}, { immediate: !0 });
		function Oe() {
			if (H.value) q.value++;
			else return x.value?.refreshPage?.("copy-applications");
		}
		function Y(e) {
			O.value = { ...e }, E.value = 1;
		}
		let X = (e, t, n) => ({
			key: e,
			title: y(t),
			width: n,
			sortable: e !== "action" && (!H.value || e !== "nickname"),
			formatter: (e) => y(e) || "—"
		}), ke = r(() => [
			X("id", "申请编号", 132),
			X("uid", "UID", 108),
			...S.value ? [X("ownerType", "归属类型", 96), X("ownerName", "归属名称", 138)] : [],
			X("nickname", "带单昵称", 104),
			X("attempt", "申请次数", 86),
			X("business", "申请产品", 92),
			X("check", "自动检查结果", 122),
			X("method", "审核方式", 88),
			X("status", "审核状态", 116),
			X("submitted", "申请时间", 156),
			X("processed", "处理时间", 156),
			X("operator", "处理人", 96),
			{
				...X("action", "操作", 82),
				fixed: "right",
				hideable: !1
			}
		]), Ae = r(() => H.value ? [w("ownerType", "归属类型", ["商户", "白标"], y, !0), {
			key: "ownerName",
			type: "keyword",
			label: y("归属名称"),
			placeholder: y("归属名称"),
			width: 156
		}] : T([...new Set(C.value.map((e) => e.ownerName))], y)), je = r(() => y(H.value ? "申请编号 / UID" : "申请编号 / UID / 带单昵称")), Me = r(() => [
			w("business", "业务", ["合约", "预测"], y, !0),
			{
				key: "uid",
				label: "UID",
				type: "keyword",
				placeholder: "UID",
				width: 102
			},
			...S.value ? Ae.value : [],
			{
				key: "keyword",
				label: je.value,
				type: "keyword",
				placeholder: je.value,
				width: 194
			},
			w("method", "审核方式", H.value ? [
				"人工",
				"自动",
				"历史未留存"
			] : ["人工", "自动"], y, S.value),
			w("check", "检查结果", H.value ? [
				"全部符合",
				"不符合",
				"历史未留存"
			] : [.../* @__PURE__ */ new Set([
				"全部符合",
				"不符合",
				...C.value.map(k)
			])], y),
			w("status", "审核状态", H.value ? [
				"待人工审核",
				"已通过",
				"未通过"
			] : [.../* @__PURE__ */ new Set([
				"待人工审核",
				"已通过",
				"未通过",
				...C.value.map((e) => e.status)
			])], y, S.value),
			{
				key: "date",
				label: y("提交时间"),
				type: "date-range"
			}
		]);
		function Ne(e) {
			(e.business !== A.value.business || e.ownerType !== A.value.ownerType) && Y({
				...O.value,
				business: e.business,
				ownerType: e.ownerType
			}), A.value = e;
		}
		let Pe = r(() => {
			let e = N.value;
			return e ? [
				["用户UID", e.uid],
				["申请业务", e.business],
				["申请次数", e.attempt],
				["申请状态", e.status],
				...S.value ? [["来源", e.ownerName]] : [],
				["带单昵称", e.nickname],
				["申请时间", e.submitted]
			] : [];
		}), Fe = r(() => [
			["item", "检查项"],
			["requirement", "条件"],
			["actual", "实际情况"],
			["result", "结果"]
		].map(([e, t]) => ({
			key: e,
			title: y(t)
		}))), Ie = r(() => [
			["time", "时间"],
			["status", "结果"],
			["method", "方式"],
			["note", "说明"]
		].map(([e, t]) => ({
			key: e,
			title: y(t),
			formatter: y
		}))), Z = r(() => {
			let e = N.value;
			return e ? e.history ?? (e.processed ? [{
				time: e.processed,
				status: e.status,
				method: e.method,
				note: e.reason || e.note || "—"
			}] : []) : [];
		}), Le = r(() => (N.value?.checks ?? []).map((e) => ({
			...e,
			item: y(e.item),
			result: y(e.result)
		}))), Q = r(() => !!x.value?.decideApplication && N.value?.status === "待人工审核");
		m(Q, (e) => {
			e || (I.value = void 0);
		});
		function Re(e) {
			L.value = "", R.value = "", z.value = "", I.value = e;
		}
		let $ = d(!1);
		async function ze() {
			let e = N.value, t = I.value, n = x.value?.decideApplication;
			if (!(!Q.value || !e || !t || !n || $.value)) {
				if (!L.value.trim()) {
					z.value = "请填写审核意见并核对申请状态";
					return;
				}
				$.value = !0;
				try {
					let r = await n(e, t, L.value.trim(), R.value.trim());
					if (e !== N.value || t !== I.value) return;
					r ? (I.value = void 0, H.value && q.value++, x.value?.getApplication && J.value++) : z.value = "请填写审核意见并核对申请状态";
				} catch {
					N.value === e && (z.value = "保存失败");
				} finally {
					$.value = !1;
				}
			}
		}
		return (e, t) => (u(), a("section", ce, [
			c(p(re), {
				"keep-empty-header": "",
				class: "copy-full-list",
				"fill-height": "",
				sort: V.value,
				"onUpdate:sort": t[0] ||= (e) => V.value = e,
				"aria-label": y("带单申请"),
				columns: ke.value,
				data: De.value,
				total: Ee.value,
				loading: G.value,
				error: K.value ? y("申请列表加载失败") : void 0,
				"current-page": E.value,
				"onUpdate:currentPage": t[1] ||= (e) => E.value = e,
				"page-size": D.value,
				"onUpdate:pageSize": t[2] ||= (e) => D.value = e,
				filters: A.value,
				"onUpdate:filters": Ne,
				"query-fields": Me.value,
				"inline-query-field-keys": S.value ? [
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
				onRefresh: Oe,
				onRetry: Oe,
				onQuery: Y,
				onReset: Y
			}, {
				"cell-uid": h(({ row: e }) => [x.value?.openUserProfile ? (u(), a("button", {
					key: 0,
					class: "copy-link",
					onClick: (t) => x.value.openUserProfile(String(e.uid))
				}, f(e.uid), 9, le)) : (u(), a("span", ue, f(e.uid), 1))]),
				"cell-check": h(({ row: e }) => [s(f(y(p(k)(e))), 1)]),
				"cell-status": h(({ row: e }) => [c(p(ae), { type: e.status === "已通过" ? "success" : e.status === "未通过" ? "danger" : "warning" }, {
					default: h(() => [s(f(y(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-processed": h(({ row: e }) => [s(f(e.processed || "—"), 1)]),
				"cell-operator": h(({ row: e }) => [s(f(y(e.operator) || "—"), 1)]),
				"cell-action": h(({ row: e }) => [o("button", {
					class: "copy-link",
					onClick: (t) => M.value = e,
					"aria-label": y(x.value?.decideApplication && e.status === "待人工审核" ? "审核" : "查看详情"),
					title: y(x.value?.decideApplication && e.status === "待人工审核" ? "审核申请" : "查看详情")
				}, [c(p(ne), {
					name: "panel-right-open",
					size: 15
				})], 8, de)]),
				_: 1
			}, 8, [
				"sort",
				"aria-label",
				"columns",
				"data",
				"total",
				"loading",
				"error",
				"current-page",
				"page-size",
				"filters",
				"query-fields",
				"inline-query-field-keys"
			]),
			c(p(v), {
				"model-value": !!M.value && !I.value,
				title: y("申请审核详情"),
				size: "min(620px, 96vw)",
				"onUpdate:modelValue": t[6] ||= (e) => {
					e || (M.value = void 0);
				}
			}, {
				default: h(() => [P.value ? (u(), a("p", fe, f(y("正在加载申请详情")), 1)) : F.value ? (u(), a("div", pe, [o("p", me, f(y("申请详情加载失败")), 1), c(p(_), { onClick: t[3] ||= (e) => J.value++ }, {
					default: h(() => [s(f(y("重试")), 1)]),
					_: 1
				})])) : i("", !0), N.value ? (u(), a("article", he, [
					o("p", ge, f(N.value.id), 1),
					o("h3", null, f(y("基本信息")), 1),
					o("dl", null, [(u(!0), a(n, null, ee(Pe.value, ([e, t]) => (u(), a("div", { key: e }, [o("dt", null, f(y(e)), 1), o("dd", null, f(y(t) || "—"), 1)]))), 128))]),
					o("h3", null, f(y("申请检查")), 1),
					c(p(ie), {
						columns: Fe.value,
						data: Le.value,
						"row-key": "item",
						"empty-text": y(N.value.historical ? "历史未留存" : N.value.check === "待核查" ? "检查中，等待交易记录。" : "暂无记录")
					}, null, 8, [
						"columns",
						"data",
						"empty-text"
					]),
					o("h3", null, f(y("历史审核")) + f(p(l) === "en-US" ? " (" + Z.value.length + ")" : "（共" + Z.value.length + "次）"), 1),
					c(p(ie), {
						columns: Ie.value,
						data: Z.value,
						"row-key": "time",
						"empty-text": y("暂无记录")
					}, null, 8, [
						"columns",
						"data",
						"empty-text"
					]),
					N.value.reason ? (u(), a("p", _e, f(y(N.value.status === "未通过" ? "驳回原因（用户可见）" : "审核说明")) + " · " + f(y(N.value.reason)), 1)) : i("", !0),
					N.value.note ? (u(), a("p", ve, f(y("内部备注")) + " · " + f(N.value.note), 1)) : i("", !0),
					Q.value ? (u(), a(n, { key: 2 }, [o("h3", null, f(y("管理操作")), 1), o("div", ye, [c(p(_), { onClick: t[4] ||= (e) => Re("未通过") }, {
						default: h(() => [s(f(y("驳回申请")), 1)]),
						_: 1
					}), c(p(_), {
						variant: "primary",
						disabled: !N.value.accountActive || N.value.authorized === !1 || !["通过", "全部符合"].includes(N.value.check),
						onClick: t[5] ||= (e) => Re("已通过")
					}, {
						default: h(() => [s(f(y("通过申请")), 1)]),
						_: 1
					}, 8, ["disabled"])])], 64)) : i("", !0)
				])) : i("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			c(p(v), {
				"model-value": !!I.value,
				size: "min(680px,96vw)",
				title: y(I.value === "未通过" ? "驳回交易员申请" : "通过交易员申请"),
				"onUpdate:modelValue": t[10] ||= (e) => {
					e || (I.value = void 0);
				}
			}, {
				footer: h(() => [o("div", Te, [c(p(_), { onClick: t[9] ||= (e) => I.value = void 0 }, {
					default: h(() => [s(f(y("取消")), 1)]),
					_: 1
				}), c(p(_), {
					variant: I.value === "未通过" ? "danger" : "primary",
					disabled: $.value,
					onClick: ze
				}, {
					default: h(() => [s(f(y(I.value === "未通过" ? "确认驳回" : "确认通过")), 1)]),
					_: 1
				}, 8, ["variant", "disabled"])])]),
				default: h(() => [N.value ? (u(), a("div", be, [
					o("p", xe, f(N.value.id) + " · " + f(N.value.nickname) + " · " + f(y(N.value.business)), 1),
					o("h3", null, f(y("审核说明")), 1),
					o("p", null, f(y(I.value === "未通过" ? "驳回原因向申请人展示，内部备注仅供管理人员查看。" : "按本申请留存门槛复核；通过开通对应业务资格及持续配置，不划转资金。")), 1),
					I.value === "未通过" ? (u(), a("label", Se, [s(f(y("内部备注（选填）")), 1), g(o("textarea", {
						"onUpdate:modelValue": t[7] ||= (e) => R.value = e,
						rows: "2",
						maxlength: "300"
					}, null, 512), [[te, R.value]])])) : i("", !0),
					o("h3", null, f(y("审核意见")), 1),
					o("label", null, [s(f(y(I.value === "未通过" ? "驳回原因（用户可见）" : "内部审核备注")) + " * ", 1), g(o("textarea", {
						"onUpdate:modelValue": t[8] ||= (e) => L.value = e,
						required: "",
						rows: "3",
						maxlength: "300",
						placeholder: y("请填写具体审核意见")
					}, null, 8, Ce), [[te, L.value]])]),
					z.value ? (u(), a("p", we, f(y(z.value)), 1)) : i("", !0)
				])) : i("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
}), N = /* @__PURE__ */ b({ default: () => P }), P = /*#__PURE__*/ e(M, [["__scopeId", "data-v-85de8746"]]);
//#endregion
export { D as a, E as c, w as i, x as l, N as n, O as o, j as r, C as s, P as t, oe as u };

//# sourceMappingURL=ApplicationsPreview-BfhHmAYL.js.map