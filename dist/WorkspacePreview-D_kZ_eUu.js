import { t as e } from "./ApplicationsPreview-BdhtY0X7.js";
import { _ as t, t as n } from "./_plugin-vue_export-helper-sov_keps.js";
import { wi as r } from "./src-CJFRTm60.js";
import { t as i } from "./navigation-B01eDV0w.js";
import { KeepAlive as a, computed as o, createBlock as s, createCommentVNode as c, createElementBlock as l, defineAsyncComponent as u, defineComponent as d, openBlock as f, resolveDynamicComponent as p, toDisplayString as m, unref as h } from "vue";
//#region src/components/copy-workspace/WorkspacePreview.vue?vue&type=script&setup=true&lang.ts
var g = { class: "copy-workspace" }, _ = {
	key: 5,
	role: "status"
}, v = {
	key: 6,
	role: "status"
}, y = /*#__PURE__*/ n(/* @__PURE__ */ d({
	__name: "WorkspacePreview",
	props: {
		host: {},
		symbolIcon: { type: Function },
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(n, { emit: d }) {
		let y = u(() => import("./ProductSettings-D9w6HtoT.js").then((e) => e.default)), b = u(() => import("./ManagementSettings-tSJ65HRn.js").then((e) => e.default)), x = u(() => import("./RecordsTable-Cfa-SnNc.js").then((e) => e.default)), S = u(() => import("./PeoplePreview-D6kMgc6O.js").then((e) => e.default)), C = u(() => import("./OperationsPreview-B7rfF-qZ.js").then((e) => e.default)), w = u(() => import("./SettingsPreview-DuiNM6l5.js").then((e) => e.default)), T = u(() => import("./AccountsPreview-CPkj39OV.js").then((e) => e.default)), E = u(() => import("./ReportsPreview-oXGvunZ0.js").then((e) => e.default)), { locale: D } = t(), O = n, k = o(() => O.data?.host === O.host ? O.data : void 0), A = d, j = o(() => i(O.host, O.page)), M = {
			applications: e,
			people: S,
			operations: C,
			settings: w,
			assets: T,
			reports: E
		};
		function N(e, t) {
			let n = i(O.host, e);
			n && A("navigate", n.id, t);
		}
		return (e, t) => (f(), l("div", g, [
			j.value?.id === "copy-products" && k.value?.readSettings ? (f(), s(h(y), {
				key: JSON.stringify([
					n.host,
					k.value.scopeKey,
					n.page
				]),
				host: n.host,
				"symbol-icon": n.symbolIcon,
				load: k.value.readSettings,
				save: k.value.saveManagement
			}, null, 8, [
				"host",
				"symbol-icon",
				"load",
				"save"
			])) : j.value?.screen === "settings" && k.value?.readSettings ? (f(), s(h(b), {
				host: n.host,
				key: JSON.stringify([
					n.host,
					k.value.scopeKey,
					n.page
				]),
				page: n.page,
				load: k.value.readSettings,
				save: k.value.saveManagement
			}, null, 8, [
				"host",
				"page",
				"load",
				"save"
			])) : j.value && k.value?.queryRecords ? (f(), s(h(x), {
				key: JSON.stringify([
					n.host,
					k.value.scopeKey,
					n.page,
					n.reference
				]),
				related: k.value.openRelated,
				save: k.value.saveManagement,
				load: k.value.queryRecords,
				host: n.host,
				page: j.value,
				reference: n.reference
			}, null, 8, [
				"related",
				"save",
				"load",
				"host",
				"page",
				"reference"
			])) : j.value?.id === "copy-display" && k.value && !k.value.settings ? (f(), s(h(r), {
				key: 3,
				"aria-label": h(D) === "en-US" ? j.value.en : j.value.name,
				columns: [
					[
						"name",
						"标签名称",
						"Tag"
					],
					[
						"period",
						"统计范围",
						"Period"
					],
					[
						"rule",
						"固定判定条件",
						"Rule"
					],
					[
						"matched",
						"达标人数",
						"Qualified"
					],
					[
						"priority",
						"显示排序",
						"Order"
					],
					[
						"on",
						"标签开关",
						"Enabled"
					],
					[
						"action",
						"操作",
						"Action"
					]
				].map(([e, t, n]) => ({
					key: e,
					title: h(D) === "en-US" ? n : t,
					width: e === "rule" ? 330 : 125
				})),
				data: [],
				"empty-text": h(D) === "en-US" ? "Not connected to the copy trading service" : "此功能尚未接入跟单服务"
			}, null, 8, [
				"aria-label",
				"columns",
				"empty-text"
			])) : (f(), s(a, { key: [n.host, k.value?.scopeKey].join(":") }, [j.value && (j.value.screen !== "settings" || k.value?.settings) ? (f(), s(p(M[j.value.screen]), {
				data: k.value,
				host: n.host,
				page: j.value.id === "asset-copy-ledger" ? "copy-share-ledger" : j.value.id,
				reference: n.reference,
				key: n.host + ":" + j.value.screen,
				onNavigate: N
			}, null, 40, [
				"data",
				"host",
				"page",
				"reference"
			])) : c("", !0)], 1024)),
			j.value?.screen === "settings" && !(j.value.id === "copy-display" && k.value) && !k.value?.settings && !k.value?.readSettings ? (f(), l("p", _, m(h(D) === "en-US" ? "No configuration data" : "暂无配置数据"), 1)) : c("", !0),
			j.value ? c("", !0) : (f(), l("p", v, m(h(D) === "en-US" ? "Page unavailable for this account." : "当前身份无法访问此页面。"), 1))
		]));
	}
}), [["__scopeId", "data-v-bf9b30c0"]]);
//#endregion
export { y as default };

//# sourceMappingURL=WorkspacePreview-D_kZ_eUu.js.map