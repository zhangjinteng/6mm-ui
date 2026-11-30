import { m as e, n as t, u as n } from "./Loading-CnGgDnDT.js";
import { Fragment as r, Teleport as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, guardReactiveProps as m, mergeProps as h, nextTick as g, normalizeClass as _, normalizeProps as v, normalizeStyle as y, onBeforeUnmount as ee, onMounted as b, onScopeDispose as x, openBlock as S, ref as C, renderList as w, renderSlot as T, resolveDynamicComponent as E, shallowRef as D, toDisplayString as O, toValue as k, unref as A, useSlots as te, watch as ne, withCtx as j, withModifiers as M } from "vue";
//#region src/components/tag/Tag.vue?vue&type=script&setup=true&lang.ts
var N = {
	key: 0,
	class: "mm-tag__icon",
	"aria-hidden": "true"
}, P = { class: "mm-tag__label" }, F = ["disabled", "aria-label"], I = /* @__PURE__ */ p({
	name: "MmTag",
	__name: "Tag",
	props: {
		closable: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		effect: { default: "soft" },
		round: {
			type: Boolean,
			default: !1
		},
		size: { default: "md" },
		type: { default: "default" }
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, { messages: a } = n();
		function o(e) {
			r.disabled || i("close", e);
		}
		return (t, n) => (S(), c("span", {
			class: _(["mm-tag", [
				`mm-tag--${e.type}`,
				`mm-tag--${e.size}`,
				`mm-tag--${e.effect}`,
				{
					"is-disabled": e.disabled,
					"is-round": e.round
				}
			]]),
			"data-mm-component": "tag"
		}, [
			t.$slots.icon ? (S(), c("span", N, [T(t.$slots, "icon")])) : s("", !0),
			l("span", P, [T(t.$slots, "default")]),
			e.closable ? (S(), c("button", {
				key: 1,
				class: "mm-tag__close",
				type: "button",
				disabled: e.disabled,
				"aria-label": A(a).tag.close,
				onClick: o
			}, "×", 8, F)) : s("", !0)
		], 2));
	}
}), L = [
	"type",
	"disabled",
	"aria-busy"
], re = {
	key: 0,
	class: "mm-button__loading",
	"aria-hidden": "true"
}, R = {
	key: 1,
	class: "mm-button__icon",
	"aria-hidden": "true"
}, z = {
	key: 2,
	class: "mm-button__label"
}, B = /* @__PURE__ */ p({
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
		return (t, n) => (S(), c("button", h(t.$attrs, {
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
		}), [e.loading ? (S(), c("span", re, [T(t.$slots, "loading", {}, () => [n[0] ||= l("span", { class: "mm-button__spinner" }, null, -1)])])) : t.$slots.icon ? (S(), c("span", R, [T(t.$slots, "icon")])) : s("", !0), t.$slots.default ? (S(), c("span", z, [T(t.$slots, "default")])) : s("", !0)], 16, L));
	}
}), V = [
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
function H(e) {
	return Array.from(e.querySelectorAll(V)).filter((e) => e.getAttribute("aria-hidden") !== "true" && e.tabIndex >= 0);
}
function U(e, t = {}) {
	let n = C(!1), r, i = null, a = (i) => {
		if (!n.value) return;
		if (i.key === "Escape") {
			t.onEscape?.(i), t.escapeDeactivates !== !1 && s();
			return;
		}
		if (i.key !== "Tab") return;
		let a = k(e);
		if (!a) return;
		let o = H(a);
		if (o.length === 0) {
			i.preventDefault();
			return;
		}
		let c = o[0], l = o[o.length - 1];
		i.shiftKey && r?.activeElement === c ? (i.preventDefault(), l.focus()) : !i.shiftKey && r?.activeElement === l && (i.preventDefault(), c.focus());
	}, o = () => {
		if (n.value) return;
		let o = k(e);
		o && (r = o.ownerDocument, i = r.activeElement instanceof HTMLElement ? r.activeElement : null, r.addEventListener("keydown", a, !0), n.value = !0, ((t.initialFocus ? k(t.initialFocus) : void 0) ?? H(o)[0])?.focus());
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
var W = /* @__PURE__ */ new WeakMap();
function G(e) {
	let t = C(!1), n, r = () => e === void 0 ? typeof document > "u" ? void 0 : document : k(e) ?? void 0, i = () => {
		if (t.value) return;
		let e = r();
		if (!e?.body) return;
		let i = W.get(e) ?? {
			count: 0,
			overflow: e.body.style.overflow
		};
		i.count === 0 && (e.body.style.overflow = "hidden"), i.count += 1, W.set(e, i), n = e, t.value = !0;
	}, a = () => {
		if (!t.value || !n) return;
		let e = W.get(n);
		e && (e.count = Math.max(0, e.count - 1), e.count === 0 && (n.body.style.overflow = e.overflow, W.delete(n))), n = void 0, t.value = !1;
	};
	return x(a), {
		isLocked: t,
		lock: i,
		unlock: a
	};
}
//#endregion
//#region src/shared/overlay-manager.ts
var K = [], q = 0;
function J(e = 1200) {
	let t = ++q;
	K.push(t);
	let n = !1;
	return {
		isTopmost: () => !n && K.at(-1) === t,
		release: () => {
			if (n) return;
			n = !0;
			let e = K.indexOf(t);
			e >= 0 && K.splice(e, 1);
		},
		zIndex: e + t * 2
	};
}
//#endregion
//#region src/components/dialog/Dialog.vue?vue&type=script&setup=true&lang.ts
var Y = ["data-mm-component"], X = [
	"aria-describedby",
	"aria-labelledby",
	"aria-label"
], ie = {
	key: 0,
	class: "mm-dialog__header"
}, ae = { class: "mm-dialog__heading" }, oe = ["id"], se = ["id"], Z = {
	key: 0,
	class: "mm-dialog__header-actions"
}, ce = ["aria-label"], le = { class: "mm-dialog__body" }, ue = {
	key: 1,
	class: "mm-dialog__footer"
}, de = /* @__PURE__ */ p({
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
	setup(r, { expose: u, emit: p }) {
		let m = r, v = p, { messages: b } = n(), x = te(), w = C(m.modelValue), E = C(), D = e("mm-dialog-title"), k = e("mm-dialog-subtitle"), j = C(1200), N = G(), P, F = !1, I = a(() => !!(m.title || m.subtitle || x.header || x["header-actions"] || m.showClose)), L = a(() => m.title || x.header ? D : void 0), re = a(() => [m.ariaDescribedby, m.subtitle && !x.header ? k : void 0].filter(Boolean).join(" ") || void 0), R = a(() => typeof m.width == "number" ? `${m.width}px` : m.width), z = U(E, {
			escapeDeactivates: !1,
			onEscape: (e) => {
				!m.closeOnEscape || !P?.isTopmost() || (e.preventDefault(), W("escape"));
			},
			returnFocus: !0
		});
		function B() {
			P?.release(), P = J(), j.value = P.zIndex, m.lockScroll && N.lock(), v("open"), g(() => {
				z.activate(), v("opened");
			});
		}
		function V(e = !0) {
			z.deactivate(e), N.unlock(), P?.release(), P = void 0;
		}
		ne(() => m.modelValue, (e) => {
			w.value = e;
		}), ne(w, (e, t) => {
			e ? B() : t && (V(), g(() => v("closed")));
		}, { immediate: !0 });
		function H() {
			w.value || (w.value = !0, v("update:modelValue", !0));
		}
		async function W(e = "close") {
			if (!(!w.value || F || !P?.isTopmost())) {
				F = !0;
				try {
					if ((!m.beforeClose || await m.beforeClose(e)) === !1) return;
					w.value = !1, v("update:modelValue", !1), v("close", e);
				} finally {
					F = !1;
				}
			}
		}
		function K() {
			m.mask && m.closeOnClickModal && W("mask");
		}
		return ee(() => V()), u({
			close: W,
			open: H
		}), (e, n) => (S(), o(i, { to: r.teleportTo }, [w.value ? (S(), c("div", h({ key: 0 }, e.$attrs, {
			class: ["mm-dialog__overlay", [r.overlayClass, { "has-mask": r.mask }]],
			"data-mm-component": r.kind,
			style: { zIndex: j.value },
			onClick: M(K, ["self"])
		}), [l("section", {
			ref_key: "panelRef",
			ref: E,
			class: _(["mm-dialog__panel", r.panelClass]),
			style: y([{ width: r.kind === "dialog" ? R.value : void 0 }, r.panelStyle]),
			role: "dialog",
			"aria-modal": "true",
			"aria-describedby": re.value,
			"aria-labelledby": L.value,
			"aria-label": L.value ? void 0 : A(b).dialog.label,
			tabindex: "-1"
		}, [
			I.value ? (S(), c("header", ie, [
				l("div", ae, [l("div", {
					id: A(D),
					class: "mm-dialog__title"
				}, [T(e.$slots, "header", { close: W }, () => [d(O(r.title), 1)])], 8, oe), r.subtitle && !e.$slots.header ? (S(), c("p", {
					key: 0,
					id: A(k),
					class: "mm-dialog__subtitle"
				}, O(r.subtitle), 9, se)) : s("", !0)]),
				e.$slots["header-actions"] ? (S(), c("div", Z, [T(e.$slots, "header-actions", { close: W })])) : s("", !0),
				r.showClose ? (S(), c("button", {
					key: 1,
					class: "mm-dialog__close",
					type: "button",
					"aria-label": A(b).dialog.close,
					onClick: n[0] ||= (e) => W("close")
				}, [f(A(t), {
					name: "close",
					size: 15
				})], 8, ce)) : s("", !0)
			])) : s("", !0),
			l("div", le, [T(e.$slots, "default", { close: W })]),
			e.$slots.footer ? (S(), c("footer", ue, [T(e.$slots, "footer", { close: W })])) : s("", !0)
		], 14, X)], 16, Y)) : s("", !0)], 8, ["to"]));
	}
}), fe = [
	"disabled",
	"aria-checked",
	"tabindex",
	"onClick"
], pe = ["name", "value"], Q = /* @__PURE__ */ p({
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
		let n = e, i = t, l = C(), u = a(() => n.options.map((e) => typeof e == "object" ? e : {
			label: String(e),
			value: e
		}));
		function f(e) {
			return Object.is(e.value, n.modelValue);
		}
		function p(e) {
			n.disabled || e.disabled || f(e) || (i("update:modelValue", e.value), i("change", e.value));
		}
		function m(e, t) {
			return n.disabled || e.disabled ? -1 : f(e) || !u.value.some(f) && u.value.findIndex((e) => !e.disabled) === t ? 0 : -1;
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
			let n = Array.from(l.value?.querySelectorAll("[role=\"radio\"]:not(:disabled)") ?? []), r = n.indexOf(e);
			if (r < 0) return;
			t.preventDefault();
			let i = t.key === "Home" ? n[0] : t.key === "End" ? n.at(-1) : n[(r + (["ArrowRight", "ArrowDown"].includes(t.key) ? 1 : -1) + n.length) % n.length];
			i?.focus(), i?.click();
		}
		return (t, n) => (S(), c("div", {
			ref_key: "rootRef",
			ref: l,
			class: _(["mm-segmented", [`mm-segmented--${e.size}`, {
				"is-block": e.block,
				"is-disabled": e.disabled
			}]]),
			"data-mm-component": "segmented",
			role: "radiogroup"
		}, [(S(!0), c(r, null, w(u.value, (r, i) => (S(), c("button", {
			key: String(r.value),
			class: _(["mm-segmented__item", { "is-selected": f(r) }]),
			type: "button",
			role: "radio",
			disabled: e.disabled || r.disabled,
			"aria-checked": f(r) ? "true" : "false",
			tabindex: m(r, i),
			onClick: (e) => p(r),
			onKeydown: n[0] ||= (e) => h(e.currentTarget, e)
		}, [r.icon ? (S(), o(E(r.icon), {
			key: 0,
			class: "mm-segmented__icon",
			"aria-hidden": "true"
		})) : s("", !0), T(t.$slots, "option", {
			option: r,
			selected: f(r)
		}, () => [d(O(r.label), 1)])], 42, fe))), 128)), e.name ? (S(), c("input", {
			key: 0,
			type: "hidden",
			name: e.name,
			value: e.modelValue
		}, null, 8, pe)) : s("", !0)], 2));
	}
});
//#endregion
//#region src/composables/use-controlled.ts
function me(e, t, n) {
	let r = D(t), i = a(() => k(e) !== void 0);
	return {
		isControlled: i,
		value: a({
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
var he = /* @__PURE__ */ p({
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
		let n = e, r = t, i = a(() => typeof n.size == "number" ? `${n.size}px` : n.size), s = a(() => n.placement === "left" || n.placement === "right" ? {
			height: "100%",
			width: i.value
		} : {
			height: i.value,
			width: "100%"
		});
		return (t, n) => (S(), o(A(de), {
			"model-value": e.modelValue,
			"before-close": e.beforeClose,
			"close-on-click-modal": e.closeOnClickModal,
			"close-on-escape": e.closeOnEscape,
			kind: "drawer",
			"lock-scroll": e.lockScroll,
			mask: e.mask,
			"overlay-class": `mm-drawer mm-drawer--${e.placement}`,
			"panel-class": "mm-drawer__panel",
			"panel-style": s.value,
			"show-close": e.showClose,
			"teleport-to": e.teleportTo,
			title: e.title,
			onClose: n[0] ||= (e) => r("close", e),
			onClosed: n[1] ||= (e) => r("closed"),
			onOpen: n[2] ||= (e) => r("open"),
			onOpened: n[3] ||= (e) => r("opened"),
			"onUpdate:modelValue": n[4] ||= (e) => r("update:modelValue", e)
		}, u({
			default: j((e) => [T(t.$slots, "default", v(m(e)))]),
			_: 2
		}, [
			t.$slots.header ? {
				name: "header",
				fn: j((e) => [T(t.$slots, "header", v(m(e)))]),
				key: "0"
			} : void 0,
			t.$slots["header-actions"] ? {
				name: "header-actions",
				fn: j((e) => [T(t.$slots, "header-actions", v(m(e)))]),
				key: "1"
			} : void 0,
			t.$slots.footer ? {
				name: "footer",
				fn: j((e) => [T(t.$slots, "footer", v(m(e)))]),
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
function $(e, t) {}
//#endregion
//#region src/components/empty/Empty.vue?vue&type=script&setup=true&lang.ts
var ge = ["aria-label"], _e = ["src"], ve = {
	key: 1,
	viewBox: "0 0 120 82",
	fill: "none"
}, ye = { class: "mm-empty__description" }, be = {
	key: 0,
	class: "mm-empty__actions"
}, xe = /* @__PURE__ */ p({
	name: "MmEmpty",
	__name: "Empty",
	props: {
		description: {},
		image: { default: void 0 },
		imageSize: { default: 88 }
	},
	setup(e) {
		let t = e, { messages: r } = n(), i = a(() => t.description ?? r.value.common.noData), o = a(() => ({ "--mm-empty-image-size": typeof t.imageSize == "number" ? `${t.imageSize}px` : t.imageSize }));
		return (t, n) => (S(), c("section", {
			class: "mm-empty",
			"data-mm-component": "empty",
			role: "status",
			"aria-label": i.value
		}, [
			l("div", {
				class: "mm-empty__image",
				style: y(o.value),
				"aria-hidden": "true"
			}, [T(t.$slots, "image", {}, () => [e.image ? (S(), c("img", {
				key: 0,
				src: e.image,
				alt: ""
			}, null, 8, _e)) : (S(), c("svg", ve, [...n[0] ||= [
				l("path", { d: "M19 59 34 29h52l15 30" }, null, -1),
				l("path", { d: "M9 59h34l6 9h22l6-9h34v15H9V59Z" }, null, -1),
				l("path", { d: "M43 42h34M49 32h22" }, null, -1)
			]]))])], 4),
			l("p", ye, [T(t.$slots, "description", {}, () => [d(O(i.value), 1)])]),
			t.$slots.default ? (S(), c("div", be, [T(t.$slots, "default")])) : s("", !0)
		], 8, ge));
	}
}), Se = { class: "mm-table__header-frame" }, Ce = { class: "mm-table__header-table" }, we = {
	key: 0,
	class: "mm-table__utility-column"
}, Te = {
	key: 1,
	class: "mm-table__utility-column"
}, Ee = {
	key: 0,
	class: "mm-table__utility"
}, De = { class: "mm-sr-only" }, Oe = {
	key: 1,
	class: "mm-table__utility"
}, ke = [
	"checked",
	"indeterminate",
	"disabled",
	"aria-label"
], Ae = ["aria-sort"], je = ["aria-label", "onClick"], Me = {
	key: 0,
	class: "mm-table__utility-column"
}, Ne = {
	key: 1,
	class: "mm-table__utility-column"
}, Pe = { class: "mm-table__a11y-head" }, Fe = {
	key: 0,
	class: "mm-table__utility",
	scope: "col"
}, Ie = { class: "mm-sr-only" }, Le = {
	key: 1,
	class: "mm-table__utility",
	scope: "col"
}, Re = { class: "mm-sr-only" }, ze = ["aria-sort"], Be = { class: "mm-sr-only" }, Ve = { key: 0 }, He = ["data-row-key", "onClick"], Ue = {
	key: 0,
	class: "mm-table__utility"
}, We = [
	"aria-label",
	"aria-expanded",
	"onClick"
], Ge = {
	key: 1,
	class: "mm-table__utility"
}, Ke = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], qe = ["title"], Je = {
	key: 0,
	class: "mm-table__expanded-row"
}, Ye = ["colspan"], Xe = { key: 1 }, Ze = ["colspan"], Qe = {
	key: 0,
	class: "mm-table__loading",
	role: "status",
	"aria-live": "polite"
}, $e = /* @__PURE__ */ p({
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
	setup(e, { emit: i }) {
		let o = e, u = i, { locale: p, messages: m } = n(), h = a(() => o.emptyText ?? m.value.common.noData), v = te(), { value: x } = me(() => o.sort, {
			key: "",
			order: null
		}, (e) => {
			u("update:sort", e), u("sort-change", e);
		}), E = a(() => !!v["expanded-row"]), D = C(), k = C(), j = C(), N = C(0), P = C(0), F, I = a(() => o.data.filter((e) => !o.rowDisabled?.(e))), L = a(() => I.value.length > 0 && I.value.every(J)), re = a(() => !L.value && I.value.some(J)), R = a(() => o.columns.length + +!!o.selectable + +!!E.value), z = a(() => {
			if (o.sortMode === "manual") return o.data;
			let e = x.value;
			if (e.order === null) return o.data;
			let t = o.columns.find((t) => t.key === e.key && t.sortable);
			return t ? o.data.map((e, n) => ({
				index: n,
				row: e,
				value: Z(e, t)
			})).sort((t, n) => {
				let r = le(t.value, n.value);
				return (e.order === "desc" ? -r : r) || t.index - n.index;
			}).map(({ row: e }) => e) : o.data;
		}), B = a(() => ({ maxHeight: H(o.maxHeight) })), V = a(() => {
			let e = H(o.maxHeight);
			return e ? { maxHeight: `max(0px, calc(${e} - ${N.value}px))` } : {};
		});
		function H(e) {
			if (e !== void 0) return typeof e == "number" ? `${e}px` : e;
		}
		function U() {
			!k.value || !D.value || (D.value.scrollLeft = k.value.scrollLeft);
		}
		function W() {
			let e = k.value;
			e && (N.value = D.value?.offsetHeight ?? 0, P.value = Math.max(0, e.offsetWidth - e.clientWidth), U());
		}
		function G() {
			g(W);
		}
		b(() => {
			W(), typeof ResizeObserver < "u" && (F = new ResizeObserver(W), k.value && F.observe(k.value), j.value && F.observe(j.value)), window.addEventListener("resize", W);
		}), ee(() => {
			F?.disconnect(), window.removeEventListener("resize", W);
		}), ne(() => [
			o.columns,
			o.data,
			o.maxHeight,
			E.value,
			o.selectable
		], G, { deep: !0 });
		function K(e, t = 0) {
			let n = typeof o.rowKey == "function" ? o.rowKey(e) : e[o.rowKey];
			return typeof n == "string" || typeof n == "number" ? n : (`${t}`, `__row-${t}`);
		}
		function q(e, t) {
			return String(e.name ?? e.label ?? K(e, t));
		}
		function J(e) {
			let t = K(e);
			return o.selectedRowKeys.some((e) => Object.is(e, t));
		}
		function Y(e) {
			let t = K(e);
			return o.expandedRowKeys.some((e) => Object.is(e, t));
		}
		function X(e) {
			let t = o.data.filter((t, n) => e.some((e) => Object.is(e, K(t, n))));
			u("update:selectedRowKeys", e), u("selection-change", e, t);
		}
		function ie(e, t, n) {
			if (o.rowDisabled?.(e)) return;
			let r = K(e, t);
			X(n ? [...o.selectedRowKeys.filter((e) => !Object.is(e, r)), r] : o.selectedRowKeys.filter((e) => !Object.is(e, r)));
		}
		function ae(e) {
			let t = I.value.map((e, t) => K(e, t)), n = o.selectedRowKeys.filter((e) => !t.some((t) => Object.is(t, e)));
			X(e ? [...n, ...t] : n);
		}
		function oe(e, t) {
			let n = K(e, t), r = !Y(e), i = r ? [...o.expandedRowKeys, n] : o.expandedRowKeys.filter((e) => !Object.is(e, n));
			u("update:expandedRowKeys", i), u("expand", r, e);
		}
		function se(e) {
			if (!e.sortable) return;
			let t = x.value.key === e.key ? x.value.order : null, n = t === null ? "asc" : t === "asc" ? "desc" : null;
			x.value = {
				key: e.key,
				order: n
			};
		}
		function Z(e, t) {
			return t.dataIndex ? String(t.dataIndex).split(".").reduce((e, t) => e && typeof e == "object" ? e[t] : void 0, e) : e[t.key];
		}
		function ce(e) {
			let t = String(e ?? "").trim();
			if (!t || t === "-") return null;
			if (/^\d{4}-\d{2}-\d{2}/.test(t)) {
				let e = Date.parse(t.replace(" ", "T"));
				if (!Number.isNaN(e)) return e;
			}
			let n = t.replace(/,/g, "").replace(/%$/, "");
			return /^-?\d+(\.\d+)?$/.test(n) ? Number(n) : t;
		}
		function le(e, t) {
			let n = ce(e), r = ce(t);
			return n === null && r === null ? 0 : n === null ? 1 : r === null ? -1 : typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r), p.value, {
				numeric: !0,
				sensitivity: "base"
			});
		}
		function ue(e, t, n) {
			let r = Z(e, t);
			return t.formatter?.(r, e, n) ?? (r == null ? "—" : String(r));
		}
		function de(e, t, n) {
			if (!o.showCellTitle || v[`cell-${t.key}`]) return;
			let r = String(ue(e, t, n)).trim();
			return r && r !== "—" ? r : void 0;
		}
		function fe(e) {
			if (typeof e == "number") return e;
			let t = Number.parseFloat(e || "");
			return Number.isFinite(t) ? t : 120;
		}
		function pe(e) {
			return e.width === void 0 ? {} : { width: typeof e.width == "number" ? `${e.width}px` : e.width };
		}
		function Q(e, t) {
			let n = {};
			if (e.width !== void 0) {
				let t = typeof e.width == "number" ? `${e.width}px` : e.width;
				n.width = t, n.minWidth = t, e.fixed === "right" && (n.maxWidth = t);
			}
			return e.fixed === "left" ? n.left = `${o.columns.slice(0, t).filter((e) => e.fixed === "left").reduce((e, t) => e + fe(t.width), 0)}px` : e.fixed === "right" && (n.right = `${o.columns.slice(t + 1).filter((e) => e.fixed === "right").reduce((e, t) => e + fe(t.width), 0)}px`), n;
		}
		function he(e) {
			if (e.sortable) return x.value.key !== e.key || x.value.order === null ? "none" : x.value.order === "asc" ? "ascending" : "descending";
		}
		function $(e) {
			return x.value.key === e.key && x.value.order !== null;
		}
		function ge(e) {
			return $(e) ? x.value.order === "asc" ? "arrow-up" : "arrow-down" : "arrow-up-down";
		}
		function _e(e) {
			return $(e) ? x.value.order === "asc" ? m.value.table.sortDescending(e.title) : m.value.table.defaultSort(e.title) : m.value.table.sortAscending(e.title);
		}
		return (n, i) => (S(), c("div", {
			class: _(["mm-table", {
				"is-bordered": e.bordered,
				"is-hoverable": e.hoverable,
				"is-loading": e.loading,
				"is-striped": e.striped
			}]),
			"data-mm-component": "table"
		}, [l("div", {
			class: _(["mm-table__viewport", { "is-bounded": e.maxHeight !== void 0 }]),
			style: y(B.value)
		}, [l("div", Se, [l("div", {
			ref_key: "headerScrollRef",
			ref: D,
			class: "mm-table__header-scroll"
		}, [l("table", Ce, [l("colgroup", null, [
			E.value ? (S(), c("col", we)) : s("", !0),
			e.selectable ? (S(), c("col", Te)) : s("", !0),
			(S(!0), c(r, null, w(e.columns, (e) => (S(), c("col", {
				key: e.key,
				style: y(pe(e))
			}, null, 4))), 128))
		]), l("thead", null, [l("tr", null, [
			E.value ? (S(), c("th", Ee, [l("span", De, O(A(m).table.expand), 1)])) : s("", !0),
			e.selectable ? (S(), c("th", Oe, [l("input", {
				type: "checkbox",
				checked: L.value,
				indeterminate: re.value,
				disabled: !I.value.length,
				"aria-label": A(m).table.selectAll,
				onChange: i[0] ||= (e) => ae(e.target.checked)
			}, null, 40, ke)])) : s("", !0),
			(S(!0), c(r, null, w(e.columns, (e, r) => (S(), c("th", {
				key: e.key,
				class: _([`is-align-${e.align || "left"}`, e.fixed && `is-fixed-${e.fixed}`]),
				style: y(Q(e, r)),
				"aria-sort": he(e)
			}, [e.sortable ? (S(), c("button", {
				key: 0,
				class: _(["mm-table__sort", { "is-active": $(e) }]),
				type: "button",
				"aria-label": _e(e),
				onClick: (t) => se(e)
			}, [T(n.$slots, `header-${e.key}`, { column: e }, () => [d(O(e.title), 1)]), f(A(t), {
				class: "mm-table__sort-icon",
				name: ge(e),
				size: 12,
				"stroke-width": 2
			}, null, 8, ["name"])], 10, je)) : T(n.$slots, `header-${e.key}`, { column: e }, () => [d(O(e.title), 1)], void 0, 1)], 14, Ae))), 128))
		])])])], 512), P.value ? (S(), c("span", {
			key: 0,
			class: "mm-table__header-gutter",
			style: y({ width: `${P.value}px` }),
			"aria-hidden": "true"
		}, null, 4)) : s("", !0)]), l("div", {
			ref_key: "bodyScrollRef",
			ref: k,
			class: "mm-table__scroll",
			style: y(V.value),
			onScrollPassive: U
		}, [l("table", {
			ref_key: "bodyTableRef",
			ref: j,
			class: "mm-table__body-table"
		}, [
			l("colgroup", null, [
				E.value ? (S(), c("col", Me)) : s("", !0),
				e.selectable ? (S(), c("col", Ne)) : s("", !0),
				(S(!0), c(r, null, w(e.columns, (e) => (S(), c("col", {
					key: e.key,
					style: y(pe(e))
				}, null, 4))), 128))
			]),
			l("thead", Pe, [l("tr", null, [
				E.value ? (S(), c("th", Fe, [l("span", Ie, O(A(m).table.expand), 1)])) : s("", !0),
				e.selectable ? (S(), c("th", Le, [l("span", Re, O(A(m).table.selectAll), 1)])) : s("", !0),
				(S(!0), c(r, null, w(e.columns, (e, t) => (S(), c("th", {
					key: e.key,
					class: _([`is-align-${e.align || "left"}`, e.fixed && `is-fixed-${e.fixed}`]),
					style: y(Q(e, t)),
					scope: "col",
					"aria-sort": he(e)
				}, [l("span", Be, O(e.title), 1)], 14, ze))), 128))
			])]),
			z.value.length ? (S(), c("tbody", Ve, [(S(!0), c(r, null, w(z.value, (t, a) => (S(), c(r, { key: K(t, a) }, [l("tr", {
				"data-row-key": String(K(t, a)),
				class: _({ "is-selected": J(t) }),
				onClick: (e) => u("row-click", t, a, e)
			}, [
				E.value ? (S(), c("td", Ue, [l("button", {
					class: "mm-table__expand",
					type: "button",
					"aria-label": Y(t) ? A(m).table.collapseRow(q(t, a)) : A(m).table.expandRow(q(t, a)),
					"aria-expanded": Y(t),
					onClick: M((e) => oe(t, a), ["stop"])
				}, "›", 8, We)])) : s("", !0),
				e.selectable ? (S(), c("td", Ge, [l("input", {
					type: "checkbox",
					checked: J(t),
					disabled: e.rowDisabled?.(t),
					"aria-label": A(m).table.selectRow(q(t, a)),
					onClick: i[1] ||= M(() => {}, ["stop"]),
					onChange: (e) => ie(t, a, e.target.checked)
				}, null, 40, Ke)])) : s("", !0),
				(S(!0), c(r, null, w(e.columns, (e, r) => (S(), c("td", {
					key: e.key,
					class: _([`is-align-${e.align || "left"}`, e.fixed && `is-fixed-${e.fixed}`]),
					style: y(Q(e, r)),
					title: de(t, e, a)
				}, [T(n.$slots, `cell-${e.key}`, {
					value: Z(t, e),
					row: t,
					column: e,
					index: a
				}, () => [d(O(ue(t, e, a)), 1)])], 14, qe))), 128))
			], 10, He), E.value && Y(t) ? (S(), c("tr", Je, [l("td", { colspan: R.value }, [T(n.$slots, "expanded-row", {
				row: t,
				index: a
			})], 8, Ye)])) : s("", !0)], 64))), 128))])) : (S(), c("tbody", Xe, [l("tr", null, [l("td", {
				class: "mm-table__empty-cell",
				colspan: R.value
			}, [f(A(xe), {
				description: h.value,
				"image-size": 64
			}, null, 8, ["description"])], 8, Ze)])]))
		], 512)], 36)], 6), e.loading ? (S(), c("div", Qe, [i[2] ||= l("span", {
			class: "mm-table__spinner",
			"aria-hidden": "true"
		}, null, -1), d(O(A(m).table.loading), 1)])) : s("", !0)], 2));
	}
});
//#endregion
export { me as a, J as c, B as d, I as f, he as i, G as l, xe as n, Q as o, $ as r, de as s, $e as t, U as u };

//# sourceMappingURL=Table-CQmTL228.js.map