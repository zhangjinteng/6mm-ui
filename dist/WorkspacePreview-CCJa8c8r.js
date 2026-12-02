import { t as e } from "./ApplicationsPreview-BfhHmAYL.js";
import { i as t, u as n } from "./Loading-DsPriS-4.js";
import { t as r } from "./navigation-B01eDV0w.js";
import { KeepAlive as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, defineAsyncComponent as l, defineComponent as u, openBlock as d, resolveDynamicComponent as f, toDisplayString as p, unref as m } from "vue";
//#region src/components/copy-workspace/WorkspacePreview.vue?vue&type=script&setup=true&lang.ts
var h = { class: "copy-workspace" }, g = {
	key: 0,
	role: "status"
}, _ = {
	key: 1,
	role: "status"
}, v = /*#__PURE__*/ t(/* @__PURE__ */ u({
	__name: "WorkspacePreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(t, { emit: u }) {
		let v = l(() => import("./PeoplePreview-7rQ9Ur_z.js").then((e) => e.default)), y = l(() => import("./OperationsPreview-CD9PFx3Y.js").then((e) => e.default)), b = l(() => import("./SettingsPreview-CsPeSUhr.js").then((e) => e.default)), x = l(() => import("./AccountsPreview-CUm6r1Bf.js").then((e) => e.default)), S = l(() => import("./ReportsPreview-ouM_bwPz.js").then((e) => e.default)), { locale: C } = n(), w = t, T = a(() => w.data?.host === w.host ? w.data : void 0), E = u, D = a(() => r(w.host, w.page)), O = {
			applications: e,
			people: v,
			operations: y,
			settings: b,
			assets: x,
			reports: S
		};
		function k(e, t) {
			let n = r(w.host, e);
			n && E("navigate", n.id, t);
		}
		return (e, n) => (d(), c("div", h, [
			(d(), o(i, { key: [t.host, T.value?.scopeKey].join(":") }, [D.value && (D.value.screen !== "settings" || T.value?.settings) ? (d(), o(f(O[D.value.screen]), {
				data: T.value,
				host: t.host,
				page: D.value.id === "asset-copy-ledger" ? "copy-share-ledger" : D.value.id,
				reference: t.reference,
				key: t.host + ":" + D.value.screen,
				onNavigate: k
			}, null, 40, [
				"data",
				"host",
				"page",
				"reference"
			])) : s("", !0)], 1024)),
			D.value?.screen === "settings" && !T.value?.settings ? (d(), c("p", g, p(m(C) === "en-US" ? "No configuration data" : "暂无配置数据"), 1)) : s("", !0),
			D.value ? s("", !0) : (d(), c("p", _, p(m(C) === "en-US" ? "Page unavailable for this account." : "当前身份无法访问此页面。"), 1))
		]));
	}
}), [["__scopeId", "data-v-88635879"]]);
//#endregion
export { v as default };

//# sourceMappingURL=WorkspacePreview-CCJa8c8r.js.map