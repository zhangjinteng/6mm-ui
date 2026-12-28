import { _ as e } from "./_plugin-vue_export-helper-sov_keps.js";
import { t } from "./settings-layout.css_vue_type_style_index_0_src_true_lang-fGW8j9VL.js";
import { a as n, c as r, i, l as a, n as o, o as s, r as c, s as l, t as u } from "./settings-model-DaBPAup8.js";
import { a as d, i as f, n as p, o as m, r as h, t as g } from "./settings-catalog-BZtDiCEJ.js";
import { Fragment as _, computed as v, createBlock as y, createCommentVNode as b, createElementBlock as x, createElementVNode as S, createSlots as C, createTextVNode as w, createVNode as T, defineComponent as E, mergeProps as D, normalizeClass as O, onDeactivated as k, openBlock as A, ref as j, renderList as M, toDisplayString as N, unref as P, watch as ee, withCtx as F } from "vue";
import { MmButton as I, MmCheckbox as L, MmDialog as R, MmIcon as te, MmInputNumber as z, MmProTable as ne, MmSegmented as re, MmSelect as ie, MmTable as B, MmTag as V } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/PlayerSettings.vue?vue&type=script&setup=true&lang.ts
var H = { class: "copy-player-config copy-config-form" }, ae = { class: "copy-config-head" }, U = {
	key: 1,
	role: "status"
}, W = { class: "copy-player-panels" }, oe = {
	key: 0,
	class: "copy-config-section"
}, G = { class: "copy-config-grid" }, se = {
	key: 0,
	class: "copy-config-field"
}, ce = { key: 3 }, le = {
	key: 2,
	class: "copy-player-summary"
}, K = { key: 0 }, ue = /* @__PURE__ */ E({
	__name: "PlayerSettings",
	props: {
		settings: {},
		t: { type: Function }
	},
	setup(e) {
		let n = e, r = j("合约"), i = j(f[0]), o = ["leader", "follower"], s = {
			leader: "带单员配置",
			follower: "跟单用户配置"
		}, c = v(() => r.value === "预测" ? i.value : "合约"), l = v(() => n.settings.frontendGroups(r.value, c.value)), u = (e) => [
			"platform/copy-frontend-settings",
			c.value,
			e
		].join("/"), d = j({
			leader: {},
			follower: {}
		}), p = (e) => l.value.filter((t) => (t.panel ?? (t.title === s.leader ? "leader" : "follower")) === e), m = (e) => p(e).flatMap((e) => e.fields), h = (e = []) => e.map((e) => ({
			value: e,
			label: n.t(e)
		})), g = j(""), C = j(!1), E = v(() => n.settings.symbolsFor?.(c.value) ?? n.settings.symbols), D = v(() => (d.value.follower.symbols || "").split(",").filter(Boolean)), O = v(() => n.settings.demo?.current(r.value, d.value.follower.fund)), k = v(() => n.settings.demo?.leaderActive(r.value)), R = v(() => n.settings.load("platform/copy-rules/共用", n.settings.businessGroups.flatMap((e) => e.fields)));
		function te() {
			for (let e of o) d.value[e] = n.settings.load(u(e), m(e));
			g.value = "";
		}
		ee([c, () => n.settings], te, { immediate: !0 });
		let ne = v(() => n.settings.load(u("leader"), m("leader")));
		function B(e, t) {
			let n = ne.value;
			return e === "follower" && n.force === "开启" && n["rec_" + t.key] != null && n["rec_" + t.key] !== "";
		}
		function V(e, t) {
			return e === "follower" && t.key === "budget" && d.value.follower.fund === "模拟跟单" ? R.value.trialBudget : B(e, t) ? ne.value["rec_" + t.key] : d.value[e][t.key] ?? "";
		}
		function ue(e, t) {
			d.value.follower.symbols = (t ? [.../* @__PURE__ */ new Set([...D.value, e])] : D.value.filter((t) => t !== e)).join(",");
		}
		async function q(e, t = !1) {
			if (!n.settings.save || C.value) return;
			let i = { ...d.value[e] }, o = m(e).filter((e) => !e.when || i[e.when[0]] === e.when[1]);
			for (let t of o) i[t.key] = V(e, t);
			if (g.value = e === "follower" && !i.fund ? "请选择资金方式" : a(o, i), e === "follower" && !g.value && (i.fund ? i.fund === "模拟跟单" && R.value.trialEnabled === "关闭" ? g.value = "模拟跟单设置已关闭新建项目" : i.fund === "真实跟单" && +i.budget < +n.settings.load(u("leader"), m("leader")).minimum ? g.value = "投入金额不能低于带单员设置的最低跟单金额" : i.range === "手动选择" && !D.value.length && (g.value = "请选择跟随交易对") : g.value = "请选择资金方式"), g.value) return;
			let s = r.value, l = c.value;
			C.value = !0;
			try {
				await n.settings.save({ [u(e)]: i }), t && await n.settings.demo?.start(s, l, i), l === c.value && (g.value = "保存成功");
			} catch {
				g.value = "保存失败";
			} finally {
				C.value = !1;
			}
		}
		return (n, a) => (A(), x("section", H, [
			S("header", ae, [S("div", null, [S("h2", null, [w(N(e.t("前端配置演示")), 1), r.value === "预测" ? (A(), x(_, { key: 0 }, [w(" · " + N(e.t(r.value)), 1)], 64)) : b("", !0)]), S("p", null, N(e.t("演示带单员与跟单用户的配置，资金和订单仅用于演示。")), 1)]), T(P(re), {
				"model-value": r.value,
				options: h(["合约", "预测"]),
				"aria-label": e.t("业务"),
				"onUpdate:modelValue": a[0] ||= (e) => r.value = e === "预测" ? "预测" : "合约"
			}, null, 8, [
				"model-value",
				"options",
				"aria-label"
			])]),
			r.value === "预测" ? (A(), y(P(re), {
				key: 0,
				"model-value": i.value,
				options: h(P(f)),
				"aria-label": e.t("预测玩法"),
				"onUpdate:modelValue": a[1] ||= (e) => i.value = String(e)
			}, null, 8, [
				"model-value",
				"options",
				"aria-label"
			])) : b("", !0),
			g.value ? (A(), x("p", U, N(e.t(g.value)), 1)) : b("", !0),
			S("div", W, [(A(), x(_, null, M(o, (n) => S("section", {
				key: n,
				class: "copy-player-panel"
			}, [
				S("h3", null, N(e.t(s[n])), 1),
				n === "leader" && e.settings.demo ? (A(), x("div", oe, [
					S("h4", null, N(e.t("带单状态")), 1),
					S("span", null, N(e.t(k.value ? "带单中" : "已暂停")), 1),
					T(P(I), {
						size: "sm",
						disabled: C.value,
						onClick: a[2] ||= (t) => e.settings.demo.setLeaderActive(r.value, !k.value)
					}, {
						default: F(() => [w(N(e.t(k.value ? "暂停带单" : "恢复带单")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])) : b("", !0),
				(A(!0), x(_, null, M(p(n), (r) => (A(), x("div", {
					key: r.title,
					class: "copy-config-section"
				}, [S("h4", null, N(e.t(r.title)), 1), S("div", G, [(A(!0), x(_, null, M(r.fields, (r) => (A(), x(_, { key: r.key }, [!r.when || d.value[n][r.when[0]] === r.when[1] ? (A(), x("div", se, [
					S("strong", null, N(e.t(r.label)), 1),
					r.kind === "switch" ? (A(), y(t, {
						key: 0,
						label: e.t(r.label),
						value: V(n, r),
						disabled: C.value || B(n, r) || r.locked || !e.settings.save,
						t: e.t,
						onChange: (e) => d.value[n][r.key] = e
					}, null, 8, [
						"label",
						"value",
						"disabled",
						"t",
						"onChange"
					])) : r.kind === "choice" ? (A(), y(P(ie), {
						key: 1,
						"aria-label": e.t(r.label),
						placeholder: r.key === "fund" ? e.t("请选择资金方式") : void 0,
						options: h(r.options),
						"model-value": V(n, r),
						disabled: C.value || B(n, r) || r.locked || !e.settings.save,
						"onUpdate:modelValue": (e) => d.value[n][r.key] = String(e)
					}, null, 8, [
						"aria-label",
						"placeholder",
						"options",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					])) : (A(), y(P(z), {
						key: 2,
						"aria-label": e.t(r.label),
						controls: !1,
						min: r.min,
						max: r.max,
						step: r.step,
						"model-value": V(n, r) === "" ? null : Number(V(n, r)),
						disabled: C.value || B(n, r) || r.locked || !e.settings.save || r.key === "budget" && d.value.follower.fund === "模拟跟单",
						"onUpdate:modelValue": (e) => d.value[n][r.key] = String(e ?? "")
					}, null, 8, [
						"aria-label",
						"min",
						"max",
						"step",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					])),
					r.hint ? (A(), x("small", ce, N(e.t(r.hint)), 1)) : b("", !0),
					r.key === "range" && d.value.follower.range === "手动选择" ? (A(!0), x(_, { key: 4 }, M(E.value, (t) => (A(), y(P(L), {
						key: t,
						label: t,
						"model-value": D.value.includes(t),
						disabled: C.value || !e.settings.save,
						"onUpdate:modelValue": (e) => ue(t, !!e)
					}, null, 8, [
						"label",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					]))), 128)) : b("", !0)
				])) : b("", !0)], 64))), 128))])]))), 128)),
				S("footer", null, [
					S("small", null, N(e.t("仅保存本页演示配置")), 1),
					T(P(I), {
						disabled: C.value || !e.settings.save,
						onClick: (e) => q(n)
					}, {
						default: F(() => [w(N(e.t(n === "leader" ? "保存带单员配置" : "保存跟单用户配置")), 1)]),
						_: 2
					}, 1032, ["disabled", "onClick"]),
					n === "follower" && e.settings.demo ? (A(), y(P(I), {
						key: 0,
						variant: "primary",
						disabled: !k.value || !!O.value || C.value || R.value.enabled === "关闭" || !e.settings.save,
						onClick: (e) => q(n, !0)
					}, {
						default: F(() => [w(N(e.t("确认开始跟单")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : b("", !0)
				])
			])), 64))]),
			e.settings.demo ? (A(), x("section", le, [
				S("h3", null, N(e.t("我的跟单")), 1),
				S("small", null, N(e.t("仅跟随后续新信号")), 1),
				O.value ? (A(), x("p", K, N(e.t(O.value.fund)) + " · " + N(O.value.budget) + " U · " + N(e.t(O.value.product)), 1)) : b("", !0)
			])) : b("", !0)
		]));
	}
}), q = { class: "copy-config-form" }, de = { class: "copy-config-head" }, fe = {
	key: 0,
	class: "copy-config-actions"
}, pe = { "aria-live": "polite" }, me = {
	key: 0,
	role: "alert"
}, he = {
	key: 1,
	role: "status"
}, ge = { class: "copy-config-body" }, J = {
	key: 0,
	class: "copy-config-section"
}, _e = { class: "copy-config-grid" }, ve = { class: "copy-grade-scope" }, ye = { class: "copy-config-section" }, be = { class: "copy-config-section" }, Y = "platform/grade/common", xe = /* @__PURE__ */ E({
	__name: "GradeSettings",
	props: {
		host: {},
		settings: {},
		t: { type: Function }
	},
	setup(e) {
		let t = e, r = ["合约", "预测"], o = j("合约"), s = v(() => t.host === "platform"), l = j({}), u = j({}), d = (e) => "platform/grade/" + e, f = (e) => t.host + "/grade-rates/" + e, p = j(!1), m = j(""), h = j("");
		function g(e) {
			return i.map((t, r) => n("rate" + r, t + "实际分润比例（%）", "", 0, Number(e["cap" + r]), .1));
		}
		function E() {
			let e = {};
			s.value && (e[Y] = t.settings.load(Y, t.settings.gradeCommonFields));
			for (let n of r) {
				let r = t.settings.load(d(n), t.settings.gradeFields(n));
				e[d(n)] = r, e[f(n)] = t.settings.load(f(n), g(r));
			}
			l.value = e, u.value = Object.fromEntries(Object.entries(e).map(([e, t]) => [e, { ...t }])), h.value = "", m.value = "";
		}
		ee(() => [t.settings, t.host], () => {
			o.value = "合约", E();
		}, { immediate: !0 });
		let O = v(() => Object.fromEntries(Object.entries(u.value).filter(([e, t]) => Object.keys(t).some((n) => t[n] !== l.value[e][n])))), k = v(() => Object.keys(O.value).length > 0), L = v(() => Object.fromEntries([...t.settings.gradeFields(o.value), ...g(u.value[d(o.value)])].map((e) => [e.key, e]))), R = i.map((e, t) => ({
			name: e,
			i: t
		})), te = [
			"volume",
			"equity",
			"count",
			"extra",
			"cap",
			"rate"
		], ne = v(() => [
			"等级",
			o.value === "合约" ? "7天成交额（U）" : "7天已结算下注额（U）",
			"用户总权益（U）",
			"或跟单人数",
			"额外名额",
			"平台分润上限（%）",
			"所属实际比例（%）"
		].map((e, n) => ({
			key: ["name", ...te][n],
			title: t.t(e),
			width: n === 0 ? 88 : 145
		}))), ie = v(() => [
			"账户总权益区间（U）",
			"资金档位起点（U）",
			"基础跟单名额"
		].map((e, n) => ({
			key: [
				"range",
				"start",
				"seats"
			][n],
			title: t.t(e)
		})));
		function V(e, n, r = !1) {
			let i = u.value[e][n.key];
			return {
				modelValue: i?.trim() ? Number(i) : null,
				min: n.min,
				max: n.max,
				step: n.step,
				controls: !1,
				disabled: r || !!n.locked || !t.settings.save || p.value,
				"aria-label": t.t(n.label)
			};
		}
		async function H() {
			if (!(p.value || !t.settings.save || !k.value)) {
				h.value = "", m.value = "", O.value[Y] && (h.value = a(t.settings.gradeCommonFields, u.value[Y]));
				for (let e of r) {
					if (h.value || !(O.value[d(e)] || O.value[f(e)])) continue;
					let n = u.value[d(e)], r = O.value[d(e)] && (a(t.settings.gradeFields(e), n) || c(n)) || a(g(n), u.value[f(e)]);
					r && (o.value = e, h.value = r);
				}
				if (!h.value) {
					p.value = !0;
					try {
						let e = Object.fromEntries(Object.entries(O.value).map(([e, t]) => [e, { ...t }]));
						await t.settings.save(e), Object.assign(l.value, e), m.value = "保存成功";
					} catch {
						h.value = "保存失败";
					} finally {
						p.value = !1;
					}
				}
			}
		}
		return (t, n) => (A(), x("section", q, [
			S("header", de, [S("div", null, [S("h2", null, N(e.t("带单员等级")), 1), S("p", null, N(e.t(s.value ? "降级与资格规则共用；合约、预测分别配置名额和等级条件。" : "合约、预测分别配置名额和等级条件。")), 1)]), e.settings.save ? (A(), x("div", fe, [
				S("small", pe, N(e.t(k.value ? "有未保存的修改" : "没有未保存的修改")), 1),
				T(P(I), {
					size: "sm",
					disabled: p.value,
					onClick: E
				}, {
					default: F(() => [w(N(e.t("重置修改")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				T(P(I), {
					size: "sm",
					variant: "primary",
					disabled: p.value,
					onClick: H
				}, {
					default: F(() => [w(N(e.t("保存当前配置")), 1)]),
					_: 1
				}, 8, ["disabled"])
			])) : b("", !0)]),
			h.value ? (A(), x("p", me, N(e.t(h.value)), 1)) : b("", !0),
			m.value ? (A(), x("p", he, N(e.t(m.value)), 1)) : b("", !0),
			S("div", ge, [
				s.value ? (A(), x("section", J, [S("h3", null, N(e.t("降级与资格规则")), 1), S("div", _e, [(A(!0), x(_, null, M(e.settings.gradeCommonFields, (t) => (A(), x("label", { key: t.key }, [w(N(e.t(t.label)), 1), T(P(z), D({ size: "sm" }, { ref_for: !0 }, V(Y, t), { "onUpdate:modelValue": (e) => u.value[Y][t.key] = String(e ?? "") }), null, 16, ["onUpdate:modelValue"])]))), 128))])])) : b("", !0),
				T(P(re), {
					"aria-label": e.t("业务"),
					"model-value": o.value,
					options: r.map((t) => ({
						value: t,
						label: e.t(t + "配置")
					})),
					"onUpdate:modelValue": n[0] ||= (e) => o.value = e === "预测" ? "预测" : "合约"
				}, null, 8, [
					"aria-label",
					"model-value",
					"options"
				]),
				S("p", ve, N(e.t(o.value === "合约" ? "仅影响合约的基础名额、等级条件与奖励" : "仅影响预测的基础名额、等级条件与奖励")), 1),
				S("section", ye, [
					S("h3", null, N(e.t("资金对应基础名额")), 1),
					T(P(B), {
						columns: ie.value,
						data: P(R),
						"row-key": "i"
					}, C({
						"cell-range": F(({ row: t }) => [t.i === P(R).length - 1 ? (A(), x(_, { key: 0 }, [w(N(e.t("总权益")) + " ≥ " + N(u.value[d(o.value)]["start" + t.i]), 1)], 64)) : (A(), x(_, { key: 1 }, [w(N(u.value[d(o.value)]["start" + t.i]) + " ≤ " + N(e.t("总权益")), 1), t.i + 1 < P(R).length ? (A(), x(_, { key: 0 }, [w(" < " + N(u.value[d(o.value)]["start" + (t.i + 1)]), 1)], 64)) : b("", !0)], 64))]),
						_: 2
					}, [M(["start", "seats"], (e) => ({
						name: `cell-${e}`,
						fn: F(({ row: t }) => [L.value[e + t.i] ? (A(), y(P(z), D({
							key: 0,
							size: "sm"
						}, V(d(o.value), L.value[e + t.i], !s.value || t.i === 0), { "onUpdate:modelValue": (n) => u.value[d(o.value)][e + t.i] = String(n ?? "") }), null, 16, ["onUpdate:modelValue"])) : b("", !0)])
					}))]), 1032, ["columns", "data"]),
					S("small", null, N(e.t("总名额＝本业务基础名额＋本业务等级额外名额。最低资金档名额为0。")), 1)
				]),
				S("section", be, [
					S("h3", null, N(e.t("等级条件与额外奖励")), 1),
					T(P(B), {
						columns: ne.value,
						data: P(R),
						"row-key": "i"
					}, C({
						"cell-name": F(({ row: t }) => [w(N(e.t(t.name)), 1)]),
						_: 2
					}, [M(te, (e) => ({
						name: `cell-${e}`,
						fn: F(({ row: t }) => [L.value[e + t.i] ? (A(), y(P(z), D({
							key: 0,
							size: "sm"
						}, V(e === "rate" ? f(o.value) : d(o.value), L.value[e + t.i], !s.value && e !== "rate"), { "onUpdate:modelValue": (n) => u.value[e === "rate" ? f(o.value) : d(o.value)][e + t.i] = String(n ?? "") }), null, 16, ["onUpdate:modelValue"])) : b("", !0)])
					}))]), 1032, ["columns", "data"]),
					S("small", null, N(e.t("交易额必须达标；权益与人数满足一项即可，两项都填0表示不要求。模拟数据不计入评定。")), 1)
				])
			])
		]));
	}
}), Se = {
	key: 0,
	role: "status"
}, Ce = {
	key: 0,
	class: "copy-config-head"
}, we = { key: 0 }, Te = { key: 1 }, Ee = {
	key: 0,
	class: "copy-config-actions"
}, De = { "aria-live": "polite" }, Oe = {
	key: 1,
	role: "status",
	class: "notice"
}, ke = {
	key: 2,
	role: "alert",
	class: "error"
}, Ae = {
	key: 3,
	class: "copy-config-body"
}, je = { key: 0 }, Me = { class: "copy-config-grid" }, Ne = { key: 0 }, Pe = { key: 3 }, Fe = { key: 1 }, Ie = {
	key: 0,
	class: "copy-config-section"
}, Le = { class: "copy-pair" }, Re = ["src"], ze = { key: 1 }, Be = { class: "copy-tag-help" }, Ve = {
	key: 0,
	class: "mm-copy-settings-editor"
}, He = { key: 0 }, Ue = {
	key: 1,
	role: "alert",
	class: "error"
}, We = {
	key: 3,
	class: "mm-copy-settings-fields"
}, Ge = { key: 3 }, Ke = { key: 4 }, qe = {
	key: 0,
	class: "copy-coin-periods"
}, Je = {
	key: 0,
	class: "copy-coin-footer"
}, Ye = {
	key: 1,
	class: "copy-coin-footer"
}, Xe = /* @__PURE__ */ E({
	__name: "SettingsPreview",
	props: {
		host: {},
		data: {},
		page: {},
		authorized: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["navigate"],
	setup(n, { emit: i }) {
		let { locale: c } = e(), E = (e) => c.value === "en-US" ? m(e) : e, D = n, re = i, H = v(() => D.data.settings), ae = (e, t) => H.value.load(e, t), U = j(!1), W = v(() => u[D.page] ?? D.page), oe = v(() => D.authorized && s(D.host, W.value)), G = j("合约"), se = j("全部玩法"), ce = j(""), le = j("全部状态"), K = j(""), q = j(""), de = v(() => ["copy-display", "copy-products"].includes(W.value)), fe = v(() => W.value === "copy-frontend-settings"), pe = j({}), me = v(() => Object.keys(X.value).some((e) => X.value[e] !== pe.value[e])), he = j(!1), ge = j({}), J = j(1), _e = j(20), ve = v(() => [
			{
				key: "business",
				type: "segmented",
				label: E("业务"),
				width: 108,
				defaultValue: "合约",
				options: bt(["合约", "预测"])
			},
			...W.value === "copy-products" && G.value === "预测" ? [{
				key: "game",
				type: "select",
				label: E("预测玩法"),
				width: 128,
				clearable: !1,
				defaultValue: "全部玩法",
				options: bt(["全部玩法", ...f])
			}] : [],
			{
				key: "keyword",
				type: "keyword",
				label: E(W.value === "copy-products" ? "搜索币种" : "搜索标签名称"),
				width: 165
			},
			{
				key: "status",
				type: D.host === "platform" && W.value === "copy-products" ? "segmented" : "select",
				label: E(W.value === "copy-products" ? "跟单状态" : "标签开关"),
				width: 165,
				clearable: !1,
				defaultValue: "全部状态",
				options: [{
					value: "全部状态",
					label: E(W.value === "copy-display" ? "全部标签状态" : D.host === "platform" ? "全部" : "全部跟单状态")
				}, ...bt(["开启", "关闭"])]
			}
		]);
		function ye(e) {
			ge.value = e, G.value = e.business === "预测" ? "预测" : "合约", se.value = String(e.game || "全部玩法"), le.value = String(e.status || "全部状态"), ce.value = String(e.keyword || ""), J.value = 1;
		}
		function be(e) {
			return W.value === "copy-application-settings" ? e.fields.filter((t) => t.when && e.fields.some((e) => e.key === t.when[0] && e.kind === "switch")) : [];
		}
		function Y(e) {
			let t = be(e);
			return e.fields.filter((e) => !t.some((t) => t === e || t.when[0] === e.key));
		}
		let Xe = v(() => W.value === "copy-rules" ? H.value.businessGroups : W.value === "copy-application-settings" ? H.value.applicationGroups : []), Ze = v(() => Xe.value.flatMap((e) => e.fields)), Qe = v(() => [
			D.host,
			W.value,
			"共用"
		].join("/")), X = j({});
		function $e() {
			pe.value = { ...ae(Qe.value, Ze.value) }, X.value = { ...pe.value }, q.value = "";
		}
		function et(e) {
			return !H.value.save || !!e.locked || !!(e.when && X.value[e.when[0]] !== e.when[1]);
		}
		async function tt() {
			let e = H.value.save;
			if (!oe.value || !e || U.value) return;
			let t = { ...X.value };
			if (q.value = a(Ze.value.filter((e) => !et(e)), t), q.value) return;
			let n = Qe.value;
			U.value = !0;
			try {
				await e({ [n]: t }), n === Qe.value && (pe.value = t, K.value = "保存成功");
			} catch {
				n === Qe.value && (q.value = "保存失败");
			} finally {
				U.value = !1;
			}
		}
		let nt = (e) => e.map(([e, t]) => ({
			key: e,
			title: E(t)
		})), rt = (e) => "platform/tag/" + G.value + "/" + e, it = v(() => H.value.tags(G.value).map((e) => {
			let t = ae(rt(e.index), H.value.tagFields(e.index)), n = H.value.matches(G.value, e);
			return {
				...e,
				on: t.on,
				priority: t.priority,
				matched: n
			};
		}).filter((e) => (e.name.includes(ce.value.trim()) || E(e.name).toLowerCase().includes(ce.value.trim().toLowerCase())) && (le.value === "全部状态" || e.on === le.value)).sort((e, t) => e.priority - +t.priority)), at = v(() => (G.value === "合约" ? ["合约"] : se.value === "全部玩法" ? f : [se.value]).flatMap((e) => (H.value.symbolsFor?.(e) ?? H.value.symbols).map((t) => {
			let n = H.value.coinValues(e, t);
			return {
				id: e + t,
				product: e,
				symbol: t,
				...n,
				on: n.on,
				periodText: d(e) ? Object.keys(n).filter((e) => e.startsWith("period") && n[e] === "开启").map((e) => e.slice(6)).join(" / ") : e === "合约" ? "永续合约" : "原玩法时间窗"
			};
		})).filter((e) => e.symbol.toUpperCase().includes(ce.value.trim().toUpperCase()) && (le.value === "全部状态" || e.on === le.value))), ot = v(() => nt([
			["symbol", "币种"],
			...G.value === "预测" ? [["product", "预测玩法"]] : [],
			["periodText", "开放周期"],
			...G.value === "合约" ? [["maxLeverage", "最高跟单杠杆"]] : [],
			["maxOrder", G.value === "合约" ? "单笔保证金上限（U）" : "单笔下注上限（U）"],
			["symbolCap", G.value === "合约" ? "单合约保证金上限（U）" : "单币种未开奖上限（U）"],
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
		}))), st = v(() => nt([
			["name", "标签名称"],
			["period", "统计范围"],
			["rule", "固定判定条件"],
			["matched", "达标人数"],
			["priority", "显示排序"],
			["on", "标签开关"],
			["action", "操作"]
		]).map((e) => ({
			...e,
			width: e.key === "rule" ? 330 : e.key === "action" ? 56 : 125,
			align: e.key === "action" ? "center" : void 0,
			fixed: e.key === "action" ? "right" : void 0
		}))), ct = j({
			key: "",
			order: null
		}), lt = v(() => new Intl.Collator(c.value, { numeric: !0 })), ut = v(() => {
			if (W.value !== "copy-products") return it.value;
			let e = at.value, { key: t, order: n } = ct.value;
			return n ? [...e].sort((e, r) => lt.value.compare(String(e[t] ?? ""), String(r[t] ?? "")) * (n === "asc" ? 1 : -1)) : e;
		});
		function dt(e) {
			ct.value = e, J.value = 1;
		}
		let ft = v(() => ut.value.slice((J.value - 1) * _e.value, J.value * _e.value));
		async function pt(e, t, n) {
			let r = H.value.save;
			if (!r || U.value || H.value.coinFields(e, t).find((e) => e.key === "on")?.locked) return;
			let i = h(D.host, e, t), a = {
				...H.value.coinValues(e, t),
				on: n
			};
			if (q.value = p(a, e, ht(e, t)), !q.value) {
				U.value = !0;
				try {
					await r({ [i]: {
						...ae(i, []),
						on: n
					} });
				} catch {
					q.value = "保存失败";
				} finally {
					U.value = !1;
				}
			}
		}
		let Z = j(), Q = j({}), $ = j("");
		function mt(e, t) {
			!oe.value || !H.value.save && e.kind !== "matched" || (Q.value = t ? { ...t } : ae(e.scope, e.fields), $.value = "", Z.value = e, K.value = "");
		}
		function ht(e, t) {
			return d(e) ? H.value.coinFields(e, t).filter((e) => e.key.startsWith("period")) : [];
		}
		function gt(e, t) {
			let n = e === "合约" ? "只设置该合约的新增限制" : e === "预测网格" ? "沿用原格子的价格区间和时间窗" : "只设置当前游戏、当前币种的新增限制";
			mt({
				kind: "coin",
				title: t.replace("/", "") + " · " + e + "带单规则",
				scope: h(D.host, e, t),
				fields: g(e, H.value.coinFields(e, t)),
				periodFields: ht(e, t),
				product: e,
				symbol: t,
				hint: n
			}, H.value.coinValues(e, t));
		}
		async function _t() {
			let e = H.value.save, t = Z.value;
			if (!t || !e || U.value || !oe.value || t.kind === "matched") return;
			let n = { ...Q.value }, r = [...t.fields, ...t.periodFields ?? []], i = t.kind === "coin" && t.product === "合约" && !n.symbolCap?.trim();
			if ($.value = a(r.filter((e) => !(i && e.key === "symbolCap")), n), $.value || (t.kind === "coin" && ($.value = p(n, t.product, t.periodFields)), $.value)) return;
			let o = { [t.scope]: {
				...ae(t.scope, []),
				...Object.fromEntries(r.map((e) => [e.key, e.locked ? e.initial : n[e.key] ?? ""]))
			} };
			U.value = !0;
			try {
				await e(o), Z.value === t && (Z.value = void 0, K.value = "保存成功");
			} catch {
				Z.value === t && ($.value = "保存失败");
			} finally {
				U.value = !1;
			}
		}
		function vt(e, t = !1) {
			let n = it.value.find((t) => t.index === e);
			!n || D.host !== "platform" || mt({
				kind: t ? "matched" : "tag",
				title: n.name + (t ? " · 达标带单员" : " · 编辑标签"),
				scope: rt(e),
				fields: H.value.tagFields(e).map((e) => e.key === "on" ? {
					...e,
					label: "标签开关",
					hint: "关闭后不授予该标签，不影响交易和带单资格。"
				} : {
					...e,
					label: "显示排序",
					hint: "数值越小越靠前，范围0至999。"
				}),
				index: e,
				hint: t ? n.rule : G.value
			});
		}
		let yt = v(() => it.value.find((e) => e.index === Z.value?.index)?.matched ?? []);
		ee(() => [D.host, W.value], () => {
			he.value = !1, ye({}), K.value = "", q.value = "";
		}), ee([
			Qe,
			G,
			H,
			() => D.authorized
		], () => {
			$e(), K.value = "", Z.value = void 0;
		}, { immediate: !0 }), k(() => {
			Z.value = void 0;
		});
		function bt(e = []) {
			return e.map((e) => ({
				value: e,
				label: E(e)
			}));
		}
		function xt(e) {
			return e?.trim() ? Number(e) : null;
		}
		return (e, i) => oe.value ? fe.value ? (A(), y(ue, {
			key: 1,
			settings: H.value,
			t: E
		}, null, 8, ["settings"])) : W.value === "copy-grade-settings" ? (A(), y(xe, {
			key: 2,
			settings: H.value,
			host: n.host,
			t: E
		}, null, 8, ["settings", "host"])) : (A(), x("section", {
			key: 3,
			class: O(["mm-copy-settings", {
				"copy-config-form": !de.value,
				"copy-config-platform": n.host === "platform"
			}])
		}, [
			de.value ? b("", !0) : (A(), x("header", Ce, [S("div", null, [S("h2", null, N(E(P(l)[W.value])), 1), W.value === "copy-application-settings" ? (A(), x("p", we, N(E("申请与审核、重新申请共用；合约和预测分别设置申请条件。")), 1)) : W.value === "copy-rules" ? (A(), x("p", Te, N(E("管理总开关、真实跟单名额及模拟项目；修改后统一保存。")), 1)) : b("", !0)]), H.value.save ? (A(), x("div", Ee, [
				S("small", De, N(E(me.value ? "有未保存的修改" : "没有未保存的修改")), 1),
				T(P(I), {
					size: "sm",
					disabled: U.value,
					onClick: i[0] ||= (e) => {
						$e(), K.value = "";
					}
				}, {
					default: F(() => [w(N(E("重置修改")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				T(P(I), {
					size: "sm",
					variant: "primary",
					disabled: U.value,
					onClick: tt
				}, {
					default: F(() => [w(N(E("保存当前配置")), 1)]),
					_: 1
				}, 8, ["disabled"])
			])) : b("", !0)])),
			K.value ? (A(), x("p", Oe, N(E(K.value)), 1)) : b("", !0),
			q.value ? (A(), x("p", ke, N(E(q.value)), 1)) : b("", !0),
			de.value ? (A(), y(P(ne), {
				"keep-empty-header": "",
				class: "copy-full-list",
				"fill-height": "",
				key: W.value,
				"aria-label": E(P(l)[W.value]),
				columns: W.value === "copy-products" ? ot.value : st.value,
				data: ft.value,
				sort: ct.value,
				onSortChange: dt,
				"row-key": W.value === "copy-products" ? "id" : "index",
				total: ut.value.length,
				"query-fields": ve.value,
				filters: ge.value,
				"onUpdate:filters": ye,
				onQuery: ye,
				onReset: ye,
				"columns-configurable": !1,
				"filter-drawer": !1,
				refreshable: !!n.data.refreshPage,
				onRefresh: i[2] ||= (e) => n.data.refreshPage?.(W.value),
				"auto-refreshable": !1,
				"current-page": J.value,
				"onUpdate:currentPage": i[3] ||= (e) => J.value = e,
				"page-size": _e.value,
				"onUpdate:pageSize": i[4] ||= (e) => _e.value = e,
				"empty-text": E(W.value === "copy-products" ? "没有符合筛选条件的币种" : "没有符合筛选条件的标签")
			}, C({
				"cell-symbol": F(({ row: e }) => [S("div", Le, [
					e.iconUrl ? (A(), x("img", {
						key: 0,
						src: e.iconUrl,
						alt: ""
					}, null, 8, Re)) : b("", !0),
					S("strong", null, N(String(e.symbol).split("/")[0]), 1),
					String(e.symbol).includes("/") ? (A(), x("small", ze, "/" + N(String(e.symbol).split("/")[1]), 1)) : b("", !0)
				])]),
				"cell-maxLeverage": F(({ value: e }) => [w(N(e ? e + "x" : "—"), 1)]),
				"cell-maxOrder": F(({ value: e }) => [w(N(Number(e).toLocaleString(P(c))), 1)]),
				"cell-symbolCap": F(({ value: e }) => [w(N(e ? Number(e).toLocaleString(P(c)) : E("未额外限制")), 1)]),
				"cell-name": F(({ value: e }) => [T(P(V), { type: "info" }, {
					default: F(() => [w(N(E(String(e))), 1)]),
					_: 2
				}, 1024)]),
				"cell-updatedAt": F(({ value: e }) => [w(N(e || "—"), 1)]),
				"cell-on": F(({ row: e }) => [W.value === "copy-products" ? (A(), y(t, {
					key: 0,
					t: E,
					value: e.on,
					label: e.symbol + " " + E("跟单状态"),
					disabled: U.value || !H.value.save || H.value.coinFields(e.product, e.symbol).find((e) => e.key === "on")?.locked,
					onChange: (t) => pt(e.product, e.symbol, t)
				}, null, 8, [
					"value",
					"label",
					"disabled",
					"onChange"
				])) : (A(), y(P(V), {
					key: 1,
					type: e.on === "开启" ? "success" : "default"
				}, {
					default: F(() => [w(N(E(e.on)), 1)]),
					_: 2
				}, 1032, ["type"]))]),
				"cell-matched": F(({ row: e }) => [T(P(I), {
					variant: "text",
					size: "sm",
					onClick: (t) => vt(e.index, !0)
				}, {
					default: F(() => [w(N(e.matched.length) + N(P(c) === "en-US" ? "" : " 人"), 1)]),
					_: 2
				}, 1032, ["onClick"])]),
				"cell-action": F(({ row: e }) => [T(P(I), {
					size: "sm",
					"icon-only": "",
					title: E(W.value === "copy-products" ? "配置" : "编辑标签"),
					"aria-label": E(W.value === "copy-products" ? "配置" : "编辑标签") + " " + (e.symbol || e.name),
					disabled: !H.value.save,
					onClick: (t) => W.value === "copy-products" ? gt(e.product, e.symbol) : vt(e.index)
				}, {
					icon: F(() => [T(P(te), {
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
				_: 2
			}, [M([
				"product",
				"periodText",
				"period",
				"rule"
			], (e) => ({
				name: `cell-${e}`,
				fn: F(({ value: e }) => [w(N(E(String(e))), 1)])
			})), W.value === "copy-display" ? {
				name: "toolbar-actions",
				fn: F(() => [T(P(I), {
					size: "sm",
					onClick: i[1] ||= (e) => he.value = !0
				}, {
					default: F(() => [w(N(E("说明")), 1)]),
					_: 1
				})]),
				key: "0"
			} : void 0]), 1032, [
				"aria-label",
				"columns",
				"data",
				"sort",
				"row-key",
				"total",
				"query-fields",
				"filters",
				"refreshable",
				"current-page",
				"page-size",
				"empty-text"
			])) : (A(), x("div", Ae, [(A(!0), x(_, null, M(Xe.value, (e) => (A(), x("section", {
				key: e.title,
				class: "copy-config-section"
			}, [
				S("h3", null, N(E(e.title.replace("（共用）", ""))), 1),
				e.hint ? (A(), x("p", je, N(E(e.hint)), 1)) : b("", !0),
				S("div", Me, [(A(!0), x(_, null, M(be(e), (t) => (A(), x("div", {
					key: t.key,
					class: "copy-condition"
				}, [
					T(P(L), {
						label: E(t.key.endsWith("days") ? "注册天数" : "累计已结束交易笔数"),
						"model-value": X.value[t.when[0]] === "开启",
						disabled: !H.value.save || U.value,
						"onUpdate:modelValue": (e) => X.value[t.when[0]] = e ? "开启" : "关闭"
					}, null, 8, [
						"label",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					]),
					S("span", null, N(E("至少")), 1),
					T(P(z), {
						size: "sm",
						controls: !1,
						"model-value": xt(X.value[t.key]),
						disabled: U.value || et(t),
						min: t.min,
						max: t.max,
						step: t.step,
						"aria-label": E(e.title) + " " + E(t.label),
						"onUpdate:modelValue": (e) => X.value[t.key] = String(e ?? "")
					}, null, 8, [
						"model-value",
						"disabled",
						"min",
						"max",
						"step",
						"aria-label",
						"onUpdate:modelValue"
					]),
					S("span", null, N(E(t.key.endsWith("days") ? "天" : "笔")), 1)
				]))), 128)), (A(!0), x(_, null, M(Y(e), (n) => (A(), x("div", {
					key: n.key,
					class: O(["copy-config-field", {
						"switch-line": n.kind === "switch",
						"single-number": n.key === "reapply"
					}])
				}, [
					S("div", null, [S("strong", null, N(E(n.label)), 1), n.hint && n.kind === "switch" ? (A(), x("small", Ne, N(E(n.hint)), 1)) : b("", !0)]),
					n.kind === "switch" ? (A(), y(t, {
						key: 0,
						label: E(n.label),
						t: E,
						value: X.value[n.key],
						disabled: U.value || et(n),
						onChange: (e) => X.value[n.key] = e
					}, null, 8, [
						"label",
						"value",
						"disabled",
						"onChange"
					])) : n.kind === "choice" ? (A(), y(P(ie), {
						key: 1,
						"model-value": X.value[n.key],
						options: bt(n.options),
						disabled: U.value || et(n),
						"aria-label": E(e.title) + " " + E(n.label),
						"onUpdate:modelValue": (e) => X.value[n.key] = String(e)
					}, null, 8, [
						"model-value",
						"options",
						"disabled",
						"aria-label",
						"onUpdate:modelValue"
					])) : (A(), y(P(z), {
						key: 2,
						size: "sm",
						controls: !1,
						"model-value": xt(X.value[n.key]),
						disabled: U.value || et(n),
						min: n.min,
						max: n.max,
						step: n.step,
						"aria-label": E(e.title) + " " + E(n.label),
						"onUpdate:modelValue": (e) => X.value[n.key] = String(e ?? "")
					}, null, 8, [
						"model-value",
						"disabled",
						"min",
						"max",
						"step",
						"aria-label",
						"onUpdate:modelValue"
					])),
					n.hint && n.kind !== "switch" ? (A(), x("small", Pe, N(E(n.hint)), 1)) : b("", !0)
				], 2))), 128))]),
				be(e).length ? (A(), x("small", Fe, N(E("勾选后检查该条件，未勾选不检查。")), 1)) : b("", !0)
			]))), 128)), W.value === "copy-rules" ? (A(), x("section", Ie, [S("h3", null, N(E("固定规则说明")), 1), (A(!0), x(_, null, M(P(o), ([e, t]) => (A(), x("details", { key: e }, [S("summary", null, N(E(e)), 1), S("p", null, N(E(t)), 1)]))), 128))])) : b("", !0)])),
			W.value === "copy-display" ? (A(), y(P(R), {
				key: 5,
				modelValue: he.value,
				"onUpdate:modelValue": i[5] ||= (e) => he.value = e,
				title: E("标签判定说明"),
				width: 620
			}, {
				default: F(() => [S("dl", Be, [(A(!0), x(_, null, M(P(r), ([e, t]) => (A(), x(_, { key: e }, [S("dt", null, N(E(e)), 1), S("dd", null, N(E(t)), 1)], 64))), 128))])]),
				_: 1
			}, 8, ["modelValue", "title"])) : b("", !0),
			T(P(R), {
				"overlay-class": Z.value?.kind === "coin" ? "copy-coin-overlay" : void 0,
				"panel-class": Z.value?.kind === "coin" ? "copy-coin-dialog" : void 0,
				subtitle: Z.value && Z.value.kind !== "matched" && Z.value.hint ? E(Z.value.hint) : void 0,
				"model-value": !!Z.value,
				title: Z.value && E(Z.value.title),
				width: 620,
				"onUpdate:modelValue": i[8] ||= (e) => !e && (Z.value = void 0)
			}, {
				footer: F(() => [
					Z.value?.kind === "coin" ? (A(), x("small", Je, N(E(Z.value.product === "合约" ? "仅影响新增交易，已有仓位继续处理。" : "超限跳过本笔，不缩小金额；已有订单继续开奖。")), 1)) : b("", !0),
					Z.value?.kind === "tag" ? (A(), x("small", Ye, N(E("仅调整当前业务标签的排序和开关，判定条件固定")), 1)) : b("", !0),
					T(P(I), {
						disabled: U.value,
						onClick: i[7] ||= (e) => Z.value = void 0
					}, {
						default: F(() => [w(N(Z.value?.kind === "matched" ? E("关闭") : E("取消")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					Z.value?.kind === "matched" ? b("", !0) : (A(), y(P(I), {
						key: 2,
						variant: "primary",
						disabled: U.value,
						onClick: _t
					}, {
						default: F(() => [w(N(E(Z.value?.kind === "coin" ? "保存配置" : "保存")), 1)]),
						_: 1
					}, 8, ["disabled"]))
				]),
				default: F(() => [Z.value ? (A(), x("div", Ve, [
					Z.value.hint && Z.value.kind === "matched" ? (A(), x("p", He, N(E(Z.value.hint)), 1)) : b("", !0),
					$.value ? (A(), x("p", Ue, N(E($.value)), 1)) : b("", !0),
					Z.value.kind === "matched" ? (A(), y(P(B), {
						key: 2,
						columns: nt([
							["uid", "UID"],
							["nickname", "带单员"],
							["ownerType", "归属类型"],
							["owner", "归属名称"],
							["evidence", "达标依据"],
							["action", "操作"]
						]),
						data: yt.value,
						"empty-text": E("当前没有达标带单员")
					}, {
						"cell-evidence": F(({ value: e }) => [w(N(E(String(e))), 1)]),
						"cell-action": F(({ row: e }) => [T(P(I), {
							variant: "text",
							size: "sm",
							onClick: (t) => {
								Z.value = void 0, re("navigate", "copy-leaders", e.id);
							}
						}, {
							default: F(() => [w(N(E("查看带单员")), 1)]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, [
						"columns",
						"data",
						"empty-text"
					])) : (A(), x("div", We, [(A(!0), x(_, null, M(Z.value.fields, (e) => (A(), x("div", {
						key: e.key,
						class: "mm-copy-settings-field"
					}, [
						S("span", null, N(E(e.label)), 1),
						e.key === "on" ? (A(), y(P(ie), {
							key: 0,
							"model-value": Q.value.on,
							options: bt(["开启", "关闭"]),
							disabled: U.value || e.locked,
							"aria-label": E(e.label),
							"onUpdate:modelValue": i[6] ||= (e) => Q.value.on = String(e)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label"
						])) : e.kind === "switch" ? (A(), y(t, {
							key: 1,
							value: Q.value[e.key],
							t: E,
							disabled: e.locked,
							label: E(e.label),
							onChange: (t) => Q.value[e.key] = t
						}, null, 8, [
							"value",
							"disabled",
							"label",
							"onChange"
						])) : (A(), y(P(z), {
							key: 2,
							controls: !1,
							disabled: U.value || e.locked,
							placeholder: Z.value.product === "合约" && e.key === "symbolCap" ? E("不额外限制") : void 0,
							"model-value": xt(Q.value[e.key]),
							"onUpdate:modelValue": (t) => Q.value[e.key] = String(t ?? ""),
							min: e.min,
							max: e.max,
							step: e.step,
							"aria-label": E(e.label)
						}, null, 8, [
							"disabled",
							"placeholder",
							"model-value",
							"onUpdate:modelValue",
							"min",
							"max",
							"step",
							"aria-label"
						])),
						e.hint ? (A(), x("small", Ge, N(E(e.hint)), 1)) : e.kind === "number" ? (A(), x("small", Ke, N(E("允许范围")) + " " + N(e.min) + " – " + N(e.max), 1)) : b("", !0)
					]))), 128)), Z.value.periodFields?.length ? (A(), x("fieldset", qe, [
						S("legend", null, N(E("可跟单周期")), 1),
						(A(!0), x(_, null, M(Z.value.periodFields, (e) => (A(), y(P(L), {
							key: e.key,
							"model-value": Q.value[e.key] === "开启",
							disabled: U.value || e.locked,
							"onUpdate:modelValue": (t) => Q.value[e.key] = t ? "开启" : "关闭"
						}, {
							default: F(() => [w(N(E(e.key.slice(6))), 1)]),
							_: 2
						}, 1032, [
							"model-value",
							"disabled",
							"onUpdate:modelValue"
						]))), 128)),
						S("small", null, N(E("只选择原玩法已有的周期，至少保留一个。")), 1)
					])) : b("", !0)]))
				])) : b("", !0)]),
				_: 1
			}, 8, [
				"overlay-class",
				"panel-class",
				"subtitle",
				"model-value",
				"title"
			])
		], 2)) : (A(), x("p", Se, N(E("当前身份没有此配置页的访问权限。")), 1));
	}
});
//#endregion
export { Xe as default };

//# sourceMappingURL=SettingsPreview-DuiNM6l5.js.map