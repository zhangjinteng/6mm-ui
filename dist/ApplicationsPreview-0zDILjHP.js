import { Ur as e, aa as t } from "./src-RILchNJr.js";
import { i as n, u as r } from "./Loading-DsPriS-4.js";
import { c as i, g as a, i as o, t as ee } from "./Table-DtyEP2hl.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createTextVNode as p, createVNode as m, defineComponent as h, openBlock as g, ref as _, renderList as v, toDisplayString as y, unref as b, vModelText as x, watch as S, withCtx as C, withDirectives as w } from "vue";
//#region \0rolldown/runtime.js
var T = Object.defineProperty, E = (e, t) => {
	let n = {};
	for (var r in e) T(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || T(n, Symbol.toStringTag, { value: "Module" }), n;
}, D = [
	"待人工审核",
	"检查中",
	"已通过",
	"未通过"
];
function O(e, t) {
	let n = String(t.keyword || "").trim().toLowerCase(), r = String(t.uid || "").trim();
	return e.filter((e) => (!n || [
		e.id,
		e.uid,
		e.nickname
	].some((e) => e.toLowerCase().includes(n))) && (!r || e.uid === r) && (!t.business || e.business === t.business) && (!t.status || e.status === t.status) && (!t.method || e.method === t.method) && (!t.check || e.check === t.check) && (!t.ownerType || e.ownerType === t.ownerType) && (!t.ownerName || e.ownerName === t.ownerName));
}
//#endregion
//#region src/components/copy-applications/labels.ts
var k = {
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
function A(e, t) {
	let n = String(e ?? "");
	return t === "en-US" ? k[n] ?? n : n;
}
//#endregion
//#region src/components/copy-applications/ApplicationsPreview.vue?vue&type=script&setup=true&lang.ts
var te = { class: "copy-applications" }, ne = ["onClick"], re = ["onClick"], ie = { key: 1 }, j = {
	key: 0,
	class: "copy-details"
}, ae = { key: 0 }, oe = { key: 1 }, se = { key: 4 }, ce = { key: 5 }, le = { key: 6 }, ue = {
	key: 0,
	class: "copy-actions"
}, de = { class: "copy-form" }, M = ["placeholder"], N = { key: 0 }, P = {
	key: 1,
	role: "alert"
}, F = { class: "copy-actions" }, I = /*@__PURE__*/ h({
	__name: "ApplicationsPreview",
	props: {
		host: {},
		data: {}
	},
	setup(n) {
		let { locale: h } = r(), T = (e) => A(e, h.value), E = n, k = c(() => E.data?.host === E.host ? E.data : void 0), I = c(() => E.host === "platform"), L = c(() => k.value?.applications ?? []), R = _(1), z = _(20), B = _({}), V = _({}), H = _(), U = _(), W = _(""), G = _(""), K = _(""), q = c(() => O(L.value, B.value)), fe = c(() => q.value.slice((R.value - 1) * z.value, R.value * z.value));
		S(() => [E.host, k.value?.scopeKey], () => {
			H.value = void 0, U.value = void 0, V.value = {}, J({});
		}), S(() => [q.value.length, z.value], () => {
			R.value = Math.min(R.value, Math.max(1, Math.ceil(q.value.length / z.value)));
		});
		function J(e) {
			B.value = { ...e }, R.value = 1;
		}
		let Y = (e, t, n) => ({
			key: e,
			title: T(t),
			width: n,
			formatter: (e) => T(e)
		}), X = c(() => [
			Y("id", "申请编号", 132),
			Y("uid", "UID", 108),
			...I.value ? [Y("ownerType", "归属类型", 96), Y("ownerName", "归属名称", 138)] : [],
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
		]);
		function Z(e, t, n) {
			return {
				key: e,
				label: T(t),
				type: "select",
				clearable: !0,
				options: n.map((e) => ({
					label: T(e),
					value: e
				}))
			};
		}
		let pe = c(() => [
			{
				key: "keyword",
				label: T("搜索"),
				type: "keyword",
				placeholder: T("申请编号 / UID / 带单昵称"),
				width: 235
			},
			{
				key: "uid",
				label: "UID",
				type: "keyword",
				placeholder: "UID"
			},
			...I.value ? [Z("ownerType", "归属类型", ["白标", "商户"]), Z("ownerName", "归属名称", [...new Set(L.value.map((e) => e.ownerName))])] : [],
			Z("business", "业务", ["预测", "合约"]),
			Z("status", "审核状态", D),
			Z("method", "审核方式", ["自动", "人工"]),
			Z("check", "自动检查结果", [
				"通过",
				"未通过",
				"待核查"
			])
		]), me = c(() => [
			["item", "检查项目"],
			["requirement", "审核要求"],
			["actual", "实际情况"],
			["result", "结果"]
		].map(([e, t]) => ({
			key: e,
			title: T(t)
		}))), he = c(() => (H.value?.checks ?? []).map((e) => ({
			...e,
			item: T(e.item),
			result: T(e.result)
		})));
		function Q(e) {
			W.value = "", G.value = "", K.value = "", U.value = e;
		}
		let $ = _(!1);
		async function ge() {
			let e = H.value, t = U.value, n = k.value?.decideApplication;
			if (!(!e || !t || !n || $.value)) {
				if (!W.value.trim()) {
					K.value = "请填写审核意见并核对申请状态";
					return;
				}
				$.value = !0;
				try {
					let r = await n(e, t, W.value.trim(), G.value.trim());
					if (e !== H.value || t !== U.value) return;
					r ? U.value = void 0 : K.value = "请填写审核意见并核对申请状态";
				} catch {
					H.value === e && (K.value = "保存失败");
				} finally {
					$.value = !1;
				}
			}
		}
		return (n, r) => (g(), d("section", te, [
			m(b(e), {
				"aria-label": T("带单申请"),
				columns: X.value,
				data: fe.value,
				total: q.value.length,
				"current-page": R.value,
				"onUpdate:currentPage": r[0] ||= (e) => R.value = e,
				"page-size": z.value,
				"onUpdate:pageSize": r[1] ||= (e) => z.value = e,
				filters: V.value,
				"onUpdate:filters": r[2] ||= (e) => V.value = e,
				"query-fields": pe.value,
				"inline-query-field-keys": [
					"keyword",
					"business",
					"status"
				],
				refreshable: !1,
				"auto-refreshable": !1,
				"max-height": "64vh",
				onQuery: J,
				onReset: J
			}, {
				"cell-id": C(({ row: e }) => [f("button", {
					class: "copy-link",
					onClick: (t) => H.value = e
				}, y(e.id), 9, ne)]),
				"cell-status": C(({ row: e }) => [m(b(t), { type: e.status === "已通过" ? "success" : e.status === "未通过" ? "danger" : "warning" }, {
					default: C(() => [p(y(T(e.status)), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-processed": C(({ row: e }) => [p(y(e.processed || "—"), 1)]),
				"cell-operator": C(({ row: e }) => [p(y(T(e.operator) || "—"), 1)]),
				"cell-action": C(({ row: e }) => [k.value?.decideApplication && e.status === "待人工审核" ? (g(), d("button", {
					key: 0,
					class: "copy-link",
					onClick: (t) => H.value = e
				}, y(T("审核")), 9, re)) : (g(), d("span", ie, "—"))]),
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
			m(b(o), {
				"model-value": !!H.value,
				title: T("申请审核详情"),
				size: "min(680px, 96vw)",
				"onUpdate:modelValue": r[5] ||= (e) => {
					e || (H.value = void 0);
				}
			}, {
				footer: C(() => [k.value?.decideApplication && H.value?.status === "待人工审核" ? (g(), d("div", ue, [m(b(a), { onClick: r[3] ||= (e) => Q("未通过") }, {
					default: C(() => [p(y(T("驳回申请")), 1)]),
					_: 1
				}), m(b(a), {
					variant: "primary",
					disabled: !H.value.accountActive || H.value.authorized === !1 || H.value.check !== "通过",
					onClick: r[4] ||= (e) => Q("已通过")
				}, {
					default: C(() => [p(y(T("通过申请")), 1)]),
					_: 1
				}, 8, ["disabled"])])) : u("", !0)]),
				default: C(() => [H.value ? (g(), d("article", j, [
					f("h3", null, y(T("申请信息")), 1),
					f("dl", null, [(g(!0), d(s, null, v(X.value.filter((e) => e.key !== "action"), (e) => (g(), d(s, { key: e.key }, [f("dt", null, y(e.title), 1), f("dd", null, y(T(H.value[e.key]) || "—"), 1)], 64))), 128))]),
					f("h3", null, y(T("审核依据")), 1),
					f("dl", null, [
						f("dt", null, y(T("规则版本")), 1),
						f("dd", null, y(H.value.historical ? T("历史未留存") : "V" + H.value.ruleVersion), 1),
						f("dt", null, y(T("申请类型")), 1),
						f("dd", null, y(T(H.value.attempt > 1 ? "重新申请" : "首次入驻")), 1)
					]),
					f("h3", null, y(T("申请时自动检查")), 1),
					H.value.historical ? (g(), d("p", ae, y(T("历史未留存")), 1)) : H.value.check === "待核查" ? (g(), d("p", oe, y(T("检查中，等待交易记录。")), 1)) : (g(), l(b(ee), {
						key: 2,
						columns: me.value,
						data: he.value,
						"row-key": "item"
					}, null, 8, ["columns", "data"])),
					H.value.status === "待人工审核" || H.value.status === "检查中" ? (g(), d(s, { key: 3 }, [f("h3", null, y(T("当前复核")), 1), f("dl", null, [
						f("dt", null, y(T("账户状态")), 1),
						f("dd", null, y(T(H.value.accountActive ? "正常" : "已停用")), 1),
						f("dt", null, y(T("业务授权")), 1),
						f("dd", null, y(H.value.authorized === void 0 ? "—" : T(H.value.authorized ? "已授权" : "未授权")), 1)
					])], 64)) : u("", !0),
					f("h3", null, y(T("处理轨迹")), 1),
					f("p", null, y(H.value.submitted) + " · " + y(T("提交申请")), 1),
					H.value.processed ? (g(), d("p", se, y(H.value.processed) + " · " + y(T(H.value.operator)) + " · " + y(T(H.value.status)), 1)) : u("", !0),
					H.value.reason ? (g(), d("p", ce, y(T("驳回原因（用户可见）")) + " · " + y(T(H.value.reason)), 1)) : u("", !0),
					H.value.note ? (g(), d("p", le, y(T("内部备注")) + " · " + y(H.value.note), 1)) : u("", !0)
				])) : u("", !0)]),
				_: 1
			}, 8, ["model-value", "title"]),
			m(b(i), {
				"model-value": !!U.value,
				title: T(U.value === "未通过" ? "驳回交易员申请" : "通过交易员申请"),
				subtitle: H.value?.id,
				"onUpdate:modelValue": r[9] ||= (e) => {
					e || (U.value = void 0);
				}
			}, {
				footer: C(() => [f("div", F, [m(b(a), { onClick: r[8] ||= (e) => U.value = void 0 }, {
					default: C(() => [p(y(T("取消")), 1)]),
					_: 1
				}), m(b(a), {
					variant: U.value === "未通过" ? "danger" : "primary",
					disabled: $.value,
					onClick: ge
				}, {
					default: C(() => [p(y(T(U.value === "未通过" ? "确认驳回" : "确认通过")), 1)]),
					_: 1
				}, 8, ["variant", "disabled"])])]),
				default: C(() => [f("div", de, [
					f("label", null, [p(y(T(U.value === "未通过" ? "驳回原因（用户可见）" : "内部审核备注")) + " ", 1), w(f("textarea", {
						"onUpdate:modelValue": r[6] ||= (e) => W.value = e,
						rows: "3",
						maxlength: "300",
						placeholder: T("请填写具体审核意见")
					}, null, 8, M), [[x, W.value]])]),
					U.value === "未通过" ? (g(), d("label", N, [p(y(T("内部备注（选填）")), 1), w(f("textarea", {
						"onUpdate:modelValue": r[7] ||= (e) => G.value = e,
						rows: "2",
						maxlength: "300"
					}, null, 512), [[x, G.value]])])) : u("", !0),
					K.value ? (g(), d("p", P, y(T(K.value)), 1)) : u("", !0)
				])]),
				_: 1
			}, 8, [
				"model-value",
				"title",
				"subtitle"
			])
		]));
	}
}), L = /* @__PURE__ */ E({ default: () => R }), R = /*#__PURE__*/ n(I, [["__scopeId", "data-v-03f84b32"]]);
//#endregion
export { L as n, A as r, R as t };

//# sourceMappingURL=ApplicationsPreview-0zDILjHP.js.map