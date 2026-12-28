import { i as e, u as t } from "./Loading-D9ewRv2b.js";
import { t as n } from "./settings-layout.css_vue_type_style_index_0_src_true_lang-3RYHhVun.js";
import { t as r } from "./management-3rF_NjUk.js";
import { a as i, i as a, o, t as ee } from "./settings-catalog-BZtDiCEJ.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createTextVNode as p, createVNode as m, defineComponent as h, normalizeClass as te, onActivated as ne, onDeactivated as re, onMounted as ie, openBlock as g, ref as _, renderList as v, toDisplayString as y, unref as b, watch as ae, withCtx as x } from "vue";
import { MmAlert as oe, MmButton as S, MmCheckbox as se, MmDialog as ce, MmIcon as le, MmInput as ue, MmLoading as de, MmProTable as fe, MmSelect as pe } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/ProductSettings.vue?vue&type=script&setup=true&lang.ts
var me = {
	key: 0,
	role: "alert"
}, he = {
	key: 1,
	role: "status"
}, ge = {
	key: 2,
	role: "alert"
}, _e = { key: 0 }, ve = {
	key: 1,
	class: "copy-pair"
}, ye = ["src"], be = {
	key: 1,
	class: "asset-mark",
	"aria-hidden": "true"
}, xe = {
	key: 0,
	class: "mm-copy-settings-editor"
}, Se = {
	key: 0,
	role: "alert"
}, Ce = { class: "mm-copy-settings-fields" }, we = { key: 2 }, Te = {
	key: 0,
	class: "copy-coin-periods"
}, Ee = { class: "copy-coin-footer" }, C = "copy-products", w = /*#__PURE__*/ e(/* @__PURE__ */ h({
	__name: "ProductSettings",
	props: {
		host: {},
		symbolIcon: { type: Function },
		load: { type: Function },
		save: { type: Function }
	},
	setup(e) {
		let h = e, w = {
			CONTRACT: "合约",
			UP_DOWN: a[0],
			HIGH_LOW: a[1],
			GRID: a[2]
		}, { locale: T } = t(), E = (e) => T.value === "en-US" ? o(e) : e, D = _("合约"), O = _("全部玩法"), k = _(""), A = _("全部状态"), j = _(""), M = _(""), N = _({}), P = _(1), F = _(20), De = c(() => [
			{
				key: "business",
				type: "segmented",
				label: E("业务"),
				width: 108,
				defaultValue: "合约",
				options: L(["合约", "预测"])
			},
			...D.value === "预测" ? [{
				key: "game",
				type: "select",
				label: E("预测玩法"),
				width: 150,
				clearable: !1,
				defaultValue: "全部玩法",
				options: [{
					value: "全部玩法",
					label: T.value === "en-US" ? "All prediction games" : "全部预测玩法"
				}, ...L(a)]
			}] : [],
			{
				key: "keyword",
				type: "keyword",
				label: E("搜索币种"),
				width: 165
			},
			{
				key: "status",
				type: h.host === "platform" ? "segmented" : "select",
				label: E("跟单状态"),
				width: 165,
				clearable: !1,
				defaultValue: "全部状态",
				options: [{
					value: "全部状态",
					label: E(h.host === "platform" ? "全部" : "全部跟单状态")
				}, ...L(["开启", "关闭"])]
			}
		]);
		function I(e) {
			N.value = e, D.value = e.business === "预测" ? "预测" : "合约", O.value = String(e.game || "全部玩法"), A.value = String(e.status || "全部状态"), k.value = String(e.keyword || ""), P.value = 1;
		}
		function L(e = []) {
			return e.map((e) => ({
				value: e,
				label: E(e)
			}));
		}
		let Oe = (e) => e.map(([e, t]) => ({
			key: e,
			title: E(t)
		})), ke = c(() => Oe([
			["symbol", "币种"],
			...D.value === "预测" ? [["product", "预测玩法"]] : [],
			["periodText", "开放周期"],
			...D.value === "合约" ? [["maxLeverage", "最高跟单杠杆"]] : [],
			["maxOrder", D.value === "合约" ? "单笔保证金上限(U)" : "单笔下注上限(U)"],
			["symbolCap", D.value === "合约" ? "单合约保证金上限(U)" : "单币种未开奖上限(U)"],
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
		}))), R = _({
			key: "",
			order: null
		}), Ae = c(() => new Intl.Collator(T.value, { numeric: !0 })), { busy: z, submit: je } = r(), B = _(), V = _(!1), H = _(), U = _({}), W = _([]), G = 0, K = !1, q = c(() => V.value || z.value);
		function J(e) {
			return !!h.save && !!B.value?.canWrite && e.writable;
		}
		async function Y(e) {
			let t = ++G;
			M.value = j.value = "", V.value = !0, H.value = void 0, e !== B.value?.target && (P.value = 1);
			try {
				let n = await h.load(C, e);
				if (!n?.target || !Array.isArray(n.products) || e && e !== n.target) throw Error();
				let { target: r, products: i, errors: a, canWrite: o } = n;
				t === G && (B.value = {
					target: r,
					products: i,
					errors: a,
					canWrite: o
				});
			} catch {
				t === G && (B.value = void 0, M.value = "币种目录读取失败，请重试");
			} finally {
				t === G && (V.value = !1);
			}
		}
		ie(() => Y()), re(() => {
			K = !0, G++, H.value = void 0, B.value = void 0;
		}), ne(() => {
			K && (K = !1, Y());
		});
		function X(e, t) {
			let n = e === "UP_DOWN" ? t - 30 : t, r = n > 0 && n % 60 == 0;
			return T.value === "en-US" ? r ? n / 60 + " min" : n + " s" : r ? n / 60 + "分钟" : n + "秒";
		}
		function Me(e) {
			if (!e) return "—";
			let [t, n] = String(e).split(".");
			return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (n ? "." + n : "");
		}
		function Z(e) {
			let [t, n = ""] = String(e || "").split(".");
			return t.padStart(20, "0") + n.padEnd(18, "0");
		}
		let Q = c(() => {
			let e = k.value.trim().toUpperCase(), t = (B.value?.products ?? []).map((e) => {
				let t = w[e.play], n = e.values, r = i(t) ? n.periods.map((t) => X(e.play, t)).join(" / ") || "—" : t === "合约" ? "永续合约" : "原玩法时间窗";
				return {
					id: e.section,
					row: e,
					product: t,
					symbol: e.pair,
					periodText: r,
					maxLeverage: n.maxLeverage,
					maxOrder: n.singleLimit,
					symbolCap: n.openLimit,
					updatedAt: e.updatedAt,
					on: n.enabled ? "开启" : "关闭"
				};
			}).filter((t) => (D.value === "合约" ? t.product === "合约" : t.product !== "合约" && (O.value === "全部玩法" || O.value === t.product)) && (t.symbol.toUpperCase().includes(e) || t.row.symbol.includes(e)) && (A.value === "全部状态" || t.on === A.value)), { key: n, order: r } = R.value;
			if (!r) return t;
			let a = (e) => ["maxOrder", "symbolCap"].includes(n) ? Z(e) : String(e ?? "");
			return t.sort((e, t) => Ae.value.compare(a(e[n]), a(t[n])) * (r === "asc" ? 1 : -1));
		});
		ae([Q, F], () => {
			P.value = Math.min(P.value, Math.max(1, Math.ceil(Q.value.length / F.value)));
		});
		function Ne(e) {
			R.value = e, P.value = 1;
		}
		let Pe = c(() => Q.value.slice((P.value - 1) * F.value, P.value * F.value)), Fe = c(() => ee(w[H.value?.play ?? ""], [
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
		function Ie(e) {
			if (q.value || !J(e)) return;
			let t = e.values;
			j.value = M.value = "", U.value = {
				on: t.enabled ? "开启" : "关闭",
				maxLeverage: String(t.maxLeverage ?? ""),
				maxOrder: t.singleLimit ?? "",
				symbolCap: t.openLimit ?? ""
			}, W.value = t.periods.filter((t) => e.caps.periods.includes(t)), H.value = e;
		}
		async function $(e, t) {
			if (!J(e) || !h.save || q.value || !B.value?.target) return;
			j.value = M.value = "";
			let { target: n } = B.value;
			if (t.enabled && (e.caps.enabled ? i(w[e.play]) && !t.periods.length ? M.value = "请至少开放一个原玩法周期" : !t.singleLimit || (e.play === "CONTRACT" ? !t.maxLeverage : !t.openLimit) ? M.value = "请先补全币种配置" : e.play !== "CONTRACT" && Z(t.openLimit) < Z(t.singleLimit) && (M.value = "未开奖金额上限不能低于单笔下注上限") : M.value = "上级或本级未开放", M.value)) return;
			let r = G, a = await je(h.save, C, {
				target: n,
				section: e.section,
				version: e.version,
				changes: t
			});
			if (r === G) {
				if (!a) {
					M.value = "保存失败，请检查权限、版本和限制后刷新";
					return;
				}
				await Y(n), B.value?.target === n && (j.value = "保存成功");
			}
		}
		function Le() {
			let e = H.value;
			if (!e) return;
			let t = U.value;
			if (t.maxLeverage && !/^[1-9]\d{0,9}$/.test(t.maxLeverage)) {
				M.value = "杠杆须为正整数";
				return;
			}
			$(e, {
				enabled: t.on === "开启",
				singleLimit: t.maxOrder.trim() || null,
				openLimit: t.symbolCap.trim() || null,
				maxLeverage: t.maxLeverage ? Number(t.maxLeverage) : null,
				periods: [...W.value].sort((e, t) => e - t)
			});
		}
		function Re(e) {
			if (!e.updatedAt) {
				Ie(e);
				return;
			}
			$(e, {
				...e.values,
				enabled: !e.values.enabled
			});
		}
		return (t, r) => (g(), d("section", { class: te(["mm-copy-settings copy-products", { "copy-config-platform": e.host === "platform" }]) }, [B.value ? (g(), l(b(fe), {
			"keep-empty-header": "",
			class: "copy-full-list",
			"fill-height": "",
			key: C,
			"aria-label": E("币种配置"),
			loading: V.value,
			columns: ke.value,
			data: Pe.value,
			sort: R.value,
			onSortChange: Ne,
			"row-key": "id",
			total: Q.value.length,
			"query-fields": De.value,
			filters: N.value,
			"onUpdate:filters": I,
			onQuery: I,
			onReset: I,
			"columns-configurable": !1,
			"filter-drawer": !1,
			refreshable: !0,
			onRefresh: r[1] ||= (e) => !q.value && Y(B.value.target),
			"auto-refreshable": !1,
			"current-page": P.value,
			"onUpdate:currentPage": r[2] ||= (e) => P.value = e,
			"page-size": F.value,
			"onUpdate:pageSize": r[3] ||= (e) => F.value = e,
			"empty-text": E(B.value.products.length ? "没有符合筛选条件的币种" : "暂无可用币种")
		}, {
			"toolbar-actions": x(() => [
				B.value.errors.length ? (g(), d("span", me, y(B.value.errors.map((e) => w[e]).join("、")) + " " + y(E("目录不可用")), 1)) : u("", !0),
				j.value ? (g(), d("span", he, y(E(j.value)), 1)) : u("", !0),
				M.value && !H.value ? (g(), d("span", ge, y(E(M.value)), 1)) : u("", !0)
			]),
			"cell-symbol": x(({ row: t }) => [e.host === "merchant" ? (g(), d("strong", _e, y(t.row.symbol), 1)) : (g(), d("div", ve, [
				e.symbolIcon?.(t.row.symbol) ? (g(), d("img", {
					key: 0,
					src: e.symbolIcon(t.row.symbol),
					alt: ""
				}, null, 8, ye)) : (g(), d("span", be, y(t.symbol[0]), 1)),
				f("strong", null, y(t.symbol.split("/")[0]), 1),
				f("small", null, "/" + y(t.symbol.split("/")[1]), 1)
			]))]),
			"cell-periodText": x(({ value: e }) => [p(y(E(String(e))), 1)]),
			"cell-maxLeverage": x(({ value: e }) => [p(y(e ? e + "x" : "—"), 1)]),
			"cell-maxOrder": x(({ value: e }) => [p(y(Me(e)), 1)]),
			"cell-symbolCap": x(({ row: e, value: t }) => [p(y(t ? Me(t) : e.product === "合约" ? E("未额外限制") : "—"), 1)]),
			"cell-updatedAt": x(({ value: e }) => [p(y(e ? new Date(String(e)).toLocaleString(b(T), { hour12: !1 }) : "—"), 1)]),
			"cell-on": x(({ row: e }) => [m(n, {
				t: E,
				value: e.on,
				label: e.symbol + " " + e.product + " " + E("跟单状态"),
				disabled: q.value || !J(e.row),
				onChange: (t) => Re(e.row)
			}, null, 8, [
				"value",
				"label",
				"disabled",
				"onChange"
			])]),
			"cell-action": x(({ row: e }) => [m(b(S), {
				size: "sm",
				"icon-only": "",
				title: E("配置"),
				"aria-label": E("配置") + " " + e.symbol + " " + e.product,
				disabled: q.value || !J(e.row),
				onClick: (t) => Ie(e.row)
			}, {
				icon: x(() => [m(b(le), {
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
			"loading",
			"columns",
			"data",
			"sort",
			"total",
			"query-fields",
			"filters",
			"current-page",
			"page-size",
			"empty-text"
		])) : (g(), d(s, { key: 0 }, [V.value ? (g(), l(b(de), {
			key: 0,
			text: E("正在读取币种目录")
		}, null, 8, ["text"])) : (g(), d(s, { key: 1 }, [m(b(oe), {
			type: "error",
			closable: !1,
			title: E(M.value)
		}, null, 8, ["title"]), m(b(S), { onClick: r[0] ||= (e) => Y() }, {
			default: x(() => [p(y(E("重试")), 1)]),
			_: 1
		})], 64))], 64)), m(b(ce), {
			"overlay-class": "copy-coin-overlay",
			"panel-class": "copy-coin-dialog",
			subtitle: H.value && E(H.value.play === "CONTRACT" ? "只设置该合约的新增限制" : H.value.play === "GRID" ? "沿用原格子的价格区间和时间窗" : "只设置当前游戏、当前币种的新增限制"),
			"model-value": !!H.value,
			title: H.value && H.value.symbol + " · " + w[H.value.play] + "带单规则",
			width: 620,
			"onUpdate:modelValue": r[6] ||= (e) => !b(z) && !e && (H.value = void 0)
		}, {
			footer: x(() => [
				f("small", Ee, y(E(H.value?.play === "CONTRACT" ? "仅影响新增交易，已有仓位继续处理。" : "超限跳过本笔，不缩小金额；已有订单继续开奖。")), 1),
				m(b(S), {
					disabled: b(z),
					onClick: r[5] ||= (e) => H.value = void 0
				}, {
					default: x(() => [p(y(E("取消")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				m(b(S), {
					variant: "primary",
					disabled: b(z),
					onClick: Le
				}, {
					default: x(() => [p(y(E("保存配置")), 1)]),
					_: 1
				}, 8, ["disabled"])
			]),
			default: x(() => [H.value ? (g(), d("div", xe, [M.value ? (g(), d("p", Se, y(E(M.value)), 1)) : u("", !0), f("div", Ce, [(g(!0), d(s, null, v(Fe.value, (e) => (g(), d("div", {
				key: e.key,
				class: "mm-copy-settings-field"
			}, [
				f("span", null, y(E(e.label)), 1),
				e.key === "on" ? (g(), l(b(pe), {
					key: 0,
					"model-value": U.value.on,
					options: L(["开启", "关闭"]),
					disabled: b(z) || e.locked,
					"aria-label": E(e.label),
					"onUpdate:modelValue": r[4] ||= (e) => U.value.on = String(e)
				}, null, 8, [
					"model-value",
					"options",
					"disabled",
					"aria-label"
				])) : (g(), l(b(ue), {
					key: 1,
					modelValue: U.value[e.key],
					"onUpdate:modelValue": (t) => U.value[e.key] = t,
					disabled: b(z),
					"aria-label": E(e.label),
					placeholder: H.value.play === "CONTRACT" && e.key === "symbolCap" ? E("不额外限制") : void 0
				}, null, 8, [
					"modelValue",
					"onUpdate:modelValue",
					"disabled",
					"aria-label",
					"placeholder"
				])),
				e.hint ? (g(), d("small", we, y(E(e.hint)), 1)) : u("", !0)
			]))), 128)), b(i)(w[H.value.play]) ? (g(), d("fieldset", Te, [
				f("legend", null, y(E("可跟单周期")), 1),
				(g(!0), d(s, null, v(H.value.caps.periods, (e) => (g(), l(b(se), {
					key: e,
					"model-value": W.value.includes(e),
					disabled: b(z),
					"onUpdate:modelValue": (t) => W.value = t ? [...W.value, e] : W.value.filter((t) => t !== e)
				}, {
					default: x(() => [p(y(X(H.value.play, e)), 1)]),
					_: 2
				}, 1032, [
					"model-value",
					"disabled",
					"onUpdate:modelValue"
				]))), 128)),
				f("small", null, y(E("只选择原玩法已有的周期，至少保留一个。")), 1)
			])) : u("", !0)])])) : u("", !0)]),
			_: 1
		}, 8, [
			"subtitle",
			"model-value",
			"title"
		])], 2));
	}
}), [["__scopeId", "data-v-ada0caf7"]]);
//#endregion
export { w as default };

//# sourceMappingURL=ProductSettings-D9-WlM0G.js.map