import { m as e, n as t, p as n, u as r } from "./Loading-DsPriS-4.js";
import { Fragment as i, Teleport as a, computed as o, createBlock as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createSlots as d, createTextVNode as f, createVNode as p, defineComponent as m, guardReactiveProps as h, mergeProps as g, nextTick as _, normalizeClass as v, normalizeProps as y, normalizeStyle as b, onBeforeUnmount as ee, onMounted as te, onScopeDispose as x, openBlock as S, ref as C, renderList as w, renderSlot as T, resolveDynamicComponent as E, shallowRef as D, toDisplayString as O, toValue as k, unref as A, useAttrs as j, useSlots as M, vShow as N, watch as ne, watchEffect as P, withCtx as F, withDirectives as I, withModifiers as L } from "vue";
//#region src/components/button/Button.vue?vue&type=script&setup=true&lang.ts
var R = [
	"type",
	"disabled",
	"aria-busy"
], z = {
	key: 0,
	class: "mm-button__loading",
	"aria-hidden": "true"
}, B = {
	key: 1,
	class: "mm-button__icon",
	"aria-hidden": "true"
}, V = {
	key: 2,
	class: "mm-button__label"
}, H = /* @__PURE__ */ m({
	inheritAttrs: !1,
	name: "MmButton",
	__name: "Button",
	props: {
		block: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		iconOnly: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		nativeType: { default: "button" },
		plain: {
			type: Boolean,
			default: !1
		},
		round: {
			type: Boolean,
			default: !1
		},
		size: { default: "md" },
		variant: { default: "default" }
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		function i(e) {
			if (n.disabled || n.loading) {
				e.preventDefault();
				return;
			}
			r("click", e);
		}
		return (t, n) => (S(), l("button", g(t.$attrs, {
			class: ["mm-button", [
				`mm-button--${e.variant}`,
				`mm-button--${e.size}`,
				{
					"is-block": e.block,
					"is-icon-only": e.iconOnly,
					"is-loading": e.loading,
					"is-plain": e.plain,
					"is-round": e.round
				}
			]],
			"data-mm-component": "button",
			type: e.nativeType,
			disabled: e.disabled || e.loading,
			"aria-busy": e.loading ? "true" : void 0,
			onClick: i
		}), [e.loading ? (S(), l("span", z, [T(t.$slots, "loading", {}, () => [n[0] ||= u("span", { class: "mm-button__spinner" }, null, -1)])])) : t.$slots.icon ? (S(), l("span", B, [T(t.$slots, "icon")])) : c("", !0), t.$slots.default ? (S(), l("span", V, [T(t.$slots, "default")])) : c("", !0)], 16, R));
	}
});
//#endregion
//#region src/composables/use-event-listener.ts
function U(e, t, n, r) {
	return P((i) => {
		let a = k(e);
		if (!a) return;
		let o = n;
		a.addEventListener(t, o, r), i(() => a.removeEventListener(t, o, r));
	});
}
//#endregion
//#region src/composables/use-click-outside.ts
function W(e, t) {
	let n = t.target;
	return n instanceof Node ? (typeof t.composedPath == "function" ? t.composedPath() : []).includes(e) || e.contains(n) : !1;
}
function G(e, t, n = {}) {
	return U(() => {
		let t = k(e);
		return t ? t.ownerDocument : typeof document > "u" ? void 0 : document;
	}, "pointerdown", (r) => {
		if (n.enabled !== void 0 && !k(n.enabled)) return;
		let i = k(e);
		!i || W(i, r) || n.ignore?.some((e) => {
			let t = k(e);
			return t ? W(t, r) : !1;
		}) || t(r);
	});
}
//#endregion
//#region src/composables/use-floating.ts
function re(e) {
	return {
		bottom: "top",
		left: "right",
		right: "left",
		top: "bottom"
	}[e];
}
function K(e) {
	let [t, n] = e.split("-");
	return [t, n];
}
function ie(e, t, n, r, i) {
	let a = e.left + (e.width - t.width) / 2, o = e.top + (e.height - t.height) / 2;
	return n === "top" || n === "bottom" ? (r === "start" && (a = e.left), r === "end" && (a = e.right - t.width), o = n === "top" ? e.top - t.height - i : e.bottom + i) : (r === "start" && (o = e.top), r === "end" && (o = e.bottom - t.height), a = n === "left" ? e.left - t.width - i : e.right + i), {
		x: a,
		y: o
	};
}
function q(e, t, n, r, i, a) {
	return n === "top" ? e.y >= a : n === "bottom" ? e.y + t.height <= i - a : n === "left" ? e.x >= a : e.x + t.width <= r - a;
}
function J(e, t, n) {
	return Math.min(Math.max(e, t), Math.max(t, n));
}
function Y(e, t, n = {}) {
	let r = n.placement ?? "bottom", i = C(0), a = C(0), s = C(r), c = () => {
		let o = k(e), c = k(t);
		if (!o || !c || typeof window > "u") return;
		let l = o.getBoundingClientRect(), u = c.getBoundingClientRect(), d = {
			height: c.offsetHeight || u.height,
			width: c.offsetWidth || u.width
		}, f = window.innerWidth, p = window.innerHeight, m = n.viewportPadding ?? 8, h = n.offset ?? 8, [g, _] = K(r), v = g, y = ie(l, d, v, _, h);
		if (!q(y, d, v, f, p, m)) {
			let e = re(v), t = ie(l, d, e, _, h);
			q(t, d, e, f, p, m) && (v = e, y = t);
		}
		i.value = J(y.x, m, f - d.width - m), a.value = J(y.y, m, p - d.height - m), s.value = _ ? `${v}-${_}` : v;
	};
	return U(() => typeof window > "u" ? void 0 : window, "resize", c), U(() => typeof window > "u" ? void 0 : window, "scroll", c, !0), P(() => {
		k(e), k(t), c();
	}), {
		floatingStyles: o(() => ({
			left: `${i.value}px`,
			position: "fixed",
			top: `${a.value}px`
		})),
		placement: s,
		update: c,
		x: i,
		y: a
	};
}
//#endregion
//#region src/components/popover/Popover.vue?vue&type=script&setup=true&lang.ts
var ae = [
	"id",
	"data-placement",
	"role"
], X = {
	key: 0,
	class: "mm-popover__arrow",
	"aria-hidden": "true"
}, oe = { class: "mm-popover__content" }, se = /* @__PURE__ */ m({
	name: "MmPopover",
	__name: "Popover",
	props: {
		closeDelay: { default: 90 },
		closeOnClickOutside: {
			type: Boolean,
			default: !0
		},
		closeOnEscape: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		floatingClass: { default: void 0 },
		modelValue: {
			type: Boolean,
			default: !1
		},
		offset: { default: 8 },
		openDelay: { default: 80 },
		persistent: {
			type: Boolean,
			default: !1
		},
		placement: { default: "bottom" },
		role: { default: "dialog" },
		showArrow: {
			type: Boolean,
			default: !0
		},
		teleport: {
			type: Boolean,
			default: !0
		},
		teleportTo: { default: "body" },
		trigger: { default: "click" },
		width: { default: void 0 }
	},
	emits: [
		"close",
		"open",
		"update:modelValue",
		"visible-change"
	],
	setup(t, { expose: n, emit: r }) {
		let d = t, f = r, p = e("mm-popover"), m = C(), h = C(), g = C(), y = C(d.modelValue), x = o(() => d.role === "tooltip" ? { "aria-describedby": y.value ? p : void 0 } : {
			"aria-controls": y.value ? p : void 0,
			"aria-expanded": y.value ? "true" : "false"
		}), w, E, D = Y(m, h, {
			offset: d.offset,
			placement: d.placement
		}), O = o(() => ({
			...D.floatingStyles.value,
			width: d.width === void 0 ? void 0 : typeof d.width == "number" ? `${d.width}px` : d.width,
			zIndex: g.value
		}));
		function k() {
			let e = m.value?.closest(".mm-dialog__overlay"), t = e ? Number.parseInt(e.style.zIndex || getComputedStyle(e).zIndex, 10) : NaN;
			g.value = Number.isFinite(t) ? t + 1 : void 0, D.update();
		}
		ne(() => d.modelValue, (e) => {
			y.value = e, e && _(k);
		});
		function j() {
			w && clearTimeout(w), E && clearTimeout(E), w = void 0, E = void 0;
		}
		function M(e) {
			e && d.disabled || y.value === e || (y.value = e, f("update:modelValue", e), f("visible-change", e), f(e ? "open" : "close"), e && _(k));
		}
		function P() {
			j(), M(!0);
		}
		function F() {
			m.value?.querySelector("button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex=\"-1\"])")?.focus();
		}
		function L(e = !1) {
			j(), M(!1), e && _(F);
		}
		function R() {
			y.value ? L() : P();
		}
		function z() {
			if (j(), d.openDelay <= 0) {
				P();
				return;
			}
			w = setTimeout(P, d.openDelay);
		}
		function B() {
			if (j(), d.closeDelay <= 0) {
				L();
				return;
			}
			E = setTimeout(() => L(), d.closeDelay);
		}
		function V() {
			d.trigger === "click" && R();
		}
		function H() {
			(d.trigger === "focus" || d.trigger === "hover-focus") && z();
		}
		function W(e) {
			if (d.trigger !== "focus" && d.trigger !== "hover-focus") return;
			let t = e.relatedTarget;
			t instanceof Node && h.value?.contains(t) || L();
		}
		return G(h, () => L(), {
			enabled: () => y.value && d.closeOnClickOutside,
			ignore: [m]
		}), U(() => typeof document > "u" ? void 0 : document, "keydown", (e) => {
			y.value && d.closeOnEscape && e.key === "Escape" && (e.preventDefault(), L(!0));
		}), te(() => {
			y.value && _(k);
		}), ee(j), n({
			close: L,
			open: P,
			toggle: R,
			updatePosition: k
		}), (e, n) => (S(), l(i, null, [u("span", {
			ref_key: "referenceRef",
			ref: m,
			class: v(["mm-popover__trigger", { "is-disabled": t.disabled }]),
			"data-mm-component": "popover-trigger",
			onClick: V,
			onFocusin: H,
			onFocusout: W,
			onMouseenter: n[0] ||= (e) => (t.trigger === "hover" || t.trigger === "hover-focus") && z(),
			onMouseleave: n[1] ||= (e) => (t.trigger === "hover" || t.trigger === "hover-focus") && B()
		}, [T(e.$slots, "default", {
			open: y.value,
			toggle: R,
			triggerAttrs: x.value
		})], 34), (S(), s(a, {
			to: t.teleportTo,
			disabled: !t.teleport
		}, [t.persistent || y.value ? I((S(), l("div", {
			key: 0,
			id: A(p),
			ref_key: "floatingRef",
			ref: h,
			class: v(["mm-popover__floating", [`mm-popover--${A(D).placement.value}`, t.floatingClass]]),
			"data-mm-component": "popover",
			"data-placement": A(D).placement.value,
			role: t.role,
			style: b(O.value),
			onMouseenter: n[2] ||= (e) => (t.trigger === "hover" || t.trigger === "hover-focus") && (j(), P()),
			onMouseleave: n[3] ||= (e) => (t.trigger === "hover" || t.trigger === "hover-focus") && B()
		}, [t.showArrow ? (S(), l("span", X)) : c("", !0), u("div", oe, [T(e.$slots, "content", { close: L })])], 46, ae)), [[N, y.value]]) : c("", !0)], 8, ["to", "disabled"]))], 64));
	}
}), Z = [
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"iframe",
	"object",
	"embed",
	"[contenteditable=\"true\"]",
	"[tabindex]:not([tabindex=\"-1\"])"
].join(",");
function Q(e) {
	return Array.from(e.querySelectorAll(Z)).filter((e) => e.getAttribute("aria-hidden") !== "true" && e.tabIndex >= 0);
}
function ce(e, t = {}) {
	let n = C(!1), r, i = null, a = (i) => {
		if (!n.value) return;
		if (i.key === "Escape") {
			t.onEscape?.(i), t.escapeDeactivates !== !1 && s();
			return;
		}
		if (i.key !== "Tab") return;
		let a = k(e);
		if (!a) return;
		let o = Q(a);
		if (o.length === 0) {
			i.preventDefault();
			return;
		}
		let c = o[0], l = o[o.length - 1];
		i.shiftKey && r?.activeElement === c ? (i.preventDefault(), l.focus()) : !i.shiftKey && r?.activeElement === l && (i.preventDefault(), c.focus());
	}, o = () => {
		if (n.value) return;
		let o = k(e);
		o && (r = o.ownerDocument, i = r.activeElement instanceof HTMLElement ? r.activeElement : null, r.addEventListener("keydown", a, !0), n.value = !0, ((t.initialFocus ? k(t.initialFocus) : void 0) ?? Q(o)[0])?.focus());
	}, s = (e = t.returnFocus !== !1) => {
		n.value && (r?.removeEventListener("keydown", a, !0), n.value = !1, e && i?.isConnected && i.focus(), r = void 0, i = null);
	};
	return x(() => s()), {
		activate: o,
		deactivate: s,
		isActive: n
	};
}
//#endregion
//#region src/composables/use-lock-scroll.ts
var $ = /* @__PURE__ */ new WeakMap();
function le(e) {
	let t = C(!1), n, r = () => e === void 0 ? typeof document > "u" ? void 0 : document : k(e) ?? void 0, i = () => {
		if (t.value) return;
		let e = r();
		if (!e?.body) return;
		let i = $.get(e) ?? {
			count: 0,
			overflow: e.body.style.overflow
		};
		i.count === 0 && (e.body.style.overflow = "hidden"), i.count += 1, $.set(e, i), n = e, t.value = !0;
	}, a = () => {
		if (!t.value || !n) return;
		let e = $.get(n);
		e && (e.count = Math.max(0, e.count - 1), e.count === 0 && (n.body.style.overflow = e.overflow, $.delete(n))), n = void 0, t.value = !1;
	};
	return x(a), {
		isLocked: t,
		lock: i,
		unlock: a
	};
}
//#endregion
//#region src/shared/overlay-manager.ts
var ue = [], de = 0;
function fe(e = 1200) {
	let t = ++de;
	ue.push(t);
	let n = !1;
	return {
		isTopmost: () => !n && ue.at(-1) === t,
		release: () => {
			if (n) return;
			n = !0;
			let e = ue.indexOf(t);
			e >= 0 && ue.splice(e, 1);
		},
		zIndex: e + t * 2
	};
}
//#endregion
//#region src/components/dialog/Dialog.vue?vue&type=script&setup=true&lang.ts
var pe = ["data-mm-component"], me = [
	"aria-describedby",
	"aria-labelledby",
	"aria-label"
], he = {
	key: 0,
	class: "mm-dialog__header"
}, ge = { class: "mm-dialog__heading" }, _e = ["id"], ve = ["id"], ye = {
	key: 0,
	class: "mm-dialog__header-actions"
}, be = ["aria-label"], xe = { class: "mm-dialog__body" }, Se = {
	key: 1,
	class: "mm-dialog__footer"
}, Ce = /* @__PURE__ */ m({
	inheritAttrs: !1,
	name: "MmDialog",
	__name: "Dialog",
	props: {
		ariaDescribedby: { default: void 0 },
		beforeClose: {
			type: Function,
			default: void 0
		},
		closeOnClickModal: {
			type: Boolean,
			default: !0
		},
		closeOnEscape: {
			type: Boolean,
			default: !0
		},
		kind: { default: "dialog" },
		lockScroll: {
			type: Boolean,
			default: !0
		},
		mask: {
			type: Boolean,
			default: !0
		},
		modelValue: {
			type: Boolean,
			default: !1
		},
		overlayClass: { default: void 0 },
		panelClass: { default: void 0 },
		panelStyle: { default: void 0 },
		showClose: {
			type: Boolean,
			default: !0
		},
		teleportTo: { default: "body" },
		title: { default: void 0 },
		subtitle: { default: void 0 },
		width: { default: 520 }
	},
	emits: [
		"close",
		"closed",
		"open",
		"opened",
		"update:modelValue"
	],
	setup(n, { expose: i, emit: d }) {
		let m = n, h = d, { messages: y } = r(), te = M(), x = C(m.modelValue), w = C(), E = e("mm-dialog-title"), D = e("mm-dialog-subtitle"), k = C(1200), j = le(), N, P = !1, F = o(() => !!(m.title || m.subtitle || te.header || te["header-actions"] || m.showClose)), I = o(() => m.title || te.header ? E : void 0), R = o(() => [m.ariaDescribedby, m.subtitle && !te.header ? D : void 0].filter(Boolean).join(" ") || void 0), z = o(() => typeof m.width == "number" ? `${m.width}px` : m.width), B = ce(w, {
			escapeDeactivates: !1,
			onEscape: (e) => {
				!m.closeOnEscape || !N?.isTopmost() || (e.preventDefault(), W("escape"));
			},
			returnFocus: !0
		});
		function V() {
			N?.release(), N = fe(), k.value = N.zIndex, m.lockScroll && j.lock(), h("open"), _(() => {
				B.activate(), h("opened");
			});
		}
		function H(e = !0) {
			B.deactivate(e), j.unlock(), N?.release(), N = void 0;
		}
		ne(() => m.modelValue, (e) => {
			x.value = e;
		}), ne(x, (e, t) => {
			e ? V() : t && (H(), _(() => h("closed")));
		}, { immediate: !0 });
		function U() {
			x.value || (x.value = !0, h("update:modelValue", !0));
		}
		async function W(e = "close") {
			if (!(!x.value || P || !N?.isTopmost())) {
				P = !0;
				try {
					if ((!m.beforeClose || await m.beforeClose(e)) === !1) return;
					x.value = !1, h("update:modelValue", !1), h("close", e);
				} finally {
					P = !1;
				}
			}
		}
		function G() {
			m.mask && m.closeOnClickModal && W("mask");
		}
		return ee(() => H()), i({
			close: W,
			open: U
		}), (e, r) => (S(), s(a, { to: n.teleportTo }, [x.value ? (S(), l("div", g({ key: 0 }, e.$attrs, {
			class: ["mm-dialog__overlay", [n.overlayClass, { "has-mask": n.mask }]],
			"data-mm-component": n.kind,
			style: { zIndex: k.value },
			onClick: L(G, ["self"])
		}), [u("section", {
			ref_key: "panelRef",
			ref: w,
			class: v(["mm-dialog__panel", n.panelClass]),
			style: b([{ width: n.kind === "dialog" ? z.value : void 0 }, n.panelStyle]),
			role: "dialog",
			"aria-modal": "true",
			"aria-describedby": R.value,
			"aria-labelledby": I.value,
			"aria-label": I.value ? void 0 : A(y).dialog.label,
			tabindex: "-1"
		}, [
			F.value ? (S(), l("header", he, [
				u("div", ge, [u("div", {
					id: A(E),
					class: "mm-dialog__title"
				}, [T(e.$slots, "header", { close: W }, () => [f(O(n.title), 1)])], 8, _e), n.subtitle && !e.$slots.header ? (S(), l("p", {
					key: 0,
					id: A(D),
					class: "mm-dialog__subtitle"
				}, O(n.subtitle), 9, ve)) : c("", !0)]),
				e.$slots["header-actions"] ? (S(), l("div", ye, [T(e.$slots, "header-actions", { close: W })])) : c("", !0),
				n.showClose ? (S(), l("button", {
					key: 1,
					class: "mm-dialog__close",
					type: "button",
					"aria-label": A(y).dialog.close,
					onClick: r[0] ||= (e) => W("close")
				}, [p(A(t), {
					name: "close",
					size: 15
				})], 8, be)) : c("", !0)
			])) : c("", !0),
			u("div", xe, [T(e.$slots, "default", { close: W })]),
			e.$slots.footer ? (S(), l("footer", Se, [T(e.$slots, "footer", { close: W })])) : c("", !0)
		], 14, me)], 16, pe)) : c("", !0)], 8, ["to"]));
	}
}), we = [
	"disabled",
	"aria-checked",
	"tabindex",
	"onClick"
], Te = ["name", "value"], Ee = /* @__PURE__ */ m({
	name: "MmSegmented",
	__name: "Segmented",
	props: {
		block: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		modelValue: { default: void 0 },
		name: { default: void 0 },
		options: { default: () => [] },
		size: { default: "md" }
	},
	emits: ["change", "update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = C(), u = o(() => n.options.map((e) => typeof e == "object" ? e : {
			label: String(e),
			value: e
		}));
		function d(e) {
			return Object.is(e.value, n.modelValue);
		}
		function p(e) {
			n.disabled || e.disabled || d(e) || (r("update:modelValue", e.value), r("change", e.value));
		}
		function m(e, t) {
			return n.disabled || e.disabled ? -1 : d(e) || !u.value.some(d) && u.value.findIndex((e) => !e.disabled) === t ? 0 : -1;
		}
		function h(e, t) {
			if (![
				"ArrowRight",
				"ArrowDown",
				"ArrowLeft",
				"ArrowUp",
				"Home",
				"End"
			].includes(t.key)) return;
			let n = Array.from(a.value?.querySelectorAll("[role=\"radio\"]:not(:disabled)") ?? []), r = n.indexOf(e);
			if (r < 0) return;
			t.preventDefault();
			let i = t.key === "Home" ? n[0] : t.key === "End" ? n.at(-1) : n[(r + (["ArrowRight", "ArrowDown"].includes(t.key) ? 1 : -1) + n.length) % n.length];
			i?.focus(), i?.click();
		}
		return (t, n) => (S(), l("div", {
			ref_key: "rootRef",
			ref: a,
			class: v(["mm-segmented", [`mm-segmented--${e.size}`, {
				"is-block": e.block,
				"is-disabled": e.disabled
			}]]),
			"data-mm-component": "segmented",
			role: "radiogroup"
		}, [(S(!0), l(i, null, w(u.value, (r, i) => (S(), l("button", {
			key: String(r.value),
			class: v(["mm-segmented__item", { "is-selected": d(r) }]),
			type: "button",
			role: "radio",
			disabled: e.disabled || r.disabled,
			"aria-checked": d(r) ? "true" : "false",
			tabindex: m(r, i),
			onClick: (e) => p(r),
			onKeydown: n[0] ||= (e) => h(e.currentTarget, e)
		}, [r.icon ? (S(), s(E(r.icon), {
			key: 0,
			class: "mm-segmented__icon",
			"aria-hidden": "true"
		})) : c("", !0), T(t.$slots, "option", {
			option: r,
			selected: d(r)
		}, () => [f(O(r.label), 1)])], 42, we))), 128)), e.name ? (S(), l("input", {
			key: 0,
			type: "hidden",
			name: e.name,
			value: e.modelValue
		}, null, 8, Te)) : c("", !0)], 2));
	}
}), De = [
	"id",
	"tabindex",
	"aria-controls",
	"aria-expanded",
	"aria-labelledby",
	"aria-describedby",
	"aria-invalid",
	"aria-disabled",
	"aria-readonly",
	"aria-activedescendant"
], Oe = {
	key: 0,
	class: "mm-select__tags"
}, ke = {
	key: 0,
	class: "mm-select__tag mm-select__tag--overflow"
}, Ae = [
	"value",
	"placeholder",
	"aria-label"
], je = ["aria-label"], Me = {
	key: 4,
	class: "mm-select__arrow",
	"aria-hidden": "true"
}, Ne = ["name", "value"], Pe = { class: "mm-select__dropdown" }, Fe = {
	key: 0,
	class: "mm-select__state"
}, Ie = {
	key: 1,
	class: "mm-select__state is-error",
	role: "alert"
}, Le = ["id", "aria-multiselectable"], Re = [
	"id",
	"data-value",
	"disabled",
	"aria-selected",
	"onMouseenter",
	"onClick"
], ze = {
	key: 0,
	"aria-hidden": "true"
}, Be = {
	key: 3,
	class: "mm-select__state"
}, Ve = /* @__PURE__ */ m({
	inheritAttrs: !1,
	name: "MmSelect",
	__name: "Select",
	props: {
		clearable: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		filterable: {
			type: Boolean,
			default: !1
		},
		id: {},
		loading: {
			type: Boolean,
			default: !1
		},
		max: { default: Infinity },
		maxTagCount: { default: Infinity },
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			default: ""
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		name: {},
		options: { default: () => [] },
		placeholder: {},
		readonly: {
			type: Boolean,
			default: !1
		},
		remoteMethod: {
			type: Function,
			default: void 0
		},
		size: { default: void 0 },
		status: { default: void 0 }
	},
	emits: [
		"change",
		"clear",
		"error",
		"update:modelValue",
		"visible-change"
	],
	setup(a, { emit: s }) {
		let d = a, m = s, { messages: h } = r(), y = j(), b = o(() => d.placeholder ?? h.value.select.placeholder), te = o(() => Object.fromEntries(Object.entries(y).filter(([e]) => e.startsWith("aria-") || e === "title"))), x = o(() => Object.fromEntries(Object.entries(y).filter(([e]) => !e.startsWith("aria-") && e !== "title"))), E = e("mm-select-listbox"), D = C(), k = C(), M = C(!1), N = C(""), P = C(-1), I = C([]), R = C(!1), z = C(""), B, V = 0, H = n({
			disabled: () => d.disabled,
			id: () => d.id,
			size: () => d.size,
			status: () => d.status
		}), U = o(() => d.multiple ? Array.isArray(d.modelValue) ? d.modelValue : [] : Array.isArray(d.modelValue) ? [] : [d.modelValue]), W = o(() => d.remoteMethod ? I.value : d.options), G = o(() => {
			if (d.remoteMethod || !d.filterable || !N.value) return W.value;
			let e = N.value.toLowerCase();
			return W.value.filter((t) => t.label.toLowerCase().includes(e));
		}), re = o(() => d.options.filter((e) => U.value.some((t) => Object.is(t, e.value)))), K = o(() => Number.isFinite(d.maxTagCount) ? Math.max(0, Math.floor(d.maxTagCount)) : Infinity), ie = o(() => re.value.slice(0, K.value)), q = o(() => Math.max(0, re.value.length - ie.value.length)), J = o(() => re.value[0]?.label ?? ""), Y = o(() => d.multiple ? U.value.length > 0 : U.value[0] !== "" && U.value[0] !== void 0), ae = o(() => Y.value ? J.value : b.value), X = o(() => H.disabled.value);
		ne(M, (e) => {
			if (m("visible-change", e), e) {
				let e = G.value.findIndex((e) => U.value.some((t) => Object.is(t, e.value)));
				P.value = e >= 0 ? e : G.value.findIndex((e) => !e.disabled), d.filterable && _(() => k.value?.focus());
			} else N.value = "";
		});
		function oe(e) {
			return U.value.some((t) => Object.is(t, e.value));
		}
		function Z(e) {
			return !!(e.disabled || d.multiple && !oe(e) && U.value.length >= d.max);
		}
		function Q() {
			X.value || d.readonly || (M.value = !0);
		}
		function ce() {
			X.value || d.readonly || (M.value = !M.value);
		}
		function $(e) {
			m("update:modelValue", e), m("change", e), H.onChange();
		}
		function le(e) {
			Z(e) || d.readonly || (d.multiple ? $(oe(e) ? U.value.filter((t) => !Object.is(t, e.value)) : [...U.value, e.value]) : ($(e.value), M.value = !1, _(() => D.value?.focus())));
		}
		function ue() {
			return G.value.map((e, t) => Z(e) ? -1 : t).filter((e) => e >= 0);
		}
		function de(e) {
			let t = ue();
			if (!t.length) return;
			let n = t.indexOf(P.value);
			P.value = t[(n + e + t.length) % t.length] ?? t[0];
		}
		function fe(e) {
			if (!(X.value || d.readonly)) if (e.key === "ArrowDown" || e.key === "ArrowUp") e.preventDefault(), M.value ? de(e.key === "ArrowDown" ? 1 : -1) : Q();
			else if (e.key === "Enter") if (e.preventDefault(), !M.value) Q();
			else {
				let e = G.value[P.value];
				e && le(e);
			}
			else e.key === "Escape" && (M.value = !1, D.value?.focus());
		}
		async function pe(e) {
			if (!d.remoteMethod) return;
			B?.abort(), B = new AbortController();
			let t = ++V;
			R.value = !0, z.value = "";
			try {
				let n = await d.remoteMethod(e, B.signal);
				if (t !== V || B.signal.aborted) return;
				I.value = n, P.value = n.findIndex((e) => !e.disabled);
			} catch (e) {
				if (t !== V || B.signal.aborted) return;
				let n = e instanceof Error ? e : Error(h.value.select.loadFailed);
				z.value = n.message, m("error", n);
			} finally {
				t === V && (R.value = !1);
			}
		}
		function me(e) {
			N.value = e.target.value, Q(), pe(N.value);
		}
		function he() {
			$(d.multiple ? [] : ""), m("clear"), N.value = "";
		}
		return ee(() => B?.abort()), (e, n) => (S(), l("div", g(x.value, {
			class: ["mm-select", [
				`mm-select--${A(H).size.value}`,
				A(H).status.value && `is-${A(H).status.value}`,
				{
					"is-disabled": X.value,
					"is-readonly": a.readonly,
					"is-open": M.value
				}
			]],
			"data-mm-component": "select"
		}), [p(A(se), {
			modelValue: M.value,
			"onUpdate:modelValue": n[2] ||= (e) => M.value = e,
			trigger: "manual",
			placement: "bottom-start",
			offset: 5,
			"show-arrow": !1,
			width: 280,
			role: "presentation"
		}, {
			content: F(() => [u("div", Pe, [a.loading || R.value ? (S(), l("p", Fe, O(A(h).select.loading), 1)) : z.value ? (S(), l("p", Ie, O(z.value), 1)) : G.value.length ? (S(), l("div", {
				key: 2,
				id: A(E),
				class: "mm-select__list",
				role: "listbox",
				"aria-multiselectable": a.multiple ? "true" : void 0
			}, [(S(!0), l(i, null, w(G.value, (t, r) => (S(), l("button", {
				id: `${A(E)}-${r}`,
				key: String(t.value),
				class: v(["mm-select__option", {
					"is-active": r === P.value,
					"is-selected": oe(t)
				}]),
				type: "button",
				role: "option",
				"data-value": String(t.value),
				disabled: Z(t),
				"aria-selected": oe(t),
				onMouseenter: (e) => !Z(t) && (P.value = r),
				onMousedown: n[1] ||= L(() => {}, ["prevent"]),
				onClick: (e) => le(t)
			}, [u("span", null, [T(e.$slots, "option", { option: t }, () => [f(O(t.label), 1)])]), oe(t) ? (S(), l("b", ze, "✓")) : c("", !0)], 42, Re))), 128))], 8, Le)) : (S(), l("p", Be, O(A(h).select.noOptions), 1))])]),
			default: F(() => [u("div", g({
				id: A(H).id.value,
				ref_key: "controlRef",
				ref: D,
				class: "mm-select__control",
				role: "combobox",
				tabindex: X.value ? -1 : 0,
				"aria-controls": A(E),
				"aria-expanded": M.value ? "true" : "false",
				"aria-haspopup": "listbox",
				"aria-labelledby": A(H).labelledBy.value,
				"aria-describedby": A(H).describedBy.value,
				"aria-invalid": A(H).status.value === "error" ? "true" : void 0,
				"aria-disabled": X.value ? "true" : void 0,
				"aria-readonly": a.readonly ? "true" : void 0,
				"aria-activedescendant": M.value && P.value >= 0 ? `${A(E)}-${P.value}` : void 0
			}, te.value, {
				onClick: ce,
				onKeydown: fe,
				onFocusout: n[0] ||= (...e) => A(H).onBlur && A(H).onBlur(...e)
			}), [
				a.multiple && re.value.length ? (S(), l("span", Oe, [(S(!0), l(i, null, w(ie.value, (e) => (S(), l("span", {
					key: String(e.value),
					class: "mm-select__tag"
				}, O(e.label), 1))), 128)), q.value ? (S(), l("span", ke, "+" + O(q.value), 1)) : c("", !0)])) : c("", !0),
				a.filterable && (a.multiple || M.value || !Y.value || !J.value) ? (S(), l("input", {
					key: 1,
					ref_key: "searchRef",
					ref: k,
					class: "mm-select__search",
					value: N.value,
					placeholder: Y.value ? a.multiple ? "" : J.value : b.value,
					"aria-label": A(h).select.filter,
					autocomplete: "off",
					onClick: L(Q, ["stop"]),
					onInput: me
				}, null, 40, Ae)) : (S(), l("span", {
					key: 2,
					class: v(["mm-select__value", { "is-placeholder": !Y.value }])
				}, O(ae.value), 3)),
				a.clearable && Y.value && !X.value && !a.readonly ? (S(), l("button", {
					key: 3,
					class: "mm-select__clear",
					type: "button",
					"aria-label": A(h).select.clear,
					onClick: L(he, ["stop"])
				}, " × ", 8, je)) : (S(), l("span", Me, [p(A(t), {
					name: M.value ? "chevron-up" : "chevron-down",
					size: 14
				}, null, 8, ["name"])]))
			], 16, De), a.name ? (S(), l("input", {
				key: 0,
				type: "hidden",
				name: a.name,
				value: a.multiple ? JSON.stringify(U.value) : String(U.value[0] ?? "")
			}, null, 8, Ne)) : c("", !0)]),
			_: 3
		}, 8, ["modelValue"])], 16));
	}
});
//#endregion
//#region src/composables/use-controlled.ts
function He(e, t, n) {
	let r = D(t), i = o(() => k(e) !== void 0);
	return {
		isControlled: i,
		value: o({
			get() {
				let t = k(e);
				return t === void 0 ? r.value : t;
			},
			set(e) {
				i.value || (r.value = e), n?.(e);
			}
		})
	};
}
//#endregion
//#region src/components/drawer/Drawer.vue
var Ue = /* @__PURE__ */ m({
	name: "MmDrawer",
	__name: "Drawer",
	props: {
		beforeClose: {
			type: Function,
			default: void 0
		},
		closeOnClickModal: {
			type: Boolean,
			default: !0
		},
		closeOnEscape: {
			type: Boolean,
			default: !0
		},
		lockScroll: {
			type: Boolean,
			default: !0
		},
		mask: {
			type: Boolean,
			default: !0
		},
		modelValue: {
			type: Boolean,
			default: !1
		},
		placement: { default: "right" },
		showClose: {
			type: Boolean,
			default: !0
		},
		size: { default: 420 },
		teleportTo: { default: "body" },
		title: { default: void 0 }
	},
	emits: [
		"close",
		"closed",
		"open",
		"opened",
		"update:modelValue"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = o(() => typeof n.size == "number" ? `${n.size}px` : n.size), a = o(() => n.placement === "left" || n.placement === "right" ? {
			height: "100%",
			width: i.value
		} : {
			height: i.value,
			width: "100%"
		});
		return (t, n) => (S(), s(A(Ce), {
			"model-value": e.modelValue,
			"before-close": e.beforeClose,
			"close-on-click-modal": e.closeOnClickModal,
			"close-on-escape": e.closeOnEscape,
			kind: "drawer",
			"lock-scroll": e.lockScroll,
			mask: e.mask,
			"overlay-class": `mm-drawer mm-drawer--${e.placement}`,
			"panel-class": "mm-drawer__panel",
			"panel-style": a.value,
			"show-close": e.showClose,
			"teleport-to": e.teleportTo,
			title: e.title,
			onClose: n[0] ||= (e) => r("close", e),
			onClosed: n[1] ||= (e) => r("closed"),
			onOpen: n[2] ||= (e) => r("open"),
			onOpened: n[3] ||= (e) => r("opened"),
			"onUpdate:modelValue": n[4] ||= (e) => r("update:modelValue", e)
		}, d({
			default: F((e) => [T(t.$slots, "default", y(h(e)))]),
			_: 2
		}, [
			t.$slots.header ? {
				name: "header",
				fn: F((e) => [T(t.$slots, "header", y(h(e)))]),
				key: "0"
			} : void 0,
			t.$slots["header-actions"] ? {
				name: "header-actions",
				fn: F((e) => [T(t.$slots, "header-actions", y(h(e)))]),
				key: "1"
			} : void 0,
			t.$slots.footer ? {
				name: "footer",
				fn: F((e) => [T(t.$slots, "footer", y(h(e)))]),
				key: "2"
			} : void 0
		]), 1032, [
			"model-value",
			"before-close",
			"close-on-click-modal",
			"close-on-escape",
			"lock-scroll",
			"mask",
			"overlay-class",
			"panel-style",
			"show-close",
			"teleport-to",
			"title"
		]));
	}
});
//#endregion
//#region src/shared/warn.ts
function We(e, t) {}
//#endregion
//#region src/components/empty/Empty.vue?vue&type=script&setup=true&lang.ts
var Ge = ["aria-label"], Ke = ["src"], qe = {
	key: 1,
	viewBox: "0 0 120 82",
	fill: "none"
}, Je = { class: "mm-empty__description" }, Ye = {
	key: 0,
	class: "mm-empty__actions"
}, Xe = /* @__PURE__ */ m({
	name: "MmEmpty",
	__name: "Empty",
	props: {
		description: {},
		image: { default: void 0 },
		imageSize: { default: 88 }
	},
	setup(e) {
		let t = e, { messages: n } = r(), i = o(() => t.description ?? n.value.common.noData), a = o(() => ({ "--mm-empty-image-size": typeof t.imageSize == "number" ? `${t.imageSize}px` : t.imageSize }));
		return (t, n) => (S(), l("section", {
			class: "mm-empty",
			"data-mm-component": "empty",
			role: "status",
			"aria-label": i.value
		}, [
			u("div", {
				class: "mm-empty__image",
				style: b(a.value),
				"aria-hidden": "true"
			}, [T(t.$slots, "image", {}, () => [e.image ? (S(), l("img", {
				key: 0,
				src: e.image,
				alt: ""
			}, null, 8, Ke)) : (S(), l("svg", qe, [...n[0] ||= [
				u("path", { d: "M19 59 34 29h52l15 30" }, null, -1),
				u("path", { d: "M9 59h34l6 9h22l6-9h34v15H9V59Z" }, null, -1),
				u("path", { d: "M43 42h34M49 32h22" }, null, -1)
			]]))])], 4),
			u("p", Je, [T(t.$slots, "description", {}, () => [f(O(i.value), 1)])]),
			t.$slots.default ? (S(), l("div", Ye, [T(t.$slots, "default")])) : c("", !0)
		], 8, Ge));
	}
}), Ze = { class: "mm-table__header-frame" }, Qe = { class: "mm-table__header-table" }, $e = {
	key: 0,
	class: "mm-table__utility-column"
}, et = {
	key: 1,
	class: "mm-table__utility-column"
}, tt = {
	key: 0,
	class: "mm-table__utility"
}, nt = { class: "mm-sr-only" }, rt = {
	key: 1,
	class: "mm-table__utility"
}, it = [
	"checked",
	"indeterminate",
	"disabled",
	"aria-label"
], at = ["aria-sort"], ot = ["aria-label", "onClick"], st = {
	key: 0,
	class: "mm-table__utility-column"
}, ct = {
	key: 1,
	class: "mm-table__utility-column"
}, lt = { class: "mm-table__a11y-head" }, ut = {
	key: 0,
	class: "mm-table__utility",
	scope: "col"
}, dt = { class: "mm-sr-only" }, ft = {
	key: 1,
	class: "mm-table__utility",
	scope: "col"
}, pt = { class: "mm-sr-only" }, mt = ["aria-sort"], ht = { class: "mm-sr-only" }, gt = { key: 0 }, _t = ["data-row-key", "onClick"], vt = {
	key: 0,
	class: "mm-table__utility"
}, yt = [
	"aria-label",
	"aria-expanded",
	"onClick"
], bt = {
	key: 1,
	class: "mm-table__utility"
}, xt = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], St = ["title"], Ct = {
	key: 0,
	class: "mm-table__expanded-row"
}, wt = ["colspan"], Tt = { key: 1 }, Et = ["colspan"], Dt = {
	key: 0,
	class: "mm-table__loading",
	role: "status",
	"aria-live": "polite"
}, Ot = /* @__PURE__ */ m({
	name: "MmTable",
	__name: "Table",
	props: {
		bordered: {
			type: Boolean,
			default: !1
		},
		columns: { default: () => [] },
		data: { default: () => [] },
		emptyText: {},
		expandedRowKeys: { default: () => [] },
		hoverable: {
			type: Boolean,
			default: !0
		},
		loading: {
			type: Boolean,
			default: !1
		},
		maxHeight: { default: void 0 },
		rowDisabled: {
			type: Function,
			default: void 0
		},
		rowKey: {
			type: [String, Function],
			default: "id"
		},
		selectable: {
			type: Boolean,
			default: !1
		},
		selectedRowKeys: { default: () => [] },
		showCellTitle: {
			type: Boolean,
			default: !1
		},
		sort: { default: void 0 },
		sortMode: { default: "client" },
		striped: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"expand",
		"row-click",
		"selection-change",
		"sort-change",
		"update:expandedRowKeys",
		"update:selectedRowKeys",
		"update:sort"
	],
	setup(e, { emit: n }) {
		let a = e, s = n, { locale: d, messages: m } = r(), h = o(() => a.emptyText ?? m.value.common.noData), g = M(), { value: y } = He(() => a.sort, {
			key: "",
			order: null
		}, (e) => {
			s("update:sort", e), s("sort-change", e);
		}), x = o(() => !!g["expanded-row"]), E = C(), D = C(), k = C(), j = C(0), N = C(0), P, F = o(() => a.data.filter((e) => !a.rowDisabled?.(e))), I = o(() => F.value.length > 0 && F.value.every(q)), R = o(() => !I.value && F.value.some(q)), z = o(() => a.columns.length + +!!a.selectable + +!!x.value), B = o(() => {
			if (a.sortMode === "manual") return a.data;
			let e = y.value;
			if (e.order === null) return a.data;
			let t = a.columns.find((t) => t.key === e.key && t.sortable);
			return t ? a.data.map((e, n) => ({
				index: n,
				row: e,
				value: Z(e, t)
			})).sort((t, n) => {
				let r = ce(t.value, n.value);
				return (e.order === "desc" ? -r : r) || t.index - n.index;
			}).map(({ row: e }) => e) : a.data;
		}), V = o(() => ({ maxHeight: U(a.maxHeight) })), H = o(() => {
			let e = U(a.maxHeight);
			return e ? { maxHeight: `max(0px, calc(${e} - ${j.value}px))` } : {};
		});
		function U(e) {
			if (e !== void 0) return typeof e == "number" ? `${e}px` : e;
		}
		function W() {
			!D.value || !E.value || (E.value.scrollLeft = D.value.scrollLeft);
		}
		function G() {
			let e = D.value;
			e && (j.value = E.value?.offsetHeight ?? 0, N.value = Math.max(0, e.offsetWidth - e.clientWidth), W());
		}
		function re() {
			_(G);
		}
		te(() => {
			G(), typeof ResizeObserver < "u" && (P = new ResizeObserver(G), D.value && P.observe(D.value), k.value && P.observe(k.value)), window.addEventListener("resize", G);
		}), ee(() => {
			P?.disconnect(), window.removeEventListener("resize", G);
		}), ne(() => [
			a.columns,
			a.data,
			a.maxHeight,
			x.value,
			a.selectable
		], re, { deep: !0 });
		function K(e, t = 0) {
			let n = typeof a.rowKey == "function" ? a.rowKey(e) : e[a.rowKey];
			return typeof n == "string" || typeof n == "number" ? n : (`${t}`, `__row-${t}`);
		}
		function ie(e, t) {
			return String(e.name ?? e.label ?? K(e, t));
		}
		function q(e) {
			let t = K(e);
			return a.selectedRowKeys.some((e) => Object.is(e, t));
		}
		function J(e) {
			let t = K(e);
			return a.expandedRowKeys.some((e) => Object.is(e, t));
		}
		function Y(e) {
			let t = a.data.filter((t, n) => e.some((e) => Object.is(e, K(t, n))));
			s("update:selectedRowKeys", e), s("selection-change", e, t);
		}
		function ae(e, t, n) {
			if (a.rowDisabled?.(e)) return;
			let r = K(e, t);
			Y(n ? [...a.selectedRowKeys.filter((e) => !Object.is(e, r)), r] : a.selectedRowKeys.filter((e) => !Object.is(e, r)));
		}
		function X(e) {
			let t = F.value.map((e, t) => K(e, t)), n = a.selectedRowKeys.filter((e) => !t.some((t) => Object.is(t, e)));
			Y(e ? [...n, ...t] : n);
		}
		function oe(e, t) {
			let n = K(e, t), r = !J(e), i = r ? [...a.expandedRowKeys, n] : a.expandedRowKeys.filter((e) => !Object.is(e, n));
			s("update:expandedRowKeys", i), s("expand", r, e);
		}
		function se(e) {
			if (!e.sortable) return;
			let t = y.value.key === e.key ? y.value.order : null, n = t === null ? "asc" : t === "asc" ? "desc" : null;
			y.value = {
				key: e.key,
				order: n
			};
		}
		function Z(e, t) {
			return t.dataIndex ? String(t.dataIndex).split(".").reduce((e, t) => e && typeof e == "object" ? e[t] : void 0, e) : e[t.key];
		}
		function Q(e) {
			let t = String(e ?? "").trim();
			if (!t || t === "-") return null;
			if (/^\d{4}-\d{2}-\d{2}/.test(t)) {
				let e = Date.parse(t.replace(" ", "T"));
				if (!Number.isNaN(e)) return e;
			}
			let n = t.replace(/,/g, "").replace(/%$/, "");
			return /^-?\d+(\.\d+)?$/.test(n) ? Number(n) : t;
		}
		function ce(e, t) {
			let n = Q(e), r = Q(t);
			return n === null && r === null ? 0 : n === null ? 1 : r === null ? -1 : typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r), d.value, {
				numeric: !0,
				sensitivity: "base"
			});
		}
		function $(e, t, n) {
			let r = Z(e, t);
			return t.formatter?.(r, e, n) ?? (r == null ? "—" : String(r));
		}
		function le(e, t, n) {
			if (!a.showCellTitle || g[`cell-${t.key}`]) return;
			let r = String($(e, t, n)).trim();
			return r && r !== "—" ? r : void 0;
		}
		function ue(e) {
			if (typeof e == "number") return e;
			let t = Number.parseFloat(e || "");
			return Number.isFinite(t) ? t : 120;
		}
		function de(e) {
			return e.width === void 0 ? {} : { width: typeof e.width == "number" ? `${e.width}px` : e.width };
		}
		function fe(e, t) {
			let n = {};
			if (e.width !== void 0) {
				let t = typeof e.width == "number" ? `${e.width}px` : e.width;
				n.width = t, n.minWidth = t, e.fixed === "right" && (n.maxWidth = t);
			}
			return e.fixed === "left" ? n.left = `${a.columns.slice(0, t).filter((e) => e.fixed === "left").reduce((e, t) => e + ue(t.width), 0)}px` : e.fixed === "right" && (n.right = `${a.columns.slice(t + 1).filter((e) => e.fixed === "right").reduce((e, t) => e + ue(t.width), 0)}px`), n;
		}
		function pe(e) {
			if (e.sortable) return y.value.key !== e.key || y.value.order === null ? "none" : y.value.order === "asc" ? "ascending" : "descending";
		}
		function me(e) {
			return y.value.key === e.key && y.value.order !== null;
		}
		function he(e) {
			return me(e) ? y.value.order === "asc" ? "arrow-up" : "arrow-down" : "arrow-up-down";
		}
		function ge(e) {
			return me(e) ? y.value.order === "asc" ? m.value.table.sortDescending(e.title) : m.value.table.defaultSort(e.title) : m.value.table.sortAscending(e.title);
		}
		return (n, r) => (S(), l("div", {
			class: v(["mm-table", {
				"is-bordered": e.bordered,
				"is-hoverable": e.hoverable,
				"is-loading": e.loading,
				"is-striped": e.striped
			}]),
			"data-mm-component": "table"
		}, [u("div", {
			class: v(["mm-table__viewport", { "is-bounded": e.maxHeight !== void 0 }]),
			style: b(V.value)
		}, [u("div", Ze, [u("div", {
			ref_key: "headerScrollRef",
			ref: E,
			class: "mm-table__header-scroll"
		}, [u("table", Qe, [u("colgroup", null, [
			x.value ? (S(), l("col", $e)) : c("", !0),
			e.selectable ? (S(), l("col", et)) : c("", !0),
			(S(!0), l(i, null, w(e.columns, (e) => (S(), l("col", {
				key: e.key,
				style: b(de(e))
			}, null, 4))), 128))
		]), u("thead", null, [u("tr", null, [
			x.value ? (S(), l("th", tt, [u("span", nt, O(A(m).table.expand), 1)])) : c("", !0),
			e.selectable ? (S(), l("th", rt, [u("input", {
				type: "checkbox",
				checked: I.value,
				indeterminate: R.value,
				disabled: !F.value.length,
				"aria-label": A(m).table.selectAll,
				onChange: r[0] ||= (e) => X(e.target.checked)
			}, null, 40, it)])) : c("", !0),
			(S(!0), l(i, null, w(e.columns, (e, r) => (S(), l("th", {
				key: e.key,
				class: v([`is-align-${e.align || "left"}`, e.fixed && `is-fixed-${e.fixed}`]),
				style: b(fe(e, r)),
				"aria-sort": pe(e)
			}, [e.sortable ? (S(), l("button", {
				key: 0,
				class: v(["mm-table__sort", { "is-active": me(e) }]),
				type: "button",
				"aria-label": ge(e),
				onClick: (t) => se(e)
			}, [T(n.$slots, `header-${e.key}`, { column: e }, () => [f(O(e.title), 1)]), p(A(t), {
				class: "mm-table__sort-icon",
				name: he(e),
				size: 12,
				"stroke-width": 2
			}, null, 8, ["name"])], 10, ot)) : T(n.$slots, `header-${e.key}`, { column: e }, () => [f(O(e.title), 1)], void 0, 1)], 14, at))), 128))
		])])])], 512), N.value ? (S(), l("span", {
			key: 0,
			class: "mm-table__header-gutter",
			style: b({ width: `${N.value}px` }),
			"aria-hidden": "true"
		}, null, 4)) : c("", !0)]), u("div", {
			ref_key: "bodyScrollRef",
			ref: D,
			class: "mm-table__scroll",
			style: b(H.value),
			onScrollPassive: W
		}, [u("table", {
			ref_key: "bodyTableRef",
			ref: k,
			class: "mm-table__body-table"
		}, [
			u("colgroup", null, [
				x.value ? (S(), l("col", st)) : c("", !0),
				e.selectable ? (S(), l("col", ct)) : c("", !0),
				(S(!0), l(i, null, w(e.columns, (e) => (S(), l("col", {
					key: e.key,
					style: b(de(e))
				}, null, 4))), 128))
			]),
			u("thead", lt, [u("tr", null, [
				x.value ? (S(), l("th", ut, [u("span", dt, O(A(m).table.expand), 1)])) : c("", !0),
				e.selectable ? (S(), l("th", ft, [u("span", pt, O(A(m).table.selectAll), 1)])) : c("", !0),
				(S(!0), l(i, null, w(e.columns, (e, t) => (S(), l("th", {
					key: e.key,
					class: v([`is-align-${e.align || "left"}`, e.fixed && `is-fixed-${e.fixed}`]),
					style: b(fe(e, t)),
					scope: "col",
					"aria-sort": pe(e)
				}, [u("span", ht, O(e.title), 1)], 14, mt))), 128))
			])]),
			B.value.length ? (S(), l("tbody", gt, [(S(!0), l(i, null, w(B.value, (t, a) => (S(), l(i, { key: K(t, a) }, [u("tr", {
				"data-row-key": String(K(t, a)),
				class: v({ "is-selected": q(t) }),
				onClick: (e) => s("row-click", t, a, e)
			}, [
				x.value ? (S(), l("td", vt, [u("button", {
					class: "mm-table__expand",
					type: "button",
					"aria-label": J(t) ? A(m).table.collapseRow(ie(t, a)) : A(m).table.expandRow(ie(t, a)),
					"aria-expanded": J(t),
					onClick: L((e) => oe(t, a), ["stop"])
				}, "›", 8, yt)])) : c("", !0),
				e.selectable ? (S(), l("td", bt, [u("input", {
					type: "checkbox",
					checked: q(t),
					disabled: e.rowDisabled?.(t),
					"aria-label": A(m).table.selectRow(ie(t, a)),
					onClick: r[1] ||= L(() => {}, ["stop"]),
					onChange: (e) => ae(t, a, e.target.checked)
				}, null, 40, xt)])) : c("", !0),
				(S(!0), l(i, null, w(e.columns, (e, r) => (S(), l("td", {
					key: e.key,
					class: v([`is-align-${e.align || "left"}`, e.fixed && `is-fixed-${e.fixed}`]),
					style: b(fe(e, r)),
					title: le(t, e, a)
				}, [T(n.$slots, `cell-${e.key}`, {
					value: Z(t, e),
					row: t,
					column: e,
					index: a
				}, () => [f(O($(t, e, a)), 1)])], 14, St))), 128))
			], 10, _t), x.value && J(t) ? (S(), l("tr", Ct, [u("td", { colspan: z.value }, [T(n.$slots, "expanded-row", {
				row: t,
				index: a
			})], 8, wt)])) : c("", !0)], 64))), 128))])) : (S(), l("tbody", Tt, [u("tr", null, [u("td", {
				class: "mm-table__empty-cell",
				colspan: z.value
			}, [p(A(Xe), {
				description: h.value,
				"image-size": 64
			}, null, 8, ["description"])], 8, Et)])]))
		], 512)], 36)], 6), e.loading ? (S(), l("div", Dt, [r[2] ||= u("span", {
			class: "mm-table__spinner",
			"aria-hidden": "true"
		}, null, -1), f(O(A(m).table.loading), 1)])) : c("", !0)], 2));
	}
});
//#endregion
export { He as a, Ce as c, ce as d, se as f, H as g, U as h, Ue as i, fe as l, G as m, Xe as n, Ve as o, Y as p, We as r, Ee as s, Ot as t, le as u };

//# sourceMappingURL=Table-DtyEP2hl.js.map