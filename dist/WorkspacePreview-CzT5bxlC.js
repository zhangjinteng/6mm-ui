import { t as e } from "./ApplicationsPreview-BjP7CFQJ.js";
import { i as t, u as n } from "./Loading-DsPriS-4.js";
import { t as r } from "./navigation-B01eDV0w.js";
import { KeepAlive as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, defineAsyncComponent as l, defineComponent as u, openBlock as d, resolveDynamicComponent as f, toDisplayString as p, unref as m } from "vue";
//#region src/components/copy-workspace/WorkspacePreview.vue?vue&type=script&setup=true&lang.ts
var h = { class: "copy-workspace" }, g = {
	key: 3,
	role: "status"
}, _ = {
	key: 4,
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
		let v = l(() => import("./ManagementSettings-BTP72YvS.js").then((e) => e.default)), y = l(() => import("./RecordsTable-0ToUSCGT.js").then((e) => e.default)), b = l(() => import("./PeoplePreview-dpuN6vkn.js").then((e) => e.default)), x = l(() => import("./OperationsPreview-DJiAjYuL.js").then((e) => e.default)), S = l(() => import("./SettingsPreview-Hob0iwez.js").then((e) => e.default)), C = l(() => import("./AccountsPreview-dTtCmIB3.js").then((e) => e.default)), w = l(() => import("./ReportsPreview-g4blXFgy.js").then((e) => e.default)), { locale: T } = n(), E = t, D = a(() => E.data?.host === E.host ? E.data : void 0), O = u, k = a(() => r(E.host, E.page)), A = {
			applications: e,
			people: b,
			operations: x,
			settings: S,
			assets: C,
			reports: w
		};
		function j(e, t) {
			let n = r(E.host, e);
			n && O("navigate", n.id, t);
		}
		return (e, n) => (d(), c("div", h, [
			k.value?.screen === "settings" && D.value?.readSettings ? (d(), o(m(v), {
				key: JSON.stringify([
					t.host,
					D.value.scopeKey,
					t.page
				]),
				page: t.page,
				load: D.value.readSettings,
				save: D.value.saveManagement
			}, null, 8, [
				"page",
				"load",
				"save"
			])) : k.value && D.value?.queryRecords ? (d(), o(m(y), {
				key: JSON.stringify([
					t.host,
					D.value.scopeKey,
					t.page,
					t.reference
				]),
				save: D.value.saveManagement,
				load: D.value.queryRecords,
				host: t.host,
				page: k.value,
				reference: t.reference
			}, null, 8, [
				"save",
				"load",
				"host",
				"page",
				"reference"
			])) : (d(), o(i, { key: [t.host, D.value?.scopeKey].join(":") }, [k.value && (k.value.screen !== "settings" || D.value?.settings) ? (d(), o(f(A[k.value.screen]), {
				data: D.value,
				host: t.host,
				page: k.value.id === "asset-copy-ledger" ? "copy-share-ledger" : k.value.id,
				reference: t.reference,
				key: t.host + ":" + k.value.screen,
				onNavigate: j
			}, null, 40, [
				"data",
				"host",
				"page",
				"reference"
			])) : s("", !0)], 1024)),
			k.value?.screen === "settings" && !D.value?.settings && !D.value?.readSettings ? (d(), c("p", g, p(m(T) === "en-US" ? "No configuration data" : "暂无配置数据"), 1)) : s("", !0),
			k.value ? s("", !0) : (d(), c("p", _, p(m(T) === "en-US" ? "Page unavailable for this account." : "当前身份无法访问此页面。"), 1))
		]));
	}
}), [["__scopeId", "data-v-3527877b"]]);
//#endregion
export { v as default };

//# sourceMappingURL=WorkspacePreview-CzT5bxlC.js.map