import { _ as e } from "./_plugin-vue_export-helper-sov_keps.js";
import { i as t, r as n, t as r } from "./finance-view-DzlB4FNp.js";
/* empty css                                                          */
import { Fragment as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createTextVNode as u, createVNode as d, defineComponent as f, openBlock as p, ref as m, renderList as h, toDisplayString as g, unref as _, watch as ee, withCtx as v } from "vue";
import { MmButton as y, MmDrawer as b, MmIcon as x, MmProTable as S, MmTable as te, MmTag as C } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/AccountsPreview.vue?vue&type=script&setup=true&lang.ts
var w = {
	key: 1,
	class: "cw-fin"
}, T = { key: 1 }, ne = ["onClick"], E = ["onClick"], re = { key: 1 }, D = { class: "cw-dl" }, O = { class: "cw-actions" }, k = /* @__PURE__ */ f({
	__name: "AccountsPreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(f, { emit: k }) {
		let A = f, j = k, { locale: M } = e(), N = a(() => M.value === "en-US"), P = (e, t) => N.value ? t : e, F = a(() => A.page === "asset-follow-subaccounts"), I = a(() => A.host === "platform"), L = a(() => F.value ? P("跟单子账户", "Copy subaccounts") : P("带单子账户", "Lead subaccounts")), R = a(() => A.data?.accounts?.(F.value) ?? []), z = m({}), B = m({}), V = m(1), H = m(20), U = m(""), W = m({
			key: "",
			order: null
		}), G = a(() => R.value.find((e) => e.account === U.value)), K = a(() => A.data?.orders?.ledger.filter((e) => e.account === U.value) ?? []), q = a(() => [
			[
				"executionUid",
				"子账户编号",
				"Subaccount ID",
				110
			],
			[
				"account",
				"账户编号",
				"Account",
				134
			],
			[
				"uid",
				"UID",
				"UID",
				96
			],
			...I.value ? [[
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
				"balance",
				"账户余额(U)",
				"Wallet balance (U)"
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
				"Trading allocation (U)"
			],
			[
				"frozen",
				"人工冻结(U)",
				"Manual freeze (U)"
			],
			...F.value ? [[
				"reserve",
				"分润预留(U)",
				"Share reserve (U)"
			]] : [],
			[
				"accountStatus",
				"账户状态",
				"Account status"
			]
		]), J = a(() => [...t(q.value, N.value).map((e) => ({
			...e,
			sortable: !0,
			formatter: (e) => String(e ?? "—")
		})), {
			key: "action",
			title: P("操作", "Actions"),
			width: 56,
			align: "center",
			fixed: "right"
		}]);
		function Y(e) {
			return [...new Set(R.value.map((t) => t[e]).filter(Boolean))].map((e) => [e, e]);
		}
		let X = a(() => {
			let e = [["资金账户", P("资金账户", "Funding")], ["合约账户", P("合约账户", "Futures")]], t = r("type", P("账户类型", "Account type"), e), n = I.value ? [{
				key: "ownerType",
				type: "segmented",
				label: P("归属类型", "Owner type"),
				defaultValue: "",
				width: 150,
				options: [
					{
						value: "",
						label: P("全部", "All")
					},
					{
						value: "商户",
						label: P("商户", "Merchant")
					},
					{
						value: "白标",
						label: P("白标", "White label")
					}
				]
			}, r("ownerName", P("归属名称", "Owner name"), Y("ownerName"))] : [];
			return [
				I.value ? {
					...t,
					type: "segmented",
					defaultValue: "",
					width: 194,
					options: [{
						value: "",
						label: P("全部", "All")
					}, ...e.map(([e, t]) => ({
						value: e,
						label: t
					}))]
				} : t,
				...n,
				{
					key: "uid",
					label: "UID",
					type: "keyword",
					placeholder: "UID",
					width: 115
				},
				{
					key: "key",
					label: P("搜索", "Search"),
					type: "keyword",
					placeholder: P("子账户 / 账户编号 / 带单员", "Subaccount / account / leader")
				},
				{
					key: "leader",
					label: P("带单员", "Leader"),
					type: "keyword",
					placeholder: P("带单员ID / 昵称", "Leader ID / nickname")
				},
				r("accountStatus", P("账户状态", "Account status"), Y("accountStatus"))
			];
		}), Z = a(() => {
			let e = (e, t) => String(e ?? "").toLowerCase().includes(String(t ?? "").trim().toLowerCase()), t = R.value.filter((t) => Object.entries(B.value).every(([n, r]) => r ? n === "key" ? [
				"account",
				"executionUid",
				"uid",
				"nickname",
				"leaderId"
			].some((n) => e(t[n], r)) : n === "leader" ? ["nickname", "leaderId"].some((n) => e(t[n], r)) : t[n] === r : !0)), { key: n, order: r } = W.value;
			return r ? t.sort((e, t) => String(e[n] ?? "").localeCompare(String(t[n] ?? ""), void 0, { numeric: !0 }) * (r === "asc" ? 1 : -1)) : t;
		}), Q = a(() => Z.value.slice((V.value - 1) * H.value, V.value * H.value));
		function $(e) {
			B.value = { ...e }, V.value = 1;
		}
		function ie(e) {
			if (z.value = e, I.value) for (let t of ["type", "ownerType"]) B.value[t] !== e[t] && (B.value = {
				...B.value,
				[t]: e[t]
			}, V.value = 1);
		}
		ee(() => [
			A.host,
			A.page,
			A.reference
		], () => {
			z.value = {}, $({}), W.value = {
				key: "",
				order: null
			}, U.value = A.reference || "";
		}, { immediate: !0 });
		function ae() {
			let e = U.value;
			U.value = "", j("navigate", "asset-copy-ledger", e);
		}
		let oe = a(() => [
			[
				"uid",
				"用户UID",
				"User UID"
			],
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
				"currency",
				"币种",
				"Currency"
			],
			...q.value.filter((e) => [
				"balance",
				"equity",
				"available"
			].includes(e[0])),
			...G.value?.type === "合约账户" ? [
				[
					"margin",
					"持仓保证金(U)",
					"Position margin (U)"
				],
				[
					"orderHold",
					"委托占用(U)",
					"Order hold (U)"
				],
				[
					"floating",
					"未实现盈亏(U)",
					"Unrealized P&L (U)"
				]
			] : [[
				"unsettled",
				"待开奖本金(U)",
				"Unsettled stake (U)"
			]],
			...q.value.filter((e) => ["frozen", "reserve"].includes(e[0]))
		]);
		return (e, r) => f.data?.accounts ? (p(), c("section", w, [d(_(S), {
			"keep-empty-header": "",
			class: "copy-full-list",
			"page-sizes": [
				20,
				50,
				100
			],
			"columns-configurable": !1,
			"fill-height": "",
			"aria-label": L.value,
			columns: J.value,
			data: Q.value,
			"row-key": "account",
			total: Z.value.length,
			"current-page": V.value,
			"onUpdate:currentPage": r[2] ||= (e) => V.value = e,
			"page-size": H.value,
			"onUpdate:pageSize": r[3] ||= (e) => H.value = e,
			sort: W.value,
			"onUpdate:sort": r[4] ||= (e) => W.value = e,
			filters: z.value,
			"onUpdate:filters": ie,
			"query-fields": X.value,
			"inline-query-field-keys": X.value.map((e) => e.key),
			"auto-refreshable": !1,
			onRefresh: r[5] ||= (e) => f.data?.refreshPage?.(f.page),
			onQuery: $,
			onReset: $
		}, {
			"toolbar-actions": v(() => [f.data?.openRelated ? (p(), o(_(y), {
				key: 0,
				"icon-only": "",
				size: "sm",
				title: P("查看对应划转记录", "View transfers"),
				"aria-label": P("查看对应划转记录", "View transfers"),
				onClick: r[0] ||= (e) => f.data.openRelated("asset-transfers", "", { accountRole: L.value })
			}, {
				default: v(() => [d(_(x), {
					name: "arrow-left-right",
					size: 14
				})]),
				_: 1
			}, 8, ["title", "aria-label"])) : s("", !0), d(_(y), {
				"icon-only": "",
				size: "sm",
				title: P("导出", "Export"),
				"aria-label": P("导出", "Export"),
				onClick: r[1] ||= (e) => _(n)(L.value, J.value.filter((e) => e.key !== "action"), Z.value)
			}, {
				default: v(() => [d(_(x), {
					name: "download",
					size: 14
				})]),
				_: 1
			}, 8, ["title", "aria-label"])]),
			"cell-ownerType": v(({ row: e }) => [d(_(C), {
				round: "",
				size: "sm",
				type: e.ownerType === "商户" ? "warning" : "primary"
			}, {
				default: v(() => [u(g(e.ownerType), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-accountStatus": v(({ row: e }) => [e.accountStatus ? (p(), o(_(C), {
				key: 0,
				round: "",
				size: "sm",
				type: e.accountStatus === "正常" ? "success" : "warning"
			}, {
				default: v(() => [u(g(e.accountStatus), 1)]),
				_: 2
			}, 1032, ["type"])) : (p(), c("span", T, "—"))]),
			"cell-account": v(({ row: e }) => [l("button", {
				class: "cw-link",
				onClick: (t) => U.value = e.account
			}, g(e.account), 9, ne)]),
			"cell-uid": v(({ row: e }) => [f.data?.openUserProfile ? (p(), c("button", {
				key: 0,
				class: "cw-link",
				onClick: (t) => f.data.openUserProfile(e.uid)
			}, g(e.uid), 9, E)) : (p(), c("span", re, g(e.uid), 1))]),
			"cell-action": v(({ row: e }) => [d(_(y), {
				size: "sm",
				"icon-only": "",
				title: P("查看详情", "View details"),
				"aria-label": P("查看详情", "View details") + " " + e.account,
				onClick: (t) => U.value = e.account
			}, {
				icon: v(() => [d(_(x), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]),
			_: 1
		}, 8, [
			"aria-label",
			"columns",
			"data",
			"total",
			"current-page",
			"page-size",
			"sort",
			"filters",
			"query-fields",
			"inline-query-field-keys"
		]), d(_(b), {
			"model-value": !!G.value,
			title: L.value + P("详情", " details"),
			size: "min(680px,96vw)",
			"onUpdate:modelValue": r[7] ||= (e) => {
				e || (U.value = "");
			}
		}, {
			default: v(() => [G.value ? (p(), c(i, { key: 0 }, [
				l("p", null, g(G.value.account), 1),
				l("h3", null, g(P("账户资金", "Account funds")), 1),
				l("dl", D, [(p(!0), c(i, null, h(oe.value, ([e, t, n]) => (p(), c(i, { key: e }, [l("dt", null, g(P(t, n)), 1), l("dd", null, g(G.value[e] || "—"), 1)], 64))), 128))]),
				l("h3", null, g(P("资金流水", "Fund movements")), 1),
				d(_(S), {
					"keep-empty-header": "",
					columns: _(t)([
						[
							"entry",
							"变动类型",
							"Movement"
						],
						[
							"amount",
							"金额(U)",
							"Amount (U)"
						],
						[
							"after",
							"变动后(U)",
							"After (U)"
						],
						[
							"time",
							"时间",
							"Time",
							155
						]
					], N.value),
					data: K.value,
					"row-key": "id",
					refreshable: !1,
					"show-pagination": !1,
					"columns-configurable": !1
				}, null, 8, ["columns", "data"]),
				l("div", O, [d(_(y), { onClick: ae }, {
					default: v(() => [u(g(P("查看完整资金流水", "View full ledger")), 1)]),
					_: 1
				}), f.data?.openRelated ? (p(), o(_(y), {
					key: 0,
					onClick: r[6] ||= (e) => f.data.openRelated("main-account", G.value.uid, G.value)
				}, {
					default: v(() => [u(g(P("查看对应主账户", "View main account")), 1)]),
					_: 1
				})) : s("", !0)])
			], 64)) : s("", !0)]),
			_: 1
		}, 8, ["model-value", "title"])])) : (p(), o(_(te), {
			key: 0,
			"aria-label": L.value,
			data: [],
			columns: J.value.filter((e) => f.host !== "merchant" || !["action", "actions"].includes(e.key)).map((e) => ({
				...e,
				sortable: !1
			})),
			"empty-text": _(M) === "en-US" ? "Not connected to the copy trading service" : "此功能尚未接入跟单服务"
		}, null, 8, [
			"aria-label",
			"columns",
			"empty-text"
		]));
	}
});
//#endregion
export { k as default };

//# sourceMappingURL=AccountsPreview-CPkj39OV.js.map