import { i as e, u as t } from "./Loading-DsPriS-4.js";
import { Fragment as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createSlots as c, createTextVNode as l, createVNode as u, defineComponent as d, openBlock as f, ref as p, renderList as ee, toDisplayString as m, unref as h, vModelText as te, watch as g, withCtx as _, withDirectives as ne } from "vue";
import { MmButton as v, MmCard as y, MmDrawer as re, MmIcon as ie, MmInfoGrid as ae, MmInfoGridItem as oe, MmProTable as se, MmTable as ce, MmTag as b } from "@work-gpt/6mm-ui";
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
		56
	])), i.map(([e, t, i]) => ({
		key: e,
		title: n(t.replace("30天", r + "天")),
		width: i ?? 108,
		align: e === "actions" ? "center" : void 0,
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
function le(e, t) {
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
function D(e, t, n, r) {
	let i = (e) => [...new Set(r.map((t) => String(t[e] ?? "")).filter(Boolean))], a = {
		key: "uid",
		type: "keyword",
		label: "UID",
		placeholder: "UID",
		width: 106
	}, o = t ? le(i("ownerName"), n) : [], s = E("scope", "业务", ["合约", "预测"], n, !0), c = {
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
function O(e) {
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
function k(e, t) {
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
function ue(e, t, n, r) {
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
function de(e, t) {
	let n = String(t.keyword || "").trim().toLowerCase(), r = Array.isArray(t.date) ? t.date : [], i = String(t.uid || "").trim();
	return e.filter((e) => (!n || [
		e.id,
		e.uid,
		e.nickname
	].some((e) => e.toLowerCase().includes(n))) && (!i || e.uid === i) && (!t.business || e.business === t.business) && (!t.status || e.status === t.status) && (!t.method || e.method === t.method) && (!t.check || A(e) === t.check || e.check === t.check) && (!r[0] || e.submitted.slice(0, 10) >= r[0]) && (!r[1] || e.submitted.slice(0, 10) <= r[1]) && (!t.ownerType || e.ownerType === t.ownerType) && (!t.ownerName || e.ownerName === t.ownerName));
}
function A(e) {
	return e.historical ? "历史未留存" : e.check === "通过" ? "全部符合" : e.check === "未通过" ? "不符合" : e.check;
}
//#endregion
//#region src/components/copy-applications/labels.ts
var j = {
	"申请编号 / UID": "Application ID / UID",
	申请列表加载失败: "Could not load applications.",
	正在加载申请详情: "Loading application details…",
	申请详情加载失败: "Could not load application details.",
	重试: "Retry",
	全部: "All",
	全部符合: "All checks passed",
	符合: "Passed",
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
	带单执行账号: "Lead execution account",
	已撤回: "Withdrawn",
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
function fe(e, t) {
	let n = String(e ?? "");
	return t === "en-US" ? j[n] ?? n : n;
}
//#endregion
//#region src/components/copy-applications/ApplicationsPreview.vue?vue&type=script&setup=true&lang.ts
var pe = { class: "copy-applications" }, me = ["title", "onClick"], he = ["title"], ge = ["onClick"], _e = { key: 1 }, ve = {
	key: 0,
	role: "status"
}, ye = { key: 1 }, be = { role: "alert" }, xe = {
	key: 2,
	class: "copy-details"
}, Se = {
	key: 1,
	class: "copy-detail-text"
}, Ce = { class: "copy-review-notes" }, we = { key: 0 }, Te = { key: 1 }, Ee = { class: "copy-actions" }, De = {
	key: 0,
	class: "copy-form"
}, Oe = { class: "copy-subtitle" }, ke = { key: 0 }, Ae = ["placeholder"], je = {
	key: 1,
	role: "alert"
}, Me = { class: "copy-actions" }, M = /*@__PURE__*/ d({
	__name: "ApplicationsPreview",
	props: {
		host: {},
		data: {}
	},
	setup(e) {
		let { locale: d } = t(), x = (e) => fe(e, d.value), S = e, C = r(() => S.data?.host === S.host ? S.data : void 0), w = r(() => S.host === "platform"), T = r(() => C.value?.applications ?? []), D = p(1), O = p(20), k = p({}), j = p({}), M = p(), N = p(), P = p(!1), F = p(!1), I = p(), L = p(""), R = p(""), z = p(""), B = r(() => de(T.value, k.value)), V = p({
			key: "",
			order: null
		}), H = r(() => C.value?.queryApplications), U = p([]), W = p(0), G = p(!1), K = p(!1), q = p(0), J = p(0), Ne = r(() => H.value ? W.value : B.value.length), Pe = r(() => H.value ? U.value : ue(B.value, V.value.key, V.value.order, d.value).slice((D.value - 1) * O.value, D.value * O.value));
		g([() => S.host, () => C.value?.scopeKey], () => {
			M.value = void 0, I.value = void 0, W.value = 0, j.value = {}, V.value = {
				key: "",
				order: null
			}, Y({});
		}), g([B, O], () => {
			H.value || (D.value = Math.min(D.value, Math.max(1, Math.ceil(B.value.length / O.value))));
		}), g([
			H,
			D,
			O,
			k,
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
				t > o ? D.value = o : U.value = a.rows;
			} catch {
				s && (W.value = 0, K.value = !0);
			} finally {
				s && (G.value = !1);
			}
		}, { immediate: !0 }), g([
			M,
			() => C.value?.getApplication,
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
		function Fe() {
			if (H.value) q.value++;
			else return C.value?.refreshPage?.("copy-applications");
		}
		function Y(e) {
			k.value = { ...e }, D.value = 1;
		}
		let X = (e, t, n) => ({
			key: e,
			title: x(t),
			width: n,
			sortable: e !== "action" && (!H.value || e !== "nickname"),
			formatter: (e) => x(e) || "—"
		});
		function Z(e) {
			return !!C.value?.decideApplication && e.status === "待人工审核";
		}
		let Ie = r(() => w.value || Pe.value.some(Z)), Le = r(() => [
			X("id", "申请编号", 132),
			X("uid", "UID", 108),
			...w.value ? [X("ownerType", "归属类型", 96), X("ownerName", "归属名称", 138)] : [],
			X("nickname", "带单昵称", 104),
			X("attempt", "申请次数", 86),
			X("business", "申请产品", 92),
			X("check", "自动检查结果", 122),
			X("method", "审核方式", 88),
			X("status", "审核状态", 116),
			X("submitted", "申请时间", 156),
			X("processed", "处理时间", 156),
			X("operator", "处理人", 96),
			...Ie.value ? [{
				...X("action", "操作", 56),
				align: "center",
				fixed: "right",
				hideable: !1
			}] : []
		]), Re = r(() => H.value ? [E("ownerType", "归属类型", ["商户", "白标"], x, !0), {
			key: "ownerName",
			type: "keyword",
			label: x("归属名称"),
			placeholder: x("归属名称"),
			width: 156
		}] : le([...new Set(T.value.map((e) => e.ownerName))], x)), ze = r(() => x(H.value ? "申请编号 / UID" : "申请编号 / UID / 带单昵称")), Be = r(() => [
			E("business", "业务", ["合约", "预测"], x, !0),
			{
				key: "uid",
				label: "UID",
				type: "keyword",
				placeholder: "UID",
				width: 102
			},
			...w.value ? Re.value : [],
			{
				key: "keyword",
				label: ze.value,
				type: "keyword",
				placeholder: ze.value,
				width: 194
			},
			E("method", "审核方式", H.value ? [
				"人工",
				"自动",
				"历史未留存"
			] : ["人工", "自动"], x, w.value),
			E("check", "检查结果", H.value ? [
				"全部符合",
				"不符合",
				"历史未留存"
			] : [.../* @__PURE__ */ new Set([
				"全部符合",
				"不符合",
				...T.value.map(A)
			])], x),
			E("status", "审核状态", H.value ? [
				"待人工审核",
				"已通过",
				"未通过",
				"已撤回"
			] : [.../* @__PURE__ */ new Set([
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
		function Ve(e) {
			(e.business !== j.value.business || e.ownerType !== j.value.ownerType) && Y({
				...k.value,
				business: e.business,
				ownerType: e.ownerType
			}), j.value = e;
		}
		let He = r(() => {
			let e = N.value;
			return e ? [
				["用户UID", e.uid],
				["申请业务", e.business],
				["申请次数", e.attempt],
				["申请状态", e.status],
				...w.value ? [["来源", e.ownerName]] : [],
				["带单昵称", e.nickname],
				["申请时间", e.submitted],
				...e.openingStatus === "SUCCEEDED" && e.executionUserId ? [["带单执行账号", e.executionUserId]] : []
			] : [];
		}), Ue = r(() => [
			["item", "检查项"],
			["requirement", "条件"],
			["actual", "实际情况"],
			["result", "结果"]
		].map(([e, t], n) => ({
			key: e,
			title: x(t),
			width: n === 0 ? "34%" : "22%",
			formatter: x
		}))), We = r(() => [
			["time", "时间"],
			["status", "结果"],
			["method", "方式"],
			["note", "说明"]
		].map(([e, t], n) => ({
			key: e,
			title: x(t),
			width: n === 0 ? "34%" : "22%",
			formatter: x
		}))), Q = r(() => {
			let e = N.value;
			return e ? e.history ?? (e.processed ? [{
				time: e.processed,
				status: e.status,
				method: e.method,
				note: e.reason || e.note || "—"
			}] : []) : [];
		});
		function Ge(e) {
			return [
				"符合",
				"通过",
				"已通过",
				"全部符合"
			].includes(e) ? "success" : ["不符合", "未通过"].includes(e) ? "danger" : "default";
		}
		let Ke = r(() => !!N.value && Z(N.value));
		g(Ke, (e) => {
			e || (I.value = void 0);
		});
		function qe(e) {
			L.value = "", R.value = "", z.value = "", I.value = e;
		}
		let $ = p(!1);
		async function Je() {
			let e = N.value, t = I.value, n = C.value?.decideApplication;
			if (!(!Ke.value || !e || !t || !n || $.value)) {
				if (!L.value.trim()) {
					z.value = "请填写审核意见并核对申请状态";
					return;
				}
				$.value = !0;
				try {
					let r = await n(e, t, L.value.trim(), R.value.trim());
					if (e !== N.value || t !== I.value) return;
					r ? (I.value = void 0, H.value && q.value++, C.value?.getApplication && J.value++) : z.value = "请填写审核意见并核对申请状态";
				} catch {
					N.value === e && (z.value = "保存失败");
				} finally {
					$.value = !1;
				}
			}
		}
		return (e, t) => (f(), o("section", pe, [
			u(h(se), {
				"keep-empty-header": "",
				class: "copy-full-list",
				"fill-height": "",
				sort: V.value,
				"onUpdate:sort": t[0] ||= (e) => V.value = e,
				"aria-label": x("带单申请"),
				columns: Le.value,
				data: Pe.value,
				total: Ne.value,
				loading: G.value,
				error: K.value ? x("申请列表加载失败") : void 0,
				"current-page": D.value,
				"onUpdate:currentPage": t[1] ||= (e) => D.value = e,
				"page-size": O.value,
				"onUpdate:pageSize": t[2] ||= (e) => O.value = e,
				filters: j.value,
				"onUpdate:filters": Ve,
				"query-fields": Be.value,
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
				onRefresh: Fe,
				onRetry: Fe,
				onQuery: Y,
				onReset: Y
			}, {
				"cell-id": _(({ row: e }) => [!w.value && !Z(e) ? (f(), o("button", {
					key: 0,
					class: "copy-link",
					title: e.id,
					onClick: (t) => M.value = e
				}, m(e.id), 9, me)) : (f(), o("span", {
					key: 1,
					title: e.id
				}, m(e.id), 9, he))]),
				"cell-uid": _(({ row: e }) => [C.value?.openUserProfile ? (f(), o("button", {
					key: 0,
					class: "copy-link",
					onClick: (t) => C.value.openUserProfile(String(e.uid))
				}, m(e.uid), 9, ge)) : (f(), o("span", _e, m(e.uid), 1))]),
				"cell-check": _(({ row: e }) => [l(m(x(h(A)(e))), 1)]),
				"cell-status": _(({ row: e }) => [u(h(b), { type: e.status === "已通过" ? "success" : e.status === "未通过" ? "danger" : "warning" }, {
					default: _(() => [l(m(x(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-processed": _(({ row: e }) => [l(m(e.processed || "—"), 1)]),
				"cell-operator": _(({ row: e }) => [l(m(x(e.operator) || "—"), 1)]),
				"cell-action": _(({ row: e }) => [w.value || Z(e) ? (f(), i(h(v), {
					key: 0,
					size: "sm",
					"icon-only": "",
					title: x(w.value ? "查看详情" : "审核申请"),
					"aria-label": x(w.value ? "查看详情" : "审核申请") + " " + e.id,
					onClick: (t) => M.value = e
				}, {
					icon: _(() => [u(h(ie), {
						name: w.value ? "eye" : "clipboard-check",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])) : a("", !0)]),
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
			u(h(re), {
				"model-value": !!M.value && !I.value,
				title: x("申请审核详情"),
				subtitle: M.value?.id,
				size: "min(620px, 96vw)",
				"onUpdate:modelValue": t[6] ||= (e) => {
					e || (M.value = void 0);
				}
			}, {
				default: _(() => [P.value ? (f(), o("p", ve, m(x("正在加载申请详情")), 1)) : F.value ? (f(), o("div", ye, [s("p", be, m(x("申请详情加载失败")), 1), u(h(v), { onClick: t[3] ||= (e) => J.value++ }, {
					default: _(() => [l(m(x("重试")), 1)]),
					_: 1
				})])) : a("", !0), N.value ? (f(), o("article", xe, [
					u(h(y), { title: x("基本信息") }, {
						default: _(() => [u(h(ae), { class: "copy-facts" }, {
							default: _(() => [(f(!0), o(n, null, ee(He.value, ([e, t]) => (f(), i(h(oe), {
								key: e,
								label: x(e)
							}, {
								default: _(() => [l(m(x(t) || "—"), 1)]),
								_: 2
							}, 1032, ["label"]))), 128))]),
							_: 1
						})]),
						_: 1
					}, 8, ["title"]),
					u(h(y), { title: x("申请检查") }, {
						default: _(() => [N.value.checks?.length ? (f(), i(h(ce), {
							key: 0,
							columns: Ue.value,
							data: N.value.checks,
							"row-key": "item"
						}, {
							"cell-result": _(({ row: e }) => [u(h(b), {
								type: Ge(e.result),
								size: "sm",
								round: ""
							}, {
								default: _(() => [l(m(x(e.result)), 1)]),
								_: 2
							}, 1032, ["type"])]),
							_: 1
						}, 8, ["columns", "data"])) : (f(), i(h(ae), {
							key: 1,
							columns: 1
						}, {
							default: _(() => [u(h(oe), { label: x("检查结果") }, {
								default: _(() => [l(m(x(N.value.historical ? "历史未留存" : N.value.check === "待核查" ? "检查中，等待交易记录。" : "暂无记录")), 1)]),
								_: 1
							}, 8, ["label"])]),
							_: 1
						}))]),
						_: 1
					}, 8, ["title"]),
					u(h(y), { title: x("历史审核") + (h(d) === "en-US" ? " (" + Q.value.length + ")" : "（共" + Q.value.length + "次）") }, c({
						default: _(() => [Q.value.length ? (f(), i(h(ce), {
							key: 0,
							columns: We.value,
							data: Q.value,
							"row-key": "time"
						}, {
							"cell-status": _(({ row: e }) => [u(h(b), {
								type: Ge(e.status),
								size: "sm",
								round: ""
							}, {
								default: _(() => [l(m(x(e.status)), 1)]),
								_: 2
							}, 1032, ["type"])]),
							_: 1
						}, 8, ["columns", "data"])) : (f(), o("p", Se, m(x("暂无记录")), 1))]),
						_: 2
					}, [N.value.reason || N.value.note ? {
						name: "footer",
						fn: _(() => [s("div", Ce, [N.value.reason ? (f(), o("p", we, m(x(N.value.status === "未通过" ? "驳回原因（用户可见）" : "审核说明")) + " · " + m(x(N.value.reason)), 1)) : a("", !0), N.value.note ? (f(), o("p", Te, m(x("内部备注")) + " · " + m(N.value.note), 1)) : a("", !0)])]),
						key: "0"
					} : void 0]), 1032, ["title"]),
					Ke.value ? (f(), i(h(y), {
						key: 0,
						title: x("管理操作")
					}, {
						default: _(() => [s("div", Ee, [u(h(v), { onClick: t[4] ||= (e) => qe("未通过") }, {
							default: _(() => [l(m(x("驳回申请")), 1)]),
							_: 1
						}), u(h(v), {
							variant: "primary",
							disabled: !N.value.accountActive || N.value.authorized === !1 || !["通过", "全部符合"].includes(N.value.check),
							onClick: t[5] ||= (e) => qe("已通过")
						}, {
							default: _(() => [l(m(x("通过申请")), 1)]),
							_: 1
						}, 8, ["disabled"])])]),
						_: 1
					}, 8, ["title"])) : a("", !0)
				])) : a("", !0)]),
				_: 1
			}, 8, [
				"model-value",
				"title",
				"subtitle"
			]),
			u(h(re), {
				"model-value": !!I.value,
				size: "min(680px,96vw)",
				title: x(I.value === "未通过" ? "驳回交易员申请" : "通过交易员申请"),
				"onUpdate:modelValue": t[10] ||= (e) => {
					e || (I.value = void 0);
				}
			}, {
				footer: _(() => [s("div", Me, [u(h(v), { onClick: t[9] ||= (e) => I.value = void 0 }, {
					default: _(() => [l(m(x("取消")), 1)]),
					_: 1
				}), u(h(v), {
					variant: I.value === "未通过" ? "danger" : "primary",
					disabled: $.value,
					onClick: Je
				}, {
					default: _(() => [l(m(x(I.value === "未通过" ? "确认驳回" : "确认通过")), 1)]),
					_: 1
				}, 8, ["variant", "disabled"])])]),
				default: _(() => [N.value ? (f(), o("div", De, [
					s("p", Oe, m(N.value.id) + " · " + m(N.value.nickname) + " · " + m(x(N.value.business)), 1),
					s("h3", null, m(x("审核说明")), 1),
					s("p", null, m(x(I.value === "未通过" ? "驳回原因向申请人展示，内部备注仅供管理人员查看。" : "按本申请留存门槛复核；通过开通对应业务资格及持续配置，不划转资金。")), 1),
					I.value === "未通过" ? (f(), o("label", ke, [l(m(x("内部备注（选填）")), 1), ne(s("textarea", {
						"onUpdate:modelValue": t[7] ||= (e) => R.value = e,
						rows: "2",
						maxlength: "300"
					}, null, 512), [[te, R.value]])])) : a("", !0),
					s("h3", null, m(x("审核意见")), 1),
					s("label", null, [l(m(x(I.value === "未通过" ? "驳回原因（用户可见）" : "内部审核备注")) + " * ", 1), ne(s("textarea", {
						"onUpdate:modelValue": t[8] ||= (e) => L.value = e,
						required: "",
						rows: "3",
						maxlength: "300",
						placeholder: x("请填写具体审核意见")
					}, null, 8, Ae), [[te, L.value]])]),
					z.value ? (f(), o("p", je, m(x(z.value)), 1)) : a("", !0)
				])) : a("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
}), N = /* @__PURE__ */ S({ default: () => P }), P = /*#__PURE__*/ e(M, [["__scopeId", "data-v-9dda17e6"]]);
//#endregion
export { O as a, D as c, E as i, C as l, N as n, k as o, fe as r, T as s, P as t, ue as u };

//# sourceMappingURL=ApplicationsPreview-BjP7CFQJ.js.map