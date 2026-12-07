import { u as e } from "./Loading-DsPriS-4.js";
import { i as t, r as n, t as r } from "./finance-view-DzlB4FNp.js";
/* empty css                                                          */
import { Fragment as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createTextVNode as u, createVNode as d, defineComponent as f, openBlock as p, ref as m, renderList as h, toDisplayString as g, unref as _, watch as v, withCtx as y } from "vue";
import { MmButton as b, MmDrawer as x, MmIcon as S, MmProTable as C, MmTag as w } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/AccountsPreview.vue?vue&type=script&setup=true&lang.ts
var T = { class: "cw-fin" }, E = { key: 1 }, D = ["onClick"], O = ["onClick"], k = { key: 1 }, ee = { class: "cw-dl" }, te = { class: "cw-actions" }, A = /* @__PURE__ */ f({
	__name: "AccountsPreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(f, { emit: A }) {
		let j = f, M = A, { locale: N } = e(), P = a(() => N.value === "en-US"), F = (e, t) => P.value ? t : e, I = a(() => j.page === "asset-follow-subaccounts"), L = a(() => j.host === "platform"), R = a(() => I.value ? F("跟单子账户", "Copy subaccounts") : F("带单子账户", "Lead subaccounts")), z = a(() => j.data?.accounts?.(I.value) ?? []), B = m({}), V = m({}), H = m(1), U = m(20), W = m(""), G = m({
			key: "",
			order: null
		}), K = a(() => z.value.find((e) => e.account === W.value)), q = a(() => j.data?.orders?.ledger.filter((e) => e.account === W.value) ?? []), J = a(() => [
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
			...L.value ? [[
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
			...I.value ? [[
				"reserve",
				"分润预留(U)",
				"Share reserve (U)"
			]] : [],
			[
				"accountStatus",
				"账户状态",
				"Account status"
			]
		]), Y = a(() => [...t(J.value, P.value).map((e) => ({
			...e,
			sortable: !0,
			formatter: (e) => String(e ?? "—")
		})), {
			key: "action",
			title: F("操作", "Actions"),
			width: 56,
			align: "center",
			fixed: "right"
		}]);
		function X(e) {
			return [...new Set(z.value.map((t) => t[e]).filter(Boolean))].map((e) => [e, e]);
		}
		let Z = a(() => {
			let e = [["资金账户", F("资金账户", "Funding")], ["合约账户", F("合约账户", "Futures")]], t = r("type", F("账户类型", "Account type"), e), n = L.value ? [{
				key: "ownerType",
				type: "segmented",
				label: F("归属类型", "Owner type"),
				defaultValue: "",
				width: 150,
				options: [
					{
						value: "",
						label: F("全部", "All")
					},
					{
						value: "商户",
						label: F("商户", "Merchant")
					},
					{
						value: "白标",
						label: F("白标", "White label")
					}
				]
			}, r("ownerName", F("归属名称", "Owner name"), X("ownerName"))] : [];
			return [
				L.value ? {
					...t,
					type: "segmented",
					defaultValue: "",
					width: 194,
					options: [{
						value: "",
						label: F("全部", "All")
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
					label: F("搜索", "Search"),
					type: "keyword",
					placeholder: F("子账户 / 账户编号 / 带单员", "Subaccount / account / leader")
				},
				{
					key: "leader",
					label: F("带单员", "Leader"),
					type: "keyword",
					placeholder: F("带单员ID / 昵称", "Leader ID / nickname")
				},
				r("accountStatus", F("账户状态", "Account status"), X("accountStatus"))
			];
		}), Q = a(() => {
			let e = (e, t) => String(e ?? "").toLowerCase().includes(String(t ?? "").trim().toLowerCase()), t = z.value.filter((t) => Object.entries(V.value).every(([n, r]) => r ? n === "key" ? [
				"account",
				"executionUid",
				"uid",
				"nickname",
				"leaderId"
			].some((n) => e(t[n], r)) : n === "leader" ? ["nickname", "leaderId"].some((n) => e(t[n], r)) : t[n] === r : !0)), { key: n, order: r } = G.value;
			return r ? t.sort((e, t) => String(e[n] ?? "").localeCompare(String(t[n] ?? ""), void 0, { numeric: !0 }) * (r === "asc" ? 1 : -1)) : t;
		}), ne = a(() => Q.value.slice((H.value - 1) * U.value, H.value * U.value));
		function $(e) {
			V.value = { ...e }, H.value = 1;
		}
		function re(e) {
			if (B.value = e, L.value) for (let t of ["type", "ownerType"]) V.value[t] !== e[t] && (V.value = {
				...V.value,
				[t]: e[t]
			}, H.value = 1);
		}
		v(() => [
			j.host,
			j.page,
			j.reference
		], () => {
			B.value = {}, $({}), G.value = {
				key: "",
				order: null
			}, W.value = j.reference || "";
		}, { immediate: !0 });
		function ie() {
			let e = W.value;
			W.value = "", M("navigate", "asset-copy-ledger", e);
		}
		let ae = a(() => [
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
			...J.value.filter((e) => [
				"balance",
				"equity",
				"available"
			].includes(e[0])),
			...K.value?.type === "合约账户" ? [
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
			...J.value.filter((e) => ["frozen", "reserve"].includes(e[0]))
		]);
		return (e, r) => (p(), c("section", T, [d(_(C), {
			"keep-empty-header": "",
			class: "copy-full-list",
			"page-sizes": [
				20,
				50,
				100
			],
			"columns-configurable": !1,
			"fill-height": "",
			"aria-label": R.value,
			columns: Y.value,
			data: ne.value,
			"row-key": "account",
			total: Q.value.length,
			"current-page": H.value,
			"onUpdate:currentPage": r[2] ||= (e) => H.value = e,
			"page-size": U.value,
			"onUpdate:pageSize": r[3] ||= (e) => U.value = e,
			sort: G.value,
			"onUpdate:sort": r[4] ||= (e) => G.value = e,
			filters: B.value,
			"onUpdate:filters": re,
			"query-fields": Z.value,
			"inline-query-field-keys": Z.value.map((e) => e.key),
			"auto-refreshable": !1,
			onRefresh: r[5] ||= (e) => f.data?.refreshPage?.(f.page),
			onQuery: $,
			onReset: $
		}, {
			"toolbar-actions": y(() => [f.data?.openRelated ? (p(), o(_(b), {
				key: 0,
				"icon-only": "",
				size: "sm",
				title: F("查看对应划转记录", "View transfers"),
				"aria-label": F("查看对应划转记录", "View transfers"),
				onClick: r[0] ||= (e) => f.data.openRelated("asset-transfers", "", { accountRole: R.value })
			}, {
				default: y(() => [d(_(S), {
					name: "arrow-left-right",
					size: 14
				})]),
				_: 1
			}, 8, ["title", "aria-label"])) : s("", !0), d(_(b), {
				"icon-only": "",
				size: "sm",
				title: F("导出", "Export"),
				"aria-label": F("导出", "Export"),
				onClick: r[1] ||= (e) => _(n)(R.value, Y.value.filter((e) => e.key !== "action"), Q.value)
			}, {
				default: y(() => [d(_(S), {
					name: "download",
					size: 14
				})]),
				_: 1
			}, 8, ["title", "aria-label"])]),
			"cell-ownerType": y(({ row: e }) => [d(_(w), {
				round: "",
				size: "sm",
				type: e.ownerType === "商户" ? "warning" : "primary"
			}, {
				default: y(() => [u(g(e.ownerType), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-accountStatus": y(({ row: e }) => [e.accountStatus ? (p(), o(_(w), {
				key: 0,
				round: "",
				size: "sm",
				type: e.accountStatus === "正常" ? "success" : "warning"
			}, {
				default: y(() => [u(g(e.accountStatus), 1)]),
				_: 2
			}, 1032, ["type"])) : (p(), c("span", E, "—"))]),
			"cell-account": y(({ row: e }) => [l("button", {
				class: "cw-link",
				onClick: (t) => W.value = e.account
			}, g(e.account), 9, D)]),
			"cell-uid": y(({ row: e }) => [f.data?.openUserProfile ? (p(), c("button", {
				key: 0,
				class: "cw-link",
				onClick: (t) => f.data.openUserProfile(e.uid)
			}, g(e.uid), 9, O)) : (p(), c("span", k, g(e.uid), 1))]),
			"cell-action": y(({ row: e }) => [d(_(b), {
				size: "sm",
				"icon-only": "",
				title: F("查看详情", "View details"),
				"aria-label": F("查看详情", "View details") + " " + e.account,
				onClick: (t) => W.value = e.account
			}, {
				icon: y(() => [d(_(S), {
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
		]), d(_(x), {
			"model-value": !!K.value,
			title: R.value + F("详情", " details"),
			size: "min(680px,96vw)",
			"onUpdate:modelValue": r[7] ||= (e) => {
				e || (W.value = "");
			}
		}, {
			default: y(() => [K.value ? (p(), c(i, { key: 0 }, [
				l("p", null, g(K.value.account), 1),
				l("h3", null, g(F("账户资金", "Account funds")), 1),
				l("dl", ee, [(p(!0), c(i, null, h(ae.value, ([e, t, n]) => (p(), c(i, { key: e }, [l("dt", null, g(F(t, n)), 1), l("dd", null, g(K.value[e] || "—"), 1)], 64))), 128))]),
				l("h3", null, g(F("资金流水", "Fund movements")), 1),
				d(_(C), {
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
					], P.value),
					data: q.value,
					"row-key": "id",
					refreshable: !1,
					"show-pagination": !1,
					"columns-configurable": !1
				}, null, 8, ["columns", "data"]),
				l("div", te, [d(_(b), { onClick: ie }, {
					default: y(() => [u(g(F("查看完整资金流水", "View full ledger")), 1)]),
					_: 1
				}), f.data?.openRelated ? (p(), o(_(b), {
					key: 0,
					onClick: r[6] ||= (e) => f.data.openRelated("main-account", K.value.uid, K.value)
				}, {
					default: y(() => [u(g(F("查看对应主账户", "View main account")), 1)]),
					_: 1
				})) : s("", !0)])
			], 64)) : s("", !0)]),
			_: 1
		}, 8, ["model-value", "title"])]));
	}
});
//#endregion
export { A as default };

//# sourceMappingURL=AccountsPreview-dTtCmIB3.js.map