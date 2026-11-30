import { Ur as e } from "./src-DrRnm031.js";
import { i as t, u as n } from "./Loading-CnGgDnDT.js";
import { d as r, f as i, i as a, s as ee } from "./Table-CQmTL228.js";
import { Fragment as o, computed as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createTextVNode as d, createVNode as f, defineComponent as p, openBlock as m, ref as h, renderList as te, toDisplayString as g, unref as _, vModelText as v, watch as y, withCtx as b, withDirectives as x } from "vue";
//#region \0rolldown/runtime.js
var S = Object.defineProperty, C = (e, t) => {
	let n = {};
	for (var r in e) S(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || S(n, Symbol.toStringTag, { value: "Module" }), n;
}, w = [
	"待人工审核",
	"检查中",
	"已通过",
	"未通过"
], T = [
	{
		ownerId: "WL1001",
		ownerType: "白标",
		ownerName: "AlphaEx"
	},
	{
		ownerId: "MER6001",
		ownerType: "商户",
		ownerName: "Alpha Embed"
	},
	{
		ownerId: "WL1002",
		ownerType: "白标",
		ownerName: "NovaTrade"
	}
], E = [
	"北辰",
	"海盐",
	"林舟",
	"青禾",
	"南星",
	"小满",
	"阿远",
	"山月"
];
function D(e) {
	return Array.from({ length: 72 }, (e, t) => {
		let n = w[t % w.length], r = n === "已通过" || n === "未通过", i = String(72 - t).padStart(3, "0"), a = String(28 - Math.floor(t / 6)).padStart(2, "0");
		return {
			...T[t % T.length],
			id: "LA2611" + i,
			uid: String(9361e4 + t),
			nickname: E[t % E.length] + i,
			business: t % 5 < 2 ? "合约" : "预测",
			attempt: t % 7 == 0 ? 2 : 1,
			accountActive: t % 13 != 8,
			ruleVersion: 3,
			status: n,
			registeredDays: 45 + t,
			trades: n === "未通过" ? 3 : 20 + t,
			check: n === "检查中" ? "待核查" : n === "未通过" ? "未通过" : "通过",
			method: n === "检查中" || r && t % 3 == 1 ? "自动" : "人工",
			submitted: "2026-11-" + a + " 09:30",
			processed: r ? "2026-11-" + a + " 10:15" : "",
			operator: r ? t % 3 == 1 ? "系统" : "审核员" : "",
			reason: n === "未通过" ? "已结束交易笔数未达到示例门槛" : "",
			note: "",
			historical: r && t % 7 == 2
		};
	}).filter((t) => e === "platform" || t.ownerId === (e === "white-label" ? "WL1001" : "MER6001"));
}
function ne(e, t) {
	let n = String(t.keyword || "").trim().toLowerCase(), r = String(t.uid || "").trim();
	return e.filter((e) => (!n || [
		e.id,
		e.uid,
		e.nickname
	].some((e) => e.toLowerCase().includes(n))) && (!r || e.uid === r) && (!t.business || e.business === t.business) && (!t.status || e.status === t.status) && (!t.method || e.method === t.method) && (!t.check || e.check === t.check) && (!t.ownerType || e.ownerType === t.ownerType) && (!t.ownerName || e.ownerName === t.ownerName));
}
function re(e, t, n, r, i) {
	return e.status !== "待人工审核" || e.method !== "人工" || !n.trim() || t === "已通过" && (e.check !== "通过" || !e.accountActive) ? !1 : (e.status = t, e.processed = i, e.operator = "预览审核员", e.reason = t === "未通过" ? n.trim() : "", e.note = t === "已通过" ? n.trim() : r.trim(), !0);
}
//#endregion
//#region src/components/copy-applications/labels.ts
var O = {
	申请审核: "Application review",
	示例预览: "Preview data",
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
	示例要求: "Example threshold",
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
	预览审核员: "Preview reviewer",
	已结束交易笔数未达到示例门槛: "The completed trade count is below the sample threshold.",
	系统: "System",
	审核员: "Reviewer"
};
function k(e, t) {
	let n = String(e ?? "");
	return t === "en-US" ? O[n] ?? n : n;
}
//#endregion
//#region src/components/copy-applications/ApplicationsPreview.vue?vue&type=script&setup=true&lang.ts
var ie = { class: "copy-applications" }, ae = ["onClick"], oe = ["onClick"], A = { key: 1 }, j = {
	key: 0,
	class: "copy-details"
}, M = { key: 0 }, N = { key: 1 }, P = { key: 2 }, F = { key: 4 }, I = { key: 5 }, L = { key: 6 }, R = {
	key: 0,
	class: "copy-actions"
}, z = { class: "copy-form" }, se = ["placeholder"], ce = { key: 0 }, le = {
	key: 1,
	role: "alert"
}, ue = { class: "copy-actions" }, B = /*@__PURE__*/ p({
	__name: "ApplicationsPreview",
	props: { host: {} },
	setup(t) {
		let { locale: p } = n(), S = (e) => k(e, p.value), C = t, T = s(() => C.host === "platform"), E = h(D(C.host)), O = h(1), B = h(20), V = h({}), H = h({}), U = h(), W = h(), G = h(""), K = h(""), q = h(""), J = s(() => ne(E.value, V.value)), de = s(() => J.value.slice((O.value - 1) * B.value, O.value * B.value));
		y(() => C.host, (e) => {
			E.value = D(e), U.value = void 0, W.value = void 0, H.value = {}, Y({});
		}), y(() => [J.value.length, B.value], () => {
			O.value = Math.min(O.value, Math.max(1, Math.ceil(J.value.length / B.value)));
		});
		function Y(e) {
			V.value = { ...e }, O.value = 1;
		}
		let X = (e, t, n) => ({
			key: e,
			title: S(t),
			width: n,
			formatter: (e) => S(e)
		}), Z = s(() => [
			X("id", "申请编号", 132),
			X("uid", "UID", 108),
			...T.value ? [X("ownerType", "归属类型", 96), X("ownerName", "归属名称", 138)] : [],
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
		]);
		function Q(e, t, n) {
			return {
				key: e,
				label: S(t),
				type: "select",
				clearable: !0,
				options: n.map((e) => ({
					label: S(e),
					value: e
				}))
			};
		}
		let fe = s(() => [
			{
				key: "keyword",
				label: S("搜索"),
				type: "keyword",
				placeholder: S("申请编号 / UID / 带单昵称"),
				width: 235
			},
			{
				key: "uid",
				label: "UID",
				type: "keyword",
				placeholder: "UID"
			},
			...T.value ? [Q("ownerType", "归属类型", ["白标", "商户"]), Q("ownerName", "归属名称", [...new Set(E.value.map((e) => e.ownerName))])] : [],
			Q("business", "业务", ["预测", "合约"]),
			Q("status", "审核状态", w),
			Q("method", "审核方式", ["自动", "人工"]),
			Q("check", "自动检查结果", [
				"通过",
				"未通过",
				"待核查"
			])
		]);
		function $(e) {
			G.value = "", K.value = "", q.value = "", W.value = e;
		}
		function pe() {
			if (!(!U.value || !W.value)) {
				if (!re(U.value, W.value, G.value, K.value, (/* @__PURE__ */ new Date()).toLocaleString("sv-SE"))) {
					q.value = "请填写审核意见并核对申请状态";
					return;
				}
				W.value = void 0;
			}
		}
		return (t, n) => (m(), l("section", ie, [
			u("header", null, [u("h1", null, g(S("申请审核")), 1), f(_(i), { type: "info" }, {
				default: b(() => [d(g(S("示例预览")), 1)]),
				_: 1
			})]),
			f(_(e), {
				"aria-label": S("带单申请"),
				columns: Z.value,
				data: de.value,
				total: J.value.length,
				"current-page": O.value,
				"onUpdate:currentPage": n[0] ||= (e) => O.value = e,
				"page-size": B.value,
				"onUpdate:pageSize": n[1] ||= (e) => B.value = e,
				filters: H.value,
				"onUpdate:filters": n[2] ||= (e) => H.value = e,
				"query-fields": fe.value,
				"inline-query-field-keys": [
					"keyword",
					"business",
					"status"
				],
				refreshable: !1,
				"auto-refreshable": !1,
				"max-height": "64vh",
				onQuery: Y,
				onReset: Y
			}, {
				"cell-id": b(({ row: e }) => [u("button", {
					class: "copy-link",
					onClick: (t) => U.value = e
				}, g(e.id), 9, ae)]),
				"cell-status": b(({ row: e }) => [f(_(i), { type: e.status === "已通过" ? "success" : e.status === "未通过" ? "danger" : "warning" }, {
					default: b(() => [d(g(S(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-processed": b(({ row: e }) => [d(g(e.processed || "—"), 1)]),
				"cell-operator": b(({ row: e }) => [d(g(S(e.operator) || "—"), 1)]),
				"cell-action": b(({ row: e }) => [e.status === "待人工审核" ? (m(), l("button", {
					key: 0,
					class: "copy-link",
					onClick: (t) => U.value = e
				}, g(S("审核")), 9, oe)) : (m(), l("span", A, "—"))]),
				_: 1
			}, 8, [
				"aria-label",
				"columns",
				"data",
				"total",
				"current-page",
				"page-size",
				"filters",
				"query-fields"
			]),
			f(_(a), {
				"model-value": !!U.value,
				title: S("申请审核详情"),
				size: "min(680px, 96vw)",
				"onUpdate:modelValue": n[5] ||= (e) => {
					e || (U.value = void 0);
				}
			}, {
				footer: b(() => [U.value?.status === "待人工审核" ? (m(), l("div", R, [f(_(r), { onClick: n[3] ||= (e) => $("未通过") }, {
					default: b(() => [d(g(S("驳回申请")), 1)]),
					_: 1
				}), f(_(r), {
					variant: "primary",
					disabled: !U.value.accountActive,
					onClick: n[4] ||= (e) => $("已通过")
				}, {
					default: b(() => [d(g(S("通过申请")), 1)]),
					_: 1
				}, 8, ["disabled"])])) : c("", !0)]),
				default: b(() => [U.value ? (m(), l("article", j, [
					u("h3", null, g(S("申请信息")), 1),
					u("dl", null, [(m(!0), l(o, null, te(Z.value.filter((e) => e.key !== "action"), (e) => (m(), l(o, { key: e.key }, [u("dt", null, g(e.title), 1), u("dd", null, g(S(U.value[e.key]) || "—"), 1)], 64))), 128))]),
					u("h3", null, g(S("审核依据")), 1),
					u("dl", null, [
						u("dt", null, g(S("规则版本")), 1),
						u("dd", null, g(U.value.historical ? S("历史未留存") : "V" + U.value.ruleVersion), 1),
						u("dt", null, g(S("申请类型")), 1),
						u("dd", null, g(S(U.value.attempt > 1 ? "重新申请" : "首次入驻")), 1)
					]),
					u("h3", null, g(S("申请时自动检查")), 1),
					U.value.historical ? (m(), l("p", M, g(S("历史未留存")), 1)) : U.value.check === "待核查" ? (m(), l("p", N, g(S("检查中，等待交易记录。")), 1)) : (m(), l("table", P, [u("thead", null, [u("tr", null, [
						u("th", null, g(S("检查项目")), 1),
						u("th", null, g(S("示例要求")), 1),
						u("th", null, g(S("实际情况")), 1),
						u("th", null, g(S("结果")), 1)
					])]), u("tbody", null, [u("tr", null, [
						u("td", null, g(S("注册天数")), 1),
						u("td", null, "≥ 30 " + g(S("天")), 1),
						u("td", null, g(U.value.registeredDays) + " " + g(S("天")), 1),
						u("td", null, g(S("通过")), 1)
					]), u("tr", null, [
						u("td", null, g(S("已结束交易")), 1),
						u("td", null, "≥ 10 " + g(S("笔")), 1),
						u("td", null, g(U.value.trades) + " " + g(S("笔")), 1),
						u("td", null, g(S(U.value.trades >= 10 ? "通过" : "未通过")), 1)
					])])])),
					U.value.status === "待人工审核" || U.value.status === "检查中" ? (m(), l(o, { key: 3 }, [u("h3", null, g(S("当前复核")), 1), u("dl", null, [
						u("dt", null, g(S("账户状态")), 1),
						u("dd", null, g(S(U.value.accountActive ? "正常" : "已停用")), 1),
						u("dt", null, g(S("业务授权")), 1),
						u("dd", null, g(S("已授权")), 1)
					])], 64)) : c("", !0),
					u("h3", null, g(S("处理轨迹")), 1),
					u("p", null, g(U.value.submitted) + " · " + g(S("提交申请")), 1),
					U.value.processed ? (m(), l("p", F, g(U.value.processed) + " · " + g(S(U.value.operator)) + " · " + g(S(U.value.status)), 1)) : c("", !0),
					U.value.reason ? (m(), l("p", I, g(S("驳回原因（用户可见）")) + " · " + g(S(U.value.reason)), 1)) : c("", !0),
					U.value.note ? (m(), l("p", L, g(S("内部备注")) + " · " + g(U.value.note), 1)) : c("", !0)
				])) : c("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			f(_(ee), {
				"model-value": !!W.value,
				title: S(W.value === "未通过" ? "驳回交易员申请" : "通过交易员申请"),
				subtitle: U.value?.id,
				"onUpdate:modelValue": n[9] ||= (e) => {
					e || (W.value = void 0);
				}
			}, {
				footer: b(() => [u("div", ue, [f(_(r), { onClick: n[8] ||= (e) => W.value = void 0 }, {
					default: b(() => [d(g(S("取消")), 1)]),
					_: 1
				}), f(_(r), {
					variant: W.value === "未通过" ? "danger" : "primary",
					onClick: pe
				}, {
					default: b(() => [d(g(S(W.value === "未通过" ? "确认驳回" : "确认通过")), 1)]),
					_: 1
				}, 8, ["variant"])])]),
				default: b(() => [u("div", z, [
					u("label", null, [d(g(S(W.value === "未通过" ? "驳回原因（用户可见）" : "内部审核备注")) + " ", 1), x(u("textarea", {
						"onUpdate:modelValue": n[6] ||= (e) => G.value = e,
						rows: "3",
						maxlength: "300",
						placeholder: S("请填写具体审核意见")
					}, null, 8, se), [[v, G.value]])]),
					W.value === "未通过" ? (m(), l("label", ce, [d(g(S("内部备注（选填）")), 1), x(u("textarea", {
						"onUpdate:modelValue": n[7] ||= (e) => K.value = e,
						rows: "2",
						maxlength: "300"
					}, null, 512), [[v, K.value]])])) : c("", !0),
					q.value ? (m(), l("p", le, g(S(q.value)), 1)) : c("", !0)
				])]),
				_: 1
			}, 8, [
				"model-value",
				"title",
				"subtitle"
			])
		]));
	}
}), V = /* @__PURE__ */ C({ default: () => H }), H = /*#__PURE__*/ t(B, [["__scopeId", "data-v-49d19a24"]]);
//#endregion
export { V as n, k as r, H as t };

//# sourceMappingURL=ApplicationsPreview-BkXoUQex.js.map