import { i as e, u as t } from "./Loading-DsPriS-4.js";
import { n, t as r } from "./management-Np0g7pLX.js";
import { Fragment as i, computed as a, createCommentVNode as o, createElementBlock as s, createElementVNode as c, createTextVNode as l, defineComponent as u, normalizeClass as d, onMounted as ee, onUnmounted as f, openBlock as p, ref as m, renderList as h, toDisplayString as g, unref as _, vModelCheckbox as te, vModelText as ne, withDirectives as v, withModifiers as y } from "vue";
//#region src/components/copy-workspace/ManagementSettings.vue?vue&type=script&setup=true&lang.ts
var b = ["aria-busy"], x = { key: 0 }, S = ["value", "disabled"], C = ["value"], w = ["disabled"], T = {
	key: 1,
	role: "status",
	class: "management-success"
}, E = {
	key: 2,
	role: "alert",
	class: "management-error"
}, re = { key: 0 }, ie = {
	key: 1,
	role: "alert"
}, ae = { key: 2 }, oe = ["onSubmit"], se = { class: "bar" }, ce = { key: 0 }, le = { key: 1 }, D = { key: 2 }, O = ["disabled"], k = { key: 0 }, A = { key: 1 }, j = { key: 2 }, M = { key: 3 }, N = {
	key: 4,
	class: "bounds"
}, P = ["disabled"], F = ["onUpdate:modelValue", "name"], I = [
	"onUpdate:modelValue",
	"name",
	"placeholder",
	"required"
], L = /*#__PURE__*/ e(/* @__PURE__ */ u({
	__name: "ManagementSettings",
	props: {
		page: {},
		load: { type: Function },
		save: { type: Function }
	},
	setup(e) {
		let u = e, { locale: L } = t(), R = a(() => L.value === "en-US"), z = (e, t) => R.value ? t : e, { busy: B, failed: V, submit: ue } = r(), H = m(!1), U = m(!1), W = m(""), G = m(), K = m({}), q = 0, J = !0;
		f(() => {
			J = !1, q++;
		}), ee(() => Y());
		async function Y(e) {
			let t = ++q;
			H.value = !0, U.value = !1, V.value = !1, K.value = {};
			try {
				let n = await u.load(u.page, e);
				if (t !== q) return;
				if (!Array.isArray(n.targets) || !Array.isArray(n.sections) || e && n.target !== e) throw Error("Invalid settings");
				for (let e of n.sections) K.value[e.id] = { ...e.values };
				G.value = n;
			} catch {
				t === q && (U.value = !0, G.value = void 0);
			} finally {
				t === q && (H.value = !1);
			}
		}
		function X(e) {
			return Object.fromEntries(Object.entries(K.value[e.id] ?? {}).filter(([t, n]) => String(e.values[t] ?? "") !== String(n ?? "")));
		}
		let Z = a(() => G.value?.sections.find((e) => Object.keys(X(e)).length)?.id);
		function Q() {
			return !Z.value || window.confirm(z("放弃本次未保存的修改？", "Discard your unsaved changes?"));
		}
		async function de(e) {
			let t = G.value;
			if (!u.save || !t?.canWrite || !t.target || !e.writable || H.value || B.value) return;
			let n = X(e);
			Object.keys(n).length && (W.value = "", await ue(u.save, u.page, {
				target: t.target,
				version: t.version,
				section: e.id,
				changes: n
			}) && J && (W.value = e.nextDay ? z("已保存，北京时间次日零点生效", "Saved for midnight Beijing time") : z("已保存", "Saved"), await Y(t.target)));
		}
		function fe() {
			Q() && (W.value = "", Y(G.value?.target || void 0));
		}
		function pe(e) {
			if (!Q()) {
				let t = e.target;
				t.value = G.value?.target ?? "";
				return;
			}
			W.value = "", Y(e.target.value);
		}
		function me(e, t) {
			return e === "Enabled" && t === "application" ? z("开放申请", "Accept applications") : n(e, R.value);
		}
		let $ = [
			"InactiveDays",
			"InsufficientDays",
			"MinRegistrationDays",
			"MinTradingDays",
			"MinClosedOrders",
			"MaxDrawdown"
		];
		return (t, r) => (p(), s("section", {
			class: "management",
			"aria-busy": H.value || _(B)
		}, [c("header", null, [
			G.value?.target ? (p(), s("label", x, [l(g(z("归属与业务", "Owner and product")) + " ", 1), c("select", {
				value: G.value.target,
				disabled: _(B) || H.value,
				onChange: pe
			}, [(p(!0), s(i, null, h(G.value.targets, (e) => (p(), s("option", {
				key: e.id,
				value: e.id
			}, g(_(n)(e.ownerType, R.value)) + " · " + g(e.ownerName) + " (" + g(e.ownerId) + ") · " + g(_(n)(e.business, R.value)) + " · " + g(e.scope), 9, C))), 128))], 40, S)])) : o("", !0),
			c("button", {
				type: "button",
				disabled: _(B) || H.value,
				onClick: fe
			}, g(z("刷新", "Refresh")), 9, w),
			W.value ? (p(), s("span", T, g(W.value), 1)) : o("", !0),
			_(V) ? (p(), s("span", E, g(z("未确认保存，请核对范围和权限。原内容重试会沿用请求号。", "Save unconfirmed. Check limits and permissions. Retry unchanged to reuse the request ID.")), 1)) : o("", !0)
		]), H.value ? (p(), s("p", re, g(z("正在读取配置…", "Loading settings…")), 1)) : U.value ? (p(), s("p", ie, g(z("读取失败，请刷新重试", "Unable to load. Refresh to retry.")), 1)) : G.value?.target ? (p(!0), s(i, { key: 3 }, h(G.value.sections, (t) => (p(), s("form", {
			key: t.id,
			class: "management-form",
			onSubmit: y((e) => de(t), ["prevent"])
		}, [
			c("div", se, [
				c("strong", null, g(_(n)(t.id, R.value)), 1),
				t.pending ? (p(), s("small", ce, g(z("已有待生效版本", "Scheduled")) + " " + g(new Date(t.pending).toLocaleString(R.value ? "en-US" : "zh-CN", { timeZone: "Asia/Shanghai" })) + " (UTC+8)", 1)) : !G.value.canWrite || !t.writable || !e.save ? (p(), s("small", le, g(z("只读", "Read only")), 1)) : (p(), s("small", D, g(t.nextDay ? z("北京时间次日零点生效", "Effective at midnight Beijing time") : z("保存后生效", "Effective on save")), 1)),
				G.value.canWrite && t.writable && e.save ? (p(), s("button", {
					key: 3,
					type: "submit",
					disabled: _(B) || !Object.keys(X(t)).length
				}, g(z("保存", "Save")), 9, O)) : o("", !0)
			]),
			t.id === "business" ? (p(), s("p", k, g(z("开放跟单和最多跟随人数适用于当前归属的全部业务。其余设置只影响所选业务。", "Trading access and leader count apply across products. Other settings apply to the selected product.")), 1)) : o("", !0),
			t.id === "business" || t.id === "limits" ? (p(), s("p", A, g(t.id === "business" ? z("连续资金不足天数可填 0 至 365。0 表示关闭释放名额。当前只保存天数，尚未启用自动释放。", "Enter 0 to 365 days. Zero disables seat release. This setting is stored only. Automatic release is not active.") : z("分润上限可填 0 至 20%，精度为 0.1%。连续未带单天数可填 0 至 365，0 表示关闭自动取消。当前只保存天数，尚未启用自动取消资格。", "Share caps range from 0 to 20% in 0.1% steps. Inactivity accepts 0 to 365 days. Zero disables cancellation. Automatic cancellation is not active.")), 1)) : o("", !0),
			t.id === "capacity" ? (p(), s("p", j, [l(g(z("按带单执行子账号的可用 USDT 加已扣未开奖本金定档，分润钱包不计入。招新名额为基础名额加等级奖励。基础为 0 时不招新，降档不影响已跟随用户。", "Equity includes available USDT and pending stakes in the lead trading account. Profit sharing is excluded. Add the grade bonus only if base seats exceed zero. Existing followers keep their seats.")) + " ", 1), t.values["Start.1"] == null ? (p(), s(i, { key: 0 }, [l(g(z("当前沿用固定名额。启用前须确认权益读取已就绪，填全六档及各等级奖励。第一档从 0 开始，各档起点递增，基础名额不能递减。", "Fixed limits are in use. Verify equity access first, then complete all six tiers and bonuses. Start at zero, increase thresholds and never reduce base seats between tiers.")), 1)], 64)) : o("", !0)])) : o("", !0),
			t.id === "application" ? (p(), s("p", M, g(z("可选条件留空表示不检查。设置交易条件时需填写统计天数。", "Leave optional conditions blank to disable them. Trading conditions require a period.")), 1)) : o("", !0),
			Object.keys(t.bounds).length ? (p(), s("p", N, [l(g(z("平台限制", "Platform limits")) + " ", 1), (p(!0), s(i, null, h(t.bounds, (e, t) => (p(), s("span", { key: t }, g(_(n)(String(t), R.value)) + " " + g(e), 1))), 128))])) : o("", !0),
			c("fieldset", {
				class: d({ capacity: t.id === "capacity" }),
				disabled: _(B) || !G.value.canWrite || !t.writable || !e.save || !!Z.value && Z.value !== t.id,
				onInput: r[0] ||= (e) => W.value = ""
			}, [(p(!0), s(i, null, h(t.values, (e, n) => (p(), s("label", {
				key: n,
				class: d({ "grade-start": String(n).startsWith("cap.") })
			}, [l(g(me(String(n), t.id)) + " ", 1), typeof e == "boolean" ? v((p(), s("input", {
				key: 0,
				"onUpdate:modelValue": (e) => K.value[t.id][n] = e,
				type: "checkbox",
				name: String(n)
			}, null, 8, F)), [[te, K.value[t.id][n]]]) : v((p(), s("input", {
				key: 1,
				"onUpdate:modelValue": (e) => K.value[t.id][n] = e,
				inputmode: "decimal",
				name: String(n),
				maxlength: "37",
				placeholder: $.includes(String(n)) ? z("可选", "Optional") : z("未配置", "Not set"),
				required: !$.includes(String(n))
			}, null, 8, I)), [[ne, K.value[t.id][n]]])], 2))), 128))], 42, P)
		], 40, oe))), 128)) : (p(), s("p", ae, g(z("暂无已绑定归属并初始化的业务规则", "No initialized rules for an authorized owner")), 1))], 8, b));
	}
}), [["__scopeId", "data-v-550b2efc"]]);
//#endregion
export { L as default };

//# sourceMappingURL=ManagementSettings-BTP72YvS.js.map