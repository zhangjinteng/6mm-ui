import { t as e } from "./ApplicationsPreview-BjP7CFQJ.js";
import { i as t, u as n } from "./Loading-DsPriS-4.js";
import { t as r } from "./navigation-B01eDV0w.js";
import { KeepAlive as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, defineAsyncComponent as l, defineComponent as u, openBlock as d, resolveDynamicComponent as f, toDisplayString as p, unref as m } from "vue";
//#region src/components/copy-workspace/WorkspacePreview.vue?vue&type=script&setup=true&lang.ts
var h = { class: "copy-workspace" }, g = {
	key: 4,
	role: "status"
}, _ = {
	key: 5,
	role: "status"
}, v = /*#__PURE__*/ t(/* @__PURE__ */ u({
	__name: "WorkspacePreview",
	props: {
		host: {},
		symbolIcon: { type: Function },
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(t, { emit: u }) {
		let v = l(() => import("./ProductSettings-BNDy8w01.js").then((e) => e.default)), y = l(() => import("./ManagementSettings-BTP72YvS.js").then((e) => e.default)), b = l(() => import("./RecordsTable-BSK8Yiq8.js").then((e) => e.default)), x = l(() => import("./PeoplePreview-dpuN6vkn.js").then((e) => e.default)), S = l(() => import("./OperationsPreview-DLadPKk3.js").then((e) => e.default)), C = l(() => import("./SettingsPreview-rc45X3GV.js").then((e) => e.default)), w = l(() => import("./AccountsPreview-dTtCmIB3.js").then((e) => e.default)), T = l(() => import("./ReportsPreview-g4blXFgy.js").then((e) => e.default)), { locale: E } = n(), D = t, O = a(() => D.data?.host === D.host ? D.data : void 0), k = u, A = a(() => r(D.host, D.page)), j = {
			applications: e,
			people: x,
			operations: S,
			settings: C,
			assets: w,
			reports: T
		};
		function M(e, t) {
			let n = r(D.host, e);
			n && k("navigate", n.id, t);
		}
		return (e, n) => (d(), c("div", h, [
			A.value?.id === "copy-products" && O.value?.readSettings ? (d(), o(m(v), {
				key: JSON.stringify([
					t.host,
					O.value.scopeKey,
					t.page
				]),
				host: t.host,
				"symbol-icon": t.symbolIcon,
				load: O.value.readSettings,
				save: O.value.saveManagement
			}, null, 8, [
				"host",
				"symbol-icon",
				"load",
				"save"
			])) : A.value?.screen === "settings" && O.value?.readSettings ? (d(), o(m(y), {
				key: JSON.stringify([
					t.host,
					O.value.scopeKey,
					t.page
				]),
				page: t.page,
				load: O.value.readSettings,
				save: O.value.saveManagement
			}, null, 8, [
				"page",
				"load",
				"save"
			])) : A.value && O.value?.queryRecords ? (d(), o(m(b), {
				key: JSON.stringify([
					t.host,
					O.value.scopeKey,
					t.page,
					t.reference
				]),
				save: O.value.saveManagement,
				load: O.value.queryRecords,
				host: t.host,
				page: A.value,
				reference: t.reference
			}, null, 8, [
				"save",
				"load",
				"host",
				"page",
				"reference"
			])) : (d(), o(i, { key: [t.host, O.value?.scopeKey].join(":") }, [A.value && (A.value.screen !== "settings" || O.value?.settings) ? (d(), o(f(j[A.value.screen]), {
				data: O.value,
				host: t.host,
				page: A.value.id === "asset-copy-ledger" ? "copy-share-ledger" : A.value.id,
				reference: t.reference,
				key: t.host + ":" + A.value.screen,
				onNavigate: M
			}, null, 40, [
				"data",
				"host",
				"page",
				"reference"
			])) : s("", !0)], 1024)),
			A.value?.screen === "settings" && !O.value?.settings && !O.value?.readSettings ? (d(), c("p", g, p(m(E) === "en-US" ? "No configuration data" : "暂无配置数据"), 1)) : s("", !0),
			A.value ? s("", !0) : (d(), c("p", _, p(m(E) === "en-US" ? "Page unavailable for this account." : "当前身份无法访问此页面。"), 1))
		]));
	}
}), [["__scopeId", "data-v-000f5154"]]);
//#endregion
export { v as default };

//# sourceMappingURL=WorkspacePreview-ClXICyoV.js.map