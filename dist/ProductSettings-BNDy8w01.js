import { i as e, u as t } from "./Loading-DsPriS-4.js";
import { t as n } from "./management-Np0g7pLX.js";
import { a as r, i, o as a, s as ee, t as te } from "./settings-layout.css_vue_type_style_index_0_src_true_lang-Ci5P4A83.js";
import { Fragment as o, computed as s, createBlock as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, createTextVNode as f, createVNode as p, defineComponent as m, normalizeClass as ne, onActivated as re, onDeactivated as ie, onMounted as ae, openBlock as h, ref as g, renderList as _, toDisplayString as v, unref as y, watch as oe, withCtx as b } from "vue";
import { MmButton as x, MmCheckbox as se, MmDialog as ce, MmIcon as le, MmInput as ue, MmProTable as de, MmSelect as fe } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/ProductSettings.vue?vue&type=script&setup=true&lang.ts
var pe = { class: "product-target" }, me = { key: 0 }, he = ["value", "disabled"], ge = ["value"], _e = { key: 1 }, ve = { key: 1 }, ye = { key: 2 }, be = { key: 3 }, xe = { key: 4 }, Se = {
	key: 5,
	role: "alert"
}, Ce = {
	key: 6,
	role: "status"
}, we = {
	key: 7,
	role: "alert"
}, Te = { class: "copy-pair" }, Ee = ["src"], De = {
	key: 1,
	class: "asset-mark",
	"aria-hidden": "true"
}, Oe = {
	key: 0,
	class: "restrictions"
}, ke = {
	key: 0,
	class: "mm-copy-settings-editor"
}, Ae = {
	key: 0,
	role: "alert"
}, je = { key: 1 }, Me = { class: "mm-copy-settings-fields" }, Ne = { key: 2 }, Pe = { key: 3 }, Fe = { key: 4 }, Ie = { key: 5 }, Le = {
	key: 0,
	class: "copy-coin-periods"
}, Re = { class: "copy-coin-footer" }, S = "copy-products", C = /*#__PURE__*/ e(/* @__PURE__ */ m({
	__name: "ProductSettings",
	props: {
		host: {},
		symbolIcon: { type: Function },
		load: { type: Function },
		save: { type: Function }
	},
	setup(e) {
		let m = e, C = {
			CONTRACT: "合约",
			UP_DOWN: i[0],
			HIGH_LOW: i[1],
			GRID: i[2]
		}, { locale: w } = t(), T = (e) => w.value === "en-US" ? ee(e) : e, E = g("合约"), D = g("全部玩法"), O = g(""), k = g("全部状态"), A = g(""), j = g(""), M = g({}), N = g(1), P = g(20), ze = s(() => [
			{
				key: "business",
				type: "segmented",
				label: T("业务"),
				width: 108,
				defaultValue: "合约",
				options: I(["合约", "预测"])
			},
			...E.value === "预测" ? [{
				key: "game",
				type: "select",
				label: T("预测玩法"),
				width: 128,
				clearable: !1,
				defaultValue: "全部玩法",
				options: I(["全部玩法", ...i])
			}] : [],
			{
				key: "keyword",
				type: "keyword",
				label: T("搜索币种"),
				width: 165
			},
			{
				key: "status",
				type: m.host === "platform" ? "segmented" : "select",
				label: T("跟单状态"),
				width: 165,
				clearable: !1,
				defaultValue: "全部状态",
				options: [{
					value: "全部状态",
					label: T(m.host === "platform" ? "全部" : "全部跟单状态")
				}, ...I(["开启", "关闭"])]
			}
		]);
		function F(e) {
			M.value = e, E.value = e.business === "预测" ? "预测" : "合约", D.value = String(e.game || "全部玩法"), k.value = String(e.status || "全部状态"), O.value = String(e.keyword || ""), N.value = 1;
		}
		function I(e = []) {
			return e.map((e) => ({
				value: e,
				label: T(e)
			}));
		}
		let Be = (e) => e.map(([e, t]) => ({
			key: e,
			title: T(t)
		})), Ve = s(() => Be([
			["symbol", "币种"],
			...E.value === "预测" ? [["product", "预测玩法"]] : [],
			["periodText", "开放周期"],
			...E.value === "合约" ? [["maxLeverage", "最高跟单杠杆"]] : [],
			["maxOrder", E.value === "合约" ? "单笔保证金上限（U）" : "单笔下注上限（U）"],
			["symbolCap", E.value === "合约" ? "单合约保证金上限（U）" : "单币种未开奖上限（U）"],
			["updatedAt", "更新时间"],
			["on", "跟单状态"],
			["action", "操作"]
		]).map((e) => ({
			...e,
			sortable: e.key !== "action",
			width: {
				symbol: 130,
				periodText: 140,
				maxLeverage: 140,
				maxOrder: 175,
				symbolCap: 190,
				updatedAt: 145,
				on: 108,
				action: 56
			}[e.key] ?? 130,
			align: e.key === "action" ? "center" : void 0,
			fixed: e.key === "action" ? "right" : void 0
		}))), L = g({
			key: "",
			order: null
		}), He = s(() => new Intl.Collator(w.value, { numeric: !0 })), { busy: R, submit: Ue } = n(), z = g(), B = g(!1), V = g(), H = g({}), U = g([]), W = 0, G = !1, K = s(() => B.value || R.value);
		function q(e) {
			return !!m.save && !!z.value?.canWrite && e.writable;
		}
		async function J(e) {
			let t = ++W;
			j.value = A.value = "", B.value = !0, V.value = void 0, e !== z.value?.target && (N.value = 1);
			try {
				let n = await m.load(S, e);
				if (!Array.isArray(n?.products) || !Array.isArray(n.targets) || e && e !== n.target) throw Error();
				t === W && (z.value = n);
			} catch {
				t === W && (z.value = void 0, j.value = "币种目录读取失败，请重试");
			} finally {
				t === W && (B.value = !1);
			}
		}
		ae(() => J()), ie(() => {
			G = !0, W++, V.value = void 0, z.value = void 0;
		}), re(() => {
			G && (G = !1, J());
		});
		function Y(e, t) {
			return String(e === "UP_DOWN" ? t - 30 : t) + "秒";
		}
		function X(e) {
			if (!e) return "—";
			let [t, n] = String(e).split(".");
			return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (n ? "." + n : "");
		}
		function Z(e) {
			let [t, n = ""] = String(e || "").split(".");
			return t.padStart(20, "0") + n.padEnd(18, "0");
		}
		function We(e) {
			let { values: t, caps: n } = e, i = [];
			e.pending && i.push("待生效"), (!e.writable || !z.value?.canWrite) && i.push("只读");
			let a = t.periods.filter((e) => n.periods.includes(e));
			if (!n.enabled || t.enabled && r(C[e.play]) && !a.length) i.push("不可新增");
			else if (t.enabled) {
				a.length < t.periods.length && i.push("仅 " + a.map((t) => Y(e.play, t)).join(" / ")), n.maxLeverage && t.maxLeverage && n.maxLeverage < t.maxLeverage && i.push("最高 " + n.maxLeverage + "x");
				let r = [n.singleLimit, ...a.map((t) => e.periodLimits[t])].filter(Boolean).sort((e, t) => Z(e).localeCompare(Z(t)));
				r[0] && Z(r[0]) < Z(t.singleLimit) && i.push("单笔 ≤ " + r[0] + " U"), n.openLimit && (!t.openLimit || Z(n.openLimit) < Z(t.openLimit)) && i.push("合计 ≤ " + n.openLimit + " U");
			}
			return i.join(" · ");
		}
		let Q = s(() => {
			let e = O.value.trim().toUpperCase(), t = (z.value?.products ?? []).map((e) => {
				let t = C[e.play], n = e.values, i = r(t) ? n.periods.map((t) => Y(e.play, t)).join(" / ") || "—" : t === "合约" ? "永续合约" : "原玩法时间窗";
				return {
					id: e.section,
					row: e,
					product: t,
					symbol: e.pair,
					periodText: i,
					maxLeverage: n.maxLeverage,
					maxOrder: n.singleLimit,
					symbolCap: n.openLimit,
					updatedAt: e.updatedAt,
					on: n.enabled ? "开启" : "关闭"
				};
			}).filter((t) => (E.value === "合约" ? t.product === "合约" : t.product !== "合约" && (D.value === "全部玩法" || D.value === t.product)) && (t.symbol.toUpperCase().includes(e) || t.row.symbol.includes(e)) && (k.value === "全部状态" || t.on === k.value)), { key: n, order: i } = L.value;
			if (!i) return t;
			let a = (e) => ["maxOrder", "symbolCap"].includes(n) ? Z(e) : String(e ?? "");
			return t.sort((e, t) => He.value.compare(a(e[n]), a(t[n])) * (i === "asc" ? 1 : -1));
		});
		oe([Q, P], () => {
			N.value = Math.min(N.value, Math.max(1, Math.ceil(Q.value.length / P.value)));
		});
		function Ge(e) {
			L.value = e, N.value = 1;
		}
		let Ke = s(() => Q.value.slice((N.value - 1) * P.value, N.value * P.value)), qe = s(() => te(C[V.value?.play ?? ""], [
			"on",
			"maxLeverage",
			"maxOrder",
			"symbolCap"
		].map((e) => ({
			key: e,
			label: "",
			initial: "",
			kind: "number"
		}))));
		function Je(e) {
			if (K.value || !q(e)) return;
			let t = e.values;
			A.value = j.value = "", H.value = {
				on: t.enabled ? "开启" : "关闭",
				maxLeverage: String(t.maxLeverage ?? ""),
				maxOrder: t.singleLimit ?? "",
				symbolCap: t.openLimit ?? ""
			}, U.value = t.periods.filter((t) => e.caps.periods.includes(t)), V.value = e;
		}
		async function $(e, t) {
			if (!q(e) || !m.save || K.value || !z.value?.target) return;
			A.value = j.value = "";
			let { target: n } = z.value;
			if (t.enabled && (e.caps.enabled ? r(C[e.play]) && !t.periods.length ? j.value = "请至少开放一个原玩法周期" : !t.singleLimit || (e.play === "CONTRACT" ? !t.maxLeverage : !t.openLimit) ? j.value = "请先补全币种配置" : e.play !== "CONTRACT" && Z(t.openLimit) < Z(t.singleLimit) && (j.value = "未开奖金额上限不能低于单笔下注上限") : j.value = "上级或本级未开放", j.value)) return;
			let i = W, a = await Ue(m.save, S, {
				target: n,
				section: e.section,
				version: e.version,
				changes: t
			});
			if (i === W) {
				if (!a) {
					j.value = "保存失败，请检查权限、版本和限制后刷新";
					return;
				}
				await J(n), z.value?.target === n && (A.value = "保存成功");
			}
		}
		function Ye() {
			let e = V.value;
			if (!e) return;
			let t = H.value;
			if (t.maxLeverage && !/^[1-9]\d{0,9}$/.test(t.maxLeverage)) {
				j.value = "杠杆须为正整数";
				return;
			}
			$(e, {
				enabled: t.on === "开启",
				singleLimit: t.maxOrder.trim() || null,
				openLimit: t.symbolCap.trim() || null,
				maxLeverage: t.maxLeverage ? Number(t.maxLeverage) : null,
				periods: [...U.value].sort((e, t) => e - t)
			});
		}
		function Xe(e) {
			if (!e.updatedAt) {
				Je(e);
				return;
			}
			$(e, {
				...e.values,
				enabled: !e.values.enabled
			});
		}
		return (t, n) => (h(), u("section", { class: ne(["mm-copy-settings copy-products", { "copy-config-platform": e.host === "platform" }]) }, [
			d("div", pe, [
				z.value?.target ? (h(), u("label", me, [f(v(T("归属")) + " ", 1), z.value.targets.length > 1 ? (h(), u("select", {
					key: 0,
					value: z.value.target,
					disabled: K.value,
					onChange: n[0] ||= (e) => J(e.target.value)
				}, [(h(!0), u(o, null, _(z.value.targets, (e) => (h(), u("option", {
					key: e.id,
					value: e.id
				}, v(e.ownerType) + " · " + v(e.ownerName) + " " + v(e.agentId || e.homeSiteId || ""), 9, ge))), 128))], 40, he)) : (h(), u("span", _e, v(z.value.targets[0]?.ownerName), 1))])) : l("", !0),
				z.value?.target ? (h(), u("small", ve, v(T("开关及数值为本级配置，新增仍受上级和原玩法限制。")), 1)) : l("", !0),
				B.value ? (h(), u("span", ye, v(T("正在读取币种目录")), 1)) : z.value && !z.value.target ? (h(), u("span", be, v(T("无可用归属或未获授权")), 1)) : z.value && !z.value.canWrite ? (h(), u("span", xe, v(T("只读")), 1)) : l("", !0),
				z.value?.errors.length ? (h(), u("span", Se, v(z.value.errors.map((e) => C[e]).join("、")) + " " + v(T("目录不可用")), 1)) : l("", !0),
				A.value ? (h(), u("span", Ce, v(T(A.value)), 1)) : l("", !0),
				j.value && !V.value ? (h(), u("span", we, v(T(j.value)), 1)) : l("", !0),
				!z.value && !B.value ? (h(), c(y(x), {
					key: 8,
					onClick: n[1] ||= (e) => J()
				}, {
					default: b(() => [f(v(T("重试")), 1)]),
					_: 1
				})) : l("", !0)
			]),
			z.value?.target ? (h(), c(y(de), {
				"keep-empty-header": "",
				class: "copy-full-list",
				"fill-height": "",
				key: S,
				"aria-label": T("币种配置"),
				columns: Ve.value,
				data: Ke.value,
				sort: L.value,
				onSortChange: Ge,
				"row-key": "id",
				total: Q.value.length,
				"query-fields": ze.value,
				filters: M.value,
				"onUpdate:filters": F,
				onQuery: F,
				onReset: F,
				"columns-configurable": !1,
				"filter-drawer": !1,
				refreshable: !0,
				onRefresh: n[2] ||= (e) => !K.value && J(z.value.target),
				"auto-refreshable": !1,
				"current-page": N.value,
				"onUpdate:currentPage": n[3] ||= (e) => N.value = e,
				"page-size": P.value,
				"onUpdate:pageSize": n[4] ||= (e) => P.value = e,
				"empty-text": T(z.value.products.length ? "没有符合筛选条件的币种" : "暂无可用币种")
			}, {
				"cell-symbol": b(({ row: t }) => [d("div", Te, [
					e.symbolIcon?.(t.row.symbol) ? (h(), u("img", {
						key: 0,
						src: e.symbolIcon(t.row.symbol),
						alt: ""
					}, null, 8, Ee)) : (h(), u("span", De, v(t.symbol[0]), 1)),
					d("strong", null, v(t.symbol.split("/")[0]), 1),
					d("small", null, "/" + v(t.symbol.split("/")[1]), 1)
				])]),
				"cell-periodText": b(({ value: e }) => [f(v(T(String(e))), 1)]),
				"cell-maxLeverage": b(({ value: e }) => [f(v(e ? e + "x" : "—"), 1)]),
				"cell-maxOrder": b(({ value: e }) => [f(v(X(e)), 1)]),
				"cell-symbolCap": b(({ row: e, value: t }) => [f(v(t ? X(t) : e.product === "合约" ? T("未额外限制") : "—"), 1)]),
				"cell-updatedAt": b(({ value: e }) => [f(v(e ? new Date(String(e)).toLocaleString(y(w), { hour12: !1 }) : "—"), 1)]),
				"cell-on": b(({ row: e }) => [p(a, {
					t: T,
					value: e.on,
					label: e.symbol + " " + e.product + " " + T("跟单状态"),
					disabled: K.value || !q(e.row),
					onChange: (t) => Xe(e.row)
				}, null, 8, [
					"value",
					"label",
					"disabled",
					"onChange"
				]), We(e.row) ? (h(), u("small", Oe, v(T(We(e.row))), 1)) : l("", !0)]),
				"cell-action": b(({ row: e }) => [p(y(x), {
					size: "sm",
					"icon-only": "",
					title: T("配置"),
					"aria-label": T("配置") + " " + e.symbol + " " + e.product,
					disabled: K.value || !q(e.row),
					onClick: (t) => Je(e.row)
				}, {
					icon: b(() => [p(y(le), {
						name: "square-pen",
						size: 15
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"disabled",
					"onClick"
				])]),
				_: 1
			}, 8, [
				"aria-label",
				"columns",
				"data",
				"sort",
				"total",
				"query-fields",
				"filters",
				"current-page",
				"page-size",
				"empty-text"
			])) : l("", !0),
			p(y(ce), {
				"overlay-class": "copy-coin-overlay",
				"panel-class": "copy-coin-dialog",
				subtitle: V.value && T(V.value.play === "CONTRACT" ? "只设置该合约的新增限制" : V.value.play === "GRID" ? "沿用原格子的价格区间和时间窗" : "只设置当前游戏、当前币种的新增限制"),
				"model-value": !!V.value,
				title: V.value && V.value.symbol + " · " + C[V.value.play] + "带单规则",
				width: 620,
				"onUpdate:modelValue": n[7] ||= (e) => !y(R) && !e && (V.value = void 0)
			}, {
				footer: b(() => [
					d("small", Re, v(T(V.value?.play === "CONTRACT" ? "仅影响新增交易，已有仓位继续处理。" : "超限跳过本笔，不缩小金额；已有订单继续开奖。")), 1),
					p(y(x), {
						disabled: y(R),
						onClick: n[6] ||= (e) => V.value = void 0
					}, {
						default: b(() => [f(v(T("取消")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					p(y(x), {
						variant: "primary",
						disabled: y(R),
						onClick: Ye
					}, {
						default: b(() => [f(v(T("保存配置")), 1)]),
						_: 1
					}, 8, ["disabled"])
				]),
				default: b(() => [V.value ? (h(), u("div", ke, [
					j.value ? (h(), u("p", Ae, v(T(j.value)), 1)) : l("", !0),
					V.value.caps.enabled ? l("", !0) : (h(), u("p", je, v(T("上级或本级未开放")), 1)),
					d("div", Me, [(h(!0), u(o, null, _(qe.value, (e) => (h(), u("div", {
						key: e.key,
						class: "mm-copy-settings-field"
					}, [
						d("span", null, v(T(e.label)), 1),
						e.key === "on" ? (h(), c(y(fe), {
							key: 0,
							"model-value": H.value.on,
							options: I(["开启", "关闭"]),
							disabled: y(R) || e.locked,
							"aria-label": T(e.label),
							"onUpdate:modelValue": n[5] ||= (e) => H.value.on = String(e)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label"
						])) : (h(), c(y(ue), {
							key: 1,
							modelValue: H.value[e.key],
							"onUpdate:modelValue": (t) => H.value[e.key] = t,
							disabled: y(R),
							"aria-label": T(e.label),
							placeholder: V.value.play === "CONTRACT" && e.key === "symbolCap" ? T("不额外限制") : void 0
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"disabled",
							"aria-label",
							"placeholder"
						])),
						e.hint ? (h(), u("small", Ne, v(T(e.hint)), 1)) : l("", !0),
						e.key === "maxLeverage" ? (h(), u("small", Pe, v(T("最高")) + " " + v(V.value.caps.maxLeverage) + "x", 1)) : l("", !0),
						e.key === "maxOrder" && V.value.caps.singleLimit ? (h(), u("small", Fe, v(T("上限")) + " " + v(V.value.caps.singleLimit) + " U", 1)) : l("", !0),
						e.key === "symbolCap" && V.value.caps.openLimit ? (h(), u("small", Ie, v(T("上限")) + " " + v(V.value.caps.openLimit) + " U", 1)) : l("", !0)
					]))), 128)), y(r)(C[V.value.play]) ? (h(), u("fieldset", Le, [
						d("legend", null, v(T("可跟单周期")), 1),
						(h(!0), u(o, null, _(V.value.caps.periods, (e) => (h(), c(y(se), {
							key: e,
							"model-value": U.value.includes(e),
							disabled: y(R),
							"onUpdate:modelValue": (t) => U.value = t ? [...U.value, e] : U.value.filter((t) => t !== e)
						}, {
							default: b(() => [f(v(Y(V.value.play, e)) + " (≤" + v(V.value.periodLimits[e]) + " U)", 1)]),
							_: 2
						}, 1032, [
							"model-value",
							"disabled",
							"onUpdate:modelValue"
						]))), 128)),
						d("small", null, v(T("只选择原玩法已有的周期，至少保留一个。")), 1)
					])) : l("", !0)])
				])) : l("", !0)]),
				_: 1
			}, 8, [
				"subtitle",
				"model-value",
				"title"
			])
		], 2));
	}
}), [["__scopeId", "data-v-e062a9d0"]]);
//#endregion
export { C as default };

//# sourceMappingURL=ProductSettings-BNDy8w01.js.map