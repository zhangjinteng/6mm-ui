import { Ur as e } from "./src-DrRnm031.js";
import { u as t } from "./Loading-CnGgDnDT.js";
import { d as n, f as r, i } from "./Table-CQmTL228.js";
import { n as a } from "./session-book-dragbaeW.js";
import { d as o, i as s } from "./people-model-CuD5Y85a.js";
import { n as c, r as l, t as u } from "./finance.css_vue_type_style_index_0_src_true_lang-BYUnNNMW.js";
import { Fragment as d, computed as f, createCommentVNode as p, createElementBlock as m, createElementVNode as h, createTextVNode as g, createVNode as _, defineComponent as v, openBlock as y, ref as b, renderList as x, toDisplayString as S, unref as C, watch as w, withCtx as T } from "vue";
//#region src/components/copy-workspace/asset-data.ts
function E(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = (e, t, n) => e.set(t, (e.get(t) ?? 0) + Math.round(Number(n || 0) * 100));
	for (let e of t.ledger) l(i, e.account, e.amount);
	for (let e of r ? t.followOrders : t.leadOrders) e.end || (l(a, e.account, e.amount), l(o, e.account, e.floating));
	for (let e of t.settlements) e.status === "已预留待发放" && l(c, e.account, e.reserved);
	let u = (e) => (e / 100).toFixed(2);
	return (r ? e.relations : e.leaders).filter((e) => s(n, e.ownerId)).map((e) => {
		let t = i.get(e.account) ?? 0, n = a.get(e.account) ?? 0, r = o.get(e.account) ?? 0, s = c.get(e.account) ?? 0;
		return {
			account: e.account,
			executionUid: e.executionUid,
			uid: e.uid,
			ownerName: e.ownerName,
			ownerType: e.ownerType,
			ownerId: e.ownerId,
			nickname: e.nickname,
			leaderId: "leaderId" in e ? e.leaderId : e.id,
			personRef: "leaderKey" in e ? e.id : e.key,
			business: e.business,
			type: e.business === "合约" ? "合约账户" : "资金账户",
			equity: u(t + r),
			balance: u(t),
			available: u(t - n - s),
			occupied: u(n),
			margin: u(e.business === "合约" ? n : 0),
			unsettled: u(e.business === "预测" ? n : 0),
			floating: u(r),
			reserve: u(s),
			status: "status" in e ? e.status : e.service
		};
	});
}
//#endregion
//#region src/components/copy-workspace/AccountsPreview.vue?vue&type=script&setup=true&lang.ts
var D = { class: "cw-fin" }, O = ["onClick"], k = { class: "cw-dl" }, A = { class: "cw-actions" }, j = /* @__PURE__ */ v({
	__name: "AccountsPreview",
	props: {
		host: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(s, { emit: v }) {
		let j = s, M = v, { locale: N } = t(), P = f(() => N.value === "en-US"), F = (e, t) => P.value ? t : e, I = f(() => j.page === "asset-follow-subaccounts"), L = f(() => I.value ? F("跟单子账户", "Copy subaccounts") : F("带单子账户", "Lead subaccounts")), R = o(), z = a(() => j.host), B = f(() => E(R, z.value, j.host, I.value)), V = b({}), H = b({}), U = b(1), W = b(20), G = b(""), K = f(() => B.value.find((e) => e.account === G.value)), q = f(() => [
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
			...j.host === "platform" ? [[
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
		]), J = f(() => l(q.value, P.value)), Y = f(() => [
			{
				key: "key",
				label: F("搜索", "Search"),
				type: "keyword",
				placeholder: F("账户编号 / UID / 带单员", "Account / UID / leader")
			},
			u("business", F("业务", "Product"), [["合约", F("合约", "Futures")], ["预测", F("预测", "Prediction")]]),
			...j.host === "platform" ? [u("ownerName", F("归属名称", "Owner"), [...new Set(B.value.map((e) => e.ownerName))].map((e) => [e, e]))] : []
		]), X = f(() => B.value.filter((e) => {
			let t = String(H.value.key || "").trim().toLowerCase();
			return (!t || [
				e.account,
				e.executionUid,
				e.uid,
				e.nickname,
				e.leaderId
			].some((e) => e.toLowerCase().includes(t))) && (!H.value.business || e.business === H.value.business) && (!H.value.ownerName || e.ownerName === H.value.ownerName);
		})), Z = f(() => X.value.slice((U.value - 1) * W.value, U.value * W.value));
		function Q(e) {
			H.value = { ...e }, U.value = 1;
		}
		w(() => [
			j.host,
			j.page,
			j.reference
		], () => {
			V.value = {}, Q({}), G.value = j.reference || "";
		}, { immediate: !0 });
		function $(e, t) {
			G.value = "", M("navigate", e, t);
		}
		return (t, a) => (y(), m("section", D, [
			h("header", null, [h("h1", null, S(L.value), 1), _(C(r), { type: "info" }, {
				default: T(() => [g(S(F("示例预览", "Preview data")), 1)]),
				_: 1
			})]),
			_(C(e), {
				"aria-label": L.value,
				columns: J.value,
				data: Z.value,
				"row-key": "account",
				total: X.value.length,
				"current-page": U.value,
				"onUpdate:currentPage": a[1] ||= (e) => U.value = e,
				"page-size": W.value,
				"onUpdate:pageSize": a[2] ||= (e) => W.value = e,
				filters: V.value,
				"onUpdate:filters": a[3] ||= (e) => V.value = e,
				"query-fields": Y.value,
				refreshable: !1,
				"auto-refreshable": !1,
				onQuery: Q,
				onReset: Q
			}, {
				"toolbar-actions": T(() => [_(C(n), {
					size: "sm",
					onClick: a[0] ||= (e) => C(c)(L.value, J.value, X.value)
				}, {
					default: T(() => [g(S(F("导出", "Export")), 1)]),
					_: 1
				})]),
				"cell-account": T(({ row: e }) => [h("button", {
					class: "cw-link",
					onClick: (t) => G.value = e.account
				}, S(e.account), 9, O)]),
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
			_(C(i), {
				"model-value": !!K.value,
				title: L.value + " · " + (K.value?.account || ""),
				size: "min(680px,96vw)",
				"onUpdate:modelValue": a[6] ||= (e) => {
					e || (G.value = "");
				}
			}, {
				default: T(() => [K.value ? (y(), m(d, { key: 0 }, [h("dl", k, [
					(y(!0), m(d, null, x(J.value, (e) => (y(), m(d, { key: e.key }, [h("dt", null, S(e.title), 1), h("dd", null, S(K.value[e.key]), 1)], 64))), 128)),
					h("dt", null, S(F("持仓保证金(U)", "Position margin (U)")), 1),
					h("dd", null, S(K.value.margin), 1),
					h("dt", null, S(F("待开奖本金(U)", "Unsettled stake (U)")), 1),
					h("dd", null, S(K.value.unsettled), 1),
					h("dt", null, S(F("浮动盈亏(U)", "Unrealized P&L (U)")), 1),
					h("dd", null, S(K.value.floating), 1)
				]), h("div", A, [_(C(n), { onClick: a[4] ||= (e) => $("asset-copy-ledger", K.value.account) }, {
					default: T(() => [g(S(F("查看资金流水", "View ledger")), 1)]),
					_: 1
				}), _(C(n), { onClick: a[5] ||= (e) => $(I.value ? "copy-follow-accounts" : "copy-leaders", K.value.personRef) }, {
					default: T(() => [g(S(I.value ? F("查看跟随关系", "Subscription") : F("查看带单员", "Lead trader")), 1)]),
					_: 1
				})])], 64)) : p("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
});
//#endregion
export { j as default };

//# sourceMappingURL=AccountsPreview-CEzVdj9B.js.map