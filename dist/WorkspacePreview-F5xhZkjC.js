import { t as e } from "./ApplicationsPreview-BkXoUQex.js";
import { i as t, u as n } from "./Loading-CnGgDnDT.js";
import { t as r } from "./session-book-dragbaeW.js";
import { c as i, w as a } from "./people-model-CuD5Y85a.js";
import { t as o } from "./navigation-vJI9qK4-.js";
import { KeepAlive as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, defineAsyncComponent as f, defineComponent as p, openBlock as m, resolveDynamicComponent as h, toDisplayString as g, unref as _ } from "vue";
//#region src/components/copy-workspace/WorkspacePreview.vue?vue&type=script&setup=true&lang.ts
var v = { class: "copy-workspace" }, y = {
	key: 0,
	role: "status"
}, b = /*#__PURE__*/ t(/* @__PURE__ */ p({
	__name: "WorkspacePreview",
	props: {
		host: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(t, { emit: p }) {
		let b = f(() => import("./PeoplePreview-o8v4SpJ4.js").then((e) => e.default)), x = f(() => import("./OperationsPreview-CzPKopKr.js").then((e) => e.default)), S = f(() => import("./SettingsPreview-B16hDXHW.js").then((e) => e.default)), C = f(() => import("./AccountsPreview-CEzVdj9B.js").then((e) => e.default)), w = f(() => import("./ReportsPreview-pWaILlgs.js").then((e) => e.default)), { locale: T } = n(), E = t, D = r(() => E.host);
		i(() => E.host, () => D.value), a();
		let O = p, k = c(() => o(E.host, E.page)), A = {
			applications: e,
			people: b,
			operations: x,
			settings: S,
			assets: C,
			reports: w
		};
		function j(e, t) {
			let n = o(E.host, e);
			n && O("navigate", n.id, t);
		}
		return (e, n) => (m(), d("div", v, [(m(), l(s, null, [k.value ? (m(), l(h(A[k.value.screen]), {
			host: t.host,
			page: k.value.id === "asset-copy-ledger" ? "copy-share-ledger" : k.value.id,
			reference: t.reference,
			key: t.host + ":" + k.value.screen,
			onNavigate: j
		}, null, 40, [
			"host",
			"page",
			"reference"
		])) : u("", !0)], 1024)), k.value ? u("", !0) : (m(), d("p", y, g(_(T) === "en-US" ? "Page unavailable for this account." : "当前身份无法访问此页面。"), 1))]));
	}
}), [["__scopeId", "data-v-27b0dd1c"]]);
//#endregion
export { b as default };

//# sourceMappingURL=WorkspacePreview-F5xhZkjC.js.map