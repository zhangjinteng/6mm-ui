import { Ur as e } from "./src-RILchNJr.js";
import { u as t } from "./Loading-DsPriS-4.js";
import { g as n, i as r } from "./Table-DtyEP2hl.js";
import { n as i, r as a, t as o } from "./finance-view-CjbuMIaH.js";
/* empty css                                                          */
import { Fragment as s, computed as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, createTextVNode as f, createVNode as p, defineComponent as m, openBlock as h, ref as g, renderList as _, toDisplayString as v, unref as y, watch as b, withCtx as x } from "vue";
//#region src/components/copy-workspace/AccountsPreview.vue?vue&type=script&setup=true&lang.ts
var S = { class: "cw-fin" }, C = ["onClick"], w = { class: "cw-dl" }, T = { class: "cw-actions" }, E = /* @__PURE__ */ m({
	__name: "AccountsPreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(m, { emit: E }) {
		let D = m, O = E, { locale: k } = t(), A = c(() => k.value === "en-US"), j = (e, t) => A.value ? t : e, M = c(() => D.page === "asset-follow-subaccounts"), N = c(() => M.value ? j("跟单子账户", "Copy subaccounts") : j("带单子账户", "Lead subaccounts")), P = c(() => D.data?.accounts?.(M.value) ?? []), F = g({}), I = g({}), L = g(1), R = g(20), z = g(""), B = c(() => P.value.find((e) => e.account === z.value)), V = c(() => [
			[
				"executionUid",
				"子账户编号",
				"Execution UID",
				118
			],
			[
				"account",
				"账户编号",
				"Account",
				118
			],
			[
				"uid",
				"主账户 UID",
				"Owner UID",
				116
			],
			...D.host === "platform" ? [[
				"ownerType",
				"归属类型",
				"Owner type"
			], [
				"ownerName",
				"归属名称",
				"Owner name"
			]] : [],
			[
				"nickname",
				"带单员",
				"Leader"
			],
			[
				"type",
				"账户类型",
				"Wallet type"
			],
			[
				"equity",
				"账户权益(U)",
				"Equity (U)"
			],
			[
				"balance",
				"钱包余额(U)",
				"Wallet balance (U)"
			],
			[
				"available",
				"可用资金(U)",
				"Available (U)"
			],
			[
				"occupied",
				"交易占用(U)",
				"Trading allocation (U)"
			],
			[
				"reserve",
				"分润预留(U)",
				"Share reserve (U)"
			],
			[
				"status",
				"业务状态",
				"Business status"
			]
		]), H = c(() => a(V.value, A.value)), U = c(() => [
			{
				key: "key",
				label: j("搜索", "Search"),
				type: "keyword",
				placeholder: j("账户编号 / UID / 带单员", "Account / UID / leader")
			},
			o("business", j("业务", "Product"), [["合约", j("合约", "Futures")], ["预测", j("预测", "Prediction")]]),
			...D.host === "platform" ? [o("ownerName", j("归属名称", "Owner"), [...new Set(P.value.map((e) => e.ownerName))].map((e) => [e, e]))] : []
		]), W = c(() => P.value.filter((e) => {
			let t = String(I.value.key || "").trim().toLowerCase();
			return (!t || [
				e.account,
				e.executionUid,
				e.uid,
				e.nickname,
				e.leaderId
			].some((e) => e.toLowerCase().includes(t))) && (!I.value.business || e.business === I.value.business) && (!I.value.ownerName || e.ownerName === I.value.ownerName);
		})), G = c(() => W.value.slice((L.value - 1) * R.value, L.value * R.value));
		function K(e) {
			I.value = { ...e }, L.value = 1;
		}
		b(() => [
			D.host,
			D.page,
			D.reference
		], () => {
			F.value = {}, K({}), z.value = D.reference || "";
		}, { immediate: !0 });
		function q(e, t) {
			z.value = "", O("navigate", e, t);
		}
		return (t, a) => (h(), u("section", S, [p(y(e), {
			"aria-label": N.value,
			columns: H.value,
			data: G.value,
			"row-key": "account",
			total: W.value.length,
			"current-page": L.value,
			"onUpdate:currentPage": a[1] ||= (e) => L.value = e,
			"page-size": R.value,
			"onUpdate:pageSize": a[2] ||= (e) => R.value = e,
			filters: F.value,
			"onUpdate:filters": a[3] ||= (e) => F.value = e,
			"query-fields": U.value,
			refreshable: !1,
			"auto-refreshable": !1,
			onQuery: K,
			onReset: K
		}, {
			"toolbar-actions": x(() => [p(y(n), {
				size: "sm",
				onClick: a[0] ||= (e) => y(i)(N.value, H.value, W.value)
			}, {
				default: x(() => [f(v(j("导出", "Export")), 1)]),
				_: 1
			})]),
			"cell-account": x(({ row: e }) => [d("button", {
				class: "cw-link",
				onClick: (t) => z.value = e.account
			}, v(e.account), 9, C)]),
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
		]), p(y(r), {
			"model-value": !!B.value,
			title: N.value + " · " + (B.value?.account || ""),
			size: "min(680px,96vw)",
			"onUpdate:modelValue": a[6] ||= (e) => {
				e || (z.value = "");
			}
		}, {
			default: x(() => [B.value ? (h(), u(s, { key: 0 }, [d("dl", w, [
				(h(!0), u(s, null, _(H.value, (e) => (h(), u(s, { key: e.key }, [d("dt", null, v(e.title), 1), d("dd", null, v(B.value[e.key]), 1)], 64))), 128)),
				d("dt", null, v(j("持仓保证金(U)", "Position margin (U)")), 1),
				d("dd", null, v(B.value.margin), 1),
				d("dt", null, v(j("待开奖本金(U)", "Unsettled stake (U)")), 1),
				d("dd", null, v(B.value.unsettled), 1),
				d("dt", null, v(j("浮动盈亏(U)", "Unrealized P&L (U)")), 1),
				d("dd", null, v(B.value.floating), 1)
			]), d("div", T, [p(y(n), { onClick: a[4] ||= (e) => q("asset-copy-ledger", B.value.account) }, {
				default: x(() => [f(v(j("查看资金流水", "View ledger")), 1)]),
				_: 1
			}), p(y(n), { onClick: a[5] ||= (e) => q(M.value ? "copy-follow-accounts" : "copy-leaders", B.value.personRef) }, {
				default: x(() => [f(v(M.value ? j("查看跟随关系", "Subscription") : j("查看带单员", "Lead trader")), 1)]),
				_: 1
			})])], 64)) : l("", !0)]),
			_: 1
		}, 8, ["model-value", "title"])]));
	}
});
//#endregion
export { E as default };

//# sourceMappingURL=AccountsPreview-D3p5ot2C.js.map